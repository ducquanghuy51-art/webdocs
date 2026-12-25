// Đóng gói mdx-books từ mdx-book, gắn vào fastdocs/vendor, cập nhật fastdocs/package.json và cài lại.
//   npm run sync:mdx-books           (luôn làm)
//   node scripts/sync-mdx-books.mjs  (chỉ làm khi mã mdx-book mới hơn bản đã gắn)
// Không đổi số phiên bản của mdx-book; không commit, không push.
import { FASTDOCS, MDX_BOOK, STATE_FILE, fs, mdxBookFingerprint, mdxBooksIsStale, mdxBooksVersionInFastdocs, path, readJson, run } from "./common.mjs";
import { spawnSync } from "node:child_process";
import { updateLock } from "./fastdocs-lock.mjs";

export function syncMdxBooks({ force = false } = {}) {
  if (!force && !mdxBooksIsStale()) {
    console.log(`✔ FastDocs đang dùng mdx-books ${mdxBooksVersionInFastdocs()}, đã là bản mới nhất của mdx-book; bỏ qua.`);
    return 0;
  }
  const fingerprint = mdxBookFingerprint();
  const version = readJson(path.join(MDX_BOOK, "package.json")).version;
  console.log(`⟳ Gắn mdx-books ${version} (từ mdx-book-studio) vào FastDocs...`);
  if (run(MDX_BOOK, ["run", "pack:lib"], "mdx-book-studio: đóng gói (npm run pack:lib)") !== 0) {
    console.error("✖ Đóng gói mdx-book-studio lỗi; FastDocs giữ nguyên bản cũ.");
    return 1;
  }
  const tgz = `mdx-books-${version}.tgz`;
  const packed = path.join(MDX_BOOK, ".pack", tgz);
  if (!fs.existsSync(packed)) {
    console.error(`✖ Không thấy ${packed} sau khi đóng gói.`);
    return 1;
  }
  const vendor = path.join(FASTDOCS, "vendor");
  fs.mkdirSync(vendor, { recursive: true });
  for (const name of fs.readdirSync(vendor)) {
    if (/^mdx-books-.*\.tgz$/.test(name) && name !== tgz) fs.rmSync(path.join(vendor, name));
  }
  fs.copyFileSync(packed, path.join(vendor, tgz));

  const pkgFile = path.join(FASTDOCS, "package.json");
  const raw = fs.readFileSync(pkgFile, "utf8");
  const next = raw.replace(/("mdx-books"\s*:\s*")file:vendor\/mdx-books-[^"]*\.tgz(")/, `$1file:vendor/${tgz}$2`);
  if (next === raw && !raw.includes(`file:vendor/${tgz}`)) {
    console.error('✖ Không thấy dòng "mdx-books": "file:vendor/..." trong fastdocs/package.json.');
    return 1;
  }
  if (next !== raw) fs.writeFileSync(pkgFile, next);
  updateLock(FASTDOCS, tgz);

  const targetPkgDir = path.join(FASTDOCS, "node_modules", "mdx-books");
  if (fs.existsSync(targetPkgDir)) {
    fs.rmSync(path.join(targetPkgDir, "dist"), { recursive: true, force: true });
    const tarRes = spawnSync("tar", ["-xzf", path.join(vendor, tgz), "-C", targetPkgDir, "--strip-components=1"], {
      stdio: "inherit",
    });
    if (tarRes.status !== 0) {
      console.error("✖ Giải nén mdx-books sang fastdocs/node_modules/mdx-books lỗi.");
      return 1;
    }
  } else if (run(FASTDOCS, ["install", `file:vendor/${tgz}`, "--no-package-lock", "--no-audit", "--no-fund"], "fastdocs: cài lại (npm install)") !== 0) {
    console.error("✖ Cài lại ở fastdocs lỗi.");
    return 1;
  }
  fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
  fs.writeFileSync(STATE_FILE, JSON.stringify({ fingerprint, version, at: new Date().toISOString() }, null, 2));
  console.log(`✔ FastDocs đã gắn mdx-books ${version}.`);
  return 0;
}

if (process.argv[1]?.endsWith("sync-mdx-books.mjs")) {
  process.exit(syncMdxBooks({ force: process.argv.includes("--force") }));
}
