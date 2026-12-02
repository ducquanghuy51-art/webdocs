#!/usr/bin/env node
// Lệnh: mdx-books build <thư mục sách> (trong dự án này: npm run book:build -- <thư mục sách>)
//       mdx-books new book|chapter|lesson ... (trong dự án này: npm run book:new -- ...)
//       mdx-books publish <thư mục sách> <nơi lưu> [nhãn]   (npm run book:publish -- ...)
//       mdx-books versions <nơi lưu>/<id sách>               (npm run book:versions -- ...)
//       mdx-books rollback <nơi lưu>/<id sách> <rN>          (npm run book:rollback -- ...)
// Đây là nơi duy nhất được nối compiler với server (kiểm bằng tests/architecture.test.ts).
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { formatJson } from "../core/index.ts";
import { listVersions, publishBook, PublishError, rollback } from "../server/index.ts";
import { CompileError } from "./errors.ts";
import { compileBook } from "./read-book.ts";
import { runNew, USAGE } from "./new-command.ts";

const OUTPUT_ROOT = ".mdx-books";

const HELP = `Cách dùng:
  mdx-books build <thư mục sách>
  mdx-books publish <thư mục sách> <nơi lưu> [nhãn]
  mdx-books versions <nơi lưu>/<id sách>
  mdx-books rollback <nơi lưu>/<id sách> <rN>
${USAGE}`;

function printCompileError(error: CompileError, nothingWritten: string): number {
  console.error(`LỖI  ${error.format()}`);
  console.error(nothingWritten);
  return 1;
}

function build(folder: string): number {
  try {
    const { book, lessons, assets, warnings } = compileBook(folder);
    for (const warning of warnings) console.warn(`Cảnh báo: ${warning}`);

    // Chỉ ghi khi cả cuốn đã biên dịch xong. book.id đã được kiểm dạng nên an toàn làm tên thư mục.
    const output = path.join(OUTPUT_ROOT, book.id);
    rmSync(output, { recursive: true, force: true });
    mkdirSync(path.join(output, "lessons"), { recursive: true });
    const write = (file: string, data: unknown) => writeFileSync(file, formatJson(data), "utf8");
    write(path.join(output, "book.json"), book);
    for (const lesson of lessons) write(path.join(output, "lessons", `${lesson.id}.json`), lesson);
    // Ảnh ghi thành file riêng, chia theo bài. Web trả ảnh phải kiểm quyền đọc bài đó.
    for (const asset of assets) {
      const file = path.join(output, asset.path);
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, asset.bytes);
    }

    const extra = lessons.filter((lesson) => lesson.part).length;
    const count = `${lessons.length - extra} bài${extra ? `, ${extra} trang phụ` : ""}`;
    console.log(`Đã build "${book.title}": ${count}, ghi vào ${output.replaceAll("\\", "/")}/`);
    return 0;
  } catch (error) {
    if (error instanceof CompileError) {
      return printCompileError(error, "Không ghi file mới; kết quả của lần build trước (nếu có) được giữ nguyên.");
    }
    throw error;
  }
}

function publish(folder: string, store: string, label: string | undefined): number {
  try {
    const { book, lessons, assets, preview, warnings } = compileBook(folder);
    for (const warning of warnings) console.warn(`Cảnh báo: ${warning}`);
    const result = publishBook(store, { book, lessons, assets, preview, ...(label !== undefined ? { label } : {}) });
    const { stats } = result.manifest;
    const free = [...(result.manifest.front ?? []), ...result.manifest.chapters.flatMap((c) => c.lessons), ...(result.manifest.back ?? [])]
      .filter((page) => page.access === "free").length;
    console.log(`Đã đăng "${book.title}" thành bản ${result.revision}${label ? ` (nhãn ${label})` : ""}.`);
    console.log(
      `  ${stats.lessonCount} bài, ${stats.extraPageCount} trang phụ, ${stats.exerciseCount} bài tập, ${stats.figureCount} hình; ${free} trang đọc thử.`,
    );
    console.log(`  Thư mục: ${result.folder.replaceAll("\\", "/")}/`);
    console.log(`  Bản hiện hành: ${result.revision}`);
    return 0;
  } catch (error) {
    if (error instanceof CompileError) {
      return printCompileError(error, "Không đăng gì; bản đang hiện hành (nếu có) được giữ nguyên.");
    }
    if (error instanceof PublishError) {
      console.error(`LỖI  ${error.message}`);
      return 1;
    }
    throw error;
  }
}

function versions(book: string): number {
  try {
    const list = listVersions(book);
    if (!list.versions.length) {
      console.log("Chưa có bản nào.");
      return 0;
    }
    console.log(`Các bản đã đăng trong ${book.replaceAll("\\", "/")} (hiện hành: ${list.current ?? "chưa có"}):`);
    for (const info of list.versions) {
      const date = info.publishedAt ? info.publishedAt.replace("T", " ").replace(/\.\d+Z$/, "Z") : "không rõ ngày";
      const parts = [
        info.revision.padEnd(5),
        info.current ? "HIỆN HÀNH" : "         ",
        date,
        info.label !== undefined ? `nhãn ${info.label}` : "không nhãn",
        info.lessonCount !== undefined ? `${info.lessonCount} bài` : "",
        info.problems.length ? `HỎNG: ${info.problems.join("; ")}` : "toàn vẹn",
      ];
      console.log(`  ${parts.filter(Boolean).join("  ")}`);
    }
    return 0;
  } catch (error) {
    if (error instanceof PublishError) {
      console.error(`LỖI  ${error.message}`);
      return 1;
    }
    throw error;
  }
}

function rollbackCommand(book: string, revision: string): number {
  try {
    const result = rollback(book, revision);
    console.log(
      result.unchanged
        ? `${result.to} vốn đã là bản hiện hành, không đổi gì.`
        : `Đã quay lại ${result.to} (trước đó: ${result.from ?? "chưa có"}). Không xóa bản nào.`,
    );
    return 0;
  } catch (error) {
    if (error instanceof PublishError) {
      console.error(`LỖI  ${error.message}`);
      return 1;
    }
    throw error;
  }
}

function main(): number {
  const [command, ...args] = process.argv.slice(2);
  if (command === "new") return runNew(process.argv.slice(3), console);

  const usage = (): number => {
    console.error(HELP);
    return 1;
  };
  // Chỉ nhận đối số vị trí: đối số dạng cờ (--abc) là gõ nhầm, báo ngay thay vì bỏ qua.
  const flag = args.find((arg) => arg.startsWith("-"));
  if (flag !== undefined && (command === "build" || command === "publish" || command === "versions" || command === "rollback")) {
    console.error(`Lệnh ${command} không có tùy chọn "${flag}".`);
    return usage();
  }

  switch (command) {
    case "build":
      return args.length === 1 ? build(args[0]!) : usage();
    case "publish":
      return args.length === 2 || args.length === 3 ? publish(args[0]!, args[1]!, args[2]) : usage();
    case "versions":
      return args.length === 1 ? versions(args[0]!) : usage();
    case "rollback":
      return args.length === 2 ? rollbackCommand(args[0]!, args[1]!) : usage();
    default:
      return usage();
  }
}

process.exitCode = main();