// Tóm tắt: mỗi dự án đang sửa gì, FastDocs dùng bản mdx-books nào.
import { FASTDOCS, MDX_BOOK, ROOT, fs, mdxBooksIsStale, mdxBooksVersionInFastdocs, path, readJson, spawnSync } from "./common.mjs";

function git(cwd, args) {
  const result = spawnSync("git", args, { cwd, encoding: "utf8" });
  return result.status === 0 ? result.stdout.trim() : "?";
}

for (const dir of [MDX_BOOK, FASTDOCS, path.join(ROOT, "js-compute-packages"), path.join(ROOT, "js-interface-packages")]) {
  const name = path.basename(dir);
  if (!fs.existsSync(dir)) {
    console.log(`${name.padEnd(22)} không thấy thư mục`);
    continue;
  }
  const branch = git(dir, ["rev-parse", "--abbrev-ref", "HEAD"]);
  const changes = git(dir, ["status", "--porcelain", "--", "."]).split("\n").filter(Boolean).length;
  const last = git(dir, ["log", "--oneline", "-1", "--", "."]);
  console.log(`${name.padEnd(22)} nhánh ${branch}, ${changes} file đang sửa, commit mới nhất: ${last}`);
}

const attached = mdxBooksVersionInFastdocs();
const latest = readJson(path.join(MDX_BOOK, "package.json")).version;
const stale = mdxBooksIsStale();
console.log(`\nmdx-books: FastDocs đang dùng ${attached ?? "?"}; mdx-book hiện là ${latest}.`);
console.log(stale ? "→ FastDocs CHƯA khớp mã mới nhất của mdx-book (npm run sync:mdx-books, hoặc npm run dev sẽ tự gắn)." : "→ Khớp: FastDocs đang dùng bản mới nhất.");
