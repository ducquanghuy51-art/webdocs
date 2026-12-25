# Kiến trúc dự án

Phần **cấu trúc dự án** đã được chủ dự án duyệt ngày 01/12/2026.

File nào đã có thật, bước nào đã xong: xem [progress.md](../project/progress.md).

## 1. Cây thư mục

Nhãn `[B1]` đến `[B4]` là bước của M0 tạo ra thành phần đó; `[M1]`, `[M3]` là mốc.

```
mdx-book/
  README.md             bản đồ tài liệu
  AGENTS.md             quy tắc làm việc
  CLAUDE.md             nạp AGENTS.md

  package.json          [B1]  khai báo gói, thư viện, lệnh chạy
  package-lock.json     [B1]  khóa phiên bản thư viện (npm tự tạo)
  .gitignore            [B1]  những thứ không đưa vào git
  .claude/launch.json   [B1]  để ứng dụng Claude chạy trang xem trước
  tsconfig.build.json   [B4]  cấu hình dựng thư viện

  demo/                 [B1]  web xem trước (dự án Next.js)
    tsconfig.json             cũng là cấu hình kiểm kiểu cho src/ và tests/
    next.config.ts
    app/
      layout.tsx              khung chung
      page.tsx          [B3]  trang chọn sách
      preview.css       [B2]  kiểu của riêng web xem trước (thanh nút, khung thiết bị, hộp lỗi)
      books/[book]/page.tsx           [B3]  danh sách bài của một cuốn
      books/[book]/[lesson]/page.tsx  [B3]  xem bài, có ba nút khung
      frame/[book]/[lesson]/page.tsx  [B3]  nội dung bài bên trong khung
      api/version/route.ts            [B3]  báo file sách có đổi không
      api/preview/route.ts            [M2]  trả nội dung xem nhanh
      api/asset/route.ts              [M2]  trả ảnh
      frame/[book]/page.tsx           [M2]  trang sách bên trong khung
    app/ thêm ở M1:
      compare/, reference/    trang đối chiếu với CSS mẫu cũ
    components/         [B3]  (M1 thêm theme-choice, reference-view, reference-area, compare-frames)
      auto-refresh.tsx        tự cập nhật trang
      device-frame.tsx        ba nút và khung thiết bị
      error-box.tsx           hiện lỗi sách
      demo-preview.tsx  [M2]  bật xem nhanh cho web xem trước
    lib/
      books.ts          [B3]  nơi duy nhất trong demo biết thư mục sách
      asset-url.ts      [M2]  địa chỉ ảnh của web xem trước
      design-choice.ts, design-server.ts  [M7]  lựa chọn của nút "Giao diện", ghi cả vào cookie để máy chủ dựng đúng ngay

  src/                        mã thư viện
    core/               [B2]  (mỗi thư mục core, compiler, reader có index.ts là lối vào, thêm ở B4)
      blocks.ts               thẻ được hỗ trợ, thuộc tính, dãy số, mức độ
      document.ts             dạng dữ liệu JSON, số phiên bản
      preview.ts        [M2]  cắt phần đích để xem nhanh dẫn chiếu
      assets.ts         [M2]  ảnh có sẵn: chỗ để file, kiểm tên file
      figure-context.ts [M1]  kiểu của thứ công cụ đưa vào file hình
    compiler/           [B2]
      read-book.ts            đọc book.yaml, chapter.yaml, các bài
      parse-lesson.ts         đọc một bài MDX, kiểm thẻ và thuộc tính
      number-book.ts          kiểm id trùng, đánh số, điền chữ cho Ref
      statement-list.ts [M2]  lập trang "Danh sách định lý"
      render-math.ts          dựng công thức
      highlight-code.ts [M1]  tô màu mã lúc build (shiki)
      run-figure.ts     [M1]  chạy file *.fig.ts trong tiến trình Node riêng
      check-svg.ts      [M1]  kiểm SVG theo danh sách cho phép, đổi màu thành biến theme
      figure-palette.ts [M1]  bảng màu đưa vào file hình
      read-image.ts     [M2]  đọc, kiểm ảnh có sẵn, lấy kích thước
      vietnamese-text.ts [M1] cho KaTeX biết chữ Việt và chiều cao của chúng
      errors.ts               lỗi nội dung kèm file, dòng, cột
      mdx-errors.ts     [B3]  chuyển lỗi của bộ đọc MDX sang tiếng Việt
      read-library.ts   [B3]  quét nhiều sách; dấu vân tay thư mục để phát hiện thay đổi
      cli.ts                  lệnh build và new
      new-command.ts    [M2]  đọc phần gõ sau "new", in kết quả
      scaffold.ts       [M2]  tạo sách, chương, bài mới
    reader/             [B2]
      lesson-view.tsx         hiện một bài từ JSON
      render-blocks.tsx [M2]  vẽ danh sách khối, dùng cho bài và ô xem nhanh
      render-inline.tsx [M2]  vẽ nội dung trong dòng, dẫn chiếu
      preview.tsx       [M2]  ô xem nhanh (chạy trên trình duyệt)
      preview-content.tsx [M2] nội dung trong ô, bỏ mã trùng (chạy trên trình duyệt)
      preview-position.ts [M2] tính chỗ đặt ô nổi
      book-page.tsx     [M2]  trang sách và bìa
      statement-list.tsx [M2] hiện danh sách định lý
      book-image.tsx    [M2]  hiện ảnh có sẵn
      resume.ts         [M2]  chọn "Bắt đầu đọc" hay "Đọc tiếp"
      links.ts          [M2]  kiểu LessonHref, LinkComponent
      sections.ts       [M2]  mã neo của các mục trong bài
      book-toc.tsx      [M2]  mục lục cả cuốn
      lesson-nav.tsx    [M2]  chuyển bài trước, bài sau
      reader-toolbar.tsx [M2] hàng đầu trang: mục lục và tùy chọn đọc
      reader-options.tsx [M2] nút chủ đề, cỡ chữ (chạy trên trình duyệt)
      preferences.ts    [M2]  bốn cỡ chữ, cách đọc, đoạn mã chạy trước khi vẽ
      page-turner.tsx   [M10] chế độ lật trang: thanh Trước/Sau, phím, vuốt (chạy trên trình duyệt)
      paging.ts         [M10] số trang, trang chứa một điểm, phím và vuốt (không dùng React)
      preferences-store.ts [M2] đọc, ghi, áp lựa chọn (chạy trên trình duyệt)
      progress.tsx      [M2]  nút đã học, dấu ✓, số đếm (chạy trên trình duyệt)
      progress-state.ts [M2]  trạng thái tiến độ dùng chung, không dùng React
      progress-store.ts [M2]  kiểu ProgressStore và kho mặc định trong trình duyệt
      block-view.tsx          khung của một khối
      solutions-tabs.tsx [M1] tab nhiều cách giải (chạy trên trình duyệt)
      exercise-view.tsx [M1]  dàn một bài tập
      exercise-reveal.tsx [M1] mở lần lượt gợi ý, lời giải (chạy trên trình duyệt)
      use-ref-target.ts [M1]  mở phần đang ẩn khi dẫn chiếu trỏ vào đó
      lesson-header.tsx [M1]  đầu trang bài, số La Mã
      code-view.tsx     [M1]  hiện đoạn mã
      themes/classic/   [M1]  theme.css, layout.css, blocks.css, navigation.css [M2], book.css [M2], fonts.css, theme-root.tsx (xem theme.md)
      themes/modern/    [M7]  theme.css, layout.css, blocks.css, navigation.css, book.css, fonts.css (xem theme.md)
      themes/notebook/  [M8]  theme.css, layout.css, blocks.css, navigation.css, book.css, fonts.css (xem theme.md)
      themes/book-theme.tsx [M7] BookTheme: vùng giao diện theo `theme` của cuốn
    server/             [M3]  publish.ts (so mã, đăng, liệt kê, quay lại, kiểm bản đăng; mọi hàm async), store.ts (giao diện nơi lưu + bản thư mục máy), supabase-store.ts (bản Supabase, fetch), open-store.ts (đọc `supabase://`, biến môi trường, file cấu hình), reader-gate.ts (cổng đọc: ép quyền đọc ở mọi lối ra, gồm tìm kiếm; xem reader-gate.md), core/search.ts (tìm kiếm: chuẩn hóa tiếng Việt, chỉ mục, xếp hạng; xem search.md), reader/search.tsx (SearchForm, SearchResults, searchResultHref), reader/simulation-view.tsx (khung mô phỏng `sandbox`), reader/audio-view.tsx, reader/video-view.tsx và video-player.tsx (khung video chỉ dựng khi bấm), compiler/read-audio.ts (kiểm âm thanh theo nội dung), compiler/read-simulation.ts (đọc và kiểm file mô phỏng tự đủ), compiler/bundle-simulation.ts (gom `*.sim.ts` thành HTML bằng esbuild trong tiến trình riêng; mã người soạn không chạy lúc build), prune.ts (dọn bản cũ), source-info.ts (đọc git), index.ts; sau này: quyền đọc, tìm kiếm
    core/published.ts   [M3]  kiểu manifest, con trỏ current.json, hàm danh mục/quyền đọc/số liệu dùng chung

  books/                [B2]  sách mẫu và sách thử, mỗi cuốn một thư mục
                              (trang chọn sách trên demo: B3)
  examples/             [M3b] dự án mẫu chỉ dùng gói đã đóng: host-next (web Next.js nhỏ) và run-test.mjs (npm run test:host: đóng gói, cài, build, dò)
  tests/                [B2]  kiểm tra tự động; `tests/perf/perf.ts` là lệnh đo tốc độ (npm run perf), `tests/support/compile-baseline.json` là bản ghi cho `compile-baseline.test.ts`
  dist/                 [B4]  bản dựng để đóng gói, không đưa vào git
  .pack/                [B4]  gói mdx-books.tgz, không đưa vào git

  docs/
    project/                  quản lý dự án
      plan.md                 kế hoạch, tiêu chí nghiệm thu
      progress.md             tiến độ
    authoring/                soạn sách
      syntax.md               cú pháp soạn bài
      book-structure.md       cấu trúc một cuốn sách
    technical/                phát triển, vận hành
      architecture.md         file này
      theme.md          [M1]  quy tắc ba theme classic, modern, notebook
      ui-choices.md     [M1]  lựa chọn nhỏ AI đã tự quyết
      operations.md           sổ tay đăng sách: đăng, quay lại, dọn, sao lưu (có lệnh thật)
      publish-format.md [M3]  hợp đồng thư mục sách đã đăng, manifest, lệnh publish/versions/rollback
      reader-gate.md    [M3]  hợp đồng cổng đọc cho web dùng thư viện: canRead, bốn việc của cổng, điều web phải làm
      search.md         [M4]  tìm kiếm: quyền, chỉ mục, chuẩn hóa tiếng Việt, xếp hạng, hợp đồng gate.search
      host-guide.md     [M3b] hướng dẫn tích hợp cho một web bất kỳ (dựa vào examples/host-next)
      versioning.md     [M3b] quy ước phiên bản gói và hai số hợp đồng dữ liệu
      changelog.md      [M3b] ghi thay đổi từng bản của gói
    reviews/                  đánh giá và kế hoạch sửa, mỗi chủ đề một file
      README.md               danh sách và mẫu
