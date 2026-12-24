// Quét một thư mục chứa nhiều sách. Lỗi ở một cuốn không ảnh hưởng cuốn khác.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { parse as parseYaml } from "yaml";

import { CompileError } from "../cli/errors.ts";
import { compileBook, type CompiledBook } from "./read-book.ts";

export interface BookProblem {
  file: string;
  line?: number;
  column?: number;
  message: string;
}

export type LibraryEntry =
  | { ok: true; folder: string; compiled: CompiledBook }
  | { ok: false; folder: string; problem: BookProblem };

function bookFolders(root: string): string[] {
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .sort();
}

/** Đọc riêng id để phát hiện trùng, kể cả khi cuốn sách đang lỗi ở chỗ khác. */
function peekId(folder: string): string | undefined {
  try {
    const data = parseYaml(readFileSync(path.join(folder, "book.yaml"), "utf8")) as { id?: unknown };
    return typeof data?.id === "string" ? data.id : undefined;
  } catch {
    // File thiếu hoặc sai cú pháp: compileBook sẽ báo lỗi cụ thể.
    return undefined;
  }
}

function toProblem(folder: string, error: unknown): BookProblem {
  if (error instanceof CompileError) {
    return { file: error.file, line: error.line, column: error.column, message: error.message };
  }
  return { file: folder, message: `Không đọc được sách: ${(error as Error).message}` };
}

/**
 * Bộ nhớ kết quả biên dịch theo từng cuốn, cho nơi đọc thư mục sách nhiều lần (web xem trước).
 * Khóa là "dấu vân tay" các file của riêng cuốn đó (`libraryVersion` áp cho thư mục cuốn). Chỉ nhớ cuốn
 * **biên dịch thành công**: cuốn lỗi luôn được dựng lại để sửa xong là thấy ngay.
 */
export type LibraryCache = Map<string, { fingerprint: string; compiled: CompiledBook }>;

export function readLibrary(root: string, cache?: LibraryCache): LibraryEntry[] {
  const folders = bookFolders(root);
  const owners = new Map<string, string[]>();
  for (const folder of folders) {
    const id = peekId(path.join(root, folder));
    if (id) owners.set(id, [...(owners.get(id) ?? []), folder]);
  }

  const entries = folders.map((folder): LibraryEntry => {
    const full = path.join(root, folder);
    const id = peekId(full);
    const sharing = id ? (owners.get(id) ?? []) : [];
    if (sharing.length > 1) {
      return {
        ok: false,
        folder,
        problem: {
          file: path.relative(process.cwd(), path.join(full, "book.yaml")).replaceAll("\\", "/"),
          message: `Trùng id sách "${id}" giữa các thư mục: ${sharing.join(", ")}.`,
        },
      };
    }
    // Đọc dấu vân tay TRƯỚC khi biên dịch: file đổi giữa chừng sẽ làm lần sau dựng lại, không bị bỏ lỡ.
    const fingerprint = cache ? libraryVersion(full) : "";
    const remembered = cache?.get(folder);
    if (remembered && remembered.fingerprint === fingerprint) {
      return { ok: true, folder, compiled: remembered.compiled };
    }
    try {
      const compiled = compileBook(full);
      cache?.set(folder, { fingerprint, compiled });
      return { ok: true, folder, compiled };
    } catch (error) {
      cache?.delete(folder);
      return { ok: false, folder, problem: toProblem(folder, error) };
    }
  });
  // Cuốn bị xóa khỏi thư mục thì bỏ khỏi bộ nhớ.
  if (cache) for (const key of [...cache.keys()]) if (!folders.includes(key)) cache.delete(key);
  return entries;
}

/**
 * Dấu vân tay của mọi file trong thư mục: đổi khi có file được thêm, xóa, đổi tên
 * hoặc sửa. Chỉ đọc thông tin file, không đọc nội dung.
 */
export function libraryVersion(root: string): string {
  const hash = createHash("sha1");
  const visit = (folder: string) => {
    let entries;
    try {
      entries = readdirSync(folder, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(folder, entry.name);
      try {
        const info = statSync(full);
        hash.update(`${full}|${entry.isDirectory() ? "dir" : `${info.mtimeMs}|${info.size}`}\n`);
      } catch {
        continue; // File vừa bị xóa trong lúc quét.
      }
      if (entry.isDirectory()) visit(full);
    }
  };
  visit(root);
  return hash.digest("hex");
}
