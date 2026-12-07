# Vòng đời một cuốn sách: từ ý tưởng đến người đọc

Tài liệu giải thích để hình dung, viết ngày 02/12/2026 theo yêu cầu của chủ dự án. Lệnh chi tiết và các quyết định gốc nằm ở các tài liệu được dẫn; nếu có chỗ lệch, **tài liệu gốc đúng**. Ví dụ xuyên suốt: cuốn thử đầy đủ `books/calculus-models`.

## 1. Bức tranh một trang

```
 MÁY SOẠN SÁCH                                        MÁY CHỦ / ĐÁM MÂY                 NGƯỜI ĐỌC
 ─────────────                                        ────────────────                  ─────────
 books/<sách>/  (nguồn: mdx, ảnh, *.fig.ts, *.sim.ts)
      │ 1. soạn                                       
      ▼                                               
 build  (kiểm tra, dựng thử)  ──► .mdx-books/<sách>/  (bản dựng tạm, xem bằng web xem trước)
      │ 2. publish (biên dịch thành file tĩnh, kiểm mã bất biến)
      ▼                                                
 versions/r1, r2 ... + current.json  ──► thư mục máy .published/  hoặc  Supabase Storage (bucket riêng tư)
                                                              │
                                                              ▼
                                           Web dùng thư viện: cổng đọc (createReaderGate)
                                           ── hỏi quyền (canRead) ──► trang bài, ảnh, mô phỏng, âm thanh ──► trình duyệt
```

Ba điều cần nhớ:
1. **Nguồn** (mdx, ts) chỉ nằm ở máy soạn và git. **Bản đăng** là kết quả đã dựng sẵn (JSON, SVG, HTML, ảnh, âm thanh). Người đọc và web không bao giờ thấy mdx hay `*.ts` của sách.
2. **Mỗi lần đăng là một bản mới** (`r1`, `r2`...), không sửa đè; một file nhỏ `current.json` ghi bản hiện hành.
3. **Quyền đọc không nằm trong thư viện mà ở web**: thư viện chỉ có "cổng" ép quyền; web trả lời "người này có được đọc cuốn này không".

## 2. Các vai và nơi chốn

| Ai / cái gì | Việc | Nơi |
|---|---|---|
| Người soạn (bạn, hoặc AI theo yêu cầu) | Viết mdx, hình, mô phỏng; chạy lệnh | Máy soạn, thư mục `books/` |
| Thư viện `mdx-books` | Biên dịch, đăng, cổng đọc, trình đọc, tìm kiếm | Gói npm (`dist/`), dự án này |
| Kho git | Giữ nguồn sách và lịch sử | Máy + kho riêng tư trên mạng (bạn tạo) |
| Kho sách đã đăng | Giữ các bản `rN` | Thư mục máy (thử) hoặc **Supabase Storage** (thật) |
| Web bán sách (M6, tạm dừng) | Tài khoản, quyền mua, giao diện, gọi cổng đọc | Dự án riêng |
| CSDL Supabase (bảng) | Người dùng, quyền đọc, tiến độ học | Việc của web, **không phải** của thư viện |

## 3. Giai đoạn A: chuẩn bị một lần

1. Cài Node 22 và `npm install` ở thư mục dự án.
2. Nếu sách có `*.sim.ts` (mô phỏng viết bằng TypeScript): `esbuild` đã có ở dự án; ở dự án khác cần `npm install esbuild`.
3. Các thư viện `fast*` (ví dụ `fastcalc.js`, `fastgeo`) và `3dmol` mà hình hay mô phỏng dùng phải được cài cùng dự án chạy lệnh.
4. Muốn đăng thật: tạo bucket Supabase **riêng tư**, tạo khóa quản trị, đặt `MDX_BOOKS_SUPABASE_URL` và `MDX_BOOKS_SUPABASE_KEY` ở máy soạn (xem mục 8). Làm sau cũng được; đăng thử lên thư mục máy không cần.

## 4. Giai đoạn B: soạn sách

### 4.1 Khung sách

Mỗi cuốn là **một thư mục tự chứa** trong `books/` (hoặc nơi bất kỳ; thư viện không ghi cứng đường dẫn):

