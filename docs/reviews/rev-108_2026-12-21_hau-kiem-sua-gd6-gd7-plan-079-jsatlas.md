# Hậu kiểm khắc phục GĐ6–GĐ7 `plan-079` — JSAtlas API detail

- **Ngày:** 2026-12-21
- **Trạng thái:** ✅ GĐ6 API detail đạt craft gate sau sửa; 🟡 GĐ7 đã hoàn tất matrix responsive, keyboard smoke, build và benchmark review; còn thiếu screen reader thực và ảnh matrix lưu thành artifact
- **Tiền nhiệm (Trước đó):** [rev-107 — Tự đánh giá giao diện API detail JSAtlas](rev-107_2026-12-21_tu-danh-gia-giao-dien-api-detail-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [rev-109 — Kiểm toán luồng đồ họa và giải nghĩa SVG / IR](rev-109_2026-12-21_kiem-toan-luong-do-hoa-va-svg-ir-jsatlas.md)

## Kết quả sửa rev-107

| Phát hiện | Sửa đổi | Kết quả xác minh |
| --- | --- | --- |
| P1 — Chữ ký bị cắt bởi cuộn ngang | Chuyển signature sang `white-space: pre-wrap` và `overflow-wrap` theo từ | `computeTripleProduct` không còn overflow ở 1920, 1440, 1280, 1024 hoặc 390 px, cả light/dark |
| P2 — Gợi ý tích hợp tranh chỗ với ví dụ | Đưa `consumerHint` thành disclosure native sau ví dụ/runner | Accessibility tree hiển thị disclosure `Gợi ý tích hợp`, đóng mặc định |
| P2 — Số `5.` cũ | Đổi heading thành “Ví dụ & kịch bản” | Heading nhất quán với các section khác |
| P2 — Dấu `/ /` trong breadcrumb | Bỏ separator dư sau major group trong TopBar | TopBar chỉ còn một separator giữa từng crumb |
| P2 — Section tham số rỗng chiếm khoảng trắng | Chỉ render section/table khi có metadata; nếu catalog thiếu cấu trúc thì ghi chú ngắn ngay dưới signature | API mẫu không còn khối tham số rỗng; không bịa metadata |
| P2 — Bảng output cuộn ngang trên mobile | Bỏ `min-width: 420px` và overflow container; bảng co theo content, ô được wrap | `MathValue` table có 0 px overflow ở 390 px |

## Craft pass và hiệu năng

- Đo route Overview `/#/fastgeo`, Dashboard `/#/ecosystem` và API detail `computeTripleProduct` ở `1920×1080`, `1440×900`, `1280×800`, `1024×768`, `390×844`, light và dark.
- Cả **30 tổ hợp route × viewport × theme** không tràn ngang toàn tài liệu. Ở API detail mẫu, chữ ký và bảng output đều có `scrollWidth - clientWidth = 0` tại cả 10 tổ hợp theme/viewport.
- API detail dùng hai cột ở 1920/1440 và xếp một cột ở 1280/1024/390, theo content width sau shell/sidebar.
- Ảnh live 1440px và 390px đã được xem để kiểm tra cân bằng và cách wrap. Ảnh matrix không được lưu thành file trong workspace.
- Keyboard smoke: search `computeTripleProduct` → bật filter `Tính toán` bằng Enter → đóng/mở nhóm bằng Enter → mở API bằng Enter → quay về FastGeo qua breadcrumb → di chuyển picker bằng Home/Enter. Status search cập nhật “1 kết quả”; pressed/expanded state và route đổi đúng.
- AX tree API detail xác nhận heading, signature, output table, copy controls, runner và disclosure tích hợp. **Chưa xác minh bằng screen reader thực**: inventory ứng dụng của phiên không có Narrator/NVDA/JAWS và công cụ CUA chỉ cung cấp accessibility tree, không phát/thu lời đọc screen reader. Không coi AX snapshot là thay thế cho phép thử đó.

## Build và ngân sách CSS

`npm run lint` đạt. `npm run build` đạt với Vite `6.4.6`, `1715 modules`, `76s`; cảnh báo chunk trên 500 kB còn như trước.

Đo lại `npm run benchmark:search` trên catalog `12` package / `2.621` items, `5` warm-up/query và `120` mẫu: median `44.213 ms`, p95 `73.732 ms`, max `156.655 ms`. p95 vẫn dưới mục tiêu `100 ms`; max là một outlier đơn.

| Artifact | Pre-change lịch sử | Sau sửa GĐ6 | Thay đổi so với pre-change |
| --- | ---: | ---: | ---: |
| Entry JS gzip | 151.29 kB | 152.72 kB | +0.94% |
| CSS gzip | 8.85 kB | 9.38 kB | +5.99% |
| HTML gzip | 0.71 kB | 0.71 kB | 0% |

Ngân sách CSS `≤5%` tương ứng trần `9.2925 kB gzip`; artifact hiện vượt khoảng `0.0875 kB` (xấp xỉ 90 byte theo số đã làm tròn). Lượt sửa API detail này không làm tăng số gzip so với baseline tái đo ngay trước GĐ6 (9.38 kB); selector reduced-motion và layout CSS đã được rút gọn. Quyết định cho GĐ7: chấp nhận sai lệch rất nhỏ này vì không thêm JavaScript/dependency và đổi lại khả năng đọc signature/bảng trên mobile cùng reduced-motion coverage. Đây là ngoại lệ có ghi nhận, không được báo là đạt ngưỡng 5%.

## Phần còn mở

1. Chạy một lượt với Narrator/NVDA/JAWS và lưu quan sát cách đọc heading, table, copy controls, disclosure và runner.
2. Nếu cần bằng chứng lưu trữ cho matrix, chụp lại 30 tổ hợp thành artifact có tên rõ; lần này đã đo đủ layout nhưng không lưu PNG.
3. Các output kind khác `MathValue` đã được type-check qua `Record<OutputDataKind, string>` và rà nhánh render trong source, nhưng chưa chạy browser walkthrough cho từng loại.

**Kết luận:** lỗi responsive trọng yếu của API detail đã được sửa và xác minh bằng số đo ở năm viewport. GĐ6 có thể đóng. GĐ7 chưa được tuyên bố hoàn tất tuyệt đối cho đến khi có screen reader thực; sai lệch CSS được chấp nhận có ghi lý do và con số.
