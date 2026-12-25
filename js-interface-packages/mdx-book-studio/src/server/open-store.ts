// Đọc cấu hình Supabase và đổi chuỗi "nơi lưu" của người dùng thành `PublishStore` (M3 nhóm 3).

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { localStore, PublishError, type PublishStore } from "./store.ts";
import { supabaseStore, type SupabaseConfig, type SupabaseOptions } from "./supabase-store.ts";

export const SUPABASE_URL_VARIABLE = "MDX_BOOKS_SUPABASE_URL";
export const SUPABASE_KEY_VARIABLE = "MDX_BOOKS_SUPABASE_KEY";

const SCHEME = "supabase://";
const BUCKET = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

/** Đọc các dòng `TÊN=giá trị` của file `.env` đơn giản (bỏ dòng trống, dòng `#`, `export`, dấu nháy bao quanh). */
export function parseEnvFile(text: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const match = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line);
    if (!match) continue;
    let value = match[2]!.trim();
    if (/^(["']).*\1$/.test(value) && value.length >= 2) value = value.slice(1, -1);
    result[match[1]!] = value;
  }
  return result;
}

/** Biến môi trường trước; thiếu biến nào thì lấy từ file `.env` ở `cwd`. Không bao giờ in giá trị khóa. */
export function loadSupabaseConfig(bucket: string, env: Record<string, string | undefined>, cwd: string): SupabaseConfig {
  let fromFile: Record<string, string> = {};
  const envFile = path.join(cwd, ".env");
  if (!(env[SUPABASE_URL_VARIABLE] && env[SUPABASE_KEY_VARIABLE]) && existsSync(envFile)) {
    fromFile = parseEnvFile(readFileSync(envFile, "utf8"));
  }
  const url = (env[SUPABASE_URL_VARIABLE] || fromFile[SUPABASE_URL_VARIABLE] || "").trim();
  const key = (env[SUPABASE_KEY_VARIABLE] || fromFile[SUPABASE_KEY_VARIABLE] || "").trim();
  const missing = [url ? "" : SUPABASE_URL_VARIABLE, key ? "" : SUPABASE_KEY_VARIABLE].filter(Boolean);
  if (missing.length) {
    throw new PublishError(
      `Thiếu ${missing.join(" và ")}. Đặt biến môi trường, hoặc ghi vào file .env ở thư mục đang chạy lệnh (file này nằm ngoài git).`,
    );
  }
  if (!/^https:\/\//i.test(url) && !/^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?(\/|$)/i.test(url)) {
    throw new PublishError(`${SUPABASE_URL_VARIABLE} phải bắt đầu bằng https:// (ví dụ https://abcdxyz.supabase.co).`);
  }
  return { url, key, bucket };
}

export interface OpenContext {
  env?: Record<string, string | undefined>;
  cwd?: string;
  supabase?: SupabaseOptions;
}

function bucketOf(rest: string): { bucket: string; path: string } {
  const [bucket = "", ...more] = rest.split("/").filter((part, i, all) => part !== "" || i < all.length - 1);
  if (!BUCKET.test(bucket)) throw new PublishError(`Tên bucket "${bucket}" không hợp lệ (dạng supabase://<tên bucket>).`);
  return { bucket, path: more.filter(Boolean).join("/") };
}

/** `<nơi lưu>` của `publish` và `check`: thư mục máy hoặc `supabase://<bucket>` (không kèm đường dẫn). */
export function openStore(place: string, context: OpenContext = {}): PublishStore {
  if (!place.startsWith(SCHEME)) return localStore(place);
  const { bucket, path: extra } = bucketOf(place.slice(SCHEME.length));
  if (extra) throw new PublishError(`Nơi lưu ${SCHEME}${bucket} không kèm đường dẫn phía sau.`);
  const config = loadSupabaseConfig(bucket, context.env ?? process.env, context.cwd ?? process.cwd());
  return supabaseStore(config, context.supabase);
}

/** `<nơi lưu>/<id sách>` của `versions` và `rollback`. */
export function openBook(place: string, context: OpenContext = {}): { store: PublishStore; bookId: string } {
  if (!place.startsWith(SCHEME)) {
    const trimmed = place.replace(/[\\/]+$/, "");
    return { store: localStore(path.dirname(trimmed)), bookId: path.basename(trimmed) };
  }
  const { bucket, path: bookId } = bucketOf(place.slice(SCHEME.length));
  if (!bookId || bookId.includes("/")) {
    throw new PublishError(`Cần ghi cả mã sách: ${SCHEME}${bucket}/<id sách>.`);
  }
  const config = loadSupabaseConfig(bucket, context.env ?? process.env, context.cwd ?? process.cwd());
  return { store: supabaseStore(config, context.supabase), bookId };
}