```
books/calculus-models/
  book.yaml                  tên, phụ đề, tác giả, mô tả, bìa, danh sách chương, phần đầu/cuối, preview, levels...
  images/cover.png           ảnh bìa
  front-matter/<trang>/page.mdx      trang đầu sách (lời nói đầu...)
  chapter-01/
    chapter.yaml             mã chương + danh sách thư mục bài (đúng thứ tự đọc)
    01-limit-idea/
      lesson.mdx             nội dung bài
      hole.fig.ts            hình dựng bằng mã
      images/...             ảnh có sẵn
  chapter-04/01-pendulum/pendulum.html     mô phỏng HTML
  chapter-02/01-tangent-line/parabola.sim.ts   mô phỏng TypeScript
  chapter-04/02-sound-waves/tone.wav       âm thanh
  back-matter/<trang>/page.mdx       trang cuối (thuật ngữ, tài liệu tham khảo)
```

Tạo nhanh khung bằng lệnh: `npm run book:new -- book books/<sách> "Tên sách"`, rồi `... chapter ...`, `... lesson ...` (xem [book-structure.md](../authoring/book-structure.md)).

Quy tắc chính:
- Thứ tự đọc lấy từ **danh sách trong YAML**, không theo tên thư mục. Thư mục bài chưa liệt kê trong `chapter.yaml` thì bị cảnh báo và không đọc được.
- `id` của sách, chương, bài, khối, bài tập **không đổi và không dùng lại** sau khi đã đăng.
- Tên thư mục: tiếng Anh, chữ thường, nối bằng gạch ngang.

### 4.2 Viết bài (`lesson.mdx`)

Đầu file có `id` và `title`. Thân bài viết bằng Markdown cộng **các thẻ đã đăng ký** (33 loại khối như `Definition`, `Theorem`, `Example`, `Exercise`, `Figure`, `Simulation`, `Audio`, `Video`...) và thẻ dẫn chiếu `<Ref to="id" />`. Công thức viết bằng `$...$` và `$$...$$`. Chỉ dùng thẻ đã đăng ký, thuộc tính là giá trị tĩnh: **không** `import`, `export`, biểu thức JavaScript. Toàn bộ cú pháp ở [syntax.md](../authoring/syntax.md).

File bài chỉ mô tả **nội dung là gì**; hình dáng do theme mà cuốn khai trong `book.yaml` (`classic`, `modern` hoặc `notebook`) quyết định.

### 4.3 Các loại nội dung kèm theo

| Loại | Cách làm | Khi biên dịch thành |
|---|---|---|
| Ảnh có sẵn | `<Figure src="./images/a.png" alt="...">` | Tệp ảnh trong bản đăng (tên theo mã băm) |
| Hình dựng bằng mã | `<Figure src="./x.fig.ts" alt="...">`; file `export default function` trả về SVG (dùng `fastcalc.js`) | **SVG nằm sẵn trong JSON bài**; mã `.fig.ts` chạy lúc biên dịch, không chạy lúc đọc |
| Mô phỏng HTML | `<Simulation src="./a.html" ...>`; file HTML tự đủ (≤ 2 MB, không nạp từ mạng) | Một file HTML trong `simulations/` |
| Mô phỏng TypeScript | `<Simulation src="./a.sim.ts" ...>`; esbuild gom cùng thư viện (`fastcalc.js`, `3dmol`, `fastgeo`...) | Một file HTML tự đủ trong `simulations/` |
| Âm thanh | `<Audio src="./tone.wav" ...>` (wav, mp3, m4a, ogg; ≤ 10 MB) | Tệp trong `media/` |
| Video | `<Video provider="youtube" video="<mã>" ...>` | Chỉ lưu **mã video**; video do YouTube hay Vimeo cung cấp, chỉ tải khi người đọc bấm |
| Bài tập | `<Exercise id level>` gồm `Hint`, `Solution` | Nằm trong JSON bài |

Mô phỏng chạy trong khung cách ly (`<iframe sandbox="allow-scripts">`) cùng tiêu đề bảo mật bắt buộc: không đọc được cookie hay trang cha, không gửi dữ liệu ra mạng.

### 4.4 Xem trước khi soạn

```powershell
npm run book:build -- books/<sách>   # kiểm tra và dựng thử; sai thì dừng, báo tệp:dòng:cột
npm run dev                          # web xem trước http://localhost:3000
```

- Web xem trước đọc **nguồn soạn**: mọi bài mở được, kể cả bài khóa, kèm công tắc cỡ khung (điện thoại, máy tính bảng, máy tính) và chủ đề màu.
- Nội dung sai làm build dừng, không âm thầm bỏ qua. Mỗi cuốn chỉ báo lỗi đầu tiên.
- Lỗi ở một cuốn không làm các cuốn khác không mở được.
- Trong lúc soạn, lưu file thì trang tự nạp lại (chế độ dev).

