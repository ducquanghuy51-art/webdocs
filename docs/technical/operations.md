# Sổ tay đăng sách: đăng, sửa sách đã bán, quay lại, dọn, sao lưu

Sổ tay này có **lệnh thật** (M3 nhóm 1 đến 5). Thiết kế gốc được chủ dự án duyệt ngày 02/12/2026 (năm câu Q1–Q5 trong [bản phân tích](../reviews/2026-12-02-m3-operations.md)). Định dạng các file nằm ở [publish-format.md](publish-format.md); cách web kiểm quyền đọc ở [reader-gate.md](reader-gate.md).

**Lưu ý:** các lệnh đã được thử bằng máy chủ giả và (nhóm 3) với một dự án Supabase tạm của chủ dự án. **Đăng sách thật lên dự án bán hàng chưa được AI kiểm**: AI không có khóa và không vào Supabase của bạn.

## 1. Các quyết định

| | Quyết định |
|---|---|
| Q1 | **Thư viện định nghĩa hợp đồng** giữa thư viện và web: mdx-books mô tả đúng những file lệnh đăng tạo ra, web dùng thư viện làm theo. Thư viện **không** làm nguồn sách, kiểm quyền mua, kho tiến độ: đó là việc của web (kế hoạch mục 3.7). Thư viện cung cấp **cổng đọc** để web ép quyền đọc |
| Q2 | **Mỗi lần đăng một thư mục phiên bản riêng**, không sửa đè; một file nhỏ (`current.json`) ghi bản hiện hành. Quay lại bản cũ là đổi file nhỏ đó |
| Q3 | **Bài hoặc khối đã đăng không được mất `id`.** Mất hoặc đổi `id` thì lệnh đăng **chặn**, trừ khi có `--allow-remove <mã>` nêu rõ từng mã. Mã đã bỏ vào danh sách `retired`, không bao giờ cấp lại |
| Q4 | **Đăng xong lên ngay**, kèm kiểm tra tự động (`check`, `--dry-run`) và quay lại tức thì. Chưa làm bước "tải lên rồi chờ phát hành" |
| Q5 | Sách gốc có **bản trên mạng** (kho git riêng tư); bán thật thì dùng **gói trả phí** của Supabase; mỗi lần đăng ghi lại **mã commit** và **phiên bản thư viện** (`provenance.json`) |
| Chọn 02/12/2026 | Sách thật nằm **cùng dự án Supabase với web bán sách, trong một bucket mới riêng tư** (cách A của M3 nhóm 5). Chủ dự án hiểu rủi ro: khóa quản trị trên máy soạn mở được cả dữ liệu khách của dự án đó |

## 2. Chuẩn bị một lần

1. **Bucket mới, riêng tư (Private)** trong dự án Supabase của web dùng thư viện. **Không dùng bucket có sẵn của web đó**: cách bố trí khác (ví dụ `<slug>/manifest.json`), dễ ghi đè nhầm. Lệnh đăng từ chối bucket công khai.
2. **Khóa quản trị** (`service_role` hoặc secret key). Đặt hai biến trên máy soạn, trong biến môi trường hoặc file `.env` ở thư mục chạy lệnh (đã nằm ngoài git):
   ```
   MDX_BOOKS_SUPABASE_URL=https://<mã dự án>.supabase.co
   MDX_BOOKS_SUPABASE_KEY=<khóa quản trị>
   ```
   Khóa **không** vào mã, git, khung chat, bản đánh giá. Công cụ AI không được xem khóa.
3. **Kho git riêng tư trên mạng** cho dự án sách gốc. Bạn tạo kho; AI chỉ đẩy lên khi bạn bảo.
4. **Giữ các file gói `.tgz`** của thư viện đã dùng để đăng (thư mục `.pack/`, mỗi lần `npm run pack:lib` thêm một file), hoặc ít nhất ghi số phiên bản, để dựng lại đúng bản đã bán.

5. **`esbuild` cho mô phỏng TypeScript:** nếu sách có file `*.sim.ts`, máy chạy `build`, `publish` cần `npm install esbuild` (cùng dự án đã cài các gói `fast*` mà file đó dùng). Không cài thì lệnh dừng, báo cách cài; sách không có `*.sim.ts` thì không cần.

Thử trước bằng **bucket thử** (hoặc dự án Supabase tạm) cho tới khi mọi thứ chạy đúng.

## 3. Cách bố trí

```
<bucket>/<id sách>/
  current.json            {"publishFormat": 1, "revision": "r12"}
  versions/
    r11/ ...              mỗi bản một thư mục, không bao giờ sửa sau khi đăng
    r12/ ...
```