```

**Không đưa vào git:** `node_modules/` (thư viện tải về), `.mdx-books/` (JSON do lệnh build tạo), `.published/` (nơi lưu thử của lệnh publish), `.next/` và `demo/next-env.d.ts` (Next.js tạo), `*.tsbuildinfo`, `*.log`, `.env*`, `dist/`. Công cụ có thể tự tạo thêm vài file phụ; bước nào phát sinh thì ghi trong báo cáo và cập nhật file này.

Thư mục web xem trước tên là `demo/` vì Next.js đã dùng tên `app/` cho thư mục chứa các trang.

## 2. Bốn phần mã

| Phần | Việc | Được phụ thuộc vào |
|---|---|---|
| `core` | Quy ước: có những loại khối nào, mỗi khối gồm gì | Không phần nào |
| `compiler` | Đọc bài, kiểm lỗi, đánh số, tạo JSON; lệnh CLI | `core` |
| `reader` | Biến JSON thành trang sách; component, theme | `core` |
| `server` | Ghi và đọc thư mục sách đã đăng; sau này kiểm tra quyền, tìm kiếm | `core` |

- `compiler`, `reader`, `server` không gọi lẫn nhau. **Ngoại lệ duy nhất:** `src/compiler/cli.ts` là chỗ nối compiler với server (lệnh `publish` cần cả hai); `tests/architecture.test.ts` quét các dòng `import` để giữ quy tắc này.
- `demo/` được dùng mã trong `src/`; `src/` **không** được dùng mã trong `demo/`.
- Mỗi loại khối gồm 4 phần: khai báo (`core`), xử lý lúc build (`compiler`), vẽ ra trang (`reader`), kiểu dáng (theme).

Chỉ có một `package.json` ở gốc, dùng npm, không dùng workspaces (lý do ban đầu: ổ D là exFAT, không tạo được liên kết; quy tắc vẫn giữ sau khi dự án chuyển sang ổ NTFS).

## Lệnh

| Lệnh | Việc |
|---|---|
| `npm run book:build -- <thư mục sách>` | Biên dịch một cuốn thành JSON. Sai thì dừng, không ghi file mới |
| `npm run book:publish -- <thư mục sách> <nơi lưu> [nhãn] [--dry-run] [--allow-remove <mã>]` | Biên dịch rồi đăng thành bản mới `rN` trong `<nơi lưu>/<id sách>/versions/`; xem [publish-format.md](publish-format.md) |
| `npm run book:check -- <thư mục sách> <nơi lưu>` | Kiểm biên dịch và việc giữ mã `id` ổn định so với bản hiện hành; không ghi gì |
| `npm run book:prune -- <nơi lưu>/<id sách> [--keep N] [--yes]` | Dọn bản cũ và thư mục dở dang cũ; mặc định chỉ in kế hoạch, giữ 10 bản và luôn giữ bản hiện hành |
| `npm run book:versions -- <nơi lưu>/<id sách>` | Liệt kê các bản, kiểm file từng bản |
| `npm run book:rollback -- <nơi lưu>/<id sách> rN` | Đổi bản hiện hành về `rN`, không xóa bản nào |
| `npm run book:new -- book\|chapter\|lesson ...` | Tạo sách, chương, bài mới; cách gõ ở [book-structure.md](../authoring/book-structure.md) mục 6 |
| `npm run dev` | Chạy web xem trước ở `http://localhost:3000` |
| `npm test` | Chạy test |
| `npm run check` | Kiểm kiểu, test (gồm cả dựng thư viện và kiểm nội dung gói), build web xem trước |
| `npm run test:host` | Dựng dự án mẫu `examples/host-next` bằng gói đã đóng, ở thư mục tạm, rồi dò (cần mạng, vài phút; không nằm trong `npm run check`) |
| `npm run perf [-- --url <địa chỉ web xem trước>] [-- --write-baseline]` | Chỉ đo, không sửa: thời gian biên dịch từng cuốn trong `books/` (lần nguội và lần ấm), kích thước bài; có `--url` thì đo thêm thời gian mở bài ở web xem trước đang chạy. `--no-cache` tắt bộ nhớ hình và mô phỏng trên đĩa (`.mdx-books/_cache/`, xem changelog) để đo thời gian chạy thật. `--write-baseline` ghi lại dấu vân tay kết quả biên dịch cho test chặn lùi (chỉ khi nội dung sách đổi có chủ ý) |
| `npm run build:lib` | Dựng thư viện từ `src/` ra `dist/` |
| `npm run pack:lib` | Dựng rồi đóng gói vào `.pack/` |
| `npm run preview:lan` | Dựng web xem trước rồi **mở cho mọi thiết bị cùng mạng** ở cổng 3200, để thử trên điện thoại. Chỉ chạy lúc thử, ở mạng trong nhà; tắt bằng `Ctrl+C` |

