# Tiến độ dự án mdx-books

File này ghi **đã làm đến đâu**. Kế hoạch và tiêu chí nghiệm thu ở [plan.md](plan.md). Quy tắc cập nhật ở [AGENTS.md](../../AGENTS.md).

## Hiện tại

- **Hình sách mẫu hết đè nhãn (25/12/2026):** sơ đồ Bohr, phức chất bát diện, chu trình Carnot, trường tinh thể trong `fast-compute-showcase`. **Đạt** (chủ dự án xác nhận 25/12/2026). Chưa phát hành.
- **Chuyển sang SceneIR v1 (24/12/2026):** đã sửa compiler hình, kiểu dữ liệu, hình demo; typecheck, build, verify:geometry đạt, test 1196/1196 (đã sửa test theme chalkboard, giao diện không đổi). Đã sửa lỗi bảng phấn khó đọc ở chế độ giấy trắng và ngà. **Đạt** (chủ dự án xác nhận 24/12/2026). Chưa phát hành.
- **Tài liệu kế hoạch thư viện:** 78 file nay nằm ở `docs/library-plans/` và đã vào git (`4147cbe`). Khi commit vẫn **thêm từng file**, không dùng `git add -A`.
- **Vị trí dự án:** `D:\Docs Business\Web Docs\mdx-book` (chuyển ngày 02/12/2026, giữ nguyên lịch sử git). Bản cũ ở `C:\Projects\mdx-book` và `D:\0. CSDL_Giao_Duc\mdx-book` chưa xóa; **chỉ làm việc ở vị trí mới**.
- **Giai đoạn:** các mốc M0 đến M5 (gồm M3b) đã đóng (02/12/2026); **M6 (web bán sách) đã đóng ngày 03/12/2026** ở mức dữ liệu giả trên máy, với web FastDocs có sẵn; **M7 (theme `modern`) đã đóng ngày 03/12/2026**; **M8 (theme `notebook`) đã đóng ngày 07/12/2026**; **M9 (Web Docs chạy chung) đã đóng ngày 07/12/2026**; **M10 (lật trang) đã đóng ngày 07/12/2026**. Việc chen ngang "Sách kiểm thử đầy đủ" `calculus-models` đã Đạt (02/12/2026). Lộ trình còn dòng **"Về sau"**.
- **Tốc độ trình đọc:** S0, F1, F2, F3-B, F5, G4, G2 **Đạt** (chủ dự án xác nhận 02/12/2026). Còn lại, không làm lúc này: Q1 (nhớ ngắn hạn `current.json`) chờ số đo với Supabase thật và `canReadMany` chờ web bán sách, chờ bạn bảo. Xem [kế hoạch](../reviews/2026-12-02-reading-speed.md) và [plan.md](plan.md) mục "Tốc độ trình đọc".
- **Đang chờ chủ dự án:** chọn việc làm tiếp (lộ trình chỉ còn dòng "Về sau"); (sách đã đăng lại vào FastDocs ngày 07/12/2026, chờ bạn xem trên trình duyệt). Việc theo dõi bên dưới không chặn.
- **Quyết định mới (02/12/2026):** chủ dự án yêu cầu mdx-books **phát triển độc lập, không phụ thuộc FastDocs** và cho phép sửa kế hoạch. Đã ghi vào `plan.md` mục 1 và mốc **M3b (thư viện độc lập)**; M3b **đã đạt** (02/12/2026). Từ đó AI không đọc, không chờ, không sửa dự án nào bên ngoài, trừ ngoại lệ sửa `fastdocs` để gắn mdx-books ([AGENTS.md](../../AGENTS.md) mục 1).
- **Việc tiếp theo theo lộ trình:** **M10 lật trang**: nhóm 1 Đạt; **đã đóng** ngày 07/12/2026 (nhóm 1 đến 3 Đạt; F1 đến F4 của [bản đánh giá](../reviews/2026-12-07-m10-overall.md) để sau). Lộ trình chỉ còn dòng "Về sau".
- **Việc theo dõi (không chặn lộ trình, làm khi có điều kiện):** (1) khi có Supabase thật: dòng 7, 8, 9, 10 của bảng nhóm 5 (đăng, đọc, sửa, dọn trên Supabase thật, theo [sổ tay](../technical/operations.md)); (2) tạo kho git riêng tư trên mạng và bảo AI đẩy lên (dòng 12; F10); (3) chọn phương án màn hình khóa (`ui-choices.md`, F12); (4) quyết việc cần sửa sau [đánh giá M3](../reviews/2026-12-02-m3-overall.md): AI khuyên F7 (cache ảnh `free`) và F9 (`demo/AGENTS.md` do Next.js tự sinh) làm sớm vì rẻ, F4, F5, F8, F11 để sau. (5) chọn phương án trình bày kết quả tìm kiếm (`ui-choices.md`); (6) quyết việc cần sửa sau [đánh giá M4](../reviews/2026-12-02-m4-overall.md): F3 (kênh thời gian), F2 (hiệu năng) đáng nghĩ tới trước khi bán sách thật; (7) sau M6, trước khi bán thật: đăng nhập thật, Supabase thật (gồm lưu dấu đã học), thanh toán thật; **F5 của [xem tổng thể M6](../reviews/2026-12-03-m6-overall.md) phải xử lý trước khi mở thanh toán**; F3, F4, F6 và lỗi nút đè ở trang đọc sách cũ của FastDocs để sau; thử trên điện thoại thật, Firefox, Safari.
- **Đang vướng:** không có lỗi chặn. `fastcalc.js` 1.0.0 có ba hạn chế (tên trục tung bị cắt, nhãn điểm hiện mã công thức, hai trục chung đơn vị), cách tránh ghi ở `docs/authoring/syntax.md`. Lỗi đồ thị bị cắt ở phép thử M0 là do không khai khung nhìn.

## Bảng tổng quan

Trạng thái chỉ dùng một trong bốn giá trị: **Chưa làm**, **Đang làm**, **Chờ bạn kiểm**, **Đạt**. "Đạt" chỉ ghi khi chủ dự án xác nhận.

| Bước | Trạng thái | Chủ dự án xác nhận | Mốc git |
|---|---|---|---|
| M0.1 Next.js trên ổ D | **Đạt** | 01/12/2026 | `37504a6` |
| M0.2 Bài mẫu lên trang | **Đạt** | 01/12/2026 | `5e184a5` |
| M0.3 Xem trước và báo lỗi | **Đạt** | 01/12/2026 | `845f6b8` |
| M0.4 Đóng gói và cài thử | **Đạt** | 01/12/2026 | `ace757b` |
| M1.1 Chữ và màu | **Đạt** | 01/12/2026 | `047a060` |
| M1.2 Bố cục | **Đạt** | 01/12/2026 | `4a91e11` |
| M1.3 Khối nền | **Đạt** | 01/12/2026 | `a5017e7` |
| M1.4 Khối bổ trợ | **Đạt** | 01/12/2026 | `4a78b37` |
| M1.5 Bài tập | **Đạt** | 01/12/2026 | `ee7f777` |
| M1.6 Hình | **Đạt** | 01/12/2026 | `4b601a8` |
| M1 Xem tổng thể, đóng mốc | **Đạt** | 01/12/2026 | `db96bd5` |
| M2.1 Đi lại trong sách | **Đạt** | 01/12/2026 | `4946fdb` |
| M2.2 Tùy chọn đọc | **Đạt** | 01/12/2026 | `e310e06` |
| M2.3 Xem nhanh | **Đạt** | 01/12/2026 | `626f3cd` |
| M2.4 Bìa và ảnh | **Đạt** | 01/12/2026 | `76903d2` |
| M2.5 Đầu, cuối sách | **Đạt** | 01/12/2026 | `d01a1bd` |
| M2.6 Lệnh tạo mẫu | **Đạt** | 01/12/2026 | `c4fa098` |
| M2 Xem tổng thể, đóng mốc | **Đạt** | 01/12/2026 | `cd9e2e4` |
| M3.1 Đăng ra thư mục trên máy | **Đạt** | 02/12/2026 | `11cc16f` |
| M3.2 Giữ mã ổn định, ghi nguồn gốc | **Đạt** | 02/12/2026 | `2e82424` |
| M3.3 Đăng lên Supabase tạm | **Đạt** | 02/12/2026 | `67e667e` |
| M3.4 Đọc thử và màn hình khóa | **Đạt** | 02/12/2026 | `db70ffd` |
| M3b Thư viện độc lập | **Đạt** | 02/12/2026 | `b757b2e` |
| M3.5 Dọn bản cũ, Supabase thật, xem tổng thể | **Đạt** (dòng 7 đến 10 và 12 làm sau, xem "Việc theo dõi") | 02/12/2026 | `3f939d9` |
| M3 Xuất bản và quyền đọc | **Đạt** (đã đóng) | 02/12/2026 | `fdfd6e8` |
| M4.1 Lõi tìm kiếm | **Đạt** | 02/12/2026 | | `46bb59c` |
| M4.2 Giao diện tìm kiếm | **Đạt** | 02/12/2026 | | `fd5c4e3` |
| M4 Tìm kiếm | **Đạt** (đã đóng) | 02/12/2026 | `a821369` |
| M5.1 Mô phỏng trong khung cách ly | **Đạt** | 02/12/2026 | | `206c120` |
| M5.2 Âm thanh và video | **Đạt** | 02/12/2026 | `065ea87` |
| M5.3 Mô phỏng viết bằng TypeScript | **Đạt** | 02/12/2026 | `c8e83dc` |
| M5.4 3D và cấu tạo phân tử | **Đạt** | 02/12/2026 | `89b5478` |
| M5.5 Xem tổng thể M5 | **Đạt** | 02/12/2026 | `06df0da` |
| M5 Tương tác | **Đạt** (đã đóng) | 02/12/2026 | `06df0da` |
| Sách kiểm thử đầy đủ `calculus-models` | **Đạt** | 02/12/2026 | `b595571` |
| M6.1 Gắn mdx-books vào FastDocs (nơi lưu thư mục máy, 5 sách mẫu) | **Đạt** | 02/12/2026 | `62b848b` (mdx-book), `89917ba` (fastdocs) |
| M6.2 Nối tiến độ đọc cho sách đã đăng ở FastDocs (gói 0.30.0) | **Đạt** | 02/12/2026 | `6e13231` (mdx-book), `fc86210` (fastdocs) |
| M6.3 "Đọc tiếp" ở trang sách FastDocs (gói 0.31.0) | **Đạt** | 03/12/2026 | `0592f90` (mdx-book), `92e1c8c` (fastdocs) |
| M6.4 gộp dấu "đã học" của khách vào tài khoản (FastDocs) | **Đạt** | 03/12/2026 | `0cbe717` (fastdocs) |
| Tốc độ trình đọc S0 (thước đo, test chặn lùi) | **Đạt** | 02/12/2026 | `709644a` |
| Tốc độ trình đọc F1 (nhớ biên dịch theo cuốn) | **Đạt** | 02/12/2026 | `3738f29` |
| Tốc độ trình đọc F2 (nhớ hình và mô phỏng trên đĩa) | **Đạt** | 02/12/2026 | `c4c699d` |
| Tốc độ trình đọc F3-B (sửa lỗi tô màu mã lần đầu) | **Đạt** | 02/12/2026 | `1474fe4` |
| Tốc độ trình đọc F5 (ngừng dò khi tab ẩn) | **Đạt** | 02/12/2026 | `ee6021a` |
| Tốc độ trình đọc G4, G2 (hỏi quyền song song, yêu cầu nén) | **Đạt** | 02/12/2026 | (xem nhật ký) |
| M6 Web bán sách | **Đạt** (đã đóng) | 03/12/2026 | `06fd675` (fastdocs) |
| M6 xem tổng thể (gồm sửa F1, F2) | **Đạt** | 03/12/2026 | `06fd675` (fastdocs) |
| M7.1 Theme `modern`: chọn hướng nhìn | **Đạt** (chọn M-A) | 03/12/2026 | `b7e2c4f` |
| M7.2 Theme `modern`: nền | **Đạt** | 03/12/2026 | `ccb60e1` |
| M7.3 Theme `modern`: khối | **Đạt** | 03/12/2026 | `27d1556` |
| M7.4 Theme `modern`: đi lại, trang sách | **Đạt** | 03/12/2026 | `78437cf` |
| M7.5 Xem tổng thể M7 (gồm sửa F1–F3) | **Đạt** | 03/12/2026 | `e4eb621` |
| M7 Theme `modern` | **Đạt** (đã đóng) | 03/12/2026 | `e4eb621` |
| M8.1 Theme `notebook`: chọn hướng nhìn | **Đạt** (chọn N-A) | 03/12/2026 | `02459e7` |
| M8.2 Theme `notebook`: nền (gói 0.32.0) | **Đạt** | 03/12/2026 | `e272a85` |
| M8.3 Theme `notebook`: khối (gói 0.32.1) | **Đạt** | 03/12/2026 | `da3dd21` |
| M8.4 Theme `notebook`: đi lại, trang sách (gói 0.32.2) | **Đạt** | 03/12/2026 | `fee03d9` |
| M8.5 Theme `notebook`: xem tổng thể, đóng mốc | **Đạt** | 07/12/2026 | `f98919f` |
| M8 Theme `notebook` | **Đạt** (đã đóng) | 07/12/2026 | `f98919f` |
| M9.1 Web Docs: khảo sát cách ba dự án nối nhau | **Đạt** | 07/12/2026 | `11c4150` |
| M9.2 Web Docs: lệnh chạy chung ở gốc | **Đạt** | 07/12/2026 | `ba7d923` (mdx-book); file ở gốc Web Docs chưa trong git |
| M9.3 Web Docs: hồ sơ làm việc ở gốc | **Đạt** | 07/12/2026 | `514fc6b` |
| M9.4 Web Docs: gỡ tích hợp `fast*` cũ khỏi mdx-book (bước 1 đánh giá; bước 2 gỡ, gói 0.33.0) | **Đạt** | 07/12/2026 | `b903ce8` |
| M9 Web Docs chạy chung | **Đạt** (đã đóng) | 07/12/2026 | `b903ce8` |
| M10.1 Lật trang: phần nền (gói 0.34.0) | **Đạt** | 07/12/2026 | `5d164da` |
| M10.2 Lật trang: ăn khớp với tính năng khác (gói 0.34.1) | **Đạt** | 07/12/2026 | `16c03a3` |
| M10.3 Lật trang: xem tổng thể | **Đạt** | 07/12/2026 | `257cb53` |
| M10 Lật trang | **Đạt** (đã đóng) | 07/12/2026 | `257cb53` |
| Chuyển sang SceneIR v1 của js-compute-packages | **Đạt** | 24/12/2026 | `0669be7` |
| Hình sách mẫu `fast-compute-showcase` hết đè nhãn | **Đạt** | 25/12/2026 | `20dd518` |

## Nhật ký

### 26/12/2026: plan-087 gói E3 (lệnh chết, màu viết cứng, cảnh báo KaTeX)

- **Đã làm:** `perf` đọc `examples/`, `test:host` chép `tests/host-next` và gọi đúng tệp lệnh; ba lab và `preview.css` lấy màu từ theme. Lab "Đọc và in A4" nay đổi đúng theo bốn kiểu đọc. `test:host` chưa chạy trọn (cần mạng để cài Next.js).
- **Màu viết cứng còn lại, có lý do:** `reference/original-co-dien.css` (bản CSS cũ chép nguyên văn để đối chiếu); `bundle-simulation.ts` (khung mô phỏng cách ly không đọc được biến của trang; đổi màu là đổi kết quả biên dịch sách); `highlight-code.ts` và `figure-palette.ts` (mã giữ chỗ, được thay bằng biến CSS).
- **Ngoại lệ `npm audit` (GHSA-238p-pmpm-9mq7, mức thấp):** đến từ `katex` 0.16 mà `micromark-extension-math` (qua `remark-math`) kéo theo. Gói này chỉ dùng phần đọc cú pháp của `remark-math`; công thức dựng bằng `katex` 0.19.1 khai trực tiếp, nên đường lỗi không được gọi. Xem lại khi `micromark-extension-math` nâng `katex`, hoặc khi được phép đổi lockfile để ép phiên bản (`overrides`).

### 25/12/2026: hình sách mẫu hết đè nhãn (Đạt)

- `fastnuclearquantum` vẽ một nhãn bước sóng dọc theo mỗi mũi tên. Hình `bohr-energy` của `fast-compute-showcase` đổi theo, nên ghi lại bản ghi biên dịch của cuốn này (chỉ bài `fast-figures-demo` đổi). Typecheck, build, test 1196/1196 đạt.
- Ngày 25/12/2026: dời khung chú giải xuống giữa mức n=1 và n=2 nên không còn che mũi tên; ghi lại bản ghi lần nữa (vẫn chỉ bài đó đổi). Test 1196/1196 đạt.
- Ngày 25/12/2026: gói `fastinorganicchemistry` khai báo căn trái cho cột thông tin phức chất; bản ghi đổi theo (chỉ thêm `align` vào dữ liệu hình). Test 1196/1196 đạt.
- Ngày 25/12/2026: sơ đồ Carnot và trường tinh thể trong sách mẫu hết đè nhãn (sửa ở `fastthermodynamics`, `fastappliedchemistry`); ghi lại bản ghi, vẫn chỉ bài `fast-figures-demo` đổi. Test 1196/1196 đạt.
- Chủ dự án xem hình và xác nhận **Đạt** ngày 25/12/2026.
- Còn mở: `npm run perf` hỏng vì thiếu thư mục `books/`.

### 24/12/2026: chuyển sang SceneIR v1 (Đạt)

- Sửa test theme chalkboard: khung bảng phấn đặt `--surface` là màu bảng; ảnh ba chế độ đọc không đổi.
- Sửa bảng phấn khó đọc: khung đặt trọn bộ biến màu của bảng, ở mọi chế độ đọc chữ nhấn màu vàng.
- SVG của `<FastFigure>` dựng bằng đúng gói sinh ra SceneIR; `FastScenePayload` theo SceneIR v1.
- Sửa hình demo, `integral-area.fig.ts`, dữ liệu thử; ghi lại bản ghi biên dịch của `fast-compute-showcase`.
- `scene-renderer` sửa lỗi vẽ sai ở nhiệt động lực học, cơ học, trường tinh thể. Đã xem 12 hình của sách mẫu và demo.

### 07/12/2026: đóng M10 lật trang
- **Đã làm:** bạn quyết để sau F1 đến F4 và đóng M10. Ghi M10.3 và M10 Đạt; không sửa mã.
- **Việc tiếp theo:** chọn việc từ dòng "Về sau".

### 07/12/2026: M10 nhóm 3, xem tổng thể lật trang (đã đánh giá, chờ bạn quyết)
- **Đã làm:** nhóm 2 ghi Đạt theo xác nhận của bạn. Đo 46 bài ở nhiều cỡ màn hình, cỡ chữ, theme: không khối bị cắt, không lộ bài khóa, chế độ Cuộn không đổi. Viết [bản đánh giá](../reviews/2026-12-07-m10-overall.md): bốn ghi nhận không chặn (in ra giấy, nạp lỗi, giật lần vẽ đầu, thanh địa chỉ điện thoại). Không sửa mã.
- **Chưa kiểm:** điện thoại thật, Firefox, Safari, trình đọc màn hình, FastDocs.
- **Việc tiếp theo:** bạn quyết sửa F1 đến F4 hay để sau, rồi xác nhận đóng M10.

### 07/12/2026: M10 nhóm 2, lật trang ăn khớp với liên kết, phím, bài khóa, gói 0.34.1 (chờ bạn kiểm)

- **Đã làm:** (1) bấm liên kết nội bộ, mục trong "Mục lục" của bài, nút "Đi tới" của ô xem nhanh, hoặc mở bài bằng địa chỉ có `#đích` thì sang đúng trang chứa đích; (2) Tab tới phần tử ở trang khác thì số trang đổi theo, trình duyệt tự cuộn làm lệch thì kéo về ranh giới trang; (3) phím mũi tên không lật trang khi đang ở hàng tab, ô nhập, thanh trượt, video, âm thanh, mô phỏng, ô xem nhanh; (4) chia lại trang khi đổi tab, mở gợi ý/lời giải/chứng minh; (5) **sửa lỗi:** màn hình khóa (`data-locked`) từng bị áp nhầm CSS lật trang. Sửa `page-turner.tsx`, `paging.ts`, `themes/paged.css`, `lesson-view.tsx`; test thêm trong `tests/paging.test.ts`. Gói 0.34.1.
- **Cách xem:** `npm run dev` ở `mdx-book`, mở http://localhost:3000/frame/calculus-models/derivative-rules, bật Lật trang, làm theo bảng 9 thao tác của "Nhóm 2" trong `plan.md`. Mở thẳng http://localhost:3000/frame/calculus-models/tangent-line#tbl-secant-slopes phải vào trang 3.
- **Đã kiểm:** `npm run check` đạt (1160 test), `npm run test:host` đạt 36 bước. Trình duyệt (AI): bấm "Đi tới" ô xem nhanh, bấm mục lục bài, mở địa chỉ có `#`, phím → trong hàng tab đổi tab mà không lật trang, phím → khi ở trình phát âm thanh không lật trang, focus tới phần tử ở trang khác (3 lần), mô phỏng/âm thanh/video nằm trọn một trang, CSS không áp vào bài khóa (kiểm bằng phần tử bài khóa dựng giả).
- **Chưa kiểm:** (1) mô phỏng chạy thật trong lật trang: khung trình duyệt AI dùng hiện khung trống cả ở chế độ Cuộn, nên chỉ kiểm được vị trí khối; (2) màn hình khóa thật của web đã đăng (demo chưa có kho đã đăng; kiểm bằng test và CSS); (3) video YouTube, 3D, phân tử; (4) điện thoại thật, Firefox, Safari. Có lúc một lần thử focus cho kết quả lệch (khi bạn thao tác cùng lúc); chạy lại 3 lần đều đúng, chưa tái hiện được.
- **Việc tiếp theo:** bạn tự kiểm nhóm 2 và xác nhận Đạt; rồi nhóm 3 (xem tổng thể, đóng mốc M10).
### 07/12/2026: M10 nhóm 1 Đạt; viết tiêu chí nhóm 2 (chờ duyệt)

- **Đã làm:** bạn xác nhận nhóm 1 Đạt. AI khảo sát rồi viết tiêu chí nhóm 2 trong `plan.md` (mục "Nhóm 2"): nhảy đúng trang, số trang khớp, không giành phím của khối khác, khối tương tác, tiến độ, bài khóa. Phát hiện: trình đọc chưa có "nhớ vị trí đang đọc", nên bỏ mục đó khỏi nhóm 2; bản in không thuộc mốc. Chưa viết mã.
- **Cách xem:** `docs/project/plan.md`, mục "M10: lật trang", "Nhóm 2".
- **Việc tiếp theo:** bạn duyệt tiêu chí nhóm 2; rồi AI làm.

### 07/12/2026: M10 nhóm 1, chế độ lật trang, gói 0.34.0 (Đạt)

- **Đã làm:** bạn duyệt M10 (L1-A chia theo chiều cao màn hình, L2 trượt ngang, L3 nút trong Tùy chọn đọc). "Tùy chọn đọc" có nhóm **Cách đọc: Cuộn / Lật trang**. Lật trang: bài chia thành trang bằng một màn hình; nút Trước/Sau, phím ← →, Page Up/Down, vuốt ngang; số trang "3 / 12"; trang cuối nút thành "Bài sau →" và sang bài kế. Đổi cỡ chữ, theme, kích thước cửa sổ, mở/gập mục lục thì chia lại trang và giữ đoạn đang đọc. Mã mới: `src/reader/page-turner.tsx`, `paging.ts`, `themes/paged.css` (ba theme nạp); sửa `preferences*.ts`, `reader-options.tsx`, `lesson-view.tsx`. Gói 0.34.0 (không phá vỡ, `FORMAT_VERSION` 11). Cập nhật `changelog.md`, `architecture.md`, `theme.md`, `host-guide.md`.
- **Cách xem:** ở `mdx-book` chạy `npm run dev`, mở http://localhost:3000 (hoặc :3100 nếu chạy `npm run dev` ở gốc Web Docs), vào bài `calculus-models` (ví dụ `/frame/calculus-models/tangent-line`), mở "Tùy chọn đọc", chọn "Lật trang"; làm theo bảng 6 thao tác ở mục "Chủ dự án tự kiểm (nhóm 1)" của M10 trong `plan.md`.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 1148 test, build), `npm run test:host` đạt 36 bước. Test mới `tests/paging.test.ts` (số trang, trang chứa điểm, phím, vuốt, tùy chọn được nhớ, CSS). AI mở trình duyệt xem: ba theme (`classic`, `modern`, `notebook`), chế độ Đêm, khung điện thoại 375px (không cuộn ngang), phím →, sang bài kế ở trang cuối, đổi cỡ chữ giữ đoạn đang đọc, quay lại "Cuộn" về như cũ.
- **Khác với tiêu chí:** khối cao hơn một màn hình cuộn dọc trong chính nó (đúng như đã nêu ở L1-A); trang có thể trống một phần cuối khi khối kế tiếp không được cắt đôi.
- **Chưa kiểm:** điện thoại thật (vuốt bằng ngón tay chỉ có test logic), Firefox, Safari; bài có hình lớn, mô phỏng, video trong chế độ lật trang chưa xem kỹ (thuộc nhóm 2); FastDocs chưa nhận gói 0.34.0 (cần `npm run sync:mdx-books`).
- **Việc tiếp theo:** bạn tự kiểm nhóm 1 và xác nhận Đạt; rồi AI viết tiêu chí chi tiết nhóm 2 (mục lục, liên kết nội bộ, tìm kiếm, nhớ vị trí, tiến độ, khối tương tác, bài khóa).
### 07/12/2026: viết tiêu chí M10 lật trang (chờ duyệt)

- **Đã làm:** bạn chọn "Lật trang" từ dòng "Về sau"; AI viết mục "M10: lật trang" trong `plan.md` (ba điều cần quyết L1, L2, L3; nhóm 1 có bảng tự kiểm). Chưa viết mã.
- **Cách xem:** mở `docs/project/plan.md`, mục "M10: lật trang".
- **Chưa kiểm:** không có mã để kiểm.
- **Việc tiếp theo:** bạn duyệt tiêu chí và chọn L1, L2, L3 (hoặc nói "đồng ý đề xuất"); rồi AI làm nhóm 1.

### 07/12/2026: tách `JS Packages` thành hai dự án ngang hàng (chờ bạn kiểm)

- **Đã làm (theo yêu cầu của bạn):** `JS Packages/JS-Compute Packages` thành `js-compute-packages`, `JS Packages/JS-Interface Packages` thành `js-interface-packages`, cả hai ngang hàng với `mdx-book`, `fastdocs`; thư mục `JS Packages` đã xóa. Kho git cũ (lịch sử, remote `JS-Packages`) đi theo `js-compute-packages` (commit `5fbfcc2`); `js-interface-packages` có kho git mới (commit `fa33690`, chưa có remote). Sửa đường dẫn trong `Remotion-Components` (`vite.config.ts`, `tsconfig.json`, `remotion.config.js`), `scripts/status.mjs` và các `AGENTS.md`, README gốc, `docs/guides/web-docs-layout.md`. Nay Web Docs có **bốn** dự án.
- **Cách xem:** `npm run status` ở gốc Web Docs: hiện đủ bốn dự án, mỗi dự án một kho git.
- **Đã kiểm:** `Remotion-Components`: kiểm kiểu (`tsc`) đạt, 149 test đạt với đường dẫn mới. `npm run status` chạy đúng.
- **Chưa kiểm:** chưa chạy `npm run check` ở gốc; chưa chạy `vite build`/`dev` của Remotion. Kho `js-compute-packages` vẫn trỏ remote cũ trên mạng, chưa push; `js-interface-packages` chưa có remote (bạn tạo khi muốn). Các tài liệu lịch sử vẫn ghi tên `JS Packages` cũ.
- **Việc tiếp theo:** chưa có bước được duyệt ("Về sau"); chủ dự án chọn.

### 07/12/2026: đăng lại sách vào FastDocs (chờ bạn kiểm)

- **Đã làm:** `book:publish` vào `../fastdocs/.published`: `block-samples`, `calculus-models`, `derivative-showcase` lên **r2** (có `--allow-remove` đúng 9 mã khối đã gỡ cùng `fast*` cũ). `calculus-intro`, `derivative` không đổi trang nào nên giữ r1.
- **Cách xem:** ở gốc Web Docs chạy `npm run dev`, mở http://localhost:3000, đăng nhập tài khoản mẫu, mở "Giải tích qua mô hình" và "Sách thử khối": không còn khối đồ thị cũ, các bài khác đọc bình thường.
- **Đã kiểm:** `book:check` cả 5 sách: "Đăng được: không mất mã nào".
- **Đã mở xem (AI, vai Admin, chạy `next dev` ở :3000 rồi tắt):** `calculus-models` bài `continuity`, `tangent-line` và `block-samples` bài `sample-figures` đọc được, hình tay vẽ hiện đúng, không có khối lỗi.
- **Chưa kiểm:** các bài còn lại của sách đăng lại; chưa thử với Supabase thật. Danh mục `/books` của FastDocs không liệt kê `calculus-models`, `block-samples` (chỉ mở được bằng địa chỉ `/read/<sách>/<bài>` với vai Admin). `fastdocs` còn thay đổi chưa commit (bạn tự commit).
- **Việc tiếp theo:** chưa có bước được duyệt ("Về sau"); chủ dự án chọn.

### 07/12/2026: FastDocs nhận mdx-books 0.33.0

- **Đã làm:** theo yêu cầu của bạn, chạy `npm run sync:mdx-books` ở gốc Web Docs: FastDocs từ 0.32.3 lên **0.33.0**; `fastdocs/vendor/` chỉ còn `mdx-books-0.33.0.tgz`. Không đổi mã của mdx-book.
- **Cách xem:** `npm run status` ở gốc Web Docs: "FastDocs đang dùng 0.33.0 ... Khớp".
- **Đã kiểm:** ở `fastdocs`: kiểm kiểu đạt, 11 file và 62 test đạt, `npm run build` đạt.
- **Chưa kiểm:** chưa mở trang FastDocs trên trình duyệt với bản mới; sách ở `fastdocs/.published` vẫn là bản đã đăng cũ (chưa đăng lại). `fastdocs` còn thay đổi chưa commit (`package.json`, `package-lock.json`, `vendor/`, `AGENTS.md`): bạn tự commit.
- **Việc tiếp theo:** chưa có bước được duyệt ("Về sau"); chủ dự án chọn.

### 07/12/2026: đóng M9

- **Đã làm:** chủ dự án xác nhận Đạt nhóm 4 và quyết đóng M9. Ghi vào `plan.md`, bản đánh giá, bảng tổng quan. Không đổi mã.
- **Chưa kiểm (chuyển sang theo dõi):** FastDocs chưa nhận 0.33.0 (cần `npm run sync:mdx-books`, hỏi bạn); sách ở `.published` chưa đăng lại; thay đổi chưa commit ở `fastdocs` (gắn 0.32.3, `AGENTS.md`) và `JS Packages` (`AGENTS.md`); `package.json`, `scripts/`, `README.md`, `AGENTS.md` ở gốc Web Docs chưa nằm trong git nào; gắn `fast*` mới là mốc riêng khi `plot`/`draw` của `JS Packages` dùng được.
- **Việc tiếp theo:** chưa có bước được duyệt ("Về sau"); chủ dự án chọn.

### 07/12/2026: M9 nhóm 4 bước 2, gỡ tích hợp `fast*` cũ khỏi mdx-book, gói 0.33.0 (chờ bạn kiểm)

- **Đã làm:** gỡ `fastcalc.js`, `fastgeo` khỏi `devDependencies`, xóa hai `.tgz` và thư mục `vendor/`; bỏ `fastcalcTheme` khỏi `FigureContext` (cùng `FASTCALC_THEME`, lời gợi ý trong `check-svg.ts`). Sách mẫu: xóa 10 file dùng `fast*` và gỡ khối tương ứng ở `block-samples`, `calculus-models`, `derivative-showcase`; chỉ sửa các câu nhắc tới khối đã gỡ (limit-idea, continuity, tangent-line, molecules-solids: "hai mô phỏng 3D" thành "một"); `block-samples/04-figures` còn hai khối `Figure` dùng một file SVG viết tay mới `line.fig.ts`; Sổ kiểm tính năng bỏ dòng B11, C3, C5. Test: xóa `solid.test.ts`; sửa `figures`, `simulation-ts`, `simulation`, `simulation-font`, `calculus-models`, `molecule`, `opening-blocks` và `examples/host-next/run-test.mjs` chỉ ở chỗ kiểm phần đã gỡ; viết lại `compile-baseline.json` cho 3 cuốn (đã loại hai khóa thừa). Tài liệu: `syntax.md`, `theme.md`, `architecture.md`, `book-lifecycle.md`, `operations.md`, `web-docs-layout.md`, `changelog.md`. Gói 0.33.0.
- **Cách xem:** `npm run dev` ở `mdx-book`; mở "Giải tích qua mô hình" (bài Phân tử và hình khối chỉ còn phân tử nước), "Sách thử khối"; `git grep -nE "fastcalc|fastgeo" -- package.json src tests books` không in dòng nào.
- **Đã kiểm:** `npm run check`: 45 file, **1130 test đạt** (trước 1135; bớt 5 test, đều chỉ kiểm phần đã gỡ: 3 test của `solid.test.ts`, 1 test "9 vai màu" ở `figures.test.ts`, 1 test fastcalc ở `simulation-ts.test.ts`; các test khác chỉ đổi số liệu); `npm run test:host` **36 bước đạt** (trước 37); mở thật trên Chrome không giao diện các bài `block-samples` (hình, mô phỏng), `calculus-models` (limit-idea, tangent-line, molecules-solids), `derivative-showcase`, `calculus-intro`: đủ khối, không lỗi; ảnh bài "Hình" và "Phân tử và hình khối" đúng. `git status` ở `JS Packages` và `fastdocs` không đổi do bước này.
- **Chưa kiểm:** FastDocs chưa nhận 0.33.0 (chưa chạy `npm run sync:mdx-books`); sách ở `.published` chưa đăng lại; `compile-baseline` đã cập nhật nên không còn đối chiếu với bản cũ; chưa đọc lại từng bài `calculus-models` xem lời văn còn trơn tru sau khi bỏ hình (xem lời văn là việc của bạn).
- **Việc tiếp theo:** bạn kiểm nhóm 4 (bước 1 và 2); đạt thì đóng M9. Sau đó hỏi bạn có chạy `npm run sync:mdx-books` để FastDocs nhận 0.33.0 và đăng lại sách không.

### 07/12/2026: M9 nhóm 4, đổi hướng thành "gỡ hẳn tích hợp `fast*` cũ" (chờ duyệt tiêu chí)

- **Đã làm:** bạn quyết gỡ hẳn tích hợp `fast*` cũ, chưa gắn mới (bạn sẽ phát triển `plot`/`draw` của `JS Packages` sau). Bạn chọn "bỏ các khối đó" cho 10 file sách mẫu. Viết tiêu chí ở `plan.md` (M9 nhóm 4 bước 2), ghi quyết định vào bản đánh giá và `web-docs-layout.md`; hủy kế hoạch `sync:fast-libs`. Chưa sửa mã, sách hay test.
- **Phát hiện khi tra:** `calculus-intro/hole.fig.ts`, `modern-sample`, `notebook-sample` đã là SVG viết tay, không dính `fast*` nên giữ; bài `block-samples/04-figures` sẽ mất cả hai hình nên giữ một khối `Figure` viết tay tối thiểu (đã ghi vào tiêu chí, bạn duyệt hoặc sửa).
- **Chưa kiểm:** chưa chạy gỡ thử; số test sau khi gỡ chưa biết (hiện 1135).
- **Việc tiếp theo:** bạn duyệt (hoặc sửa) tiêu chí bước 2; rồi AI gỡ.

### 07/12/2026: M9 nhóm 4 bước 1, đánh giá `fast*` của `JS Packages` (chờ bạn kiểm)

- **Đã làm:** nhóm 3 được xác nhận Đạt. Viết [bản đánh giá](../reviews/2026-12-07-fast-libs-migration.md) (F1 đến F8). Kết luận: bản trong `JS Packages` là bản viết lại, chưa có vẽ đồ thị hàm số (thử bằng tay chỉ ra một chấm nhãn, không có đường cong) và chưa có khối 3D như `fastgeo` 2.4.0; chưa chuyển được bằng cách thay gói. Không sửa mã, sách hay `JS Packages`; `git status` của `mdx-book` sạch ngoài tài liệu.
- **Cách xem:** mở bản đánh giá; xem ảnh so sánh nếu cần: `C:\Users\nguye\AppData\Local\Temp\fastlab\compare.png` (tạm, có thể mất).
- **Đã kiểm:** đọc `package.json`, `.d.ts`, mã nguồn của hai thư viện mới; chạy thử dựng parabol và hàm từng khúc bằng bản cũ và bản mới, chụp so sánh.
- **Chưa kiểm:** kế hoạch của `JS Packages` có thêm lớp vẽ đồ thị không; dựng thử hình lập phương; cài lại `node_modules` của `JS Packages`.
- **Việc tiếp theo:** bạn đọc đánh giá và chọn hướng (chờ lớp vẽ đồ thị ở `JS Packages`, hoặc viết lại sách mẫu, hoặc bổ sung vào `JS Packages`); rồi mới có kế hoạch sửa (phần 2).

