# Quy tắc làm việc ở thư mục Web Docs

Duyệt ngày 07/12/2026. File này áp dụng cho mọi công cụ AI mở phiên ở `D:\Docs Business\Web Docs`.

- Thư mục chính gồm: `fastdocs`, `js-compute-packages`, `js-interface-packages` (chứa `remotion-studio`, `slidekit-studio`, `mdx-book-studio`). Tất cả nằm chung **một kho git** ở gốc (gom ngày 07/12/2026); mỗi dự án vẫn có **`AGENTS.md` riêng**. Sửa trong dự án nào thì đọc và theo quy tắc của dự án đó; quy tắc dự án luôn thắng file này.
- Lệnh chạy chung ở [README.md](README.md). Các lệnh không commit, không push, không đăng sách.
- Các dự án trong Web Docs (`fastdocs`, `js-compute-packages`, `js-interface-packages/mdx-book-studio`, `js-interface-packages/remotion-studio`, `js-interface-packages/slidekit-studio`) đều được sửa. Khi chuyển từ dự án này sang dự án khác, hỏi chủ dự án có cần chỉnh phần tích hợp ở dự án kia không (nêu cụ thể: sửa gì, ở file nào, vì sao); không tự sửa dự án kia khi chưa được đồng ý, và khi sửa thì theo `AGENTS.md` của dự án đó.
- Gặp tình huống chưa có quy tắc: hỏi chủ dự án trước.

## Quy tắc đặt tên tệp tài liệu ở gốc (`docs/`)

Mọi tệp tài liệu tạo mới trong `docs/` ở thư mục gốc (như `docs/plans/`, `docs/reviews/`, `docs/design/`) đặt tên theo mẫu:

```text
<tiền-tố>-<stt>_<YYYY-MM-DD>_<nội-dung-kebab-case>.md
```

- **Tiền tố (`<tiền-tố>`):** `plan` (kế hoạch trong `docs/plans/`), `rev` (đánh giá/rà soát trong `docs/reviews/`), `design` (thiết kế trong `docs/design/`), `api` (đặc tả API).
- **Số thứ tự (`<stt>`):** 3 chữ số tăng dần (`001`, `002`, ...).
- **Ngày (`<YYYY-MM-DD>`):** Ngày tạo tệp theo chuẩn ISO.
- **Nội dung (`<nội-dung-kebab-case>`):** Mô tả ngắn gọn bằng chữ thường không dấu, nối bằng dấu gạch ngang (`kebab-case`). Ví dụ: `plan-001_2026-12-10_tich-hop-slidekit-studio-vao-webdocs.md`.
- **Bắt buộc lưu mọi bản đánh giá vào `docs/reviews/`:** Khi chủ dự án yêu cầu **đánh giá, rà soát, so sánh, hoặc kiểm toán kiến trúc/cấu trúc** (trừ câu hỏi nhanh 1–2 câu), **bắt buộc tự động ghi thành tệp `docs/reviews/rev-<stt>_<YYYY-MM-DD>_<nội-dung-kebab-case>.md`** (kèm tóm tắt và liên kết `file:///` trên chat), không chỉ trả lời trên chat rồi chờ nhắc.
- **Cập nhật tiến độ & liên kết chuỗi tài liệu (`plan` / `rev`):**
  - Mọi `plan-*` và `rev-*` tạo mới phải ghi rõ **`Tiền nhiệm (Trước đó)`** / **`Kế nhiệm (Tiếp theo)`** ở phần đầu tệp để thấy rõ thứ tự nhân–quả.
  - Sau khi hoàn thành bất kỳ giai đoạn (phase) hoặc bước nào trong `docs/plans/plan-*.md`, **bắt buộc đánh dấu trạng thái hoàn thành** (`✅` / `[x]`) trực tiếp vào từng phase, bước tương ứng, cập nhật dòng **Trạng thái** tổng quan ở đầu file và đồng bộ bảng tại [docs/plans/README.md](docs/plans/README.md).
  - Mọi kế hoạch phải có mục **`Trạng thái đích sau khi hoàn tất kế hoạch`** (hoặc tên tương đương dễ nhận biết), ánh xạ từng vấn đề/phát hiện trong tài liệu tiền nhiệm sang trạng thái kỳ vọng sau cùng và bằng chứng nghiệm thu cụ thể. Nêu rõ finding nào được đóng, finding nào còn migration/ngoại lệ có kiểm soát, điều kiện nào khiến kế hoạch vẫn mở; không chỉ liệt kê các việc sẽ làm.
  - Khi chủ dự án yêu cầu chuẩn hóa mới hoàn toàn hoặc loại bỏ legacy triệt để, kế hoạch phải cấm compatibility layer: không giữ alias deprecated, adapter, dual-read/dual-write, fallback hay parser legacy; phải cập nhật producer và consumer trong một cutover, thêm kiểm tra khẳng định input cũ bị từ chối và chỉ nghiệm thu khi tìm kiếm source xác nhận không còn đường legacy.

## Quy tắc hiển thị & phân nhóm trong `JSAtlas`

- Mọi phân nhóm API `public` và **thứ tự hiển thị các nhóm/lệnh trong `JSAtlas`** (Sidebar, LibraryOverview, v.v.) **bắt buộc phải tuân theo đúng thứ tự sắp xếp đã đặc tả trong [docs/guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md](docs/guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md)** (không tự ý sắp xếp lại theo bảng chữ cái A–Z làm đảo lộn mạch kiến thức).
