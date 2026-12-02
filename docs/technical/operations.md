# Vận hành: đăng sách, sửa sách đã bán, quay lại bản cũ, sao lưu

**Thiết kế đã được chủ dự án duyệt ngày 02/12/2026** (năm câu Q1–Q5 trong [bản phân tích](../reviews/2026-12-02-m3-operations.md), chọn theo khuyến nghị). **Đã có mã (M3 nhóm 1 và 2, ngày 02/12/2026):** `publish` (gồm `--dry-run`, `--allow-remove`), `check`, `versions`, `rollback` ra thư mục trên máy; chặn mất `id`, danh sách mã đã bỏ, bản ghi nguồn gốc `provenance.json`; xem [publish-format.md](publish-format.md). **Nhóm 3 (đăng lên Supabase tạm) đã có mã**: đích `supabase://<bucket>` cho cả bốn lệnh, xem [publish-format.md](publish-format.md) mục 6 và 7; **chưa thử với Supabase thật**. **Chưa có:** `prune`, dấu mốc git tự động (`publish/<id>/rN`). File này mô tả cách vận hành đã chốt, để M3 làm đúng theo nó.

Tên file và cấu trúc bên trong thư mục phiên bản được chốt chi tiết ở [publish-format.md](publish-format.md).

## 1. Các quyết định

| | Quyết định |
|---|---|
| Q1 | **Thư viện định nghĩa hợp đồng** giữa thư viện và web: mdx-books mô tả đúng những file lệnh đăng tạo ra, web bán sách sửa lớp tiếp nhận cho khớp. Thư viện **không** làm nguồn sách, kiểm quyền đọc, ký đường dẫn ảnh, kho tiến độ: đó là việc của web (kế hoạch mục 3.7) |
| Q2 | **Mỗi lần đăng một thư mục phiên bản riêng**, không sửa đè; một file nhỏ ghi "bản hiện hành". Quay lại bản cũ là đổi file nhỏ đó |
| Q3 | **Bài hoặc khối đã đăng không được mất `id`.** Lệnh đăng so với bản trước; mất hoặc đổi `id` thì **chặn**, trừ khi có cờ cho phép nêu rõ từng mã. Mã đã bỏ được ghi vào danh sách "đã dùng", không bao giờ cấp lại |
| Q4 | **Đăng xong lên ngay**, kèm kiểm tra tự động và quay lại tức thì. Chưa làm bước "tải lên rồi chờ phát hành" |
| Q5 | Sách gốc có **bản trên mạng** (kho git riêng tư); bán thật thì dùng **gói trả phí** của Supabase; mỗi lần đăng ghi lại **mã commit** và **phiên bản thư viện** |

## 2. Bản đã đăng nằm ở đâu

```
<chỗ lưu>/<id sách>/
  current.json            ghi bản hiện hành, ví dụ {"revision": "r12"}
  versions/
    r11/ ...              mỗi bản một thư mục, không bao giờ sửa sau khi đăng
    r12/ ...
```

- **Chỗ lưu** là một thư mục trên máy (lúc phát triển) hoặc Private Bucket của Supabase Storage (lúc chạy thật). Cách bố trí giống nhau.
- **`rN`** là số thứ tự do lệnh tự tăng. Người soạn có thể ghi thêm nhãn "ấn bản" như `1.1.0` khi đăng; đó chỉ là nhãn để hiện cho khách.
- Mỗi thư mục phiên bản có đủ để đọc cả cuốn (danh mục, các bài, ảnh) và **bản ghi nguồn gốc**: mã commit của sách gốc, có thay đổi chưa commit hay không, phiên bản thư viện đã dựng, danh sách `id` và danh sách mã đã bỏ.
- Ảnh bìa là **công khai**; ảnh trong bài đi theo quyền đọc của bài (xem [architecture.md](architecture.md), mục "Ảnh và trang sách").
- Thứ tự ghi: tải mọi file của phiên bản **trước**, ghi `current.json` **sau cùng**. Chưa ghi xong `current.json` thì người đọc vẫn thấy bản cũ nguyên vẹn.

## 3. Quy trình

### Đăng sách mới hoặc cập nhật
1. Sách gốc đã commit trong git. Chạy kiểm tra (`check`): build không lỗi, không mất `id` so với bản đang hiện hành.
2. Chạy thử không tải (`--dry-run`): lệnh in ra những gì sẽ làm, gồm số bài thêm, sửa, bỏ.
3. Chạy đăng. Lệnh tải thư mục phiên bản mới, rồi đổi `current.json`. Xong in số `rN`.
4. Ở web bán sách, bấm "Đồng bộ manifest" cho cuốn đó (bước này còn làm tay).
5. Mở sách trên web, đọc thử bài đầu và một bài có ảnh.
6. Ghi dấu mốc trong git (`publish/<id sách>/rN`) và đẩy lên kho trên mạng.

