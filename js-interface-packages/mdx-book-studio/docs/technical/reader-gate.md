# Cổng đọc: quyền đọc sách đã đăng (M3 nhóm 4)

Tài liệu này là **hợp đồng cho web dùng thư viện** (ví dụ web bán sách). Thư viện **không biết ai đã mua gì**: web quyết định bằng hàm `canRead` của nó; thư viện ép buộc quyết định đó ở mọi lối ra của sách. Mã: `src/server/reader-gate.ts`; thành phần hiển thị: `src/reader/locked-lesson.tsx`. Web xem trước có bản mẫu ở `demo/lib/published.ts` và `demo/app/published/`, `demo/app/api/published-*`.

## 1. Dùng cổng

```ts
import { createReaderGate, openStore } from "mdx-books/server";

const gate = createReaderGate<MyUser>({
  store: openStore("supabase://books"),       // hoặc thư mục máy
  canRead: async ({ user, bookId, lessonId, title }) => await userOwnsBook(user, bookId),
  onError: (error) => logger.error(error),    // chi tiết lỗi chỉ đến đây, không đến người đọc
});
```

Cổng có **bảy việc**. Mỗi việc nhận "người đọc" (kiểu tùy web, thư viện không đọc nó) và **tự kiểm quyền**:

| Việc | Trả về |
|---|---|
| `catalog(sách, người)` | `ok`: `book` (tên sách, chương, **tên** từng bài: thông tin công khai), `access` (`free` hoặc `paid` của từng trang), `locked` (id các trang người này **không** đọc được), `revision`; hoặc `notfound`, `error` |
| `lesson(sách, bài, người)` | `ok` (nội dung bài, `cache`); `locked` (chỉ id, tên bài, tên chương, `access`: **không có nội dung**); `notfound`; `error` |
| `asset(sách, bài hoặc null, file, người)` | `ok` (byte, kiểu nội dung, `cache`); `locked`; `notfound`; `error`. `null` là ảnh bìa, luôn công khai |
| `preview(sách, bài, id đích, người)` | Câu trả lời cho ô xem nhanh: `ok` (phần đích), `locked`, `error`, hoặc `notfound` |
| `media(sách, bài, file, người)` | File âm thanh: `ok` (byte, `contentType`, **`headers`**, `cache`), `locked`, `notfound`, `error`. Quyền theo **bài chứa âm thanh** (như ảnh). Web trả từng đoạn bằng `serveRange`. Chi tiết ở mục "Âm thanh và video" bên dưới |
| `simulation(sách, bài, file, người)` | File HTML của một mô phỏng: `ok` (byte, **`headers` bắt buộc**, `cache`), `locked`, `notfound`, `error`. Quyền đi theo **bài chứa mô phỏng** (như ảnh). Chi tiết ở mục "Mô phỏng" bên dưới |
| `search(sách, truy vấn, người, {limit?})` | Kết quả tìm kiếm đã lọc theo quyền: `ok` (danh sách), `invalid`, `noindex`, `notfound`, `error`. Người chưa có quyền chỉ khớp được tên bài và tên chương của bài khóa. Chi tiết: [search.md](search.md) |

## 2. Quy tắc quyền

1. Bài `free` (do `preview` trong `book.yaml`): **ai cũng đọc được**, kể cả chưa đăng nhập.
2. Bài `paid`: cổng hỏi `canRead`. `true` mở; `false` khóa.
3. **Không đưa `canRead`** thì mọi bài `paid` đều khóa.
4. `canRead` **ném lỗi** hoặc trả giá trị khác `true`/`false` thì cổng trả `error`, **không bao giờ trả nội dung** (từ chối khi nghi ngờ). Web nên hiện "không kiểm tra được quyền, thử lại" cho `error`, không hiện màn hình khóa.
5. Quyền được kiểm **mỗi lần gọi**. Cổng không nhớ kết quả giữa các lần; web đừng bọc cổng bằng một lớp nhớ theo bài.
6. Ảnh trong bài đi theo quyền của **bài chứa ảnh**. Ô xem nhanh đi theo quyền của **bài chứa đích**. Ảnh bìa chỉ là đúng ảnh bìa khai trong danh mục.
7. Cổng chỉ đọc `current.json`, `manifest.json` và file **có trong** manifest của bản hiện hành; mọi id, tên file từ người dùng đều được kiểm dạng trước khi dùng.

## 2b. Mô phỏng (M5 nhóm 1)

Mô phỏng là mã do tác giả sách viết, chạy trên máy người đọc, nên được giữ trong **khung cách ly**. Ba lớp, **web phải làm đủ cả ba**:

