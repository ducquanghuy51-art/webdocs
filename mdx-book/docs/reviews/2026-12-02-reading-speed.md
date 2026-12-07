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

Lập ngày 02/12/2026 theo yêu cầu của chủ dự án: làm trình đọc nhanh tối ưu **cho mọi cuốn sách, không riêng `calculus-models`**. Đề xuất, **chờ chủ dự án duyệt và bảo bắt đầu**. Phần 1 ở trên giữ nguyên; các số đo bổ sung (mã G1 đến G5) ghi ngay dưới đây vì chúng chỉ phục vụ kế hoạch.

### 2.1. Đo bổ sung trước khi lập kế hoạch (bản `build`, sách đã đăng)

Đăng `calculus-models` vào `.published/`, dựng `npm run build`, chạy `next start` ở cổng 3411 (đã tắt sau khi đo), đọc với tư cách "người đã mua".

| Mã | Phát hiện | Số đo | Đã thấy hay nhận định |
|---|---|---|---|
| G1 | **Đường đọc sách đã đăng phía máy chủ đã nhanh.** Cổng đọc nhớ sẵn nội dung các bản `rN` bất biến | Mở bài: 16 đến 70 ms (lần đầu 71 ms); trang sách: 10 ms. Cùng bài đi qua đường nguồn soạn (`/frame`) trên bản `build`: 1,7 giây (lần 2), 4,1 giây (lần 1): vẫn dính F1 và F2 | Đã thấy |
| G2 | **Trang HTML to nếu máy chủ không nén.** Một bài 219 đến 302 KB; bản nén gzip chỉ 23 KB (nhỏ đi 13 lần). Mức nén do **web bán sách** quyết định, thư viện không kiểm soát | `curl` có và không có `Accept-Encoding: gzip` | Đã thấy (số đo); web thật nén hay không là nhận định |
| G3 | **Mã chạy ở trình duyệt khoảng 600 KB chưa nén** (10 file, gồm phần chạy chung của React và Next.js khoảng 230 KB), **CSS 81 KB** (`katex.min.css` nằm trong đó). Chưa đo bản nén, thời gian chạy và vẽ trong trình duyệt | Cộng kích thước file `static/chunks` mà trang bài nạp | Đã thấy (kích thước); ảnh hưởng thời gian là nhận định |
| G4 | **Cổng đọc hỏi quyền từng bài một, nối tiếp nhau.** Mục lục (`catalog`) gọi `canRead` cho **mọi bài không miễn phí**, lần lượt (`await` trong vòng lặp, `reader-gate.ts` dòng 238 đến 240); mở bài lại gọi thêm một lần. Ở web thật, nếu `canRead` là một truy vấn cơ sở dữ liệu thì một lần mở bài của sách 20 bài có thể là khoảng 15 truy vấn nối tiếp. Trong web xem trước, `canRead` là giả lập nên không thấy | Đọc mã `reader-gate.ts` | Nhận định (chưa có `canRead` thật để đo) |
| G5 | **Đọc con trỏ `current.json` ở mỗi lần mở bài** (có chủ ý: "người đọc thấy bản mới ở lần mở bài kế tiếp"). Với thư mục máy là vài chục micro giây; với Supabase Storage là **một chuyến đi mạng** mỗi lần. Nội dung bài (bất biến) thì đã được nhớ trong bộ nhớ máy chủ, nhưng máy chủ kiểu serverless khởi động nguội sẽ nạp lại | Đọc mã `reader-gate.ts` dòng 156 đến 189 | Nhận định (chưa đo với Supabase thật) |

**Đã nhanh sẵn, không cần sửa:** mô phỏng và video không tải cho tới khi cần (`loading="lazy"` cho khung mô phỏng; video chỉ tải khi bấm); ảnh `loading="lazy"`; công thức KaTeX dựng sẵn lúc biên dịch nên người đọc không phải chạy KaTeX.

### 2.2. Ngân sách tốc độ (tiêu chí nghiệm thu đề xuất)

Đo trên **cả 5 cuốn trong `books/`**, cùng máy đã đo ở phần 1. **Chủ dự án duyệt hoặc đổi các con số này trước khi sửa**; không đổi sau khi làm để cho đạt.