## Đóng gói

- Trong `src/`, dòng `import` giữa các file phải ghi đuôi `.ts` hoặc `.tsx`. Khi dựng, TypeScript đổi thành `.js` (`rewriteRelativeImportExtensions`). Thiếu đuôi thì `build:lib` báo lỗi.
- Gói gồm `dist/`, `package.json`, `README.md`. Lối vào: `mdx-books/core`, `mdx-books/compiler` (chỉ chạy trên Node), `mdx-books/reader`. Lệnh: `mdx-books build <thư mục sách>`, ghi JSON vào `.mdx-books/` tại thư mục đang đứng; `mdx-books new ...` tạo sách, chương, bài.
- Dự án dùng thư viện tự cài `react` 19, nạp `mdx-books/themes/classic.css` (thêm `mdx-books/themes/modern.css`, `mdx-books/themes/notebook.css` nếu có sách `modern`, `notebook`) và bọc trang của cuốn trong `BookTheme` (chỉ dùng `classic` thì `ClassicTheme` cũng được). CSS của KaTeX đã được CSS theme nạp sẵn. Thư viện yêu cầu **Node 22.18 trở lên**: file hình `*.fig.ts` cần Node chạy thẳng được TypeScript (theo hiểu biết hiện tại là từ 22.18; **mới thử trên 22.20.0**), và bộ dựng công thức cần từ 22.12. Mọi kiểu dáng của sách nằm trong theme và đi theo gói; `demo/preview.css` chỉ là khung của web xem trước. Web dùng thư viện **không giới hạn bề rộng** vùng chứa bài, vì `LessonView` tự dàn cột và lề.
- `build:lib` chép thêm các file `.css` của theme vào `dist/`. Phông là phụ thuộc của gói.
- Các file chạy trên trình duyệt (ví dụ `solutions-tabs.tsx`, `exercise-reveal.tsx`, `preview.tsx`, `progress.tsx`) mở đầu bằng `"use client"` và dòng này được giữ trong `dist/`, nên web Next.js dùng thư viện không phải cấu hình thêm (đã thử ở dự án thử, gói 0.9.0). Vì các file này dùng `window`, `document`, `tsconfig.build.json` khai thêm thư viện kiểu `dom`; khai báo này áp cho cả `src/`, nên trình biên dịch không còn tự chặn mã `core`, `compiler` lỡ dùng đối tượng trình duyệt.
- `"private": true` để không lỡ đăng lên npm.
- Thư viện **không phụ thuộc vào `fast*`**: chỉ file hình và mô phỏng `*.sim.ts` trong sách nạp chúng. `peerDependencies` chỉ có `react` và `esbuild` **tùy chọn** (khóa 0.28.2; chỉ máy người soạn dùng `*.sim.ts` cần cài, nó được tìm từ thư mục sách như `fast*`). Dự án nào biên dịch sách có hình hay mô phỏng dùng thư viện thì tự cài thư viện đó. Dự án này cài `3dmol` làm công cụ phát triển, chỉ để dựng sách mẫu. (Đã gỡ `fastcalc.js` và `fastgeo` cũ ngày 07/12/2026; chờ bản mới trong `JS Packages`.)
- Dựng lại gói mà giữ nguyên số phiên bản thì ở dự án dùng gói phải chạy lại lệnh cài file `.tgz` đó. **Chưa thử** trường hợp cập nhật này.

