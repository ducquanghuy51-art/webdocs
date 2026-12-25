#!/usr/bin/env node
// Lệnh: mdx-books build <thư mục sách> (trong dự án này: npm run book:build -- <thư mục sách>)
//       mdx-books new book|chapter|lesson ... (trong dự án này: npm run book:new -- ...)
//       mdx-books publish <thư mục sách> <nơi lưu> [nhãn] [--dry-run] [--allow-remove <mã>]   (npm run book:publish -- ...)
//       mdx-books check <thư mục sách> <nơi lưu>             (npm run book:check -- ...)
//       mdx-books prune <nơi lưu>/<id sách> [--keep N] [--yes]   (npm run book:prune -- ...)
//       mdx-books versions <nơi lưu>/<id sách>               (npm run book:versions -- ...)
//       mdx-books rollback <nơi lưu>/<id sách> <rN>          (npm run book:rollback -- ...)
// Đây là nơi duy nhất được nối compiler với server (kiểm bằng tests/architecture.test.ts).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { formatJson } from "../../../../schema/index.ts";
import {
  DEFAULT_KEEP,
  executePrune,
  listVersions,
  openBook,
  openStore,
  planPrune,
  planPublish,
  publishBook,
  PublishError,
  readSourceInfo,
  rollback,
  type PublishInput,
  type PublishPlan,
} from "../../../../server/index.ts";
import { CompileError } from "./errors.ts";
import { compileBook } from "../parser/read-book.ts";
import { runNew, USAGE } from "./new-command.ts";

const OUTPUT_ROOT = ".mdx-books";