| Việc | Hiện nay | Mục tiêu |
|---|---|---|
| Mở một bài ở web xem trước, sách không đổi (lần 2 trở đi) | 3,4 đến 3,9 giây | **dưới 0,3 giây** |
| Mở bài đầu tiên sau khi bật máy chủ (không tính Next.js dựng trang) | khoảng 8 giây cho cả 5 cuốn | **dưới 3 giây** (chỉ dựng cuốn được mở) |
| Sửa một bài rồi thấy kết quả ở khung xem trước | 3 đến 4 giây mỗi khung đang mở | **dưới 2 giây** (chỉ dựng lại cuốn vừa sửa) |
| Bấm xem nhanh một dẫn chiếu | 4,4 giây | **dưới 0,3 giây** |
| Mở bài của sách đã đăng (phía máy chủ) | 16 đến 70 ms | **không chậm đi** (giữ dưới 100 ms) |
| Kết quả biên dịch (mọi `lesson.json`, `book.json`, hình, mô phỏng) | — | **giống hệt byte-với-byte** trước và sau khi sửa, cả 5 cuốn |

Ghi chú: mục tiêu cuối cùng "trình đọc nhanh" của người đọc thật còn phụ thuộc web bán sách (nén, mạng, truy vấn quyền): nằm ngoài những gì kiểm được ở dự án này; xem G2, G4, G5 và mã Q1 dưới đây.

### 2.3. Từng mã và cách xử lý