## Đi lại trong sách (M2 nhóm 1)

Thư viện **không đặt địa chỉ trang**. Web đưa vào hàm `lessonHref(lessonId)`; thư viện đưa ra ba thành phần rời:

```tsx
<BookToc book={book} lesson={lesson} lessonHref={lessonHref} linkComponent={Link} />
<LessonView lesson={lesson} lessonHref={lessonHref} linkComponent={Link} />
<LessonNav book={book} lessonId={lesson.id} lessonHref={lessonHref} linkComponent={Link} />
```

- `book` đọc từ `book.json`, `lesson` từ `lessons/<id>.json`.
- **Đường về trang sách:** đưa `bookHref` (địa chỉ trang sách) cho cả `BookToc` và `LessonNav`. Mục lục thêm liên kết về trang sách; ở trang cuối cuốn, chỗ của "Bài sau" thành "Về trang sách". Không đưa thì không có đường về. Màn hình bài khóa do web tự dựng cũng nên có đường này: ở dự án thử, màn hình đó đặt `BookToc` (không truyền `lesson`) và `LessonNav`, cả hai kèm `bookHref` (thử với gói 0.18.0).
- `linkComponent` không bắt buộc; không có thì dùng thẻ `<a>`. Đưa `Link` của Next.js từ trang chạy ở máy chủ vào thì chuyển bài không tải lại cả trang (đã thử ở dự án thử, gói 0.12.0). Dẫn chiếu trong cùng bài luôn là thẻ `<a>`.
- Ba thành phần vẽ được ở máy chủ; riêng dấu đã học, số đếm ở mục lục và phần tự mở nội dung ẩn khi bấm dẫn chiếu chạy ở trình duyệt. `lessonHref` là hàm, nên nếu web dùng chúng bên trong một thành phần `"use client"` thì hàm phải được tạo ở phía đó.
- Mã neo của mục (`mdx-section-1`...) đặt theo thứ tự, **đổi khi thêm bớt mục**; không dùng làm liên kết lâu dài.