### 07/12/2026: M9 nhóm 3, đổi quy tắc "ba dự án đều sửa được, chuyển dự án thì hỏi" (chờ bạn kiểm)

- **Đã làm:** bạn duyệt bốn thay đổi. Sửa `mdx-book/AGENTS.md` (mục 1: ba dự án đều sửa được, hỏi trước khi chỉnh dự án khác; bỏ `JS Packages` khỏi danh sách chỉ đọc; mục "Bám lộ trình": thêm dòng hỏi khi chuyển dự án, không tính là việc lặt vặt). Sửa `AGENTS.md` gốc Web Docs. Thêm cùng một quy tắc vào cuối `fastdocs/AGENTS.md` (mục 11) và `JS Packages/JS-Compute Packages/AGENTS.md`. Cập nhật `plan.md` (nhóm 3 và nhóm 4 bước 2) cho khớp.
- **Cách xem:** `git diff HEAD~1 -- AGENTS.md` ở mdx-book; mở cuối hai file `AGENTS.md` của `fastdocs` và `JS Packages`.
- **Đã kiểm:** diff ở mdx-book; `npm test` xem dòng dưới.
- **Chưa kiểm:** chưa mở phiên mới ở `fastdocs` hoặc `JS Packages` để thử AI có hỏi khi chuyển dự án. Hai kho đó có thay đổi chưa commit (`fastdocs`: cũng có thay đổi gắn mdx-books 0.32.3 từ nhóm 2; `JS Packages`: chỉ `AGENTS.md`); bạn tự commit.
- **Việc tiếp theo:** bạn kiểm nhóm 3; rồi nhóm 4 bước 1.

### 07/12/2026: M9 nhóm 3, hồ sơ gốc Web Docs (chờ bạn kiểm)

- **Đã làm:** bạn duyệt ba dòng đề xuất. Tạo `D:\Docs Business\Web Docs\AGENTS.md` (15 dòng). Sửa `AGENTS.md` của mdx-book: mục 1 thêm ngoại lệ gốc Web Docs và `fastdocs/vendor`, thêm `JS Packages` vào danh sách chỉ đọc; mục 5 làm rõ "một `package.json`" chỉ áp dụng cho `mdx-book`. Chỉ 3 dòng đổi (`git diff`).
- **Cách xem:** `git diff HEAD~1 -- AGENTS.md` ở mdx-book; đọc `README.md` và `AGENTS.md` ở gốc Web Docs.
- **Đã kiểm:** `npm test` ở mdx-book đạt (1135 test); diff `AGENTS.md` đúng ba dòng.
- **Chưa kiểm:** chưa mở phiên mới ở thư mục Web Docs để thử AI trả lời đúng lệnh `npm run dev` (bước 3 trong bảng tự kiểm, bạn làm). `AGENTS.md` và `README.md` ở gốc nằm ngoài git.
- **Việc tiếp theo:** bạn kiểm nhóm 3; rồi nhóm 4 bước 1 (đánh giá `fast*` của `JS Packages`, không sửa mã).

### 07/12/2026: M9 nhóm 1, 2 đạt; nhóm 3 viết README gốc, chờ duyệt AGENTS

- **Đã làm:** chủ dự án xác nhận Đạt nhóm 1, 2. Nhóm 3: viết `D:\Docs Business\Web Docs\README.md` (ba dự án, lệnh chung). **Chưa** tạo `AGENTS.md` gốc và **chưa** sửa `mdx-book/AGENTS.md`: plan yêu cầu bạn duyệt từng dòng trước; các dòng đề xuất đã gửi trong báo cáo.
- **Chưa kiểm:** `AGENTS.md` chưa có để thử mở phiên mới ở thư mục Web Docs.
- **Việc tiếp theo:** bạn duyệt (hoặc sửa) các dòng đề xuất; rồi tôi tạo `AGENTS.md` gốc và sửa `mdx-book/AGENTS.md`.

### 07/12/2026: M9 nhóm 2, lệnh chạy chung ở gốc Web Docs (chờ bạn kiểm)

- **Đã làm:** tạo ở gốc `D:\Docs Business\Web Docs`: `package.json` (chỉ lệnh), `scripts/` (`dev`, `sync-mdx-books`, `check`, `status`, `common`), `.gitignore` (`.sync/`). Lệnh: `npm run dev` (FastDocs cổng 3000 + mdx-book cổng 3100), `sync:mdx-books`, `check`, `status`; `dev` và `check` tự gắn mdx-books mới nhất khi mã mdx-book đổi (so dấu vân). Đã chạy `sync:mdx-books`: FastDocs từ 0.31.0 lên **0.32.3**. Ghi lệnh vào [web-docs-layout.md](../guides/web-docs-layout.md) (chuyển từ `docs/technical/` sang `docs/guides/` vì test `example-host` cấm tài liệu kỹ thuật của thư viện nhắc FastDocs; không sửa test).
- **Cách xem:** ở `D:\Docs Business\Web Docs` chạy `npm run status`, `npm run sync:mdx-books`, `npm run dev`, `npm run check` (bảng tự kiểm ở `plan.md`).
- **Đã kiểm:** `status` trước và sau khi gắn; gắn lại khi không đổi thì bỏ qua; sửa tạm một dòng trong `mdx-book/src` thì `status` báo chưa khớp, hoàn lại thì khớp (đã hoàn lại, `git status` mdx-book sạch); `dev` mở cả hai cổng, cả hai trả 200, tự tắt thì cả hai cổng được giải phóng (tắt bằng đồng hồ thử, **chưa bấm Ctrl+C thật**); `npm run check` ở gốc: mdx-book (1135 test, build) và fastdocs (kiểm kiểu, 11 file test, build) đạt.
- **Lỗi, chỗ vướng:** lần `check` đầu hỏng 1 test vì tài liệu mới nhắc FastDocs trong `docs/technical/`; đã chuyển tài liệu sang `docs/guides/`. Gốc Web Docs không phải kho git nên các file mới ở gốc chưa nằm trong git nào. Ở `fastdocs` có thay đổi chưa commit: `package.json`, `package-lock.json`, `vendor/` (xóa 0.31.0, thêm 0.32.3); bạn tự commit.
- **Chưa kiểm:** Ctrl+C thật; đăng nhập và đọc sách trên bản FastDocs 0.32.3 bằng tay; lệnh khi `npm run dev` riêng đang chiếm cổng 3000.
- **Việc tiếp theo:** bạn kiểm nhóm 2 (và xác nhận nhóm 1); rồi nhóm 3.

### 07/12/2026: M9 nhóm 4, thêm yêu cầu "mdx-book luôn dùng bản mới nhất của `JS Packages`" (chờ duyệt)

- **Đã làm:** ghi vào `plan.md` nhóm 4 bước 3: lệnh `sync:fast-libs` tự chạy trước `dev`, `check`, chỉ cho `fastgeo`, `fastcalc`; nêu hệ quả (thư viện đổi cách gọi thì sách mẫu có thể hỏng). Chưa sửa mã.
- **Việc tiếp theo:** bạn duyệt tiêu chí M9 và xác nhận nhóm 1; rồi nhóm 2.

### 07/12/2026: M9, sửa tiêu chí theo hai yêu cầu mới (chờ duyệt)

- **Đã làm:** bạn yêu cầu (1) dùng `fastgeo`, `fastcalc` của `JS Packages`, (2) FastDocs luôn dùng mdx-books mới nhất. Tra: bản trong `JS Packages` (2.0.0) là bản viết lại, không có `FastCalc`, `createWorkspace` mà mười file sách mẫu đang dùng, nên chuyển không thẳng được. Sửa `plan.md`: nhóm 2 thêm tự gắn bản mới trước `dev`, `check`; thêm nhóm 4 (đánh giá rồi mới chuyển). Cập nhật `web-docs-layout.md`. Không sửa mã.
- **Cách xem:** `plan.md`, mục "M9" (nhóm 2 và nhóm 4).
- **Đã kiểm:** đọc `package.json`, `index.d.ts` hai thư viện mới, các dòng `import` trong sách mẫu. **Chưa kiểm:** chưa thử dựng hình bằng thư viện mới.
- **Việc tiếp theo:** bạn duyệt tiêu chí đã sửa và xác nhận nhóm 1; rồi nhóm 2.

### 07/12/2026: M9 nhóm 1, khảo sát Web Docs (chờ bạn kiểm)

- **Đã làm:** bạn duyệt tiêu chí M9. Viết `docs/guides/web-docs-layout.md` (ai dùng gì của ai, phiên bản `.tgz`, cổng, lệnh, chỗ làm tay) và dòng ở `README.md`. Không sửa mã. (`docs/technical/` chưa có `README.md` mục lục nên không thêm ở đó.)
- **Cách xem:** mở `docs/guides/web-docs-layout.md`.
- **Đã kiểm:** đọc `package.json`, bên trong từng `.tgz` (tên, phiên bản), `.gitignore`, thư mục `.published`, `git status` các kho.
- **Chưa kiểm:** chưa chạy chuỗi đóng gói tay `pack:lib` đến FastDocs; chưa cài lại `JS-Compute Packages/node_modules`.
- **Phát hiện:** `fastgeo`/`fastcalc.js` ở `mdx-book/vendor/` (2.4.0, 1.0.0) không khớp `JS Packages` (2.0.0, 2.0.0, tên khác): chưa rõ nguồn; FastDocs chậm hai bản mdx-books (0.31.0 so với 0.32.3); hai web cùng cổng 3000; `verify-structure.mjs` còn tên cũ.
- **Việc tiếp theo:** bạn kiểm nhóm 1 và trả lời hai câu hỏi; rồi nhóm 2.

### 07/12/2026: chuyển `JS Packages` vào Web Docs, viết tiêu chí M9 (chờ duyệt)

- **Đã làm:** chuyển `D:\Course Business\JS Packages` thành `D:\Docs Business\Web Docs\JS Packages` nguyên trạng (git giữ nguyên, commit `17a5b7e`, không file sửa dở). Viết tiêu chí M9 trong `plan.md`. Không sửa mã. `D:\Course Business` còn lại rỗng, chưa xóa.
- **Cách xem:** `plan.md`, mục "M9: Web Docs chạy chung".
- **Đã kiểm:** thư mục đích đủ file, `git status` sạch ở `JS Packages`; `mdx-book`, `fastdocs` không nhắc đường dẫn cũ.
- **Chưa kiểm:** chưa chạy build, test. Lỗi có sẵn: `JS-Compute Packages/verify-structure.mjs` còn tìm tên cũ `fastgeo.js` (thư mục thật `fastgeo-ver-2`); chưa sửa.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí M9.

### 07/12/2026: đóng M8

- **Đã làm:** chủ dự án quyết đóng M8. Ghi vào `plan.md`, bản đánh giá và bảng tổng quan. Không đổi mã.
- **Chưa kiểm (chuyển sang theo dõi):** sách đã đăng cần đăng lại để có phông mới; nhãn `fastgeo` vẫn Georgia; điện thoại thật, Firefox, Safari, bản in, FastDocs với `notebook`. F3 đến F6 để sau.
- **Việc tiếp theo:** chưa có bước được duyệt ("Về sau"); chủ dự án chọn.

### 07/12/2026: M8 nhóm 5, F1, F2 đạt

- **Đã làm:** chủ dự án xác nhận Đạt F1, F2; ghi vào bản đánh giá và danh sách. Không đổi mã.
- **Chưa kiểm:** như mục trước (sách đã đăng, `fastgeo`, thiết bị thật).
- **Việc tiếp theo:** chủ dự án quyết đóng M8.

### 07/12/2026: M8 nhóm 5, sửa F1, F2 (chờ bạn kiểm)

- **Đã làm:** F1: `architecture.md`, `book-lifecycle.md` kể đủ ba giao diện. F2: phông khung `.sim.ts` bỏ Georgia (dùng Times New Roman); bốn mô phỏng mẫu đổi Georgia thành Times New Roman; dặn người soạn ở `syntax.md`; test mới `tests/simulation-font.test.ts`; gói 0.32.3, ghi `changelog.md`; cập nhật `compile-baseline.json` cho hai cuốn có sửa.
- **Cách xem:** `npm run dev`, mở "Giải tích qua mô hình" → "Con lắc đơn": "Chiều dài dây" đủ dấu; "Phân tử và hình khối": mô phỏng vẫn chạy. Lệnh 1 trong bản đánh giá không in dòng nào.
- **Đã kiểm:** `npm run check` (1135 test), `npm run test:host` (37 bước); mở khung mô phỏng trên Chrome thật (ảnh chụp).
- **Chưa kiểm:** sách đã đăng (phải đăng lại mới có phông mới); nhãn do `fastgeo` vẽ vẫn khai Georgia (thư viện ngoài, chỉ báo); điện thoại thật, Firefox, Safari.
- **Việc tiếp theo:** bạn xác nhận F1, F2 Đạt và quyết đóng M8.

### 03/12/2026: M8 nhóm 5, lập kế hoạch sửa F1, F2 (chờ duyệt)

- **Đã làm:** viết phần 2 của [bản đánh giá M8](../reviews/2026-12-03-m8-overall.md): F1, F2 sửa; F3 đến F6 để sau. Chưa sửa gì.
- **Cách xem:** mở bản đánh giá, mục "Kế hoạch sửa".
- **Đã kiểm:** đọc bảng ký tự các phông trên máy (Georgia thiếu 92/134 chữ cái tiếng Việt; Times New Roman đủ). **Chưa kiểm:** không chạy build, test, trình duyệt.
- **Lỗi, chỗ vướng:** `fastgeo` cũng khai Georgia cho nhãn hình; là thư viện ngoài phạm vi sửa, đã ghi trong kế hoạch.
- **Việc tiếp theo:** chủ dự án duyệt kế hoạch.

### 03/12/2026: M8 nhóm 5, xem tổng thể (chờ bạn kiểm)

- **Đã làm:** bạn duyệt tiêu chí. Viết [bản đánh giá M8](../reviews/2026-12-03-m8-overall.md): sáu phát hiện F1 đến F6. Không sửa mã hay nội dung.
- **Cách xem:** đọc bản đánh giá; `npm run dev`, đọc một cuốn bằng "Giao diện: notebook".
- **Đã kiểm:** 60 địa chỉ ở ba bề rộng, ba chế độ màu; bàn phím; trang máy chủ gửi; dò bài khóa; `npm run check` (1133 test) và `npm run test:host` (37 bước) đạt.
- **Chưa kiểm:** điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, Supabase thật, FastDocs; chữ bên trong mô phỏng không được đo.
- **Lỗi, chỗ vướng:** F1 (tài liệu ghi cũ), F2 (dấu tiếng Việt trong mô phỏng); không có lỗi chặn.
- **Việc tiếp theo:** chủ dự án quyết sửa phát hiện nào hoặc đóng M8.

### 03/12/2026: M8 nhóm 4 đạt; viết tiêu chí nhóm 5

- **Đã làm:** chủ dự án xác nhận M8 nhóm 4 **Đạt**. Viết tiêu chí nhóm 5 (xem tổng thể, đóng mốc M8) vào `plan.md`. Chỉ sửa tài liệu.
- **Cách xem:** `docs/project/plan.md`, mục "M8", "Nhóm 5".
- **Đã kiểm:** đối chiếu với tiêu chí M7 nhóm 5. **Chưa kiểm:** không chạy build, test, trình duyệt (không đổi mã).
- **Lỗi, chỗ vướng:** không có thêm.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí nhóm 5.

### 03/12/2026: M8 nhóm 4, chọn phương án 1 cho trang sách, thanh đi lại, màn hình khóa

- **Đã làm:** chủ dự án chọn **phương án 1** cho cả ba (đang dùng trong theme, nên giao diện không đổi). Gỡ trang so `/notebook-pages`.
- **Cách xem:** `npm run dev`, `calculus-models` với "Giao diện: notebook"; bảng tự kiểm ở `plan.md`, "Nhóm 4" (trừ dòng 8).
- **Đã kiểm:** `npm run check` đạt. **Chưa kiểm:** không mở lại trình duyệt (theme không đổi).
- **Lỗi, chỗ vướng:** không có thêm.
- **Việc tiếp theo:** chủ dự án tự kiểm nhóm 4; đạt thì viết tiêu chí nhóm 5 (xem tổng thể, đóng mốc).

### 03/12/2026: M8 nhóm 4, đi lại, trang sách và khối tương tác của theme `notebook` (chờ bạn kiểm, gói 0.32.2)

- **Đã làm:** bạn duyệt tiêu chí. Thêm `navigation.css`, `book.css` cho `notebook`: mục lục, tùy chọn đọc, chuyển bài, đánh dấu đã học, tìm kiếm, trang sách và bìa, trang phụ, danh sách định lý, màn hình khóa, mô phỏng, âm thanh, video; mục lục dùng riêng có khoảng đệm trên 18px. Dựng trang so `/notebook-pages` (trang sách, thanh đi lại, màn hình khóa; tạm dùng phương án 1). Không đổi cú pháp, dữ liệu, hai theme kia, quyền đọc; không thêm thư viện.
- **Cách xem:** `npm run dev`, trang `/notebook-pages`; `calculus-models` với "Giao diện: notebook". Bảng tự kiểm ở `plan.md`, "Nhóm 4". AI đã đăng `notebook-sample` vào `.published` trên máy (không vào git).
- **Đã kiểm:** `npm run check` đạt (1133 test); `npm run test:host` đạt (37 bước). Đo 29 địa chỉ (mọi trang của `calculus-models`, trang sách `notebook-sample`, `block-samples`, 6 khung so) ở 375, 768, 1280: không cuộn ngang cả trang, kể cả trang sách `calculus-models`; các liên kết, nút đo được đều cao từ 44px. Cỡ "Rất lớn" ở 375 trên 8 trang, mở cả mục lục và tùy chọn đọc: không cuộn ngang. Mở mục lục, tùy chọn đọc bằng bàn phím trên trang bài; tìm "ti le" và "tỉ lệ" ra kết quả; đánh dấu đã học thì số bài và dấu ✓ còn khi mở trang khác. Máy chủ gửi `notebook` ngay từ đầu; trang bài khóa không có nội dung bài. Xem bằng mắt: trang sách, mục lục, danh sách định lý, âm thanh, mô phỏng, video, tìm kiếm, hai kiểu màn hình khóa, trang so; trang sách `classic` vẫn như trước. Phần lớn ảnh chụp bằng trình duyệt chạy ẩn với hồ sơ tạm vì khung trình duyệt trong app bị thu nhỏ.
- **Chưa kiểm:** điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, Supabase thật, FastDocs; phím Tab đi hết ô tìm kiếm (mới gửi mẫu bằng mã); không phải mọi trang đều được xem bằng mắt ở cả ba chế độ màu.
- **Lỗi, chỗ vướng:** trong mô phỏng "Con lắc đơn", chữ "Chiều" hiện dấu huyền lệch (trình duyệt chạy ẩn): mô phỏng tự dùng phông Georgia, theme không điều khiển; file chữ đúng chuẩn. Chưa sửa vì là nội dung sách.
- **Việc tiếp theo:** chủ dự án chọn phương án ở `/notebook-pages` và tự kiểm nhóm 4.

### 03/12/2026: M8 nhóm 3 đạt; viết tiêu chí nhóm 4

- **Đã làm:** chủ dự án xác nhận M8 nhóm 3 **Đạt**. Viết tiêu chí nhóm 4 (đi lại, trang sách, khối tương tác) vào `plan.md`. Chỉ sửa tài liệu, chưa viết mã.
- **Cách xem:** `docs/project/plan.md`, mục "M8", "Nhóm 4".
- **Đã kiểm:** đối chiếu với tiêu chí M7 nhóm 4 và đánh giá tổng thể M7. **Chưa kiểm:** không chạy build, test, trình duyệt (không đổi mã).
- **Lỗi, chỗ vướng:** trang sách `calculus-models` bằng `notebook` còn cuộn ngang trên điện thoại (đã đưa vào tiêu chí nhóm 4).
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí nhóm 4.

### 03/12/2026: M8 nhóm 3, chọn phương án 1 cho khối bổ trợ và bài tập

- **Đã làm:** chủ dự án chọn **phương án 1** cho cả hai (đang dùng trong theme, nên giao diện không đổi). Gỡ trang so `/notebook-blocks`.
- **Cách xem:** `npm run dev`, bài "Khối bổ trợ", "Bài tập" của `block-samples`, "Giao diện: notebook"; còn lại theo bảng tự kiểm ở `plan.md`, "Nhóm 3" (trừ dòng 6).
- **Đã kiểm:** `npm run check` đạt. **Chưa kiểm:** không mở lại trình duyệt (theme không đổi).
- **Lỗi, chỗ vướng:** không có thêm.
- **Việc tiếp theo:** chủ dự án tự kiểm nhóm 3; đạt thì viết tiêu chí nhóm 4.

### 03/12/2026: M8 nhóm 3, khối của theme `notebook` (chờ bạn kiểm, gói 0.32.1)

- **Đã làm:** bạn duyệt tiêu chí. `notebook` có kiểu cho mọi khối nội dung, bài tập, gợi ý, lời giải, cách giải, bảng, mã, danh sách, dẫn chiếu, ô xem nhanh, tài liệu tham khảo. Dựng trang so `/notebook-blocks` (khối bổ trợ, bài tập; tạm dùng phương án 1). Không đổi cú pháp, dữ liệu, hai theme kia; không thêm thư viện.
- **Cách xem:** `npm run dev`, mở `calculus-models` hoặc `block-samples`, bấm "Giao diện: notebook"; trang `/notebook-blocks`. Bảng tự kiểm ở `plan.md`, "Nhóm 3".
- **Đã kiểm:** `npm run check` đạt; `npm run test:host` đạt (37 bước). Trình duyệt: 29 trang bài và 1 trang sách của hai cuốn ở 375, 768, 1280, cỡ "Vừa" và "Rất lớn", mọi trang bài không cuộn ngang; mở gợi ý bằng bàn phím (thấy viền tiêu điểm); ô xem nhanh hiện đúng; xem bằng mắt trang so, bảng, chứng minh, tab cách giải, đoạn mã (Đêm, Sepia, Giấy); công thức có chữ tiếng Việt trong phân số, căn, gạch trên, gạch dưới, khung, chỉ số (bằng một cuốn thử tạm, đã xóa) không đè dấu.
- **Chưa kiểm:** điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, FastDocs; không xem bằng mắt từng khối ở cả ba chế độ.
- **Lỗi, chỗ vướng:** **trang sách của `calculus-models` bằng `notebook` cuộn ngang trên điện thoại (thừa 240px)** do ảnh bìa chưa có kiểu; thuộc nhóm 4.
- **Việc tiếp theo:** chủ dự án tự kiểm và chọn hai chi tiết.

### 03/12/2026: M8 nhóm 2 đạt, viết tiêu chí nhóm 3

- **Đã làm:** chủ dự án xác nhận M8 nhóm 2 **Đạt**. Viết tiêu chí M8 nhóm 3 trong `plan.md`. Chỉ sửa tài liệu.
- **Cách xem:** `docs/project/plan.md`, mục "M8", phần "Nhóm 3".
- **Đã kiểm:** trạng thái trong hai tài liệu; không chạy lại test (không đổi mã). **Chưa kiểm:** các điều đã ghi ở mục nhóm 2 bên dưới.
- **Lỗi, chỗ vướng:** không có.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí nhóm 3.

### 03/12/2026: M8 nhóm 2, chọn đầu chương phương án 1

- **Đã làm:** chủ dự án chọn **phương án 1 "Nhãn vở"** (đang dùng trong theme, nên giao diện không đổi). Gỡ trang so `/notebook-opening`.
- **Cách xem:** `npm run dev`, `http://localhost:3000/books/notebook-sample`, bài đầu mỗi chương; còn lại theo bảng tự kiểm ở `plan.md`, "Nhóm 2" (trừ dòng 4).
- **Đã kiểm:** `npm run check` đạt. **Chưa kiểm:** không mở lại trình duyệt (theme không đổi).
- **Lỗi, chỗ vướng:** không có.
- **Việc tiếp theo:** chủ dự án tự kiểm nhóm 2; đạt thì viết tiêu chí nhóm 3.

### 03/12/2026: M8 nhóm 2, nền của theme `notebook` (chờ bạn kiểm, gói 0.32.0)

- **Đã làm:** bạn duyệt tiêu chí. `book.yaml` nhận `theme: notebook` (định dạng giữ 11). Thêm `src/reader/themes/notebook/` (giấy kẻ ô, ba chế độ, bốn cỡ chữ, cột đọc, ghi chú lề, đầu bài, công thức, năm khối đóng khung), lối vào `mdx-books/themes/notebook.css`. Patrick Hand, Nunito đi theo gói; gỡ Itim, trang `/theme-drafts` và test của nó. Cuốn mẫu `books/notebook-sample`. Web xem trước: nút "Giao diện" thêm `notebook`, trang `/notebook-opening`. Dự án mẫu và tài liệu cập nhật. Sửa ba chỗ trong test cũ vì chúng coi `notebook` là giá trị lạ và chờ câu báo lỗi cũ (nay liệt kê ba giá trị).
- **Cách xem:** `npm run dev`, mở `http://localhost:3000/books/notebook-sample` và `/notebook-opening`; bảng tự kiểm ở `plan.md`, "Nhóm 2".
- **Đã kiểm:** `npm run check` đạt; `npm run test:host` đạt (37 bước, có cuốn `notebook`). Máy chủ gửi đúng `data-style` cho cuốn `notebook`, `modern`, `classic` và khi đặt cookie xem thử. Trình duyệt: cuốn mẫu (trang sách và 4 trang) ở 320, 375, 768, 1280, 1600, hai cỡ chữ, không cuộn ngang; ghi chú ra lề từ 1280; đổi Đêm, cỡ Lớn bằng nút rồi tải lại vẫn giữ; theo dõi lúc đang nạp chỉ thấy `notebook`. Xem bằng mắt: Giấy (máy tính), Đêm (bài tập), Sepia (điện thoại, trang so đầu chương).
- **Chưa kiểm:** điện thoại thật, Firefox, Safari, bản in, FastDocs; khoảnh khắc phông đang tải (trình duyệt có thể hiện phông máy trước); không xem bằng mắt mọi trang ở mọi chế độ.
- **Lỗi, chỗ vướng:** hình trong cuốn mẫu lúc đầu vẽ đường thẳng không qua gốc tọa độ, thấy khi xem và đã sửa. Sau khi gỡ trang nháp, `npm run check` báo lỗi kiểu do file Next.js sinh cũ; `npm run build` một lần là hết.
- **Việc tiếp theo:** chủ dự án tự kiểm và chọn đầu chương.

### 03/12/2026: M8 nhóm 1 đạt (chọn N-A), viết tiêu chí nhóm 2

- **Đã làm:** chủ dự án chọn **N-A "Vở ô li"**; ghi nhóm 1 **Đạt** theo bảng chia nhóm. Viết tiêu chí M8 nhóm 2 trong `plan.md`. Chỉ sửa tài liệu.
- **Cách xem:** `docs/project/plan.md`, mục "M8", phần "Nhóm 2".
- **Đã kiểm:** trạng thái trong ba tài liệu; không chạy lại test (không đổi mã). **Chưa kiểm:** các điều đã ghi ở mục nhóm 1 bên dưới.
- **Lỗi, chỗ vướng:** không có.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí nhóm 2.

### 03/12/2026: M8 nhóm 1, ba phương án nhìn cho `notebook` (chờ bạn kiểm)

- **Đã làm:** bạn duyệt tiêu chí (N1-B, N2). Cài ba phông làm công cụ phát triển (`@fontsource/patrick-hand`, `itim`, `nunito` 5.3.0). Dựng trang `/theme-drafts`: N-A "Vở ô li", N-B "Sổ ghi chép", N-C "Giấy dán", ba chế độ màu, khung nhiều cỡ. Bài dùng để so là "Hàm liên tục" của `calculus-models`; bài này không có khối "Lưu ý" nên cuối trang ghép thêm khối đó từ bài "Ý tưởng giới hạn" (không sửa nội dung sách). Không đổi thư viện, cú pháp, dữ liệu.
- **Cách xem:** `npm run dev`, mở `http://localhost:3000/theme-drafts`. Phải thấy ba nút phương án, ba nút chế độ màu, một bài thật trong khung.
- **Đã kiểm:** test mới `tests/theme-drafts.test.ts` (tương phản từ 4,5:1 trên mọi nền, cả đường kẻ, vệt bút dạ, giấy dán; 3 phương án x 3 chế độ); `npm run check` đạt; ba phông đủ 134 chữ cái tiếng Việt có dấu và nạp được trong trình duyệt; 3 phương án x 3 chế độ ở bề rộng 375, 768, 1280 không cuộn ngang trang; xem bằng mắt một số tổ hợp (A Giấy, B Sepia, C Giấy); bài đọc thường vẫn `classic`, `modern-sample` vẫn `modern`.
- **Chưa kiểm:** chưa xem bằng mắt đủ cả 9 tổ hợp (chế độ Đêm và khung điện thoại chủ yếu kiểm bằng số đo); điện thoại thật, Firefox, Safari, bản in.
- **Lỗi, chỗ vướng:** N-B lúc đầu kẻ đều cả trang, đường kẻ cắt ngang chữ; đã đổi sang kẻ theo đoạn chữ. Sau phân số cao trong một đoạn, dòng kẻ có thể lệch nhẹ so với dòng chữ. Các khối ngoài danh sách của nhóm 1 chưa tạo kiểu.
- **Việc tiếp theo:** chủ dự án tự kiểm (bảng "Chủ dự án tự kiểm (nhóm 1)" trong `plan.md`) và chọn phương án.

### 03/12/2026: viết tiêu chí M8, theme `notebook`

- **Đã làm:** viết mục "M8: theme `notebook`" trong `plan.md` (5 nhóm; tiêu chí chi tiết cho nhóm 1; hai quyết định N1, N2). Chưa viết mã, chưa thêm thư viện.
- **Cách xem:** `docs/project/plan.md`, mục "M8".
- **Đã kiểm:** ba gói phông có trên kho npm, bản 5.3.0, OFL-1.1; hai thư mục dự án cũ không thấy trên máy. **Chưa kiểm:** bộ chữ tiếng Việt của ba phông.
- **Lỗi, chỗ vướng:** không có mẫu `so-tay` cũ.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí M8.

### 03/12/2026: lỗi chớp giao diện, F1 đạt

- **Đã làm:** chủ dự án xác nhận F1 **Đạt**; đóng [bản đánh giá](../reviews/2026-12-03-demo-design-flash.md). Chỉ sửa tài liệu.
- **Cách xem:** bản đánh giá, phần 3.
- **Đã kiểm:** trạng thái trong ba tài liệu; không chạy lại test. **Chưa kiểm:** bản build, Firefox, Safari, điện thoại thật.
- **Lỗi, chỗ vướng:** không.
- **Việc tiếp theo:** chọn việc trong dòng "Về sau" rồi viết tiêu chí.

### 03/12/2026: sửa lỗi chớp giao diện ở web xem trước (Chờ bạn kiểm)

- **Đã làm:** chủ dự án duyệt cách A. Nút "Giao diện" ghi lựa chọn vào cả cookie `mdx-demo-design`; trang trong khung đọc cookie ở máy chủ và dựng đúng giao diện ngay. Chỉ sửa web xem trước, thêm `tests/demo-design.test.ts`; thư viện và gói không đổi.
- **Cách xem:** `npm run dev`, mở bài "Con lắc đơn" của "Giải tích qua mô hình", bấm "modern", tải lại vài lần: hình đầu tiên đã là `modern`. Lựa chọn bấm từ trước khi sửa còn chớp thêm một lần.
- **Đã kiểm:** `npm run check` (967 test) đạt; đo trên trình duyệt (chi tiết ở bản đánh giá). **Chưa kiểm:** bản build, Firefox, Safari, điện thoại thật.
- **Lỗi, chỗ vướng:** không.
- **Việc tiếp theo:** chủ dự án kiểm.

### 03/12/2026: đánh giá lỗi chớp giao diện ở web xem trước

- **Đã làm:** chủ dự án báo mở ở `modern` vẫn thấy lờ mờ `classic`. Tái hiện, đo và viết [bản đánh giá kèm kế hoạch sửa](../reviews/2026-12-03-demo-design-flash.md). Chưa sửa mã.
- **Cách xem:** bản đánh giá; `npm run dev`, mở bài của một cuốn `classic`, bấm "Giao diện: modern" rồi tải lại.
- **Đã kiểm:** HTML máy chủ gửi; đo thứ tự đổi giao diện ở 7 trường hợp. **Chưa kiểm:** bản build, Firefox, Safari, điện thoại thật.
- **Lỗi, chỗ vướng:** lỗi nằm ở nút "Giao diện" của web xem trước; lượt xem tổng thể M7 không bắt được.
- **Việc tiếp theo:** chủ dự án duyệt kế hoạch sửa.

### 03/12/2026: F1 đến F3 đạt, đóng M7

- **Đã làm:** chủ dự án xác nhận F1–F3 **Đạt** và **đóng M7**. Ghi trạng thái vào bản đánh giá, `plan.md`, `progress.md`; sửa một dòng cũ ở "Hiện tại" về 78 file tài liệu (nay đã vào git). Không sửa mã.
- **Cách xem:** `docs/project/plan.md` mục 5, dòng M7; [xem tổng thể M7](../reviews/2026-12-03-m7-overall.md) phần 3.
- **Đã kiểm:** liên kết trạng thái trong ba tài liệu; không chạy lại test vì chỉ đổi tài liệu. **Chưa kiểm:** điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, Supabase thật, FastDocs.
- **Lỗi, chỗ vướng:** không. F4–F7 để sau.
- **Việc tiếp theo:** chọn việc trong dòng "Về sau" rồi viết tiêu chí.

### 03/12/2026: sửa F1 đến F3 của xem tổng thể M7 (Chờ bạn kiểm)

- **Đã làm:** chủ dự án duyệt kế hoạch. F3: `modern` thêm khoảng đệm trên 18px cho mục lục đứng riêng, thêm một test, gói 0.31.4, ghi `changelog.md` (`185e9d6`). F1, F2: sửa `host-guide.md`, `book-structure.md`, `book-lifecycle.md`, `architecture.md`, `theme.md`.
- **Cách xem:** bảng phần 2 của [xem tổng thể M7](../reviews/2026-12-03-m7-overall.md); lệnh `git grep -n "mới có phần nền" -- docs/technical/host-guide.md docs/authoring` không in dòng nào.
- **Đã kiểm:** test mới hỏng trước khi sửa, đạt sau khi sửa; `npm run check` (953 test) và `npm run test:host` (37 bước) đạt; đo trên trình duyệt: mục lục đứng riêng đệm 18px ở cả hai theme, trong thanh công cụ vẫn 0. **Chưa kiểm:** điện thoại thật, Firefox, Safari; FastDocs không đụng tới.
- **Lỗi, chỗ vướng:** không.
- **Việc tiếp theo:** chủ dự án kiểm, đọc thử một cuốn bằng `modern`, quyết đóng M7.

### 03/12/2026: lập kế hoạch sửa F1 đến F3 của xem tổng thể M7

- **Đã làm:** viết phần 2 trong [xem tổng thể M7](../reviews/2026-12-03-m7-overall.md): sửa F1, F2, F3; F4 đến F7 để sau, có lý do. Khi lập kế hoạch thấy thêm ba dòng cùng loại F2 trong `architecture.md` (227, 230, 279), đã ghi vào kế hoạch để bạn duyệt. Chưa sửa mã hay tài liệu được đánh giá.
- **Cách xem:** mở bản đánh giá, phần 2.
- **Đã kiểm:** mở lại các dòng nêu trong F1, F2 và quy tắc CSS của F3. **Chưa kiểm:** F3 chưa dựng trang để nhìn.
- **Lỗi, chỗ vướng:** không.
- **Việc tiếp theo:** chủ dự án duyệt kế hoạch và bảo bắt đầu.

### 03/12/2026: M7 nhóm 5, xem tổng thể M7 (Chờ bạn kiểm)

- **Đã làm:** chủ dự án duyệt tiêu chí nhóm 5 theo đề xuất. Viết [xem tổng thể M7](../reviews/2026-12-03-m7-overall.md) (chỉ phần 1, bảy phát hiện F1–F7). Không sửa mã hay nội dung sách.
- **Cách xem:** mở bản đánh giá; `npm run dev`, đọc cuốn `modern-sample` từ trang sách đến bài cuối; xem bài tập thì mở "Sách thử khối" ở khu xem trước và bấm "Giao diện: modern".
- **Đã kiểm:** `classic` không khác trước M7; `npm run check` (952 test) và `npm run test:host` đạt; 52 trang bằng `modern` (tràn ngang, tương phản ba chế độ màu); đi bàn phím; dò lộ một bài khóa với vai khách và lỗi kiểm quyền, có đối chứng người đã mua.
- **Chưa kiểm:** điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, Supabase thật, FastDocs; bên trong khung mô phỏng; không nhìn bằng mắt từng trang.
- **Lỗi, chỗ vướng:** không có lỗi chặn. Tài liệu còn ghi cũ về `modern` (F1, F2).
- **Việc tiếp theo:** chủ dự án đọc đánh giá, quyết sửa phát hiện nào hoặc đóng M7.

