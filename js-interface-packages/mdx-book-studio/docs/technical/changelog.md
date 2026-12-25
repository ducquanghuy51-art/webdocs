# Ghi thay đổi

Mỗi bản của gói một mục, mới nhất ở trên. Mục nào có thay đổi **phá vỡ** thì đầu mục ghi "Phá vỡ:" kèm cách chuyển. Quy ước số: [versioning.md](versioning.md). Các bản trước 0.19.0 chưa được ghi ở đây (xem nhật ký trong `docs/project/progress.md`).

## Chưa đóng gói: một nguồn màu cho bốn theme, kiểu đọc "Màn hình" (plan-087 T4)
- **Phá vỡ:** bỏ `ClassicTheme`, `CLASSIC_THEMES`, `isClassicThemeId`, `ClassicThemeId`. Cách chuyển: `BookTheme` (`book={{}}` cho trang không thuộc cuốn nào), `BOOK_READING_MODES`, `isReadingMode`, `ReadingMode`.
- **Phá vỡ:** bỏ `BOOK_TO_DOMAIN_THEME`; hình chuyên ngành nhận thẳng tên theme của sách.
- **Phá vỡ:** `BookThemeProvider` không còn đặt biến `--book-*` trong `style`; nhận `mode` là kiểu đọc. `resolveBookTheme` trả về tham chiếu biến CSS, không còn mã màu.
- **Đổi hiển thị:** `modern`, `blueprint`, `chalkboard` mở nền tối; `BookTheme` không khai `theme` thì dùng `screen`. Bản in luôn là bản giấy. `paper` của `editorial` đổi nền từ ngà sang trắng ấm; nền ngà nay là `screen`.
- **Phá vỡ:** bỏ hẳn các biến CSS `--book-*` và biến ngắn (`--surface`, `--code-bg`…). Cách chuyển: dùng `--theme-*`. Chỉ giữ sáu tên `--text`, `--muted`, `--line`, `--accent`, `--accent-2`, `--bg` vì hình SVG trong sách đã đăng gọi chúng (`themes/published-figure-colors.css`).
- **Phá vỡ:** `BOOK_THEME_TOKENS` bỏ `textMuted` (dùng `textSecondary`), thêm `codeBackground`; `TEXT_SIZES` không còn `px`, cỡ chữ thân bài khai ở `tuning.ts` của scene-renderer.
- **Đổi hiển thị:** khung mẫu của `chalkboard` và lưới của `blueprint` lấy màu của theme, không còn bảng màu riêng.
- App studio: in trang sách chỉ ra ruột sách, đủ các trang.
- Màu, phông sinh từ `@webdocs/scene-renderer/theme` (`npm run themes:css`).
- Không đổi: `FORMAT_VERSION` 11, dữ liệu sách, quyền đọc, khóa lưu lựa chọn của người đọc.

## 0.34.1: lật trang ăn khớp với liên kết, phím và bài khóa (M10 nhóm 2)
- Không phá vỡ: `FORMAT_VERSION` giữ 11; không đổi cú pháp, dữ liệu, quyền đọc. Chế độ cuộn không đổi.
- Bấm liên kết nội bộ (hình, bảng, mục trong "Mục lục" của bài, nút "Đi tới" của ô xem nhanh) hoặc mở bài bằng địa chỉ có `#đích` (kết quả tìm kiếm) thì sang đúng trang chứa đích. Bấm Tab tới phần tử ở trang khác thì trang đổi theo; trình duyệt tự cuộn làm lệch thì kéo về ranh giới trang gần nhất.
- Phím ← → Page Up/Down không lật trang khi đang ở ô nhập, hàng tab (nhiều cách giải), thanh trượt, video, âm thanh, mô phỏng hay khi ô xem nhanh đang mở.
- Chia lại trang khi đổi tab nhiều cách giải, mở gợi ý, lời giải hay chứng minh, và khi chuyển bài mà thành phần không bị dựng lại (`PageTurner` nhận `lessonId` từ `LessonView`).
- Sửa: màn hình khóa (`data-locked`) không bị áp kiểu lật trang. Lật trang không thêm dữ liệu hay yêu cầu mạng nào.