## Tùy chọn đọc (M2 nhóm 2)

**Web dùng thư viện phải làm hai việc** để người đọc không thấy chớp màu: đặt đoạn mã chạy trước khi vẽ vào `<head>` của khung trang gốc, và thêm `suppressHydrationWarning` cho `<html>`.

```tsx
<html lang="vi" suppressHydrationWarning>
  <head>
    <script dangerouslySetInnerHTML={{ __html: READER_PREFERENCES_SCRIPT }} />
  </head>
  ...
```

Thiếu đoạn này thì lựa chọn vẫn được áp, nhưng chỉ sau khi mã chạy.

```tsx
<ReaderToolbar>
  <BookToc ... />
  <ReaderOptions />
</ReaderToolbar>
<LessonView ... />
<LessonDone bookId={book.id} lessonId={lesson.id} />
<LessonNav ... />
```

- **Chủ đề, cỡ chữ, cách đọc** lưu trong trình duyệt, đặt thành `data-reader-theme`, `data-reader-size`, `data-reader-view` trên `<html>`; lựa chọn của người đọc thắng `theme` mà web đặt ở `BookTheme` hoặc `ClassicTheme`.
- **Bài đã học** mặc định lưu trong trình duyệt. Thay nơi lưu bằng `<ProgressProvider store={...}>`, đặt trong một thành phần `"use client"` của web; `store` gồm `load(bookId)`, `setDone(bookId, lessonId, done)` và tùy chọn `subscribe`. Được trả về lời hứa (`Promise`); `setDone` ném lỗi thì giao diện trả lại như cũ và báo người đọc. Nên giữ một đối tượng `store` cố định, không tạo mới mỗi lần vẽ.
- Đã thử ở dự án thử với kho riêng giả lập, gói 0.13.0. **Chưa thử với cơ sở dữ liệu thật.**
- Vùng giao diện (`BookTheme`, `ClassicTheme`) là **vùng đo bề rộng** (CSS container): bố cục rộng bật theo bề rộng vùng đọc và cỡ chữ, không theo cửa sổ. Vùng này chiếm hết chỗ được cấp; đặt nó trong khung tự co theo nội dung thì bố cục sẽ sai. Phần tử `position: fixed` bên trong sẽ bám theo vùng này thay vì cửa sổ. Cần trình duyệt hỗ trợ CSS container queries (Chrome, Edge 105; Safari 16; Firefox 110, theo hiểu biết hiện tại).

## Lật trang (M10 nhóm 1)

Chọn "Cách đọc → Lật trang" trong Tùy chọn đọc thì `<html>` có `data-reader-view="paged"`. CSS (`themes/paged.css`, nạp từ ba file giao diện) xếp thân bài thành các cột ngang cao bằng một màn hình (`--page-height`, do `page-turner.tsx` tính theo cửa sổ và chỗ còn lại dưới đầu trang); mỗi cột là một trang. `PageTurner` (đặt trong `LessonView`) cuộn ngang từng trang, tính lại khi đổi cỡ chữ, chủ đề, kích thước cửa sổ, đóng mở mục lục, và giữ đoạn đang đọc. Hình, bảng, công thức khối, mô phỏng, video, âm thanh, bài tập không bị cắt giữa hai trang; khối cao hơn một trang cuộn dọc trong chính nó. Đoạn văn được chảy qua trang. Chọn "Cuộn" thì mọi thứ về như cũ.