### 03/12/2026: M7 nhóm 4 đạt; viết tiêu chí M7 nhóm 5

- **Đã làm:** chủ dự án xác nhận M7 nhóm 4 **Đạt**. Viết tiêu chí nhóm 5 (xem tổng thể, đóng mốc) trong `plan.md` (**chờ duyệt**). Chưa đánh giá, chưa sửa mã.
- **Cách xem:** `docs/project/plan.md`, mục "M7", phần "Nhóm 5".
- **Đã kiểm:** chỉ sửa tài liệu, không chạy lại build và test.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí nhóm 5.

### 03/12/2026: chọn kiểu trang sách, thanh đi lại, màn hình khóa của `modern`

- **Đã làm:** chủ dự án chọn phương án 1 cho cả ba, đang dùng sẵn trong theme nên giao diện không đổi. Gỡ trang so `/modern-pages`; ghi vào `ui-choices.md`, `plan.md`.
- **Cách xem:** `npm run dev`, mở một cuốn bất kỳ, chọn "Giao diện: modern".
- **Đã kiểm:** `npm run build` và `npm run check` đạt.
- **Chưa xong:** M7 nhóm 4 vẫn chờ bạn kiểm các dòng còn lại của bảng.
- **Việc tiếp theo:** chủ dự án kiểm nhóm 4; sau đó viết tiêu chí nhóm 5.

### 03/12/2026: M7 nhóm 4, đi lại, trang sách, khối tương tác của `modern` (Chờ bạn kiểm)

- **Đã làm:** chủ dự án duyệt tiêu chí nhóm 4 theo đề xuất. Thêm `modern/navigation.css` (mục lục, tùy chọn đọc, chuyển bài, đánh dấu đã học, tìm kiếm) và `modern/book.css` (trang sách, bìa, trang phụ, danh sách định lý, màn hình khóa, mô phỏng, âm thanh, video); thêm ba biến màu. Trang so `/modern-pages` có hai phương án cho trang sách, thanh đi lại, màn hình khóa (đang dùng phương án 1). Gói 0.31.3; định dạng, cú pháp, `classic` không đổi; không thêm thư viện. Hai đợt a, b trong tiêu chí được làm liền nhau và commit chung.
- **Cách xem:** `npm run dev`, làm theo bảng "Chủ dự án tự kiểm (nhóm 4)" trong `plan.md`.
- **Đã kiểm:** `npm run check` đạt (43 file, 952 test; test mới thấy hỏng trước khi viết kiểu); `npm run test:host` đạt (37 bước). Trình duyệt: 40 trang (`block-samples`, `calculus-models`, `modern-sample`, và sách `modern-sample` đã đăng gồm tìm kiếm, bài khóa) ở bề rộng 320, 375, 768, 945, 1280 với cỡ "Vừa" và "Rất lớn", đã mở mục lục và tùy chọn đọc: không trang nào cuộn ngang; nút của thư viện cao từ 44px; mở mục lục bằng bàn phím, tiêu điểm nhìn thấy; không lỗi console ở trang cuối đã mở. Đã đăng `modern-sample` vào `.published/` trên máy (không đưa vào git) để thử.
- **Chưa kiểm:** không xem bằng mắt từng trang ở mọi màu; điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, Supabase thật, FastDocs.
- **Ghi nhận:** nút mua giả ở màn hình khóa của web xem trước vẫn nhỏ, chưa có kiểu, vì nút đó do web chèn vào, không thuộc theme.
- **Việc tiếp theo:** chủ dự án kiểm nhóm 4 và chọn ba chi tiết; sau đó viết tiêu chí nhóm 5.

### 03/12/2026: M7 nhóm 3 đạt; viết tiêu chí M7 nhóm 4

- **Đã làm:** chủ dự án xác nhận M7 nhóm 3 **Đạt**. Viết tiêu chí nhóm 4 trong `plan.md` (**chờ duyệt**). Chưa viết mã.
- **Cách xem:** `docs/project/plan.md`, mục "M7", phần "Nhóm 4".
- **Đã kiểm:** chỉ sửa tài liệu, không chạy lại build và test.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí nhóm 4.

### 03/12/2026: chọn kiểu khối bổ trợ và bài tập của `modern`

- **Đã làm:** chủ dự án chọn phương án 1 cho cả hai ("Dấu hình", "Kẻ trên dưới"), đang dùng sẵn trong theme nên giao diện không đổi. Gỡ trang so `/modern-blocks`; ghi vào `ui-choices.md`, `plan.md`.
- **Cách xem:** `npm run dev`, mở `block-samples`, bài "Khối bổ trợ" và "Bài tập", chọn "Giao diện: modern".
- **Đã kiểm:** `npm run build` và `npm run check` đạt.
- **Chưa xong:** M7 nhóm 3 vẫn chờ bạn kiểm các dòng còn lại của bảng.
- **Việc tiếp theo:** chủ dự án kiểm nhóm 3; sau đó viết tiêu chí nhóm 4.

### 03/12/2026: M7 nhóm 3, kiểu cho các khối của `modern` (Chờ bạn kiểm)

- **Đã làm:** chủ dự án duyệt tiêu chí nhóm 3 theo đề xuất. `modern` có kiểu cho mọi khối nội dung, bài tập, gợi ý, lời giải, tab cách giải, thuật toán, danh sách, bảng, đoạn mã, tài liệu tham khảo, dẫn chiếu và ô xem nhanh; thêm màu `--warn`. Trang so `/modern-blocks` có hai phương án cho khối bổ trợ và hai cho bài tập (đang dùng phương án 1). Gói 0.31.2; định dạng, cú pháp, `classic` không đổi; không thêm thư viện.
- **Cách xem:** `npm run dev`, làm theo bảng "Chủ dự án tự kiểm (nhóm 3)" trong `plan.md`.
- **Đã kiểm:** `npm run check` đạt (43 file, 873 test; test mới thấy hỏng trước khi viết kiểu); `npm run test:host` đạt (37 bước). Trình duyệt: 28 trang của `block-samples` và `calculus-models` xem bằng `modern` ở bề rộng 375, 768, 945, 1280 với cỡ "Vừa" và "Rất lớn", đã mở gợi ý, lời giải: không trang nào cuộn ngang; mở gợi ý bằng `Enter`, đổi tab bằng phím mũi tên; xem bằng mắt một số trang ở ba màu và ô xem nhanh; hai phương án ở trang so.
- **Chưa kiểm:** không xem bằng mắt từng trang ở mọi màu; độ tương phản của phương án 2 "Nền nhạt" (chỉ kiểm nếu bạn chọn); điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, FastDocs.
- **Việc tiếp theo:** chủ dự án kiểm nhóm 3 và chọn hai phương án; sau đó viết tiêu chí nhóm 4.

### 03/12/2026: M7 nhóm 2 đạt; viết tiêu chí M7 nhóm 3

- **Đã làm:** chủ dự án xác nhận M7 nhóm 2 **Đạt**. Viết tiêu chí nhóm 3 trong `plan.md` (**chờ duyệt**). Chưa viết mã.
- **Cách xem:** `docs/project/plan.md`, mục "M7", phần "Nhóm 3".
- **Đã kiểm:** chỉ sửa tài liệu, không chạy lại build và test.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí nhóm 3.

### 03/12/2026: chọn kiểu đầu chương của `modern`

- **Đã làm:** chủ dự án chọn phương án 1 "Dòng chữ" (đang dùng sẵn trong theme, giao diện không đổi). Gỡ trang so `/modern-opening`; ghi vào `ui-choices.md`, `plan.md`, `books/README.md`.
- **Cách xem:** `npm run dev`, mở bài đầu một chương của cuốn "Sách mẫu giao diện modern".
- **Đã kiểm:** `npm run build` và `npm run check` đạt.
- **Chưa xong:** M7 nhóm 2 vẫn chờ bạn kiểm các dòng còn lại của bảng.
- **Việc tiếp theo:** chủ dự án kiểm nhóm 2; sau đó viết tiêu chí nhóm 3 (khối).

### 03/12/2026: M7 nhóm 2, nền của `theme: modern` (Chờ bạn kiểm)

- **Đã làm:** chủ dự án duyệt tiêu chí theo đề xuất (T4-A, T5-A). `book.yaml` nhận `theme: modern`; `book.json`, `manifest.json` thêm trường tùy chọn `theme` (định dạng giữ 11). Theme mới `src/reader/themes/modern/`, thành phần `BookTheme`, lối vào `mdx-books/themes/modern.css`, phông Inter đi kèm gói; gói 0.31.1. Sách mẫu `books/modern-sample`. Web xem trước: nút "Giao diện", trang `/modern-opening` so hai kiểu đầu chương (đang dùng tạm phương án 1). Dự án mẫu `examples/host-next` áp giao diện theo từng cuốn. Gỡ trang nháp `/theme-drafts`, test của nó và phông Be Vietnam Pro.
- **Cách xem:** `npm run dev` ở mdx-book, làm theo bảng "Chủ dự án tự kiểm (nhóm 2)" trong `plan.md`; trang so đầu chương: `/modern-opening`.
- **Đã kiểm:** `npm run check` đạt (43 file, 826 test); `npm run test:host` đạt 37 bước, gồm bước mới "web dùng gói tự áp đúng giao diện của từng cuốn". Trình duyệt tích hợp: 4 trang của sách mẫu ở rộng 375, 768, 945, 1280 với cỡ "Vừa" và "Rất lớn" không cuộn ngang; ghi chú ra lề ở 1280; ba màu, bốn cỡ đổi và giữ sau khi tải lại; nút "Giao diện" đổi một cuốn `classic` sang `modern` và về; xem nhanh dẫn chiếu vẫn mở được (dạng thô); không lỗi console.
- **Có sửa test cũ:** `tests/example-host.test.ts` cho phép thêm lối vào `mdx-books/themes/modern.css`; `tests/package.test.ts` thêm phép kiểm CSS `modern`.
- **Chưa kiểm:** điện thoại thật, Firefox, Safari, bản in, FastDocs. Không xem bằng mắt đủ mọi trang ở mọi cỡ (phần lớn đo bằng mã).
- **Chỗ cần biết:** chiều cao chữ Việt trong công thức vẫn đo theo EB Garamond. Thử bằng một cuốn tạm (đã xóa): với Inter chữ không đè lên nét, nhưng khoảng hở dưới đường `\overline` rất hẹp. Chưa cuốn nào trong `books/` dùng chữ Việt trong công thức.
- **Sự cố khi làm:** AI xóa `demo/.next` và build trong lúc bạn đang chạy `npm run dev` ở cổng 3000 (AI không kiểm trước); Next.js báo thư mục bị xóa và tự khởi động lại hai lần, sau đó chạy bình thường. Nên tắt và chạy lại `npm run dev` một lần.
- **Việc tiếp theo:** chủ dự án kiểm nhóm 2 và chọn kiểu đầu chương; sau đó viết tiêu chí nhóm 3 (khối).

### 03/12/2026: chọn M-A, viết tiêu chí M7 nhóm 2

- **Đã làm:** ghi lựa chọn M-A "Phẳng" vào `ui-choices.md` và `plan.md`; ghi M7 nhóm 1 Đạt theo tiêu chí đã duyệt ("bạn chọn một phương án"). Viết tiêu chí nhóm 2 trong `plan.md`, có hai quyết định T4 (ghi theme vào dữ liệu), T5 (cuốn dùng để kiểm). Chưa viết mã.
- **Cách xem:** `docs/project/plan.md`, mục "M7", phần "Nhóm 2".
- **Đã kiểm:** chỉ sửa tài liệu; không chạy lại test. AI đọc mã đọc sách, đăng sách, tùy chọn đọc và quy ước phiên bản để viết. AI không biết chủ dự án đã kiểm những dòng nào của bảng nhóm 1.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí nhóm 2 và chọn T4, T5.

### 03/12/2026: M7 nhóm 1, ba phương án nhìn cho `modern` (Chờ bạn kiểm)

- **Đã làm:** chủ dự án duyệt tiêu chí M7 theo đề xuất (T1-B, T2-A, T3). Thêm hai phông `@fontsource/be-vietnam-pro` và `@fontsource/inter` 5.3.0 (giấy phép OFL, chỉ là công cụ phát triển). Dựng trang `/theme-drafts` trong web xem trước: bài "Hàm liên tục" của `calculus-models` theo M-A "Phẳng", M-B "Thẻ", M-C "Tạp chí", ba chế độ màu, bốn cỡ khung. Thư viện trong `src/`, cú pháp, định dạng dữ liệu không đổi.
- **Cách xem:** `npm run dev` ở mdx-book, mở `/theme-drafts` ở địa chỉ lệnh in ra; làm theo bảng "Chủ dự án tự kiểm (nhóm 1)" trong `plan.md`.
- **Đã kiểm:** `npm run check` đạt (43 file, 818 test), gồm test mới tính độ tương phản chữ và nền của 9 tổ hợp. Trình duyệt tích hợp: 9 tổ hợp không cuộn ngang cả trang ở rộng 375, 768, 1280; nút phương án, màu, cỡ khung đổi đúng; hai phông nạp được; cùng bài ở đường đọc thường vẫn là `classic`; không có lỗi console hay lỗi máy chủ.
- **Chưa kiểm:** điện thoại thật, Firefox, Safari, bản in. Không xem bằng mắt đủ cả 9 tổ hợp ở cả ba cỡ (đã xem một số, còn lại đo bằng mã).
- **Ghi chú:** khối ngoài danh sách nhóm 1 (hệ quả, phương pháp, bảng, mã, cạm bẫy, tổng kết...) chưa tạo kiểu. Khi xem thử, AI đổi tạm cổng trong `.claude/launch.json` rồi trả lại như cũ vì cổng 3000 đang có web FastDocs chạy.
- **Việc tiếp theo:** chủ dự án chọn phương án; sau đó viết tiêu chí M7 nhóm 2.

### 03/12/2026: viết tiêu chí M7, theme `modern`

- **Đã làm:** viết mục "M7: theme `modern`" trong `plan.md` (5 nhóm; tiêu chí chi tiết cho nhóm 1; ba quyết định T1 mẫu thiết kế, T2 ai chọn giao diện, T3 thêm phông). Chưa viết mã, chưa thêm thư viện, chưa đổi bảng lộ trình.
- **Cách xem:** `docs/project/plan.md`, mục "M7".
- **Đã kiểm:** xem mã hiện tại: `book.yaml` chỉ nhận `theme: classic`, dữ liệu sách đã đăng không ghi theme. Không thấy thư mục dự án cũ có mẫu `hien-dai` ở các đường dẫn ghi trong `AGENTS.md`.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí và chọn T1, T2, T3.

### 03/12/2026: đóng mốc M6

- **Đã làm:** chủ dự án đóng mốc M6; cập nhật `plan.md` (lộ trình, mục xem tổng thể) và file này; sửa hai dòng cũ (trạng thái "Sách kiểm thử đầy đủ" ở lộ trình, câu về dự án bên ngoài).
- **Cách xem:** mục "Hiện tại" và bảng tổng quan.
- **Đã kiểm:** chỉ sửa tài liệu.
- **Chưa được chứng minh:** đăng nhập, Supabase, thanh toán thật; điện thoại thật; Firefox, Safari.
- **Việc tiếp theo:** chủ dự án chọn mốc kế tiếp từ dòng "Về sau".

### 03/12/2026: chủ dự án xác nhận Đạt F1, F2

- **Đã làm:** ghi "Đạt" cho F1, F2 của [đánh giá xem tổng thể M6](../reviews/2026-12-03-m6-overall.md). Chưa đóng mốc M6.
- **Cách xem:** mục 2, 3 của bản đánh giá.
- **Đã kiểm:** chỉ sửa tài liệu. AI không biết chủ dự án đã kiểm những dòng nào.
- **Việc tiếp theo:** chủ dự án quyết đóng mốc M6.

### 03/12/2026: sửa F1, F2 sau xem tổng thể M6 (Chờ bạn kiểm)

- **Đã làm (chỉ ở FastDocs):** F1, đăng nhập giả chỉ còn ở bản dev (một chỗ quyết `isMockLoginEnabled`); F2, thanh phòng đọc trên điện thoại gom cỡ chữ và nền vào nút "Aa".
- **Cách xem:** bảng 7 dòng trong [kế hoạch sửa](../reviews/2026-12-03-m6-overall.md). Tắt mọi web FastDocs đang chạy trước khi `npm run build`.
- **Đã kiểm:** typecheck, 62 test, test:style, build đạt; thử bản build và bản dev thật; thanh công cụ ở 320, 375, 1280 px.
- **Chưa kiểm:** điện thoại thật, Firefox, Safari, đăng nhập Supabase thật.
- **Lỗi còn lại:** trang đọc sách cũ có cùng lỗi nút đè như F2, chưa sửa theo kế hoạch.
- **Lưu ý:** có một web FastDocs `next dev` chạy sẵn ở cổng 3000; AI không tắt. Lúc xem tổng thể AI đã build trong cùng thư mục nên web đó có thể cần khởi động lại.
- **Việc tiếp theo:** chủ dự án kiểm.

### 03/12/2026: lập kế hoạch sửa F1, F2 sau xem tổng thể M6 (chờ duyệt)

- **Đã làm:** viết phần 2, 3 của [bản đánh giá](../reviews/2026-12-03-m6-overall.md). F1 hóa ra rộng hơn: ngoài đường đổi vai còn `/auth/callback`, đăng nhập chỉ bằng email và cookie giả. Hai quyết định Q1, Q2. F3 đến F6 ghi Để sau. Chưa sửa mã.
- **Cách xem:** mục 2 của bản đánh giá.
- **Đã kiểm:** thử trên bản build của FastDocs: `/auth/callback?mockUserId=user-admin-001` và đăng nhập chỉ bằng email `admin@fastdocs.vn` đều đọc được bài khóa; dữ liệu đã trả lại. Lối cookie tự đặt chỉ đọc từ mã.
- **Việc tiếp theo:** chủ dự án duyệt Q1, Q2 và bảo bắt đầu sửa.

### 03/12/2026: xem tổng thể M6 (Chờ bạn kiểm)

- **Đã làm:** đi trọn luồng mua, duyệt, đọc, thu hồi với `calculus-models`; dò lộ bài khóa 5 cuốn (591 yêu cầu); mở các trang chính ở 3 cỡ; thử bản build; lưu [bản đánh giá](../reviews/2026-12-03-m6-overall.md) với F1 đến F6. Không sửa mã.
- **Kết quả đáng chú ý:** F1, bản build chạy chế độ `mock` (mặc định) cho bất kỳ ai tự thành Admin; F2, trên khung điện thoại nút "A-" đè nút "Tìm" ở phòng đọc.
- **Cách xem:** đọc bản đánh giá; tự kiểm theo bảng 7 dòng mục "M6: xem tổng thể" trong `plan.md` (ở bước 2 nút xác nhận là "Đúng, tôi đã chuyển tiền"; ở bước 5 bấm "Tra cứu học viên" với `hocvien@fastdocs.vn`; bước 6 làm trước bước 5, hoặc dùng vai Admin mở `/read/calculus-models/pendulum`, vì các cuốn Học viên có sẵn không có mô phỏng).
- **Đã kiểm:** FastDocs typecheck, 57 test, test:style, build đạt; mdx-book `npm run check` đạt (807 test). Dữ liệu thử đã trả lại như trước.
- **Chưa kiểm:** khung mô phỏng trong trang bài (trình duyệt của AI chặn), điện thoại thật, Firefox/Safari, Supabase, đăng nhập và thanh toán thật, trang đăng nhập, đăng ký, combo.
- **Việc tiếp theo:** chủ dự án kiểm và quyết mã nào sửa trước khi đóng M6.

### 03/12/2026: viết tiêu chí xem tổng thể M6

- **Đã làm:** viết mục "M6: xem tổng thể" trong `plan.md` (đi trọn luồng mua, dò lộ bài khóa, mở các trang chính, gộp mục chưa kiểm, lưu bản đánh giá; không sửa mã). Có một quyết định N1: đóng M6 ở mức dữ liệu giả (A, đề xuất) hay đợi Supabase thật (B).
- **Cách xem:** `docs/project/plan.md`, mục "M6: xem tổng thể".
- **Đã kiểm:** chỉ sửa tài liệu; đã xem tên nút ở trang thanh toán và quản trị của FastDocs trong mã, chưa chạy thử luồng mua.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí và chọn N1.

### 03/12/2026: chủ dự án xác nhận Đạt M6.4

- **Đã làm:** ghi "Đạt" cho M6.4; sửa các dòng cũ còn ghi M6 "tạm dừng" (mục "Hiện tại", bảng tổng quan, lộ trình trong `plan.md`).
- **Cách xem:** mục "Hiện tại" và bảng tổng quan ở file này.
- **Đã kiểm:** chỉ sửa tài liệu, không chạy lại test. AI không biết chủ dự án đã kiểm những dòng nào trong bảng M6.4.
- **Việc tiếp theo:** xem tổng thể M6, chờ chủ dự án đồng ý.

### 03/12/2026: M6.4, gộp dấu "đã học" của khách vào tài khoản (Chờ bạn kiểm)

- **Đã làm (chỉ ở FastDocs, thư viện không đổi):** người đã đăng nhập mở trang sách hoặc bài thì dấu khách của cuốn đó trong trình duyệt được gộp vào tài khoản qua đường mới `/api/mdx/progress/merge`; máy chủ kiểm từng bài, chỉ cộng thêm; chỉ xóa khỏi trình duyệt những dấu máy chủ đã nhận.
- **Cách xem:** ở thư mục fastdocs chạy `npx next dev -p 3100`, làm theo bảng M6.4 trong `plan.md`.
- **Đã kiểm:** typecheck, 57 test, test:style, build của FastDocs đạt. Dò web thật: khách gọi đường gộp nhận 401; bài khóa chưa mua và bài lạ bị bỏ qua; gộp lại không trùng; sách không có 404; dữ liệu sai 400. Trình duyệt tích hợp làm đủ dòng 1 đến 6 của bảng, đúng như mong đợi, không có lỗi console; đã dọn dấu thử.
- **Chưa kiểm:** điện thoại thật, Firefox/Safari, Supabase thật, đăng nhập thật. Gộp thất bại do mất mạng chỉ kiểm bằng test, chưa thử trên web thật.
- **Lưu ý khi kiểm:** nếu trình duyệt của bạn còn dấu khách từ lần thử M6.2, M6.3 thì lần đăng nhập Học viên đầu tiên chúng cũng được gộp, kết quả dòng 2 và 3 có thể khác bảng.
- **Việc tiếp theo:** bạn kiểm và báo Đạt hoặc nêu lỗi.

### 03/12/2026: M6.4, viết tiêu chí gộp dấu của khách

- **Đã làm:** viết mục M6.4 trong `plan.md` (hai cách gộp A tự động / B hỏi trước; chỉ cộng thêm; xóa khỏi trình duyệt sau khi gộp thành công; máy chủ kiểm từng bài). Không đổi thư viện.
- **Chưa kiểm:** chỉ đọc mã, chưa viết mã.
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí và chọn G1.

### 03/12/2026: chủ dự án xác nhận Đạt M6.3

- Chủ dự án tự kiểm bảng 7 dòng ở FastDocs và xác nhận Đạt.
- **Còn lại, chưa làm:** "Đọc tiếp" ở tab "Đang đọc" và trang chủ, gộp dấu của khách khi đăng nhập, thống kê admin, kiểm bản Supabase, Supabase thật, thanh toán thật, đưa lên mạng.
- **Việc tiếp theo:** chờ chủ dự án chọn.

### 02/12/2026: M6.3, "Đọc tiếp" ở trang sách FastDocs (Chờ bạn kiểm)

- **Đã làm:** (mdx-book) gói **0.31.0**: `mdx-books/reader` xuất thêm `StartReading`; test mở rộng; `changelog.md`; `npm run check` đạt (42 file, 807 test). (FastDocs) cài 0.31.0; hàm `getReadableChapterLessons`; thành phần `MdxStartReading`; trang sách đã đăng hiện "Bắt đầu đọc" / "Đọc thử miễn phí" / "Đọc tiếp: <bài>", sách cũ giữ nút cũ.
- **Cách xem:** ở thư mục fastdocs chạy `npx next dev -p 3100`, mở `http://localhost:3100/books/calculus-intro` (vai Học viên) và `/books/calculus-models` (vai Khách); làm bảng 7 dòng của M6.3.
- **Đã kiểm:** FastDocs `typecheck`, `test` (49, thêm 3 test mới), `test:style`, `build` đạt. Dò HTML theo vai: khách và học viên chưa mua sách `calculus-models` thấy "Đọc thử miễn phí" dẫn tới bài miễn phí đầu; học viên cuốn đã mua và admin thấy "Bắt đầu đọc"; sách cũ nút cũ. Trình duyệt: học viên đánh dấu bài 1 thì trang sách hiện "Đọc tiếp: Từ cát tuyến đến tiếp tuyến" dẫn đúng bài 2; khách đánh dấu hết ba bài miễn phí thì về "Đọc thử miễn phí", mới đánh dấu bài 1 thì "Đọc tiếp: Giới hạn của dãy số" (không bao giờ tới bài khóa). Đã xóa dấu thử.
- **Lưu ý:** khung mua hàng bên phải trang sách (`PlanSelector`) vẫn giữ liên kết "Đọc thử Chương 1 miễn phí" riêng; sách `block-samples` không có bài chính miễn phí nên khách không thấy nút.
- **Chưa kiểm:** điện thoại thật, Firefox/Safari, Supabase thật.
- **Việc tiếp theo:** bạn kiểm và báo Đạt hoặc nêu lỗi.

### 02/12/2026: M6.3, viết tiêu chí "Đọc tiếp" ở trang sách

- **Đã làm:** viết mục M6.3 trong `plan.md` (nút Bắt đầu đọc / Đọc thử miễn phí / Đọc tiếp theo dấu đã học, chỉ tính bài chính đọc được; thư viện xuất `StartReading`, gói 0.31.0).
- **Chưa kiểm:** chỉ đọc mã, chưa viết mã.
- **Việc tiếp theo:** chủ dự án duyệt hoặc sửa tiêu chí.

### 02/12/2026: chủ dự án xác nhận Đạt M6.2

- Chủ dự án tự kiểm bảng 7 dòng ở FastDocs và xác nhận Đạt.
- **Còn lại, chưa làm:** gộp dấu của khách khi đăng nhập, "Đọc tiếp" ở trang sách, tab "Đang đọc", thống kê admin, kiểm bản Supabase của hàm mới, Supabase thật, thanh toán thật, đưa lên mạng.
- **Việc tiếp theo:** chờ chủ dự án chọn.

### 02/12/2026: M6.2, nối tiến độ đọc ở FastDocs (Chờ bạn kiểm)

- **Đã làm:** (mdx-book) gói lên **0.30.0**: `mdx-books/reader` xuất thêm `DoneMark`, `DoneCount`; test mới; `changelog.md` gom cả các thay đổi tốc độ vào 0.30.0; `npm run check` đạt (42 file, 807 test). (FastDocs) cài 0.30.0; hàm mới `setLessonCompleted` ở `AppRepository` (bản máy và bản Supabase); đường `/api/mdx/progress` (GET, POST); kho tiến độ ở máy chủ cho người đăng nhập, khách dùng trình duyệt; nút "Đánh dấu đã học" cuối bài chính, ✓ và "Đã học x/y bài" ở mục lục phòng đọc.
- **Cách xem:** ở thư mục fastdocs chạy `npx next dev -p 3100`, mở `http://localhost:3100/books`, làm bảng 7 dòng của M6.2. Bài thử: `/read/calculus-intro/limit-idea` (vai Học viên), `/read/calculus-models/limit-idea` (vai Khách).
- **Đã kiểm:** FastDocs `typecheck`, `test` (46 test, có 7 test mới), `test:style`, `build` đạt. Dò HTTP: khách ghi/đọc 401; học viên ghi 200, ghi hai lần không trùng; bài lạ 404, sách lạ 404, mã dò đường 400; **bài khóa chưa mua 403**; bài free của sách chưa mua 200; admin không thấy dấu của học viên; đăng nhập lại vẫn còn; bỏ dấu được. Trình duyệt: bấm nút, tải lại vẫn "✓ Đã học"; mục lục hiện ✓ và "Đã học 1/2 bài"; trang phụ (Lời nói đầu) không có nút; khách lưu trong trình duyệt.
- **Phát hiện:** danh mục của thư viện xử lý lỗi kiểm quyền theo hướng an toàn (bài tính là khóa), nên đường lưu tiến độ khi kiểm quyền hỏng trả 403, không ghi; test ghi đúng điều này.
- **Chưa kiểm:** bản Supabase của hàm mới (chưa có Supabase thật), điện thoại thật, Firefox/Safari. **Chưa làm (ngoài M6.2):** gộp dấu của khách khi đăng nhập, "Đọc tiếp", tab "Đang đọc", thống kê admin.
- **Việc tiếp theo:** bạn kiểm và báo Đạt hoặc nêu lỗi.

### 02/12/2026: M6.2, viết tiêu chí nối tiến độ đọc

- **Đã làm:** viết mục M6.2 trong `plan.md` (nút Đánh dấu đã học, lưu máy chủ cho người đăng nhập, trình duyệt cho khách, hàm mới ở `AppRepository`, tùy chọn thêm dấu ✓ ở mục lục cần xuất hai thành phần của thư viện, bản 0.30.0).
- **Chưa kiểm:** chỉ đọc mã FastDocs và thư viện, chưa viết mã.
- **Việc tiếp theo:** chủ dự án duyệt hoặc sửa tiêu chí.

### 02/12/2026: chủ dự án xác nhận Đạt M6.1

- Chủ dự án tự kiểm bảng 7 dòng ở FastDocs (cổng 3100) và xác nhận Đạt. Lúc đầu báo lỗi do hai web cùng chạy cổng 3000 (web xem trước của mdx-book chiếm), không phải lỗi mã.
- **Còn lại, chưa làm:** tiến độ đọc cho sách đã đăng, bìa sách mẫu, Supabase thật, thanh toán thật, đưa lên mạng.
- **Việc tiếp theo:** chờ chủ dự án chọn.

### 02/12/2026: M6.1, gắn mdx-books vào FastDocs (Chờ bạn kiểm)

- **Đã làm (ở `D:\Docs Business\Web Docs\fastdocs`, commit `89917ba`):** cài `mdx-books` 0.29.0 từ `vendor/`; cổng đọc (`src/lib/mdx-books/published.ts`) với `canRead` dùng quyền mua và thiết bị có sẵn của FastDocs; trang đọc `/read/<sách>/<bài>` dùng `LessonView` và theme `classic` trong khung đọc cũ (giấy/sepia/đêm, cỡ chữ, mục lục, tìm, watermark, chặn sao chép); các đường `/api/mdx/asset|simulation|media`; tìm kiếm qua cổng; mục lục cửa hàng lấy từ sách đã đăng; `npm run seed:mdx-books` thêm 5 sách mẫu (học viên có sẵn quyền `calculus-intro`, `derivative`). 5 sách đã đăng vào `fastdocs/.published` (không vào git). Sách cũ giữ nguyên chạy nhánh cũ. Ở dự án này chỉ sửa tài liệu (`host-guide.md` mục 9, plan, progress, AGENTS mục 1).
- **Cách xem:** ở `D:\Docs Business\Web Docs\fastdocs` chạy `npm run dev`, mở `http://localhost:3000/books`. Làm theo bảng 7 dòng của M6.1 (vai Khách, Học viên, Admin bằng thanh MOCK ở góc dưới). Bài khóa để thử: `/read/calculus-models/pendulum` (khách và học viên bị khóa; admin đọc, có mô phỏng); `/read/calculus-intro/notation` (học viên đọc được, khách bị khóa).
- **Đã kiểm:** FastDocs `typecheck`, `test` (39 test, có 8 test mới của cổng), `test:style` (Editorial Spark) và `build` đều đạt. Dò HTTP ở web chạy thật: khách và học viên chưa mua nhận màn hình khóa, **HTML và dữ liệu RSC không chứa câu nào của bài khóa**, mô phỏng, ảnh, âm thanh bài khóa trả 403, tìm kiếm của khách không ra đoạn bài khóa, admin đọc được tất cả, đường dò `../` trả 404. Mở bằng trình duyệt của công cụ: bài đọc đúng theme, đổi sang Đêm được, Console không lỗi.
- **Lỗi tìm ra và đã sửa:** tiêu đề bảo mật chung của FastDocs (`next.config.ts`) ghi đè bộ tiêu đề của mô phỏng (mất `sandbox`); đã loại đường mô phỏng khỏi quy tắc chung, đã kiểm tiêu đề trả về là của thư viện.
- **Chưa kiểm / còn hạn chế:** (1) khung mô phỏng nằm trong trang bài **chưa thấy chạy** trong trình duyệt của công cụ (khung con bị chặn phía trình duyệt đó; mở thẳng địa chỉ mô phỏng thì chạy), nên cần bạn xem bằng trình duyệt thật (dòng 4 của bảng); (2) tiến độ đọc `/api/progress` chưa nối cho sách đã đăng; (3) bìa sách mẫu dùng tạm ảnh bìa có sẵn; (4) điện thoại thật, Firefox/Safari, Supabase, thanh toán thật: chưa.
- **Việc tiếp theo:** bạn kiểm và báo Đạt hoặc nêu lỗi.

### 02/12/2026: M6.1, viết tiêu chí gắn mdx-books vào FastDocs

- **Đã làm:** chủ dự án chọn "cách A" (dùng web FastDocs có sẵn, chưa Supabase, tạm dùng sách mẫu). Thay đề xuất M6 cũ (dự án mới) bằng **M6.1** trong `plan.md`; ghi ngoại lệ sửa `fastdocs` ở `AGENTS.md` mục 1.
- **Cách xem:** đọc mục "M6.1" trong `docs/project/plan.md`.
- **Đã kiểm:** chỉ đọc FastDocs (không sửa). **Chưa kiểm:** gắn được thật hay không (Next 15 so với Next 16, theme, luồng thiết bị).
- **Việc tiếp theo:** chủ dự án duyệt tiêu chí M6.1 rồi mới làm.

Mục mới nhất nằm trên. Các mục cũ giữ tên và đường dẫn file tại thời điểm ghi.

### 02/12/2026: chủ dự án xác nhận Đạt sách kiểm thử đầy đủ `calculus-models`

- **Đã làm:** chủ dự án xác nhận Đạt cả sách `books/calculus-models` (sau kế hoạch tốc độ). Ghi **Đạt** ở bảng tổng quan. Không đổi mã hay sách.
- **Việc theo dõi còn lại (không chặn):** các điều ở bảng "Việc theo dõi" phần Hiện tại, trong đó có xem khung mô phỏng nhúng trong trang bài bằng trình duyệt của bạn (trình duyệt trong ứng dụng chặn khung nhúng nên tôi chưa tự kiểm được).
- **Việc tiếp theo theo lộ trình:** M6.1 (web bán sách) đang tạm dừng, chỉ làm khi bạn bảo.

### 02/12/2026: chủ dự án xác nhận Đạt kế hoạch tốc độ trình đọc

- **Đã làm:** chủ dự án thử và báo "nhanh hơn rồi, Đạt". Ghi trạng thái **Đạt** cho S0, F1, F2, F3-B, F5, G4, G2 trong bảng tổng quan, bản đánh giá và README đánh giá. Không đổi mã. **Hiểu lời xác nhận là về kế hoạch tốc độ**, không phải về sách `calculus-models` (vẫn **Chờ bạn kiểm**, chờ bạn nói riêng).
- **Còn lại, không làm lúc này:** F4 (dữ liệu bài nhúng hai lần), G3 (đo trong trình duyệt), Q1 (nhớ ngắn hạn `current.json`) và `canReadMany`: để sau, khi có web thật hoặc web bán sách.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models` theo bảng 8 dòng trong `plan.md`.

### 02/12/2026: tốc độ trình đọc, bước G4 và G2 (hỏi quyền song song, yêu cầu nén)

- **Đã làm:** (G4) `src/server/reader-gate.ts`: `catalog` hỏi `canRead` cho các bài của một cuốn song song, tối đa 8 cùng lúc (`mapLimit`); thứ tự và kết quả giữ nguyên. Test mới `tests/reader-gate-concurrency.test.ts` (3 test): kết quả bằng đáp án tính lại độc lập, không quá 8 cuộc gọi cùng lúc, nhanh hơn một nửa thời gian nối tiếp, thứ tự bài khóa, một bài lỗi chỉ khóa bài đó. Test hỏng khi quay lại cách nối tiếp (đã thử). (G2) `docs/technical/host-guide.md` thêm mục 8 "Tốc độ" (nén, `canRead` song song, giảm số truy vấn mỗi trang, lưu đệm, nơi lưu ở xa). Ghi `changelog.md`, tiêu chí vào `plan.md`.
- **Cách xem:** `npm test` (có `reader-gate-concurrency`); mở `docs/technical/host-guide.md` mục 8.
- **Đã kiểm:** `npm run check` đạt. Test mới đo thời gian thật với `canRead` chậm 50 ms trên sách 20 bài (13 bài không miễn phí): xong dưới một nửa thời gian nối tiếp. `npm run test:host` đạt 36 bước (qua gói đã đóng, sau khi sửa cổng đọc). **Chưa kiểm:** `canRead` thật với cơ sở dữ liệu (web bán sách chưa có), Supabase thật.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models`. Kế hoạch tốc độ đã làm hết các mã đã duyệt; còn hai việc phụ thuộc điều kiện ngoài (Q1 và `canReadMany`), không làm lúc này.

