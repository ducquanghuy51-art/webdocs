# Hậu kiểm plan-078 — Giao diện Examples của JSAtlas

- **Ngày:** 2026-12-21
- **Trạng thái:** Hoàn tất hậu kiểm; ghi rõ giới hạn baseline trước triển khai
- **Tiền nhiệm (Trước đó):** [plan-078 — Đại tu Giao diện Examples của JSAtlas](../plans/plan-078_2026-12-21_dai-tu-giao-dien-examples-jsatlas.md) · [rev-103 — Đánh giá giao diện Examples của JSAtlas](rev-103_2026-12-21_danh-gia-giao-dien-examples-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** Không có; đây là báo cáo đóng chuỗi hậu kiểm của plan-078. Các phần nội dung/độ phủ còn lại cần quyết định trong một kế hoạch riêng.

## Tóm tắt

GĐ1–7 đã hoàn thành trong phạm vi Examples của `js-compute-packages/JSAtlas`. Cả ba phát hiện P1 trong rev-103 đã được xử lý: luồng đọc ưu tiên hơn, compare không còn lấy số dòng làm bằng chứng lợi ích, và hai code pane chỉ đặt cạnh nhau khi vùng nội dung đủ rộng. Hai nhóm P2 về trạng thái accessibility và empty state được cải thiện. Nội dung hướng dẫn theo từng bước và độ phủ ví dụ vẫn là quyết định biên tập riêng, vì schema ví dụ hiện có không chứa dữ liệu bước giải và không có nội dung mới được duyệt.

Không phát hiện P0/P1 trong craft pass. Một P2 còn lại là breadcrumb của shell rút gọn tên ví dụ ở viewport 1024px; tiêu đề H1 đầy đủ và vùng Examples không bị che.

Phép đo baseline hiệu năng **trước** triển khai không được ghi ở GĐ0.2 và không thể khôi phục hồi tố. Build hiện tại được đo để lưu trạng thái sau; vì thiếu điểm trước, báo cáo không khẳng định mức tăng/giảm tải.

## Phạm vi và căn cứ

- Đối chiếu từng phát hiện trong [rev-103](rev-103_2026-12-21_danh-gia-giao-dien-examples-jsatlas.md) với các giai đoạn của [plan-078](../plans/plan-078_2026-12-21_dai-tu-giao-dien-examples-jsatlas.md).
- Rà cùng ví dụ FastGeo dài trên viewport `1600×1000`, `1024×900`, `640×900` và `390×844`; xem light/dark, compare, loading, error, SVG fullscreen và empty state FastGraph.
- Ghi số build production hiện tại bằng `npm run build`; không có artifact baseline trước thay đổi để so sánh.
- Phạm vi sản phẩm là `js-compute-packages/JSAtlas`; không sửa API, schema hoặc package ngoài JSAtlas. Các tài liệu kế hoạch/hậu kiểm nằm tại `docs/` gốc.

## Đối chiếu phát hiện rev-103

| Phát hiện rev-103 | Kết quả | Bằng chứng hoặc quyết định |
| --- | --- | --- |
| **P1 — Không có hành trình đọc ưu tiên** | **Đã xử lý ở cấp bố cục; còn giới hạn biên tập** | Bài toán và kết quả mong đợi đứng trước workspace; tab code có mô tả mục đích. Chưa có stepper dựng hình → tính toán → kiểm chứng → kết xuất vì dữ liệu `JsLibraryExampleSections` chưa có mapping bước/đoạn. Không thêm mapping giả chỉ để tạo hình thức. |
| **P1 — “Tiết kiệm N dòng” thiếu căn cứ** | **Đã xử lý** | Đã bỏ kết luận tiết kiệm dòng. Compare ghi rõ core imports + tính toán so với phép tính JS tự cài đặt và nói rõ thiết lập/format có thể khác nhau. Line count còn lại chỉ là metadata trung tính. |
| **P1 — Hai code pane hẹp khó đọc** | **Đã xử lý** | Container query chỉ bật hai cột từ `984px` vùng nội dung. Ở `1600px`, mỗi pane đo được `588.5px`; ở `1024px` và `390px` xếp dọc. `document.scrollWidth` không vượt viewport tại các kích thước đã đo. Cuộn ngang source nằm trong code pane. |
| **P2 — Ví dụ giống công cụ hơn bài học** | **Đã xử lý một phần; quyết định phần còn lại** | Thứ tự bài toán → kết quả → code rõ hơn. Chưa bổ sung lời giải theo từng bước vì cần nội dung chuyên môn và mapping code được biên tập; tách khỏi đợt đại tu giao diện. |
| **P2 — Trạng thái chọn không được truyền đạt cho AT** | **Đã xử lý** | Mode code và kiểu kết quả runner dùng `tablist`/`tab`/`tabpanel`, `aria-selected`, roving `tabIndex`, Arrow/Home/End. Compare dùng `aria-pressed`; runner có `aria-busy`/status live region; SVG fullscreen quản lý focus và Escape. |
| **P2 — Empty state làm Examples có vẻ bỏ dở** | **Đã xử lý lối đi; độ phủ nội dung còn mở** | Empty state ngắn, trung tính, đưa người dùng về tổng quan và danh mục API; không còn hướng người dùng tới file nội bộ. Trong 12 package hiện có 3 package có ví dụ (FastGeo, FastCalc, FastStats); không tự tạo nội dung để lấp 9 package còn lại. |

## Kết quả craft pass

- **1600px:** workspace code/runner cạnh nhau; compare có hai cột rộng, tiêu đề/tag wrap hợp lý.
- **1024px:** compare xếp dọc trong vùng nội dung `674px`; trang không tràn ngang. Breadcrumb shell rút gọn tên bài, nhưng H1 hiển thị đầy đủ.
- **640px:** content một cột, controls wrap và code dài tự cuộn bên trong pane; `document.scrollWidth = 640px`.
- **390px:** compare xếp dọc; code pane giữ cuộn nội bộ; `document.scrollWidth = 375px`, không tràn trang.
- **Trạng thái:** loading giữ kết quả gần nhất và báo đang chạy; error hiện tên/lời nhắn lỗi; dark theme giữ phân cấp; fullscreen SVG hoạt động bằng bàn phím; empty state FastGraph hiển thị đủ card và nút tổng quan ở mobile.

## Hiệu năng và giới hạn phép đo

`npm run build` hoàn tất với Vite `6.4.6`, transform `1714 modules`, thời gian build `39.82s`. Các asset entry được Vite báo:

| Asset hiện tại | Kích thước minified | Gzip |
| --- | ---: | ---: |
| Entry JS `index-CJfpSQD4.js` | `782.93 kB` | `151.29 kB` |
| CSS `index-D24mM5PY.css` | `51.70 kB` | `8.85 kB` |
| `index.html` | `1.25 kB` | `0.71 kB` |

Build phát cảnh báo chunk JavaScript lớn hơn `500 kB`; đây là giới hạn cần theo dõi ở kế hoạch hiệu năng riêng. Canvas driver/package chunks được tách động; ví dụ FastGeo Canvas chunk nằm trong nhóm asset nhỏ hơn entry, nhưng báo cáo không suy ra tổng tải route từ kích thước một chunk.

Không có số baseline pre-change cho thời gian tải route, layout shift hay bundle. Do vậy không thể tính delta trước/sau. Plan không thêm dependency mới; đây là bằng chứng cấu trúc, không thay thế phép đo baseline. Một số lần chạy FastGeo quan sát trên runner dao động từ vài ms đến `672.6 ms` trong quá trình sửa/khôi phục code; môi trường và trạng thái worker không được cố định nên không dùng các số đó làm benchmark.

## Phân loại còn lại

- **P0:** Không có.
- **P1:** Không còn phát hiện mở.
- **P2 — Breadcrumb shell:** tên ví dụ bị rút gọn ở `1024px`; H1 vẫn đầy đủ. Theo dõi ở đợt rà layout shell chung, không chặn Examples.
- **P2 — Step-by-step và coverage:** cần quyết định nội dung/mapping riêng; không tạo data ví dụ hoặc đổi schema trong phạm vi này.
- **Baseline GĐ0.2:** không phải lỗi giao diện, nhưng là giới hạn hậu kiểm. Đã ghi số build hiện tại, không giả định số trước thay đổi.

## Kết luận

GĐ7 hoàn tất: các P1 từ rev-103 đã được đóng, P2 còn lại có quyết định rõ, phạm vi sửa được xác nhận và plan được đồng bộ. Plan-078 hoàn tất các giai đoạn triển khai 1–7; trạng thái tổng vẫn giữ màu vàng vì baseline GĐ0.2 không thể lập hồi tố. Không có thay đổi ngoài JSAtlas và tài liệu plan/review liên quan.
