# Hướng dẫn tích hợp mdx-books vào một web

Dành cho người làm một web **bất kỳ** muốn hiển thị sách soạn bằng mdx-books. Ví dụ chạy được nằm ở [`examples/host-next/`](../../examples/host-next/README.md); mọi đoạn mã dưới đây lấy từ đó. Lệnh `npm run test:host` ở gốc dự án mdx-books dựng và dò chính dự án mẫu này bằng gói đã đóng.

**Phạm vi đã thử:** Next.js 16 (App Router), Node `>= 22.18`, React 19, chỉ ESM. Framework khác chưa thử.

## 0. Cơ chế: thư mục sách đã đăng và cách web biết hiển thị

Thư viện làm hai nửa **ghép lại qua một hợp đồng**: định dạng thư mục sách đã đăng ([publish-format.md](publish-format.md)).

```
 NỬA GHI (máy soạn, lệnh publish)             HỢP ĐỒNG                 NỬA ĐỌC (web, trong gói mdx-books)
 mdx, ảnh, *.fig.ts, *.sim.ts  ─►  thư mục versions/rN/ + current.json  ─►  store ─► gate ─► thành phần React ─► HTML
```

**Thư mục chứa dữ liệu, không chứa chương trình hiển thị.** Web không đọc mdx, không chạy `*.ts` của sách, không cần `esbuild`. Việc "hiểu mdx" đã xong ở máy soạn; web chỉ nhận kết quả.

### Ba tầng ở nửa đọc

| Tầng | Là gì | Làm gì | Thuộc về |
|---|---|---|---|
| 1. `store` (`openStore`) | Đọc file từ thư mục máy hoặc Supabase Storage | Đọc `current.json`, rồi file trong `versions/rN/` (chỉ file có trong `manifest.json`) | Thư viện |
| 2. `gate` (`createReaderGate`) | Cổng đọc | Hỏi `canRead` (do **web** viết) rồi trả **dữ liệu thô** (JSON bài, byte ảnh, HTML mô phỏng...) hoặc `locked`; không bao giờ trả nội dung khi chưa được phép | Thư viện ép buộc, web quyết quyền |
| 3. Thành phần `mdx-books/reader` | `LessonView`, `BookToc`, `BookPage`, `LockedLesson`, `SearchResults`... | Biến JSON thành HTML có sẵn `data-block`, `data-part`; theme của cuốn (CSS: `editorial`, `modern`, `blueprint` hoặc `chalkboard`) tô giao diện | Thư viện |

### Web biết hiển thị thế nào

Bài đã đăng là một **cây khối** có kiểu rõ ràng, ví dụ (rút từ `calculus-models`):

```json
{ "type": "block", "tag": "Definition", "label": "Định nghĩa",
  "children": [ { "type": "paragraph", "children": [
    { "type": "text", "value": "Ta nói hàm " },
    { "type": "inlineMath", "tex": "f", "html": "<span class=\"katex\">...</span>" } ] } ] }
```

`LessonView` duyệt cây này: mỗi `tag` (33 loại khối) có một thành phần React vẽ nó; chữ, bảng, mã, hình SVG và cả công thức (đã dựng sẵn thành HTML KaTeX trong trường `html`, nên web không chạy KaTeX) đều có sẵn trong cây. Web **không phải** biết "Định lý" trông thế nào: dùng `<LessonView lesson={...} />` là đủ. Giao diện chỉnh bằng CSS theme (`mdx-books/themes/editorial.css`, `mdx-books/themes/modern.css`, `mdx-books/themes/blueprint.css`, `mdx-books/themes/chalkboard.css`), nên đổi kiểu dáng không đụng nội dung sách.

Với thứ không nằm trong JSON (ảnh, mô phỏng, âm thanh), bài chỉ ghi **tên file**; web cho `LessonView` biết địa chỉ nó nên gọi (`assetUrl`, `simulationUrl`, `mediaUrl`), và tự dựng các đường tương ứng, mỗi đường gọi `gate.asset`, `gate.simulation`, `gate.media`. Nhờ vậy ảnh, mô phỏng, âm thanh của bài khóa cũng bị cổng chặn như chữ.

### Một yêu cầu trang bài, từng bước

