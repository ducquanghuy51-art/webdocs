# Đánh giá và kế hoạch sửa

Nơi lưu các bản đánh giá, so sánh, rà soát, phân tích phương án mà chủ dự án yêu cầu, **cùng kế hoạch sửa tương ứng**. Mỗi chủ đề một file. Quy tắc ở [AGENTS.md](../../AGENTS.md), mục "Đánh giá và kế hoạch sửa".

## Danh sách

Bản mới nhất nằm trên. Cột "Tình trạng" dùng một trong các giá trị:

| Tình trạng | Nghĩa |
|---|---|
| Đã đánh giá | Mới có phần đánh giá |
| Chờ duyệt kế hoạch | Có kế hoạch sửa, chủ dự án chưa duyệt |
| Đã duyệt kế hoạch | Đã duyệt, chưa sửa |
| Đang sửa | Đang thực hiện |
| Chờ bạn kiểm | AI sửa xong phần được duyệt |
| Đã đóng | Chủ dự án xác nhận đạt, hoặc quyết định không sửa thêm |

| Ngày | Chủ đề | Kết luận một dòng | Tình trạng |
|---|---|---|---|
| 07/12/2026 | [Xem tổng thể M10](2026-12-07-m10-overall.md) | Lật trang chạy trên 46 bài mẫu, không khối bị cắt, không lộ bài khóa, Cuộn không đổi; bốn ghi nhận không chặn (in ra giấy, nạp lỗi, giật lần vẽ đầu, thanh địa chỉ điện thoại); chưa có kế hoạch sửa | Đã đóng (F1 đến F4 để sau) |
| 07/12/2026 | [Chuyển sang `fastgeo`, `fastcalc` của `JS Packages`](2026-12-07-fast-libs-migration.md) | Bản trong `JS Packages` là bản viết lại, chưa có vẽ đồ thị hàm số và khối 3D như sách mẫu đang dùng; chưa chuyển được bằng cách thay gói; chủ dự án quyết gỡ hẳn tích hợp cũ, chưa gắn mới; đã gỡ (0.33.0) | Đã đóng |
| 03/12/2026 | [Xem tổng thể M8](2026-12-03-m8-overall.md) | `notebook` đọc được mọi cuốn mẫu, không thấy lỗi chặn hay lộ bài khóa, `classic` và `modern` không bị sửa; hai tài liệu còn ghi cũ (F1), chữ Việt có hai dấu bị lệch trong mô phỏng ở cả ba giao diện (F2); bốn ghi nhận không chặn; đã lập kế hoạch sửa F1, F2; F3 đến F6 để sau | F1, F2 đạt; F3 đến F6 để sau |
| 03/12/2026 | [Chớp giao diện `classic` khi xem thử bằng `modern`](2026-12-03-demo-design-flash.md) | Do nút "Giao diện" của web xem trước: máy chủ gửi `classic` rồi mã mới đổi; hiệu ứng mở bài tạo bóng mờ; theme và thư viện không lỗi; đã sửa theo cách A: ghi lựa chọn vào cookie, F1 đạt | Đã đóng |
| 03/12/2026 | [Xem tổng thể M7](2026-12-03-m7-overall.md) | `modern` đọc được mọi cuốn mẫu, không thấy lỗi chặn hay lộ bài khóa, `classic` không bị sửa; tài liệu còn ghi cũ (F1, F2), mục lục dùng riêng thiếu khoảng đệm (F3); bốn ghi nhận không chặn; đã sửa F1 đến F3 (0.31.4, đạt), F4 đến F7 để sau; M7 đã đóng | Đã đóng |
| 03/12/2026 | [Xem tổng thể M6](2026-12-03-m6-overall.md) | Luồng mua, duyệt, đọc, thu hồi chạy được; không thấy lộ bài khóa khi chạy trên máy; **bản build chạy dữ liệu giả cho ai cũng thành Admin (F1)**; nút phòng đọc đè nhau trên điện thoại (F2); thêm bốn ghi nhận không chặn; đã lập kế hoạch sửa F1 (rộng hơn: bốn lối vào), F2; F3 đến F6 để sau; F1, F2 đã đạt | Đã đóng |
| 02/12/2026 | [Tốc độ tải và đọc bài](2026-12-02-reading-speed.md) | Web xem trước biên dịch lại cả 5 cuốn ở mỗi lần mở trang (3 đến 4 giây, không bộ nhớ đệm); thêm: mỗi hình và mô phỏng mở một tiến trình Node riêng (~2,2 giây), nạp tô màu mã (~1,7 giây), bài nhúng dữ liệu hai lần (228 KB); đã lập kế hoạch sửa cho mọi cuốn (nhớ theo từng cuốn, nhớ hình trên đĩa, ngân sách tốc độ) | Đã đóng |
| 02/12/2026 | [Rà soát file thừa và đặt tên](2026-12-02-repo-tidy.md) | Mã nguồn gọn, tên nhất quán; chỗ rối chính là 78 file tài liệu kế hoạch thư viện nằm rời ở `docs/` (chưa vào git, không phải của dự án này) và năm cuốn sách không có chỉ dẫn mục đích; đề xuất gom, thêm `books/README.md`, sửa tên nhỏ; không xóa file nào | Đã làm F1, F3, F4, F6 (chờ bạn kiểm) |
| 02/12/2026 | [Xem tổng thể M5](2026-12-02-m5-overall.md) | Điều kiện đóng mốc đạt (mỗi loại có ví dụ, một đường chung `sandbox` qua cổng đọc); mười ghi nhận không chặn, đáng chú ý nhất: khung nhúng chưa được xem trong trang bài bằng trình duyệt thật (F1), mô phỏng không đổi chủ đề tối (F2); chưa có kế hoạch sửa | Đã đánh giá |
| 02/12/2026 | [Xem tổng thể M4](2026-12-02-m4-overall.md) | Cả hai điều kiện (tiếng Việt có/không dấu; không lộ bài khóa) đạt, kiểm đến dự án tách biệt thật; chín ghi nhận không chặn (công thức chưa tìm được, hiệu năng và kênh thời gian chưa đo...); chưa có kế hoạch sửa | Đã đánh giá |
| 02/12/2026 | [Xem tổng thể M3](2026-12-02-m3-overall.md) | Hai điều kiện đóng mốc đạt ở phạm vi dự án này (kiểm bằng máy chủ giả và web xem trước); chưa chứng minh trên FastDocs và chưa đo với sách thật; 13 phát hiện, chưa có kế hoạch sửa | Đã đánh giá |
| 02/12/2026 | [Vận hành đăng sách trước M3](2026-12-02-m3-operations.md) | FastDocs đã giả định sẵn cách đăng sách, khác quyết định đã chốt (ghi đè, không giữ bản cũ); cần quyết 5 điều (Q1–Q5); chủ dự án đã chọn theo khuyến nghị, kết quả ở operations.md | Đã đóng |
| 01/12/2026 | [Xem tổng thể M2](2026-12-01-m2-overall.md) | Đọc được trọn cuốn mẫu; bốn chỗ chưa đạt hoặc chưa đẹp; F1 đã sửa và đạt, F2–F4 để sau | Đã đóng |