## 0.34.0: chế độ lật trang, phần nền (M10 nhóm 1)
- Không phá vỡ: `FORMAT_VERSION` giữ 11; cú pháp, dữ liệu, quyền đọc, ba giao diện không đổi. Mặc định vẫn là cuộn dọc.
- "Tùy chọn đọc" thêm nhóm nút **Cách đọc**: Cuộn, Lật trang. Chọn "Lật trang" thì bài chia thành các trang bằng một màn hình; bấm nút Trước/Sau, phím ← →, Page Up/Down hoặc vuốt ngang để sang trang; thanh hiện "3 / 12"; trang cuối bấm "Bài sau" để sang bài kế (dùng liên kết "Bài sau" của `LessonNav`). Lựa chọn nhớ như cỡ chữ (`mdx-books.view`, thuộc tính `data-reader-view` trên `<html>`); `READER_PREFERENCES_SCRIPT` đặt nó trước khi vẽ.
- Web không phải làm gì thêm: `LessonView` tự kèm thanh lật trang, CSS nằm sẵn trong ba file giao diện (thêm `themes/paged.css`). Điều kiện: bài và `LessonNav` nằm cùng một trang, để chuyển bài hoạt động.
- Chưa có: nhảy đúng trang khi bấm mục lục, liên kết nội bộ, kết quả tìm kiếm, nhớ vị trí đọc (M10 nhóm 2). Khối cao hơn một màn hình cuộn dọc trong chính nó.
- Thêm xuất `READER_VIEWS`, kiểu `ReaderViewId` ở `mdx-books/reader`.

## 0.33.0: gỡ tích hợp `fastcalc.js`, `fastgeo` cũ (M9 nhóm 4)
- Phá vỡ (chỉ với người soạn dùng `fastcalcTheme`): `FigureContext` không còn `fastcalcTheme` (bảng màu xếp theo vai của `fastcalc.js`); file hình `*.fig.ts` chỉ còn nhận `colors` và `idPrefix`. Cách chuyển: dùng `colors` trực tiếp, hoặc tự dựng bảng màu cho thư viện bạn dùng từ `colors`. Cơ chế `*.fig.ts`, `*.sim.ts` giữ nguyên; thông báo lỗi màu sai không còn nhắc `fastcalcTheme`. `FORMAT_VERSION` giữ 11; dữ liệu, quyền đọc, ba giao diện không đổi.
- Dự án bỏ `fastcalc.js`, `fastgeo` khỏi `devDependencies` và hai file `.tgz` trong `vendor/`. Sách mẫu bỏ các khối đồ thị, tiếp tuyến, mô phỏng parabol và hình lập phương 3D dùng hai thư viện đó (10 file); bài `block-samples/04-figures` còn một ví dụ SVG viết tay; `calculus-models` bỏ ba dòng B11, C3, C5 của Sổ kiểm tính năng.
- Chờ bản `fastcalc`, `fastgeo` mới trong `JS Packages` (vẽ đồ thị hàm số, hình khối) rồi gắn lại ở mốc riêng.

## 0.32.3: phông trong khung mô phỏng đủ chữ tiếng Việt (xem tổng thể M8, F2)
- Không phá vỡ: `FORMAT_VERSION` giữ 11; cú pháp, quyền đọc, ba giao diện không đổi.
- Khung mặc định của mô phỏng `*.sim.ts` không còn khai Georgia (thiếu phần lớn chữ Việt có dấu trên Windows): phông là "EB Garamond", "Times New Roman", "Liberation Serif", serif. Mô phỏng đã đăng phải đăng lại mới có phông mới. Hình `fastgeo` bên trong mô phỏng vẫn dùng phông mặc định của thư viện đó (Georgia).