| Mã | Xử lý | Làm gì, ở file nào (hoặc lý do) | Chủ dự án tự kiểm: thao tác, phải thấy | Trạng thái |
|---|---|---|---|---|
| S0 | **Sửa (làm trước nhất)** | Viết lệnh đo `npm run perf` (một file kịch bản, không thêm thư viện): in thời gian biên dịch từng cuốn, mở bài ở web xem trước lần 1, 2, sau khi sửa một file, kích thước trang. Dùng làm thước đo chung cho mọi mã dưới đây và để so sánh sau này. Thêm một **test chặn lùi**: biên dịch cả 5 cuốn rồi so với bản ghi mã băm kết quả, để biết mọi bước tối ưu không làm đổi nội dung. Mức "Tự làm" | Chạy `npm run perf`: thấy bảng thời gian ở mục 2.2 cột "Hiện nay"; `npm test` đạt | **Đạt** (chủ dự án xác nhận 02/12/2026) |
| F1 | **Sửa (hiệu quả nhất)** | Nhớ kết quả biên dịch **riêng từng cuốn**, khóa là "dấu vân tay" các file của cuốn đó (`libraryVersion` hiện tính cho cả `books/`, cần tính theo từng cuốn, thêm một hàm vào `read-library.ts`). Mở bài chỉ dựng cuốn được mở và chỉ khi file của cuốn đó đổi; lỗi ở một cuốn vẫn không làm cuốn khác hỏng. Dùng chung bộ nhớ cho trang `/frame`, `/api/preview`, `/api/asset`, bỏ bản nhớ riêng của `findAsset`. **Hậu quả cần biết:** bộ nhớ nằm trong tiến trình `npm run dev` nên bật lại máy chủ thì dựng lại từ đầu; nếu `libraryVersion` bỏ sót một thay đổi (hiếm, nó dựa vào ngày sửa và kích thước file) thì thấy bản cũ cho tới khi sửa thêm. Không đổi cú pháp soạn bài, không thêm thư viện. Mức "Tự làm" | Mở một bài hai lần liên tiếp: lần 2 dưới 0,3 giây (xem dòng `GET /frame/... in` ở cửa sổ lệnh); sửa một chữ trong bài đó, lưu: khung đổi trong dưới 2 giây; sửa cuốn A thì mở bài cuốn B vẫn nhanh | **Đạt** (chủ dự án xác nhận 02/12/2026) |
| F2 | **Sửa, chọn một trong hai** | **A (khuyến nghị):** nhớ kết quả từng hình và mô phỏng trên đĩa trong `.mdx-books/cache/`, khóa là mã băm nội dung file hình, mọi file cùng thư mục bài (hình có thể nhập file anh em), phiên bản các gói `fast*` và `FORMAT_VERSION`. Vẫn chạy mỗi hình trong tiến trình cách ly có hạn giờ như hiện nay; chỉ **không chạy lại khi không có gì đổi**, kể cả sau khi tắt rồi bật máy chủ và khi đăng sách. **B:** gom nhiều hình vào một tiến trình Node (giảm số lần mở tiến trình), nhưng **làm yếu cách ly** (hình này làm hỏng hoặc treo kéo theo hình khác) và vẫn chạy lại khi không đổi: không khuyến nghị. **Hậu quả của A:** thêm một thư mục sinh ra (`.mdx-books/` đã nằm trong `.gitignore`); nếu khóa thiếu một nguồn ảnh hưởng (ví dụ hình nhập file ngoài thư mục bài) thì thấy hình cũ; xử lý bằng `npm run book:build -- --no-cache` hoặc xóa thư mục cache. Mức "Tự làm" (cache là chi tiết bên trong, không đổi cú pháp) | Biên dịch `calculus-models` lần 2 không đổi gì: dưới 0,5 giây (nay 1,4 giây); sửa một file `.fig.ts` thì **chỉ hình đó** dựng lại; test so mã băm kết quả vẫn đạt | **Đạt** (chủ dự án xác nhận 02/12/2026) |
| F3 | **Sửa** | Tô màu mã chỉ nạp **ngôn ngữ cuốn sách đang dùng**, thay vì cả 12 ngôn ngữ ở lần dùng đầu (`highlight-code.ts` dòng 44 đến 52). Kết quả tô màu giữ nguyên từng ký tự (kiểm bằng test mã băm). Dự kiến bớt khoảng 1 đến 1,4 giây ở lần biên dịch đầu mỗi lần bật máy chủ. Mức "Tự làm" | Bật `npm run dev`, mở bài **chưa** có mã Python: không còn trả tiền nạp Python; thời gian "bài đầu tiên" trong `npm run perf` giảm | Thay bằng F3-B, **Đạt** (chủ dự án xác nhận 02/12/2026; xem 2.7): sửa lỗi tô màu mã, không nhanh hơn |
| F4 | **Để sau** | Dữ liệu một bài vừa nằm trong HTML vừa nhúng cho phần chạy ở trình duyệt (153 KB của 228 KB). Giảm thật sự cần **dựng lại phần trình đọc thành thành phần chạy ở máy chủ** (bỏ nhúng): đổi cấu trúc lớn, đụng hợp đồng với web bán sách, **phải hỏi trước** (mức "Duyệt trước"). Sau khi nén gzip dữ liệu này chỉ còn khoảng 23 KB cho cả trang (G2), nên lợi ích chưa rõ so với rủi ro. Xem lại khi đo được trên web thật và thấy trang bài tải chậm trên điện thoại | — | Để sau |
| F5 | **Sửa nhỏ** | Khung xem trước **tạm dừng dò thay đổi khi tab bị ẩn** hoặc cửa sổ không còn được xem, và dò lại ngay khi quay lại (`auto-refresh.tsx`). Cộng với F1, nhiều khung mở cùng lúc không còn dựng lại tranh nhau. Mức "Tự làm" | Mở hai tab xem trước, chuyển sang tab khác: ở cửa sổ lệnh không còn dòng `GET /api/version` từ tab ẩn | **Đạt** (chủ dự án xác nhận 02/12/2026) |
| F6 | **Không sửa** | Đây là cách `next dev` dựng từng trang khi mở lần đầu, không phải lỗi dự án. Khi cần xem tốc độ như người đọc thật, dùng `npm run build` rồi bản `start` (đã có `preview:lan`) | — | Không làm |
| G1 | **Không sửa** | Đã đạt ngân sách; chỉ cần **giữ nguyên** (ngân sách mục 2.2 và `npm run perf` canh giữ) | — | Không làm |
| G2 | **Sửa (chỉ tài liệu)** | Ghi vào `docs/technical/host-guide.md` yêu cầu **bật nén gzip hoặc brotli** cho trang bài và dữ liệu, kèm con số 302 KB so với 23 KB làm lý do; thêm dòng vào bảng kiểm khi nối web thật. Mức "Tự làm" | Mở `host-guide.md`: thấy mục "Tốc độ" với yêu cầu nén | **Đạt** (chủ dự án xác nhận 02/12/2026) |
| G3 | **Để sau** | Chưa đo thời gian trong trình duyệt nên chưa biết 600 KB mã và 81 KB CSS có làm chậm hay không. Việc đo (Lighthouse hoặc đo bằng trình duyệt thật) làm khi có web bán sách thật; nếu chậm: tách `katex.min.css` chỉ nạp ở bài có công thức, chia nhỏ mã theo trang | — | Để sau |
| G4 | **Sửa nhẹ, phần còn lại để sau** | **Làm ngay:** cho `catalog` hỏi `canRead` **song song** (`Promise.all`) thay vì nối tiếp: không đổi giao diện công khai, kết quả giống hệt, test cổng đọc vẫn đạt. **Để sau (cần bạn duyệt riêng, mức "Duyệt trước"):** thêm tùy chọn `canReadMany` để web hỏi **một lần** cho cả sách, vì chỉ web biết cơ sở dữ liệu của mình; làm khi web bán sách (M6, đang tạm dừng) có `canRead` thật để đo | Chạy `npm test`: các test cổng đọc (`reader-gate`) đạt; test mới: 20 bài khóa với `canRead` chậm 50 ms hỏi xong dưới 0,3 giây thay vì khoảng 1 giây | **Đạt** (chủ dự án xác nhận 02/12/2026) |
| G5 | **Cần bạn quyết (Q1)** | Xem mục 2.4 | — | Chờ quyết |