1. **Thuộc tính khung:** `LessonView` vẽ `<iframe sandbox="allow-scripts">`, **không bao giờ** thêm `allow-same-origin` (có test). Web chỉ cần đưa `simulationUrl`.
2. **Tiêu đề khi trả file:** đường trả mô phỏng của web gọi `gate.simulation`, rồi đặt **nguyên văn** `result.headers` (gồm `Content-Security-Policy: sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Content-Type`, `Cache-Control`). Chỉ thị `sandbox` giữ cách ly **kể cả khi ai đó mở thẳng địa chỉ mô phỏng** (nếu thiếu, mã mô phỏng chạy cùng nguồn gốc với web: nguy hiểm). Hằng số: `SIMULATION_HEADERS`, `SIMULATION_CSP` (`mdx-books/core`).
3. **Quyền:** `gate.simulation` kiểm quyền bài chứa mô phỏng; bài khóa: khách nhận `locked` (trả 403, không có nội dung).

Mô phỏng nên là **một file tự đủ** (không tải gì ngoài file). Lý do kỹ thuật: khung cách ly có nguồn gốc "rỗng", nên các yêu cầu **do mô phỏng phát ra** không mang cookie đăng nhập của web; chỉ yêu cầu mở khung (do trang cha phát ra) mang cookie.

## 2c. Âm thanh và video (M5 nhóm 2)

**Âm thanh** đi qua cổng như ảnh, **web làm đủ ba việc**:
1. Đường trả âm thanh gọi `gate.media`; bài khóa: khách nhận `locked` (trả 403).
2. Đặt nguyên văn `result.headers` (`Content-Type`, `Accept-Ranges: bytes`, `X-Content-Type-Options: nosniff`, `Cache-Control` có `no-transform`).
3. **Trả từng đoạn (Range)** bằng `serveRange(cỡ, tiêu đề Range, result.headers)` (`mdx-books/core`): kết quả có `status` (200, 206, 416), `headers` (kèm `Content-Range`, `Content-Length`) và `range` (đoạn byte cần cắt). Không có Range thì trình duyệt khó tua. **`no-transform` quan trọng**: máy chủ như Next.js tự nén gzip phản hồi, mà nén một đoạn 206 làm sai `Content-Range` (đã gặp khi thử).

**Video** chỉ là một khung nhúng từ YouTube hoặc Vimeo, **không đi qua cổng đọc và không được cổng bảo vệ**: mã video nằm trong bài (khách không thấy vì cổng chặn cả bài), nhưng ai biết mã đều xem được ở nhà cung cấp; tác giả nên dùng chế độ không công khai hoặc giới hạn tên miền. Nếu web có Content-Security-Policy riêng, cần cho phép `frame-src https://www.youtube-nocookie.com https://player.vimeo.com` và `media-src 'self'`. Mở trang **không** gửi yêu cầu nào tới nhà cung cấp: khung chỉ được dựng khi người đọc bấm "Xem video".

## 3. Bộ nhớ đệm

- Nội dung một bản `rN` là bất biến, nên cổng nhớ nó theo `(sách, rN)`. Còn `current.json` được đọc **mỗi lần**, nên người đọc thấy bản mới ở lần mở bài kế tiếp và `rollback` có hiệu lực ngay.
- Kết quả mang `cache: "public"` (bài `free`, ảnh bìa) hoặc `"private"` (bài `paid`). Web **không** đặt bài `paid` vào trang tĩnh, CDN hay cache công khai; đặt `Cache-Control: private, no-store` cho các phản hồi `private`.

## 4. Điều web PHẢI làm

- Dùng cổng cho **mọi** đường ra: trang bài, trang sách, đường trả ảnh, đường xem nhanh. Không đường nào đọc thẳng file hay bucket.
- Không đặt ảnh bài khóa vào thư mục công khai; không dựng trang tĩnh của bài khóa.
- Cho `error` của cổng thành một trang lỗi chung, không hiện nội dung.
- Khóa Supabase chỉ ở máy chủ (xem [publish-format.md](publish-format.md) mục 7).
- Chèn nút mua và giá vào `LockedLesson` (thành phần con `children`); thư viện không biết giá.

## 5. Thành phần hiển thị (`mdx-books/reader`)

- `LockedLesson`: nhận `page` (từ kết quả `locked` của cổng), `variant` (`card`: thẻ giữa trang, tạm dùng; `blurred`: khung mờ), `bookHref`, và `children` là nút mua. Không có chữ nào của nội dung bài.
- `SearchForm`, `SearchResults`, `searchResultHref`: giao diện tìm kiếm cho `gate.search`, xem [search.md](search.md) mục 7.
- `BookToc`, `BookPage`: nhận thêm `locked` (tập id các trang bị khóa, lấy từ `catalog`); các trang đó có nhãn "Khóa". Không đưa `locked` thì không đổi gì.

## 6. Phần chưa có

- Đường dẫn ký có thời hạn của Supabase cho ảnh: hiện ảnh đi qua máy chủ web (kiểm quyền rồi trả byte). Để sau, khi đo thấy cần.
- Giao diện tìm kiếm: nhóm 2 của M4 (hàm `search` đã có, xem [search.md](search.md)).
- Mô phỏng tương tác, iframe: M5.