## 0.32.2: giao diện `notebook`, đi lại, trang sách và khối tương tác (M8 nhóm 4)
- Không phá vỡ: `FORMAT_VERSION` giữ 11; cú pháp, dữ liệu, quyền đọc, giao diện `classic`, `modern` không đổi.
- `notebook` có kiểu cho mục lục, tùy chọn đọc, chuyển bài, đánh dấu đã học, tìm kiếm, trang sách và bìa, trang phụ, danh sách định lý, màn hình khóa, mô phỏng, âm thanh, video. Trang sách có ảnh bìa không còn cuộn ngang trên điện thoại.
- Bên trong mô phỏng không đổi theo chế độ màu; nút web chèn vào màn hình khóa do web tự tạo kiểu.

## 0.32.1: giao diện `notebook`, các khối (M8 nhóm 3)
- Không phá vỡ: `FORMAT_VERSION` giữ 11; cú pháp, dữ liệu, quyền đọc, giao diện `classic`, `modern` không đổi.
- `notebook` có kiểu cho mọi khối nội dung, bài tập, gợi ý, lời giải, nhiều cách giải, bảng, đoạn mã, danh sách, dẫn chiếu và ô xem nhanh, tài liệu tham khảo. Đi lại, trang sách, màn hình khóa, mô phỏng, âm thanh, video chưa có kiểu.

## 0.32.0: giao diện `notebook`, phần nền (M8 nhóm 2)
- Không phá vỡ: `FORMAT_VERSION` giữ 11; cú pháp, quyền đọc, giao diện `classic`, `modern` không đổi.
- `book.yaml` nhận `theme: notebook`; câu báo lỗi khi `theme` sai nay liệt kê ba giá trị. `book.json`, `manifest.json` ghi `"theme": "notebook"`. Web dùng gói cũ vẫn đọc được sách này nhưng hiện bằng `classic` mà không báo.
- Lối vào mới `mdx-books/themes/notebook.css`; `BookTheme` áp được `notebook`. Gói kèm thêm phông Patrick Hand và Nunito (`@fontsource/patrick-hand`, `@fontsource/nunito`, OFL-1.1).
- `notebook` mới có giấy kẻ ô, ba chế độ màu, bốn cỡ chữ, cột đọc, ghi chú lề, đầu bài, công thức, định nghĩa, định lý, ví dụ, lưu ý, hình; khối còn lại, bài tập, đi lại, trang sách chưa có kiểu.

## 0.31.4: `modern`, khoảng đệm trên mục lục đứng riêng (xem tổng thể M7, F3)
- Không phá vỡ: `FORMAT_VERSION` giữ 11; cú pháp, dữ liệu, giao diện `classic` không đổi.
- Web dùng `BookToc` không bọc trong `ReaderToolbar` thì mục lục của `modern` có khoảng đệm trên 18px như `classic`. Mục lục trong thanh công cụ không đổi.

## 0.31.3: giao diện `modern`, đi lại, trang sách và khối tương tác (M7 nhóm 4)
- Không phá vỡ: `FORMAT_VERSION` giữ 11; cú pháp, dữ liệu, quyền đọc, giao diện `classic` không đổi.
- `modern` có kiểu cho đường về trang sách, mục lục, tùy chọn đọc, chuyển bài, đánh dấu đã học, trang sách và bìa, trang phụ, danh sách định lý, tìm kiếm, màn hình khóa (cả hai kiểu `card`, `blurred`), mô phỏng, âm thanh, video. Thêm biến màu `--control`, `--on-accent`, `--highlight`.
- Nút web chèn vào màn hình khóa (`children`) do web tự tạo kiểu.

## 0.31.2: giao diện `modern`, các khối (M7 nhóm 3)
- Không phá vỡ: `FORMAT_VERSION` giữ 11; cú pháp, dữ liệu, giao diện `classic` không đổi.
- `modern` có kiểu cho mọi khối nội dung, bài tập, gợi ý, lời giải, nhiều cách giải, thuật toán từng bước, danh sách, bảng, đoạn mã, tài liệu tham khảo, dẫn chiếu và ô xem nhanh. Thêm biến màu `--warn` (nhóm khối "coi chừng").
- Còn chưa có kiểu: đi lại, mục lục, tìm kiếm, tùy chọn đọc, trang sách, danh sách định lý, mô phỏng, âm thanh, video.

