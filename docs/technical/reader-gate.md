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

Cổng có **năm việc**. Mỗi việc nhận "người đọc" (kiểu tùy web, thư viện không đọc nó) và **tự kiểm quyền**:

| Việc | Trả về |
|---|---|
| `catalog(sách, người)` | `ok`: `book` (tên sách, chương, **tên** từng bài: thông tin công khai), `access` (`free` hoặc `paid` của từng trang), `locked` (id các trang người này **không** đọc được), `revision`; hoặc `notfound`, `error` |
| `lesson(sách, bài, người)` | `ok` (nội dung bài, `cache`); `locked` (chỉ id, tên bài, tên chương, `access`: **không có nội dung**); `notfound`; `error` |
| `asset(sách, bài hoặc null, file, người)` | `ok` (byte, kiểu nội dung, `cache`); `locked`; `notfound`; `error`. `null` là ảnh bìa, luôn công khai |
| `preview(sách, bài, id đích, người)` | Câu trả lời cho ô xem nhanh: `ok` (phần đích), `locked`, `error`, hoặc `notfound` |
| `search(sách, truy vấn, người, {limit?})` | Kết quả tìm kiếm đã lọc theo quyền: `ok` (danh sách), `invalid`, `noindex`, `notfound`, `error`. Người chưa có quyền chỉ khớp được tên bài và tên chương của bài khóa. Chi tiết: [search.md](search.md) |

## 2. Quy tắc quyền

1. Bài `free` (do `preview` trong `book.yaml`): **ai cũng đọc được**, kể cả chưa đăng nhập.
2. Bài `paid`: cổng hỏi `canRead`. `true` mở; `false` khóa.
3. **Không đưa `canRead`** thì mọi bài `paid` đều khóa.
4. `canRead` **ném lỗi** hoặc trả giá trị khác `true`/`false` thì cổng trả `error`, **không bao giờ trả nội dung** (từ chối khi nghi ngờ). Web nên hiện "không kiểm tra được quyền, thử lại" cho `error`, không hiện màn hình khóa.
5. Quyền được kiểm **mỗi lần gọi**. Cổng không nhớ kết quả giữa các lần; web đừng bọc cổng bằng một lớp nhớ theo bài.
6. Ảnh trong bài đi theo quyền của **bài chứa ảnh**. Ô xem nhanh đi theo quyền của **bài chứa đích**. Ảnh bìa chỉ là đúng ảnh bìa khai trong danh mục.
7. Cổng chỉ đọc `current.json`, `manifest.json` và file **có trong** manifest của bản hiện hành; mọi id, tên file từ người dùng đều được kiểm dạng trước khi dùng.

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