### 2.4. Câu hỏi cần chủ dự án quyết

**Q1: có nhớ ngắn hạn con trỏ `current.json` không?** Hiện mỗi lần mở bài đều đọc con trỏ này để người đọc thấy bản mới ngay lần mở kế tiếp (quyết định đã chốt ở M3).
- **Giữ nguyên (khuyến nghị lúc này):** chắc chắn thấy bản mới ngay; chi phí là một chuyến đi mạng mỗi lần mở bài ở Supabase thật (chưa đo, ước vài chục đến vài trăm ms).
- **Nhớ vài giây (ví dụ 10 giây):** bớt chuyến đi mạng, nhưng sau khi đăng bản mới có thể có người đọc còn thấy bản cũ tới 10 giây; trong khi đó **bản cũ vẫn là bản hợp lệ** nên không lộ nội dung.
- Vì chưa đo được với Supabase thật nên **chưa sửa**, đợi số đo; bạn quyết khi có số đo hoặc nói luôn nếu đã chọn.

### 2.5. Thứ tự làm đề xuất (một bước một lần, bạn kiểm giữa các bước)

1. **S0** (thước đo và test chặn lùi). Từ đây mọi bước dưới đều phải giữ kết quả biên dịch giống hệt.
2. **F1** (nhớ theo từng cuốn). Lợi nhiều nhất: mở bài từ 3 đến 4 giây còn dưới 0,3 giây.
3. **F2 phương án A** (nhớ hình và mô phỏng trên đĩa).
4. **F3** (nạp ngôn ngữ tô màu theo nhu cầu) và **F5** (ngừng dò khi tab ẩn).
5. **G4 phần song song** và **G2** (ghi tài liệu nén).

Mỗi bước: cập nhật `docs/project/plan.md` (tiêu chí) **trước khi làm**, `progress.md` sau khi làm, commit trên máy, đo lại bằng `npm run perf` và báo số trước/sau. Kế hoạch này **chưa** được ghi vào lộ trình `plan.md`: AGENTS.md quy định chủ dự án quyết thời điểm; bước hiện tại vẫn là kiểm sách `calculus-models`.

### 2.7. Kết quả đo khi bắt đầu F3 (02/12/2026): giả thiết của F3 sai, đề xuất F3-B

Khi bắt đầu làm F3 (nạp ngôn ngữ tô màu theo nhu cầu), tôi đo lại trước khi sửa và thấy **giả thiết ở phần 1 mục F3 chưa đúng**. Phần 1 giữ nguyên; đính chính ở đây.

| Mã | Phát hiện | Số đo | Đã thấy hay nhận định |
|---|---|---|---|
| H1 | **Nạp 12 ngôn ngữ không tốn đáng kể.** Tạo bộ tô màu cùng lần dùng đầu tiên (Python) mất khoảng 49 ms; nạp mô-đun 94 ms. Khoản "1,7 giây" ở F3 là **biên dịch biểu thức chính quy của ngôn ngữ thật sự được dùng**, nặng nhất là C++ (lần dùng đầu 565 ms, đoạn C++ thứ hai 239 ms vì dùng thêm luật mới), Python 49 ms, JavaScript 76 ms, TypeScript 56 ms, Bash 34 ms. Nạp ngôn ngữ theo nhu cầu chỉ tiết kiệm dưới 50 ms | Chạy `highlightCode` lần lượt trên các ngôn ngữ trong tiến trình mới | Đã thấy |
| H2 | **Lỗi tô màu mã ghi ở bước S0: lần tô đầu tiên của C++ trả thiếu mẩu.** Ví dụ số `1` trong `x - 1` ở bài "Hàm liên tục" không được đánh dấu là số; từ lần thứ hai thì đúng. **Nguyên nhân gốc (tìm ra khi làm F3-B): `shiki` giới hạn 500 ms cho mỗi dòng (`tokenizeTimeLimit`, mặc định 500); lần tô đầu tiên của C++ phải dựng biểu thức chính quy mất hơn 500 ms nên dòng bị cắt dở, phần còn lại thành một mẩu không tô.** Vì thế lỗi phụ thuộc máy nhanh hay chậm (có lúc không xuất hiện, có lúc xuất hiện khi chạy nhiều test cùng lúc). Hai lần đính chính cùng ngày: giả thuyết `lazyCompileLength` sai (cả 6 cấu hình thử trong tiến trình riêng đều thiếu số ở lần đầu), và cách "tô hai lần" chỉ hết lỗi khi lần một chưa bị quá giờ, nên không đủ chắc | Đọc mã `@shikijs/primitive` (`tokenizeTimeLimit = 500`) và `vscode-textmate` (`timeLimit`: 0 là tắt); thử các cấu hình; test lần đầu hỏng một lần khi chạy cả bộ test | Đã thấy |