### 02/12/2026: tốc độ trình đọc, bước F5 (ngừng dò khi tab ẩn)

- **Đã làm:** `demo/components/auto-refresh.tsx`: không gọi `/api/version` khi `document.hidden`; quay lại thì dò ngay một lần rồi tiếp tục mỗi giây; có cờ `inFlight` để không mở hai vòng dò cùng lúc. Chỉ đổi web xem trước. Ghi tiêu chí vào `plan.md`.
- **Cách xem:** `npm run dev`, mở một bài, chuyển sang tab khác vài chục giây: cửa sổ lệnh không còn dòng `GET /api/version` mới; quay lại, sửa một chữ trong bài và lưu: trang tự đổi.
- **Đã kiểm trong trình duyệt của ứng dụng (giả lập ẩn/hiện bằng cách đặt `document.hidden` và gửi sự kiện `visibilitychange`):** khi hiện, số dòng `GET /api/version` tăng đều (6 → 9 trong 4 giây); khi ẩn **đứng yên** (9 → 9 trong 6 giây); hiện lại thì dò ngay và tăng đều (15 → 19 trong 4 giây); sửa lỗi một câu vào bài khi đang hiện: trang tự cập nhật chứa câu mới. Đã trả file về như cũ. `npm run check` đạt (40 file, 802 test).
- **Chưa kiểm:** tab ẩn thật khi bạn chuyển tab bằng chuột (mới giả lập bằng sự kiện); trình duyệt Firefox, Safari; không có test tự động cho phần này (mã chạy trong trình duyệt, dự án chưa có công cụ chạy giao diện trong test); `npm run test:host`.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models`. Kế hoạch tốc độ còn G4 (hỏi quyền đọc song song) và G2 (ghi yêu cầu nén vào `host-guide.md`); cần bạn bảo bắt đầu.

### 02/12/2026: tốc độ trình đọc, bước F3-B (sửa lỗi tô màu mã lần đầu)

- **Đã làm:** F3 như viết không có lợi (nạp 12 ngôn ngữ chỉ khoảng 49 ms), chủ dự án chọn F3-B. **Nguyên nhân gốc của lỗi tô màu C++ đã tìm ra:** `shiki` giới hạn 500 ms cho mỗi dòng (`tokenizeTimeLimit`); lần tô đầu tiên của C++ phải dựng biểu thức chính quy mất hơn 500 ms nên dòng bị cắt dở (vì vậy còn phụ thuộc máy nhanh hay chậm). Sửa: `src/compiler/highlight-code.ts` đặt giới hạn 60 giây. Thêm test `tests/highlight-first-use.test.ts` (hỏng khi bỏ sửa, đạt khi có); test chặn lùi S0 và `disk-cache` bỏ bước "làm nóng"; ghi tiêu chí vào `plan.md`; đính chính hai giả thuyết sai (`lazyCompileLength`, "tô hai lần") ở [bản đánh giá](../reviews/2026-12-02-reading-speed.md) mục 2.7.
- **Cách xem:** mở "Hàm liên tục" trong `calculus-models` (sau khi biên dịch lại), khối C++ `return x * x * x + x - 1;`: số `1` có màu số; `npm test`.
- **Kết quả:** bản ghi `tests/support/compile-baseline.json` **không đổi** (kết quả đúng đã trùng bản ghi lấy ở trạng thái ấm); lần biên dịch đầu của cả 5 cuốn giống hệt lần sau. Với sách đã đăng trước đây: đoạn C++ đầu tiên của lần đăng có thể thiếu màu; bản đăng mới sẽ đúng. Tốc độ: **không nhanh hơn** (mục tiêu của F3 là tốc độ nhưng việc đúng là việc cần làm).
- **Đã kiểm:** `npm run check` đạt (40 file, 802 test). Một lần chạy trước đó với cách "tô hai lần" đã hỏng khi chạy cả bộ test cùng lúc, nên đã bỏ cách đó. **Chưa kiểm:** `npm run test:host`; mở trang thật trên web xem trước để nhìn màu số `1`.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models`. Kế hoạch tốc độ còn F5 (ngừng dò khi tab ẩn) và G4, G2 (hỏi quyền đọc song song, ghi yêu cầu nén vào tài liệu); cần bạn bảo bắt đầu.

### 02/12/2026: tốc độ trình đọc, bước F2 (nhớ hình và mô phỏng trên đĩa)

- **Đã làm:** thêm `src/compiler/disk-cache.ts`; `run-figure.ts` và `bundle-simulation.ts` nhớ kết quả chạy trong `.mdx-books/_cache/` (phương án A của kế hoạch). Mỗi hình vẫn chạy trong tiến trình riêng khi cần chạy. Quy tắc "không chắc thì không nhớ": không có `package-lock.json` cạnh `package.json` gần nhất, file mã có `../`, hình lỗi. `lesson.mdx` không nằm trong khóa nên sửa chữ không chạy lại hình. Test mới `tests/disk-cache.test.ts` (13 test); bộ test của dự án tắt bộ nhớ này qua `vitest.config.ts`. Lệnh `perf` thêm `--no-cache`. Ghi tiêu chí vào `plan.md`, `changelog.md`, `architecture.md`.
- **Cách xem:** `npm run perf` hai lần liên tiếp (lần 2 của `calculus-models` khoảng 0,15 đến 0,28 giây; thư mục `.mdx-books/_cache/` có 12 file); `npm run perf -- --no-cache` để so với lúc chưa nhớ.
- **Số đo (cùng máy, trước → sau):** biên dịch ấm `calculus-models` 1,1 đến 1,4 giây → 0,15 đến 0,28 giây; `block-samples` 0,66 giây → 0,045 giây; cả 5 cuốn lần 2: 2,0 giây → 0,22 đến 0,4 giây. Ở web xem trước (calculus-models/continuity): sửa `hole.fig.ts` thấy kết quả sau 0,72 giây (chỉ hình đó chạy lại), sửa chữ trong bài 0,53 giây, các lần mở lại 0,16 đến 0,23 giây.
- **Phát hiện khi làm:** trong thư mục người dùng của máy này có một file `package-lock.json` lạc chỗ (đường dẫn `C:/Users/nguye/package-lock.json`), nằm ngoài dự án. Nếu lấy "file khóa gần nhất đi lên" thì bộ nhớ tưởng đang ở trong dự án nào đó. Đã đổi quy tắc: lấy thư mục có `package.json` gần nhất và bắt buộc file khóa nằm cạnh nó (có test). File lạc đó nằm ngoài dự án nên tôi không đụng; bạn nên xem lại có cần giữ không.
- **Đã kiểm:** `npm run check` đạt (39 file, 800 test); kết quả có nhớ giống hệt không nhớ ở cả 5 cuốn (dấu vân tay). **Chưa kiểm:** `npm run test:host`; đăng sách bằng `book:publish` khi bộ nhớ có sẵn (test chỉ dùng `compileBook`); sửa file `.sim.ts`; cài lại gói thật (`npm install`) rồi xem nhớ cũ bị bỏ (test dùng file giả); máy khác hoặc Linux.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models`. Bước kế của kế hoạch tốc độ là F3 (nạp ngôn ngữ tô màu theo nhu cầu): lần mở đầu tiên sau khi bật máy chủ còn khoảng 1,5 giây là bộ tô màu mã. Lỗi tô màu mã C++ vẫn chờ bạn quyết.

### 02/12/2026: tốc độ trình đọc, bước F1 (nhớ biên dịch theo từng cuốn)

- **Đã làm:** `readLibrary` nhận thêm tham số tùy chọn `cache` (`src/compiler/read-library.ts`); web xem trước (`demo/lib/books.ts`) giữ bộ nhớ này cho trang bài, xem nhanh dẫn chiếu và trả ảnh (bỏ bộ nhớ ảnh riêng cũ). Cuốn nào có file đổi mới dựng lại; cuốn lỗi không được nhớ. Test mới `tests/library-cache.test.ts` (6 test). Ghi tiêu chí vào `plan.md` trước khi làm, ghi `changelog.md`.
- **Cách xem:** `npm run dev`, rồi `npm run perf -- --url http://localhost:3000`: cột 2 và 3 khoảng 0,1 giây. Sửa một chữ trong một bài rồi lưu: khung đổi nhanh.
- **Số đo (cùng máy, trước → sau):** mở lại một bài 2,1 đến 2,9 giây → 0,08 đến 0,25 giây (cả 5 cuốn); xem nhanh dẫn chiếu 4,4 giây → 0,04 đến 0,11 giây; sau khi sửa một bài của `derivative` mở lại 0,22 giây và mở bài cuốn khác 0,19 giây; trả file về thì bản cũ hiện lại. Lần mở đầu tiên sau khi bật máy chủ vẫn chậm (8,6 giây: biên dịch cả thư viện một lần và Next.js dựng trang).
- **Đã kiểm:** `npm run check` đạt (38 file, 787 test); test chặn lùi S0 vẫn đạt, nghĩa là kết quả biên dịch không đổi. **Chưa kiểm:** sửa file ở cuốn `calculus-models` (cuốn nặng, vẫn dựng lại cả cuốn khoảng 1 đến 1,5 giây cho tới khi làm F2); nhiều khung mở cùng lúc; `npm run test:host`; bản `build`.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models`. Bước kế của kế hoạch tốc độ là F2 (nhớ hình và mô phỏng trên đĩa), cần bạn bảo bắt đầu; lỗi tô màu mã (ghi ở mục S0) vẫn chờ bạn quyết.

### 02/12/2026: tốc độ trình đọc, bước S0 (thước đo và test chặn lùi)

- **Đã làm:** chủ dự án duyệt kế hoạch và bảo làm S0. Thêm lệnh `npm run perf` (`tests/perf/perf.ts`), dấu vân tay kết quả biên dịch (`tests/support/fingerprint.ts`), bản ghi `tests/support/compile-baseline.json` cho cả 5 cuốn và test `tests/compile-baseline.test.ts` (6 test). Ghi tiêu chí S0 vào `plan.md`, lệnh vào `docs/technical/architecture.md`. Chưa sửa mã nguồn thư viện hay web.
- **Cách xem:** `npm run perf` (bảng thời gian; lần 1 khoảng 3 đến 6 giây cho cả bộ, lần 2 khoảng 2 giây); `npm run perf -- --url http://localhost:3000` khi `npm run dev` đang chạy để đo mở bài; `npm test`.
- **Đã kiểm:** `npm run check` đạt (37 file, 781 test). Test chặn lùi được thử: thêm một câu vào bài của cuốn `derivative` thì test hỏng, trả lại thì đạt.
- **Phát hiện lỗi có sẵn (ngoài kế hoạch, chưa sửa):** tô màu mã bằng `shiki` cho kết quả **khác nhau giữa lần đầu và các lần sau** trong cùng một tiến trình. Ví dụ dòng C++ `return x * x * x + x - 1;` ở bài "Hàm liên tục" của `calculus-models`: lần đầu số `1` không được tô là số, từ lần hai thì đúng. Tái hiện bằng `highlightCode("double g(double x) { return x * x * x + x - 1; }", "cpp")` gọi hai lần. Người đọc sách đã đăng sẽ thấy chỗ bỏ sót ở **đoạn mã C++ đầu tiên** của lần đăng. Vì vậy bản ghi và test lấy ở trạng thái "ấm". Bước F3 (nạp ngôn ngữ theo nhu cầu) chạm đúng chỗ này, nên nên sửa lỗi này trước hoặc cùng F3.
- **Chưa kiểm:** `npm run test:host`; `perf -- --url` đã chạy được: mở bài 2,1 đến 2,9 giây ở cả 5 cuốn (kể cả cuốn nhỏ nhất `derivative`), khớp phát hiện F1; chưa đo bản `build`.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models`. Bước kế của kế hoạch tốc độ là F1, cần bạn bảo bắt đầu; lỗi tô màu mã nêu trên cần bạn quyết có sửa không.

### 02/12/2026: kế hoạch sửa tốc độ trình đọc

- **Đã làm:** theo yêu cầu của chủ dự án, viết phần 2 (kế hoạch sửa) của [bản đánh giá tốc độ](../reviews/2026-12-02-reading-speed.md): đo thêm bản `build` và sách đã đăng (mã G1 đến G5), ngân sách tốc độ cho cả 5 cuốn, cách xử lý từng mã (S0, F1 đến F6, G1 đến G5), một câu hỏi cần quyết (Q1) và thứ tự làm. **Chưa sửa mã nào**; kế hoạch chưa vào `plan.md`.
- **Cách xem:** mở file đánh giá, mục 2.
- **Đã kiểm:** đo `curl` trên bản `build` (sách đã đăng 16 đến 70 ms; gzip 302 KB còn 23 KB). **Chưa kiểm:** mọi cách sửa chỉ là đề xuất; chưa đo trong trình duyệt, với Supabase hay `canRead` thật.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models`. Kế hoạch tốc độ chờ bạn duyệt và bảo bắt đầu; nếu duyệt, bước đầu là S0.

### 02/12/2026: đánh giá tốc độ tải và đọc bài

- **Đã làm:** theo yêu cầu của chủ dự án, đo và lưu [bản đánh giá](../reviews/2026-12-02-reading-speed.md) (F1 đến F6). Không sửa mã. Kết luận chính: web xem trước `npm run dev` biên dịch lại cả 5 cuốn sách ở mỗi lần mở trang (3 đến 4 giây), cộng chi phí tiến trình con cho hình và mô phỏng, nạp tô màu mã, và bài nhúng dữ liệu hai lần.
- **Cách xem:** mở file đánh giá ở trên; muốn tự đo, chạy `npm run dev`, mở một bài hai lần liên tiếp và xem thời gian ở cửa sổ lệnh (dòng `GET /frame/... in 3.xs`).
- **Đã kiểm:** đo bằng `curl`, `tsx`, hồ sơ CPU. **Chưa kiểm:** tốc độ sách đã đăng, bản `build`, thời gian trong trình duyệt, web thật.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models`. Có sửa tốc độ hay không do chủ dự án quyết (kế hoạch sửa chỉ lập khi được yêu cầu).

### 02/12/2026: chuyển dự án sang `D:\Docs Business\Web Docs\mdx-book`

- **Đã làm:** chép toàn bộ dự án (gồm `.git`, trừ `node_modules` và `.next`) từ `C:\Projects\mdx-book`, chạy `npm ci` ở nơi mới. Không file nào chứa đường dẫn cũ.
- **Cách xem:** mở thư mục mới, `git log` thấy commit `0de3a2f` ở đầu, `git status` sạch.
- **Đã kiểm:** `npm run check` đạt ở vị trí mới (36 file, 775 test). **Chưa kiểm:** `npm run test:host`, `npm run dev` mở web. Bản cũ chưa xóa.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models`.

### 02/12/2026: dọn dẹp F3, F4, F6 của bản rà soát

- **Đã làm:** theo [bản rà soát](../reviews/2026-12-02-repo-tidy.md). **F3:** cuốn `calculus-models` đổi thư mục bài `03-numerical` thành `03-numerical-integration` và mã chương `practice-chapter` thành `review`; quy ước đặt tên cho sách mới ghi ở `docs/authoring/book-structure.md` mục 10 (bốn cuốn cũ giữ nguyên). **F4:** tạo [books/README.md](../../books/README.md) (5 cuốn, mục đích, test dùng, "không xóa khi chưa sửa test"); mục 10 liệt kê đủ 5 cuốn; thêm dòng ở `README.md` gốc. **F6:** `demo/AGENTS.md` vào `.gitignore`; `AGENTS.md` mục 5 liệt kê thêm `docs/guides/` và `docs/library-plans/` (chủ dự án đã duyệt).
- **Cách xem:** `npm run book:build -- books/calculus-models` (13 bài, 7 trang phụ, không lỗi); mở `books/README.md`; `git status` sau `npm run dev` không còn báo `demo/AGENTS.md`.
- **Đã kiểm:** build sách và 16 test của `calculus-models` đạt; `npm run check` xem báo cáo cuối phiên. **Chưa kiểm:** `npm run test:host`, mở web xem mục lục sau đổi tên.
- **Việc tiếp theo theo lộ trình:** chủ dự án kiểm sách `calculus-models`.

### 02/12/2026: gom tài liệu kế hoạch thư viện vào `docs/library-plans/`

- **Đã làm:** chủ dự án chọn F1 phương án A của [bản rà soát](../reviews/2026-12-02-repo-tidy.md). Chuyển 78 file (72 `PK-NN-*.md` đổi thành `pk-nn-*.md`, 5 `mdx-*-components.md` và `mdx-component-catalogue.md`, `README.md`) từ gốc `docs/` vào `docs/library-plans/`; sửa 72 liên kết giữa các file `pk-*` (tên chữ thường, bỏ đường `../../thu-vien/`); `README.md` của thư mục có đoạn giới thiệu; `README.md` gốc thêm một dòng. **Không xóa file nào; nội dung không đổi.** F3, F4, F6 chưa được duyệt nên chưa làm.
- **Cách xem:** mở `docs/`, chỉ còn thư mục (`authoring`, `guides`, `library-plans`, `project`, `reviews`, `technical`); mở `docs/library-plans/README.md`.
- **Chưa sửa được:** 5 liên kết tới tài liệu cũ không có trong dự án (`../README.md`, `../01-quy-trinh-chat-luong.md`, `../02-ha-tang-monorepo.md`, `../03-quyet-dinh-adr.md`, `../08-phan-cong-component.md`, `../10-kiem-chung-mdx.md`) và `mdx-libraries-architecture.md`; hỏng từ trước khi gom, đã ghi ở README của thư mục.
- **Tiếp theo:** bạn kiểm sách `calculus-models` (bước hiện tại); bạn duyệt F3, F4, F6 nếu muốn tiếp tục dọn.

### 02/12/2026: rà soát file thừa và tên

- **Đã làm:** theo yêu cầu của chủ dự án, rà soát và lưu [bản đánh giá](../reviews/2026-12-02-repo-tidy.md) (F1 đến F7, kèm kế hoạch sửa đề xuất, **chờ bạn duyệt**). **Chưa xóa, chưa đổi tên, chưa chuyển file nào.** Kết luận: không có file chắc chắn thừa; chỗ rối chính là 78 file kế hoạch thư viện nằm rời ở `docs/` (không phải của dự án này, chưa vào git) và năm cuốn sách thiếu chỉ dẫn mục đích.
- **Cần bạn:** quyết F1 (gom vào `docs/library-plans/` hay chuyển ra ngoài dự án) và duyệt các mã F3, F4, F6.
- **Tiếp theo:** bạn kiểm sách `calculus-models` (bước hiện tại) và trả lời kế hoạch dọn dẹp.

### 02/12/2026: giải thích cơ chế thư viện đọc thư mục sách

- **Đã làm:** theo yêu cầu của chủ dự án, thêm **mục 0 "Cơ chế"** vào [host-guide.md](../technical/host-guide.md) (hợp nhất vào file liên quan nhất): hợp đồng thư mục, ba tầng `store`, `gate`, thành phần React, ví dụ cây khối, một yêu cầu trang bài từng bước, ranh giới thư viện và web. `docs/guides/book-lifecycle.md` dẫn tới mục này. Không đổi mã, không đổi README (không thêm file).
- **Chưa kiểm:** chỉ đối chiếu với mã và ví dụ `examples/host-next`; không chạy thêm.
- **Tiếp theo:** bạn kiểm sách `calculus-models` (bước hiện tại).

### 02/12/2026: tài liệu vòng đời một cuốn sách

- **Đã làm:** theo yêu cầu của chủ dự án, viết [docs/guides/book-lifecycle.md](../guides/book-lifecycle.md) (mới, thư mục `docs/guides/` có `README.md` làm mục lục): quy trình từ soạn, xem trước, đăng lên thư mục máy và Supabase, đến người đọc, cập nhật, quay lại, sao lưu. Thêm dòng vào `README.md` gốc. Không đổi mã.
- **Ghi chú:** `AGENTS.md` mục 5 chỉ kể bốn thư mục tài liệu; `docs/guides/` do chủ dự án cho phép tạo. Nếu muốn, cập nhật `AGENTS.md` (cần bạn đồng ý).
- **Chưa kiểm:** bản tài liệu dựa vào `operations.md`, `publish-format.md`, `reader-gate.md` và những gì đã làm; không chạy lại lệnh Supabase thật.
- **Tiếp theo:** bạn kiểm sách `calculus-models` (bước hiện tại).

### 02/12/2026: sách kiểm thử đầy đủ `calculus-models`

- **Đã làm:** (1) Cuốn **"Giải tích qua mô hình"** (`books/calculus-models/`, khoảng 10.200 từ): bìa do mã tạo, 5 chương, **13 bài** (kế hoạch ghi khoảng 14; không thêm bài chỉ cho đủ số), đầu sách (Lời nói đầu, Hướng dẫn kiểm thử, Bảng ký hiệu), cuối sách (Bảng thuật ngữ, Tài liệu tham khảo 4 mục, **Sổ kiểm tính năng** 8 nhóm A đến H, 54 dòng; danh sách định lý tự lập). Dùng đủ **33 loại khối và thẻ `Ref`**, bảng thường căn cột, chú thích, mã 5 ngôn ngữ, ba hình `*.fig.ts` (`fastcalc.js`) và một ảnh PNG có `alt`, năm mô phỏng (con lắc HTML, thử tấn công, parabol `fastcalc.js`, nước `3dmol`, lập phương `fastgeo`), âm thanh, video. `book.yaml` có `subtitle`, 2 đoạn mô tả, `cover`, `preview`, `levels` riêng, `theorem-list`. **Chênh so với tiêu chí:** phần đọc thử gồm cả chương 1, Lời nói đầu, Hướng dẫn kiểm thử, Bảng ký hiệu và **Sổ kiểm tính năng** (để khách mở được sổ). (2) `tests/calculus-models.test.ts` (16 test): cấu trúc, **mọi thẻ của `BLOCKS` đều được dùng**, mã không trùng, số liệu toán tính lại bằng cách khác (sai phân đối xứng, tổng điểm giữa 100.000 đoạn, hình thang = trung bình tổng trái và phải, Simpson = (2 điểm giữa + hình thang)/3, chia đôi 60 bước, dò lưới), tìm kiếm có và không dấu, khách không lấy được chữ nào của bài khóa qua cổng, mô phỏng và âm thanh khóa, đăng và đọc lại. (3) `test:host` đăng thêm cuốn này và dò 4 bước mới (khách, 5 mô phỏng, âm thanh và video, tìm kiếm): **36 bước**. (4) `docs/authoring/book-structure.md` mục 10 liệt kê ba sách mẫu.
- **Cách xem:** `npm run book:build -- books/calculus-models`; `npm run dev`, mở trang sách "Giải tích qua mô hình", rồi trang cuối "Sổ kiểm tính năng". Đăng thử: `npm run book:publish -- books/calculus-models .published 1.0.0`, mở mục "Sách đã đăng", đổi "Khách chưa mua" và "Người đã mua".
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, **775 test**, build); `npm run test:host` đạt 36 bước. AI tự đi trên bản build (`next build` + `next start`, cổng 3300): 20 trang đọc được, **không lỗi công thức KaTeX**; trang sách, bìa, ba hình `*.fig.ts` (đã sửa hình "khuyết" ở bài 1: thêm điểm rỗng tại x = 1), ảnh PNG, **năm mô phỏng mở thẳng địa chỉ** (con lắc đo "T ≈ 2,01 s", thử tấn công ghi BỊ CHẶN, parabol, nước, lập phương), âm thanh có trình phát, video chỉ có nút, chủ đề Đêm, **"Đánh dấu đã học" (còn sau khi tải lại)**, ô xem nhanh khi bấm dẫn chiếu, tài liệu tham khảo `[1]`, danh sách định lý, khu "Sách đã đăng" với khách (nhãn Khóa đúng), 4 mức bài tập riêng.
- **Chưa kiểm:** khung mô phỏng nhúng **trong trang bài** bằng trình duyệt thật (F1 của đánh giá M5: trình duyệt trong ứng dụng chặn khung nhúng từ địa chỉ có tiêu đề bảo mật; bạn tự xem trong sách này); nghe âm thanh và phát video thật; tắt JavaScript; Firefox, Safari; điện thoại thật; ba cỡ khung và bốn cỡ chữ chỉ xem lướt; nội dung chưa chuyên gia duyệt. AI **không** đi lần lượt từng dòng của Sổ kiểm tính năng ở người đã mua (khách thì đã xem danh mục) vì không có người dùng thật; việc đó là phần bạn làm. Hình tiếp tuyến ở bài 2.1 có một chấm ở gốc tọa độ (đỉnh parabol), chưa bỏ.
- **Lỗi hoặc chỗ vướng:** gõ trực tiếp nội dung có chữ trong khối lệnh dài của bash làm hỏng lệnh (dùng công cụ ghi file thay thế); phần chạy `test:host` ban đầu chèn nhầm vị trí (sửa ngay, đã có test).
- **Tiếp theo:** bạn kiểm theo bảng 8 dòng, báo Đạt hoặc chỗ lỗi; sau đó quyết làm tiếp M6 hay việc khác.

### 02/12/2026: tạm dừng M6; viết tiêu chí sách kiểm thử đầy đủ

- Chủ dự án yêu cầu **tạm dừng web bán sách** và tạo **một cuốn sách hoàn chỉnh** để tự kiểm tra chi tiết mọi tính năng. M6 giữ nguyên tiêu chí đã viết (chưa duyệt) và được làm tiếp khi bạn bảo. Viết tiêu chí **"Sách kiểm thử đầy đủ"** vào `plan.md` (**chưa duyệt**): cuốn `calculus-models` "Giải tích qua mô hình" (5 chương, khoảng 14 bài, đầu và cuối sách, bìa), dùng đủ 33 loại khối và mọi tính năng soạn bài, sách và đọc; chương 1 đọc thử, chương 2 đến 5 khóa; trang cuối **"Sổ kiểm tính năng"** chỉ từng tính năng ở đâu và phải thấy gì; test phủ mọi khối theo `BLOCKS`; số liệu toán kiểm bằng tính toán độc lập; bốn quyết định K1 đến K4. Chưa tạo sách, chưa viết mã.
- **Cần bạn:** duyệt tiêu chí (hoặc đổi chủ đề, quy mô).
- **Tiếp theo:** chủ dự án duyệt tiêu chí.

### 02/12/2026: viết tiêu chí M6 (web bán sách)

- Chủ dự án chọn hạng mục "web bán sách" của "Về sau" và trả lời hai câu: **dự án mới, tách riêng**; **lát đầu "đọc có đăng nhập, chưa thanh toán"**. Viết mốc **M6** vào `plan.md` (**chưa duyệt**): sáu quyết định W1 đến W6 (chỗ làm; Next.js và TypeScript; Supabase Auth cho tài khoản, bản máy để kiểm; quyền theo cả cuốn; cấp quyền bằng tay; chạy trên máy, chưa triển khai), bảng 5 nhóm, tiêu chí chi tiết nhóm 1 (bảng tự kiểm 7 dòng). Dòng "Về sau" của lộ trình đổi: thanh toán tự động thành việc về sau. Chưa tạo dự án mới, chưa viết mã.
- **Cần bạn:** duyệt tiêu chí, và cho phép AI làm việc ở thư mục mới (quy tắc hiện chỉ cho sửa trong mdx-book). **Chưa kiểm được:** Supabase thật (chưa có dự án).
- **Tiếp theo:** chủ dự án duyệt tiêu chí M6 nhóm 1.

### 02/12/2026: đóng M5

- **Quyết định của chủ dự án:** xác nhận M5 nhóm 5 **Đạt** và **đóng M5**. M5.5 và M5 ghi Đạt. Dòng M5 ở lộ trình ghi **đã đóng**. Chưa quyết việc với các mã F1 đến F10 của [đánh giá M5](../reviews/2026-12-02-m5-overall.md); chưa lập kế hoạch sửa; tình trạng bản đánh giá là "Đã đánh giá".
- **Việc theo dõi mới:** F1 (xem khung nhúng trong trang bài bằng trình duyệt của bạn).
- **Tiếp theo:** chủ dự án chọn hướng từ dòng "Về sau" của lộ trình.

### 02/12/2026: M5 nhóm 4 đạt; xem tổng thể M5

- Chủ dự án xác nhận M5 nhóm 4 **Đạt** (02/12/2026, mã `89b5478`). Viết [bản đánh giá tổng thể M5](../reviews/2026-12-02-m5-overall.md) (10 ghi nhận F1 đến F10; không chặn đóng mốc; chưa có kế hoạch sửa); cập nhật danh sách ở `docs/reviews/README.md`. Không sửa mã.
- **Kết luận của bản đánh giá:** điều kiện đóng mốc đạt (mỗi loại có ví dụ trong sách mẫu và test; một đường chung `sandbox` qua cổng đọc). Đáng chú ý: **F1** khung nhúng chưa được xem trong trang bài bằng trình duyệt thật (trình duyệt trong ứng dụng chặn); **F2** mô phỏng không đổi màu theo chủ đề tối; **F4** chốt chặn thật là tiêu đề bảo mật mà web phải đặt nguyên văn; **F3** video không được cổng bảo vệ (đã biết).
- **Đã kiểm:** như các nhóm trước (`npm run check` 759 test, `npm run test:host` 32 bước); bản đánh giá đọc lại mã và nhật ký, không chạy thêm thử nghiệm mới.
- **Tiếp theo:** chủ dự án đọc bản đánh giá, quyết đóng M5; việc theo dõi F1 bạn tự xem.

### 02/12/2026: M5 nhóm 4, hình 3D bằng `fastgeo`

- **Việc bạn giao:** tự đóng gói và đưa vào `vendor/`; bạn chỉ thư mục `D:\Docs Business\Web Packages`. AI chỉ **đọc** thư mục đó (không sửa gì ở đó). Đã đóng gói **`fastgeo` 2.4.0** thành `vendor/fastgeo-2.4.0.tgz` (587 KB, 168 file; gói không khai `files` nên có cả test và tài liệu, như nguồn của nó), cài vào `devDependencies` (`file:vendor/fastgeo-2.4.0.tgz`, khóa đúng). **Chưa đóng gói** `fastgraph.js`, `faststat.js` (nhóm này chưa cần; bạn muốn thì bảo).
- **Đã làm:** hình **lập phương ABCD.EFGH** 3D xoay được trong bài "3D và phân tử": `cube.sim.ts` (kéo chuột hoặc hai thanh trượt Xoay, Nâng) và `cube-figure.ts` (dựng bằng `fastgeo`: `createFigure`, `drawSolid`, `drawPolygon` mặt cắt chéo ACGE; cạnh khuất tự nét đứt). Tài liệu: `syntax.md` (mục `fastgeo`, cách cài), `architecture.md`. Không đổi mã thư viện: gói giữ 0.29.0.
- **Đã kiểm:** `npm run check` đạt (**759 test**; thêm `tests/solid.test.ts`: mặt cắt ACGE là hình chữ nhật diện tích a²√2 tính bằng tích có hướng; nhìn từ 4 hướng bất kỳ luôn đúng **3 cạnh khuất gặp nhau ở một đỉnh** (sự thật hình học của khối lập phương) và 8 nhãn đỉnh; gom được, tự đủ, dưới 2 MB). Cỡ file gom: khoảng **200 KB**. `npm run test:host` đạt **32 bước**. **Chạy thật** (bản build, mở thẳng địa chỉ mô phỏng, Chromium của ứng dụng): thấy hình lập phương có 3 cạnh khuất nét đứt, mặt cắt ACGE tô xanh; kéo chuột đổi Xoay từ 40° lên 117° và Nâng từ 25° lên 57° (thanh trượt cập nhật theo), vẫn đúng 3 cạnh khuất; bảng điều khiển không có lỗi.
- **Nhận xét về `fastgeo`:** `package.json` khai lối vào `fastgeo/draw` trỏ tới `src/drivers/`, còn README ghi `src/draw/`: tài liệu của gói hơi lệch (không ảnh hưởng ví dụ này); AI không sửa gói. Màu nét vẽ cố định trong SVG (không dùng biến màu của theme sách), nên hình 3D không đổi màu theo chủ đề tối.
- **Chưa kiểm:** khung nhúng trong trang bài (trình duyệt trong ứng dụng chặn khung từ địa chỉ có tiêu đề); xoay bằng cảm ứng (đã viết bằng sự kiện con trỏ, chưa thử trên điện thoại); Firefox, Safari; tắt JavaScript trong trình duyệt thật; dòng 5 và 6 của bảng nhóm 4 làm bằng test, chưa chạy tay.
- **Tiếp theo:** chủ dự án kiểm bảng 9 dòng của nhóm 4 và xác nhận.

### 02/12/2026: M5 nhóm 4, phần phân tử xong; phần 3D chờ `fastgeo`

- **Quyết định của chủ dự án:** duyệt tiêu chí nhóm 4 theo đề xuất (P1 cách A `fastgeo`, P2 cách A `3dmol`, P3 chỉ vào `devDependencies`, khóa đúng phiên bản).
- **Đã làm (phần phân tử):** (1) Cài `3dmol` 3.0.0 vào `devDependencies` (khóa đúng bản; thư viện `mdx-books` không phụ thuộc vào nó; `npm install` báo cảnh báo phiên bản Node của một gói con, không ảnh hưởng). (2) Bài mới **"3D và phân tử"** (`books/block-samples/chapter-01/08-3d-molecules/`, thêm vào `chapter.yaml`): `water.sim.ts` (phân tử nước quả cầu và que, kéo chuột xoay) và `water-data.ts` (dữ liệu `.xyz` viết thẳng: O-H 0,9572 Å, góc 104,52°). (3) Không đổi mã thư viện: gói giữ 0.29.0, `FORMAT_VERSION` 11, tiêu đề bảo mật không nới. (4) Tài liệu: `syntax.md` (mục phân tử và 3D, lưu ý WebGL và giới hạn bảo mật).
- **Đã kiểm:** `npm run check` đạt (756 test; thêm `tests/molecule.test.ts`: từ dữ liệu nước, **tự tính** O-H và góc H-O-H rồi so với số thực nghiệm; gom được cùng 3Dmol.js, tự đủ, dưới 2 MB). Cỡ file gom thật: **khoảng 630 KB**. `npm run test:host` đạt **32 bước** (thêm: phân tử nước: người mua 200 kèm đủ tiêu đề bảo mật, khách 403). **Chạy thật** (bản build, mở thẳng địa chỉ mô phỏng, Chromium của ứng dụng): thấy nguyên tử oxy đỏ nối hai hiđro trắng thành hình chữ V; WebGL **chạy được** trong trình duyệt của ứng dụng; bảng điều khiển **không có lỗi**; kéo chuột đổi hướng phân tử (đã đối chiếu hai ảnh trước và sau kéo).
- **Chưa làm:** **ví dụ 3D bằng `fastgeo`**: chưa có file `.tgz` trong `vendor/`. AI không tự viết lại phần toán 3D. Bảng tự kiểm dòng 2 (hình 3D) vì vậy chưa kiểm được.
- **Chưa kiểm:** khung nhúng trong trang bài (trình duyệt trong ứng dụng chặn khung từ địa chỉ có tiêu đề, như nhóm 1); đã thử xoay bằng chuột giả lập, chưa thử cuộn phóng to; Firefox, Safari; điện thoại thật; tắt JavaScript trong trình duyệt thật.
- **Cần chủ dự án:** đóng gói `fastgeo` thành `.tgz` đặt vào `vendor/` (lệnh ở `docs/technical/architecture.md`), rồi báo tôi; hoặc bảo bỏ 3D bằng `fastgeo` (đổi P1 sang `three` hoặc để sau; cần sửa tiêu chí).
- **Tiếp theo:** khi có `fastgeo.tgz`, làm ví dụ 3D; rồi chủ dự án kiểm cả nhóm 4.

### 02/12/2026: M5 nhóm 3 đạt; viết tiêu chí M5 nhóm 4