- `rN` do lệnh tự tăng (số lớn nhất đang có cộng 1, kể cả thư mục dở dang). Nhãn "ấn bản" như `1.1.0` (tham số thứ ba của `publish`) chỉ để hiện cho khách.
- Mỗi bản có đủ để đọc cả cuốn (danh mục, bài, ảnh), `manifest.json` (danh mục, quyền đọc `free`/`paid`, mã băm từng file) và `provenance.json` (mã commit, thay đổi chưa commit, phiên bản thư viện, danh sách mã và mã đã bỏ).
- Ảnh bìa **công khai**; ảnh trong bài theo quyền đọc của bài.
- Thứ tự ghi: file của bản trước, `manifest.json` sau, `current.json` **cuối cùng**. Chưa ghi xong `current.json` thì người đọc vẫn thấy bản cũ.

## 4. Quy trình

### Đăng sách mới hoặc cập nhật

1. Sách gốc đã commit trong git (chưa commit vẫn đăng được nhưng lệnh cảnh báo và ghi dấu "chưa commit").
2. Kiểm tra, không ghi gì:
   ```powershell
   npm run book:check -- books/<sách> supabase://<bucket>
   ```
   Báo "Đăng được" hoặc liệt kê mã bị mất.
3. Xem sẽ làm gì, không ghi gì:
   ```powershell
   npm run book:publish -- books/<sách> supabase://<bucket> --dry-run
   ```
   In số hiệu bản mới và các trang thêm, sửa, bỏ.
4. Đăng:
   ```powershell
   npm run book:publish -- books/<sách> supabase://<bucket> 1.0.1
   ```
5. Kiểm sau đăng: `npm run book:versions -- supabase://<bucket>/<id sách>` phải báo bản mới là `HIỆN HÀNH`, "toàn vẹn", có mã commit.
6. **Ở web dùng thư viện**, làm bước làm mới danh mục của nó nếu có, mở sách, đọc thử bài đầu và một bài có ảnh. Hoặc dùng web xem trước: đặt `MDX_PUBLISHED_DIR=supabase://<bucket>`, chạy `npm run dev`, đổi công tắc "Xem như".
7. Ghi dấu mốc trong git và đẩy lên kho trên mạng: `git tag publish/<id sách>/rN`, rồi bảo AI đẩy (hoặc tự `git push --tags`).

### Sửa lỗi sách đã bán
Giống đăng cập nhật. Người mua thấy bản mới ở lần mở bài kế tiếp, **không cần deploy lại web**. Vì `id` được giữ nguyên, dấu "đã học" và dẫn chiếu không lệch. Nếu bản mới có lỗi, quay lại ngay.

### Cố ý bỏ hoặc đổi một mã
Lệnh dừng và liệt kê mã bị mất (kèm mã mới xuất hiện, để bạn nhận ra việc đổi tên). Chỉ khi chắc chắn: thêm `--allow-remove <mã>` cho đúng từng mã. Mã đã bỏ **không dùng lại được**; nội dung đó muốn trở lại thì đặt `id` mới.

### Quay lại bản cũ
```powershell
npm run book:versions -- supabase://<bucket>/<id sách>
npm run book:rollback -- supabase://<bucket>/<id sách> r11
```
`rollback` chỉ đổi `current.json`; không xóa, không sửa file nào của các bản; từ chối bản hỏng hoặc dở dang. **Sửa lỗi ở sách gốc rồi đăng tiếp thành bản mới**, đừng cố sửa đè lên bản cũ.

### Đăng dở dang (mất mạng, tắt máy giữa chừng)
`current.json` ghi cuối cùng nên người đọc không bị ảnh hưởng. Lệnh cố xóa file của chính lần đăng đó; nếu không xóa được, `versions` báo thư mục "DỞ DANG". Chạy đăng lại sẽ ra bản mới (số kế tiếp, không ghi đè gì). Dọn thư mục dở dang bằng `prune`.

### Dọn bản cũ
```powershell
npm run book:prune -- supabase://<bucket>/<id sách> --keep 10        # chỉ in kế hoạch
npm run book:prune -- supabase://<bucket>/<id sách> --keep 10 --yes  # xóa thật
```
Mặc định giữ 10 bản gần nhất và **luôn giữ bản hiện hành**. Xóa bản hoàn chỉnh cũ hơn, và thư mục dở dang có số **nhỏ hơn** bản hoàn chỉnh mới nhất (số lớn hơn có thể là lần đăng đang chạy). **Xóa là không hoàn tác được**: xem kế hoạch trước khi thêm `--yes`. Dọn bản cũ không làm mã đã bỏ được dùng lại.

## 5. Sao lưu và khôi phục

