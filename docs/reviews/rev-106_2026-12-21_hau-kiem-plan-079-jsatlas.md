# Hậu kiểm triển khai `plan-079` — JSAtlas ngoài Examples

- **Ngày:** 2026-12-21
- **Trạng thái:** 🟡 GĐ1–6 đã triển khai; GĐ7 đã chạy build/lint/benchmark và đối chiếu rev-105; nghiệm thu craft pass còn mở do thiếu viewport matrix và CSS gzip vượt ngân sách 5%
- **Tiền nhiệm (Trước đó):** [rev-105 — Đánh giá giao diện các component JSAtlas còn lại](rev-105_2026-12-21_danh-gia-giao-dien-cac-component-jsatlas-con-lai.md)
- **Kế nhiệm (Tiếp theo):** [rev-107 — Tự đánh giá giao diện API detail JSAtlas](rev-107_2026-12-21_tu-danh-gia-giao-dien-api-detail-jsatlas.md)

## Tóm tắt

Đợt triển khai đã đóng các vấn đề giao diện chính được nêu trong rev-105: search index tìm được type/chữ ký/output liên quan; Overview ưu tiên lối vào nhóm/API; dashboard bỏ khoảng trống do ép chiều cao và đưa metadata vào disclosure; API detail ưu tiên chữ ký, tham số, output và ví dụ. Build và TypeScript/lint đều đạt.

Benchmark search 120 mẫu sau warm-up trên 2.621 API/data items cho median **42,971 ms** và p95 **60,353 ms**, dưới mục tiêu 100 ms. So với baseline GĐ0, entry JS gzip tăng **0,94%**; CSS gzip tăng **5,99%**, vượt giới hạn 5% khoảng **0,99 điểm phần trăm**. Phần tăng CSS hỗ trợ container query cho API detail cùng các component GĐ4–6; chưa có phép đo định lượng để quy riêng mức tăng cho từng phần.

GĐ7 chưa đạt nghiệm thu toàn phần. Chưa có ảnh lưu làm artifact và chưa chạy đủ ma trận 5 viewport × 2 theme trên các route chính, walkthrough bàn phím, hoặc screen reader thực. Ảnh/AX tree hiện có chỉ xác nhận các route đại diện trong viewport trình duyệt hiện hành; vì vậy không suy diễn thành pass responsive matrix.

## Phạm vi và phương pháp

- Đối chiếu từng phát hiện của [rev-105](rev-105_2026-12-21_danh-gia-giao-dien-cac-component-jsatlas-con-lai.md) với code sau GĐ1–6.
- Chạy `npm run lint` (`tsc --noEmit`) và `npm run build` trong `js-compute-packages/JSAtlas`.
- Benchmark `getApiSearchMatch` của `src/utils/apiSearch.ts` trên dữ liệu từ đủ 12 library module: 5 lượt warm-up cho từng truy vấn, rồi 20 lượt đo/truy vấn × 6 truy vấn = 120 mẫu; mỗi lượt quét 2.621 items. Môi trường: Node `v26.14.0`, Windows, catalog đã load trong cùng process. Đây là thời gian search/index-match, không gồm React render hay browser paint.
- Quan sát `#/fastgeo/fastgeo-computetripleproduct` bằng CUA ở cửa sổ hiện hành (ảnh trả về 1265×715), xem thứ tự signature → return type và cấu trúc AX. Route này hiển thị `MathValue` trước ví dụ; bảng cuộn bên trong.
- Kiểm tra cấu hình container query, focus-visible và reduced-motion trong source. Không có tool viewport resizing trong phiên CUA; Chrome headless phụ trợ không khởi động được DevTools endpoint localhost nên không dùng để đo matrix.

## Kết quả đối chiếu rev-105

| Phát hiện rev-105 | Kết quả sau triển khai | Trạng thái hậu kiểm |
|---|---|---|
| P1 — search không tìm qua signature/type/parameters/output/related API | `apiSearch.ts` lập chỉ mục các trường đó và trả match reason. Truy vấn `VectorInput` khớp 7 mục; `computeTripleProduct` có trong tập kết quả. Search p95 60,353 ms. | Đã xử lý; cần duy trì benchmark trên browser ở GĐ7 matrix nếu thay index. |
| P1 — filter, disclosure, Public/Dev và picker thiếu semantics/keyboard behavior | Filter/mode/disclosure có state ARIA; picker chuyển sang native select. AX tree đã được rà ở các phiên GĐ2, GĐ4–6; API detail scenario chọn dùng `aria-pressed`. | Semantics trong code đã xử lý; kiểm tra bàn phím trọn luồng và screen reader thực còn thiếu. Xếp P2 về xác minh. |
| P2 — Overview bó hẹp và đẩy lối tra cứu xuống dưới | Overview dùng vùng content rộng, nhóm API trước, stats thứ cấp, featured sample cuối. | Đã xử lý; chưa đo lại đủ 5 viewport sau thay đổi. |
| P2 — Dashboard card giãn rỗng và lặp metadata | Card theo nội dung, ba số liệu cốt lõi, metadata trong disclosure; ba cluster giữ thứ tự. Header tổng khớp catalog. | Đã xử lý; chưa có screenshot matrix lưu. |
| P2 — API detail có nhiều lớp cạnh tranh và breakpoint theo viewport | Signature/parameters và return/output đứng trước example; context lùi xuống. Container query bật 2 cột từ 960px; runner bỏ sticky. | Đã xử lý trên route đại diện; các output kinds khác được rà nhánh dữ liệu/render trong source, chưa chụp từng route. |