- Chủ dự án xác nhận M5 nhóm 3 **Đạt** (02/12/2026, mã `c8e83dc`), gồm cả chỉnh dòng 7 của bảng nhóm 3. Viết tiêu chí M5 nhóm 4 vào `plan.md` (**chưa duyệt**): hai ví dụ `*.sim.ts` (phân tử nước 3D xoay được; hình 3D dựng bằng `fastgeo`), ba câu P1 đến P3 cần bạn trả lời, bảng tự kiểm 9 dòng. Chưa viết mã.
- **Khảo sát:** `fastgeo` 2.4.0 **không tìm thấy ở đâu AI truy cập được** (không có trên npm, không trong `vendor/`, thư mục mã gốc `D:\0. Web Development` không truy cập được từ máy này), nên **chưa chạy thử được**; cần bạn đóng gói `.tgz` nếu muốn dùng. Bốn `fast*` không có phần phân tử; chỉ xem thông tin npm của `3dmol`, `smiles-drawer`, `three`, `ngl`, chưa tải, chưa thử, chưa đo cỡ gom.
- **Tiếp theo:** chủ dự án trả lời P1 đến P3 và duyệt tiêu chí nhóm 4.

### 02/12/2026: M5 nhóm 3, mô phỏng viết bằng TypeScript

- **Đã làm** (tiêu chí đã duyệt, S1 cách B): (1) `src` của `Simulation` nhận `*.sim.ts`; `src/compiler/bundle-simulation.ts` gom bằng `esbuild` trong tiến trình Node riêng (20 giây, như `*.fig.ts`), mã người soạn không chạy lúc build; hợp đồng `export default function (root, context)` với `context = { colors, width, height }`; kết quả đi qua kiểm tự đủ, 2 MB, mã băm của nhóm 1. (2) Lỗi báo `tệp:dòng:cột` trong file `.sim.ts`; import địa chỉ mạng bị từ chối (esbuild mặc định để nguyên địa chỉ http, nên thêm một bộ chặn riêng); thiếu `export default`; thiếu `esbuild` báo cách cài. (3) `esbuild` 0.28.2 là `peerDependencies` **tùy chọn** (và `devDependencies`), không nằm trong `dependencies`. (4) Ví dụ `parabola.sim.ts` (ba thanh trượt a, b, c, `fastcalc.js`) trong bài "Mô phỏng" của "Sách thử khối". (5) Tài liệu: `syntax.md`, `book-structure.md`, `architecture.md`, `operations.md`, `host-guide.md`, `versioning.md`, `changelog.md`. Gói **0.29.0** (không phá vỡ; `FORMAT_VERSION` giữ 11).
- **Đã kiểm:** `npm run check` đạt (754 test; thêm 12 test ở `tests/simulation-ts.test.ts`: một HTML tự đủ, mã băm tính lại bằng `node:crypto`, gom hai lần cho cùng file, `</script` không phá trang, 6 loại lỗi có `tệp:dòng:cột` đúng, quá 2 MB, thiếu esbuild; sửa 2 test cũ đếm mô phỏng và khai báo gói). **`npm run test:host` đạt 31 bước** (thêm: người mua lấy được mô phỏng đã gom, 130 KB). **Chạy thật bằng `next build` + `next start`:** mở thẳng địa chỉ mô phỏng parabol (Chromium của ứng dụng): có 3 thanh trượt, 1 đồ thị. Đặt a = 1, b = 0, c = 0: công thức hiện "y = 1x² + 0x + 0"; đo trên SVG (18,898 điểm/đơn vị cả hai trục): điểm cách đỉnh 0,633 đơn vị có độ cao 0,4005 (= 0,633², đúng y = x²), tỉ số độ cao tại 2 lần khoảng cách là **4,000**; điểm (2, 4) nằm trên đường này. Cỡ file gom: **khoảng 130 KB** (nhỏ hơn nhiều giới hạn 2 MB). Đăng hai lần: cùng tên file mô phỏng ở hai bản.
- **Điều cần bạn đồng ý (dòng 7 của bảng):** tiêu chí đề xuất viết "đăng lần hai báo không có gì đổi", nhưng lệnh đăng từ M3 **luôn tạo bản mới**. Tôi sửa dòng 7 thành "cùng tên file (cùng mã băm) ở cả hai bản" và ghi chú trong plan.md; chờ bạn đồng ý (hoặc bảo giữ nguyên, khi đó đây là việc mới ngoài nhóm này).
- **Chưa kiểm:** khung nhúng trong trang bài (trình duyệt trong ứng dụng chặn nạp khung từ địa chỉ có tiêu đề, như nhóm 1; mô phỏng kiểm khi mở thẳng); Firefox, Safari; điện thoại thật; tắt JavaScript trong trình duyệt thật; dòng 5 (bốn lỗi) kiểm bằng test, chưa chạy tay qua lệnh `build` trên bản sao sách; dòng 6 (sửa số rồi tải lại ở web xem trước) chưa làm tay; chưa dùng `esbuild` ở máy chưa cài nó (chỉ test bằng thư mục ngoài dự án).
- **Tiếp theo:** chủ dự án xác nhận; rồi viết tiêu chí nhóm 4 (3D và cấu tạo phân tử).

### 02/12/2026: M5 nhóm 2 đạt; viết tiêu chí M5 nhóm 3

- Chủ dự án xác nhận M5 nhóm 2 **Đạt** (02/12/2026, mã `065ea87`). Viết tiêu chí M5 nhóm 3 vào `plan.md` (**chưa duyệt**): `src` của thẻ `Simulation` nhận `*.sim.ts`, gom bằng `esbuild` thành một HTML tự đủ (tiến trình riêng, 20 giây, mã người soạn không chạy lúc build), hợp đồng `export default function (root, context)`, giữ `FORMAT_VERSION` 11, ví dụ parabol ba thanh trượt dùng `fastcalc.js`, bảng tự kiểm 11 dòng, gói 0.29.0. Sáu quyết định S1 đến S6; S1 (thêm `esbuild` làm thư viện, cách A hay B) cần chủ dự án duyệt theo D3. Sửa chỗ đặt nhầm tiêu đề "M3b" trong plan.md (nằm xen giữa nhóm 2). Khảo sát: `esbuild` 0.28.2 đã có sẵn trong cây gói; `fastcalc.js` dist khoảng 1,1 MB cả file bản đồ. Chưa viết mã.
- **Chưa biết:** cỡ thật của mô phỏng sau khi gom `fastcalc.js` (sẽ đo khi làm; quá 2 MB thì dừng và hỏi).
- **Tiếp theo:** chủ dự án duyệt tiêu chí nhóm 3.

### 02/12/2026: M5 nhóm 2, âm thanh và video

- **Đã làm:** (1) Thẻ **`Audio`** (`src`, `title`, `description`, bản ghi lời ở phần bên trong, `id`): file `.mp3`/`.m4a`/`.ogg`/`.wav` kiểm **cả nội dung** (WAV: `RIFF...WAVE`; Ogg: `OggS`; M4A: `ftyp`; MP3: `ID3` hoặc khung đồng bộ), tối đa 10 MB (cảnh báo trên 3 MB), tên theo mã băm, tài sản `media/<id bài>/<mã>.<đuôi>`. (2) Thẻ **`Video`** (`provider` là `youtube` hoặc `vimeo`, `video`, `title`, `description`, `start`, `id`): chỉ nhận mã đúng dạng, địa chỉ do thư viện dựng. (3) Trình đọc: `AudioView` (`<audio controls preload="none">`, mô tả, bản ghi lời trong mục gập), `VideoView` + `VideoPlayer`; `LessonView` nhận `mediaUrl`. (4) Cổng đọc **`gate.media`** (việc thứ bảy) và trong `mdx-books/core`: `parseByteRange`, `serveRange` (200, 206, 416), `mediaHeaders`, `videoEmbedUrl`, `videoWatchUrl`... (5) Đăng (`media/...`), chỉ mục tìm kiếm (tên, mô tả, bản ghi lời), mã khối giữ ổn định. `FORMAT_VERSION` lên **11**. (6) Đường trả âm thanh có Range ở web xem trước (nguồn soạn và khu "Sách đã đăng") và `examples/host-next`. (7) Ví dụ "Sách thử khối", bài **"Âm thanh và video"**: âm thuần 440 Hz (16 KB, do mã tạo), video YouTube `WUvTyaaNkzM` (3Blue1Brown, "Essence of calculus"; mã đối chiếu bằng tìm kiếm trên glasp.co và abakcus.com, **chưa mở thẳng YouTube**). (8) Tài liệu: `syntax.md`, `book-structure.md`, `publish-format.md`, `reader-gate.md` (mục 2c), `host-guide.md`, `changelog.md`, `architecture.md`. Gói 0.28.0 (**phá vỡ**: `FORMAT_VERSION` 11).
- **Hai điều phát hiện khi chạy thật và đã sửa:** (a) **Khung video đặt sẵn trong `<details>` đóng VẪN bị Chromium tải**: mở trang đã gửi yêu cầu tới YouTube, trái cam kết V2. Đã đổi: khung chỉ được dựng khi bấm "Xem video" (`VideoPlayer`, thành phần `"use client"`); đóng lại thì gỡ khung. **Thay đổi so với tiêu chí đã duyệt:** khi tắt JavaScript mục "Xem video" **không có khung** (hiện câu "Cần bật JavaScript..."), người đọc dùng liên kết "Xem trên YouTube" luôn có bên dưới; tôi ưu tiên cam kết "không gửi gì khi chỉ đọc". (b) Máy chủ Next.js **tự nén gzip** phản hồi âm thanh, làm mất `Content-Length` và (với 206) sai `Content-Range`: `test:host` bắt được. Đã thêm `no-transform` vào `Cache-Control` của `mediaHeaders` và ghi vào tài liệu cho web.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 742 test, build; thêm 27 test ở `tests/media.test.ts`: file âm thanh dựng đúng đặc tả và file đổi đuôi bị từ chối, 16 trường hợp lỗi biên dịch có `tệp:dòng:cột`, địa chỉ video đúng từng ký tự và mã sai dạng bị từ chối, `parseByteRange`/`serveRange` (hợp lệ, một đầu, hậu tố, vượt cỡ, sai dạng, nhiều khoảng), hiển thị (mặc định không có khung, khi mở có đúng `sandbox` và không token nguy hiểm), cổng (quyền, tên lạ, `canRead` lỗi), đăng, tìm kiếm). **`npm run test:host` đạt 30 bước** trên dự án tách biệt thật, thêm 5 bước: người mua: `<audio controls preload="none">`, video trong `<details>` đóng và **chưa có `<iframe>` nào**; khách: không có mã video, không có `<audio>` (HTML và dữ liệu RSC), địa chỉ âm thanh trả 403; người mua: 200 `audio/wav` đủ tiêu đề, `Range: bytes=0-99` trả **206 đúng 100 byte** với `Content-Range`, `bytes=-50` trả 50 byte cuối, vượt cỡ trả **416**; đường dò lạ báo không có.
- **AI tự chạy bảng 9 dòng:** **dòng 1** trên bản chạy thật của web xem trước (Chromium của ứng dụng): `<audio>` có `controls` và `preload="none"`, tải metadata ra **1 giây**, tua tới 0,5 giây được; (chưa nghe được tiếng: không có loa); **dòng 2** trước khi bấm: **0 `<iframe>`, 0 yêu cầu tới YouTube**; bấm: khung hiện với `src=https://www.youtube-nocookie.com/embed/WUvTyaaNkzM?rel=0&start=75`, `sandbox="allow-scripts allow-same-origin allow-presentation"`, `referrerpolicy="strict-origin-when-cross-origin"`, `allow="fullscreen; picture-in-picture"`, `title` đúng; đóng lại: khung bị gỡ; **dòng 3** như dòng 2 (không `allow-top-navigation`); **dòng 4** tắt JavaScript: mô tả, bản ghi lời và liên kết dự phòng có (HTML do máy chủ dựng); mục "Xem video" **không có khung** (xem thay đổi); **dòng 5** bốn lỗi biên dịch bằng lệnh thật: "Âm thanh ./tone.wav: nội dung không phải file WAV (đuôi .wav không khớp nội dung)"; `provider "dailymotion" chưa được hỗ trợ. Chỉ nhận: youtube, vimeo`; `video "https://evil.example/x" sai dạng: mã YouTube gồm đúng 11 ký tự...`; `start phải là số nguyên giây từ 0 đến 86399`; **dòng 6** ở `test:host`; **dòng 7** ở `test:host` (206 và 416); **dòng 8, 9** đạt.
- **Chưa kiểm:** **phát video YouTube thật** (cần mạng và trình duyệt của bạn; trình duyệt trong ứng dụng không phải chỗ thử đáng tin ở nhóm này; và `allow-same-origin` ở khung YouTube chỉ đã kiểm về thuộc tính, chưa thấy video phát); nghe âm thanh thật (chưa có loa); mã video `WUvTyaaNkzM` chưa mở thẳng trên YouTube; Firefox, Safari; điện thoại thật; tắt JavaScript trong cài đặt trình duyệt thật.
- **Ghi chú:** web xem trước ở chế độ phát triển (`npm run dev`) trong trình duyệt của ứng dụng bị tải lại liên tục sau khi thêm thành phần `"use client"` (HMR), nên kiểm tương tác bằng bản build thật (`next build` rồi `next start`); không ảnh hưởng người dùng thư viện.
- **Tiếp theo:** chủ dự án nghe âm thanh, bấm xem video bằng trình duyệt của mình và xác nhận; rồi viết tiêu chí nhóm 3.
### 02/12/2026: M5 nhóm 1 đạt; viết tiêu chí M5 nhóm 2

- Chủ dự án xác nhận M5 nhóm 1 **Đạt** (02/12/2026). Viết tiêu chí M5 nhóm 2 (âm thanh và video) vào `plan.md` (**chưa duyệt**): thẻ `Audio` (tự lưu, qua cổng đọc, Range) và `Video` (nhúng YouTube hoặc Vimeo, tải khi bấm xem), bốn quyết định V1 đến V4, `FORMAT_VERSION` 11. Chưa viết mã.
- **Tiếp theo:** chủ dự án duyệt tiêu chí nhóm 2.

### 02/12/2026: M5 nhóm 1, mô phỏng trong khung cách ly

- **Đã làm:** (1) Thẻ **`Simulation`** (`src`, `title`, `description`, `height`, `id`): compiler đọc file `.html` tự đủ (tối đa 2 MB; thuộc tính `src`/`href`/`action`/`srcset`..., `url()` và `@import` chỉ được trỏ tới `data:`, `blob:`, `#`; không `<base>`), đặt tên theo mã băm, ghi thành tài sản `simulations/<id bài>/<mã>.html`; lỗi báo `tệp:dòng:cột` của thẻ trong bài kèm số dòng trong file mô phỏng. `FORMAT_VERSION` lên **10**. (2) **Trình đọc**: `LessonView` nhận `simulationUrl`; khung **luôn là `sandbox="allow-scripts"`** (không `allow-same-origin`), `loading="lazy"`, `referrerPolicy="no-referrer"`, `allow=""`; mô tả bằng chữ luôn hiện; chưa có `simulationUrl` thì hiện câu báo và mô tả. (3) **Cổng đọc** `gate.simulation` (việc thứ sáu): quyền theo bài chứa mô phỏng; trả kèm `headers` bắt buộc (`SIMULATION_HEADERS`: `Content-Security-Policy: sandbox allow-scripts; default-src ''none''; script-src ''unsafe-inline''; ...; connect-src ''none''`, `nosniff`, `no-referrer`, `Cache-Control`). (4) `publish`, chỉ mục tìm kiếm (mô tả và tên), giữ mã ổn định: nhận mô phỏng. (5) Ví dụ trong "Sách thử khối", bài **"Mô phỏng"**: con lắc đơn (Runge-Kutta, thanh trượt) và mô phỏng **thử tấn công**. (6) Đường trả mô phỏng ở web xem trước (nguồn soạn và khu "Sách đã đăng") và ở `examples/host-next`; `test:host` dò thêm. (7) Tài liệu: `syntax.md` (mục Simulation), `book-structure.md`, `publish-format.md`, `reader-gate.md` (mục 2b), `host-guide.md`, `versioning.md`, `changelog.md`, `architecture.md`. Gói 0.27.0 (**phá vỡ**: `FORMAT_VERSION` 10).
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 715 test, build; thêm 22 test ở `tests/simulation.test.ts`: chuỗi `sandbox` đúng từng ký tự và **không nơi nào khác trong `src/reader` khai `sandbox`**, kiểm file tự đủ (các thuộc tính, CSS, số dòng), biên dịch (mã băm tính lại bằng `node:crypto`, 12 trường hợp lỗi có `tệp:dòng:cột`), cổng (quyền, tên lạ, `canRead` lỗi), bộ tiêu đề đủ chỉ thị và không `unsafe-eval`). **`npm run test:host` đạt 25 bước** trên dự án tách biệt thật, thêm 4 bước mô phỏng: người mua: bài có đúng 2 khung `sandbox="allow-scripts"` và không có `allow-same-origin`; khách: màn hình khóa, địa chỉ mô phỏng trả 403 và không có nội dung; người mua: lấy được mô phỏng kèm đủ tiêu đề bảo mật; đường dò lạ báo không có.
- **AI tự chạy bảng 9 dòng:** **dòng 1** con lắc chạy và thanh trượt đổi chu kỳ (T 2,01 s tại 1 m, 2,84 s tại 2 m; xem trên trình duyệt khi mở thẳng file); **dòng 2** mã nguồn trang có `<iframe ... sandbox="allow-scripts" ...>` không có `allow-same-origin`; **dòng 3** mô phỏng "thử tấn công" **khi mở thẳng địa chỉ** (có tiêu đề bảo mật): cả 8 việc BỊ CHẶN (cookie, localStorage, indexedDB, window.open, eval, fetch, sendBeacon, ảnh ngoài); **khi nhúng trong khung `sandbox` của trang** (chạy bằng `srcdoc`, vì trình duyệt trong ứng dụng chặn việc tải khung từ địa chỉ có tiêu đề): cookie, localStorage, indexedDB, `window.parent.document`, `window.top.location`, `window.open` đều BỊ CHẶN dù trang cha có cookie và localStorage thật (6 việc cách ly do thuộc tính `sandbox`); eval, fetch, sendBeacon "thành công" vì `srcdoc` không có tiêu đề bảo mật: đúng thiết kế (việc chặn mạng và `eval` do tiêu đề, đã thấy BỊ CHẶN ở phép thử mở thẳng); **dòng 4** tiêu đề trả về có `Content-Security-Policy: sandbox allow-scripts; ...`, và mở thẳng địa chỉ vẫn cách ly; **dòng 5** ba lỗi biên dịch bằng lệnh thật: `<script src="https://cdn.example.com/lib.js">` → "lesson.mdx:8:1 Mô phỏng ./pendulum.html: dòng 7: thuộc tính src=... trỏ ra ngoài file"; file 2 MB+: "lớn hơn giới hạn 2 MB"; thiếu file: "không có file này"; **dòng 6** ở `test:host`; **dòng 7** mô tả và chú thích là HTML do máy chủ dựng (kiểm trong test); **dòng 8, 9** đạt.
- **Phát hiện khi chạy thật:** mô phỏng "thử tấn công" ban đầu (a) báo `sendBeacon` là THÀNH CÔNG vì hàm này trả `true` ngay khi xếp hàng, việc chặn đến sau; (b) kết luận sớm khi mới xong việc đồng bộ. **Đã sửa**: chờ sự kiện vi phạm chính sách, chỉ kết luận khi mọi việc có kết quả, và gửi bản báo cáo cho trang cha bằng `postMessage` (một lần). Không ảnh hưởng thư viện.
- **Chưa kiểm:** **khung nhúng nạp mô phỏng từ địa chỉ có tiêu đề trong trình duyệt thật**: trình duyệt trong ứng dụng Claude chặn các yêu cầu nạp khung này (`net::ERR_BLOCKED_BY_CLIENT`, do chính trình duyệt đó, máy chủ trả 200), nên **chưa thấy con lắc chạy bên trong trang bài**; **bạn cần xem bằng trình duyệt của bạn (dòng 1, 2, 4)**. Theo hiểu biết, yêu cầu mở khung do trang cha phát ra nên vẫn mang cookie đăng nhập, còn yêu cầu do mô phỏng phát ra thì không (nên mô phỏng phải tự đủ): chưa thử với trình duyệt thật. Cũng chưa kiểm: Firefox, Safari; điện thoại thật; tắt JavaScript trong cài đặt trình duyệt thật.
- **Tiếp theo:** chủ dự án xem bằng trình duyệt của mình và xác nhận; rồi viết tiêu chí nhóm 2 (âm thanh và video).


### 02/12/2026: viết tiêu chí M5

- **Đã làm:** viết tiêu chí M5 (tương tác) vào `plan.md` (**chưa duyệt**): chia 5 nhóm (mô phỏng trong khung cách ly; âm thanh và video; mô phỏng viết bằng TypeScript với `fast*`; 3D và phân tử; xem tổng thể), ba quyết định chung D1 đến D3, tiêu chí chi tiết nhóm 1 (thẻ `Simulation`, file HTML tự đủ, `sandbox=\"allow-scripts\"`, `gate.simulation` kèm tiêu đề bảo mật, ví dụ con lắc và mô phỏng thử tấn công). Nêu rủi ro: `fastgeo`, `@fastgraph/core`, `faststats-js` chưa chạy thử; phân tử chưa có thư viện. Chưa viết mã.
- **Tiếp theo:** chủ dự án duyệt tiêu chí M5.

### 02/12/2026: đóng M4

- **Quyết định của chủ dự án:** xác nhận M4 nhóm 2 **Đạt** và **đóng M4**. M4.1, M4.2 và M4 ghi Đạt. Viết [bản đánh giá tổng thể M4](../reviews/2026-12-02-m4-overall.md) (9 ghi nhận F1 đến F9, không chặn; chưa có kế hoạch sửa; cập nhật danh sách ở docs/reviews/README.md). Dòng M4 ở lộ trình ghi **đã đóng**.
- **Tiếp theo:** viết tiêu chí M5.

### 02/12/2026: M4 nhóm 2, giao diện tìm kiếm

- **Đã làm:** (1) `mdx-books/reader`: `SearchForm` (biểu mẫu `GET`, `role="search"`), `SearchResults` (chữ khớp tô sáng bằng `<mark>` dựng bằng React, **không dùng HTML thô**; hai phương án `grouped`/`flat`; thông báo cho `invalid`/`noindex`/`notfound`/`error`; số kết quả chỉ đếm số hiện ra), `searchResultHref` (`#id` khối hoặc `#mdx-section-N`); CSS `classic` cho cả hai phương án. (2) Kiểu `SearchOutcome` chuyển về `core`. (3) Web xem trước: trang `/published/<sách>/search`, ô tìm kiếm ở trang sách và trang bài, nút chọn phương án (cookie). (4) Dự án mẫu `examples/host-next`: trang tìm kiếm, ô tìm kiếm ở trang sách. (5) `npm run test:host` dò thêm 7 bước tìm kiếm (tổng 21 bước). (6) Tài liệu: `search.md` mục 7, `host-guide.md`, `reader-gate.md`, `ui-choices.md`, `changelog.md`, `architecture.md`. Gói 0.26.0.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 693 test, build; thêm 14 test thành phần ở `tests/search-ui.test.ts`: biểu mẫu, địa chỉ, tô sáng đúng khoảng, **chữ giống thẻ HTML và từ khóa chứa thẻ bị thoát**, khoảng tô sáng sai không làm hỏng trang, hai phương án, trang phụ, số lượng, thông báo, CSS dùng biến màu). **`npm run test:host` đạt 21 bước** trên dự án tách biệt thật (build thật, chạy thật): khách tìm phần đầu một câu chỉ có ở bài khóa ("he so goc cua cat tuyen") → trang kết quả **không chứa phần sau câu** ("đi qua hai điểm", "hoành độ"), cả HTML lẫn dữ liệu RSC, và phần kết quả **giống hệt** khi tìm từ vô nghĩa; người đã mua thấy kết quả tô sáng đúng đoạn; không dấu ra không ít hơn có dấu; truy vấn 1 ký tự hiện "Nhập ít nhất 2 ký tự."; liên kết của kết quả tới trang bài có đúng khối; sách không có không lộ gì.
- **AI tự chạy bảng 10 dòng** trên web xem trước thật (sách mẫu đăng vào `.published/`): **dòng 1** người đã mua tìm "dao ham": 6 kết quả, gộp theo bài (6 nhóm), chữ khớp tô sáng (đã xem trên trình duyệt); **dòng 2** liên kết tới khối được dò ở `test:host`; **dòng 3** khách tìm "dao ham": 2 kết quả (tên chương, mục danh sách ở bài đọc thử), không đoạn nào của bài khóa; **dòng 4** khách tìm câu bài khóa: không lộ "đi qua hai điểm", "Không tìm thấy kết quả", và phần kết quả **giống hệt** tìm "qqqq zzzz"; **dòng 5** "đạo hàm" và "dao ham" đều 6 kết quả (sách mẫu viết đúng dấu nên cùng số; khác biệt được kiểm ở test viết tay); **dòng 6** rỗng, 1 ký tự, 101 ký tự, 9 từ: câu báo đúng, mã 200; **dòng 7** trang do máy chủ dựng, ô tìm kiếm là biểu mẫu GET nên chạy khi tắt JavaScript (kiểm bằng HTTP không chạy mã trình duyệt; chưa tắt JavaScript trong cài đặt trình duyệt thật); **dòng 8** hai phương án × 3 chủ đề × cỡ chữ ×1 và ×1,3 ở khung 375px: không tràn ngang, mọi liên kết và nút cao ít nhất 44px; chưa xem bằng mắt đủ 3 cỡ khung; **dòng 9, 10** đạt.
- **Phát hiện khi chạy thật:** ở web xem trước, trang tìm kiếm bị khung "danh sách" hẹp 720px của demo làm tràn ngang (khung này nhận trang theo `data-part` có sẵn); đã thêm `search-shell` vào quy tắc của `demo/app/preview.css`. Chỉ ảnh hưởng web xem trước, không ảnh hưởng thư viện.
- **Chưa kiểm:** tắt JavaScript trong cài đặt trình duyệt thật; xem bằng mắt ở 3 cỡ khung; hiệu năng sách lớn; Supabase thật; chọn phương án trình bày (việc của bạn).
- **Tiếp theo:** chủ dự án xác nhận nhóm 2; rồi xem tổng thể M4 và đóng mốc.

### 02/12/2026: M4 nhóm 1 đạt; viết tiêu chí M4 nhóm 2

- Chủ dự án xác nhận M4 nhóm 1 **Đạt** (02/12/2026). Viết tiêu chí M4 nhóm 2 (giao diện tìm kiếm) vào `plan.md` (**chưa duyệt**): `SearchForm`, `SearchResults`, `searchResultHref`, hai phương án trình bày, trang tìm kiếm ở web xem trước và dự án mẫu, `test:host` dò thêm tìm kiếm. Chưa viết mã.
- **Tiếp theo:** chủ dự án duyệt tiêu chí nhóm 2.

### 02/12/2026: M4 nhóm 1, lõi tìm kiếm

- **Đã làm:** (1) `src/core/search.ts` (hàm thuần): chuẩn hóa tiếng Việt hai chế độ (không dấu: bỏ dấu và `đ`→`d`; có dấu hoặc `đ`: đúng dấu), `buildSearchIndex`, `parseQuery` (2 đến 100 ký tự, tối đa 8 từ), `searchHits`, `titleRows`, `rankRows`, `makeSnippet`. (2) `publish` ghi `search-index.json` vào bản đăng (có trong manifest, viết gọn) và in số đoạn. (3) **`gate.search`** ở `mdx-books/server`: tìm trong mọi bài, hỏi quyền chỉ cho bài có kết quả, bỏ hết kết quả nội dung của bài không được phép **trước khi** xếp hạng, chỉ khớp tên bài và tên chương cho bài khóa; trả `ok`/`invalid`/`noindex`/`notfound`/`error`. (4) Tài liệu `docs/technical/search.md` và cập nhật `reader-gate.md`, `publish-format.md`, `changelog.md`, `architecture.md`, `README.md`. Gói 0.25.0.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 679 test, build; thêm 34 test ở `tests/search.test.ts`: truy vấn (chế độ, NFD, các trường hợp sai), phạm vi chỉ mục (gợi ý, lời giải, công thức không có), khớp tiếng Việt viết tay ("dao ham" khớp cả đạo hàm và đảo hàm; "đạo hàm" không khớp "đảo hàm"; "dạo" khác "đạo"; từ cuối khớp tiền tố), xếp hạng tính tay, đoạn trích, sách mẫu thật, `publish`, `gate.search` (quyền, `canRead` lỗi, chỉ hỏi quyền khi cần, `noindex`), **người dò khách** với từ khóa lấy từ mọi đoạn bài khóa của sách mẫu: kết quả luôn bằng kết quả tìm trên chỉ mục chỉ có bài đọc thử, và trên máy chủ Supabase giả). **AI tự chạy bảng 7 dòng** bằng lệnh thật trên sách mẫu: (1) `search-index.json` có trong bản đăng và manifest, 67 đoạn, `theorem-list` 0 đoạn; (2) người đã mua: "dao ham" và "đạo hàm" ra 6 kết quả đúng đoạn (tên chương, tên khối "Ví dụ 2.2", "Định nghĩa 2.1", đoạn cạm bẫy, mục danh sách, ô bảng); (3) khách: chỉ 2 kết quả (tên chương, mục danh sách ở "Lời nói đầu" là bài đọc thử), không đoạn nào của bài khóa; (4) câu chỉ có ở bài khóa ("liên tục nhưng không có đạo hàm"): khách 0 kết quả, giống hệt từ vô nghĩa "qqqq zzzz xxxx"; người mua thấy 1 kết quả; (5) gợi ý và lời giải: sách mẫu không có; kiểm bằng bài thử viết tay (không tìm ra); (6) truy vấn rỗng, 1 ký tự, 101 ký tự, 9 từ: trả `invalid` kèm lý do và câu tiếng Việt; (7) `npm run check` đạt. Cài gói 0.25.0 vào thư mục tạm: `gate.search` dùng được (khách 2, người mua 6).
- **Chưa kiểm:** giao diện (nhóm 2); hiệu năng với sách lớn; Supabase thật; công thức không tìm được (đoạn trích bỏ chỗ công thức, ví dụ "tại nhưng không có").
- **Tiếp theo:** chủ dự án xác nhận nhóm 1; rồi viết tiêu chí nhóm 2 (giao diện).

### 02/12/2026: đóng M3; viết tiêu chí M4

- **Quyết định của chủ dự án:** chưa có Supabase thật, **đóng M3 và làm sau** các dòng cần nó. Ghi vào [plan.md](plan.md) (mục M3, sau \Hoàn thành M3 khi\) là đổi điều kiện đóng mốc đã được đồng ý: dòng 7, 8, 9, 10 và 12 của bảng nhóm 5 thành việc theo dõi. M3.5 và M3 ghi **Đạt**.
- **Đã làm:** viết tiêu chí **M4 (tìm kiếm)** vào plan.md (**chưa duyệt**): chia hai nhóm (lõi tìm kiếm; giao diện), bốn quyết định thiết kế A đến D, tiêu chí chi tiết và bảng tự kiểm nhóm 1. Chưa viết mã.
- **Tiếp theo:** chủ dự án duyệt tiêu chí M4.

### 02/12/2026: AI tự chạy giúp bảng kiểm M3 nhóm 5 (chưa có Supabase thật)

- **Bối cảnh:** chủ dự án chưa có dự án Supabase thật và nhờ AI kiểm giúp vì bảng dài. AI chạy các dòng không cần tài khoản, bằng lệnh thật (`npm run book:...`) trên thư mục tạm (đã dọn). **Đây là kết quả AI tự chạy, chưa phải xác nhận của chủ dự án; trạng thái nhóm 5 vẫn là "Chờ bạn kiểm".**
- **Dòng 1, 2 (dọn có kế hoạch):** đăng 4 lần; `prune --keep 2` chỉ in "xóa r1, r2; giữ r3, r4", thư mục chưa đổi; thêm `--yes` thì xóa đúng `r1`, `r2`; `current.json` vẫn `r4`; `versions` còn `r3`, `r4` đều "toàn vẹn". **Đạt.**
- **Dòng 3 (bản hiện hành luôn được giữ):** `rollback` về `r2`, `prune --keep 1 --yes` giữ `r2` (hiện hành) và `r4` (mới nhất), xóa `r1`, `r3`. **Đạt.**
- **Dòng 4 (dở dang):** làm `r2` dở dang (xóa `manifest.json`) và tạo `r9` dở dang số lớn hơn: `prune` xóa `r2`, **giữ `r9`**. **Đạt.**
- **Dòng 5 (tùy chọn sai):** `--keep 0`, `--keep`, `--keep x`, `--foo` đều bị từ chối, nói rõ lý do, không xóa gì. **Đạt.**
- **Dòng 6 (mã đã bỏ):** đổi `id` bài `limit-idea`: bị chặn (liệt kê 8 mã mất); có `--allow-remove` thì đăng được `r2`; đăng thêm `r3`; `prune --keep 1 --yes` xóa `r1`, `r2`; đổi `id` về tên cũ, **kể cả có cờ vẫn bị chặn** ("đã bỏ ở bản trước, không dùng lại được"). **Đạt.**
- **Dòng 13:** `npm run check` đạt (kiểm kiểu, 645 test, build).
- **Dòng 11 (đọc đánh giá):** việc của chủ dự án (AI đã tóm tắt trên chat); chưa quyết mã nào cần sửa.
- **Chưa làm được:** dòng 7, 8, 9, 10 (cần Supabase thật), dòng 12 (cần kho git trên mạng do bạn tạo).
- **Tiếp theo:** chủ dự án quyết: đóng M3 và tách dòng 7 đến 10, 12 thành việc theo dõi, hay chờ có Supabase thật.

### 02/12/2026: M3b đạt

- Chủ dự án tự kiểm cả 5 dòng của bảng M3b và xác nhận **Đạt** (02/12/2026). Tiếp theo: bạn tự kiểm M3 nhóm 5, rồi đóng M3.

### 02/12/2026: M3b, thư viện độc lập

- **Yêu cầu của chủ dự án:** xây dựng thư viện **độc lập**, tiếp tục phát triển không phụ thuộc FastDocs; được sửa kế hoạch rồi làm tiếp. (Các lần trả lời trước: nội dung sách nằm ở Supabase tách khỏi web; thư viện là mã cài vào web như một gói.)
- **Đã làm:** (1) **Sửa kế hoạch** ([plan.md](plan.md)): mục 1 ghi "mdx-books độc lập, không phụ thuộc, không đọc, không chờ dự án nào"; mục 3.7 viết lại thành "web dùng thư viện"; thêm mốc **M3b** trước M4 với tiêu chí; các nhắc tới FastDocs ở nhóm M3 là ghi chép lịch sử; thêm một dòng quyết định ở phần 3 của [bản đánh giá M3](../reviews/2026-12-02-m3-overall.md) (F1, F2 không còn là việc của lộ trình). (2) **Tài liệu mới:** `versioning.md` (quy ước phiên bản, hai số hợp đồng dữ liệu), `changelog.md` (từ 0.19.0), `host-guide.md` (tích hợp cho web bất kỳ). (3) **Dự án mẫu** `examples/host-next` (Next.js, chỉ nhập `mdx-books/...`, qua cổng đọc, màn hình khóa, đường ảnh). (4) **`npm run test:host`**: đóng gói, chép dự án mẫu ra thư mục tạm, cài gói và Next.js, đăng sách mẫu bằng lệnh đã cài, `next build`, chạy, dò 14 bước (khách thấy màn hình khóa, HTML và dữ liệu RSC không lộ bài khóa; người đã mua đọc đủ; ảnh bìa; ảnh bài khóa bị từ chối; đường dò lạ), rồi dọn. (5) Gỡ tên FastDocs khỏi `docs/technical/` và `README.md`; test tĩnh giữ quy tắc. (6) `vitest.config.ts` nâng thời hạn test (các test chạy lệnh qua tiến trình con bị quá 5 giây khi chạy song song). Gói 0.24.0.
- **Phát hiện nhờ `test:host`:** trang chủ khu "Sách đã đăng" của web xem trước **bị hỏng từ M3 nhóm 4** (0.22.0): `localStore.list("")` báo "Đường dẫn không hợp lệ" và trang trả lỗi 500. Nhóm 4 không dò trang chủ nên bỏ sót. **Đã sửa** ở 0.24.0, có test hồi quy, ghi trong changelog. Bản đánh giá M3 phần 1 giữ nguyên (không sửa), ghi nhận ở đây.
- **Cách xem:** bảng 5 dòng ở [plan.md](plan.md) mục "M3b". Lệnh chính: `npm run test:host` (cần mạng, vài phút).
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 645 test, build); `npm run test:host` đạt 14 bước (chạy thật, trên Windows, Next.js 16.4.6, Node hiện tại của máy).
- **Chưa kiểm:** web dùng thư viện thật của bạn; Vercel; kho gói riêng tư (chưa có tài khoản); framework khác ngoài Next.js; `test:host` trên máy khác hoặc Linux.
- **Tiếp theo:** bạn tự kiểm M3b và M3 nhóm 5; rồi đóng M3.

### 02/12/2026: M3 nhóm 5, dọn bản cũ, sổ tay đăng thật, xem tổng thể M3

