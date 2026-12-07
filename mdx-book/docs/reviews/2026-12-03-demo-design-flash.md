# Chớp giao diện `classic` khi xem thử bằng `modern`

## 1. Đánh giá

### Yêu cầu
Chủ dự án thấy: mở ở chế độ `modern`, lúc trang đang hiện vẫn thấy lờ mờ `classic`. Tìm nguyên nhân và cách khắc phục. Không sửa mã khi đánh giá.

### Kết luận
**Lỗi có thật, do nút "Giao diện" của web xem trước, không do theme `modern` hay thư viện.** Cuốn sách khai `classic` mà bạn bấm "Giao diện: modern" thì máy chủ vẫn gửi trang `classic`; trình duyệt vẽ trang đó trước, mã chạy xong mới đổi sang `modern`. Chữ "lờ mờ" là hiệu ứng **mở bài hiện dần** của `classic` đang chạy dở trong khoảng đó. Cuốn khai sẵn `theme: modern` (xem với "Theo sách") không bị.

Khuyến nghị: cho máy chủ biết lựa chọn ngay từ đầu bằng cookie (phần 2).

### Phát hiện và bằng chứng
| Mã | Phát hiện | Bằng chứng (file, dòng) | Đã thấy hay nhận định |
|---|---|---|---|
| F1 | **Trang hiện `classic` trước rồi mới đổi sang `modern`** ở mọi lần mở trang sách và trang bài trong khu xem trước khi dùng nút "Giao diện". Lựa chọn chỉ lưu trong trình duyệt (`localStorage`), máy chủ không đọc được; thành phần luôn bắt đầu bằng "Theo sách" rồi mới đọc lựa chọn sau khi mã chạy | `demo/components/theme-choice.tsx` dòng 17–36 (bắt đầu bằng giá trị mặc định, đọc trong `useEffect`), dòng 88, 117–120; `demo/app/frame/[book]/page.tsx` dòng 24; `demo/app/frame/[book]/[lesson]/page.tsx` dòng 31 | Đã thấy và đo |
| F2 | **Hiệu ứng mở bài của `classic` làm cái chớp thành "bóng mờ":** đầu chương `classic` hiện dần từ trong suốt trong khoảng 0,5 giây (trễ thêm tới 0,2 giây). Lúc đổi giao diện, hiệu ứng còn đang chạy. Bản thân hiệu ứng không phải lỗi | `src/reader/themes/classic/layout.css` dòng 180–213 | Đã thấy (ảnh dừng hiệu ứng ở 0,25 giây) |

**Số đo** (web xem trước chạy `npm run dev`, tính từ lúc bắt đầu nạp trang, mỗi dòng một lượt):

| Trường hợp | Hiện đầu tiên | Đổi sang |
|---|---|---|
| Cuốn `classic`, chọn "modern", trang bài | `classic` ở 424ms | `modern` ở 942ms (khoảng 0,5 giây) |
| Cùng trang, lượt hai | `classic` ở 412ms | `modern` ở 635ms (khoảng 0,2 giây) |
| Cuốn `classic`, chọn "modern", trang sách | `classic` ở 260ms | `modern` ở 537ms |
| Như trên, chế độ "Đêm" | `classic` nền tối ở 345ms | `modern` ở 532ms (không lóe nền sáng) |
| Cuốn `modern`, chọn "classic" (chiều ngược) | `modern` ở 228ms | `classic` ở 352ms |
| Cuốn `modern`, "Theo sách" | `modern` ở 213ms | không đổi |
| Cuốn `classic`, "Theo sách" | `classic` ở 214ms | không đổi |

**Không ảnh hưởng:** HTML máy chủ gửi cho `modern-sample` (khu xem trước và khu "Sách đã đăng") đã là `modern`. Web bán sách dùng `BookTheme` theo `theme` của cuốn cũng dựng đúng từ máy chủ (nhận định theo mã `src/reader/themes/book-theme.tsx`; không chạy FastDocs). Chế độ màu không bị lỗi tương tự vì đã có đoạn mã chạy trước khi vẽ (`READER_PREFERENCES_SCRIPT`).

**Vì sao [xem tổng thể M7](2026-12-03-m7-overall.md) không bắt được:** lượt đo ở đó đo sau khi trang đã hiện xong, không theo dõi lúc đang nạp.

### Đã kiểm bằng cách nào
- Đọc các file nêu trên.
- `curl` lấy HTML máy chủ gửi, xem `data-style` của bốn địa chỉ.
- Trong trình duyệt: nạp trang trong khung phụ, ghi `data-style` và màu nền mỗi 10ms.
- Chụp trang đúng như máy chủ gửi (khung chặn mã), dừng hiệu ứng ở 0,25 giây.

