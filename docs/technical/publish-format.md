# Định dạng sách đã đăng (`publishFormat` 1)

Đây là **hợp đồng** giữa thư viện mdx-books và web bán sách (quyết định Q1 trong [operations.md](operations.md)). Lệnh đăng ghi đúng những gì mô tả ở đây; web đọc đúng như vậy. Mã nguồn tương ứng: kiểu dữ liệu ở `src/core/published.ts`, lệnh ghi và đọc ở `src/server/publish.ts`. Web xem trước có một bản đọc mẫu ở `demo/lib/published.ts`.

Nhóm này mới đăng ra **thư mục trên máy**. Đăng lên Supabase (nhóm 3) dùng cùng cách bố trí, chỉ khác nơi chứa.

## 1. Bố trí thư mục

```
<nơi lưu>/<id sách>/
  current.json            {"publishFormat": 1, "revision": "r2"}
  versions/
    r1/
      manifest.json
      book.json
      lessons/<id bài>.json
      assets/<id bài>/<mã>.png|jpg|webp
      assets/_book/<mã>.png|jpg|webp     (ảnh bìa)
    r2/ ...
```

- Nội dung `book.json`, `lessons/*.json`, `assets/` **giống từng byte** với kết quả `mdx-books build`.
- Hai cuốn dùng chung một `<nơi lưu>`, mỗi cuốn một thư mục theo `id`.
- Thư mục `rN` **không bao giờ bị sửa** sau khi đăng. `rN` tự tăng: lấy số lớn nhất đang có cộng 1, nên sau khi quay lại bản cũ, lần đăng kế tiếp vẫn là số mới.
- Thứ tự ghi: ghi cả bản vào thư mục tạm `versions/.tmp-…`, đổi tên thành `rN`, rồi **cuối cùng** ghi `current.json` (ghi file tạm rồi đổi tên). Chưa xong `current.json` thì người đọc vẫn thấy bản cũ nguyên vẹn.
- Mã bản đúng dạng `^r[1-9][0-9]*$` (không `r0`, không `r01`).

## 2. `current.json`

| Trường | Ý nghĩa |
|---|---|
| `publishFormat` | Số 1. Web gặp số khác thì từ chối đọc |
| `revision` | Mã bản hiện hành, ví dụ `r2` |

## 3. `manifest.json` của mỗi bản

| Trường | Ý nghĩa |
|---|---|
| `publishFormat` | 1 |
| `formatVersion` | Số của định dạng JSON bài (hiện 9), để web biết trình đọc nào hiểu được |
| `bookId`, `revision` | Mã sách và mã bản |
| `label` | Nhãn người soạn ghi lúc đăng (ví dụ `1.1.0`); chỉ để hiện. Tối đa 60 ký tự, không xuống dòng. Không có thì bỏ khóa |
| `publishedAt` | Giờ UTC, dạng ISO 8601 |
| `title`, `subtitle`, `authors`, `description`, `cover` | Lấy từ `book.json` (trường nào sách không có thì không xuất hiện) |
| `front`, `chapters`, `back` | Danh mục theo thứ tự đọc. Mỗi trang là `{id, title, access}`; mỗi chương thêm `number` và `lessons` |
| `stats` | `chapterCount`, `lessonCount` (bài trong chương, không tính trang phụ), `extraPageCount`, `exerciseCount`, `figureCount` |
| `files` | Mọi file khác trong thư mục bản: `{path, bytes, sha256}`, sắp theo `path`, dùng dấu `/` |

**Quyền đọc (`access`):** `free` nếu `id` của trang, hoặc `id` của chương chứa nó, có trong `preview` của `book.yaml`; ngược lại `paid`. Sách không có `preview` thì mọi trang là `paid`. Ảnh bìa luôn công khai, nên không có `access`. Giá trị này chỉ **ghi lại** ý định của người soạn: việc chặn người chưa mua là của web (nhóm 4).

**Không có** môn, lớp, đối tượng, kiến thức cần có: web bán sách (bảng `books`) đang giữ các thông tin đó; đặt ở đâu sẽ quyết khi web thật sự cần.

## 4. Quy tắc cho người đọc (web)

1. Đọc `current.json`, kiểm `publishFormat` và dạng `revision`.
2. Đọc `versions/<revision>/manifest.json`.
3. **Chỉ đọc những file có trong `files`**; không ghép tham số của người dùng thành đường dẫn.
4. Khi cần chắc chắn file không hỏng, so `bytes` và `sha256`.
5. Ảnh trong bài (`assets/<id bài>/…`) đi theo quyền đọc của bài đó; ảnh bìa (`assets/_book/…`) công khai.

## 5. Lệnh

| Lệnh | Việc |
|---|---|
| `mdx-books publish <thư mục sách> <nơi lưu> [nhãn]` | Biên dịch rồi đăng thành bản mới. Sách lỗi: báo `tệp:dòng:cột`, không ghi gì |
| `mdx-books versions <nơi lưu>/<id sách>` | Liệt kê các bản, đánh dấu bản hiện hành, kiểm file từng bản bằng kích thước và sha256 (`toàn vẹn` hay `HỎNG: …`) |
| `mdx-books rollback <nơi lưu>/<id sách> rN` | Đổi `current.json` về `rN`. Từ chối bản không có, sai dạng, hoặc hỏng. Không xóa, không sửa bản nào |

Trong dự án này: `npm run book:publish -- …`, `book:versions`, `book:rollback`. Chỉ nhận đối số vị trí; đối số dạng `--abc` bị từ chối.

`publish` **dừng, không ghi gì** nếu `<nơi lưu>/<id sách>` đã tồn tại mà không phải thư mục do lệnh này tạo (thiếu `current.json` hoặc `versions/`). Ngoại lệ: thư mục chỉ có `versions/`, là dấu vết của lần đăng đầu tiên bị dở dang.

## 6. Chưa làm ở nhóm này

- Giữ `id` bài và khối ổn định giữa các bản, bản ghi nguồn gốc (mã commit, phiên bản thư viện), `--dry-run`, `check`, `prune`: nhóm 2.
- Đăng lên Supabase: nhóm 3. Kiểm quyền đọc ở máy chủ: nhóm 4.