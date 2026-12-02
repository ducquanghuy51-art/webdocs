# Tốc độ tải và đọc bài trên web xem trước

## 1. Đánh giá

### Yêu cầu
Chủ dự án thấy việc xử lý và đọc tài liệu tải chậm, yêu cầu tìm các nguyên nhân chủ yếu. Phạm vi: web xem trước `npm run dev` (thư mục `demo/`) và bộ biên dịch sách (`src/compiler/`). Chỉ đo, chưa sửa gì.

### Kết luận
Chậm vì **web xem trước biên dịch lại cả 5 cuốn sách ở mỗi lần mở một trang**, không nhớ kết quả (F1). Trong đó hai việc tốn nhiều nhất là **bật một tiến trình Node mới cho từng hình và từng mô phỏng** (F2) và **nạp bộ tô màu mã** (F3). Phần phụ: bài dữ liệu to và bị gửi hai lần (F4). Cổng đọc và công thức toán không phải thủ phạm. Việc biên dịch cũng chạy lại ở mỗi lần bấm xem nhanh dẫn chiếu. Chỉ web xem trước chậm theo cách này; sách đã đăng thì đọc file JSON đã dựng sẵn, **chưa đo** (xem "Chưa kiểm").

### Số đo

Máy của chủ dự án, Node 22, dự án ở `D:\Docs Business\Web Docs\mdx-book`, 5 cuốn trong `books/` (81 file, khoảng 340 KB).

| Việc | Thời gian |
|---|---|
| Mở một bài lần đầu sau khi bật `npm run dev` | 13,5 giây (gồm Next.js dựng trang lần đầu) |
| Mở lại **cùng bài** lần 2, lần 3 | 3,9 và 3,4 giây |
| Mở một bài của cuốn nhỏ (`block-samples`) | 3,2 giây |
| Máy chủ tự báo cho trang `/frame/...` | `next.js: 28 ms, application-code: 3,2 s` (phần của dự án là 3,2 giây) |
| Bấm xem nhanh dẫn chiếu (`/api/preview`) | 4,4 giây |
| Hỏi "file có đổi không" (`/api/version`), mỗi giây một lần | 0,03 đến 0,09 giây |
| Biên dịch cả thư viện, lần 1, 2, 3 trong một tiến trình | 8,3 / 3,4 / 2,7 giây |

Biên dịch từng cuốn (lần 1, lần 2): `calculus-models` 3,5 / 1,4 giây; `block-samples` 0,77 / 0,83 giây; `calculus-intro` 0,09 / 0,17 giây; `derivative-showcase` 0,11 / 0,15 giây; `derivative` 0,02 / 0,03 giây.

### Phát hiện và bằng chứng