### Sửa lỗi sách đã bán
Giống đăng cập nhật. Người mua thấy bản mới ở lần mở bài kế tiếp. Vì `id` được giữ nguyên, dấu "đã học" và dẫn chiếu không lệch. Nếu bản mới có lỗi, quay lại ngay (mục dưới).

### Quay lại bản cũ
1. `versions` liệt kê các bản kèm ngày, nhãn, mã commit.
2. `rollback rN` đổi `current.json` về `rN`. Không xóa, không sửa file nào của các bản.
3. Sửa lỗi ở sách gốc, đăng tiếp thành `r(N+2)`. **Không quay lại rồi sửa đè lên bản cũ**.

### Đăng dở dang (mất mạng, tắt máy giữa chừng)
Vì `current.json` ghi sau cùng, người đọc không bị ảnh hưởng. Thư mục phiên bản dang dở còn lại; chạy đăng lại sẽ tạo bản mới, và `prune` dọn các thư mục không được `current.json` nào từng trỏ tới.

### Dọn bản cũ
Lệnh **không tự xóa** bản nào. `prune` xóa theo yêu cầu, mặc định giữ **10 bản gần nhất** và luôn giữ bản hiện hành.

## 4. Sao lưu và khôi phục

| Thứ cần giữ | Nằm ở | Cách giữ | Khôi phục |
|---|---|---|---|
| Sách gốc | Máy người soạn, git | Kho git riêng tư trên mạng; đẩy sau mỗi lần đăng. **Chủ dự án tạo kho, AI chỉ đẩy khi được bảo** | Tải lại từ kho |
| Bản đã đăng | Supabase Storage | Giữ các bản cũ; **sao lưu tự động của Supabase không gồm file Storage** (theo tài liệu Supabase, chưa tự thử) | Dựng lại từ sách gốc đúng mã commit đã ghi, bằng đúng phiên bản thư viện đã ghi; đăng lại |
| Dữ liệu khách (đơn, quyền đọc, tiến độ) | Cơ sở dữ liệu Supabase | Việc của web bán sách; gói trả phí có sao lưu hằng ngày | Theo tài liệu của web |

- Nguồn thật của sách là **sách gốc trong git**, nên git phải có hai bản ở hai nơi.
- Để dựng lại đúng bản đã bán, **giữ lại các file gói thư viện** (`.tgz`) đã dùng, hoặc ít nhất biết số phiên bản để dựng lại từ lịch sử git của thư viện.
- Khuyến nghị thêm (chủ dự án làm): thỉnh thoảng tải thư mục `versions/` về một nơi khác bằng công cụ của Supabase.

## 5. Khóa bí mật

- Đăng lên Supabase cần **khóa quản trị**. Khóa này chỉ đặt trên máy người soạn, trong biến môi trường hoặc một file `.env` **nằm ngoài git**, và đọc bởi lệnh đăng. Không vào mã, không vào git, không xuống trình duyệt, không đưa vào bản đánh giá hay khung chat.
- Công cụ AI không cần và không được xem khóa. Chủ dự án tự đặt khóa.
- Thử bằng **dự án Supabase tạm**, không dùng dự án bán hàng thật, cho tới khi mọi thứ chạy đúng.
- Lệnh đăng chỉ dùng giao diện web (REST) của Storage, không thêm gói npm.

## 6. Việc cần làm ở web bán sách (FastDocs)

Danh sách việc ở **dự án khác**, do phiên làm việc của dự án đó thực hiện; AI ở dự án mdx-books không sửa file ở đó.

- Đọc `current.json` rồi đọc từ `versions/<rN>/` (hiện đọc cố định `<slug>/manifest.json`).
- Thống nhất tên và kiểu các trường của danh mục (hiện hồ sơ và mã kiểm tra của nó khác nhau) theo tài liệu `publish-format`.
- Dùng định dạng bài của mdx-books và trình đọc của thư viện, thay lớp giả lập.
- Đổi tên lệnh và đường dẫn đã cũ trong hồ sơ của nó (`mdx-book`, thư mục ổ D).
- Thông tin danh mục như môn, lớp, đối tượng, kiến thức cần có: **chưa quyết đặt ở sách hay ở web**; quyết khi viết `publish-format`.

## 7. Chưa quyết, chưa làm

- Bước "tải lên rồi mới phát hành" và trang xem bản chưa phát hành ở web (Q4; làm sau nếu cần).
- Tự động gọi "Đồng bộ manifest" của web sau khi đăng.
- Nơi đặt thông tin danh mục (môn, lớp...): nhóm 1 **không đưa** vào manifest (xem publish-format.md mục 3); quyết khi web thật sự cần.
- Mô phỏng tương tác (`interactives/`) và chỉ mục tìm kiếm: thuộc M5 và M4.
- ~~Phần `server/` của thư viện~~: đã quyết ở nhóm 1: kiểu dữ liệu dùng chung ở `core/published.ts`, ghi và đọc thư mục đã đăng ở `server/publish.ts`.