### 4.5 Kiểm tự động và git

- Cuốn có test riêng (ví dụ `tests/calculus-models.test.ts`: mọi thẻ được dùng, số liệu toán tính lại bằng cách khác, khách không lấy được bài khóa...). Chạy: `npm test`, hoặc toàn bộ `npm run check`.
- **Commit sách vào git** trước khi đăng. Mỗi lần đăng ghi lại mã commit để dựng lại đúng bản đã bán.

## 5. Giai đoạn C: quyết định phần đọc thử và bài khóa

Trong `book.yaml`, khóa `preview` liệt kê chương, bài hoặc trang phụ **ai cũng đọc được** (đọc thử). Mọi thứ còn lại là **bài khóa**: chỉ người được web cấp quyền mới đọc. Ví dụ `calculus-models`: chương 1, Lời nói đầu, Hướng dẫn kiểm thử, Bảng ký hiệu và Sổ kiểm tính năng là đọc thử.

Quyền được ghi vào `manifest.json` của bản đăng dưới dạng `free` hay `paid` theo từng bài. Ảnh bìa luôn công khai; ảnh, mô phỏng, âm thanh theo quyền của bài chứa chúng.

## 6. Giai đoạn D: đăng (publish)

### 6.1 Lệnh `publish` làm gì

Một lệnh làm tuần tự:
1. Biên dịch cả cuốn (như `build`). Lỗi thì dừng.
2. **So mã (`id`) với bản hiện hành** (nếu có): mất hay đổi mã nào thì **chặn**, trừ khi có `--allow-remove <mã>` cho từng mã. Mã đã bỏ vào danh sách `retired`, không cấp lại.
3. Tạo thư mục bản mới `versions/rN` (số tự tăng) và ghi các file (mục 6.2).
4. Ghi `manifest.json`, rồi `provenance.json`, và **cuối cùng** `current.json` trỏ sang bản mới. Chưa ghi xong `current.json` thì người đọc vẫn thấy bản cũ nên không bao giờ thấy bản nửa vời.

### 6.2 Bản đăng gồm những file gì

```
<kho>/<id sách>/
  current.json                      {"publishFormat":1,"revision":"r2"}   ← con trỏ nhỏ
  versions/r2/
    manifest.json                   danh mục file, quyền free/paid, kích thước + sha256 từng file
    provenance.json                 mã commit git, có thay đổi chưa commit không, phiên bản thư viện, danh sách mã và mã đã bỏ
    book.json                       tên, tác giả, mô tả, bìa, mục lục (danh mục chương/bài)
    lessons/<id bài>.json           nội dung từng bài đã dựng (cây khối; hình SVG nằm trong này)
    search-index.json               chỉ mục tìm kiếm (không dấu và có dấu)
    assets/<id bài>/<mã>.png        ảnh
    simulations/<id bài>/<mã>.html  mỗi mô phỏng là một HTML tự đủ
    media/<id bài>/<mã>.wav         âm thanh
```

Định dạng đầy đủ: [publish-format.md](../technical/publish-format.md).

### 6.3 Kiểm trước khi đăng (không ghi gì)

```powershell
npm run book:check   -- books/<sách> <đích>              # "Đăng được" hay liệt kê mã bị mất
npm run book:publish -- books/<sách> <đích> --dry-run    # in số hiệu bản mới, trang thêm/sửa/bỏ
```

`<đích>` là thư mục máy (ví dụ `.published`) hoặc `supabase://<bucket>`.

### 6.4 Đăng thử lên thư mục máy

```powershell
npm run book:publish -- books/calculus-models .published 1.0.0
npm run book:versions -- .published/calculus-models      # liệt kê r1 (HIỆN HÀNH), toàn vẹn?
npm run dev                                              # mở "Sách đã đăng", đổi "Xem như: Khách chưa mua / Người đã mua"
```

Tham số thứ ba (`1.0.0`) là nhãn "ấn bản" để hiện cho khách; số `rN` do lệnh tự tăng.

## 7. Giai đoạn E: đưa lên Supabase

### 7.1 Supabase giữ gì, ở đâu