## 0.31.1: giao diện `modern`, phần nền (M7 nhóm 2)
- Không phá vỡ: `FORMAT_VERSION` giữ 11.
- `book.yaml` nhận `theme: modern`. `book.json` và `manifest.json` có thêm trường **tùy chọn** `theme`, chỉ ghi khi khác `classic`. Web dùng gói cũ vẫn đọc được sách `modern` nhưng hiện bằng `classic` mà không báo.
- Lối vào mới `mdx-books/themes/modern.css`; `mdx-books/reader` xuất thêm **`BookTheme`** (vùng giao diện theo `theme` của cuốn); `mdx-books/core` xuất `BOOK_THEMES`, `BookThemeId`. Gói kèm thêm phông Inter (`@fontsource/inter`, OFL-1.1).
- Web muốn hiện đúng sách `modern`: nạp thêm CSS và bọc trang của cuốn bằng `BookTheme` (xem `host-guide.md` mục 3).
- `modern` mới có chữ, màu, cột đọc, ghi chú lề, đầu bài, công thức, định nghĩa, định lý, ví dụ, hình; khối còn lại, đi lại, trang sách chưa có kiểu.

## 0.31.0: nút "Bắt đầu đọc / Đọc tiếp" cho web tự vẽ trang sách (M6.3)
- Không phá vỡ: `FORMAT_VERSION` giữ 11. `mdx-books/reader` xuất thêm **`StartReading`** (vốn có sẵn trong `BookPage`): hiện "Bắt đầu đọc" (`start`) hoặc liên kết "Đọc tiếp" của bài chưa học đầu tiên (`resume[i]`, cùng thứ tự với `lessonIds`) theo dấu đã học; cần nằm trong `ProgressProvider` nếu web lưu tiến độ ở máy chủ. Web nên chỉ đưa vào `lessonIds` những bài người xem đọc được.

## 0.30.0: tốc độ trình đọc và dấu tiến độ cho web tự vẽ mục lục (M6.2)
- Không phá vỡ: `FORMAT_VERSION` giữ 11. Bản này gồm các thay đổi tốc độ ngay bên dưới (nhớ biên dịch, nhớ hình và mô phỏng trên đĩa, cổng đọc hỏi quyền song song) cùng thay đổi sau.
- `mdx-books/reader` xuất thêm **`DoneMark`** (dấu ✓ cạnh bài đã học) và **`DoneCount`** (dòng "Đã học x/y bài"), vốn là thành phần có sẵn trong `BookToc`. Dùng khi web tự vẽ mục lục và muốn hiện tiến độ; cần nằm trong `ProgressProvider` nếu web lưu tiến độ ở máy chủ. Không có thay đổi hành vi nào khác.

### cổng đọc hỏi quyền song song (tốc độ, G4)
- Không phá vỡ: `gate.catalog` hỏi `canRead` cho các bài khóa của một cuốn **song song, tối đa 8 cuộc gọi cùng lúc** (trước đây nối tiếp). Kết quả `access`, `locked` giống hệt và đúng thứ tự bài; `canRead` ném lỗi cho một bài thì chỉ bài đó bị khóa như trước. **Web cần chắc `canRead` an toàn khi chạy song song** (xem `host-guide.md` mục 8). Chữ ký `canRead` và các lối ra khác giữ nguyên.

