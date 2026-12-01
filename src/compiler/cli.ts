#!/usr/bin/env node
// Lệnh: mdx-books build <thư mục sách> (trong dự án này: npm run book:build -- <thư mục sách>)
//       mdx-books new book|chapter|lesson ... (trong dự án này: npm run book:new -- ...)
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { CompileError } from "./errors.ts";
import { compileBook } from "./read-book.ts";
import { runNew, USAGE } from "./new-command.ts";

const OUTPUT_ROOT = ".mdx-books";

function main(): number {
  const [command, folder] = process.argv.slice(2);
  if (command === "new") return runNew(process.argv.slice(3), console);
  if (command !== "build" || !folder) {
    console.error(`Cách dùng:\n  mdx-books build <thư mục sách>\n${USAGE}`);
    return 1;
  }

  try {
    const { book, lessons, assets, warnings } = compileBook(folder);
    for (const warning of warnings) console.warn(`Cảnh báo: ${warning}`);

    // Chỉ ghi khi cả cuốn đã biên dịch xong. book.id đã được kiểm dạng nên an toàn làm tên thư mục.
    const output = path.join(OUTPUT_ROOT, book.id);
    rmSync(output, { recursive: true, force: true });
    mkdirSync(path.join(output, "lessons"), { recursive: true });
    const write = (file: string, data: unknown) =>
      writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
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
      console.error(`LỖI  ${error.format()}`);
      console.error("Không ghi file mới; kết quả của lần build trước (nếu có) được giữ nguyên.");
      return 1;
    }
    throw error;
  }
}

process.exitCode = main();
