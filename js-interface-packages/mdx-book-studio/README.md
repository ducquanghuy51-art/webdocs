# mdx-books

Thư viện cá nhân hiển thị sách giáo dục, khoa học kỹ thuật thành trang web, để web nào cũng tích hợp được (ví dụ web bán sách).

## Muốn tìm gì thì mở file nào

| Bạn muốn | Mở |
|---|---|
| Biết dự án đã làm đến đâu | [Tiến độ](docs/project/progress.md) |
| Xem quyết định đã chốt, lộ trình, tiêu chí tự kiểm | [Kế hoạch](docs/project/plan.md) |
| Viết bài: thẻ, công thức, bài tập, hình | [Cú pháp soạn bài](docs/authoring/syntax.md) |
| Tạo sách, thêm chương, thêm bài | [Cấu trúc sách](docs/authoring/book-structure.md) |
| Hình dung toàn bộ quy trình tạo, đăng, upload Supabase và đọc một cuốn sách | [Vòng đời một cuốn sách](docs/guides/book-lifecycle.md) |
| Biết mỗi cuốn trong `examples/books/` dùng để làm gì | [Sách mẫu và sách thử](examples/books/README.md) |
| Hiểu cấu trúc thư mục và mã | [Kiến trúc](docs/technical/architecture.md) |
| Đăng sách, quay lại bản cũ, dọn, sao lưu (sổ tay có lệnh thật) | [Sổ tay đăng sách](docs/technical/operations.md) |
| Xem thư mục sách đã đăng gồm những file gì, lệnh publish | [Định dạng sách đã đăng](docs/technical/publish-format.md) |
| Biết cổng đọc kiểm quyền thế nào, web dùng thư viện phải làm gì | [Cổng đọc](docs/technical/reader-gate.md) |
| Biết tìm kiếm hoạt động và giữ kín bài khóa thế nào | [Tìm kiếm](docs/technical/search.md) |
| Tích hợp mdx-books vào một web bất kỳ | [Hướng dẫn tích hợp](docs/technical/host-guide.md), ví dụ chạy được ở [`tests/host-next`](tests/host-next/README.md) |
| Biết khi nào nâng phiên bản gói và cái gì đã đổi | [Quy ước phiên bản](docs/technical/versioning.md), [Ghi thay đổi](docs/technical/changelog.md) |
| Xem quy tắc giao diện `editorial`, `modern`, `blueprint`, `chalkboard`: màu, phông, công thức | [Theme](docs/technical/theme.md) |
| Biết các dự án nằm cạnh mdx-book trong thư mục Web Docs nối nhau thế nào, và lệnh chạy chung | [Thư mục Web Docs](docs/guides/web-docs-layout.md) |
| Viết thêm một template sách (`Book*Section`) theo mẫu vàng | [Template sách theo mẫu vàng](docs/guides/book-template-gold-sample.md) |
| Xem các lựa chọn nhỏ AI đã tự quyết | [Lựa chọn giao diện](docs/technical/ui-choices.md) |
| Xem lại đánh giá và kế hoạch sửa | [Đánh giá và kế hoạch sửa](docs/reviews/README.md) |
| Xem quy tắc AI phải theo | [AGENTS.md](AGENTS.md) |

## Nhóm tài liệu

| Thư mục | Nội dung |
|---|---|
| `docs/project/` | Quản lý dự án: làm gì, đến đâu |
| `docs/authoring/` | Soạn sách |
| `docs/guides/` | Hướng dẫn tổng quan, giải thích toàn cảnh |
| `docs/library-plans/` | Kế hoạch dài hạn của bộ thư viện `fast*` và danh mục component MDX (tài liệu thiết kế, không phải thư viện đang chạy) |
| `docs/technical/` | Phát triển và vận hành |
| `docs/reviews/` | Đánh giá, so sánh, rà soát và kế hoạch sửa tương ứng; mỗi chủ đề một file |

Ở thư mục gốc, `AGENTS.md` chứa quy tắc, `CLAUDE.md` chỉ dùng để nạp file đó.