| Thứ | Nơi trong Supabase | Do ai lo |
|---|---|---|
| **Các bản sách đã đăng** (`current.json`, `versions/rN/...`) | **Storage**, một bucket **riêng tư** (Private) | Lệnh `publish` của thư viện |
| Tài khoản, mật khẩu | **Auth** | Web bán sách (M6) |
| Người dùng nào được đọc cuốn nào, tiến độ học | **Bảng trong cơ sở dữ liệu (Postgres)** | Web bán sách (M6) |

Nghĩa là sách **không lưu thành hàng trong bảng**; sách là các file tĩnh trong Storage. Bảng chỉ chứa dữ liệu khách.

### 7.2 Chuẩn bị (làm một lần, xem [operations.md](../technical/operations.md) mục 2)

1. Trong dự án Supabase của web, tạo bucket **mới**, đặt **Private**. Không dùng bucket sẵn có của web (cách bố trí khác, dễ ghi đè nhầm). Lệnh từ chối bucket công khai.
2. Lấy khóa quản trị (`service_role` hoặc secret key) ở trang quản trị Supabase.
3. Đặt hai biến ở máy soạn, trong biến môi trường hoặc file `.env` ở thư mục chạy lệnh (đã nằm ngoài git):
   ```
   MDX_BOOKS_SUPABASE_URL=https://<mã dự án>.supabase.co
   MDX_BOOKS_SUPABASE_KEY=<khóa quản trị>
   ```
   Khóa **không** vào mã, git, khung chat, ảnh chụp màn hình. Công cụ AI không được xem khóa.
4. Nên có kho git riêng tư trên mạng cho sách gốc, và giữ lại số phiên bản (hoặc file `.tgz` trong `.pack/`) của thư viện dùng để đăng.
5. Thử trước bằng **bucket thử** hoặc dự án Supabase tạm.

### 7.3 Đăng thật

```powershell
npm run book:check   -- books/<sách> supabase://<bucket>
npm run book:publish -- books/<sách> supabase://<bucket> --dry-run
npm run book:publish -- books/<sách> supabase://<bucket> 1.0.0
npm run book:versions -- supabase://<bucket>/<id sách>        # kiểm: bản mới là HIỆN HÀNH, toàn vẹn, có mã commit
```

Thứ tự tải lên: file của bản trước, `manifest.json` sau, `current.json` **cuối cùng**. Mất mạng giữa chừng thì lệnh cố dọn file của chính lần đó; `versions` báo "DỞ DANG" nếu chưa dọn được. Người đọc không bị ảnh hưởng. Ghi dấu mốc: `git tag publish/<id sách>/rN`.

**Lưu ý trung thực:** lệnh Supabase đã thử với máy chủ giả và một dự án tạm; **đăng thật lên dự án bán hàng chưa được kiểm** vì AI không có khóa.

## 8. Giai đoạn F: người đọc nhận sách thế nào

Web dùng thư viện (ví dụ web bán sách) mỗi khi có yêu cầu:

1. Dựng **cổng đọc** một lần: `createReaderGate({ store, canRead })`. `store` là kho (thư mục máy hoặc Supabase); `canRead` là hàm của web trả lời "người này có quyền đọc bài/cuốn này không" (hỏi bảng quyền đọc, đọc phiên đăng nhập...).
2. Mọi đường lấy nội dung đều đi qua cổng: `catalog` (danh mục, nhãn Khóa), `lesson` (nội dung bài), `asset` (ảnh), `media` (âm thanh, có Range), `simulation` (mô phỏng, kèm tiêu đề bảo mật bắt buộc), `search` (tìm kiếm), `preview` (xem nhanh dẫn chiếu).
3. Cổng đọc `current.json`, tìm đúng `versions/rN`, kiểm quyền **mỗi lần gọi** (không nhớ kết quả), rồi trả nội dung. Không có quyền hoặc kiểm quyền lỗi thì trả màn hình khóa, **không bao giờ** trả nội dung. Chỉ đọc file có trong `manifest.json`.
4. Web hiển thị bằng trình đọc của thư viện (`LessonView`, `BookToc`, `BookPage`, `LockedLesson`) với theme mà cuốn khai (`classic`, `modern` hoặc `notebook`): người đọc đổi chủ đề giấy/nâu vàng/đêm, cỡ chữ, đánh dấu "đã học", bấm dẫn chiếu để xem nhanh, tìm kiếm (có dấu và không dấu).
5. Khách chưa mua tìm kiếm chỉ khớp tên bài và tên chương của bài khóa, không lộ nội dung.

