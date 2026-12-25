import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FASTDOCS_DIR = path.resolve(__dirname, "..");
const MDX_BOOK_DIR = path.resolve(FASTDOCS_DIR, "..", "js-interface-packages", "mdx-book-studio");
const VENDOR_DIR = path.join(FASTDOCS_DIR, "vendor");
const NPM_CMD = process.platform === "win32" ? "npm.cmd" : "npm";

const EXEC_OPTS = { shell: process.platform === "win32", stdio: "inherit" };

console.log("1. Building mdx-book-studio library...");
execFileSync(NPM_CMD, ["run", "build:lib"], { cwd: MDX_BOOK_DIR, ...EXEC_OPTS });

console.log("2. Packing mdx-books tarball into fastdocs/vendor...");
execFileSync(NPM_CMD, ["pack", "--pack-destination", VENDOR_DIR], {
  cwd: MDX_BOOK_DIR,
  ...EXEC_OPTS,
});

console.log("3. Installing updated mdx-books into fastdocs...");
execFileSync(NPM_CMD, ["install", "--prefer-offline", "--no-audit", "--no-fund"], {
  cwd: FASTDOCS_DIR,
  ...EXEC_OPTS,
});

console.log("✔ Synced mdx-books -> fastdocs cleanly.");