- **Đã làm:** (1) lệnh **`prune`** (`npm run book:prune -- <nơi lưu>/<id sách> [--keep N] [--yes]`): mặc định giữ 10 bản và luôn giữ bản hiện hành, chỉ in kế hoạch nếu không có `--yes`, xóa bản hoàn chỉnh cũ và thư mục dở dang cũ hơn bản hoàn chỉnh mới nhất; `deleteVersion` thêm vào giao diện nơi lưu (thư mục máy và Supabase); mã đã bỏ vẫn bị chặn sau khi dọn. (2) **Kịch bản nghiệm thu** `tests/m3-acceptance.test.ts` (máy chủ Supabase giả). (3) **Sổ tay đăng thật**: `docs/technical/operations.md` viết lại có lệnh thật, cách chuẩn bị theo cách A, bảng sự cố, việc của FastDocs. (4) **Bản đánh giá tổng thể** [2026-12-02-m3-overall.md](../reviews/2026-12-02-m3-overall.md): 13 phát hiện (F1 đến F13), chưa có kế hoạch sửa. Gói 0.23.0.
- **Cách xem:** bảng 13 dòng ở [plan.md](plan.md), mục "M3 nhóm 5". Dòng 1 đến 6 (thư mục máy tạm): `npm run book:publish -- books/calculus-intro "$env:TEMP\kho"` bốn lần, rồi `npm run book:prune -- "$env:TEMP\kho\calculus-intro" --keep 2` (chỉ in), thêm `--yes` (xóa thật), `npm run book:versions -- "$env:TEMP\kho\calculus-intro"`. Dòng 7 đến 10 theo sổ tay, với bucket **mới** riêng tư trong dự án Supabase của FastDocs.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 634 test, build; thêm 18 test `prune` trên thư mục máy và Supabase giả, 1 kịch bản nghiệm thu); cài gói 0.23.0 vào thư mục tạm: `prune` in kế hoạch, xóa đúng `r1`, `r2`, `versions` còn `r3`, `r4`.
- **Chưa kiểm:** **đăng thật vào dự án bán hàng** (AI không có khóa); `prune` trên Supabase thật; hiệu năng với sách lớn; FastDocs dùng cổng; khôi phục từ git; chưa có kho git trên mạng (việc của bạn).
- **Ghi chú:** bạn chọn cách A dù AI đề xuất B; rủi ro (khóa quản trị mở cả dữ liệu khách) đã ghi ở sổ tay mục 6 và đánh giá F6.
- **Tiếp theo:** chủ dự án tự kiểm, đọc đánh giá, quyết việc cần sửa; rồi đóng M3.

### 02/12/2026: nhóm 4 đạt; viết tiêu chí M3 nhóm 5

- **Đã làm:** ghi M3 nhóm 4 là **Đạt** (chủ dự án xác nhận 02/12/2026). Viết tiêu chí M3 nhóm 5 vào `plan.md` (**chưa duyệt**): lệnh `prune` (còn thiếu của thiết kế vận hành), kịch bản nghiệm thu tự động, sổ tay đăng thật, bản đánh giá tổng thể M3, và việc chỉ chủ dự án làm được (Supabase thật, kho git riêng tư). Nêu một **lựa chọn** cần chủ dự án quyết: sách thật nằm cùng dự án Supabase với FastDocs hay ở dự án riêng (khóa quản trị mở được cả dữ liệu khách của dự án chứa nó). Chưa viết mã.
- **Tiếp theo:** chủ dự án duyệt tiêu chí nhóm 5 và chọn A hoặc B.

### 02/12/2026: M3 nhóm 4, đọc thử và màn hình khóa

- **Đã làm:** (1) **Cổng đọc** `createReaderGate` ở `src/server/reader-gate.ts` (`mdx-books/server`): bốn việc `catalog`, `lesson`, `asset`, `preview`; bài `free` ai cũng đọc, bài `paid` hỏi `canRead` của web; không có `canRead` thì khóa hết; `canRead` lỗi hoặc trả giá trị lạ thì trả `error`, không bao giờ trả nội dung; quyền kiểm mỗi lần gọi; chỉ đọc file có trong manifest; chỉ nội dung bản `rN` được nhớ, con trỏ đọc mỗi lần. (2) **`LockedLesson`** và nhãn "Khóa" ở mục lục (`BookToc`, `BookPage` nhận thêm `locked`), CSS `classic`, hai phương án màn hình khóa. (3) Web xem trước, khu "Sách đã đăng": đọc qua cổng, công tắc "Xem như: Khách chưa mua / Người đã mua / Lỗi kiểm quyền" và "Màn hình khóa: 1 / 2" (cookie, chỉ ở web xem trước), đường `/api/published-preview` mới; nơi đọc là `MDX_PUBLISHED_DIR`, nhận cả `supabase://<bucket>`. (4) Tài liệu mới `docs/technical/reader-gate.md` (hợp đồng cho FastDocs). Gói 0.22.0. **Đổi lộ trình đã được duyệt:** thử iframe chuyển sang M5; ảnh đi qua máy chủ web, đường dẫn ký để sau.
- **Cách xem:** `npm run book:publish -- books/calculus-intro .published 1.0.0`, rồi `npm run dev` và mở trang chủ, mục "Sách đã đăng". Bảng 12 dòng ở [plan.md](plan.md), mục "M3 nhóm 4". Câu dùng để tìm trong mã nguồn trang (dòng 3): `hệ số góc của cát tuyến đi qua hai điểm`. Địa chỉ ảnh bìa (dòng 6): `http://localhost:3000/api/published-asset?book=calculus-intro&file=d8d5b870881b94c8299478a39c575699.png` (xem được); ảnh của bài khóa: `...&lesson=difference-quotient&file=...` thì bị từ chối (sách mẫu không có ảnh trong bài khóa, nên dòng này thử bằng tên ảnh bìa: kết quả 403). Đường dò (dòng 7): `/api/published-asset?book=calculus-intro&file=../book.json` và `/api/published-preview?book=calculus-intro&lesson=..%2Fx&target=a`: 404.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 615 test, build; thêm 26 test ở `tests/reader-gate.test.ts`, chạy với cả thư mục máy và máy chủ Supabase giả: **người dò** gọi mọi lối ra của cổng với tư cách khách (danh mục, mọi bài, mọi tổ hợp bài × id đích × tên ảnh, ảnh bìa, tên lạ, `..`, sách khác) và không một đoạn đặc trưng nào của bài khóa (rút độc lập từ JSON đã biên dịch) lọt ra; người đã mua thì thấy các đoạn đó, nên người dò có tác dụng; `canRead` lỗi, trả giá trị lạ, quyền kiểm mỗi lần, bản mới và quay lại có hiệu lực ngay, chỉ đọc file trong manifest; thành phần hiển thị). **Chạy thật web xem trước** với ba loại người đọc: khách: bài khóa hiện màn hình khóa, trang sách có nhãn "Khóa", dò mã nguồn trang và dữ liệu RSC không thấy câu nào của bài khóa; người đã mua: đọc đủ; "Lỗi kiểm quyền": báo lỗi chung, không nội dung. Đường xem nhanh: bài khóa trả `locked`, bài free trả nội dung, lỗi trả 500; đường ảnh: bìa 200, bài khóa 403, tên lạ 404. Xem trên trình duyệt: hai phương án màn hình khóa ở khung hẹp. Cài gói 0.22.0 vào thư mục tạm: `createReaderGate` và `LockedLesson` dùng được.
- **Chưa kiểm:** chưa xem hai phương án ở đủ 3 chủ đề × 3 cỡ khung × cỡ chữ Rất lớn (dòng 9, bạn xem); chưa tắt JavaScript để thử (dòng 10; trang do máy chủ dựng nên được kỳ vọng chạy, nhưng chưa thử); chưa chạy khu này với `supabase://` thật (dòng 11; đã thử cổng với máy chủ giả); FastDocs chưa dùng cổng (việc của dự án đó); sách mẫu không có ảnh nằm trong bài khóa, nên đường ảnh bài khóa chỉ được thử bằng test.
- **Ghi chú:** Next.js lại tự sinh `demo/AGENTS.md` khi chạy `npm run dev`; đã xóa, đừng commit.
- **Tiếp theo:** chủ dự án tự kiểm và xác nhận, chọn phương án màn hình khóa khi rảnh; rồi viết tiêu chí nhóm 5.

### 02/12/2026: nhóm 3 đạt; viết tiêu chí M3 nhóm 4

- **Đã làm:** ghi M3 nhóm 3 là **Đạt** (chủ dự án thử thật với Supabase tạm và xác nhận 02/12/2026). Viết tiêu chí M3 nhóm 4 vào `plan.md` (**chưa duyệt**): cổng đọc `createReaderGate` (danh mục, bài, ảnh, xem nhanh; `canRead` do web đưa vào; từ chối khi nghi ngờ), màn hình khóa, dấu khóa ở mục lục, công tắc giả lập người đọc ở web xem trước, người dò thử mọi lối ra. Nêu hai điểm **đổi lộ trình** cần đồng ý. Chưa viết mã.
- **Tiếp theo:** chủ dự án duyệt tiêu chí nhóm 4.

### 02/12/2026: M3 nhóm 3, đăng lên Supabase tạm

- **Đã làm:** bốn lệnh nhận thêm đích `supabase://<bucket>` (`versions` và `rollback`: `supabase://<bucket>/<id sách>`); thư mục máy chạy như cũ. Phần `server/` thêm giao diện nơi lưu (`store.ts`: bản thư mục máy; `supabase-store.ts`: bản Supabase bằng `fetch`, không thêm gói npm; `open-store.ts`: đọc đích và cấu hình) và **mọi hàm của `server/` giờ là `async`** (cli, web xem trước, test sửa theo). Tải mọi file của bản, `manifest.json` sau cùng, `current.json` cuối cùng (không ghi đè file nào, trừ con trỏ); đăng hỏng thì dọn file của chính lần đó, không dọn được thì `versions` báo "DỞ DANG"; từ chối bucket công khai; khóa chỉ đọc từ `MDX_BOOKS_SUPABASE_URL` / `MDX_BOOKS_SUPABASE_KEY` (hoặc file `.env` ở thư mục chạy lệnh), không bao giờ in ra. Gói 0.21.0. Tài liệu: `publish-format.md` mục 6 và 7.
- **Chủ dự án chuẩn bị:** (1) tạo dự án Supabase **tạm**; (2) tạo bucket **Private**, ví dụ `books-test`; (3) tạo file `.env` ở gốc dự án (đã bị git bỏ qua) gồm hai dòng `MDX_BOOKS_SUPABASE_URL=https://<mã dự án>.supabase.co` và `MDX_BOOKS_SUPABASE_KEY=<khóa quản trị>`. **Đừng dán khóa vào khung chat.**
- **Lệnh tự kiểm** (thay `books-test` bằng tên bucket của bạn):
  - `npm run book:publish -- books/calculus-intro supabase://books-test 1.0.0` (dòng 1 của bảng)
  - `npm run book:versions -- supabase://books-test/calculus-intro` (dòng 2, 6)
  - `npm run book:rollback -- supabase://books-test/calculus-intro r1` (dòng 4, 6)
  - `npm run book:check -- books/calculus-intro supabase://books-test` và `npm run book:publish -- books/calculus-intro supabase://books-test --dry-run` (dòng 9)
  - Dòng 3: sửa một chữ trong bản sao sách mẫu rồi `book:publish` lại. Dòng 5: nhấn Ctrl+C khi đang đăng. Dòng 7: đổi bucket sang Public rồi đăng. Dòng 8: sửa khóa trong `.env` cho sai.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 589 test, build; thêm 22 test ở `tests/supabase.test.ts` chạy với một **máy chủ giả** theo tài liệu Supabase: bố trí giống từng byte bản đăng ra đĩa, thứ tự tải, quay lại, đăng dở dang và dọn, người khác chen vào cùng tên file, bucket công khai, bucket thiếu, khóa sai không lộ khóa, hai kiểu khóa gửi đúng tiêu đề, quá thời hạn chờ, không kết nối, phân trang liệt kê 1200 mục, đọc `.env`, lệnh qua CLI; 51 test nhóm 1 và 2 giữ nguyên ý, chỉ thêm `await`); web xem trước "Sách đã đăng" vẫn mở được (trang chủ, trang sách, một bài); cài gói 0.21.0 vào thư mục tạm: đăng, `versions` ra thư mục máy chạy được, đích `supabase://` thiếu biến thì báo đúng tên biến.
- **Chưa kiểm:** **chưa thử với Supabase thật**; máy chủ giả dựng theo tài liệu (đã đối chiếu tài liệu về: ghi đè bằng `x-upsert`, xóa theo `prefixes`, khóa mới chỉ ở `apikey`; **đường liệt kê `POST /object/list/<bucket>` và dạng trả lời lỗi "không thấy file" chưa xác nhận được từ tài liệu**, code chấp nhận cả mã 404 lẫn 400 kiểu `not_found`). Nếu lần thử thật lệch, AI sửa theo thông báo lỗi bạn dán (nhớ che khóa). Chưa thử `Ctrl+C` giữa lúc đăng thật. Tải về để kiểm `versions` tải **từng file**: sách lớn sẽ chậm (chưa tối ưu).
- **Tiếp theo:** chủ dự án chuẩn bị Supabase tạm và tự kiểm; rồi viết tiêu chí nhóm 4.

### 02/12/2026: nhóm 2 đạt; viết tiêu chí M3 nhóm 3

- **Đã làm:** ghi M3 nhóm 2 là **Đạt** (chủ dự án xác nhận 02/12/2026). Viết tiêu chí M3 nhóm 3 vào `plan.md` (**chưa duyệt**): đích `supabase://<bucket>` qua REST, tải `manifest.json` rồi `current.json` sau cùng, từ chối bucket công khai, khóa chỉ đọc từ biến môi trường, hàm của `server/` đổi thành bất đồng bộ. Chưa viết mã.
- **Tiếp theo:** chủ dự án duyệt tiêu chí nhóm 3 và tạo dự án Supabase tạm.

### 02/12/2026: M3 nhóm 2, giữ mã ổn định và ghi nguồn gốc

- **Đã làm:** `publish` so mã (chương, trang, khối, bài tập) với bản hiện hành và **dừng, không ghi gì** khi có mã bị mất; cờ `--allow-remove <mã>` cho từng mã; danh sách `retired` kế thừa giữa các bản, mã đã bỏ không dùng lại; `provenance.json` mỗi bản (mã commit, `dirty`, phiên bản thư viện, danh sách mã); `publish --dry-run`; lệnh `check`; `versions` hiện mã commit. Hàm so mã thuần ở `src/core/published.ts`, so và ghi ở `src/server/publish.ts`, đọc git ở `src/server/source-info.ts`. Gói 0.20.0. Tài liệu: `publish-format.md` (mục 3b), `architecture.md`, `operations.md`.
- **Cách xem:** bảng 11 dòng trong [plan.md](plan.md) mục "M3 nhóm 2". Nhanh: `npm run book:publish -- books/calculus-intro "$env:TEMP\kho" 1.0.0`, `npm run book:check -- books/calculus-intro "$env:TEMP\kho"`, `npm run book:publish -- books/calculus-intro "$env:TEMP\kho" --dry-run`, `npm run book:versions -- "$env:TEMP\kho\calculus-intro"`.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 567 test, build; thêm 18 test mới ở `tests/publish-ids.test.ts`: so mã, chặn, cờ, mã đã bỏ, bản hỏng, bản nhóm 1 không có provenance, dry-run không ghi gì, git sạch/chưa commit trong kho thử, lệnh qua CLI); đăng thật sách mẫu: `provenance.json` có mã commit khớp `git rev-parse HEAD`, `dirty: false`, thư viện 0.20.0; cài gói 0.20.0 vào thư mục tạm, `publish` và `check` chạy được (ngoài git thì cảnh báo).
- **Chưa kiểm:** chưa xem trên trình duyệt (nhóm này không đổi giao diện); sách nằm trong kho git có nhiều sách (chỉ `git status` trong thư mục sách được xét) mới thử qua kho thử; chưa thử `check` khi nơi lưu ở máy khác.
- **Quyết định nhỏ AI đã tự chọn (nêu để bạn biết):** khối chuyển sang bài khác tính là mất mã; đổi tên không phân biệt được với xóa (lệnh in cả mã mới xuất hiện để gợi ý); sách ngoài git chỉ cảnh báo, không chặn.
- **Tiếp theo:** chủ dự án tự kiểm và xác nhận; rồi viết tiêu chí nhóm 3.

### 02/12/2026: nhóm 1 đạt; viết tiêu chí M3 nhóm 2

- **Đã làm:** ghi M3 nhóm 1 là **Đạt** (chủ dự án xác nhận 02/12/2026). Viết tiêu chí M3 nhóm 2 vào `plan.md` (**chưa duyệt**): chặn mất id, cờ `--allow-remove`, danh sách mã đã bỏ, `provenance.json`, `--dry-run`, `check`. Chưa viết mã.
- **Tiếp theo:** chủ dự án duyệt tiêu chí nhóm 2.

### 02/12/2026: M3 nhóm 1, đăng ra thư mục trên máy

- **Đã làm:** ba lệnh `publish`, `versions`, `rollback` (`npm run book:publish|book:versions|book:rollback -- ...`); mỗi lần đăng là một thư mục `versions/rN` không bao giờ sửa, `current.json` ghi sau cùng; `manifest.json` có danh mục, quyền đọc `free/paid` (từ `preview` trong `book.yaml`), số liệu, và kích thước + sha256 từng file. Kiểu dữ liệu dùng chung ở `src/core/published.ts`, phần ghi và đọc ở `src/server/` (lối vào mới `mdx-books/server`). Web xem trước có khu "Sách đã đăng" đọc thư mục `.published/` (đổi bằng biến `MDX_PUBLISHED_DIR`). Sách mẫu `calculus-intro` thêm `preview` (chương I và Lời nói đầu). Tài liệu mới: [publish-format.md](../technical/publish-format.md). Gói tăng lên 0.19.0.
- **Cách xem:** bảng tự kiểm trong [plan.md](plan.md) mục "M3 nhóm 1". Nhanh nhất: `npm run book:publish -- books/calculus-intro .published 1.0.0`, `npm run book:versions -- .published/calculus-intro`, rồi `npm run dev` và mở trang chủ, mục "Sách đã đăng".
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 549 test, build; thêm 39 test: bố cục, mã băm tính lại từ đĩa, quyền đọc, số liệu đếm lại từ file nguồn, sự cố giữa chừng ở từng bước, thư mục lạ, versions/rollback, lệnh qua CLI, kiến trúc bốn phần); mở trang sách và một bài đã đăng trên trình duyệt (bìa hiện, 404 với tên ảnh sai); cài gói 0.19.0 vào thư mục tạm và chạy `publish`, `versions`, `import "mdx-books/server"` đều được.
- **Chưa kiểm:** chưa thử trên máy khác hoặc Vercel; sự cố "tắt máy thật" giữa lúc ghi chỉ được giả lập bằng lỗi ném ra, chưa rút điện thật; chưa thử nơi lưu trên mạng (nhóm 3); web demo chưa có xem nhanh (hover) trong khu "Sách đã đăng".
- **Ghi chú:** Next.js tự sinh `demo/AGENTS.md` khi chạy `npm run dev`; đã xóa, đừng commit.
- **Tiếp theo:** chủ dự án tự kiểm và xác nhận; rồi viết tiêu chí nhóm 2.

### 02/12/2026: duyệt cách chia M3; viết tiêu chí nhóm 1

- **Đã làm:** ghi cách chia M3 thành 5 nhóm là **đã duyệt**; viết tiêu chí M3 nhóm 1 vào `plan.md` (**chưa duyệt**). Xem cột của bảng `books` ở FastDocs (chỉ đọc) để quyết việc có đưa môn, lớp... vào manifest: không có cột nào cho chúng nên không đưa. Chưa viết mã.
- **Tiếp theo:** chủ dự án duyệt tiêu chí nhóm 1.

### 02/12/2026: bàn vận hành đăng sách trước M3

- **Đã làm:** viết [bản phân tích](../reviews/2026-12-02-m3-operations.md) (tám phát hiện F1–F8, năm câu hỏi Q1–Q5). **Chưa viết mã, chưa đổi kế hoạch.** Đọc thêm web bán sách `C:\Projects\fastdocs` (chỉ đọc, không đọc file chứa khóa) và tài liệu Supabase.
- **Phát hiện chính:** FastDocs đã giả định sẵn cách nhận sách, **ghi đè tại chỗ và không giữ bản cũ**, trái quyết định đã chốt của mdx-books; hợp đồng định dạng chưa thống nhất ngay trong FastDocs; sao lưu còn hở (dự án này chưa có bản trên mạng; Supabase không sao lưu file Storage).
- **Chưa kiểm:** chưa chạy FastDocs; chưa thử gì với Supabase thật; các điều về Supabase lấy qua tìm kiếm tài liệu, chưa tự thử.
- **Tiếp theo:** chủ dự án trả lời Q1–Q5.

**Cùng ngày, sau khi chủ dự án chọn theo khuyến nghị cả năm câu:** ghi quyết định vào bản phân tích; viết [operations.md](../technical/operations.md) (thiết kế, **chưa có lệnh nào**); cập nhật `plan.md` (dòng "Cập nhật sách", mục 3.2, bộ tài liệu, mục 9), `architecture.md`, `book-structure.md`, `README.md`; đề xuất cách chia M3 thành 5 nhóm trong `plan.md` (**chưa duyệt**). Chưa viết mã. Chưa kiểm: các điều về Supabase vẫn lấy từ tài liệu qua tìm kiếm.

### 02/12/2026: chuyển dự án sang C:\Projects\mdx-book

- **Đã làm:** theo yêu cầu của chủ dự án, **sao chép** dự án từ `D:\0. CSDL_Giao_Duc\mdx-book` sang `C:\Projects\mdx-book` (robocopy), bỏ các thư mục sinh lại được (`node_modules`, `dist`, `.pack`, `.mdx-books`, `demo/.next`); cài lại bằng `npm ci`. **Thư mục cũ giữ nguyên, chưa xóa.** Chỉ chú thích các chỗ nói về ổ exFAT ở `plan.md`, `architecture.md`; không đổi quyết định hay mã.
- **Đã kiểm:** 155 file đã theo dõi giống hệt từng byte (so mã băm); `git log` và `git fsck` ở chỗ mới nguyên vẹn; `npm ci` (205 gói), `npm run check` đạt (kiểm kiểu, 510 test, build); lệnh build sách và đóng gói gói 0.18.1 chạy được.
- **Phát hiện khi chuyển:** `docs/` có **78 file chưa theo dõi không phải do AI tạo** (`docs/PK-00-infra.md` … `PK-71-render-service.md`, `docs/README.md`, năm file `docs/mdx-*.md`; tổng khoảng 760 KB, giờ sửa 30/11/2026, nội dung nói về danh mục thư viện của dự án cũ). Không có ở hai dự án cũ theo tên file. AI **chép nguyên vẹn sang chỗ mới và không commit**. Chúng nằm sai chỗ so với quy tắc tài liệu (`docs/` chỉ có bốn thư mục con); chủ dự án quyết định giữ, chuyển hay xóa.
- **Chưa kiểm:** web xem trước ở chỗ mới trên trình duyệt; dự án thử `D:\mdx-books-test` không đổi, không phụ thuộc vị trí này; chưa thử bỏ dòng cấu hình `shiki` trên NTFS; chưa dùng thư mục cũ lần nào sau khi sao chép.
- **Quyết định ngày 02/12/2026:** chủ dự án chọn **giữ nguyên** 78 file lạ (không commit, không xóa). Thư mục cũ trên ổ D chưa có quyết định.
- **Tiếp theo:** bàn phần vận hành đăng sách trước M3.

### 01/12/2026: đóng mốc M2

- **Đã làm:** ghi **mốc M2 đóng** theo xác nhận của chủ dự án, gồm cuốn mẫu đọc trọn và chỗ sửa F1. Không đổi mã. Gói đang là 0.18.1.
- **Để sau:** F2, F3, F4 của [bản rà soát M2](../reviews/2026-12-01-m2-overall.md); R1, R3, R4 của M1.
- **Chưa kiểm** (ngoài hoặc không được báo): chủ dự án không báo riêng kết quả từng dòng tự kiểm, gồm tắt JavaScript trong trình duyệt thật và điện thoại thật; sau F1 chưa thử lại khi tắt JavaScript. Ngoài phạm vi M2: quyền đọc thật, đăng sách, deploy, tìm kiếm, tương tác, Firefox, Safari, trình đọc màn hình, bản in. Danh sách đầy đủ ở bản rà soát.
- **Tiếp theo:** bàn phần vận hành đăng sách trước khi viết tiêu chí M3.

### 01/12/2026: F1 đạt; chốt đường về ở đầu trang

- **Đã làm:** ghi F1 **Đạt**; chủ dự án chọn phương án 1. Gỡ phương án trong mục lục: dòng tên sách trong `BookToc`, CSS của nó, hai nút so sánh và khung chọn kiểu ở web xem trước. **Test:** trường hợp kiểm hai liên kết trong mục lục nay đòi đúng một liên kết, đứng trước mục lục; số liên kết đếm ở trường hợp thành phần liên kết giảm từ 3 xuống 2 (vẫn 510 test). Gói 0.18.1. Chủ dự án không báo riêng kết quả từng dòng tự kiểm.
- **Cách xem:** `npm run dev`, mở một bài: "Trang sách" ở đầu trang; ngoài khung chỉ còn nút cỡ khung.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 510 test, build); trên trình duyệt trong ứng dụng, bài cuối của "Đạo hàm" có đúng hai đường về (đầu trang, cuối sách), không cuộn ngang, không lỗi console. Dự án thử dựng được với gói 0.18.1.
- **Chưa kiểm:** chưa mở lại dự án thử trên trình duyệt với gói 0.18.1 (đường về thử ở 0.18.0); không đo lại các cỡ màn hình sau khi gỡ.
- **Tiếp theo:** chờ chủ dự án quyết định đóng M2.

### 01/12/2026: sửa F1, đường về trang sách

- **Đã làm** theo [kế hoạch đã duyệt](../reviews/2026-12-01-m2-overall.md): `BookToc` và `LessonNav` nhận `bookHref`; trang cuối cuốn dẫn về trang sách; hai phương án cho lúc đang đọc; web xem trước bỏ liên kết tự đặt, thêm hai nút so; gói 0.18.0. Test mới ở `tests/book-link.test.ts`. Không thêm gói npm, dữ liệu JSON không đổi. Trạng thái mã F1 ghi ở bản rà soát.
- **Cách xem:** `npm run dev`, mở một bài; hai nút "Đường về" ở ngoài khung.
- **Dự án thử:** cài gói 0.18.0; đưa `bookHref="/sach"`; **thêm hàng đầu trang vào màn hình bài khóa** (nếu chỉ có thanh chuyển bài thì bài khóa ở giữa cuốn không có đường về). Cuối phiên đã dựng không khóa và tắt máy chủ.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 510 test, build). Lần chạy đầu kiểm kiểu báo lỗi trong test mới, đã sửa test. Trình duyệt trong ứng dụng: 66 tổ hợp (3 trang; 375, 768, 1100px; ba chủ đề cỡ Vừa, thêm 375px cỡ Rất lớn; hai phương án; mục lục đóng và mở): không cuộn ngang, không đè nhau trong hàng đầu, liên kết cao ít nhất 44px, mỗi phương án chỉ hiện đúng chỗ của nó (một trường hợp báo sai do hai lượt đo chạy chồng, đo riêng lại thì đúng). Bàn phím ở cả hai phương án: `Tab` tới, có viền chọn, `Enter` về đúng trang sách. Dự án thử: đường về ở đầu trang và ở trang cuối chạy, không tải lại cả trang, chủ đề, cỡ chữ còn nguyên, "Đọc tiếp" đúng bài 2; khóa bài 2: màn hình khóa có đường về bấm được, màn hình đó và 24 file `.rsc` không có chuỗi nào trong 11 chuỗi của bài khóa; không lỗi console.
- **Nhiều hơn dự kiến:** phương án 1 làm hàng đầu thành hai dòng ở điện thoại ngay cả cỡ Vừa.
- **Chưa kiểm:** phương án 2 ở dự án thử; tắt JavaScript sau khi sửa; điện thoại thật, Firefox, Safari, trình đọc màn hình, bản in.

### 01/12/2026: lập kế hoạch sửa F1 (M2 xem tổng thể)

- **Đã làm:** viết phần 2 của [bản rà soát](../reviews/2026-12-01-m2-overall.md): sửa F1, đề xuất để sau F2, F3, F4. Đang theo kế hoạch của bản rà soát này; trạng thái từng mã ghi ở đó. **Chưa sửa mã.**
- **Tiếp theo:** chờ duyệt kế hoạch.

### 01/12/2026: M2 xem tổng thể (cách A)

**Đã làm:** rà cuốn "Giải tích nhập môn" và hai bài ở sách thử khối; viết bản rà soát [2026-12-01-m2-overall.md](../reviews/2026-12-01-m2-overall.md) với bốn mã F1 đến F4. **Không sửa mã** của thư viện. Sửa các chỗ tài liệu cũ ở `theme.md`, `syntax.md`, `architecture.md`, `plan.md` và một chú thích trong `demo/app/preview.css`.

**Cách xem:** `npm run dev`, mở "Giải tích nhập môn". Dự án thử: tại `D:\mdx-books-test` chạy `npx next start -H localhost -p 3100`, mở `http://localhost:3100/sach` (bản đã build không khóa; bản chép ở đó có thêm một ảnh thử khóa cuối bài 2).

**Đã kiểm, chưa kiểm:** ghi đầy đủ trong bản rà soát. `npm run check` đạt (kiểm kiểu, 501 test, build).

**Tiếp theo:** chủ dự án quyết mã nào sửa trước khi đóng M2.

### 01/12/2026: M2 nhóm 6 đạt

- **Đã làm:** ghi M2 nhóm 6 **Đạt**. Không đổi mã. Chủ dự án không báo riêng kết quả từng dòng tự kiểm. Lúc ghi, `books/` ở dự án này và ở dự án thử không còn thư mục sách thử nào.
- **Tiếp theo:** chuẩn bị lần xem tổng thể M2.

**Cùng ngày, chuẩn bị xem tổng thể M2:** đếm số trang, từ, loại thẻ của bốn cuốn mẫu; viết đề xuất vào `plan.md`. Chưa mở trang nào để rà.

### 01/12/2026: M2 nhóm 6, lệnh tạo mẫu

**Đã làm:** lệnh `new book`, `new chapter`, `new lesson` trong gói và `npm run book:new` ở dự án này; kiểm hết rồi mới ghi, không ghi đè, YAML có sẵn chỉ thêm một dòng, tạo xong biên dịch lại cả cuốn và trả như cũ nếu hỏng; gói 0.17.0. Không thêm gói npm, dữ liệu JSON và phần hiển thị không đổi.

**Giới hạn tìm thấy khi gõ thử:** Windows PowerShell 5.1 làm mất dấu nháy kép thẳng nằm trong tên mà không báo gì (lệnh vẫn thành công). Dấu mất trước khi tới công cụ nên công cụ không phát hiện được. Cách tránh đã thử: viết `\"` trong chuỗi bọc nháy đơn, hoặc dùng nháy cong. Ghi ở `book-structure.md` mục 6.

**Cách xem:** `npm run book:new -- book books/zz-thu "Sách thử"`, rồi `npm run dev`, mở sách; thử xong xóa thư mục `books/zz-thu`. Cách gõ đầy đủ ở `book-structure.md` mục 6.

**Dự án thử:** cài gói 0.17.0; chạy `npx mdx-books new` tạo một cuốn thử rồi xóa; dựng lại không khóa bài nào.

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, 501 test, build); test mới ở `tests/scaffold.test.ts`. Gõ lệnh thật trên PowerShell 5.1 với cuốn thử trong `books/` (đã xóa, không đưa vào git): tạo sách, chương, bài; build được; web xem trước hiện trang sách bìa chữ và mục lục đúng thứ tự, không lỗi console; dấu tiếng Việt, `: & % $ | < > ^ !`, dạng `%OS%` và nháy cong giữ nguyên; chạy lại lệnh, `id` có dấu, có khoảng trắng, tạo đè sách đều dừng, so mã băm không file nào đổi. Ở dự án thử, lệnh từ gói đã cài tạo, build được và từ chối `id` trùng.

**Chưa kiểm:** `cmd`, Git Bash, macOS, Linux, PowerShell 7; tên chứa dấu `\`; mất điện hoặc tắt giữa lúc đang ghi; file bị chương trình khác khóa lúc ghi.

### 01/12/2026: M2 nhóm 5 đạt; chốt danh sách định lý dạng dòng chữ

- **Đã làm:** ghi M2 nhóm 5 **Đạt**; chủ dự án chọn phương án 1, và đồng ý trang phụ chưa có hình (câu hỏi lúc kiểm nêu cả hai). Gỡ phương án bảng: CSS của nó, hai nút so sánh và khung chọn kiểu ở web xem trước. Thư viện không đổi mã. Không test nào chỉ dành cho phương án bảng (vẫn 452). Gói 0.16.1. Chủ dự án không báo riêng kết quả từng dòng tự kiểm.
- **Cách xem:** `npm run dev`, "Giải tích nhập môn", trang "Danh sách định lý": dòng chữ; ngoài khung chỉ còn nút cỡ khung.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 452 test, build); trên trình duyệt trong ứng dụng, trang danh sách hiện dòng chữ, không cuộn ngang, không lỗi console. Dự án thử dựng được với gói 0.16.1.
- **Chưa kiểm:** chưa mở lại dự án thử trên trình duyệt với gói 0.16.1 (phần bài khóa thử ở 0.16.0); không đo lại các cỡ màn hình sau khi gỡ; các mục chưa kiểm ở dưới vẫn còn.
- **Tiếp theo:** chuẩn bị M2 nhóm 6.

**Cùng ngày, chuẩn bị nhóm 6:** viết đề xuất vào `plan.md`. Chưa viết mã. Chưa thử cách PowerShell và npm chuyển tên tiếng Việt vào lệnh.

### 01/12/2026: M2 nhóm 5, đầu và cuối sách

**Đã làm:** trang phụ đầu, cuối sách (`front`, `back`); thẻ `Reference` đánh số cả cuốn, `Ref` tới nó hiện `[1]`; `theorem-list` tự lập danh sách Định lý, Bổ đề, Hệ quả (chỉ số và tên); mục lục, chuyển bài, trang sách đi qua trang phụ; hai phương án danh sách; gói 0.16.0; JSON phiên bản 9 (sách đã build phải build lại). Lệnh build nay ghi riêng số bài và số trang phụ. Không thêm gói npm.

**Nội dung mẫu mới** ở "Giải tích nhập môn": lời nói đầu, bảng ký hiệu, trang tài liệu tham khảo (hai mục ghi rõ là giữ chỗ), bật danh sách định lý, và **một câu thêm cuối bài 1** để thử `[1]`.

**Lỗi trong đề xuất:** hai chỗ trái nhau về hình trong trang phụ; đã làm theo phía chặt hơn (chưa có hình), ghi ở `plan.md`, chờ chủ dự án xác nhận.

**Lỗi tự tìm thấy và đã sửa:** phương án bảng ở khung điện thoại, chữ Rất lớn, ép cột tên còn mỗi dòng một chữ. Phép đo tràn ngang không bắt được lỗi này; thấy qua ảnh chụp.

**Sửa test:** một test trong `tests/navigation.test.ts` đòi sách mẫu có đúng hai trang và chỉ kiểm đích ở hai trang đó; nay lọc lấy hai bài trong chương, và kiểm mỗi dẫn chiếu ở **đúng trang đích** (kể cả trang phụ). Test mới ở `tests/extra-pages.test.ts`.

**Cách xem:** `npm run dev`, mở "Giải tích nhập môn"; ở trang "Danh sách định lý" có hai nút "Danh sách" ngoài khung. Bài khóa ở dự án thử (PowerShell, tại `D:\mdx-books-test`): `$env:LOCKED_LESSON="difference-quotient"; npm run build; npx next start -H localhost -p 3100`, mở `http://localhost:3100/sach/theorem-list`. Xong thì tắt máy chủ, chạy `$env:LOCKED_LESSON=$null; npm run build`.

**Dự án thử:** cài gói 0.16.0; chép lại sách mẫu (giữ ảnh thử khóa ở bài 2 của bản chép); trang `/sach/[lesson]`, đường xem nhanh và đường trả ảnh dùng `readingOrder`; trang phụ không có nút đã học. Cuối phiên đã dựng không khóa và tắt máy chủ.

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, test, build). Trên trình duyệt trong ứng dụng:
- Trang sách: mục lục đúng thứ tự; "Bắt đầu đọc" tới lời nói đầu; bấm "Bài sau" đi qua đủ sáu trang; chỉ hai bài có nút đã học, số đếm là x/2.
- Bấm một mục trong danh sách tới đúng khối. Bấm `[1]` hiện tài liệu 1, trang không cuộn; "Đi tới" tới trang tài liệu, mục đích nằm trong màn hình.
- Không cuộn ngang, không phần nào tràn (ba chủ đề, cỡ Vừa và Rất lớn): danh sách định lý cả hai phương án ở 375, 753, 1085px; bảng ký hiệu và trang tài liệu ở 375px, trang tài liệu thêm ở 785px. Phương án bảng hai cột ở 768px với cỡ Nhỏ, Vừa, Lớn; một cột ở cỡ Rất lớn. Bảng ký hiệu ở 375px, chữ Rất lớn: các cột chật nhưng đọc được.
- Dự án thử khóa bài 2: trang, dữ liệu chuyển trang của sáu trang, tệp mã trình duyệt và 48 file dựng sẵn (gồm 18 đoạn tải trước) không có chuỗi nào trong 11 chuỗi lấy từ nội dung bài khóa; cùng các chuỗi đó đều có trong JSON gốc. Danh sách định lý vẫn có tên và liên kết của mục thuộc bài khóa; bấm vào ra màn hình khóa; xem nhanh định lý bài khóa trả "đã khóa".