**Nhóm 2 (gói 0.34.1):** `PageTurner` tự sang đúng trang khi người đọc đi tới một chỗ khác trong bài: bấm liên kết `#...` (kể cả "Đi tới" của ô xem nhanh), mở bài bằng địa chỉ có `#đích`, hoặc Tab tới một phần tử (sự kiện `focusin`). Trình duyệt tự cuộn tới đích theo kiểu "gần nhất" nên làm lệch ranh giới trang; sau khi cuộn dừng, thành phần kéo về trang gần nhất (`snapPage`). Phím mũi tên không lật trang khi đích phím thuộc một khối tự dùng chúng (`KEY_OWNER_SELECTOR` trong `paging.ts`: ô nhập, tab, thanh trượt, video, âm thanh, mô phỏng, ô xem nhanh). Bài khóa (`LockedLesson`, `data-locked`) không bị áp CSS lật trang. Chia lại trang khi nội dung bài đổi (đóng/mở `<details>`, đổi tab, hiện gợi ý) nhờ `MutationObserver`.

## Xem nhanh dẫn chiếu (M2 nhóm 3)

Nội dung đích **không nằm trong JSON của bài đang đọc**, vì nó có thể thuộc bài người đọc chưa mua. Web làm hai phần.

**Ở máy chủ:** một đường trả nội dung. **Kiểm quyền trước, rồi mới đọc bài và gọi `findPreview`**; `findPreview` không tự kiểm quyền.

```ts
if (!canRead(user, lessonId)) return Response.json({ status: "locked" });
const content = findPreview(lesson, targetId); // từ mdx-books/core
return content
  ? Response.json({ status: "ok", content })
  : Response.json({ status: "error" }, { status: 404 });
```

`canRead` là hàm của web (phân quyền thật thuộc M3).

**Ở trình duyệt:** một thành phần `"use client"` của web tạo hàm `load(lessonId, targetId)` gọi đường trên, rồi bọc bài trong `<PreviewProvider load={load}>`. Không bọc thì dẫn chiếu là liên kết thường. Hàm `load` ném lỗi thì ô báo chưa tải được.

- Bài tập: `findPreview` bỏ gợi ý, lời giải. Đích nằm trong gợi ý, lời giải thì không trả nội dung.
- Nội dung trong ô được bỏ `id`; mã bên trong hình được đổi tên, để trang không có hai phần tử trùng mã.
- "Đi tới" bấm lại chính dẫn chiếu gốc, nên giữ cách chuyển trang của web (`linkComponent`).
- Bấm ra ngoài thì ô đóng khi cú bấm xong, nên vuốt để cuộn trang trên màn cảm ứng không đóng ô (**chưa thử trên máy cảm ứng thật**). Kéo chọn chữ từ trong ô ra ngoài cũng không đóng.
- Ô nổi dùng `popover` của trình duyệt (theo hiểu biết hiện tại: Chrome, Edge 114; Safari 17; Firefox 125). Trình duyệt cũ hơn **chưa thử**.
- **Việc của web khi khóa bài:** trang của bài khóa cũng không được đọc nội dung bài. `next/link` ở bản build chính thức **tải trước** dữ liệu trang được liên kết tới, nên khóa riêng đường xem nhanh là chưa đủ.
- Đã thử ở dự án thử, gói 0.14.0, khóa giả lập bằng biến môi trường `LOCKED_LESSON`.

## Ảnh và trang sách (M2 nhóm 4)

Ảnh **không nằm trong JSON**. Lệnh build ghi:

```
.mdx-books/<id sách>/assets/<id bài>/<mã>.<đuôi>    ảnh trong bài
.mdx-books/<id sách>/assets/_book/<mã>.<đuôi>       ảnh bìa, công khai
```

Tên file tính từ nội dung ảnh. Dự án gọi thẳng `compileBook` thì tự ghi danh sách `assets` trong kết quả. Web dùng thư viện làm hai việc.

**Đưa địa chỉ ảnh:** hàm `assetUrl({ lessonId, file })`, đưa cho `LessonView`, `BookPage` và `PreviewProvider`. `lessonId` là `null` với ảnh bìa. Không đưa thì chỗ ảnh hiện dòng báo kèm chữ `alt`. Hàm này được dùng cả trong thành phần chạy trên trình duyệt, nên đặt ở file mà hai phía cùng nhập được.

**Làm đường trả ảnh, kiểm quyền trước.** Không chép `assets/` vào thư mục công khai (`public/`): khi đó ai biết địa chỉ cũng tải được. Tên file khó đoán **không phải** lớp bảo vệ.

1. Kiểm `file` bằng `assetContentType` (từ `mdx-books/core`); `null` thì từ chối.
2. Có `lessonId` thì kiểm đó là bài có trong `book.json`, rồi `canRead`.
3. Đọc file ở đường dẫn `assetPath(lessonId, file)`; trả kèm `Content-Type` đó và `X-Content-Type-Options: nosniff`. Ảnh bài trả phí không đưa vào bộ đệm công khai.

Đường dẫn có thời hạn và kho lưu trữ thật thuộc M3. Đã thử ở dự án thử, gói 0.15.0, khóa giả lập. Danh sách file mà Next.js ghi để đóng gói máy chủ (`*.nft.json`) có tên file ảnh; chúng nằm trong `.next/server`, thử mở qua web thì nhận 404. **Chưa thử trên Vercel**: đường trả ảnh đọc file từ `.mdx-books/`, cần kiểm lại khi deploy.

