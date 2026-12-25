# Định dạng sách đã đăng (`publishFormat` 1)

Đây là **hợp đồng** giữa thư viện mdx-books và web dùng nó (quyết định Q1 trong [operations.md](operations.md)). Lệnh đăng ghi đúng những gì mô tả ở đây; web đọc đúng như vậy. Mã nguồn tương ứng: kiểu dữ liệu ở `src/core/published.ts`, lệnh ghi và đọc ở `src/server/publish.ts`. Web xem trước có một bản đọc mẫu ở `demo/lib/published.ts`.

Đăng được ra **thư mục trên máy** hoặc **Supabase Storage** (mục 7); hai nơi dùng cùng cách bố trí, chỉ khác nơi chứa.

## 1. Bố trí thư mục

```
<nơi lưu>/<id sách>/
  current.json            {"publishFormat": 1, "revision": "r2"}
  versions/
    r1/
      manifest.json
      provenance.json
      book.json
      lessons/<id bài>.json
      simulations/<id bài>/<mã>.html      (mô phỏng, từ 0.27.0)
      media/<id bài>/<mã>.<mp3|m4a|ogg|wav>   (âm thanh, từ 0.28.0)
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
| `theme` | Tùy chọn (từ gói 0.31.1): giao diện của sách khi khác `editorial`: `"modern"`, `"blueprint"` hoặc `"chalkboard"`. Vắng nghĩa là `editorial`. `book.json` ghi cùng quy tắc |
| `front`, `chapters`, `back` | Danh mục theo thứ tự đọc. Mỗi trang là `{id, title, access}`; mỗi chương thêm `number` và `lessons` |
| `stats` | `chapterCount`, `lessonCount` (bài trong chương, không tính trang phụ), `extraPageCount`, `exerciseCount`, `figureCount` |
| `files` | Mọi file khác trong thư mục bản: `{path, bytes, sha256}`, sắp theo `path`, dùng dấu `/`. Từ 0.25.0 có `search-index.json` (chỉ mục tìm kiếm, xem [search.md](search.md); **chỉ máy chủ đọc**, không gửi xuống trình duyệt) |

**Quyền đọc (`access`):** `free` nếu `id` của trang, hoặc `id` của chương chứa nó, có trong `preview` của `book.yaml`; ngược lại `paid`. Sách không có `preview` thì mọi trang là `paid`. Ảnh bìa luôn công khai, nên không có `access`. Giá trị này chỉ **ghi lại** ý định của người soạn: việc chặn người chưa mua là của web (nhóm 4).

**Không có** môn, lớp, đối tượng, kiến thức cần có: web dùng thư viện tự giữ các thông tin đó nếu cần; đặt vào sách hay không sẽ quyết khi có nhu cầu thật.

## 3b. `provenance.json` (từ nhóm 2)

Bản ghi nguồn gốc, nằm trong `files` của manifest như mọi file khác. Dành cho người soạn và công cụ; web dùng thư viện không cần đọc.

| Trường | Ý nghĩa |
|---|---|
| `publishFormat` | 1 |
| `ids` | Mọi mã cần giữ ổn định của bản: `chapter:<id>`, `page:<id>` (bài và trang phụ), `block:<id bài>#<id khối>` (gồm bài tập) |
| `retired` | Mã đã được phép bỏ ở các bản trước hoặc bản này. **Không bao giờ dùng lại**; mỗi bản kế thừa danh sách của bản hiện hành lúc đăng |
| `source` | `{"git": false}`, hoặc `{"git": true, "commit": "<mã đủ>", "dirty": true/false}`. `dirty`: có thay đổi chưa commit **trong thư mục sách** (kể cả file mới) |
| `library` | `{"name": "mdx-books", "version": "..."}`: phiên bản thư viện đã dựng bản này |

Bản đăng từ nhóm 1 không có file này; vẫn hợp lệ, và `id` của chúng được lấy thẳng từ `book.json` và các bài khi so.

**Quy tắc ổn định mã** (lệnh `publish` và `check`): so mã của sách với bản **hiện hành**.

- Mã có ở bản hiện hành mà mất ở sách mới (xóa, hoặc đổi tên; lệnh không phân biệt) thì **dừng, không ghi gì**, trừ khi có `--allow-remove <mã>` cho đúng mã đó. Khối chuyển sang bài khác cũng tính là mất mã.
- `--allow-remove` với mã không bị mất thì báo lỗi.
- Mã trong `retired` xuất hiện lại thì dừng, không cờ nào mở được.
- Bản hiện hành bị hỏng (xem `versions`) thì dừng vì không có chỗ dựa để so; `rollback` về bản lành rồi thử lại.

## 4. Quy tắc cho người đọc (web)

1. Đọc `current.json`, kiểm `publishFormat` và dạng `revision`.
2. Đọc `versions/<revision>/manifest.json`.
3. **Chỉ đọc những file có trong `files`**; không ghép tham số của người dùng thành đường dẫn.
4. Khi cần chắc chắn file không hỏng, so `bytes` và `sha256`.
5. Ảnh trong bài (`assets/<id bài>/…`) đi theo quyền đọc của bài đó; ảnh bìa (`assets/_book/…`) công khai.

## 5. Lệnh

