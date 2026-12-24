# Kế hoạch chuẩn bị Web Docs trên Claude Cloud

- **Trạng thái:** 🟡 Đã chuẩn bị lệnh tại gốc và lockfile còn thiếu. Nghiệm thu trên Claude Cloud và đưa mã lên GitHub còn chờ.
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** Kho Web Docs, gồm FastDocs, JS Compute, JSAtlas, ba studio và các thư viện dùng chung.
- **Tiền nhiệm (Trước đó):** [plan-081](plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) · [rev-111](../reviews/rev-111_2026-12-21_nghiem-thu-runtime-plan-082.md).
- **Kế nhiệm (Tiếp theo):** [plan-083](plan-083_2026-12-21_chuan-hoa-catalog-mwe-outputcontract-jsatlas.md) trong luồng chuẩn hóa JSAtlas, sau khi xác nhận môi trường cloud.

## 1. Mục tiêu và giới hạn

Một bản checkout GitHub mới có thể cài dependencies, xây dựng thư viện đúng thứ tự, chạy các lệnh phát triển và kiểm tra từ Claude Code trên cloud. Người dùng mở tab Code trên Claude mobile, chọn kho và nhánh đã bàn giao để tiếp tục công việc.

Kết quả chỉ được xác nhận sau khi chạy thật trên một phiên Claude Cloud. Các phiên cloud có giới hạn thời gian và tài nguyên. Dữ liệu chỉ tồn tại trên máy hiện tại cần được xử lý riêng theo hướng dẫn README. Bản kiểm tra trên Windows không thay thế nghiệm thu Linux.

## 2. Hiện trạng

- Thư mục gốc có một kho Git chưa có commit hoặc tệp trong index. Remote `origin` trỏ đến GitHub, nhánh hiện tại là `main`.
- Có chín thư mục cài npm cần thiết cho các ứng dụng và thư viện dùng chung. `domain-visuals` đã được bổ sung lockfile theo đồng ý của chủ dự án.
- Các studio dùng phụ thuộc `file:` đến thư viện nội bộ. JS Compute và ba thư viện dùng chung cần được build trước khi cài các studio.
- JSAtlas còn catalog cũ theo [rev-111](../reviews/rev-111_2026-12-21_nghiem-thu-runtime-plan-082.md). Việc đồng bộ nằm trong plan-083.

## 3. Giai đoạn thực hiện

### Giai đoạn 0 — Xác định hiện trạng — ✅ Hoàn thành

- [x] Kiểm tra cấu trúc, phiên bản Node, trạng thái Git và đường dẫn phụ thuộc giữa các gói.
- [x] Xác định kho chưa có commit, lockfile còn thiếu và các yêu cầu của Claude Cloud.

### Giai đoạn 1 — Chuẩn bị lệnh và tài liệu — ✅ Hoàn thành

- [x] Thêm `cloud:doctor`, `cloud:setup`, `cloud:check` tại gốc cùng `.nvmrc` và hướng dẫn `CLAUDE.md`.
- [x] Tạo lockfile cho `domain-visuals` với sự đồng ý của chủ dự án.
- [x] Ghi thứ tự cài và build JS Compute, scene-renderer, domain-visuals, studio-shell, các studio và FastDocs.

### Giai đoạn 2 — Kiểm tra tại workspace — 🟡 Đang thực hiện

- [x] `cloud:doctor` đạt với Node hiện có.
- [ ] Tổng hợp kết quả kiểm tra lockfile và `cloud:check` cho toàn workspace. Ghi rõ bước lỗi và nguyên nhân.
- [ ] Xác nhận lệnh khởi chạy từng ứng dụng trên môi trường phù hợp.

### Giai đoạn 3 — Đưa bản bàn giao lên GitHub — ⬜ Chờ chủ dự án

