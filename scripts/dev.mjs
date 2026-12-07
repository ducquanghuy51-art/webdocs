// Mở cùng lúc web bán sách (FastDocs) và trang xem sách (mdx-book). Một Ctrl+C tắt cả hai.
import { FASTDOCS, MDX_BOOK, path, spawn, spawnSync } from "./common.mjs";
import { syncMdxBooks } from "./sync-mdx-books.mjs";
import readline from "node:readline";

const SERVERS = [
  { name: "fastdocs", cwd: FASTDOCS, args: ["run", "dev", "--", "-p", "3000"], url: "http://localhost:3000" },
  { name: "mdx-book", cwd: MDX_BOOK, args: ["run", "dev", "--", "-p", "3100"], url: "http://localhost:3100" },
];

if (syncMdxBooks() !== 0) {
  console.error("✖ Không gắn được mdx-books mới nhất vào FastDocs; chưa mở máy chủ.");
  process.exit(1);
}

console.log("\nĐang mở hai máy chủ:");
for (const s of SERVERS) console.log(`  ${s.name.padEnd(9)} ${s.url}`);
console.log("Bấm Ctrl+C một lần để tắt cả hai.\n");

const children = SERVERS.map((s) => {
  const child = spawn("npm", s.args, { cwd: s.cwd, shell: true, stdio: ["ignore", "pipe", "pipe"] });
  for (const stream of [child.stdout, child.stderr]) {
    readline.createInterface({ input: stream }).on("line", (line) => console.log(`[${s.name}] ${line}`));
  }
  child.on("exit", (code) => { if (!stopping) console.log(`[${s.name}] đã dừng (mã ${code})`); });
  return child;
});

let stopping = false;
function stopAll() {
  if (stopping) return;
  stopping = true;
  console.log("\nĐang tắt cả hai máy chủ...");
  for (const child of children) {
    if (child.pid) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  }
  process.exit(0);
}
process.on("SIGINT", stopAll);
process.on("SIGTERM", stopAll);

// Dùng khi thử tự động: tự tắt sau số mili giây này (không đặt thì chỉ Ctrl+C mới tắt).
if (process.env.WEBDOCS_DEV_AUTOSTOP_MS) setTimeout(stopAll, Number(process.env.WEBDOCS_DEV_AUTOSTOP_MS));