### nhớ hình và mô phỏng trên đĩa (tốc độ, F2)
- Không phá vỡ: kết quả biên dịch không đổi (test so dấu vân tay cả 5 cuốn có nhớ và không nhớ). `FORMAT_VERSION` giữ 11.
- Kết quả chạy `*.fig.ts` (chuỗi SVG thô) và gom `*.sim.ts` (mã JavaScript đã gom) được nhớ trong `<thư mục chạy lệnh>/.mdx-books/_cache/`. Khóa nhớ: nội dung mọi file trong thư mục bài (trừ `lesson.mdx`), mã chạy, màu truyền vào, phiên bản Node, `package-lock.json` của dự án (thư mục gần nhất có `package.json`; phải có cả file khóa) và dấu `node_modules/.package-lock.json`. **Không nhớ** khi: không có `package-lock.json` cạnh `package.json` gần nhất; file mã của bài chứa `../` trong chuỗi chữ; hình, mô phỏng báo lỗi. Tự dọn khi quá 300 file.
- Biến môi trường: `MDX_BOOKS_NO_CACHE=1` tắt; `MDX_BOOKS_CACHE_DIR=<thư mục>` đổi nơi nhớ. Xóa thư mục `_cache` là an toàn bất cứ lúc nào. Bộ test của dự án tắt bộ nhớ này (`vitest.config.ts`).

### nhớ biên dịch theo từng cuốn (tốc độ, F1)
- Không phá vỡ: `readLibrary(root, cache?)` nhận thêm tham số tùy chọn `cache` (kiểu `LibraryCache`, một `Map`); bỏ trống thì chạy như cũ. Có `cache` thì cuốn không có file đổi (so bằng `libraryVersion` của riêng thư mục cuốn) được dùng lại, cuốn lỗi không bị nhớ. Web xem trước dùng bộ nhớ này; các lệnh `book:*` không dùng. `FORMAT_VERSION` giữ 11, kết quả biên dịch không đổi.

## 0.29.0: mô phỏng viết bằng TypeScript (M5 nhóm 3)
- Không phá vỡ: `FORMAT_VERSION` **giữ 11** (sản phẩm vẫn là một mô phỏng HTML, cùng trường `simulation`).
- Thẻ `Simulation` nhận thêm `src` trỏ tới **`*.sim.ts`**: compiler gom file đó (cùng thư viện nó import, ví dụ `fastcalc.js`) thành một file HTML tự đủ bằng `esbuild`, trong một tiến trình riêng (20 giây), rồi đi qua đúng các kiểm của nhóm 1 (tự đủ, tối đa 2 MB, tên theo mã băm). Mã của người soạn **không chạy lúc build**. Hợp đồng: `export default function (root, context)`, `context = { colors, width, height }`. Gom hai lần cho cùng một file.
- `esbuild` là `peerDependencies` **tùy chọn** (khóa đúng 0.28.2): chỉ máy người soạn dùng `.sim.ts` cần `npm install esbuild`; web đọc sách không cần. Thiếu thì build dừng, báo cách cài.
- Lỗi gom báo `tệp:dòng:cột` trong file `.sim.ts`; import địa chỉ mạng bị từ chối. Không kiểm kiểu lúc build (người soạn tự chạy `tsc` nếu muốn).

