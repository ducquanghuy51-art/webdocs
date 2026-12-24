# Web Docs — hướng dẫn tiếp tục trên Claude Code

Đọc [AGENTS.md](AGENTS.md) trước khi làm. Khi sửa một dự án, đọc thêm AGENTS.md của dự án đó và tài liệu mà nó yêu cầu. Quy tắc dự án được ưu tiên.

## Bắt đầu phiên cloud

1. Đứng tại thư mục gốc và chạy `npm run cloud:doctor`.
2. Trong bản checkout mới chưa cài thư viện, chạy `npm run cloud:setup`. Lệnh cài theo lockfile và xây dựng các thư viện dùng chung theo thứ tự phụ thuộc. Lệnh dùng `npm ci` và thay thế thư mục `node_modules` của các dự án, vì vậy chỉ chạy khi cần cài mới.
3. Chạy `npm run cloud:check` để kiểm tra toàn bộ. Có thể chạy riêng lệnh kiểm tra của dự án đang làm khi vòng lặp phát triển cần nhanh hơn.
4. Đọc [plan-085](docs/plans/plan-085_2026-12-24_chuan-bi-phat-trien-tren-claude-cloud.md) để biết trạng thái bàn giao và các giới hạn đã ghi nhận.

## Tiếp tục công việc hiện tại

Đọc [plan-081](docs/plans/plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) và [rev-111](docs/reviews/rev-111_2026-12-21_nghiem-thu-runtime-plan-082.md). Giai đoạn 3 đã hoàn thành ở 12 gói runtime. Công việc tiếp theo là Giai đoạn 4 qua plan-083, trong phạm vi và thứ tự của plan-081.

Sau mỗi giai đoạn, cập nhật trạng thái kế hoạch và bảng `docs/plans/README.md`. Khi cần sửa tích hợp ở dự án khác, tuân theo quy trình xin phép trong AGENTS.md. Không tự commit, push hoặc đăng sách. Lưu kết quả kiểm tra và các bước còn mở vào tài liệu kế hoạch tương ứng.