| Mã | Phát hiện | Bằng chứng | Đã thấy hay nhận định |
|---|---|---|---|
| F1 | **Không có bộ nhớ đệm trong web xem trước.** Trang bài (`demo/app/frame/[book]/[lesson]/page.tsx`) gọi `loadLesson`, rồi `loadLibrary`, rồi `readLibrary`, **biên dịch lại cả 5 cuốn** (kể cả 4 cuốn không liên quan) ở mỗi lần mở trang. Đường `/api/preview` làm y như vậy ở mỗi lần bấm xem nhanh. Chỉ đường trả ảnh (`findAsset`) có nhớ lại, theo `libraryVersion`. Kết quả: mở bài nào cũng chờ 3 đến 4 giây dù sách không đổi | `demo/lib/books.ts` (dòng 17 đến 31); đo: lần 2 và 3 cùng bài vẫn 3,4 đến 3,9 giây; `application-code` chiếm gần hết | Đã thấy |
| F2 | **Mỗi hình `*.fig.ts` và mỗi mô phỏng `*.sim.ts` mở một tiến trình Node riêng** (`spawnSync` trong `run-figure.ts` dòng 62 và `bundle-simulation.ts` dòng 128). Mỗi lần mở một tiến trình Node mới tốn khoảng 0,15 đến 0,3 giây. Cả bộ sách có 7 hình và 6 mô phỏng, nên khoảng 2,2 giây của mỗi lần biên dịch nằm ở việc chờ các tiến trình con. Lý do thiết kế: chạy file của người soạn trong tiến trình cách ly có hạn giờ (đây là chủ ý an toàn, không phải lỗi) | Hồ sơ CPU của lần biên dịch (`--cpu-prof`): 2,16 giây trong `node:internal/child_process` trên tổng 5,3 giây; `grep spawnSync` trong `src/` | Đã thấy |
| F3 | **Bộ tô màu mã (shiki) nạp 12 ngôn ngữ và dịch ngữ pháp sang biểu thức chính quy ở lần dùng đầu**, khoảng 1,7 giây (`oniguruma-to-es` 1,24 giây, `engine-javascript` 0,27 giây, `oniguruma-parser` 0,21 giây). Chỉ trả một lần cho mỗi tiến trình, nên nặng nhất ở lần mở trang đầu sau khi bật máy chủ, và mỗi khi Next.js tải lại mô-đun | Cùng hồ sơ CPU; `highlight-code.ts` dòng 44 đến 52 nạp mọi ngôn ngữ cùng lúc | Đã thấy |
| F4 | **Dữ liệu một bài rất to và đi hai lần.** Bài `limit-idea` trả về 228 KB, trong đó 153 KB là bản dữ liệu nhúng cho các thành phần chạy ở trình duyệt (cùng nội dung đã có dưới dạng HTML), kèm 62 công thức KaTeX đã dựng sẵn thành HTML. Cả cây `book` (mục lục) cũng được gửi kèm. Chưa gây chậm lớn trên máy này, sẽ rõ hơn ở bài dài hoặc mạng chậm | Tải `/frame/calculus-models/limit-idea` rồi đếm; `frame/.../page.tsx` truyền `document` và `bookData` nguyên vẹn | Đã thấy (kích thước); ảnh hưởng thời gian là nhận định |
| F5 | **Dò thay đổi mỗi giây** (`auto-refresh.tsx`): mỗi khung mở gọi `/api/version` mỗi giây, mỗi lần duyệt cả cây `books/` (3 đến 16 ms). Rẻ, nhưng cộng với F1 thì một lần lưu file làm **mọi khung đang mở cùng biên dịch lại cả thư viện cùng lúc** (mỗi khung 3 đến 4 giây, tranh nhau CPU) | `auto-refresh.tsx`; `libraryVersion` đo 3 đến 16 ms | Đã thấy (chi phí dò); hiệu ứng cộng dồn là nhận định |
| F6 | **Chế độ `dev` của Next.js dựng từng trang khi mở lần đầu** (13,5 giây lần đầu so với 3,4 giây các lần sau, chênh khoảng 10 giây). Đây là hành vi bình thường của `npm run dev`, không phải lỗi của dự án; bản `npm run build` rồi `next start` không có chi phí này | Lần 1 so với lần 2 cùng địa chỉ | Đã thấy |

**Không phải thủ phạm (đã đo):** KaTeX 0,23 giây, phân tích MDX (micromark) 0,14 giây, đọc YAML 0,04 giây, kiểm kích thước thư mục `libraryVersion` ≤ 16 ms.

### Đã kiểm bằng cách nào
Đo thời gian `curl` vào máy chủ `next dev` chạy riêng ở cổng 3410 (đã tắt sau khi đo); chạy `readLibrary` và `compileBook` nhiều lần bằng `tsx`; hồ sơ CPU `node --cpu-prof` rồi cộng theo gói; đọc mã `demo/lib/books.ts`, trang `/frame`, `/api/preview`, `read-library.ts`, `run-figure.ts`, `bundle-simulation.ts`, `highlight-code.ts`; đếm kích thước trang.

### Chưa kiểm
- Tốc độ **sách đã đăng** (đường `/published/...` đọc file đã dựng, không biên dịch): chưa đo, nhưng theo mã thì không dính F1 đến F3.
- Tốc độ trên **web thật** có mạng, CDN, Supabase: chưa có để đo.
- Thời gian trong **trình duyệt** (chạy JavaScript, vẽ trang, nạp KaTeX/CSS, khung mô phỏng): chưa đo, chỉ đo phía máy chủ.
- Tải bằng bản `npm run build` (không phải `dev`): chưa đo.
- Chưa thử phương án sửa nào nên con số "sẽ nhanh hơn bao nhiêu" chỉ là ước tính.

### Người đánh giá
Claude (Sonnet 5.5), 02/12/2026, sau commit `0708032`.

## 2. Kế hoạch sửa

Chưa lập. Chỉ viết khi chủ dự án yêu cầu.

## 3. Quyết định của chủ dự án

| Ngày | Quyết định: duyệt mã nào, làm lúc nào |
|---|---|
| | Chưa có |
