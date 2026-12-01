# Tiến độ dự án mdx-books

File này ghi **đã làm đến đâu**. Kế hoạch và tiêu chí nghiệm thu ở [plan.md](plan.md). Quy tắc cập nhật ở [AGENTS.md](../../AGENTS.md).

## Hiện tại

- **Giai đoạn:** M0 bước 1 đã **Đạt**. Bước 2 chưa làm. Trang thử chưa có gì về sách.
- **Đang chờ chủ dự án:** duyệt công cụ, file và phần bổ sung bài mẫu của bước 2 (plan.md mục 5) và cho phép làm.
- **Việc tiếp theo theo lộ trình:** M0 bước 2.
- **Đang vướng:** không có.

## Bảng tổng quan

Trạng thái chỉ dùng một trong bốn giá trị: **Chưa làm**, **Đang làm**, **Chờ bạn kiểm**, **Đạt**. "Đạt" chỉ ghi khi chủ dự án xác nhận.

| Bước | Trạng thái | Chủ dự án xác nhận | Mốc git |
|---|---|---|---|
| M0.1 Next.js trên ổ D | **Đạt** | 01/12/2026 | `37504a6` |
| M0.2 Bài mẫu lên trang | Đang làm | | |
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

### 01/12/2026: Bước 1 đạt; đề xuất bước 2

- **Đã làm:** ghi M0 bước 1 **Đạt** theo xác nhận của chủ dự án. Viết đề xuất công cụ và file cho bước 2 vào `plan.md`; cập nhật `architecture.md`. Chưa cài gói mới, chưa viết mã bước 2.
- **Cách xem:** `plan.md` mục 5, "Công cụ và file của bước 2".
- **Chưa kiểm:** các gói đề xuất mới được tra phiên bản và giấy phép của chính gói đó; chưa cài, chưa thử tương thích, chưa xem các gói kéo theo.
- **Phát hiện:** bài mẫu `syntax.md` mục 10 thiếu `Proof` dù tiêu chí bước 2 có liệt kê; đã đề xuất bổ sung, chờ duyệt.
- **Tiếp theo:** M0 bước 2, khi được cho phép.

### 01/12/2026: M0 bước 1, Next.js trên ổ D

**Đã làm:**
- Tạo `package.json`, `package-lock.json`, `.gitignore`, `.claude/launch.json` (để ứng dụng Claude chạy được trang xem trước), `demo/` (4 file), `src/core/probe.ts`.
- Cài bản cố định: `next` 16.4.6, `react` 19.3.1, `react-dom` 19.3.1, `typescript` 5.9.3, `@types/node` 22.20.7, `@types/react` 19.3.3, `@types/react-dom` 19.3.0. Chạy với Node 22.20.0, npm 11.6.2.
- Chọn TypeScript 5.9.3 dù npm đã có 7.0.2: chọn bản cũ hơn để tránh rủi ro tương thích. **Chưa thử bản 6 và 7.**
- Lệnh `dev` gắn `-H localhost` để trang thử chỉ mở trên máy này.
- Sửa một dòng ở `AGENTS.md` mục 0: câu "giai đoạn hiện tại là thảo luận" không còn đúng, đổi thành chỉ viết mã cho việc đã được cho phép.

**Chủ dự án tự kiểm** (mở PowerShell tại thư mục dự án):
1. `npm run dev`, mở `http://localhost:3000`: thấy tiêu đề "mdx-books: trang thử bước 1", dòng chữ có dấu và dòng lấy từ `probe.ts`.
2. Sửa chữ trong thẻ `<h1>` ở `demo/app/page.tsx`, lưu: trang đổi theo.
3. Sửa chuỗi trong `src/core/probe.ts`, lưu: dòng cuối trên trang đổi theo.
4. Nhấn `Ctrl+C`, chạy `npm run check`: kết thúc không lỗi.
5. Trong `src/core/probe.ts`, thay cả chuỗi (gồm dấu nháy) bằng `123`, chạy lại `npm run check`: báo `error TS2322` ở `src/core/probe.ts`. Hoàn tác thì hết lỗi.

**AI đã kiểm:** cả 5 mục trên đều đạt khi AI chạy. Mục 2, 3: trang đổi mà không tải lại trang. Cài đặt báo 0 lỗ hổng đã biết (`npm audit`). Next.js không sửa `AGENTS.md`. Trên ổ exFAT chưa thấy lỗi nào trong các phép thử này.

**Ghi nhận:** một thẻ trình duyệt cũ có báo lỗi kết nối WebSocket sau khi máy chủ được khởi động lại; mở thẻ mới thì kết nối được, không có lỗi.

**Chưa kiểm:** trình duyệt riêng của chủ dự án; chạy lâu dài trên exFAT; số lượng file lớn; `demo/` dùng thư viện ngoài được khai trong mã `src/`.

**Tiếp theo:** chủ dự án kiểm. Chưa làm bước 2.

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