**Chưa kiểm:** quyền đọc thật; tắt hẳn JavaScript; thử gây lỗi build bằng tay trong sách (đã kiểm bằng test, có dòng, cột); dữ liệu Next.js tải trước **không đọc được trực tiếp trên trình duyệt** (thay bằng dò file dựng sẵn); danh sách định lý của sách có rất nhiều mục; Firefox, Safari, điện thoại thật, trình đọc màn hình, bản in.

### 01/12/2026: M2 nhóm 4 đạt; chốt phương án 1

- **Đã làm:** ghi M2 nhóm 4 **Đạt**; chủ dự án chọn phương án 1 (trang tựa). Gỡ phương án bìa bên cạnh: tùy chọn `layout` của `BookPage` và kiểu `BookPageLayout`, CSS của nó, hai nút so sánh và `demo-book-page.tsx` (trang sách của web xem trước nay vẽ thẳng ở máy chủ). **Test:** trường hợp kiểm trang sách chạy cho hai phương án nay chạy một lần (413 còn 412). Gói 0.15.1. Chủ dự án không báo riêng kết quả từng dòng tự kiểm.
- **Cách xem:** `npm run dev`, bấm tên một cuốn: trang sách một cột; ngoài khung chỉ còn nút cỡ khung.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 412 test, build); trên trình duyệt trong ứng dụng, trang sách "Đạo hàm" ở khung hẹp khoảng 785px canh giữa, không cuộn ngang; ảnh bìa "Giải tích nhập môn" tải được; không lỗi console. Dự án thử dựng được với gói 0.15.1.
- **Chưa kiểm:** chưa mở lại dự án thử trên trình duyệt với gói 0.15.1 (phần khóa ảnh thử ở 0.15.0); không đo lại các cỡ màn hình khác sau khi gỡ; các mục chưa kiểm ở dưới vẫn còn.
- **Tiếp theo:** chuẩn bị M2 nhóm 5.

**Cùng ngày, chuẩn bị nhóm 5:** xem (chỉ đọc) chữ trong các trang đầu, cuối sách đã dựng sẵn của cuốn lý thuyết đồ thị ở thư mục sách để bán; viết đề xuất vào `plan.md`. Chưa viết mã. Chưa xem mã nguồn nội dung của cuốn đó và chưa xem cuốn khác.

### 01/12/2026: M2 nhóm 4, bìa và ảnh

**Đã làm:** `Figure` nhận ảnh PNG, JPG, WebP; ảnh ghi thành file riêng chia theo bài; `book.yaml` thêm `description`, đọc `subtitle`, `authors`, `cover` vào `book.json`; trang sách hai phương án, bìa chữ, nút "Bắt đầu đọc" hoặc "Đọc tiếp"; web xem trước có đường trả ảnh và trang sách thay cho danh sách bài; gói 0.15.0; JSON phiên bản 8 (sách đã build phải build lại). Không thêm gói npm.

**Nội dung mẫu mới:** bài "Ảnh có sẵn" trong sách thử khối (một PNG, một JPG); ảnh bìa và lời giới thiệu cho "Giải tích nhập môn". Ảnh do AI tự vẽ, mỗi ảnh dưới 20 KB. Cuốn "Đạo hàm" không có bìa. Lời giới thiệu là chữ giữ chỗ, bạn sửa tùy ý.

**Thêm ngoài đề xuất, trong phạm vi nhóm:** bìa phải nằm trong thư mục sách; ảnh chụp có ghi hướng xoay được ghi kích thước theo chiều hiện; `subtitle`, `authors` trước đây không được kiểm dạng, nay kiểm; sửa hàng "Tùy chọn đọc" bị lệch trái ở trang sách trên màn rộng.

**Sửa test:** hai trường hợp cũ trong `tests/figures.test.ts` đòi báo "ảnh có sẵn chưa được hỗ trợ" nay đòi lỗi theo quy tắc mới đã duyệt (thiếu file; `.svg` chưa nhận). `tests/package.test.ts` thêm dòng kiểm `book.css`. Test mới ở `tests/images.test.ts`.

**Cách xem:** `npm run dev`; mở một sách ra trang sách, hai nút "Trang sách" ở ngoài khung để so phương án; ảnh ở "Sách thử khối", bài "Ảnh có sẵn". Khóa ảnh ở dự án thử (PowerShell, tại `D:\mdx-books-test`): `$env:LOCKED_LESSON="difference-quotient"; npm run build; npx next start -H localhost -p 3100`, mở `http://localhost:3100/sach`; mở thẳng `http://localhost:3100/api/asset?lesson=difference-quotient&file=8385467f4f45a6dd8f78ed3f1df1628b.jpg` phải bị từ chối. Xong thì tắt máy chủ, chạy `$env:LOCKED_LESSON=$null; npm run build`.

**Dự án thử:** cài gói 0.15.0; chép lại sách mẫu; **chỉ ở bản chép** thêm một ảnh vào bài 2 của "Giải tích nhập môn" để thử khóa; thêm `app/asset-url.ts`, `app/api/asset/route.ts`, trang sách `app/sach/page.tsx`. Cuối phiên đã dựng không khóa và tắt máy chủ. Trong lúc làm, một lỗi trùng tên biến làm vài lệnh chạy nhầm ở thư mục dự án này; chúng chỉ dựng lại web xem trước, đã chạy lại đúng chỗ.

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, test, build). Kích thước ảnh mẫu khớp số đo độc lập bằng công cụ của Windows và của trình duyệt; ba phần đầu ảnh WebP do Chrome tạo được đọc đúng. Trên trình duyệt trong ứng dụng:
- Ảnh hiện đúng cỡ gốc; ở 375px co vừa cột; xem nhanh tới hình có ảnh hiện được ảnh, trang không cuộn.
- Trang sách có bìa ("Giải tích nhập môn") và bìa chữ ("Đạo hàm"), cả hai phương án, ba chủ đề, cỡ Vừa và Rất lớn: bìa ảnh đo ở 375, 785, 753, 1085px, bìa chữ ở 375, 1085px; không cuộn ngang, không phần nào tràn. Bài ảnh: ba chủ đề, hai cỡ ở 1085px; 375px chỉ chủ đề Đêm cỡ Rất lớn.
- "Bắt đầu đọc" tới bài đầu; đánh dấu đã học, về trang sách thì thành "Đọc tiếp", tới bài 2.
- Đường trả ảnh của web xem trước trả đúng kiểu nội dung; tên file lạ hoặc có `..` thì 404.
- Dự án thử khóa bài 2: gọi thẳng ảnh bị 403; năm cách vòng khác bị 404; đường công khai 404; ảnh bìa vẫn xem được; trang, dữ liệu chuyển trang, tệp mã trình duyệt không chứa tên file, chữ thay thế hay chú thích của ảnh khóa, ngoài danh sách đóng gói `*.nft.json` chỉ nằm ở máy chủ (cùng các chuỗi đó tìm thấy trong JSON gốc, trừ tên file gốc vốn không được ghi); ô xem nhanh báo đã khóa, không tải ảnh nào. Không khóa thì ảnh bài 2 hiện đúng.

**Chưa kiểm:** quyền đọc thật; deploy lên Vercel (đường trả ảnh đọc file từ `.mdx-books/`); tắt hẳn JavaScript; ảnh WebP đầy đủ hiện trên trang; ảnh chụp điện thoại thật có hướng xoay; thử build lỗi bằng tay trong sách (đã kiểm bằng test, có dòng, cột); Firefox, Safari, điện thoại thật, trình đọc màn hình, bản in.

### 01/12/2026: M2 nhóm 3 đạt; chốt phương án 1

- **Đã làm:** ghi M2 nhóm 3 **Đạt**; chủ dự án chọn phương án 1 (ô nổi). Gỡ phương án mở dưới đoạn văn: tùy chọn `layout` của `PreviewProvider`, hai file `preview-paragraph.tsx` và `preview-context.ts`, CSS của nó, hai nút so sánh ở web xem trước, và phần giữ chỗ vừa bấm đứng yên (chỉ phương án đó cần). Lỗi bấm trượt ghi ở mục dưới thuộc phương án này. **Test:** gỡ ba trường hợp và một dòng kiểm chỉ thuộc phương án đã gỡ (365 còn 362). Gói 0.14.1. Chủ dự án không báo riêng kết quả từng dòng tự kiểm.
- **Cách xem:** `npm run dev`, mở "Giải tích nhập môn", bấm một dẫn chiếu: ô nổi; ngoài khung không còn nút "Xem nhanh".
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 362 test, build). Trên trình duyệt trong ứng dụng: ô nổi nằm trong màn hình ở khung hẹp 785px và 375px, không cuộn ngang, trang không cuộn khi mở; bấm trong ô giữ ô, bấm ngoài đóng; "Đi tới" và nút lùi chạy; `Enter` mở, `Esc` đóng, tiêu điểm về dẫn chiếu; không lỗi console. Dự án thử dựng được với gói 0.14.1.
- **Chưa kiểm:** chưa mở lại dự án thử trên trình duyệt với gói 0.14.1 (phần bài khóa và lỗi mạng thử ở 0.14.0); các mục chưa kiểm ở dưới vẫn còn.
- **Tiếp theo:** chuẩn bị M2 nhóm 4.

**Cùng ngày, chuẩn bị nhóm 4:** viết đề xuất vào `plan.md`. Chưa viết mã. Không tìm thấy file ảnh bìa nào khi dò hai thư mục dự án cũ chứa sách (chỉ đọc; dò theo tên và đuôi ảnh).

### 01/12/2026: M2 nhóm 3, xem nhanh dẫn chiếu

**Đã làm:** hàm `findPreview` cắt đúng phần đích; ô xem nhanh với hai phương án (ô nổi, mở dưới đoạn văn); đường lấy nội dung và nút so phương án ở web xem trước; gói 0.14.0. Tách phần vẽ danh sách khối khỏi `lesson-view.tsx`. Phần tự mở nội dung ẩn nay bỏ qua cú bấm mà ô xem nhanh đã giữ lại. Không thêm gói npm, dữ liệu JSON không đổi dạng.

**Lỗi tự tìm thấy và đã sửa:** ở phương án 2, ô đóng ngay lúc nhấn chuột, nên bấm một dẫn chiếu nằm dưới ô thì chỗ đó dịch đi trước khi nhả chuột (đo được 17px khi Chrome tự bù cuộn). Nay ô đóng sau khi bấm xong, chỗ vừa bấm đứng yên (thử cả khi tắt tự bù cuộn: không lệch). "Đi tới" cũng chuyển sang đi sau khi ô đã gỡ. **Phần này chưa có test tự động** (bộ test không giả lập trình duyệt), chỉ kiểm trên trình duyệt.

**Cách xem:** `npm run dev`, mở "Giải tích nhập môn", bấm dẫn chiếu; hai nút "Xem nhanh" ở ngoài khung để so hai phương án. Bài khóa ở dự án thử (PowerShell, đứng tại `D:\mdx-books-test`): `$env:LOCKED_LESSON="difference-quotient"; npm run build; npx next start -H localhost -p 3100`, mở `http://localhost:3100/sach/limit-idea`. Xong thì tắt máy chủ, chạy `$env:LOCKED_LESSON=$null; npm run build`. Giả lập mất mạng: trong console của trang chạy `localStorage.setItem("du-an-thu.preview-broken","1")`, xong thì `localStorage.removeItem("du-an-thu.preview-broken")`.

**Dự án thử:** cài gói 0.14.0; thêm `app/lock.ts`, `app/api/preview/route.ts`, `app/sach/my-preview.tsx`; trang `/sach/[lesson]` có màn hình khóa, không đọc nội dung bài khóa. Cuối phiên đã dựng lại không khóa bài nào.

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, 365 test, build). Trên trình duyệt trong ứng dụng:
- Xem nhanh cùng bài, sang chương khác: đúng nội dung, trang không cuộn, không trùng `id`. "Đi tới" tới đúng khối; lùi về chỗ cũ.
- Bài tập chỉ thấy đề bài; đích trong lời giải chỉ báo không xem nhanh, lời giải không tự mở; "Đi tới" thì mở và tới.
- Bàn phím: `Enter` mở, `Tab` tới nút, `Esc` đóng, tiêu điểm về đúng dẫn chiếu. Bấm kèm `Ctrl`, `Shift` không bị giữ lại. Bấm trong ô giữ ô, bấm ngoài đóng.
- Cỡ chữ Rất lớn, không cuộn ngang, ô không tràn: ô nổi ở 375px và 1100px (ba chủ đề), 768px (Giấy); phương án 2 ở 375px (Giấy cũ), 768px (Giấy, Đêm), 1100px (Giấy). Đo trên bài "Từ cát tuyến đến tiếp tuyến"; **không đo đủ mọi tổ hợp** (bố cục không đổi theo chủ đề). Trên máy chủ chạy thử, nội dung có lúc mất vài giây mới tới.
- HTML từ máy chủ: dẫn chiếu là liên kết thường, không có ô.
- Dự án thử, bản build chính thức, khóa bài 2: trang khóa, dữ liệu chuyển trang (kể cả phần Next.js tải trước), tệp mã trình duyệt, đường xem nhanh (6 đích) không có chuỗi nào trong 10 chuỗi lấy từ thân bài khóa; cùng 10 chuỗi đó đều tìm thấy trong JSON gốc. Tên bài, tên chương, chữ của dẫn chiếu ("Định nghĩa 2.1") vẫn hiện, đúng dự kiến.
- Giả lập lỗi mạng: ô báo chưa tải được, "Đi tới" vẫn chạy.

**Chưa kiểm:** quyền đọc thật; tắt hẳn JavaScript trên trình duyệt thật (mới xem HTML máy chủ); bấm nút giữa chuột; nút "Đi tới" của phương án 2 khi đích nằm phía dưới ô; dẫn chiếu ngoài đoạn văn ở phương án 2 trên trang thật; trình duyệt không hỗ trợ `popover`; Firefox, Safari, điện thoại thật, trình đọc màn hình, bản in.

### 01/12/2026: M2 nhóm 2 đạt; chốt phương án 1

- **Đã làm:** ghi M2 nhóm 2 **Đạt**; chủ dự án chọn phương án 1. Gỡ phương án hàng nút: tùy chọn `layout` của `ReaderOptions` cùng CSS, hai nút so sánh và `demo-reader-options.tsx`; bỏ một dòng test của tùy chọn đã gỡ. Gói 0.13.1. Chủ dự án không báo riêng kết quả dòng kiểm chớp màu.
- **Cách xem:** `npm run dev`, mở một sách: ngoài khung chỉ còn nút cỡ khung.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 342 test, build); trên trình duyệt trong ứng dụng, mục "Tùy chọn đọc" đủ ba chủ đề, bốn cỡ, không lỗi console; dự án thử dựng được với gói 0.13.1 (chưa mở xem lại trên trình duyệt).
- **Tiếp theo:** chuẩn bị M2 nhóm 3.

**Cùng ngày, chuẩn bị nhóm 3:** xem phần dẫn chiếu của dự án cũ (chỉ đọc; không thấy phần xem nhanh trong gói giao diện đã tìm), viết đề xuất vào `plan.md`. Chưa viết mã.

### 01/12/2026: M2 nhóm 2, tùy chọn đọc

**Đã làm:** đổi chủ đề, bốn cỡ chữ, đoạn mã chạy trước khi vẽ để không chớp màu; đánh dấu đã học, dấu ✓ và số đếm ở mục lục; kho tiến độ thay được; hai phương án đặt nút; gói 0.13.0. Không thêm gói npm, dữ liệu JSON không đổi dạng.

**Đổi cách bố cục:** đã tái hiện trước khi sửa: cửa sổ 1024px, phóng chữ 24px thì trang tràn ngang 19px, 27px tràn 106px. Mốc cố định `960px` được thay bằng mốc theo bề rộng vùng đọc và cỡ chữ (CSS container). **Sửa test:** dòng so chuỗi `(min-width: 960px)` trong `tests/layout.test.ts` bị gỡ; yêu cầu "cỡ mặc định vẫn bật bố cục rộng ở cửa sổ 960px" được kiểm ở `tests/reading-options.test.ts`.

**Khác đề xuất:** web xem trước bỏ hàng nút chủ đề ở khung ngoài (trang đối chiếu vẫn giữ), dùng nút của thư viện trong trang đọc.

**Cách xem:** `npm run dev`, mở một sách, dùng "Tùy chọn đọc" trong trang; hai nút "Tùy chọn" ở ngoài khung để so hai phương án. Dự án thử: `npm run dev`, mở `http://localhost:3100/sach/limit-idea`.

**Dự án thử:** cài gói 0.13.0; thêm đoạn mã chạy trước vào `app/layout.tsx`; thêm kho tiến độ riêng giả lập (`app/sach/my-progress.tsx`, trả lời chậm 200ms, giả lỗi bằng khóa `du-an-thu.broken`).

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, 342 test, build). Đo ở 5 bề rộng 375, 768, 960, 1024, 1280px với 4 cỡ chữ trên chương mẫu: không cuộn ngang, ghi chú không bị cắt hay đè; ghi chú ở lề từ 960px với cỡ Nhỏ, Vừa và ở 1280px với cỡ Lớn, Rất lớn. Một số bề rộng trên ba bài khác (khối bổ trợ, khối nền, giới hạn, gồm lúc mở mục lục): không cuộn ngang. Chỉ riêng đoạn mã chạy trước (đã bỏ mã React) đặt đúng chủ đề Đêm, cỡ 24px. Đổi chủ đề, cỡ, đánh dấu còn nguyên khi chuyển bài, tải lại; hai thẻ trình duyệt cập nhật theo nhau; bàn phím có viền tiêu điểm; HTML máy chủ không có nút tùy chọn, dấu đã học. Dự án thử, bản build chính thức: ghi vào kho riêng, không ghi kho mặc định; kho báo lỗi thì trả lại và báo; chuyển bài không tải lại giữ chủ đề, cỡ; không lỗi console.

**Chưa kiểm:** quan sát bằng mắt xem có chớp màu không khi tải lại (mới kiểm bằng cách chỉ chạy đoạn mã trước); tắt hẳn JavaScript trên trình duyệt thật; trình duyệt chặn lưu trữ trên trang thật; kho tiến độ với cơ sở dữ liệu thật; Firefox, Safari, điện thoại thật, trình đọc màn hình, bản in.

### 01/12/2026: M2 nhóm 1 đạt; chốt mục lục phương án 1

- **Đã làm:** ghi M2 nhóm 1 **Đạt**; chủ dự án chọn phương án 1. Gỡ phương án trang riêng: trang `/toc` và hai nút ở web xem trước, tùy chọn `collapsible` của `BookToc` cùng CSS của nó. Một test của tùy chọn đã gỡ được rút lại còn phần kiểm mục lục đóng sẵn. Gói 0.12.1.
- **Cách xem:** `npm run dev`, mở "Giải tích nhập môn": không còn hai nút chọn phương án.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 324 test, build); trên trình duyệt trong ứng dụng không còn hai nút, mục lục thẳng cột chữ, không lỗi console; dự án thử dựng được với gói 0.12.1 (chưa mở xem lại trên trình duyệt).
- **Tiếp theo:** chuẩn bị M2 nhóm 2.

**Cùng ngày, chuẩn bị nhóm 2:** xem thanh công cụ người học và khung đọc của dự án cũ (chỉ đọc, đọc một phần), xem cách theme đặt cỡ chữ; viết đề xuất vào `plan.md`. Nhận thấy mốc bố cục 960px cố định sẽ làm tràn ngang khi phóng chữ (suy từ CSS, **chưa thử trên trang**). Chưa viết mã.

### 01/12/2026: M2 nhóm 1, đi lại trong sách

**Đã làm:** dẫn chiếu sang bài khác thành liên kết; `BookToc`, `LessonNav`; mã neo cho mục `##`, `###`; `navigation.css`; hai phương án mục lục ở web xem trước (thêm trang `/toc/<sách>`); sách mới `books/calculus-intro/` chép từ `mau-toan` rồi chuyển trên bản chép; gói 0.12.0. Không thêm gói npm, dữ liệu JSON không đổi dạng. Phần vẽ nội dung trong dòng được tách ra `render-inline.tsx`.

**Đối chiếu nội dung:** so từng dòng hai bài với bản gốc (sau khi quy đổi tên thẻ dẫn chiếu và `id`); mọi chỗ khác nằm trong bảng đã duyệt.

**Lỗi đã sửa khi xem:** mục lục hẹp hơn cột chữ (499px so với 609px) do thu nhỏ chữ trên chính khung.

**Cách xem:** `npm run dev`, mở "Giải tích nhập môn". Dự án thử: `npm run dev`, mở `http://localhost:3100/sach/limit-idea`.

**Dự án thử:** cài gói 0.12.0, chép `books/calculus-intro`, thêm trang `/sach/[lesson]` dùng `Link` của Next.js.

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, 324 test, build). Web xem trước: chuyển bài qua ranh giới chương; dẫn chiếu liên chương (bấm hai lần ở thẻ mới, tới đúng mép), nút lùi về đúng chỗ; mở mục lục, bấm mục trong bài; bài đang đọc được đánh dấu; hai phương án; khung 375px không cuộn ngang ở 3 chủ đề; mở mục lục và sang bài bằng bàn phím, có viền tiêu điểm; HTML máy chủ gửi về có đủ mục lục và nút chuyển bài; không lỗi console. Dự án thử, bản build chính thức: chuyển bài, mục lục, dẫn chiếu liên chương không tải lại trang; nút lùi giữ vị trí cuộn; tạm thêm dẫn chiếu tới công thức trong lời giải đóng ở bài khác thì lời giải tự mở (đã trả nội dung về như cũ).

**Một lần chưa giải thích được:** bấm dẫn chiếu sang chương khác lần đầu, trang dừng lệch, nhãn khối đích khuất 34px phía trên. Lần đó ở thẻ trình duyệt mà chủ dự án cũng đang thao tác. Sau đó bấm hai lần ở thẻ mới, mở thẳng địa chỉ, và bấm ở dự án thử đều đúng mép; không tái hiện được.

**Chưa kiểm:** tắt hẳn JavaScript trên trình duyệt thật; ba phương án chủ đề ở trang mục lục riêng và khung máy tính bảng; Firefox, Safari, điện thoại thật, trình đọc màn hình, bản in. Nội dung toán của sách mẫu giữ nguyên bản gốc, AI không soát lại.

### 01/12/2026: Đóng mốc M1

- **Đã làm:** ghi **mốc M1 đóng** theo xác nhận của chủ dự án, gồm chương mẫu và chỗ sửa R2. Chủ dự án không báo riêng kết quả từng dòng kiểm. R1, R3, R4 giữ nguyên.
- **Mốc git:** `db96bd5`. Gói 0.11.1.
- **Mốc này không bao gồm:** Firefox, Safari, trình đọc màn hình, bản in; điện thoại thật chỉ tính phần chủ dự án tự thử.
- **Tiếp theo:** chuẩn bị M2.

**Cùng ngày, chuẩn bị M2:** đọc sách `mau-toan`, mã khung đọc và CSS mục lục của dự án cũ (chỉ đọc, đọc một phần); viết đề xuất chia 6 nhóm và tiêu chí nhóm 1 vào `plan.md`. Chưa viết mã, chưa chép sách mẫu.

### 01/12/2026: Sửa R2, dấu câu sau công thức

**Đã làm:** chủ dự án chọn sửa R2 trước khi đóng M1; R1, R3, R4 giữ nguyên. Sửa ở `lesson-view.tsx` và `layout.css`; thêm `tests/math-punctuation.test.ts`; gói 0.11.1, cài lại ở dự án thử.

**Làm lỗi giữa chừng:** cách đầu (chỉ CSS) không có tác dụng vì giả định sai cách trình duyệt chọn chỗ ngắt; cách thêm ký tự nối từ cũng không được; một cách khác làm mất phần lớn chỗ ngắt trong công thức. Cách dùng được: cấm ngắt cả khung và đặt chỗ ngắt giữa các phần công thức. Sau đó phép đo thấy thêm một thanh cuộn thừa 2px do KaTeX, nên chừa 2px ở đoạn văn.

**Cách xem:** `npm run dev`, mở chương mẫu "Giải tích" ở khung điện thoại, mở lời giải.

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, 308 test, build). Đo trên trình duyệt trong ứng dụng, cột chữ từ 220 đến 610px mỗi nấc 1px, bốn bài (chương mẫu; khối nền, khối bổ trợ, bài tập của sách thử): trước sửa 64, 44, 127, 111 lượt dấu câu rớt dòng, sau sửa 0; lượt đoạn văn phải cuộn ngang (trừ đoạn có ghi chú) từ 6, 0, 3, 1 xuống 0. Mỗi "lượt" là một chỗ ở một bề rộng. Công thức vẫn ngắt được bên trong. Chương mẫu ở 375px: dấu chấm đi cùng số 9. Dự án thử, bản build chính thức: chương mẫu 0 lượt rớt, 0 lượt cuộn; không lỗi console.

**Chưa kiểm:** Firefox, Safari, điện thoại thật; chép chữ từ công thức đã chèn chỗ ngắt (có thể kèm ký tự rỗng); trình đọc màn hình. Chưa xử lý ngoặc mở trước công thức.

### 01/12/2026: Chương mẫu cho lần xem tổng thể M1

**Đã làm:** thẻ `Epigraph`, `Lead` (JSON phiên bản 7); sách mới `books/derivative-showcase/` chép từ `03-dao-ham.mdx` của dự án cũ rồi chuyển cú pháp trên bản chép (không sửa bản gốc); hình cát tuyến `secant.fig.ts`; gói 0.11.0. Không thêm gói npm. Nhãn A, B, tên đường và nét đứt **làm được** nhờ thêm nút vào mô hình hình vẽ của `fastcalc.js`; file hình cũng bỏ các chấm thư viện tự thêm. Cách này dựa vào mô hình đó, thư viện đổi thì phải sửa; test kiểm đủ nhãn và đúng hai chấm.

**Đối chiếu nội dung:** so từng dòng bản gốc với bản chuyển; mọi chỗ khác đều nằm trong bảng đã duyệt. Chữ gợi ý và lời giải lấy từ `hinh.tsx`, bỏ từ "Đúng." vì không còn chấm bài.

**Cách xem:** `npm run dev`, mở sách "Giải tích". Dự án thử: `npm run dev`, mở `http://localhost:3100/showcase`.

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, 288 test, build). Trên trình duyệt trong ứng dụng: ở 375, 768, 1280px và 3 chủ đề, trang không cuộn ngang, không phần tử nào tràn ra ngoài màn hình ngoài vùng cuộn riêng; ghi chú trong dòng ở hai cỡ nhỏ, ở lề ở cỡ 1280; xem bằng mắt một phần các trường hợp (không chụp đủ cả bài ở cả 9 trường hợp); gợi ý, lời giải, chứng minh đóng mở được (thử ở 375px). Dự án thử, bản build chính thức: lời đề từ, chữ đầu đoạn, nhãn hình, gợi ý, 3 chủ đề, không lỗi console.

**Ghi nhận chưa sửa:** R1 đến R4 ở plan.md.

**Chưa kiểm:** điện thoại thật, Firefox, Safari, trình đọc màn hình, bản in; so với bản cũ đang chạy.

### 01/12/2026: Nhóm 6 đạt

- **Đã làm:** ghi M1 nhóm 6 **Đạt** theo xác nhận của chủ dự án. Chủ dự án không báo riêng kết quả từng dòng kiểm.
- **Tiếp theo:** chuẩn bị lần xem tổng thể mốc M1.

**Cùng ngày, chuẩn bị lần xem tổng thể:** đọc chương mẫu `03-dao-ham.mdx`, `hinh.tsx` và CSS cũ của lời đề từ, đoạn dẫn nhập (chỉ đọc); viết đề xuất vào `plan.md`. Chưa chép bài, chưa viết mã, chưa thử vẽ hình cát tuyến.

### 01/12/2026: M1 nhóm 6, hình

**Đã làm:** thẻ `Figure` với file `*.fig.ts`; chạy file hình trong tiến trình riêng; kiểm SVG theo danh sách cho phép; đổi màu đánh dấu thành màu theme; JSON phiên bản 6; yêu cầu Node 22.18; cài `fastcalc.js` làm công cụ phát triển; bài thử "Hình" (2 file hình, 3 chỗ dùng); gói 0.10.0. Không thêm gói npm ngoài `fastcalc.js` đã duyệt. Mọi thẻ trong `syntax.md` đã được hỗ trợ.

**Khác đề xuất:** thư viện xuất thêm kiểu `FigureContext` (`mdx-books/core`) và file hình nên ghi kiểu đó. Lý do: bản dựng dự án thử **thất bại** vì Next.js kiểm kiểu cả file hình trong thư mục sách. Bảng màu có thêm `background` cho ruột chấm rỗng.

**Sửa test:** không còn thẻ nào chờ hỗ trợ, nên trường hợp "thẻ chưa hỗ trợ" trong `compiler.test.ts` được **gỡ**, và phép kiểm tương ứng trong `support-blocks.test.ts` đổi thành kiểm danh sách chờ rỗng.

**Phát hiện về `fastcalc.js` 1.0.0** (không sửa thư viện): xem dòng "Đang vướng". Hai hình mẫu được khai để tránh ba hạn chế; hình đầu đổi sang cấp số cộng công sai 1.

**Dự án thử `D:\mdx-books-test`:** cài gói 0.10.0, chép lại `books/block-samples`, thêm trang `/figures` có ba nút chủ đề.

**Cách xem:** `npm run dev`, mở "Sách thử khối", bài "Hình". Dự án thử: `npm run dev`, mở `http://localhost:3100/figures`.

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, 274 test, build). Trên trình duyệt trong ứng dụng: 3 hình; nét, chữ đổi màu đúng ở 3 chủ đề; khung 375px không cuộn ngang, chữ trong hình khoảng 12,5px (hình trong ví dụ khoảng 11,4px); bấm dẫn chiếu tới hình; sửa hàm trong file hình thì hình đổi mà trang không tải lại; đặt màu ngoài bảng thì trang báo lỗi kèm bài, dòng, tên file hình; đã trả file thử về như cũ. Dự án thử, bản build chính thức: 3 hình, đổi 3 chủ đề, không có lỗi console.

**Chưa kiểm:** giới hạn 20 giây khi file hình chạy mãi; Node đúng bản 22.18; thời gian tải khi sách có nhiều hình; chấm rỗng trên hình thật; ba thư viện `fast*` còn lại; điện thoại thật, Firefox, Safari, trình đọc màn hình, bản in. Nội dung toán của bài thử do AI viết, **cần chủ dự án xem lại**.

### 01/12/2026: Nhóm 5 đạt

- **Đã làm:** ghi M1 nhóm 5 **Đạt** theo xác nhận của chủ dự án. Chủ dự án không báo riêng kết quả từng dòng kiểm.
- **Tiếp theo:** chuẩn bị M1 nhóm 6.

**Cùng ngày, chuẩn bị nhóm 6:** đọc khai báo kiểu của `fastcalc.js` (chỉ đọc), xem `package.json` của bốn thư viện `fast*`, chạy thử trong thư mục tạm về màu, khung hình, nội dung SVG và việc Node chạy file `.ts`; kết quả ghi ở `plan.md`. Chưa viết mã cho nhóm 6. Chưa thử: tiếp tuyến, phông chữ trong hình, Node 22.18, ba thư viện `fast*` còn lại.

### 01/12/2026: M1 nhóm 5, bài tập

**Đã làm:** thẻ `Hint`; kiểm thứ tự đề bài, gợi ý, lời giải (lỗi chỉ đúng dòng của thẻ đặt sai); kiểu bài tập; mở lần lượt; nhiều lời giải dạng tab; JSON phiên bản 5; bài thử "Bài tập" trong `books/block-samples/`; gỡ viền tạm; gói 0.9.0; lệnh `npm run preview:lan`. Chỉ còn `Figure` chưa hỗ trợ. Không thêm gói npm.

**Khác đề xuất:** phần mở dẫn chiếu được tách ra `use-ref-target.ts` để bài tập và tab dùng chung; thêm lệnh `preview:lan` vào `package.json`.

**Sửa thêm trong phạm vi:** `Hint`, `Solution` đặt trong danh sách trước đây không bị chặn, nay báo lỗi.

**Sửa test:** hai test lấy `Hint` làm ví dụ "thẻ chưa hỗ trợ" đổi sang `Figure`, như đã nêu trong đề xuất.

**Lỗi gặp khi làm:** mở thẳng địa chỉ có `#` tới thứ trong lời giải thì trình duyệt tự mở phần đó trước khi mã chạy, React báo không khớp; đã cho React bỏ qua riêng thuộc tính của thẻ đóng mở đó và thử lại, hết báo.

**Dự án thử `D:\mdx-books-test`:** cài gói 0.9.0, chép lại `books/block-samples`, thêm trang `/exercises`.

**Cách xem:** `npm run dev`, mở "Sách thử khối", bài "Bài tập". Thử trên điện thoại: `npm run preview:lan`, rồi mở `http://<địa chỉ IPv4 của máy tính>:3200` trên điện thoại cùng Wi-Fi.

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, 214 test, build). Trên trình duyệt trong ứng dụng: trạng thái ban đầu; mở lần lượt bằng `Tab`, `Enter`, `Space`, có viền tiêu điểm; đổi tab bằng mũi tên; đóng lại không ẩn dòng đã hiện; dẫn chiếu tới công thức trong tab của lời giải chưa hiện (bấm, bấm lại, mở thẳng địa chỉ); khung 375px không cuộn ngang, dòng mở cao 49px, tab 45px; chủ đề Giấy, Sepia, Đêm; HTML máy chủ gửi về có đủ 7 dòng, đều đóng, không ẩn; không có lỗi console sau khi sửa. Dự án thử, bản build chính thức: mở lần lượt, dẫn chiếu, và tab của nhóm 4. Lệnh `preview:lan`: mới thử bản dựng ở chế độ chỉ máy này (`-H localhost`).

**Chưa kiểm:** **chạm trên điện thoại thật**; mở từ thiết bị khác qua mạng (AI không tự mở ra mạng); tắt hẳn JavaScript trên trình duyệt; Firefox, Safari, trình đọc màn hình, bản in. Nội dung toán của bài thử do AI viết, **cần chủ dự án xem lại**.

### 01/12/2026: Nhóm 4 đạt; chốt phương án 1

- **Đã làm:** ghi M1 nhóm 4 **Đạt** theo xác nhận của chủ dự án; chủ dự án chọn phương án 1 (thuần chữ). Gỡ phương án 2, 3: xóa `demo/app/aux-variants.css`, trả `layout.tsx`, `device-frame.tsx`, `theme-choice.tsx` của demo về bản trước nhóm 4. Thư viện không đổi nên vẫn là gói 0.8.0.
- **Cách xem:** `npm run dev`, bài "Khối bổ trợ": không còn ba nút chọn phương án.
- **Đã kiểm:** `npm run check` đạt (kiểm kiểu, 187 test, build); trên trình duyệt trong ứng dụng không còn ba nút, tab còn đủ, không có lỗi console.
- **Tiếp theo:** chuẩn bị M1 nhóm 5.

**Cùng ngày, chuẩn bị nhóm 5:** xem phần bài tập trong bản cũ (chỉ đọc: `co-dien/index.css`, phần `Exercise` của `SemanticBlock.tsx`), viết đề xuất vào `plan.md`. Chưa viết mã. Chưa thử việc mở bản xem trước từ điện thoại.

### 01/12/2026: M1 nhóm 4, khối bổ trợ

**Đã làm:** thêm 13 thẻ khối và `Way`, `Step`; kiểu cho `Objectives`; quy tắc lồng khối và số lượng thẻ con; tab nhiều cách giải (`solutions-tabs.tsx`); thuật toán từng bước; JSON phiên bản 4; ba phương án trình bày ở web xem trước; bài thử "Khối bổ trợ" trong `books/block-samples/`; gói 0.8.0. Chỉ còn `Hint`, `Figure` chưa hỗ trợ. Không thêm gói npm.

**Khác danh sách file đã duyệt:** thêm `demo/app/aux-variants.css`; sửa `tsconfig.build.json` (khai thêm `dom`, nếu không thì không dựng được thư viện); sửa một dòng ở `tests/compiler.test.ts`: ví dụ "thẻ chưa hỗ trợ" đổi từ `Lemma` (nay đã hỗ trợ) sang `Hint`.

