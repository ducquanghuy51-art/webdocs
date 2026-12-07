# Web Docs

Thư mục làm việc chung cho bốn dự án. Mỗi dự án có **kho git riêng** và **quy tắc riêng**; gốc này chỉ có lệnh chạy chung.

| Thư mục | Là gì | Đọc trước khi làm |
|---|---|---|
| `mdx-book/` | Thư viện mdx-books: biên dịch sách MDX, trình đọc, theme; web xem trước | `mdx-book/AGENTS.md`, `mdx-book/docs/project/plan.md`, `progress.md` |
| `fastdocs/` | Web bán sách (tài khoản, quyền đọc, tủ sách) | `fastdocs/AGENTS.md` |
| `js-compute-packages/` | Bộ thư viện `fast*` (tính toán, vẽ hình) | `js-compute-packages/AGENTS.md` |
| `js-interface-packages/` | Thành phần giao diện (Remotion-Components) dùng `fast*` | `js-interface-packages/Remotion-Components/AGENTS.md` |

## Lệnh chạy chung

Chạy ở thư mục này (`D:\Docs Business\Web Docs`):

| Lệnh | Làm gì |
|---|---|
| `npm run dev` | Mở web bán sách ở `http://localhost:3000` và trang xem sách ở `http://localhost:3100`; Ctrl+C một lần tắt cả hai |
| `npm run sync:mdx-books` | Đóng gói mdx-book và gắn vào web bán sách (`dev` và `check` tự làm khi mã mdx-book đổi) |
| `npm run check` | Kiểm tra cả mdx-book và web bán sách |
| `npm run status` | Mỗi kho đang sửa gì; web bán sách đang dùng bản mdx-books nào |

Lệnh gốc không commit, không push, không đăng sách. Ba dự án nối nhau thế nào, chỗ còn làm tay: [mdx-book/docs/guides/web-docs-layout.md](mdx-book/docs/guides/web-docs-layout.md).

Gốc này là kho git riêng, chỉ giữ file chung; bốn thư mục dự án được bỏ qua trong `.gitignore`. `.sync/` (dấu vân bản đã gắn) do lệnh tự tạo, không cần giữ.