1. Trình duyệt xin `/<sách>/<bài>`.
2. Web biết người dùng là ai (đăng nhập của **web**), gọi `gate.catalog` và `gate.lesson(sách, bài, người)`.
3. Cổng đọc `current.json` ➜ `versions/rN/manifest.json` ➜ hỏi `canRead` ➜ đọc `lessons/<bài>.json`.
4. Có quyền: trả `ok` + bài; web vẽ bằng `LessonView`. Chưa có quyền: trả `locked` + thông tin công khai (tên bài, chương); web vẽ `LockedLesson` kèm nút mua của nó. Lỗi: trả `error`, web báo lỗi chung.
5. Trình duyệt thấy `<img>`, `<iframe>`, `<audio>` ➜ xin `/api/asset`, `/api/simulation`, `/api/media` ➜ web gọi cổng ➜ trả byte kèm tiêu đề bảo mật.
6. Đăng bản mới ở máy soạn ➜ `current.json` đổi ➜ yêu cầu sau của web tự thấy bản mới, **không build hay triển khai lại web**.

### Ranh giới trách nhiệm

| Thư viện lo | Web lo |
|---|---|
| Định dạng thư mục, đọc store, ép quyền ở mọi lối ra | Đăng nhập, tài khoản, ai mua gì (`canRead`), nút mua |
| Vẽ bài, mục lục, tìm kiếm, màn hình khóa; theme và chủ đề màu | Bố cục trang quanh bài, tên miền, đường dẫn URL |
| Tiêu đề bảo mật cho mô phỏng (web phải **đặt nguyên văn**) | Các đường `/api/...` (mỗi đường vài dòng gọi cổng) |

**Hệ quả của hợp đồng:** web và thư viện có thể đổi độc lập miễn `formatVersion` tương thích (mục 5). Mọi ngôn ngữ hay framework đọc được JSON cũng có thể tự vẽ bài, nhưng khi đó phải tự làm lại phần hiển thị; hiện chỉ Next.js 16 và React 19 đã được thử.

## 1. Hai việc tách biệt

| | Nội dung sách (bài, ảnh) | Thư viện mdx-books (mã) |
|---|---|---|
| Là gì | Dữ liệu do người soạn **đăng** lên một nơi lưu (thư mục hoặc Supabase Storage) | Gói npm cài vào web của bạn |
| Đổi khi nào | Thường xuyên; **không cần build hay deploy lại web** | Hiếm, theo [quy ước phiên bản](versioning.md) |
| Web làm gì | **Đọc** qua cổng đọc | Cài, nạp CSS, dùng thành phần và cổng |

## 2. Cài gói

Chép file `mdx-books-<phiên bản>.tgz` (người phát triển thư viện đưa; tạo bằng `npm run pack:lib`) cạnh `package.json` của web, rồi khai:

```json
{
  "dependencies": {
    "mdx-books": "file:./mdx-books.tgz",
    "next": "16.4.6",
    "react": "19.3.1",
    "react-dom": "19.3.1"
  }
}
```

Cài **đúng một phiên bản**, nâng khi đã đọc [changelog.md](changelog.md). `react` do web tự có (thư viện chỉ khai là phụ thuộc "ngang hàng"). `esbuild` cũng được khai "ngang hàng" nhưng **tùy chọn**: chỉ máy **biên dịch** sách có mô phỏng `*.sim.ts` cần `npm install esbuild`; web chỉ **đọc** sách đã đăng thì **không cần**.

## 3. Nạp giao diện

```jsx
// app/layout.jsx
import { READER_PREFERENCES_SCRIPT } from "mdx-books/reader";
import "mdx-books/themes/editorial.css";
import "mdx-books/themes/modern.css"; // chỉ cần nếu có sách khai `theme: modern`
import "mdx-books/themes/blueprint.css"; // chỉ cần nếu có sách khai `theme: blueprint`
import "mdx-books/themes/chalkboard.css"; // chỉ cần nếu có sách khai `theme: chalkboard`

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: READER_PREFERENCES_SCRIPT }} /></head>
      <body>{children}</body>
    </html>
  );
}
```