## Build và ngân sách tải

`npm run lint` đạt. `npm run build` đạt với Vite `6.4.6`, `1715 modules`, `45.82s`; cảnh báo chunk trên 500 kB vẫn còn như baseline. HTML giữ `1.25 kB` (`0.71 kB gzip`).

| Artifact | Baseline GĐ0 | Sau GĐ6 | Thay đổi gzip | Mục tiêu ≤5% |
|---|---:|---:|---:|---|
| Entry JS | 782.93 kB / 151.29 kB gzip | 786.71 kB / 152.71 kB gzip | +0.94% | Đạt |
| CSS | 51.70 kB / 8.85 kB gzip | 52.92 kB / 9.38 kB gzip | +5.99% | Vượt |

CSS vượt ngưỡng 5% khoảng `0.088 kB gzip` so với trần `9.2925 kB`. Vượt ngưỡng nhỏ nhưng vẫn ghi là sai lệch, không tính là pass. CSS mới bao gồm container query và reduced-motion coverage cho API detail; công sức tương ứng là khả năng xếp cột theo content width và giảm chuyển động khi người dùng yêu cầu. Chưa có profile tải/render để chứng minh lợi ích hiệu năng; đây là bù đắp chức năng/a11y, không phải cải thiện tốc độ.

## Benchmark search

| Chỉ số | Kết quả |
|---|---:|
| Items được quét | 2.621 |
| Query | 6 |
| Warm-up mỗi query | 5 |
| Mẫu đo mỗi query / tổng | 20 / 120 |
| Median | 42,971 ms |
| p95 | 60,353 ms |
| Max (outlier) | 114,390 ms |

Queries gồm `VectorInput`, tên API `computeTripleProduct`, output type `MathValue`, tiếng Việt không dấu `tinh duong tron`, `getTheme`, và chuỗi không có kết quả. Một outlier đơn lẻ cao hơn 100 ms không làm p95 vượt mục tiêu. Baseline p95 GĐ0 chưa từng được ghi; không thể kết luận mức cải thiện so với trước triển khai.

## Responsive, accessibility và rủi ro còn lại

- **Viewport matrix — P2, còn mở:** Plan định nghĩa 1920×1080, 1440×900, 1280×800, 1024×768, 390×844 × light/dark. GĐ0 có số đo trước thay đổi; lần này chỉ xem route đại diện ở viewport CUA hiện hành. Không tạo hoặc đính kèm screenshot artifact cho matrix.
- **Keyboard/screen reader — P2, còn mở:** Source giữ focus-visible trên các control chính; disclosure dùng native `<details>`, filter/segment dùng pressed state. Chưa chạy thủ công flow search → filter → group → item → back → picker, chưa thử screen reader.
- **Overflow/layout shift — P2, còn mở:** Bảng output có scroll nội bộ, code signature có scroll nội bộ; screenshot API hiện hành không cho thấy tràn ngang. Chưa đo `scrollWidth` cho các viewport sau GĐ4–6, cũng chưa instrument CLS khi đổi route.
- **Reduced motion — đã bổ sung:** Media query hiện áp dụng cho `.atlas-api-detail` cùng Examples; thay đổi được build thành công. Chưa xác minh bằng thiết bị/setting browser matrix.
- **Build size — P2, quyết định cần có:** CSS gzip +5,99% vượt ngân sách. Chủ dự án có thể giữ phần tăng vì lợi ích container query/a11y, hoặc mở một lượt tối ưu CSS có đo lại artifact. Chưa giảm tính năng chỉ để ép qua ngưỡng.
- **Baseline — P3, giới hạn không hồi tố:** Không có ảnh baseline hoặc p95 search trước thay đổi; các số đó không thể tái tạo đáng tin sau khi code đã đổi.

## Quyết định và việc còn lại

Các P1 chức năng của rev-105 đã được xử lý; không phát hiện P0 mới. GĐ7 vẫn **mở một phần** cho đến khi có viewport/theme matrix sau GĐ6, keyboard/AX walkthrough, và quyết định rõ về CSS gzip vượt trần. Baseline p95/ảnh cũ được giữ là thiếu hụt lịch sử; không điền ngược số giả định.

1. Chụp 5 viewport × light/dark cho Overview, Dashboard và API detail; ghi scrollWidth và state cụ thể.
2. Chạy keyboard flow và screen reader thực; xác nhận focus visibility và disclosure behavior.
3. Chọn chấp nhận CSS +5,99% có lý do, hoặc tối ưu và build đo lại; so sánh cả JS/CSS gzip.
4. Sau các mục trên, cập nhật trạng thái GĐ7 và lập hậu kiểm tiếp theo nếu còn thay đổi.