**Lỗi gặp khi làm:** test mới của AI bắt nhầm `aria-hidden` của KaTeX (đã sửa cách so); bản dựng thư viện báo thiếu kiểu `window`, `document` (đã sửa).

**Dự án thử `D:\mdx-books-test`:** cài gói 0.8.0, chép thêm `books/block-samples`, thêm trang `/blocks`, thêm lệnh biên dịch cuốn này vào `package.json`.

**Cách xem:** `npm run dev`, mở "Sách thử khối", bài "Khối bổ trợ". Ở dự án thử: `npm run dev`, mở `http://localhost:3100/blocks`.

**Đã kiểm:** `npm run check` đạt (kiểm kiểu, 187 test, build). Trên trình duyệt trong ứng dụng: nhãn và số các khối; đổi tab bằng chuột và phím mũi tên (vòng về đầu), `Tab` vào vùng nội dung có viền tiêu điểm; ghi chú trong tab ẩn thì ẩn, trong bước thì ở lề; dẫn chiếu vào tab ẩn mở đúng tab (bấm, bấm lại, mở thẳng địa chỉ có `#`); khung 375px không cuộn ngang, tab dài xuống dòng; ba phương án đổi được; chủ đề Đêm ở phần tab; HTML máy chủ gửi về có đủ mọi cách giải, không có thuộc tính ẩn; không có lỗi trên console. Ở dự án thử, bản build chính thức: đổi tab và dẫn chiếu chạy.

**Chưa kiểm:** tắt hẳn JavaScript trên trình duyệt thật (mới xem HTML máy chủ gửi về); phím `Home`, `End`; chủ đề Sepia; ba phương án ở chủ đề Đêm và khung điện thoại; điện thoại thật, Firefox, Safari, trình đọc màn hình, bản in. Nội dung toán của bài thử do AI viết, **cần chủ dự án xem lại**.

**Hạn chế đã biết:** lúc mới tải, có thể thấy đủ mọi cách giải trong chốc lát rồi mới thu thành tab. Nhãn "Dạng toán và phương pháp" (lấy theo `syntax.md`) khá dài khi hiện trong dẫn chiếu.

### 01/12/2026: Nhóm 3 đạt; đề xuất nhóm 4

- **Đã làm:** ghi M1 nhóm 3 **Đạt** theo xác nhận của chủ dự án. Xem bản mẫu cũ đã thiết kế những khối bổ trợ nào (chỉ đọc). Viết đề xuất nhóm 4 vào `plan.md`. Chưa viết mã.
- **Cách xem:** `plan.md`, mục "M1 nhóm 4: khối bổ trợ".
- **Chưa kiểm:** ba phương án và phần đổi tab chưa dựng. Việc rà bản mẫu cũ chỉ ở hai file CSS (`co-dien/index.css`, `chung/khoi.css`) và tài liệu phong cách.
- **Tiếp theo:** M1 nhóm 4, khi được cho phép.

### 01/12/2026: M1 nhóm 3, khối nền

**Đã làm:** cài `shiki` 4.6.0; thẻ `Example`, `Equation`, `Table`, bảng, đoạn mã; JSON phiên bản 3; `blocks.css`; chứng minh thu gọn được; trang đối chiếu dùng thêm CSS mẫu cũ của khối; sách thử `books/block-samples/`; gói 0.7.0, cài lại ở dự án thử. Khác danh sách đã duyệt: thêm `src/core/languages.ts`, `src/reader/code-view.tsx`; sửa `demo/next.config.ts`.

**Sự cố:** build web xem trước lỗi `failed to create junction point` do ổ exFAT (rủi ro đã ghi từ M0). Khắc phục bằng `transpilePackages: ["shiki"]`. Máy chủ xem trước đang chạy sẵn cần khởi động lại nếu không tự nạp cấu hình mới.

**Chủ dự án tự kiểm:** `npm run dev`, mở "Sách thử khối", theo bảng "M1 nhóm 3" ở plan.md. Xem lại phần toán trong sách thử vì do AI viết.

**AI đã kiểm:**
- `npm run check` đạt, 139 test (mốc `a5017e7`).
- Cửa sổ 1280: vị trí, bề rộng, cỡ chữ, độ dày vạch, kiểu nghiêng của định nghĩa, định lý, ví dụ, nhãn, tên khối, bảng trùng với trang đối chiếu khi đo; độ rộng một cột bảng lệch 6px.
- Chứng minh đóng mở bằng Enter và phím cách; đóng thì ghi chú bên trong cũng ẩn (xem bằng ảnh chụp).
- Ghi chú trong định nghĩa, chứng minh, ví dụ cùng một mép ở lề.
- Khung 375 với công thức đánh số dài, bảng 16 cột, dòng mã dài: mỗi thứ cuộn riêng, số công thức vẫn thấy, trang không cuộn ngang.
- Chủ đề Đêm xem bằng ảnh; không lỗi console ở thẻ mới. Đã hoàn tác nội dung thử.
- Dự án thử build đạt; lệnh đã cài biên dịch được sách thử khối, có tô màu.

**Lỗi AI phát hiện và đã sửa:** tên khối hiện thành "( Tên)"; lời gọi hàm tự viết trong Python không được tô màu.

**Đổi test:** bỏ các trường hợp đòi báo "bảng chưa hỗ trợ"; trường hợp "thẻ chưa hỗ trợ" đổi từ `Example` sang `Lemma`; một kỳ vọng về dấu cách quanh tên khối do AI viết sai đã sửa.

**Chưa kiểm:** bấm chuột vào dẫn chiếu để nhảy tới đích (mới kiểm đích có tồn tại); bảng, mã ở chủ đề Sepia; chứng minh kết thúc bằng công thức trên trang; trang dự án thử bằng trình duyệt ở bản 0.7.0; điện thoại thật; Firefox, Safari; trình đọc màn hình; bản in.

**Tiếp theo:** chủ dự án kiểm nhóm 3.

### 01/12/2026: Nhóm 2 đạt; đề xuất nhóm 3

- **Đã làm:** ghi M1 nhóm 2 **Đạt** và chủ dự án **đồng ý ba quy tắc chú thích**. Khảo sát kiểu khối của bản mẫu cũ (chỉ đọc). Viết đề xuất nhóm 3 vào `plan.md`. Chưa viết mã, chưa cài gói mới.
- **Cách xem:** `plan.md`, mục "M1 nhóm 3: khối nền".
- **Chưa kiểm:** `shiki` chưa cài, chưa thử; mới tra phiên bản và giấy phép của chính nó, chưa xem gói kéo theo.
- **Tiếp theo:** M1 nhóm 3, khi được cho phép.

### 01/12/2026: Chốt đầu trang kiểu A

- **Đã làm:** giữ kiểu A, gỡ kiểu B, C, thuộc tính `headerStyle`, nút đổi kiểu và `lesson-preview.tsx`; sửa test đầu trang. Gói 0.6.0, cài lại ở dự án thử. Cập nhật `plan.md`, `theme.md`, `ui-choices.md`, `architecture.md`.
- **Đã kiểm:** `npm run check` đạt, 99 test (giảm từ 103 vì bỏ trường hợp của B, C). Dự án thử build đạt. Trên web xem trước (máy chủ đã chạy sẵn, AI không tắt): bài đầu chương và bài thứ hai đúng kiểu A, không còn nút đổi kiểu, không lỗi console ở thẻ mới.
- **Chưa kiểm:** trang dự án thử bằng trình duyệt ở bản 0.6.0; các mục của bảng nhóm 2 do chủ dự án tự làm.
- **Tiếp theo:** chủ dự án xác nhận nhóm 2.

### 01/12/2026: M1 nhóm 2, bố cục

**Đã làm:** cài `remark-gfm` 4.0.1; chú thích thành ghi chú lề; JSON phiên bản 2; ba kiểu đầu trang; `layout.css`; nút đổi kiểu đầu trang và khung 1280; trang đối chiếu có đầu chương; sách mẫu thêm bài 2 của chương 1 và chương 2; gói 0.5.0, cài lại ở dự án thử và **bỏ giới hạn bề rộng 720px** trong `page.tsx` của dự án đó.

**Quy tắc cú pháp AI đặt thêm, cần chủ dự án xem:** mỗi chú thích dùng đúng một lần; định nghĩa không được dùng thì báo lỗi; chú thích chỉ gồm đoạn văn, không lồng nhau.

**Chủ dự án tự kiểm:** `npm run dev`, theo bảng "M1 nhóm 2" ở plan.md. Nút "Đầu trang A/B/C" và "Máy tính rộng (1280)" ở trang xem bài.

**AI đã kiểm:**
- `npm run check` đạt, 103 test.
- Cửa sổ 1280: cột 609px; bốn ghi chú (có một trong khối định lý, ba sát nhau) cùng mép trái, rộng 220px, không đè nhau; các dòng đầy 67–73 ký tự. Cột, số chương, tiêu đề, họa tiết, ghi chú **trùng vị trí và cỡ** với trang đối chiếu khi đo.
- Cửa sổ 960, 768, 375: không cuộn ngang toàn trang. Ở 768 cột canh giữa, ghi chú thụt trong dòng.
- Ba kiểu đầu trang đúng thành phần ở bài thứ hai; chương 2 hiện số II, khối đầu là 2.1.
- Hiệu ứng kết thúc sau 950ms trên thẻ đang hiển thị, mọi phần hiện rõ.
- Trang xem bài, trang đối chiếu và trang dự án thử không có lỗi console khi mở ở thẻ mới. Đã hoàn tác phần chú thích thử.

**Lỗi AI phát hiện và đã sửa:** lề trên của đầu chương tràn ra ngoài vùng theme, hở một dải màu khác ở đầu trang.

**Hạn chế đã biết:** trên màn hình rộng, đoạn có ghi chú không cuộn riêng, nên công thức trong dòng rất dài ở đoạn đó có thể tràn khỏi cột.

**Chưa kiểm:** bật "giảm chuyển động" thật (mới kiểm bằng test CSS); ghi chú rất dài so với đoạn văn ngắn liên tiếp; ghi chú trong danh sách trên trang (mới kiểm bằng test dữ liệu); điện thoại thật; Firefox, Safari; trình đọc màn hình; bản in.

**Tiếp theo:** chủ dự án kiểm và chọn kiểu đầu trang.

### 01/12/2026: Nhóm 1 đạt; đề xuất nhóm 2

- **Đã làm:** ghi M1 nhóm 1 **Đạt** theo xác nhận của chủ dự án. Khảo sát bố cục và đầu chương của bản mẫu cũ (chỉ đọc). Viết đề xuất nhóm 2 vào `plan.md`. Chưa viết mã, chưa cài gói mới.
- **Cách xem:** `plan.md`, mục "M1 nhóm 2: bố cục".
- **Chưa kiểm:** `remark-gfm` chưa cài, chưa thử; ba phương án đầu trang chưa dựng.
- **Tiếp theo:** M1 nhóm 2, khi được cho phép.

### 01/12/2026: Chốt công thức cách B, gỡ cách A

**Đã làm:** gỡ `mathml-fixes.ts`, trang `/math` và liên kết tới nó, CSS và test riêng của A. `@fontsource/stix-two-math` chuyển từ phụ thuộc của gói sang công cụ phát triển (chỉ còn trang đối chiếu dùng). Thêm test: gạch bỏ, khung, đường kẻ ngang và dọc, ℝ, ℒ. Gói lên 0.4.0, cài lại ở dự án thử. Cập nhật `plan.md`, `theme.md`, `ui-choices.md`, `architecture.md`, `syntax.md`.

**AI đã kiểm:** `npm run check` đạt, 74 test (giảm từ 98 vì bỏ test của A). Gói 0.4.0 không chứa mã của A; dự án thử không còn phông STIX, build đạt, mở trang thấy 14 công thức, đồ thị, không gọi địa chỉ ngoài, không lỗi console. Khởi động mới máy chủ xem trước: trang xem bài và trang đối chiếu không lỗi console ở thẻ mới; `/math` trả về 404.

**Ghi nhận:** lần kiểm đầu sau khi xóa trang bị lỗi do file kiểu cũ trong `demo/.next/types`; đã xóa thư mục tạm đó. Ai gặp lỗi tương tự thì xóa `demo/.next` rồi chạy lại.

**Chưa kiểm:** các mục của bảng nhóm 1 do chủ dự án tự làm; điện thoại thật; Firefox, Safari; ngắt mạng thật.

**Tiếp theo:** chủ dự án tự kiểm nhóm 1.

### 01/12/2026: Sửa chữ Việt ở cách B, dùng thử

**Đã làm:** thêm `src/compiler/vietnamese-text.ts`; đặt B làm mặc định; CSS theme nạp CSS KaTeX, cho chữ trong `\text` dùng phông bài, cỡ công thức 1,08; bỏ việc chặn build đối với gạch bỏ, khung, đường kẻ (chỉ cần cho A); thêm mẫu thử vào `/math`; gói lên 0.3.0 và cài lại ở dự án thử. **Yêu cầu Node của thư viện đổi từ 20.9 lên 22.12.** Cách A và phông STIX vẫn còn.

**Chủ dự án tự kiểm:** `npm run dev`, mở `/math` (liên kết đầu trang xem bài), xem cột B; gõ công thức chữ Việt của mình vào bài.

**AI đã kiểm:** `npm run check` đạt, 98 test, gồm: đủ bảng chữ cái thường và hoa được giữ liền; chiều cao, chiều sâu; `\hat` vẫn là dấu toán; chữ có dấu ngoài `\text` vẫn báo lỗi. Trên trang: dấu không bị nét phân số, căn, khung, gạch trên, gạch dưới chạm trong mẫu thử; bài mẫu ở khung 375 không cuộn ngang; không gọi địa chỉ ngoài; mở thẻ mới không có lỗi console. Thư viện đã dựng chạy bằng Node thuần; dự án thử build được bài có công thức chữ Việt.

**Lỗi gặp khi làm, đã sửa:** phép dò vài chữ bỏ sót "ì", "í" (test quét cả bảng chữ cái bắt được); lần sửa đầu chữ liền nhưng nét cắt ngang dấu (thấy khi nhìn mẫu khó); khai báo kiểu làm hỏng bước dựng thư viện. Một kỳ vọng test viết sai ("Ặ" chỉ có một dấu phía trên). Trong lúc sửa dở, máy chủ xem trước báo lỗi 500 (`fontMetricsData is not defined`); sau khi sửa xong không còn.

**Chưa kiểm:** trang `/math` ngoài các mẫu đã thử; trang dự án thử bằng trình duyệt ở bản 0.3.0 (mới kiểm build); Node 22.12 đến 22.19; trình đọc màn hình; Firefox, Safari; điện thoại thật; ngắt mạng thật.

**Tiếp theo:** chủ dự án kiểm và xác nhận.

### 01/12/2026: M1 nhóm 1, chữ và màu

**Đã làm:** cài ba gói phông đã duyệt; theme `classic` (phông, ba chủ đề, chữ); công thức dạng MathML có phần sửa lỗi; nút chủ đề; trang đối chiếu; trang so sánh công thức; đưa theme vào gói (phiên bản 0.2.0) và cài lại ở `D:\mdx-books-test` (đã sửa `layout.tsx`, `page.tsx` ở đó). Tạo `theme.md`, `ui-choices.md`.

**Khác danh sách đã duyệt:** không sửa `lesson-view.tsx`, thay bằng `theme-root.tsx`; thêm các component trong `demo/`; thêm `layout.tsx`, `preview.css`.

**Chủ dự án tự kiểm** (`npm run dev`, mở bài "Đạo hàm"): theo bảng "M1 nhóm 1" ở plan.md. Liên kết "Đối chiếu bản cũ" và "So hai cách hiển thị công thức" nằm đầu trang xem bài. Dự án thử: `Set-Location D:\mdx-books-test`, `npm run dev`, mở `http://localhost:3100`.

**AI đã kiểm:**
- `npm run check` đạt, 87 test.
- Ba chủ đề: màu nền, màu chữ, cỡ chữ của bản mới và trang đối chiếu trùng nhau khi đo; màu nhấn trùng. Phông thân bài và phông công thức được nạp.
- Chữ "Ễ Ữ Ặ Ợ ỷ" ở chữ thường, nghiêng, đậm, đậm nghiêng, tiêu đề và `\text` (cách A): không thấy lệch trong ảnh chụp. Đã hoàn tác bài thử.
- Khung điện thoại, chủ đề Đêm: bài không cuộn ngang, đoạn canh trái.
- Trang không gọi địa chỉ nào ngoài máy chủ của nó; dự án thử cũng vậy, có đủ phông và màu.

**Phát hiện về cách A** (kế hoạch đã duyệt là tạm dùng A):
- `\mathbb{R}` và các kiểu chữ toán bị hiện thành chữ thường. Đã sửa bằng cách đổi sang ký tự Unicode.
- `\cancel`, `\boxed`, đường kẻ `array` bị mất mà không báo. **Chưa sửa được cách vẽ**; đã cho build dừng và báo lỗi.
- Căn cột `aligned`, `cases` khác cách B. Chưa sửa.
- Cách B hiện đủ các mẫu trên nhưng lệch dấu chữ Việt.

**Đổi test:** test công thức hóa học trước đòi JSON có chữ "katex", nay đòi có thẻ `<math` vì dạng đầu ra đã đổi. Test khoảng trắng trong `\text` ban đầu viết sai kỳ vọng (KaTeX dùng khoảng trắng không ngắt), đã sửa ở phần chuẩn bị dữ liệu của test.

**Chưa kiểm:** ngắt mạng thật rồi tải lại; điện thoại thật; Firefox, Safari; trình đọc màn hình; tương phản màu; công thức ngoài các mẫu đã thử.

**Tiếp theo:** chủ dự án kiểm và chọn A hoặc B. Chưa làm nhóm 2.

### 01/12/2026: Đóng M0; đề xuất M1 nhóm 1

- **Đã làm:** ghi bước 4 **Đạt** theo xác nhận của chủ dự án và đóng M0. Khảo sát chữ, màu, cách dựng công thức của dự án cũ (chỉ đọc). Viết đề xuất M1 nhóm 1 vào `plan.md`. Chưa viết mã, chưa cài phông.
- **Đính chính:** trước đây AI bảo chủ dự án mở các trang mẫu giao diện cũ bằng `Invoke-Item` khi chưa mở thử. Các trang đó nạp file `.tsx` nên cần máy chủ phát triển (Vite) mới hiện nội dung; mở trực tiếp file nhiều khả năng ra trang trống.
- **Phát hiện:** dự án cũ hiển thị công thức bằng MathML với phông STIX Two Math, có mã sửa ba lỗi của KaTeX ở dạng này (chữ Việt trong `\text`, dấu đạo hàm, khoảng cách tên hàm). Bản mới đang hiển thị bằng HTML và phông riêng của KaTeX.
- **Chưa kiểm:** hai cách hiển thị công thức chưa được dựng cạnh nhau; phông chưa tải.
- **Tiếp theo:** M1 nhóm 1, khi được cho phép.

### 01/12/2026: M0 bước 4, đóng gói và cài thử

**Đã làm:** thêm đuôi file vào `import` trong `src/`; thêm cấu hình dựng, ba lối vào `index.ts`, lệnh `build:lib`, `pack:lib`; sắp lại `package.json` (phiên bản 0.1.0); đóng gói `mdx-books` (khoảng 14 KB) và `fastcalc.js` (khoảng 260 KB, trong `vendor/`); tạo dự án thử `D:\mdx-books-test`. Khác danh sách đã duyệt: thêm ba file `index.ts`; sửa dòng đầu và câu hướng dẫn của `cli.ts`.

**Chủ dự án tự kiểm:**
1. Mở PowerShell tại `D:\mdx-books-test`, chạy `npm run dev`, mở `http://localhost:3100`: thấy bài mẫu.
2. Mở `D:\mdx-books-test\package.json`: `mdx-books` và `fastcalc.js` trỏ tới `file:packages/...tgz`.
3. Cuối trang: có đồ thị `y = x²`.
4. Tắt máy chủ (`Ctrl+C`), chạy `npm run build`: không lỗi.

**AI đã kiểm:** `npm run check` ở dự án chính đạt, 49 test. Ở dự án thử: cài được, `mdx-books` là bản chép chứ không phải liên kết, `npm run build` đạt, trang hiện đủ khối và công thức, có đồ thị, không có lỗi console. Thư mục gốc `fastcalc.js` không đổi file nào sau khi đóng gói (so 706 file, không tính `node_modules`, `.git`). Đã tắt máy chủ thử.

**Phát hiện:**
- Gọi `plot` với đoạn [-3, 3], `fastcalc.js` tự chọn khung nhìn x ∈ [-2,45; 2,45], y ∈ [-0,6; 6,6], nên đồ thị bị cắt trước x = ±3 (nơi y = 9). AI chưa tìm hiểu thư viện có tùy chọn đổi khung nhìn không. Không sửa, không viết lại phần này.
- Cấu hình soi toàn bộ khai báo kiểu AI đặt ban đầu ở dự án thử làm build lỗi ở file của Next.js; đã đổi về mặc định (xem `architecture.md`).
- Dự án thử: `npm audit` báo 4 mục mức thấp, cùng nguồn KaTeX cũ qua `remark-math`.
- Trang dự án thử không có viền khối: trình đọc chưa có CSS.

**Chưa kiểm:** `dist/` của `fastcalc.js` có khớp mã nguồn mới nhất không; cập nhật gói đã cài; cài trên máy khác hay Vercel; chủ dự án tự chạy.

**Tiếp theo:** chủ dự án kiểm.

### 01/12/2026: Bước 3 đạt; đề xuất bước 4

- **Đã làm:** ghi M0 bước 3 **Đạt** theo xác nhận của chủ dự án. Đọc `package.json` của 4 thư viện `fast*` (chỉ đọc); chạy đóng gói ở chế độ xem trước (không ghi file) cho `fastcalc.js` và `fastgeo`. Viết đề xuất bước 4 vào `plan.md`. Chưa viết mã, chưa tạo thư mục thử.
- **Cách xem:** `plan.md` mục 5, "Cách làm và file của bước 4".
- **Chưa kiểm:** cách dựng thư viện đề xuất; `dist/` của `fastcalc.js` có khớp mã nguồn không; việc cài hai gói vào dự án ngoài.
- **Tiếp theo:** M0 bước 4, khi được cho phép.

### 01/12/2026: M0 bước 3, xem trước và báo lỗi

**Đã làm:** trang chọn sách, danh sách bài, trang xem bài với ba nút khung, tự cập nhật, báo lỗi tiếng Việt, quét nhiều sách. Không thêm gói npm. Khác danh sách đã duyệt: thêm `demo/lib/books.ts`, `demo/components/error-box.tsx`; sửa `src/compiler/parse-lesson.ts`, `tests/compiler.test.ts`; đánh dấu `turbopackIgnore` cho đường dẫn thư mục sách để hết cảnh báo build.

**Chủ dự án tự kiểm:** chạy `npm run dev` (không cần `book:build`), mở `http://localhost:3000`, chọn "Đạo hàm", chọn bài, rồi làm theo bảng "Bước 3" ở plan.md mục 5. File để sửa: `books/derivative/chapter-01/01-tangent-line/lesson.mdx`.

**AI đã kiểm:**
- `npm run check` đạt, 44 test, gồm 6 lỗi trong bảng (số dòng mong đợi tính từ chữ trong bài).
- Trên trang đang mở: sửa file thì nội dung đổi sau khoảng 0,7 giây (một lần đo), không tải lại trang; xóa `</Proof>` hiện lỗi dòng 29 đúng với file; sửa lại thì bài trở về.
- Ba khung có bề rộng bên trong 375, 768 và theo cửa sổ (749 lúc đo); bài mẫu không cuộn ngang. Cửa sổ lúc đo hẹp hơn 768 nên vùng chứa khung máy tính bảng cuộn ngang.
- Qua yêu cầu tải trang (không phải bấm trong trình duyệt): chép sách (trước và sau khi đổi `id`), danh sách bài, mở bài, thêm thư mục bài không tồn tại, cuốn gốc vẫn mở, xóa bản chép; 5 lỗi còn lại của bảng hiện kèm file, dòng, cột. Đã hoàn tác và xóa bản thử.

- Thử tạm công thức rất dài trên khung 375: trang không cuộn ngang; công thức và đoạn văn chứa nó cuộn trong chỗ của mình. Đã hoàn tác.

**Lỗi AI phát hiện và đã sửa:**
- Dò bộ đọc MDX trước khi viết: lỗi thiếu thẻ đóng không kèm số dòng riêng; đã lấy vị trí từ câu thông báo.
- Khi xem trên trang: mất dấu đầu dòng của danh sách; khung bị thừa thanh cuộn.

**Đổi test:** test "thiếu thẻ đóng" trước đây chỉ đòi thông báo có chữ "MDX"; nay đòi đúng câu "Thiếu thẻ đóng cho <Proof>".

**Chưa kiểm:** trình duyệt của chủ dự án; khởi động mới `npm run dev` (AI dùng máy chủ đã chạy sẵn ở cổng 3000, không tắt nó); thao tác vuốt để cuộn công thức dài; sách nhiều chương, nhiều bài trên web; thư mục sách rất lớn; điện thoại thật.

**Tiếp theo:** chủ dự án kiểm. Chưa làm bước 4.

### 01/12/2026: Bước 2 đạt; đề xuất bước 3

- **Đã làm:** ghi M0 bước 2 **Đạt** theo xác nhận của chủ dự án. Viết đề xuất cách làm và file cho bước 3 vào `plan.md`. Chưa viết mã bước 3.
- **Cách xem:** `plan.md` mục 5, "Cách làm và file của bước 3".
- **Chưa kiểm:** cách tự cập nhật và khung thiết bị mới là đề xuất, chưa thử.
- **Tiếp theo:** M0 bước 3, khi được cho phép.

### 01/12/2026: M0 bước 2, bài mẫu lên trang

**Đã làm:**
- Trước khi viết mã: thêm `Proof` vào bài mẫu và ghi duyệt (`b1bdaa4`).
- Cài các gói đã duyệt, bản cố định.
- Viết `src/core`, `src/compiler`, `src/reader`; sách mẫu `books/derivative/`; test; trang demo đọc JSON; xóa `probe.ts`. Thêm lệnh `book:build`, `test`; `check` chạy thêm test.
- Khác danh sách file đã duyệt: thêm `src/compiler/errors.ts`, `demo/app/preview.css`; sửa `demo/app/layout.tsx`, `demo/tsconfig.json`, `.gitignore`.

**Chủ dự án tự kiểm** (PowerShell tại thư mục dự án):
1. `npm run book:build -- books/derivative`, rồi `npm run dev` (nếu đang chạy sẵn thì tắt và chạy lại), mở `http://localhost:3000`.
2. So trang với `books/derivative/chapter-01/01-tangent-line/lesson.mdx`: đủ nội dung, đúng thứ tự, không lộ thẻ hay dấu `$`.
3. Số khối: Định nghĩa 1.1, Định lý 1.2, Bài tập 1.1. Chỗ dẫn chiếu hiện "Định nghĩa 1.1".
4. Chép khối `Definition`, đổi `id`, đặt trước `Theorem`; chạy lại lệnh build, tải lại trang: định nghĩa mới 1.2, định lý 1.3.
5. Tự gõ thêm một đoạn có công thức; build, tải lại: hiện đúng.
6. Mở `.mdx-books/derivative/lessons/tangent-line.json`: thấy nội dung vừa sửa.

**AI đã kiểm:** `npm run check` đạt, 27 test. Trên trang: số khối, dẫn chiếu, không lộ thẻ hay `$`, không có công thức lỗi, không có lỗi console (ở lần mở đầu); thử mục 4 và 5 đạt; đã hoàn tác phần sửa thử. Với mục 6 chỉ kiểm bằng lệnh rằng JSON chứa khối mới.

**Lỗi AI phát hiện và đã sửa:** công thức có chữ Việt trong `\text{...}` bị báo sai. 25 test đầu không phủ trường hợp này; lỗi lộ ra khi thử trên bài thật. Đã thêm 2 test, thấy một test hỏng, sửa, rồi đạt.

**Hạn chế đã biết:** chữ có dấu chồng như "ễ" trong công thức hiển thị lệch dấu (bộ chữ KaTeX thiếu chữ này). Đề xuất xử lý ở M1 nhóm 1 (chữ và màu).

**Ghi nhận:** `npm audit` báo 3 mục mức thấp, xem `architecture.md`. Khi AI kiểm, đã có sẵn một máy chủ `next dev` ở cổng 3000 do tiến trình khác chạy; AI dùng nó để xem, không tắt. Máy chủ đó khởi động trước khi cài gói mới.

**Chưa kiểm:** trình duyệt của chủ dự án; trang khi chưa build lần nào; khởi động mới `npm run dev` sau khi cài gói; sách nhiều chương trên web (mới kiểm bằng test); lệnh cảnh báo thư mục không được liệt kê; phần lớn lỗi của `book.yaml`, `chapter.yaml`.

**Tiếp theo:** chủ dự án kiểm. Chưa làm bước 3.

### 01/12/2026: Bước 1 đạt; đề xuất bước 2

- **Đã làm:** ghi M0 bước 1 **Đạt** theo xác nhận của chủ dự án. Viết đề xuất công cụ và file cho bước 2 vào `plan.md`; cập nhật `architecture.md`. Chưa cài gói mới, chưa viết mã bước 2.
- **Cách xem:** `plan.md` mục 5, "Công cụ và file của bước 2".
- **Chưa kiểm:** các gói đề xuất mới được tra phiên bản và giấy phép của chính gói đó; chưa cài, chưa thử tương thích, chưa xem các gói kéo theo.
- **Phát hiện:** bài mẫu `syntax.md` mục 10 thiếu `Proof` dù tiêu chí bước 2 có liệt kê; đã đề xuất bổ sung, chờ duyệt.
- **Tiếp theo:** M0 bước 2, khi được cho phép.

### 01/12/2026: M0 bước 1, Next.js trên ổ D

**Đã làm:**
- Tạo `package.json`, `package-lock.json`, `.gitignore`, `.claude/launch.json` (để ứng dụng Claude chạy được trang xem trước), `demo/` (4 file), `src/core/probe.ts`.
- Cài bản cố định: `next` 16.4.6, `react` 19.3.1, `react-dom` 19.3.1, `typescript` 5.9.3, `@types/node` 22.20.7, `@types/react` 19.3.3, `@types/react-dom` 19.3.0. Chạy với Node 22.20.0, npm 11.6.2.
- Chọn TypeScript 5.9.3 dù npm đã có 7.0.2: chọn bản cũ hơn để tránh rủi ro tương thích. **Chưa thử bản 6 và 7.**
- Lệnh `dev` gắn `-H localhost` để trang thử chỉ mở trên máy này.
- Sửa một dòng ở `AGENTS.md` mục 0: câu "giai đoạn hiện tại là thảo luận" không còn đúng, đổi thành chỉ viết mã cho việc đã được cho phép.

**Chủ dự án tự kiểm** (mở PowerShell tại thư mục dự án):
1. `npm run dev`, mở `http://localhost:3000`: thấy tiêu đề "mdx-books: trang thử bước 1", dòng chữ có dấu và dòng lấy từ `probe.ts`.
2. Sửa chữ trong thẻ `<h1>` ở `demo/app/page.tsx`, lưu: trang đổi theo.
3. Sửa chuỗi trong `src/core/probe.ts`, lưu: dòng cuối trên trang đổi theo.
4. Nhấn `Ctrl+C`, chạy `npm run check`: kết thúc không lỗi.
5. Trong `src/core/probe.ts`, thay cả chuỗi (gồm dấu nháy) bằng `123`, chạy lại `npm run check`: báo `error TS2322` ở `src/core/probe.ts`. Hoàn tác thì hết lỗi.

**AI đã kiểm:** cả 5 mục trên đều đạt khi AI chạy. Mục 2, 3: trang đổi mà không tải lại trang. Cài đặt báo 0 lỗ hổng đã biết (`npm audit`). Next.js không sửa `AGENTS.md`. Trên ổ exFAT chưa thấy lỗi nào trong các phép thử này.

**Ghi nhận:** một thẻ trình duyệt cũ có báo lỗi kết nối WebSocket sau khi máy chủ được khởi động lại; mở thẻ mới thì kết nối được, không có lỗi.

**Chưa kiểm:** trình duyệt riêng của chủ dự án; chạy lâu dài trên exFAT; số lượng file lớn; `demo/` dùng thư viện ngoài được khai trong mã `src/`.

**Tiếp theo:** chủ dự án kiểm. Chưa làm bước 2.

### 01/12/2026: Nhiều sách thử và trang chọn sách (trước M0)

- **Đã làm:** chủ dự án duyệt thêm trang chọn sách vào M0 bước 3. Cập nhật `plan.md` (quyết định, lộ trình, tiêu chí bước 3), `AGENTS.md` (quy tắc "Sách thử nghiệm"; quy tắc cập nhật mọi file liên quan), `book-structure.md`, `architecture.md`. `README.md` không đổi vì không thêm hay chuyển tài liệu.
- **Cách xem:** `plan.md` mục 5, bảng "Bước 3"; `AGENTS.md` mục 4 và 8.
- **Chưa kiểm:** chưa có mã và chưa có `books/`, nên trang chọn sách chưa tồn tại.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Gộp kế hoạch sửa vào file đánh giá (trước M0)

- **Đã làm:** chủ dự án duyệt cách "một chủ đề, một file"; cập nhật mẫu và danh sách trong `docs/reviews/README.md`; đổi quy tắc thành "Đánh giá và kế hoạch sửa" trong `AGENTS.md`; cập nhật mô tả ở `README.md`, `architecture.md`. Không tạo thư mục mới.
- **Cách xem:** mở `docs/reviews/README.md`.
- **Chưa kiểm:** chưa có bản đánh giá nào để thử mẫu và quy tắc.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Nơi lưu đánh giá (trước M0)

- **Đã làm:** chủ dự án duyệt; tạo `docs/reviews/README.md` (danh sách trống và mẫu); thêm quy tắc "Lưu đánh giá" vào `AGENTS.md`; cập nhật `README.md`, `architecture.md`. Chưa chép lại đánh giá cũ trên chat.
- **Cách xem:** mở `README.md`, bấm liên kết "Đánh giá".
- **Chưa kiểm:** chưa có bản đánh giá nào để thử quy tắc.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Sắp xếp tài liệu (trước M0)

- **Đã làm:** chuyển tài liệu vào `docs/project/`, `docs/authoring/`, `docs/technical/`; đổi `PLAN.md`, `PROGRESS.md` thành `plan.md`, `progress.md`; tạo `README.md`; sửa đường dẫn và quy tắc đặt tên, đặt tài liệu. Không đổi quyết định về sản phẩm, chưa viết mã.
- **Cách xem:** mở `README.md` rồi bấm từng liên kết.
- **Đã kiểm:** liên kết giữa các file `.md` trỏ tới file có thật (kiểm bằng lệnh). **Chưa kiểm:** liên kết tới tiêu đề trong trang; việc công cụ AI khác đọc đúng đường dẫn mới.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Chốt cấu trúc dự án (trước M0)

- **Đã làm:** chủ dự án duyệt cấu trúc; viết `docs/architecture.md`; đổi thư mục web xem trước từ `app/` thành `demo/`; thay sơ đồ trong `PLAN.md` bằng dẫn chiếu; thêm phép thử `demo/` dùng mã trong `src/` vào tiêu chí M0 bước 1. Chỉ sửa tài liệu.
- **Cách xem:** mở `docs/architecture.md`; xem `PLAN.md` mục 3.3 và bảng "Bước 1" ở mục 5.
- **Chưa kiểm:** Next.js trên exFAT; `demo/` dùng mã trong `src/`.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Tạo file theo dõi tiến độ

- **Đã làm:** tạo `PROGRESS.md`; thêm quy tắc cập nhật vào `AGENTS.md`; chuyển trạng thái hiện tại từ `PLAN.md` sang đây.
- **Cách xem:** mở file này.
- **Chưa kiểm:** chưa biết công cụ AI khác có tuân theo quy tắc cập nhật không.
- **Tiếp theo:** M0 bước 1, khi chủ dự án cho phép.

### 01/12/2026: Giai đoạn thảo luận (ghi lại từ lịch sử git)

File này chưa có vào lúc đó. Danh sách dưới đây tóm tắt các mốc đã lưu. Toàn bộ là **tài liệu**, không có mã.

| Mốc git | Nội dung |
|---|---|
| `a0b7927` | Tạo kế hoạch, quy tắc và bản nháp cú pháp |
| `e3ccbf7` | Chốt cách xử lý lựa chọn nhỏ; quy tắc bám lộ trình |
| `ce3a516` | Quy tắc tự khuyến nghị bước tiếp theo |
| `be6dd4f` | Chốt ba mức duyệt; tên file, thư mục bằng tiếng Anh |
| `0c9713f` | Viết đầy đủ tài liệu cú pháp và cấu trúc sách |
| `5cfc449` | Nhiều lời giải, thẻ `Table`; duyệt hai tài liệu |
| `1f2d760` | Duyệt `AGENTS.md` |
| `57d0328` | Thêm tiêu chí nghiệm thu M0 và M1; quy tắc nghiệm thu. **Tiêu chí M0 chưa được duyệt** |