| Thứ cần giữ | Nằm ở | Cách giữ | Khôi phục |
|---|---|---|---|
| Sách gốc | Máy người soạn, git | Kho git riêng tư trên mạng; đẩy sau mỗi lần đăng | Tải lại từ kho |
| Bản đã đăng | Supabase Storage | Giữ các bản cũ (`prune` mặc định giữ 10). **Sao lưu tự động của Supabase không gồm file Storage** (theo tài liệu Supabase; AI chưa tự thử) | Dựng lại từ sách gốc đúng mã commit đã ghi trong `provenance.json`, bằng đúng phiên bản thư viện đã ghi; đăng lại |
| Dữ liệu khách (đơn, quyền đọc, tiến độ) | Cơ sở dữ liệu Supabase | Việc của web dùng thư viện; gói trả phí có sao lưu hằng ngày | Theo tài liệu của web |

- Nguồn thật của sách là **sách gốc trong git**, nên git phải có hai bản ở hai nơi.
- Khuyến nghị thêm (bạn làm): thỉnh thoảng tải thư mục `versions/` về một nơi khác bằng công cụ của Supabase.
- Cách khôi phục từ git chỉ được **mô tả**, chưa ai thử trọn vẹn.

## 6. Khóa bí mật

- Khóa quản trị chỉ nằm trên máy người soạn (biến môi trường hoặc `.env` ngoài git) và máy chủ web. Lệnh không bao giờ in khóa, kể cả khi lỗi.
- **Cách A có nghĩa là khóa này mở được cả dữ liệu khách**: bảo vệ máy soạn như bảo vệ máy chủ web; không dán khóa vào chat, ảnh chụp màn hình, bản đánh giá.
- Khóa bị lộ hoặc nghi lộ: xoay khóa ở trang quản trị Supabase ngay, cập nhật `.env` và biến môi trường của web.

## 7. Sự cố thường gặp

| Thông báo | Nghĩa | Làm gì |
|---|---|---|
| `Thiếu MDX_BOOKS_SUPABASE_URL ...` | Chưa đặt biến | Đặt biến hoặc `.env` ở thư mục đang chạy lệnh |
| `Khóa bị từ chối` | Khóa sai, hết hạn, hoặc của dự án khác | Kiểm khóa trong trang quản trị Supabase |
| `Bucket "..." đang công khai` | Bucket đặt Public | Đổi sang Private rồi chạy lại |
| `Bucket "..." không tồn tại` | Sai tên hoặc sai dự án | Kiểm tên bucket và `MDX_BOOKS_SUPABASE_URL` |
| `Không kết nối được tới Supabase` / `không trả lời trong 30 giây` | Mạng | Chạy lại; lệnh không tự thử lại |
| `Mất mã page:... Nếu cố ý bỏ: thêm --allow-remove ...` | Đổi hoặc xóa `id` đã đăng | Khôi phục `id`, hoặc thêm cờ nếu cố ý |
| `Mã ... đã bỏ ở bản trước, không dùng lại được` | `id` từng bị bỏ | Đặt `id` mới |
| `Bản hiện hành rN bị hỏng ... không có chỗ dựa để so mã` | Thiếu hoặc đổi file của bản hiện hành | `rollback` về một bản lành rồi thử lại |
| `... đã có nhưng không phải thư mục sách đã đăng` | Thư mục trùng tên, không do lệnh này tạo | Đổi nơi lưu; lệnh không ghi gì |
| `Bản rN đã có trên Supabase ...` | Có người khác vừa đăng | Chạy lại để lấy số mới |

## 8. Việc của web dùng thư viện

Mọi dự án dùng mdx-books (web bán sách hay web khác) tự làm các việc sau, theo nhịp của mình; thư viện không đọc, không chờ, không sửa dự án đó. Chi tiết và ví dụ chạy được: [host-guide.md](host-guide.md).

- Đọc sách qua **cổng đọc** (`createReaderGate` trong `mdx-books/server`) với `canRead` của nó, theo [reader-gate.md](reader-gate.md): mọi đường ra (trang bài, trang sách, ảnh, xem nhanh) đều qua cổng.
- Đọc `current.json` rồi `versions/<rN>/` theo [publish-format.md](publish-format.md); không ghi đè bản đã đăng.
- Dùng định dạng bài và trình đọc của thư viện (`LessonView`, `LockedLesson`, `BookToc`, `BookPage` với `locked`).
- Thông tin danh mục như môn, lớp, đối tượng: **chưa đưa vào manifest**; web tự giữ nếu cần, quyết đưa vào sách khi có nhu cầu thật.
## 9. Chưa làm

- Bước "tải lên rồi mới phát hành" và trang xem bản chưa phát hành ở web (Q4; làm sau nếu cần).
- Tự động gọi "Đồng bộ manifest" của web sau khi đăng; dấu mốc git tự động (`publish/<id>/rN`).
- Đường dẫn ký có thời hạn của Supabase cho ảnh (hiện ảnh đi qua máy chủ web); tải lên song song, tải tiếp tục từ chỗ dừng, tự thử lại.
- Mô phỏng tương tác (`interactives/`): M5. Chỉ mục tìm kiếm: M4.