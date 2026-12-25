// Giữ fastdocs/package-lock.json khớp với tệp mdx-books-*.tgz đã gắn.
// npm ci từ chối cài (EINTEGRITY) khi tệp đổi mà mã băm trong lockfile còn cũ.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const COPIED_FIELDS = ["version", "dependencies", "bin", "engines", "peerDependencies", "peerDependenciesMeta"];

export function integrityOf(file) {
  return `sha512-${createHash("sha512").update(fs.readFileSync(file)).digest("base64")}`;
}

function manifestOf(tgz) {
  const result = spawnSync("tar", ["-xOzf", tgz, "package/package.json"], { encoding: "utf8" });
  if (result.status !== 0) throw new Error(`Không đọc được package.json trong ${tgz}: ${result.stderr}`);
  return JSON.parse(result.stdout);
}

/** Danh sách chỗ lockfile lệch với tệp đã gắn hoặc trỏ tới thư mục không có thật. */
export function lockProblems(fastdocsDir) {
  const { packages } = JSON.parse(fs.readFileSync(path.join(fastdocsDir, "package-lock.json"), "utf8"));
  const problems = [];
  const entry = packages["node_modules/mdx-books"];
  const tgz = path.join(fastdocsDir, entry.resolved.replace(/^file:/, ""));
  if (!fs.existsSync(tgz)) problems.push(`thiếu ${entry.resolved}`);
  else if (integrityOf(tgz) !== entry.integrity) problems.push(`mã băm của ${entry.resolved} đã cũ`);
  for (const [name, item] of Object.entries(packages)) {
    // Liên kết vào node_modules của dự án khác chỉ có sau khi cài, nên không kiểm ở đây.
    if (!item.link || item.resolved.includes("node_modules/@") || /^\.\.\/.*\/node_modules\//.test(item.resolved)) continue;
    if (!fs.existsSync(path.join(fastdocsDir, item.resolved))) problems.push(`${name} trỏ tới ${item.resolved} không tồn tại`);
  }
  return problems;
}

/** Ghi mã băm và phần khai báo của tệp .tgz mới vào lockfile. */
export function updateLock(fastdocsDir, tgzName) {
  const lockFile = path.join(fastdocsDir, "package-lock.json");
  const lock = JSON.parse(fs.readFileSync(lockFile, "utf8"));
  const tgz = path.join(fastdocsDir, "vendor", tgzName);
  const manifest = manifestOf(tgz);
  const entry = lock.packages["node_modules/mdx-books"];
  entry.resolved = `file:vendor/${tgzName}`;
  entry.integrity = integrityOf(tgz);
  for (const field of COPIED_FIELDS) {
    if (manifest[field] === undefined) delete entry[field];
    else entry[field] = manifest[field];
  }
  lock.packages[""].dependencies["mdx-books"] = `file:vendor/${tgzName}`;
  fs.writeFileSync(lockFile, `${JSON.stringify(lock, null, 2)}\n`);
}