### Chưa kiểm
- Bản build (`npm run build` rồi chạy): khoảng chớp có thể ngắn hơn, chưa đo.
- Firefox, Safari, điện thoại thật, mạng chậm.
- Không thấy tận mắt màn hình của chủ dự án; nếu bạn thấy bóng mờ cả ở `modern-sample` với "Theo sách" thì đó là chuyện khác, cần báo lại.

### Người đánh giá
Claude Code (Claude Sonnet 5.5), 03/12/2026, mốc git `8d3930f`, gói 0.31.4.

## 2. Kế hoạch sửa

Viết ngày 03/12/2026 theo yêu cầu "tìm cách khắc phục". **Duyệt cách A, sửa và đạt cùng ngày.**

### Các cách

| Cách | Làm gì | Được | Mất |
|---|---|---|---|
| **A. Ghi lựa chọn vào cookie** (khuyến nghị) | Bấm nút thì ghi thêm một cookie; máy chủ đọc cookie và dựng đúng giao diện ngay từ đầu | Hết chớp, kể cả khi mạng chậm | Sửa vài file của web xem trước. Ai đã chọn từ trước còn chớp đúng một lần, cho tới khi cookie được ghi |
| B. Giấu trang cho tới khi mã đọc xong lựa chọn | Trang để trống rồi mới hiện | Sửa ít | Thay chớp bằng trang trắng ở mọi lần mở, kể cả khi không dùng nút; mã hỏng thì không thấy gì |
| C. Bỏ nút "Giao diện" | Chỉ xem `modern` bằng cuốn khai sẵn `modern` | Không phải sửa gì thêm về sau | Mất khả năng xem thử cuốn bất kỳ bằng `modern` |

Không đề xuất tắt hiệu ứng mở bài của `classic`: làm vậy trang vẫn chớp, chỉ hết mờ, và đổi giao diện `classic` đã duyệt.

### Kế hoạch theo cách A

| Mã | Xử lý | Làm gì, ở file nào (hoặc lý do) | Chủ dự án tự kiểm: thao tác, phải thấy | Trạng thái |
|---|---|---|---|---|
| F1 | Sửa | `demo/components/theme-choice.tsx`: nút "Giao diện" ghi cả `localStorage` (để các khung đổi theo ngay như cũ) lẫn cookie `mdx-demo-design`; khi mở trang mà đã có lựa chọn cũ nhưng chưa có cookie thì ghi cookie. `demo/lib/` thêm một hàm đọc cookie ở máy chủ, giá trị lạ coi là "Theo sách". `demo/app/frame/[book]/page.tsx`, `demo/app/frame/[book]/[lesson]/page.tsx`: truyền giá trị đó vào `TrialArea` làm giá trị đầu. Thêm test cho việc chọn giao diện | `npm run dev`, mở "Giải tích qua mô hình", vào bài "Con lắc đơn", bấm "modern", tải lại vài lần: ngay hình đầu tiên đã là `modern`, không còn bóng chữ giữa trang kiểu `classic`. Chuyển bài trong khung cũng vậy. Bấm "Theo sách": trở lại `classic`, đầu chương hiện dần như cũ | Đạt |
| F2 | Không sửa | Hiệu ứng thuộc `classic` đã duyệt; hết F1 thì không còn chạy ở trang `modern` | — | — |

- **Thứ tự sửa:** một đợt.
- **Không đổi:** thư viện và gói (không lên số bản), hai theme, cú pháp, dữ liệu, quyền đọc, FastDocs, nội dung sách.
- **Ảnh hưởng tới lộ trình:** M7 đã đóng; đây là sửa lỗi của web xem trước, làm khi bạn duyệt. Không chen mốc nào đang làm.
- **Cần chủ dự án duyệt thêm:** không (không thêm thư viện). Cookie chỉ chứa một trong ba chữ `book`, `classic`, `modern`.
- **Cách tạm dùng khi chưa sửa:** xem `modern` bằng cuốn `modern-sample` với "Theo sách".
- **Kết quả AI tự kiểm sau khi sửa:** `npm run check` đạt (44 file, 967 test; test mới `tests/demo-design.test.ts`). HTML máy chủ gửi theo đúng cookie, giá trị lạ thì theo sách. Trên trình duyệt (`npm run dev`), bấm nút "modern" rồi đo: trang bài và trang sách chỉ có `modern` từ lần vẽ đầu; trường hợp lựa chọn cũ chưa có cookie chớp một lần (`classic` ở 149ms, `modern` ở 213ms), lần sau hết; chuyển bài trong khung vẫn `modern`; bấm "Theo sách" trở lại `classic`. Chưa đo bản build, Firefox, Safari, điện thoại thật.

## 3. Quyết định của chủ dự án

| Ngày | Quyết định: duyệt mã nào, làm lúc nào |
|---|---|
| 03/12/2026 | Yêu cầu đánh giá, chỉ nguyên nhân và tìm cách khắc phục |
| 03/12/2026 | Duyệt cách A, bảo sửa F1. F2 không sửa |
| 03/12/2026 | Xác nhận F1 **Đạt** |