- [ ] Chủ dự án phê duyệt phạm vi tệp, commit đầu tiên và nhánh đích trên `origin`. Các quy tắc hiện tại cấm tự commit và push.
- [ ] Sau khi được cho phép, đưa đúng bản bàn giao lên nhánh đã duyệt, không ghi đè lịch sử hiện có.
- [ ] Xác nhận nhánh tồn tại trên GitHub và có đủ mã nguồn, lockfile, tài liệu, gói vendor cần thiết.

### Giai đoạn 4 — Nghiệm thu Claude Cloud — ⬜ Chờ GitHub và tài khoản

- [ ] Mở Claude Code trên web hoặc điện thoại, chọn kho và nhánh đã bàn giao.
- [ ] Chạy `npm run cloud:doctor`, `npm run cloud:setup` trên checkout mới, sau đó `npm run cloud:check`.
- [ ] Ghi phiên bản Node/npm, kết quả từng bước và thời gian chạy. Nếu có lỗi, lưu lệnh tái hiện và xử lý theo phạm vi dự án.
- [ ] Xác nhận có thể sửa một thay đổi thử nghiệm trong phiên cloud, chạy kiểm tra liên quan và xem kết quả trên điện thoại.

### Giai đoạn 5 — Bàn giao và tiếp tục — ⬜ Chờ nghiệm thu cloud

- [ ] Ghi kết quả nghiệm thu thực tế, nhánh và phiên bản đã kiểm tra vào kế hoạch.
- [ ] Tiếp tục plan-081 Giai đoạn 4 theo plan-083 và các quy tắc dự án.

## 4. Trạng thái đích sau khi hoàn tất kế hoạch

| Vấn đề | Trạng thái đích | Bằng chứng nghiệm thu |
|---|---|---|
| Thiếu quy trình cài mới | Mọi thư mục dùng lockfile, build đúng thứ tự | `cloud:doctor` và `cloud:setup` đạt trên checkout Linux mới |
| Thiếu kiểm tra toàn kho | Có kết quả kiểm tra từng dự án | `cloud:check` trả mã 0, ghi đủ kết quả |
| Thiếu ngữ cảnh cho phiên mới | Claude đọc được quy tắc và kế hoạch hiện tại | `CLAUDE.md`, `AGENTS.md`, plan-081 và plan-085 có trong checkout |
| Mã chỉ có trên máy | Nhánh GitHub đã được chủ dự án duyệt | Có commit trên nhánh và phiên Claude chọn được nhánh |
| Chưa xác nhận cloud | Phiên cloud thực tế cài, kiểm tra và sửa thử được | Nhật ký GĐ4 và kết quả kiểm tra trên phiên cloud |

Kế hoạch còn mở nếu chưa có bằng chứng GĐ4, nếu còn bước kiểm tra lỗi hoặc nếu dữ liệu cần dùng chỉ tồn tại trên máy cục bộ.

## 5. Hướng dẫn trên Claude mobile

Sau khi nhánh đã được đưa lên GitHub và tài khoản có quyền dùng Claude Code, mở tab Code trong ứng dụng Claude, chọn kho `ducquanghuy51-art/webdocs` và nhánh được duyệt. Yêu cầu Claude đọc `CLAUDE.md`, chạy `npm run cloud:doctor`, cài mới bằng `npm run cloud:setup` nếu cần, rồi tiếp tục plan-081 Giai đoạn 4. Chạy `npm run cloud:check` khi nghiệm thu toàn kho.

Claude Cloud chạy phiên trên hạ tầng cloud và có thể tiếp tục sau khi đóng máy tính. Việc chọn kho, nhánh và quyền sử dụng phụ thuộc tài khoản. Phiên cloud có thể hết hạn; lưu thay đổi cần giữ theo quy trình được chủ dự án phê duyệt.

Tham khảo [Claude Code trên cloud](https://code.claude.com/docs/en/claude-code-on-the-web) và [Claude mobile](https://support.claude.com/en/articles/14898120-open-the-claude-mobile-app-with-a-link).