**Hậu quả nếu làm F3 đúng như viết:** mất công đổi mã mà gần như không nhanh hơn; vẫn giữ nguyên lỗi tô màu.

**Đề xuất thay F3 bằng F3-B** (chờ bạn duyệt; **thay đổi kế hoạch đã duyệt nên cần bạn đồng ý**, mức "Duyệt trước" vì đổi kết quả đăng):
- Một dòng cấu hình trong `src/compiler/highlight-code.ts`: dựng ngay các biểu thức dài (`lazyCompileLength: Infinity`), không đổi thư viện, không đổi cách soạn bài.
- **Kết quả đổi có chủ ý:** đoạn mã đầu tiên của mỗi lần biên dịch được tô **đúng** (trước đây bỏ sót vài số, chuỗi, tên hàm). Sách đã đăng trước đây có thể có vài chỗ tô thiếu; bản đăng mới sẽ đúng. Nội dung chữ không đổi. Bản ghi `compile-baseline.json` phải ghi lại một lần (test chặn lùi S0 sẽ hỏng ở `calculus-models` và có thể cả `block-samples` cho tới khi ghi lại; đó là hành vi mong muốn). Có thể bỏ bước "làm nóng" trong hai test của S0.
- **Lợi:** lần mở đầu tiên sau khi bật máy chủ nhanh hơn khoảng 0,3 đến 0,4 giây cho mỗi lần dùng C++; hết chênh lệch lần đầu và lần sau.
- **Cách bạn tự kiểm:** mở "Hàm liên tục" trong `calculus-models`, tìm khối mã C++ `return x * x * x + x - 1;`: số `1` có màu số như các số khác.
- **Phương án khác:** F3-A **bỏ F3** (không làm gì thêm, lỗi tô màu còn đó); F3-C **sửa lỗi tô màu nhưng không đụng gì khác** (giống F3-B, chỉ khác tên). Khuyến nghị: F3-B.

**Đã làm F3-B (02/12/2026, sau khi bạn duyệt), có đính chính cách làm:** dòng cấu hình `lazyCompileLength` **không có tác dụng**, và cách "tô hai lần" thử trước đó cũng không đủ chắc (xem H2). Cách thực hiện cuối: ở `src/compiler/highlight-code.ts` đặt `tokenizeTimeLimit` là 60 giây thay cho mặc định 500 ms, nên dòng đầu tiên của một ngôn ngữ không bị cắt dở. Hệ quả khác với đề xuất ở trên: kết quả đúng ngay lần đầu và không phụ thuộc tốc độ máy; **bản ghi `compile-baseline.json` không đổi** (kết quả đúng đã trùng bản ghi). **Lợi về tốc độ không có**; lợi là **đúng và nhất quán**. Test mới `tests/highlight-first-use.test.ts`; test chặn lùi S0 bỏ bước làm nóng.

### 2.6. Không nằm trong kế hoạch (nêu để rõ phạm vi)

Không thêm thư viện; không đổi cú pháp soạn bài; không đổi định dạng sách đã đăng (`FORMAT_VERSION` giữ nguyên); không đổi hợp đồng với web bán sách (trừ mục "để sau" của G4, cần duyệt riêng).

## 3. Quyết định của chủ dự án

| Ngày | Quyết định: duyệt mã nào, làm lúc nào |
|---|---|
| 02/12/2026 | Chủ dự án duyệt kế hoạch và bảo làm S0, F1, F2; F3 đổi thành F3-B theo mục 2.7, đã làm |
| 02/12/2026 | Chủ dự án thử và xác nhận **Đạt** cho S0, F1, F2, F3-B, F5, G4, G2 ("nhanh hơn rồi"). F4, G3, Q1 và `canReadMany` để sau, xem lại khi có web thật hoặc web bán sách |