**Trang sách:** web đặt địa chỉ, dùng `<BookPage book={book} lessonHref={...} linkComponent={Link} assetUrl={assetUrl} />`, trong cùng vùng giao diện (`BookTheme` hoặc `ClassicTheme`) và `ProgressProvider` như trang bài. `BookCover` dùng riêng được, ví dụ ở danh sách sách. Liên kết đọc được dựng ở máy chủ; khi mã chưa chạy nút là "Bắt đầu đọc".

## Trang phụ và danh sách định lý (M2 nhóm 5)

Trang phụ và trang danh sách định lý **là bài**: mỗi trang có một file `lessons/<id>.json`, thêm trường `part` (`front` hoặc `back`), `chapterNumber` là 0. `book.json` liệt kê chúng ở `front`, `back`. `LessonView`, mục lục, chuyển bài, trang sách và xem nhanh tự xử lý.

**Web dùng thư viện phải làm** (đã làm ở dự án thử, gói 0.16.0):

- Lấy danh sách trang bằng `readingOrder(book)` từ `mdx-books/core`, không chỉ duyệt `chapters`. Áp cho việc dựng trang, đường xem nhanh và đường trả ảnh; nếu chỉ duyệt chương thì trang phụ báo không tồn tại.
- **Không đặt `<LessonDone>` ở trang có `part`.**
- Kiểm quyền trang phụ theo `id` như một bài. Trang `theorem-list` chỉ có số và tên nên được hiện cả mục của bài khóa; bấm vào thì trang bài vẫn tự kiểm quyền.

## Xem trước

- Web demo đọc thẳng file nguồn và biên dịch mỗi lần tải trang; không cần `book:build`.
- Thư mục sách mặc định là `books/`; đổi bằng biến môi trường `MDX_BOOKS_DIR`.
- Trang đang mở hỏi `/api/version` khoảng mỗi giây. Máy chủ tính dấu vân tay từ tên, thời điểm sửa và dung lượng mọi file trong thư mục sách; khác thì trang tải lại nội dung, giữ nguyên trang. Mỗi lần hỏi quét toàn bộ thư mục, nên khi có rất nhiều file có thể phải đổi cách.
- Bài hiện trong `iframe` để dàn trang theo đúng bề rộng khung. Cửa sổ hẹp hơn khung thì vùng chứa khung cuộn ngang.
- Mỗi cuốn chỉ báo lỗi đầu tiên. Hai cuốn trùng `id` thì cả hai đều không mở được.

## Ổ exFAT và Next.js

**Từ 02/12/2026 dự án nằm ở `C:\Projects\mdx-book` (ổ NTFS).** Ở chỗ mới, `npm ci`, kiểm kiểu, test và build đều đạt **khi vẫn giữ** dòng cấu hình dưới đây; **chưa thử bỏ** nó. Phần còn lại của mục này mô tả sự cố trên ổ exFAT cũ.

Ổ exFAT không tạo được liên kết. Next.js mặc định để một số gói (trong đó có `shiki`) ngoài bản build và tạo liên kết thư mục tới chúng, nên **build báo `failed to create junction point`**. Cách đã dùng: `transpilePackages: ["shiki"]` trong `demo/next.config.ts`.

- Web dùng thư viện **chỉ nhập `mdx-books/reader`** thì không đụng tới `shiki` (đã thử ở dự án thử).
- Web nhập `mdx-books/compiler` trong mã chạy bởi Next.js trên ổ exFAT thì cần dòng cấu hình trên. Trên ổ NTFS hay máy chủ Linux, theo hiểu biết hiện tại không gặp lỗi này, **chưa thử**.
- Thêm gói mới vào compiler có thể gặp lại lỗi tương tự.

## Hình

`Figure` được xử lý lúc build:

1. `run-figure.ts` kiểm `src`, rồi chạy file hình trong một tiến trình Node riêng (tối đa 20 giây). Tiến trình riêng giữ compiler đồng bộ, đọc lại file mới nhất mỗi lần, và chạy được bên trong web xem trước.
2. `check-svg.ts` đọc SVG theo danh sách thẻ, thuộc tính cho phép; thứ ngoài danh sách làm build dừng. Màu đánh dấu được đổi thành `style="...:var(--...)"`.
3. SVG nằm trong JSON của bài, nên được bảo vệ cùng nội dung bài. Trình đọc chèn thẳng SVG này; **JSON phải do compiler của dự án tạo ra.**

Tiến trình riêng **không phải hộp cách ly**: file hình có quyền như mọi chương trình trên máy người soạn.

Web xem trước biên dịch lại mỗi lần tải trang, nên mỗi hình chạy lại một lần; **chưa đo** với sách nhiều hình, và chưa lưu đệm.

## Dữ liệu JSON (phiên bản định dạng 9)