## 0.28.0: âm thanh và video (M5 nhóm 2)
- **Phá vỡ:** `FORMAT_VERSION` lên **11** (thêm khối `Audio`, `Video`; trường `audio`, `video` của khối). Bản thư viện cũ gặp sách có hai khối này không hiểu chúng; sách đã đăng ở 9 hoặc 10 vẫn đọc được bằng bản mới. Bên đọc từ chối khi `formatVersion` lớn hơn số của gói.
- Thêm thẻ `Audio` (`src`, `title`, `description`, bản ghi lời ở phần bên trong) và `Video` (`provider` là `youtube` hoặc `vimeo`, `video`, `title`, `description`, `start`). Âm thanh: `.mp3`, `.m4a`, `.ogg`, `.wav`, kiểm cả nội dung, tối đa 10 MB, ghi thành tài sản `media/<id bài>/<mã>.<đuôi>`. Video: địa chỉ do thư viện dựng; **khung chỉ được dựng khi người đọc bấm "Xem video"** (`VideoPlayer`, thành phần chạy trên trình duyệt `"use client"`; một `<iframe>` đặt sẵn trong `<details>` đóng vẫn bị Chromium tải). Tắt JavaScript: dùng liên kết "Xem trên YouTube" luôn có bên dưới.
- `mdx-books/reader`: `LessonView` nhận thêm `mediaUrl`; kiểu `MediaUrl`. `mdx-books/server`: cổng đọc có việc thứ bảy `gate.media(sách, bài, file, người)`. `mdx-books/core`: `parseByteRange`, `serveRange`, `mediaHeaders`, `mediaPath`, `isMediaFile`, `mediaContentType`, `videoEmbedUrl`, `videoWatchUrl`, `isVideoId`.
- **Web phải làm:** đường trả âm thanh gọi `gate.media`, đặt nguyên văn `headers` (có `Cache-Control: ..., no-transform` để bộ nén của máy chủ không làm sai `Content-Range`), rồi trả từng đoạn bằng `serveRange` (206/416) để người nghe tua được; nếu có Content-Security-Policy riêng, cho phép `frame-src https://www.youtube-nocookie.com https://player.vimeo.com` và `media-src 'self'`. Video **không** được cổng đọc bảo vệ.
- `examples/host-next` có đường `app/api/media`; `npm run test:host` dò thêm âm thanh và video.

## 0.27.0: mô phỏng trong khung cách ly (M5 nhóm 1)
- **Phá vỡ:** `FORMAT_VERSION` lên **10** (thêm khối `Simulation`, trường `simulation` của khối). Bản thư viện cũ gặp sách có `Simulation` không hiểu khối này; sách đã đăng ở 9 vẫn đọc được bằng bản mới. Quy ước kiểm phiên bản: xem `versioning.md` và `host-guide.md` (mục 5).
- Thêm thẻ `Simulation` (`src`, `title`, `description`, `height`, `id`); compiler đọc file `.html` tự đủ (tối đa 2 MB, không tải gì ngoài file), đặt tên theo mã băm, ghi thành tài sản `simulations/<id bài>/<mã>.html`.
- `mdx-books/reader`: `LessonView` nhận thêm `simulationUrl` (hàm từ mô phỏng ra địa chỉ); kiểu `SimulationUrl`. Khung luôn là `sandbox="allow-scripts"` (không `allow-same-origin`).
- `mdx-books/server`: cổng đọc có việc thứ sáu `gate.simulation(sách, bài, file, người)`; trả kèm `headers` bắt buộc. `mdx-books/core`: `SIMULATION_HEADERS`, `SIMULATION_CSP`, `simulationPath`, `isSimulationFile`, `SIMULATION_MAX_BYTES`, `SIMULATION_HEIGHT`. **Web phải đặt nguyên văn `headers`** khi trả file (chỉ thị `sandbox` giữ cách ly kể cả khi mở thẳng địa chỉ).
- `publish` nhận thêm đường tài sản `simulations/...`; chỉ mục tìm kiếm lập cho `title` và `description` của mô phỏng. `examples/host-next` có đường `app/api/simulation`; `npm run test:host` dò thêm mô phỏng.

## 0.26.0: giao diện tìm kiếm (M4 nhóm 2)
- Thêm vào `mdx-books/reader`: `SearchForm` (biểu mẫu `GET`, `role="search"`), `SearchResults` (kết quả có chữ khớp tô sáng bằng `<mark>`, hai phương án `grouped` và `flat`, thông báo cho `invalid`/`noindex`/`notfound`/`error`), `searchResultHref(dòng, lessonHref)` (địa chỉ tới đúng khối `#id` hoặc mục `#mdx-section-N`). Dùng được trong Server Component, không cần mã chạy trên trình duyệt.
- Kiểu `SearchOutcome` (câu trả lời của tìm kiếm) chuyển về `mdx-books/core`; `SearchResult` ở `mdx-books/server` là bí danh của nó, không đổi cho bên dùng.
- CSS `classic` thêm kiểu cho tìm kiếm (dùng `--highlight`). Dự án mẫu `examples/host-next` có trang tìm kiếm; `npm run test:host` dò thêm tìm kiếm.

