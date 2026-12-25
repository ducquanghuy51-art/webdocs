// Đọc nguồn gốc của sách trong git. Chỉ dùng lệnh `git` có sẵn trên máy; không có git hoặc không phải kho git thì báo `git: false`.
import { execFileSync } from "node:child_process";

import type { SourceInfo } from "../schema/index.ts";

function git(folder: string, args: string[]): string | undefined {
  try {
    return execFileSync("git", args, { cwd: folder, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return undefined;
  }
}

/** `dirty`: có thay đổi chưa commit **trong thư mục sách** (kể cả file mới chưa theo dõi). */
export function readSourceInfo(bookFolder: string): SourceInfo {
  const commit = git(bookFolder, ["rev-parse", "HEAD"]);
  if (!commit || !/^[0-9a-f]{40,64}$/.test(commit)) return { git: false };
  const status = git(bookFolder, ["status", "--porcelain", "--", "."]);
  return { git: true, commit, dirty: status === undefined ? true : status !== "" };
}