Cơ chế chi tiết (ba tầng store, gate, thành phần React, và ranh giới thư viện với web): mục 0 của [host-guide.md](../technical/host-guide.md). Thêm: [reader-gate.md](../technical/reader-gate.md), ví dụ chạy được ở `examples/host-next`.

## 9. Giai đoạn G: sửa, cập nhật, quay lại

| Tình huống | Làm gì |
|---|---|
| Sửa lỗi chính tả, thêm bài | Sửa nguồn, commit, `check`, `--dry-run`, `publish`. Người đọc thấy bản mới ở lần mở bài kế tiếp, **không cần triển khai lại web**. Dấu "đã học" và dẫn chiếu không lệch vì `id` giữ nguyên |
| Cố ý bỏ hoặc đổi `id` | Lệnh dừng, liệt kê mã mất. Chắc chắn thì thêm `--allow-remove <mã>`. Mã đã bỏ không dùng lại; nội dung muốn trở lại thì đặt `id` mới |
| Bản mới có lỗi | `npm run book:versions -- <nơi>/<id sách>` rồi `npm run book:rollback -- <nơi>/<id sách> r1`: chỉ đổi `current.json`, tức thì |
| Dọn bản cũ | `npm run book:prune -- <nơi>/<id sách> --keep 10` (chỉ in kế hoạch); thêm `--yes` mới xóa thật, **không hoàn tác** |
| Đổi phiên bản thư viện | Xem [versioning.md](../technical/versioning.md) và [changelog.md](../technical/changelog.md) trước khi đăng bằng bản mới |

Quay lại bản cũ không sửa file nào; sửa lỗi thật sự thì **sửa nguồn rồi đăng bản mới**, đừng sửa đè bản cũ.

## 10. Sao lưu và khôi phục

| Thứ | Nơi | Giữ bằng cách |
|---|---|---|
| Nguồn sách | Git (máy + kho trên mạng) | Đẩy sau mỗi lần đăng; **đây là nguồn thật** |
| Bản đã đăng | Supabase Storage | Giữ các bản cũ (`prune` mặc định giữ 10). Sao lưu tự động của Supabase **không gồm file Storage**: thỉnh thoảng tải `versions/` về nơi khác |
| Dữ liệu khách | Postgres của Supabase | Gói trả phí có sao lưu hằng ngày (việc của web) |

Khôi phục: lấy nguồn đúng mã commit ghi trong `provenance.json`, dùng đúng phiên bản thư viện, đăng lại. Cách này mới **mô tả**, chưa ai thử trọn vẹn.

## 11. Tóm tắt một lượt (danh sách việc)

1. `npm run book:new` tạo khung, hoặc chép khung có sẵn.
2. Viết `lesson.mdx`, hình, mô phỏng, âm thanh; khai chương trong `chapter.yaml`, sách trong `book.yaml` (kể cả `preview`).
3. `npm run book:build` và `npm run dev`: xem, sửa tới khi đạt.
4. Viết test cho cuốn nếu cần; `npm run check`.
5. Commit vào git.
6. `book:check`, rồi `publish --dry-run`, rồi `publish` lên thư mục máy; xem ở "Sách đã đăng" với khách và người mua.
7. Chuẩn bị Supabase (bucket riêng tư, khóa); `publish` lên `supabase://<bucket>`; `book:versions` để kiểm.
8. Web dùng thư viện đọc qua cổng; cấp quyền cho người mua ở bảng quyền đọc của web.
9. Cập nhật: sửa nguồn, đăng bản mới; lỗi thì `rollback`.
10. Ghi `git tag publish/<id>/rN` và đẩy lên kho trên mạng.

## 12. Chưa có (để tránh hiểu nhầm)

- **Web bán sách** (tài khoản, thanh toán, cấp quyền): M6, đang tạm dừng. Hiện chỉ có web xem trước và ví dụ `examples/host-next`.
- Bước "tải lên rồi mới phát hành", tự động đồng bộ danh mục của web sau khi đăng, đường dẫn ký có thời hạn cho ảnh, tải lên song song hay tiếp tục từ chỗ dừng.
- Video tự lưu (hiện chỉ nhúng YouTube/Vimeo); công thức cấu tạo 2D.
- Video của nhà cung cấp **không** được cổng đọc bảo vệ: ai biết mã video đều xem được trên YouTube/Vimeo (khách chưa mua không thấy mã). Nên chọn video "không công khai" nếu cần.
- Đăng thật lên Supabase của dự án bán hàng chưa được AI kiểm.
