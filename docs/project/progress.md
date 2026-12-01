# Tiến độ dự án mdx-books

File này ghi **đã làm đến đâu**. Kế hoạch và tiêu chí nghiệm thu ở [plan.md](plan.md). Quy tắc cập nhật ở [AGENTS.md](../../AGENTS.md).

## Hiện tại

- **Giai đoạn:** trước M0. **Chưa viết mã, chưa có gì để xem trên trang.**
- **Đang chờ chủ dự án:** duyệt tiêu chí nghiệm thu M0 (plan.md mục 5) và lệnh bắt đầu. Có thể chỉ cho phép bước 1.
- **Việc tiếp theo theo lộ trình:** M0 bước 1.
- **Đang vướng:** không có lỗi nào được ghi nhận vì chưa chạy mã.

## Bảng tổng quan

Trạng thái chỉ dùng một trong bốn giá trị: **Chưa làm**, **Đang làm**, **Chờ bạn kiểm**, **Đạt**. "Đạt" chỉ ghi khi chủ dự án xác nhận.

| Bước | Trạng thái | Chủ dự án xác nhận | Mốc git |
|---|---|---|---|
| M0.1 Next.js trên ổ D | Chưa làm | | |
| M0.2 Bài mẫu lên trang | Chưa làm | | |
| M0.3 Xem trước và báo lỗi | Chưa làm | | |
| M0.4 Đóng gói và cài thử | Chưa làm | | |
| M1.1 Chữ và màu | Chưa làm | | |
| M1.2 Bố cục | Chưa làm | | |
| M1.3 Khối nền | Chưa làm | | |
| M1.4 Khối bổ trợ | Chưa làm | | |
| M1.5 Bài tập | Chưa làm | | |
| M1.6 Hình | Chưa làm | | |
| M2 Trình đọc và sách | Chưa làm | | |
| M3 Xuất bản và quyền đọc | Chưa làm | | |
| M4 Tìm kiếm | Chưa làm | | |
| M5 Tương tác | Chưa làm | | |

## Nhật ký

Mục mới nhất nằm trên. Các mục cũ giữ tên và đường dẫn file tại thời điểm ghi.

### 01/12/2026: Nhiều sách thử và trang chọn sách (trước M0)

- **Đã làm:** chủ dự án duyệt thêm trang chọn sách vào M0 bước 3. Cập nhật `plan.md` (quyết định, lộ trình, tiêu chí bước 3), `AGENTS.md` (quy tắc "Sách thử nghiệm"; quy tắc cập nhật mọi file liên quan), `book-structure.md`, `architecture.md`. `README.md` không đổi vì không thêm hay chuyển tài liệu.
- **Cách xem:** `plan.md` mục 5, bảng "Bước 3"; `AGENTS.md` mục 4 và 8.
- **Chưa kiểm:** chưa có mã và chưa có `books/`, nên trang chọn sách chưa tồn tại.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Gộp kế hoạch sửa vào file đánh giá (trước M0)

- **Đã làm:** chủ dự án duyệt cách "một chủ đề, một file"; cập nhật mẫu và danh sách trong `docs/reviews/README.md`; đổi quy tắc thành "Đánh giá và kế hoạch sửa" trong `AGENTS.md`; cập nhật mô tả ở `README.md`, `architecture.md`. Không tạo thư mục mới.
- **Cách xem:** mở `docs/reviews/README.md`.
- **Chưa kiểm:** chưa có bản đánh giá nào để thử mẫu và quy tắc.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Nơi lưu đánh giá (trước M0)

- **Đã làm:** chủ dự án duyệt; tạo `docs/reviews/README.md` (danh sách trống và mẫu); thêm quy tắc "Lưu đánh giá" vào `AGENTS.md`; cập nhật `README.md`, `architecture.md`. Chưa chép lại đánh giá cũ trên chat.
- **Cách xem:** mở `README.md`, bấm liên kết "Đánh giá".
- **Chưa kiểm:** chưa có bản đánh giá nào để thử quy tắc.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Sắp xếp tài liệu (trước M0)

- **Đã làm:** chuyển tài liệu vào `docs/project/`, `docs/authoring/`, `docs/technical/`; đổi `PLAN.md`, `PROGRESS.md` thành `plan.md`, `progress.md`; tạo `README.md`; sửa đường dẫn và quy tắc đặt tên, đặt tài liệu. Không đổi quyết định về sản phẩm, chưa viết mã.
- **Cách xem:** mở `README.md` rồi bấm từng liên kết.
- **Đã kiểm:** liên kết giữa các file `.md` trỏ tới file có thật (kiểm bằng lệnh). **Chưa kiểm:** liên kết tới tiêu đề trong trang; việc công cụ AI khác đọc đúng đường dẫn mới.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Chốt cấu trúc dự án (trước M0)

- **Đã làm:** chủ dự án duyệt cấu trúc; viết `docs/architecture.md`; đổi thư mục web xem trước từ `app/` thành `demo/`; thay sơ đồ trong `PLAN.md` bằng dẫn chiếu; thêm phép thử `demo/` dùng mã trong `src/` vào tiêu chí M0 bước 1. Chỉ sửa tài liệu.
- **Cách xem:** mở `docs/architecture.md`; xem `PLAN.md` mục 3.3 và bảng "Bước 1" ở mục 5.
- **Chưa kiểm:** Next.js trên exFAT; `demo/` dùng mã trong `src/`.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Tạo file theo dõi tiến độ

- **Đã làm:** tạo `PROGRESS.md`; thêm quy tắc cập nhật vào `AGENTS.md`; chuyển trạng thái hiện tại từ `PLAN.md` sang đây.
- **Cách xem:** mở file này.
- **Chưa kiểm:** chưa biết công cụ AI khác có tuân theo quy tắc cập nhật không.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Giai đoạn thảo luận (ghi lại từ lịch sử git)

File này chưa có vào lúc đó. Danh sách dưới đây tóm tắt các mốc đã lưu. Toàn bộ là **tài liệu**, không có mã.

| Mốc git | Nội dung |
|---|---|
| `a0b7927` | Tạo kế hoạch, quy tắc và bản nháp cú pháp |
| `e3ccbf7` | Chốt cách xử lý lựa chọn nhỏ; quy tắc bám lộ trình |
| `ce3a516` | Quy tắc tự khuyến nghị bước tiếp theo |
| `be6dd4f` | Chốt ba mức duyệt; tên file, thư mục bằng tiếng Anh |
| `0c9713f` | Viết đầy đủ tài liệu cú pháp và cấu trúc sách |
| `5cfc449` | Nhiều lời giải, thẻ `Table`; duyệt hai tài liệu |
| `1f2d760` | Duyệt `AGENTS.md` |
| `57d0328` | Thêm tiêu chí nghiệm thu M0 và M1; quy tắc nghiệm thu. **Tiêu chí M0 chưa được duyệt** |