```jsx
// trang sách, trang bài, trang tìm kiếm: bọc bằng vùng giao diện của cuốn đó
import { BookTheme } from "mdx-books/reader";

<BookTheme book={catalog.book}>{/* LessonView, BookPage... */}</BookTheme>
```

- CSS của theme nạp **một lần** ở gốc. Bốn giao diện `editorial`, `modern`, `blueprint`, `chalkboard`, cùng bốn kiểu đọc `screen` (mặc định), `paper`, `sepia`, `night`. Ở `screen`, ba giao diện sau có nền tối. Bản in luôn là `paper`.
- Sách chọn giao diện bằng `theme` trong `book.yaml`; `book.json` và `manifest.json` chỉ ghi trường `theme` khi khác `editorial`. `BookTheme` đọc trường đó. **Không lồng** vùng giao diện này vào vùng kia (đừng để `ClassicTheme` ở gốc bọc cả sách `modern`).
- Từ gói 0.31.3, `modern` có kiểu cho mọi phần trình đọc vẽ ra. Còn hai điều: bên trong mô phỏng không đổi theo chế độ màu; nút web chèn vào màn hình khóa do web tự tạo kiểu. Gói cũ hơn: trước 0.31.1 hiện sách `modern` bằng `classic` mà không báo; 0.31.1 và 0.31.2 mới có kiểu một phần.
- Từ gói 0.32.2, `blueprint` (tên cũ `notebook`) có kiểu cho mọi phần trình đọc vẽ ra. Bên trong mô phỏng không đổi theo chế độ màu; nút web chèn vào màn hình khóa do web tự tạo kiểu. Gói trước 0.32.0 hiện sách `notebook` bằng `classic` mà không báo; gói 0.32.0 và 0.32.1 mới có kiểu một phần.
- `READER_PREFERENCES_SCRIPT` đặt cỡ chữ, chủ đề và cách đọc (cuộn hay lật trang) người đọc đã chọn trước khi vẽ trang (tránh chớp). Từ 0.34.0, chế độ lật trang chạy khi bài và `LessonNav` nằm cùng trang; web không phải cấu hình thêm.
- Các thành phần cần chạy trên trình duyệt (`ReaderOptions`, `LessonDone`, `PreviewProvider`...) đã có sẵn `"use client"` trong gói; web không cấu hình thêm. Thành phần còn lại (`LessonView`, `BookPage`, `BookToc`, `LockedLesson`...) dùng được trong Server Component.

## 4. Cổng đọc: nơi duy nhất web lấy sách ra

```js
// lib/host.js
import { createReaderGate, openStore } from "mdx-books/server";

const store = openStore(process.env.MDX_PUBLISHED_DIR ?? "published"); // thư mục máy hoặc supabase://<bucket>
export const gate = createReaderGate({
  store,
  canRead: async ({ user, bookId, lessonId }) => await userOwns(user, bookId), // quyền do WEB quyết
});
```

Web quyết **ai đọc được bài nào** bằng `canRead`; thư viện ép buộc quyết định đó ở mọi lối ra. Quy tắc đầy đủ (bài `free` ai cũng đọc, không có `canRead` thì khóa hết, lỗi thì từ chối, quyền kiểm mỗi lần gọi...): [reader-gate.md](reader-gate.md).

**Mọi đường ra đều qua cổng**, không đường nào đọc thẳng file hay bucket:

| Việc | Gọi | Dùng ở |
|---|---|---|
| Mục lục, tên bài, dấu khóa | `gate.catalog(sách, người)` | Trang sách, mục lục |
| Nội dung một bài | `gate.lesson(sách, bài, người)` | Trang bài: `ok` thì vẽ bằng `LessonView`, `locked` thì `LockedLesson` |
| Ảnh | `gate.asset(sách, bài hoặc null, file, người)` | Đường trả ảnh (`/api/asset` trong ví dụ) |
| Ô xem nhanh khi bấm dẫn chiếu | `gate.preview(sách, bài, id đích, người)` | Đường `/api/preview` (ví dụ chưa có; xem `demo/app/api/published-preview` của dự án thư viện) |

Trang bài tối thiểu (rút từ ví dụ):

