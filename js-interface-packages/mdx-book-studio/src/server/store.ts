// Giao diện "nơi lưu" của sách đã đăng (M3 nhóm 3): cùng một đoạn mã đăng chạy được trên thư mục máy lẫn Supabase.
// Mọi đường dẫn tính từ gốc nơi lưu, dùng dấu `/`: `<id sách>/current.json`, `<id sách>/versions/rN/...`.

import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { MANIFEST_FILE, VERSIONS_FOLDER } from "../schema/index.ts";

/** Lỗi có thể nói thẳng với người soạn; thông báo đã là tiếng Việt. */
export class PublishError extends Error {}

export type WriteStep = "files" | "manifest" | "rename" | "pointer";

export interface WriteHooks {
  /** Cho test: gọi trước mỗi bước; ném lỗi để giả lập sự cố. */
  beforeStep?: (step: WriteStep) => void;
}

export interface StoreEntry {
  name: string;
  isDir: boolean;
}

export interface VersionFile {
  /** Tính từ thư mục bản, ví dụ `lessons/a.json`. */
  path: string;
  data: Uint8Array;
}

export interface PublishStore {
  /** Tên để hiện trong thông báo (không chứa khóa). */
  describe(): string;
  /** Việc cần làm trước mọi thao tác (ví dụ kiểm bucket riêng tư). Có thể gọi nhiều lần. */
  prepare(): Promise<void>;
  /** `undefined` nếu không có file. */
  read(file: string): Promise<Uint8Array | undefined>;
  /** Các mục ngay dưới thư mục; `undefined` nếu thư mục không có (hoặc rỗng với nơi lưu không phân biệt được). */
  list(dir: string): Promise<StoreEntry[] | undefined>;
  /**
   * Ghi cả một bản. `manifest.json` được ghi **sau cùng** trong số các file của bản. Không bao giờ ghi đè bản có sẵn.
   * Thất bại thì dọn những gì của chính lần ghi này (nếu dọn được) rồi ném lỗi.
   */
  writeVersion(book: string, revision: string, files: VersionFile[], hooks: WriteHooks): Promise<void>;
  /** Ghi (đè) `<book>/current.json`. */
  writePointer(book: string, text: string): Promise<void>;
  /** Xóa cả thư mục một bản (`<book>/versions/<revision>`). Chỉ dùng cho `prune`; không đụng `current.json`. */
  deleteVersion(book: string, revision: string): Promise<void>;
}

export type StoreLike = string | PublishStore;

export function asStore(place: StoreLike): PublishStore {
  return typeof place === "string" ? localStore(place) : place;
}

function segments(file: string): string[] {
  const parts = file.split("/");
  if (parts.some((part) => part === "" || part === "." || part === "..")) {
    throw new PublishError(`Đường dẫn "${file}" không hợp lệ.`);
  }
  return parts;
}

function isCode(error: unknown, ...codes: string[]): boolean {
  return codes.includes((error as { code?: string }).code ?? "");
}

function writeFileAtomic(file: string, text: string): void {
  const temp = `${file}.tmp-${randomBytes(4).toString("hex")}`;
  try {
    writeFileSync(temp, text, "utf8");
    renameSync(temp, file);
  } catch (error) {
    rmSync(temp, { force: true });
    throw error;
  }
}

/** Nơi lưu là một thư mục trên máy. Bản được ghi vào tên tạm rồi đổi tên: người đọc không bao giờ thấy bản nửa vời. */
export function localStore(root: string): PublishStore {
  // Chuỗi rỗng là chính thư mục gốc của nơi lưu (để liệt kê các cuốn sách).
  const full = (file: string) => (file === "" ? root : path.join(root, ...segments(file)));
  return {
    describe: () => root,
    prepare: async () => {},
    read: async (file) => {
      try {
        return readFileSync(full(file));
      } catch (error) {
        if (isCode(error, "ENOENT", "EISDIR", "ENOTDIR")) return undefined;
        throw error;
      }
    },
    list: async (dir) => {
      try {
        return readdirSync(full(dir), { withFileTypes: true }).map((e) => ({ name: e.name, isDir: e.isDirectory() }));
      } catch (error) {
        if (isCode(error, "ENOENT")) return undefined;
        if (isCode(error, "ENOTDIR")) throw new PublishError(`${full(dir)} không phải thư mục.`);
        throw error;
      }
    },
    writeVersion: async (book, revision, files, hooks) => {
      const step = hooks.beforeStep ?? (() => {});
      const versions = full(`${book}/${VERSIONS_FOLDER}`);
      const target = path.join(versions, revision);
      const temp = path.join(versions, `.tmp-${randomBytes(4).toString("hex")}`);
      const put = (file: VersionFile) => {
        const out = path.join(temp, ...segments(file.path));
        mkdirSync(path.dirname(out), { recursive: true });
        writeFileSync(out, file.data);
      };
      try {
        mkdirSync(temp, { recursive: true });
        step("files");
        for (const file of files.filter((f) => f.path !== MANIFEST_FILE)) put(file);
        step("manifest");
        for (const file of files.filter((f) => f.path === MANIFEST_FILE)) put(file);
        step("rename");
        if (existsSync(target)) throw new PublishError(`Bản ${revision} đã có, không ghi đè.`);
        renameSync(temp, target);
      } catch (error) {
        rmSync(temp, { recursive: true, force: true });
        // Lần đăng đầu bị hỏng: không để lại thư mục rỗng (rmdir không xóa được thư mục có nội dung).
        for (const folder of [versions, full(book)]) {
          try {
            rmdirSync(folder);
          } catch {
            /* còn nội dung: giữ nguyên */
          }
        }
        throw error;
      }
    },
    writePointer: async (book, text) => {
      writeFileAtomic(full(`${book}/current.json`), text);
    },
    deleteVersion: async (book, revision) => {
      rmSync(full(`${book}/${VERSIONS_FOLDER}/${revision}`), { recursive: true, force: true });
    },
  };
}