| Lệnh | Việc |
|---|---|
| `mdx-books publish <thư mục sách> <nơi lưu> [nhãn]` | Biên dịch, so mã với bản hiện hành, rồi đăng thành bản mới. Sách lỗi: báo `tệp:dòng:cột`, không ghi gì. Thêm `--dry-run`: chỉ in số hiệu bản mới, trang thêm/sửa/bỏ, mã bị chặn; không ghi gì. Thêm `--allow-remove <mã>` (viết lại cho từng mã): cho phép bỏ mã đó |
| `mdx-books prune <nơi lưu>/<id sách> [--keep N] [--yes]` | Dọn: xóa bản hoàn chỉnh cũ hơn `N` bản gần nhất (mặc định 10; luôn giữ bản hiện hành) và thư mục dở dang có số nhỏ hơn bản hoàn chỉnh mới nhất. Chỉ in kế hoạch nếu không có `--yes`. Không bao giờ sửa `current.json` |
| `mdx-books check <thư mục sách> <nơi lưu>` | Chỉ kiểm biên dịch và ổn định mã; thoát 0 nếu đăng được, 1 nếu bị chặn. Không ghi gì |
| `mdx-books versions <nơi lưu>/<id sách>` | Liệt kê các bản, đánh dấu bản hiện hành, kiểm file từng bản bằng kích thước và sha256 (`toàn vẹn` hay `HỎNG: …`) |
| `mdx-books rollback <nơi lưu>/<id sách> rN` | Đổi `current.json` về `rN`. Từ chối bản không có, sai dạng, hoặc hỏng. Không xóa, không sửa bản nào |

Trong dự án này: `npm run book:publish -- …`, `book:check`, `book:versions`, `book:rollback`. Chỉ `publish` nhận `--dry-run` và `--allow-remove`; các lệnh khác chỉ nhận đối số vị trí; tùy chọn lạ bị từ chối. `versions` hiện thêm mã commit rút gọn của từng bản (và dấu "chưa commit").

`publish` **dừng, không ghi gì** nếu `<nơi lưu>/<id sách>` đã tồn tại mà không phải thư mục do lệnh này tạo (thiếu `current.json` hoặc `versions/`). Ngoại lệ: thư mục chỉ có `versions/`, là dấu vết của lần đăng đầu tiên bị dở dang.

## 6. Đăng dở dang và bản "dở dang"

- **Thư mục máy:** bản được ghi vào tên tạm rồi đổi tên thành `rN`; hỏng giữa chừng thì không để lại gì.
- **Supabase:** không đổi tên được, nên các file của `rN` được tải **lần lượt, `manifest.json` sau cùng**, rồi mới ghi `current.json`. Thư mục `rN` chưa có `manifest.json` là **dở dang**: không bao giờ là bản hiện hành; `versions` ghi "DỞ DANG", `rollback` từ chối. Đăng hỏng giữa chừng thì lệnh cố xóa các file **của chính lần đăng đó** đã tải (không đụng bản khác, không đụng file trùng tên do người khác tải); xóa không được thì báo còn sót thư mục nào.
- Số `rN` kế tiếp luôn là số lớn nhất đang có **kể cả thư mục dở dang** cộng 1, nên không ghi đè gì.
- Người đọc (web) chỉ cần quy tắc ở mục 4: đọc `current.json`, rồi `manifest.json`; thư mục không có `manifest.json` thì không phải một bản.

## 7. Đích Supabase (từ nhóm 3)

Chỗ `<nơi lưu>` nhận thêm `supabase://<tên bucket>`; với `versions` và `rollback` là `supabase://<tên bucket>/<id sách>`. Bố trí trong bucket y hệt mục 1: `<id sách>/current.json`, `<id sách>/versions/rN/...`.

**Chuẩn bị:** một dự án Supabase **tạm** (không dùng dự án bán hàng thật), một bucket **riêng tư**, rồi hai biến môi trường (hoặc một file cấu hình `.env` ở thư mục đang chạy lệnh; file này nằm ngoài git):

| Biến | Giá trị |
|---|---|
| `MDX_BOOKS_SUPABASE_URL` | Địa chỉ dự án, `https://<mã>.supabase.co` (chỉ nhận `https://`, trừ máy cục bộ để thử) |
| `MDX_BOOKS_SUPABASE_KEY` | Khóa quản trị: `service_role` kiểu cũ (bắt đầu `eyJ`) hoặc "secret key" kiểu mới (`sb_secret_...`) |

Biến môi trường thắng file cấu hình. Khóa chỉ được gửi trong tiêu đề yêu cầu tới Supabase: khóa kiểu mới ở `apikey`; khóa kiểu cũ ở `apikey` và `Authorization: Bearer` (theo [tài liệu API keys](https://supabase.com/docs/guides/getting-started/api-keys)). **Không bao giờ in khóa**, kể cả trong thông báo lỗi.

**Cách gọi:** chỉ dùng giao diện web (REST) của Storage bằng `fetch` của Node: `GET /storage/v1/bucket/<bucket>` (kiểm riêng tư), `POST /storage/v1/object/<bucket>/<file>` (`x-upsert: false`; riêng `current.json` là `true`, kèm `cache-control: no-cache`), `GET` file, `POST /storage/v1/object/list/<bucket>` (liệt kê theo tiền tố, có phân trang), `DELETE /storage/v1/object/<bucket>` (chỉ để dọn lần đăng hỏng). Mỗi yêu cầu chờ tối đa 30 giây; **không tự thử lại** (dừng và báo, bạn chạy lại).

**Từ chối đăng vào bucket công khai**: nội dung bài khóa không được để công khai. Đổi bucket sang Private rồi chạy lại.

**Chưa thử với Supabase thật** khi viết mục này: các lời gọi trên dựng theo tài liệu và kiểm bằng máy chủ giả trong test; lần thử thật là việc của chủ dự án (xem bảng tự kiểm của M3 nhóm 3 trong `plan.md`).

## 8. Chưa làm
- Đẩy dấu mốc git tự động, chặn đăng khi chưa commit (hiện chỉ cảnh báo).
- Web xem trước đọc từ Supabase; kiểm quyền đọc ở máy chủ: nhóm 4.
- Tải lên song song, tải tiếp tục từ chỗ dừng, tự thử lại khi mạng chập chờn.