## Mẫu một file

Tên file: `YYYY-MM-DD-topic-in-english.md`, ngày là ngày đánh giá. Trùng ngày và chủ đề thì thêm `-2`, `-3`. Nội dung viết tiếng Việt, theo mẫu sau. Phần 2 chỉ thêm khi chủ dự án yêu cầu lập kế hoạch sửa.

```markdown
# <Chủ đề>

## 1. Đánh giá

### Yêu cầu
Đánh giá điều gì, trong phạm vi nào.

### Kết luận
Tóm tắt và khuyến nghị.

### Phát hiện và bằng chứng
| Mã | Phát hiện | Bằng chứng (file, dòng) | Đã thấy hay nhận định |
|---|---|---|---|
| F1 | | | |

### Đã kiểm bằng cách nào
File đã đọc, lệnh đã chạy.

### Chưa kiểm
Phần chưa xem hoặc chưa chắc.

### Người đánh giá
Công cụ AI, ngày, mốc git.

## 2. Kế hoạch sửa

| Mã | Xử lý | Làm gì, ở file nào (hoặc lý do) | Chủ dự án tự kiểm: thao tác, phải thấy | Trạng thái |
|---|---|---|---|---|
| F1 | Sửa / Để sau / Không sửa | | | Chưa làm |

- **Thứ tự sửa:**
- **Ảnh hưởng tới lộ trình:** làm ngay, hay sau mốc nào.
- **Cần chủ dự án duyệt thêm:** ví dụ đổi cú pháp, thêm thư viện.

## 3. Quyết định của chủ dự án

| Ngày | Quyết định: duyệt mã nào, làm lúc nào |
|---|---|
| | Chờ quyết định |
```

Trạng thái của từng mã dùng: **Chưa làm**, **Đang làm**, **Chờ bạn kiểm**, **Đạt**. Mã "Để sau" hoặc "Không sửa" ghi dấu `—` ở cột trạng thái, và ghi lý do (với "Để sau" thêm thời điểm xem lại).
