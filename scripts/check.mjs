// Kiểm tra cả hai dự án. Dừng ở dự án đầu tiên lỗi và nói rõ.
import { FASTDOCS, MDX_BOOK } from "./common.mjs";
import { syncMdxBooks } from "./sync-mdx-books.mjs";
import { run } from "./common.mjs";

const steps = [
  ["mdx-book-studio", MDX_BOOK, ["run", "check"]],
  ["fastdocs (kiểm kiểu)", FASTDOCS, ["run", "typecheck"]],
  ["fastdocs (test)", FASTDOCS, ["test"]],
  ["fastdocs (build)", FASTDOCS, ["run", "build"]],
];

if (syncMdxBooks() !== 0) {
  console.error("\n✖ KIỂM TRA DỪNG: không gắn được mdx-books mới nhất vào FastDocs.");
  process.exit(1);
}
for (const [label, cwd, args] of steps) {
  if (run(cwd, args, `${label}: npm ${args.join(" ")}`) !== 0) {
    console.error(`\n✖ KIỂM TRA DỪNG: lỗi ở ${label}.`);
    process.exit(1);
  }
}
console.log("\n✔ Đạt cả hai dự án: mdx-book-studio và fastdocs.");
