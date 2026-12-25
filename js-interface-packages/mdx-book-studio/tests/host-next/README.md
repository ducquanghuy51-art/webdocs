# Dự án mẫu: web Next.js dùng mdx-books

Một web nhỏ **chỉ dùng gói đã đóng** (`mdx-books/core`, `/reader`, `/server`, `/themes/editorial.css`, `/themes/modern.css`, `/themes/blueprint.css`), để chứng minh một dự án tách biệt cài và dùng được thư viện. Hướng dẫn đầy đủ: [host-guide.md](../../docs/technical/host-guide.md).

Không chạy trực tiếp ở thư mục này: `package.json` tham chiếu `mdx-books.tgz` nằm cạnh nó. Cách thử đầy đủ (đóng gói, cài, đăng sách, build, dò): chạy `npm run test:host` ở gốc dự án.

| File | Việc |
|---|---|
| `lib/host.js` | Tạo cổng đọc, quyết quyền đọc giả lập (cookie `as`), liệt kê sách |
| `app/page.jsx` | Chọn sách, công tắc "Xem như" |
| `app/[book]/page.jsx` | Trang sách (mục lục có nhãn "Khóa") |
| `app/[book]/[lesson]/page.jsx` | Trang bài: đọc qua cổng, bài khóa hiện màn hình khóa |
| `app/[book]/search/page.jsx` | Trang tìm kiếm: `gate.search`, `SearchForm`, `SearchResults` (chạy cả khi tắt JavaScript) |
| `app/api/asset/route.js` | Trả ảnh qua cổng (kiểm quyền bài chứa ảnh) |
| `app/api/media/route.js` | Trả âm thanh qua cổng, có Range (206/416) |
| `app/api/simulation/route.js` | Trả file mô phỏng qua cổng, đặt nguyên văn tiêu đề bảo mật |
| `app/api/as/route.js` | Đặt cookie giả lập người đọc |