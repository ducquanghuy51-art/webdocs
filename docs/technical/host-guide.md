# Hướng dẫn tích hợp mdx-books vào một web

Dành cho người làm một web **bất kỳ** muốn hiển thị sách soạn bằng mdx-books. Ví dụ chạy được nằm ở [`examples/host-next/`](../../examples/host-next/README.md); mọi đoạn mã dưới đây lấy từ đó. Lệnh `npm run test:host` ở gốc dự án mdx-books dựng và dò chính dự án mẫu này bằng gói đã đóng.

**Phạm vi đã thử:** Next.js 16 (App Router), Node `>= 22.18`, React 19, chỉ ESM. Framework khác chưa thử.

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
import { ClassicTheme, READER_PREFERENCES_SCRIPT } from "mdx-books/reader";
import "mdx-books/themes/classic.css";

export default function RootLayout({ children }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: READER_PREFERENCES_SCRIPT }} /></head>
      <body><ClassicTheme theme="paper">{children}</ClassicTheme></body>
    </html>
  );
}
```

- CSS của theme nạp **một lần** ở gốc. Ba chủ đề: `paper`, `sepia`, `night`.
- `READER_PREFERENCES_SCRIPT` đặt cỡ chữ và chủ đề người đọc đã chọn trước khi vẽ trang (tránh chớp).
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