Phiên bản 9 (M2 nhóm 5): bài có thể có `part`; `book.json` thêm `front`, `back`; thêm khối `Reference` và nội dung `statements` của trang danh sách định lý. JSON cũ phải build lại.

Phiên bản 8 (M2 nhóm 4): khối `Figure` dùng ảnh có sẵn có trường `image` (`lessonId`, `file`, `alt`, `width`, `height`) thay cho `figure`; `book.json` thêm `subtitle`, `authors`, `description`, `cover` khi sách có khai. JSON cũ phải build lại.

Phiên bản 7 (xem tổng thể M1) thêm khối `Epigraph` (có thể có `source`) và `Lead`.

Phiên bản 6 (M1 nhóm 6) thêm khối `Figure`, có trường `figure` gồm `svg`, `alt`, `width`; chú thích nằm ở `children`.

Phiên bản 5 (M1 nhóm 5) thêm khối `Hint`; dạng của một nút không đổi.

Phiên bản 4 (M1 nhóm 4) thêm các khối bổ trợ, gồm `Solutions`, `Way`, `Steps`, `Step`. Dạng của một nút không đổi: vẫn là `type: "block"`; mỗi `Way` có `title`.

Phiên bản 3 (M1 nhóm 3) thêm nội dung `table`, `code` và các khối `Example`, `Equation`, `Table`; mã được lưu thành từng mẩu kèm loại, không lưu HTML.

Phiên bản 2 (M1 nhóm 2) thêm `chapterTitle`, `lessonIndex` vào mỗi bài và loại nội dung `note` (chú thích). JSON cũ phải build lại.

```
.mdx-books/<id sách>/
  book.json               tên sách, chương, bài theo thứ tự đọc
  lessons/<id bài>.json   nội dung một bài
```

Dạng chính xác nằm ở `src/core/document.ts`. Một bài gồm danh sách khối: tiêu đề, đoạn văn, danh sách, công thức, hoặc khối nội dung (`type: "block"` với `tag`, `label`, `number`, `id`, `children`). Công thức đã dựng sẵn thành HTML. `Ref` đã được điền chữ. Đổi dạng dữ liệu không tương thích thì tăng `FORMAT_VERSION`.

Công thức hiện được lưu dạng HTML của KaTeX, kèm MathML cho trình đọc màn hình. `reader` chèn trực tiếp chỉ hai thứ do compiler tạo: HTML công thức (KaTeX với `trust: false`) và SVG hình đã kiểm. Nguồn JSON phải là do compiler của dự án tạo ra.

## Thêm một loại khối

1. Khai trong `src/core/blocks.ts` (nhãn, dãy số, thuộc tính, khối con) và bỏ tên khỏi `PLANNED_TAGS`. Dãy số mới thì thêm vào `CounterName` và bộ đếm trong `number-book.ts`.
2. Khối cần xử lý riêng thì bổ sung `parse-lesson.ts`.
3. Khối cần cách vẽ riêng thì bổ sung `block-view.tsx`; kiểu dáng thuộc theme.
4. Thêm ví dụ và test; cập nhật `syntax.md`.

## 3. Chưa xác định

| Phần | Khi nào quyết |
|---|---|
| Cấu trúc mã trong `server/` cho nhóm quyền đọc và tìm kiếm | Khi làm nhóm 4 của M3 và M4 |

## 4. Chưa kiểm chứng

Đã thử ở M0 bước 1 (chủ dự án xác nhận đạt ngày 01/12/2026), với dự án tối giản:

- Next.js 16.4.6 chạy, tự cập nhật và build được trên ổ exFAT.
- `demo/` dùng được mã TypeScript trong `src/`, không cần cấu hình thêm.

Còn chưa kiểm chứng:

- Chạy ổn định trên exFAT khi dự án lớn dần (không còn thuộc dự án này từ khi chuyển sang NTFS; vẫn đúng với máy khác dùng exFAT).
- Cài gói trên máy khác hoặc trên Vercel. Trên cùng máy này, dự án thử đã cài lần đầu (M0 bước 4) và cập nhật lên phiên bản mới nhiều lần, tới gói 0.17.0.
- Soi toàn bộ khai báo kiểu (`skipLibCheck: false`) ở dự án thử báo 7 lỗi, không lỗi nào thuộc `mdx-books` hay mã dự án thử theo phép lọc theo đường dẫn; các lỗi được in ra nằm trong file của Next.js. Dự án thử dùng mặc định `skipLibCheck: true`.
- `npm audit` báo 3 mục mức thấp: `remark-math` kéo theo KaTeX 0.16.47 qua `micromark-extension-math`. Dự án dựng công thức bằng KaTeX 0.19.1; theo hiểu biết hiện tại bản cũ không được gọi để dựng, **chưa kiểm chứng bằng công cụ**. Không dùng `npm audit fix --force` vì sẽ hạ `remark-math` về bản cũ.

Ở M0 bước 2, AI đã thử: mã trong `src/` dùng thư viện ngoài, chạy được qua cả lệnh và web demo.

Thay đổi cấu trúc lớn phải được chủ dự án duyệt.