```jsx
const [catalog, result] = await Promise.all([gate.catalog(book, user), gate.lesson(book, lesson, user)]);
if (result.status === "locked") {
  return <LockedLesson page={result.page} bookHref={`/${book}`}><nút mua của bạn /></LockedLesson>;
}
if (result.status === "ok") {
  return <LessonView lesson={result.lesson} lessonHref={(id) => `/${book}/${id}`} assetUrl={assetUrl(book)} />;
}
```

`error` thì hiện trang lỗi chung, **không** hiện nội dung. Bài `paid` không được đặt vào trang tĩnh hay cache công khai.

### Trang tìm kiếm

```jsx
// app/[book]/search/page.jsx (máy chủ)
import { SearchForm, SearchResults, searchResultHref } from "mdx-books/reader";

const outcome = q ? await gate.search(book, q, user) : undefined;
return (
  <>
    <SearchForm action={`/${book}/search`} query={q} />
    {outcome && <SearchResults outcome={outcome} query={q} resultHref={(row) => searchResultHref(row, (id) => `/${book}/${id}`)} />}
  </>
);
```

Ô tìm kiếm là biểu mẫu `GET` nên **chạy cả khi tắt JavaScript**; kết quả đã lọc theo quyền ở `gate.search` (người chưa mua chỉ khớp được tên bài, tên chương của bài khóa). Chi tiết và lý do: [search.md](search.md).

### Mô phỏng

Thêm đường trả mô phỏng (`examples/host-next/app/api/simulation/route.js`): gọi `gate.simulation`, **đặt nguyên văn `result.headers`**, rồi đưa `simulationUrl` vào `LessonView`. Chi tiết và lý do: [reader-gate.md](reader-gate.md) mục "Mô phỏng".

### Âm thanh và video

Thêm đường trả âm thanh (`examples/host-next/app/api/media/route.js`): gọi `gate.media`, đặt `result.headers`, trả từng đoạn bằng `serveRange` (206/416); đưa `mediaUrl` vào `LessonView`. Video không cần đường riêng (khung nhúng từ nhà cung cấp); nếu có Content-Security-Policy, cho phép `frame-src` tới YouTube và Vimeo. Chi tiết: [reader-gate.md](reader-gate.md) mục "Âm thanh và video".

## 5. Kiểm phiên bản dữ liệu

Thư viện chưa tự kiểm `formatVersion` của bài khi đọc. Web nên so với `FORMAT_VERSION` của gói đã cài (xem [versioning.md](versioning.md)). **Từ 0.27.0 (`FORMAT_VERSION` 10) nên từ chối khi `formatVersion` LỚN HƠN số của gói** (sách dựng bằng thư viện mới hơn); số nhỏ hơn vẫn đọc được:

```js
import { FORMAT_VERSION } from "mdx-books/core";
if (result.status === "ok" && result.lesson.formatVersion > FORMAT_VERSION) { /* báo lỗi, cần đăng lại sách */ }
```

## 6. Đưa sách vào nơi lưu

Việc của người soạn, không phải của web: `mdx-books publish <thư mục sách> <nơi lưu>` (thư mục máy hoặc `supabase://<bucket>`). Sổ tay đầy đủ: [operations.md](operations.md); định dạng thư mục đã đăng: [publish-format.md](publish-format.md). Web chỉ cần quyền **đọc** nơi lưu; **khóa quản trị dùng để đăng không đặt trên web**.

## 7. Thử nhanh một dự án tách biệt

Ở gốc dự án mdx-books: `npm run test:host`. Lệnh đóng gói thư viện, chép `examples/host-next` ra thư mục tạm, cài gói, đăng sách mẫu, `next build`, chạy, rồi dò: khách không lấy được nội dung bài khóa (trang và dữ liệu trang), người đã mua đọc đủ, ảnh bìa xem được. Không ghi gì ngoài thư mục tạm.
## 8. Tốc độ

Số đo ngày 02/12/2026 trên máy của chủ dự án, sách `calculus-models` (20 bài), bản `next build` chạy `next start`; chi tiết ở [bản đánh giá tốc độ](../reviews/2026-12-02-reading-speed.md). Phần lớn thời gian người đọc thấy nằm ở web, không ở thư viện: các điều dưới đây là việc của web.