## 0.25.0: lõi tìm kiếm (M4 nhóm 1)
- Thêm `gate.search(sách, truy vấn, người, tùy chọn)` vào cổng đọc; thêm `src/core/search.ts` (chuẩn hóa tiếng Việt, `buildSearchIndex`, `parseQuery`, `searchHits`, `titleRows`, `rowsFromHits`, `rankRows`, `makeSnippet`). Quy tắc: [search.md](search.md).
- `publish` ghi thêm `search-index.json` vào mỗi bản đăng (có trong `manifest.files`); `PublishResult` có thêm `searchPassages`. Không đổi `publishFormat`, không đổi `FORMAT_VERSION`: bản đăng cũ không có file này thì `gate.search` trả `noindex`.
- Người chưa có quyền chỉ khớp được tên bài và tên chương của bài khóa; nội dung bài khóa không bao giờ có trong kết quả.

## 0.24.0: thư viện độc lập (M3b)
- Thêm dự án mẫu `examples/host-next` và lệnh `npm run test:host` (dựng, cài gói, build và dò một web Next.js thật).
- Thêm `versioning.md`, `changelog.md`, `host-guide.md`. Không đổi dữ liệu.
- **Sửa lỗi:** `localStore(...).list("")` (liệt kê các cuốn ở gốc nơi lưu) báo "Đường dẫn không hợp lệ". Lỗi này làm trang chủ khu "Sách đã đăng" của web xem trước hỏng từ 0.22.0; `test:host` phát hiện.

## 0.23.0: dọn bản cũ (M3 nhóm 5)
- Thêm lệnh `mdx-books prune <nơi lưu>/<id sách> [--keep N] [--yes]`; thêm `planPrune`, `executePrune` vào `mdx-books/server`.
- **Phá vỡ:** giao diện `PublishStore` có thêm `deleteVersion`. Ai tự viết một nơi lưu riêng phải thêm hàm này.

## 0.22.0: cổng đọc và màn hình khóa (M3 nhóm 4)
- Thêm `createReaderGate` (`catalog`, `lesson`, `asset`, `preview`) vào `mdx-books/server`; thêm `LockedLesson` vào `mdx-books/reader`.
- `BookToc`, `ChapterList` và `BookPage` nhận thêm `locked` (tùy chọn): trang bị khóa có nhãn "Khóa". Không đưa thì không đổi gì.

## 0.21.0: đăng lên Supabase (M3 nhóm 3)
- Đích `supabase://<bucket>` cho `publish`, `check`, `versions`, `rollback`; biến môi trường `MDX_BOOKS_SUPABASE_URL`, `MDX_BOOKS_SUPABASE_KEY`.
- **Phá vỡ:** mọi hàm của `mdx-books/server` thành `async`. `listVersions`, `rollback`, `verifyVersion`, `readCurrent`, `readManifest` nhận `(nơi lưu, mã sách, ...)` thay vì đường dẫn thư mục sách. Nơi lưu là chuỗi thư mục hoặc một `PublishStore` (`localStore`, `supabaseStore`, `openStore`).

## 0.20.0: giữ mã ổn định (M3 nhóm 2)
- `publish` chặn khi mất `id` (cờ `--allow-remove`), danh sách mã đã bỏ, `--dry-run`, lệnh `check`; thêm `provenance.json` vào mỗi bản đăng (không đổi `publishFormat`: file thêm, không bắt buộc đọc).
- `compileBook` trả thêm `preview` (id chương, bài đọc thử).

## 0.19.0: đăng sách ra thư mục (M3 nhóm 1)
- Thêm lệnh `publish`, `versions`, `rollback` và lối vào `mdx-books/server`; định dạng thư mục đã đăng (`publishFormat` 1), xem [publish-format.md](publish-format.md).