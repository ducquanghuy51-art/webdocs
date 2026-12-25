# Web Docs

Thư mục làm việc chung cho bốn dự án. Cả bốn nằm chung **một kho git** này; mỗi dự án vẫn có **quy tắc riêng**.

| Thư mục | Là gì | Đọc trước khi làm |
|---|---|---|
| `fastdocs/` | Web bán sách (tài khoản, quyền đọc, tủ sách) | `fastdocs/AGENTS.md` |
| `js-compute-packages/` | Bộ thư viện `fast*` (tính toán, vẽ hình) | `js-compute-packages/AGENTS.md` |
| `js-interface-packages/` | Thành phần giao diện (`remotion-studio`, `slidekit-studio`, `mdx-book-studio`) | `js-interface-packages/remotion-studio/AGENTS.md`, `js-interface-packages/slidekit-studio/AGENTS.md`, `js-interface-packages/mdx-book-studio/AGENTS.md` |

## Cài trên máy mới

Cần Git và Node.js 22.18 trở lên. Chạy trong PowerShell:

```powershell
git clone https://github.com/ducquanghuy51-art/webdocs.git
cd webdocs
foreach ($d in "fastdocs","js-compute-packages","js-compute-packages/JSAtlas","js-interface-packages/mdx-book-studio","js-interface-packages/remotion-studio","js-interface-packages/slidekit-studio") { npm install --prefix $d }
npm run dev
```

Không nằm trong git, cần chép tay nếu muốn giữ: `.env.local`, `fastdocs/.local-data`, các thư mục `.published`.

## Lệnh chạy chung

Chạy ở thư mục gốc của kho:

| Lệnh | Làm gì |
|---|---|
| `npm run dev` | Mở web bán sách ở `http://localhost:3200` và trang xem sách ở `http://localhost:3102`; Ctrl+C một lần tắt cả hai |
| `npm run portal` | Mở **Trang chủ Web Docs** (`http://localhost:3300`) đồng thời khởi động cả 5 ứng dụng (`JSAtlas` `3000`, `remotion-studio` `3100`, `slidekit-studio` `3101`, `mdx-book-studio` `3102`, `FastDocs` `3200`) |
| `npm run sync:mdx-books` | Đóng gói `mdx-book-studio` và gắn vào web bán sách (`dev` và `check` tự làm khi mã `mdx-book-studio` đổi) |
| `npm run check` | Kiểm tra cả `mdx-book-studio` và web bán sách |
| `npm run status` | Mỗi dự án đang sửa gì; web bán sách đang dùng bản mdx-books nào |

Lệnh gốc không commit, không push, không đăng sách. Ba dự án nối nhau thế nào, chỗ còn làm tay: [js-interface-packages/mdx-book-studio/docs/guides/web-docs-layout.md](js-interface-packages/mdx-book-studio/docs/guides/web-docs-layout.md).

`.sync/` (dấu vân bản đã gắn) do lệnh tự tạo, không cần giữ.

## Phát triển trên Claude Cloud

Đọc [plan-085](docs/plans/plan-085_2026-12-24_chuan-bi-phat-trien-tren-claude-cloud.md) và [CLAUDE.md](CLAUDE.md) để tiếp tục từ thư mục gốc.

| Lệnh | Mục đích |
|---|---|
| `npm run cloud:doctor` | Kiểm tra Node.js, cấu trúc và các lockfile |
| `npm run cloud:setup` | Cài mới bằng lockfile, xây dựng thư viện theo thứ tự phụ thuộc |
| `npm run cloud:check` | Chạy kiểm tra và build toàn workspace, báo các bước chưa đạt |

Chạy `cloud:setup` trên bản checkout mới vì `npm ci` thay thế `node_modules`. Phiên Claude Code trên điện thoại dùng kho GitHub đã được kết nối với tài khoản. Trạng thái đưa mã lên GitHub và nghiệm thu cloud được ghi trong plan-085.