const HELP = `Cách dùng:
  mdx-books build <thư mục sách>
  mdx-books publish <thư mục sách> <nơi lưu> [nhãn] [--dry-run] [--allow-remove <mã>]...
  mdx-books check <thư mục sách> <nơi lưu>
  mdx-books prune <nơi lưu>/<id sách> [--keep N] [--yes]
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

const NO_WRITE = "Không đăng gì; bản đang hiện hành (nếu có) được giữ nguyên.";

/** Số phiên bản của thư viện, đọc từ package.json nằm cách file này hai cấp (đúng cả ở src/ lẫn dist/ và trong gói đã cài). */
function libraryInfo(): { name: string; version: string } {
  const manifest = JSON.parse(readFileSync(new URL("../../../../../package.json", import.meta.url), "utf8")) as {
    name: string;
    version: string;
  };
  return { name: manifest.name, version: manifest.version };
}

interface PublishArgs {
  folder: string;
  store: string;
  label: string | undefined;
  dryRun: boolean;
  allowRemove: string[];
}

/** Trả về lời báo lỗi (chuỗi) nếu đối số sai; chuỗi rỗng nghĩa là chỉ in cách dùng. */
function parsePublishArgs(args: string[]): PublishArgs | string {
  const positional: string[] = [];
  const allowRemove: string[] = [];
  let dryRun = false;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (arg === "--dry-run") dryRun = true;
    else if (arg === "--allow-remove") {
      const value = args[++i];
      if (value === undefined || value.startsWith("-")) return "--allow-remove cần một mã đi kèm, ví dụ --allow-remove page:limit-idea.";
      allowRemove.push(value);
    } else if (arg.startsWith("-")) return `Lệnh publish không có tùy chọn "${arg}".`;
    else positional.push(arg);
  }
  if (positional.length < 2 || positional.length > 3) return "";
  return { folder: positional[0]!, store: positional[1]!, label: positional[2], dryRun, allowRemove };
}

function describePlan(plan: PublishPlan): void {
  const list = (ids: string[]) => (ids.length ? ` (${ids.join(", ")})` : "");
  if (!plan.baseline) {
    console.log(`Lần đăng đầu: sẽ ghi bản ${plan.revision}, không có bản trước để so.`);
    return;
  }
  console.log(`So với bản hiện hành ${plan.baseline}, bản ${plan.revision} sẽ có:`);
  console.log(`  trang thêm: ${plan.addedPages.length}${list(plan.addedPages)}`);
  console.log(`  trang sửa:  ${plan.changedPages.length}${list(plan.changedPages)}`);
  console.log(`  trang bỏ:   ${plan.removedPages.length}${list(plan.removedPages)}`);
  if (plan.bookChanged) console.log("  danh mục sách (book.json) có đổi.");
}

function reportProblems(plan: PublishPlan): void {
  for (const problem of plan.problems) console.error(`LỖI  ${problem}`);
  const added = plan.comparison?.added ?? [];
  if (plan.comparison?.blocked.length && added.length) {
    console.error(`Mã mới xuất hiện (có thể là mã vừa đổi tên): ${added.join(", ")}`);
  }
}

function inputOf(folder: string, allowRemove: string[], label?: string): { input: PublishInput; warnings: string[] } {
  const { book, lessons, assets, preview, warnings } = compileBook(folder);
  const source = readSourceInfo(folder);
  if (!source.git) warnings.push("sách không nằm trong git, bản đăng không ghi được mã commit.");
  else if (source.dirty) warnings.push('thư mục sách có thay đổi chưa commit; bản đăng ghi dấu "chưa commit".');
  return {
    input: {
      book,
      lessons,
      assets,
      preview,
      source,
      library: libraryInfo(),
      allowRemove,
      ...(label !== undefined ? { label } : {}),
    },
    warnings,
  };
}

function handle(error: unknown): number {
  if (error instanceof CompileError) return printCompileError(error, NO_WRITE);
  if (error instanceof PublishError) {
    console.error(`LỖI  ${error.message}`);
    return 1;
  }
  throw error;
}

async function publish(args: PublishArgs): Promise<number> {
  try {
    const store = openStore(args.store);
    const { input, warnings } = inputOf(args.folder, args.allowRemove, args.label);
    for (const warning of warnings) console.warn(`Cảnh báo: ${warning}`);
    const plan = await planPublish(store, input);
    if (plan.problems.length) {
      reportProblems(plan);
      console.error(NO_WRITE);
      return 1;
    }
    if (args.dryRun) {
      console.log(`Chạy thử (--dry-run), không ghi gì. Sách "${input.book.title}".`);
      describePlan(plan);
      return 0;
    }
    const result = await publishBook(store, input);
    const { stats } = result.manifest;
    const free = [...(result.manifest.front ?? []), ...result.manifest.chapters.flatMap((c) => c.lessons), ...(result.manifest.back ?? [])]
      .filter((page) => page.access === "free").length;
    console.log(`Đã đăng "${input.book.title}" thành bản ${result.revision}${args.label ? ` (nhãn ${args.label})` : ""}.`);
    console.log(
      `  ${stats.lessonCount} bài, ${stats.extraPageCount} trang phụ, ${stats.exerciseCount} bài tập, ${stats.figureCount} hình; ${free} trang đọc thử.`,
    );
    const retired = plan.comparison?.retired ?? [];
    if (args.allowRemove.length) console.log(`  Đã bỏ (không dùng lại): ${args.allowRemove.join(", ")}`);
    else if (retired.length) console.log(`  Danh sách mã đã bỏ: ${retired.length} mã.`);
    console.log(`  Chỉ mục tìm kiếm: ${result.searchPassages} đoạn.`);
    console.log(`  Thư mục: ${store.describe().replaceAll("\\", "/")}/${result.folder}/`);
    console.log(`  Bản hiện hành: ${result.revision}`);
    return 0;
  } catch (error) {
    return handle(error);
  }
}

async function check(folder: string, place: string): Promise<number> {
  try {
    const store = openStore(place);
    const { input, warnings } = inputOf(folder, []);
    for (const warning of warnings) console.warn(`Cảnh báo: ${warning}`);
    const plan = await planPublish(store, input);
    if (plan.problems.length) {
      reportProblems(plan);
      return 1;
    }
    console.log(
      plan.baseline
        ? `Đăng được: không mất mã nào so với bản hiện hành ${plan.baseline}.`
        : "Đăng được: lần đăng đầu, không có gì để so.",
    );
    return 0;
  } catch (error) {
    return handle(error);
  }
}
async function versions(place: string): Promise<number> {
  try {
    const { store, bookId } = openBook(place);
    const book = `${store.describe()}/${bookId}`;
    const list = await listVersions(store, bookId);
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
        !info.source
          ? "không rõ nguồn"
          : info.source.git
            ? `commit ${info.source.commit.slice(0, 7)}${info.source.dirty ? " (chưa commit)" : ""}`
            : "không có git",
        info.incomplete ? "DỞ DANG (chưa hoàn tất, bị bỏ qua)" : info.problems.length ? `HỎNG: ${info.problems.join("; ")}` : "toàn vẹn",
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

interface PruneArgs {
  place: string;
  keep: number;
  yes: boolean;
}

function parsePruneArgs(args: string[]): PruneArgs | string {
  const positional: string[] = [];
  let keep = DEFAULT_KEEP;
  let yes = false;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (arg === "--yes") yes = true;
    else if (arg === "--keep") {
      const value = args[++i] ?? "";
      if (!/^[1-9][0-9]*$/.test(value)) return "--keep cần một số nguyên từ 1 trở lên, ví dụ --keep 5.";
      keep = Number(value);
    } else if (arg.startsWith("-")) return `Lệnh prune không có tùy chọn "${arg}".`;
    else positional.push(arg);
  }
  if (positional.length !== 1) return "";
  return { place: positional[0]!, keep, yes };
}

async function prune(args: PruneArgs): Promise<number> {
  try {
    const { store, bookId } = openBook(args.place);
    const plan = await planPrune(store, bookId, args.keep);
    console.log(`Bản hiện hành: ${plan.current}. Giữ: ${plan.keep.join(", ")}.`);
    if (!plan.remove.length) {
      console.log("Không có gì để dọn.");
      return 0;
    }
    const reason = { old: "cũ hơn số bản được giữ", incomplete: "dở dang, cũ hơn bản hoàn chỉnh mới nhất" } as const;
    console.log(args.yes ? "Sẽ xóa:" : "Sẽ xóa (chưa xóa gì; thêm --yes để xóa thật):");
    for (const item of plan.remove) console.log(`  ${item.revision}  (${reason[item.reason]})`);
    if (!args.yes) return 0;
    const removed = await executePrune(store, bookId, plan);
    console.log(`Đã xóa ${removed.length} bản: ${removed.join(", ")}. Bản hiện hành ${plan.current} không đổi.`);
    return 0;
  } catch (error) {
    return handle(error);
  }
}

async function rollbackCommand(place: string, revision: string): Promise<number> {
  try {
    const { store, bookId } = openBook(place);
    const result = await rollback(store, bookId, revision);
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

async function main(): Promise<number> {
  const [command, ...args] = process.argv.slice(2);
  if (command === "new") return runNew(process.argv.slice(3), console);

  const usage = (): number => {
    console.error(HELP);
    return 1;
  };
  // Chỉ nhận đối số vị trí: đối số dạng cờ (--abc) là gõ nhầm, báo ngay thay vì bỏ qua.
  const flag = args.find((arg) => arg.startsWith("-"));
  if (flag !== undefined && (command === "build" || command === "check" || command === "versions" || command === "rollback")) {
    console.error(`Lệnh ${command} không có tùy chọn "${flag}".`);
    return usage();
  }

  switch (command) {
    case "build":
      return args.length === 1 ? build(args[0]!) : usage();
    case "publish": {
      const parsed = parsePublishArgs(args);
      if (typeof parsed === "string") {
        if (parsed) console.error(parsed);
        return usage();
      }
      return publish(parsed);
    }
    case "prune": {
      const parsed = parsePruneArgs(args);
      if (typeof parsed === "string") {
        if (parsed) console.error(parsed);
        return usage();
      }
      return prune(parsed);
    }
    case "check":
      return args.length === 2 ? check(args[0]!, args[1]!) : usage();
    case "versions":
      return args.length === 1 ? versions(args[0]!) : usage();
    case "rollback":
      return args.length === 2 ? rollbackCommand(args[0]!, args[1]!) : usage();
    default:
      return usage();
  }
}

process.exitCode = await main();