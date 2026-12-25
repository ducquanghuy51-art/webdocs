// Tóm tắt trạng thái Monorepo Web Docs (6 khu vực) và độ khớp bản mdx-books trong FastDocs.
import {
  FASTDOCS,
  MDX_BOOK,
  ROOT,
  fs,
  mdxBooksIsStale,
  mdxBooksVersionInFastdocs,
  path,
  readJson,
  spawnSync,
} from "./common.mjs";

const AREAS = [
  { key: "root", label: "webdocs (gốc)", prefix: null, dir: ROOT },
  { key: "fastdocs", label: "fastdocs", prefix: "fastdocs/", dir: FASTDOCS },
  {
    key: "js-compute-packages",
    label: "js-compute-packages",
    prefix: "js-compute-packages/",
    dir: path.join(ROOT, "js-compute-packages"),
  },
  {
    key: "mdx-book-studio",
    label: "mdx-book-studio",
    prefix: "js-interface-packages/mdx-book-studio/",
    dir: MDX_BOOK,
  },
  {
    key: "remotion-studio",
    label: "remotion-studio",
    prefix: "js-interface-packages/remotion-studio/",
    dir: path.join(ROOT, "js-interface-packages", "remotion-studio"),
  },
  {
    key: "slidekit-studio",
    label: "slidekit-studio",
    prefix: "js-interface-packages/slidekit-studio/",
    dir: path.join(ROOT, "js-interface-packages", "slidekit-studio"),
  },
];

function git(args) {
  const result = spawnSync("git", args, { cwd: ROOT, encoding: "utf8" });
  if (result.error || result.status !== 0) return null;
  return result.stdout.trimEnd();
}

function classifyPath(relPath) {
  const normalized = relPath.replaceAll("\\", "/").replace(/^"|"$/g, "");
  for (const area of AREAS) {
    if (area.prefix && (normalized.startsWith(area.prefix) || normalized === area.prefix.slice(0, -1))) {
      return area.key;
    }
  }
  return "root";
}

const hasRootGit = fs.existsSync(path.join(ROOT, ".git"));
const branch = hasRootGit
  ? git(["symbolic-ref", "--short", "HEAD"]) ?? git(["rev-parse", "--abbrev-ref", "HEAD"])
  : null;
const lastCommit = hasRootGit ? git(["log", "--oneline", "-1"]) : null;
const porcelain = hasRootGit ? git(["status", "--porcelain"]) : null;

if (!hasRootGit || branch === null || porcelain === null) {
  console.log("Git ở gốc: chưa khả dụng (chưa cài git hoặc chưa khởi tạo d:\\webdocs\\.git).");
  for (const area of AREAS) {
    const exists = fs.existsSync(area.dir);
    console.log(`  ${area.label.padEnd(22)} ${exists ? "có thư mục" : "không thấy thư mục"}`);
  }
} else {
  const counts = Object.fromEntries(AREAS.map((a) => [a.key, 0]));
  for (const line of porcelain.split(/\r?\n/)) {
    if (!line.trim()) continue;
    const rawPath = line.slice(3).split(" -> ").pop() ?? "";
    counts[classifyPath(rawPath)] += 1;
  }

  console.log(`Monorepo webdocs: nhánh ${branch}, commit mới nhất: ${lastCommit || "(chưa có commit)"}`);
  for (const area of AREAS) {
    const exists = fs.existsSync(area.dir);
    if (!exists) {
      console.log(`  ${area.label.padEnd(22)} không thấy thư mục`);
      continue;
    }
    console.log(`  ${area.label.padEnd(22)} ${counts[area.key]} thay đổi`);
  }
}

const attached = mdxBooksVersionInFastdocs();
const latest = readJson(path.join(MDX_BOOK, "package.json")).version;
const stale = mdxBooksIsStale();
console.log(`\nmdx-books: FastDocs đang dùng ${attached ?? "?"}; mdx-book-studio hiện là ${latest}.`);
console.log(
  stale
    ? "→ FastDocs CHƯA khớp mã mới nhất của mdx-book-studio (chạy npm run sync:mdx-books, hoặc npm run dev/portal sẽ tự gắn)."
    : "→ Khớp: FastDocs đang dùng bản mới nhất.",
);