| Việc | Vì sao | Cách làm |
|---|---|---|
| **Bật nén gzip hoặc brotli** cho trang bài và mọi phản hồi dữ liệu | Một trang bài 219 đến 302 KB chưa nén; nén gzip còn khoảng 23 KB (nhỏ đi hơn 10 lần) vì dữ liệu bài lặp lại nhiều | Next.js tự nén khi dùng `next start`; nền tảng đứng trước (CDN, proxy, serverless) phải **không tắt** nén. Kiểm: `curl -H "Accept-Encoding: gzip" -I <địa chỉ trang bài>` có `content-encoding: gzip` (hoặc `br`) |
| **`canRead` phải chạy được song song** | `gate.catalog` hỏi `canRead` cho các bài khóa của một cuốn **tối đa 8 yêu cầu cùng lúc** (từ 0.30.0; trước đó nối tiếp từng bài). Truy vấn cơ sở dữ liệu thông thường đều an toàn | Không dùng biến chung mà các cuộc gọi cùng lúc có thể ghi đè nhau |
| **Hạn chế số lần hỏi cơ sở dữ liệu cho mỗi lần mở trang** | Mỗi lần mở một bài, `catalog` (cho mục lục và dấu khóa) hỏi `canRead` cho **mọi bài không miễn phí**, và `lesson` hỏi thêm một lần: sách 20 bài là khoảng 15 truy vấn mỗi lần mở trang, dù chạy song song | Cho `canRead` đọc quyền của người đó **một lần mỗi yêu cầu** (ví dụ `AsyncLocalStorage` hoặc bộ nhớ theo yêu cầu) rồi trả lời cho cả cuốn từ kết quả đó; nếu cách này chưa đủ, nêu với chủ dự án để bàn tùy chọn `canReadMany` (hỏi một lần cho cả sách) |
| **Lưu đệm bài miễn phí** | Phản hồi của bài `free` mang gợi ý `cache: "public"`; bài khóa là `private` | Đặt `Cache-Control` theo gợi ý đó; không bao giờ lưu đệm công khai bài khóa |
| **Nơi lưu ở xa (Supabase)** | Mỗi lần mở bài cổng đọc đọc `current.json` (để người đọc thấy bản mới ngay lần mở sau); nội dung bài `rN` bất biến được nhớ trong bộ nhớ của tiến trình | Chạy web ở **vùng gần** bucket; chưa đo với Supabase thật, xem câu hỏi Q1 của bản đánh giá |

Web xem trước (`npm run dev`) **không** phản ánh tốc độ này: nó biên dịch sách nguồn mỗi lần soạn; đo tốc độ đọc thật dùng `npm run build` rồi chạy bản build, đọc sách đã đăng (đường `/published/...`).

## 9. Web có sẵn tiêu đề bảo mật chung (bài học từ một web bán sách đã gắn thử, 02/12/2026)

Đã gắn thử vào một web bán sách có sẵn (Next.js **15.5**, React 19, thư mục `.published`): cài gói, `createReaderGate`, các đường `/api/.../asset|simulation|media`, `LessonView` trong khung đọc của web đều chạy được; **Next 15 dùng được**, không chỉ Next 16.

**Cạm bẫy phải tránh:** nếu web đặt tiêu đề bảo mật cho **mọi** đường (ví dụ `headers()` trong `next.config` với `source: "/:path*"` và `Content-Security-Policy` riêng), tiêu đề đó **ghi đè** bộ tiêu đề của mô phỏng (mất chỉ thị `sandbox`, `default-src 'none'`...). Cách xử lý: loại đường trả mô phỏng khỏi quy tắc chung (`source: "/((?!api/mdx/simulation).*)"`), để đường đó chỉ mang `result.headers` nguyên văn (được thêm `X-Frame-Options: SAMEORIGIN`). Kiểm: lấy địa chỉ mô phỏng, xem tiêu đề `content-security-policy` phải bắt đầu bằng `sandbox allow-scripts`.

Cách chia vai ở web thử đó: một `Viewer` (người dùng và thiết bị) có hàm `decide(mã sách)` nhớ kết quả trong một yêu cầu; `canRead` gọi `viewer.decide`, nên mở một trang chỉ hỏi dữ liệu quyền **một lần** dù `catalog` hỏi cho nhiều bài khóa.

