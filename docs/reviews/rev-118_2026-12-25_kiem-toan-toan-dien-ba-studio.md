# `rev-118` — Kiểm toán toàn diện ba studio: Remotion, SlideKit và MDX-Book

- **Ngày:** 2026-12-25
- **Trạng thái:** 🔴 Khung kiến trúc, phần dùng chung và vệ sinh mã đạt tốt. Hai đường giao sản phẩm chính đang hỏng (bản build của MDX-Book và lệnh xuất video của Remotion), và các cổng kiểm tra hiện có không phát hiện được
- **Phạm vi:** `remotion-studio` · `slidekit-studio` · `mdx-book-studio` · gói dùng chung `studio-shell`, `scene-renderer`, `domain-visuals`
- **Tiền nhiệm (Trước đó):** [rev-098 — Hậu kiểm đồng bộ ba studio](rev-098_2026-12-21_hau-kiem-plan-075-dong-bo-ba-studio.md) · [rev-110 — Kiểm toán 12 gói](rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md) · [rev-117 — Hậu kiểm plan-081](rev-117_2026-12-25_hau-kiem-toan-dien-plan-081-gd8.md)
- **Kế nhiệm (Tiếp theo):** [guide-008 — Mô tả chuẩn hóa](../guide/guide-008_2026-12-25_mo-ta-chuan-hoa-he-interface-ba-studio.md) · [plan-087 — Chuẩn hóa hệ Interface](../plans/plan-087_2026-12-25_chuan-hoa-he-interface-ba-studio.md) (thay plan-086 đã đóng)
- **Nguyên tắc:** chỉ đọc và đo, không sửa mã studio. Mọi thử nghiệm phá mã đều làm trong một bản sao sạch ngoài kho

## 1. Kết luận điều hành

**Ba studio chưa chuẩn hóa xong và chưa sẵn sàng để phát hành.** Nền móng thì đáng giữ: 48/48 hình domain là một bộ dùng chung thật, không có import chéo giữa các môn, mã sạch và có 1.524 test đang đạt ở ba studio.

Năm điều quan trọng nhất:

1. **Bản build của MDX-Book mở ra trang trắng ở mọi đường dẫn đã thử**, trong khi `npm run build` báo thành công và 1.196 test đều đạt (F-01).
2. **Lệnh xuất video của Remotion dừng ngay lập tức.** Studio làm video hiện chỉ xem trước được, không xuất được theo tài liệu (F-02).
3. **Một số hình khoa học dạy sai** và hiện ở cả ba studio, ví dụ bảng xét dấu cho x − 1 bằng 0 ở giữa 1 và 3 (F-03).
4. **Cổng kiểm tra báo đạt khi không đo.** Trong 9 lỗi tôi cố ý cài vào, cổng đối xứng 30 mục không nhận ra lỗi nào theo đúng bản chất (F-04). Không có CI nào chạy cho ba studio (F-05).
5. **Ở theme Blueprint của SlideKit, công thức gần như không đọc được**, dù chân trang ghi "WCAG AA" (F-08).

| Mức | Số lượng | Ý nghĩa |
| --- | ---: | --- |
| P0 | 3 | Sản phẩm không dùng được, hoặc nội dung dạy sai |
| P1 | 12 | Lỗi người dùng gặp, hoặc cổng kiểm tra không bảo vệ được sản phẩm |
| P2 | 11 | Nợ kỹ thuật, tài liệu cũ, khác biệt nhỏ |

Các báo cáo trước ghi "48/48", "28/28", "13/13 PASS" là đúng với thứ các cổng đó đo: tệp có tồn tại và tên có khớp. Chúng không chứng minh sản phẩm chạy được hay hình vẽ đúng.

## 2. Phạm vi và phương pháp

| Việc | Cách làm | Kết quả |
| --- | --- | --- |
| Cài đặt từ bản sao sạch | `npm run cloud:setup` | **Lỗi, exit 1** (F-06) |
| Kiểm tra nhanh | `npm run cloud:smoke` | **Lỗi, exit 1** ở `fastdocs`; phần của ba studio đạt |
| Lint, test, build ba gói dùng chung | Lệnh của từng gói | Đạt |
| Remotion | lint · 201 test · build · build:libs | Đạt |
| SlideKit | lint · 127 test · build · verify:lib | Đạt |
| MDX-Book | typecheck · 1.196 test · build · build:lib | Lệnh đạt, **nhưng bản build trắng trang** (F-01) |
| `verify:interface-symmetry` · `verify:ecosystem` | Chạy nguyên trạng | "PASS" · "13/13 PASS" |
| MDX-Book `perf` · `test:host` | Chạy nguyên trạng | **Lỗi**, thiếu thư mục đầu vào (F-20) |
| Mở bản chạy thật | Chromium: 28 template × 4 theme, 48 domain, primitives, 97 ví dụ video, 7 sách và 34 bài | Xem mục 4 |
| Hình học thật | Chạy lại bộ đo trong trình duyệt thay cho nhánh dự phòng tĩnh | Xem F-04 |
| Tiếp cận | axe-core, WCAG 2 A và AA | F-08, F-14 |
| Kiến trúc | Phân tích cây cú pháp 940 tệp thư viện | F-17 |
| Độ nhạy của cổng | Cài 9 lỗi có chủ đích vào bản sao | F-04 |
| Xuất video | Gọi `@remotion/cli` 4.0.548 theo tài liệu | F-02 |

## 3. Ma trận theo studio

| Tiêu chí | Remotion | SlideKit | MDX-Book |
| --- | :---: | :---: | :---: |
| Lint, test, lệnh build | ✅ | ✅ | ✅ |
| Bản build mở được | ✅ | ✅ | 🔴 trắng trang |
| Giao được sản phẩm cuối | 🔴 không xuất được video | ✅ xem được; chưa thử xuất PDF | 🔴 chỉ đọc được ở chế độ dev |
| 28 template hiển thị | ✅ | ✅ | ✅ (dev) |
| 48 domain giống nhau ở ba nơi | ✅ | ✅ | ✅ |
| Nội dung khoa học đúng | 🔴 F-03 | 🔴 F-03 | 🔴 F-03 |
| 4 theme áp dụng đủ | ✅ | 🔴 F-08, F-09 | 🟡 bộ kiểm toán không áp theme |
| Template đạt hình học (máy bàn) | 27/28 | **13/28** | 26/28 |
| Domain đạt hình học | chưa đo riêng | 36/48 | 46/48 |
| Ví dụ mẫu chạy được | **93/97** | Không thấy lỗi ở màn đã mở | 34/34 bài mở được, ảnh hỏng (F-07) |
| Hướng phụ thuộc trong thư viện | 🟡 1 chu trình 144 tệp | 🟡 32 import ngược | ✅ 1 import ngược |
| Có CI | 🔴 | 🔴 | 🔴 |

## 4. Phát hiện theo mức độ

### P0 — phải sửa trước mọi việc khác

#### F-01. Bản build MDX-Book là trang trắng

- **Bằng chứng:** mọi đường dẫn đã thử (`/`, `#/templates`, `#/components`, các trang `?audit=…`) ném `Cannot read properties of null (reading 'useState')`; trang có 0 ký tự. Lặp lại được ở cả bản sao sạch lẫn bản làm việc.
- **Nguyên nhân, đã chứng minh:** bản build chứa hai bản React. `mdx-book-studio/vite.config.ts` thiếu `resolve.dedupe: ['react', 'react-dom']`. Thêm dòng này thì trang chạy.
- **Vì sao test không thấy:** `vitest.config.ts:7` có dòng đó, nên test chạy trong điều kiện khác với sản phẩm.
- **Còn lại sau khi sửa:** bản build vẫn không đọc được sách ("Examples 0", HTTP 404), vì dịch vụ thư viện sách chỉ tồn tại trong máy chủ dev. Cần quyết định bản build dùng để làm gì.

#### F-02. Không xuất được video từ Remotion Studio

- **Bằng chứng:** lệnh trong `docs/guide/video-export-guide.md` dừng với `ENOENT … remotion-studio/src/libs`.
- **Rào cản 1:** `remotion.config.js` còn trỏ tới `src/libs`, các module con cũ và những thư mục `fast*-ver-2` không còn tồn tại; tệp chỉ biết 4 trong 12 gói tính toán.
- **Rào cản 2:** `scene-renderer/dist` và `domain-visuals/dist` import không có đuôi tệp (`'./types'`) trong gói khai báo ES module. Webpack của Remotion và Node đều từ chối.
- **Đã chứng minh:** với cấu hình tạm bỏ qua hai rào cản, một khung hình xuất đúng. Tôi chưa xuất trọn một video.
- Không có test hay cổng nào chạm tới việc xuất.

#### F-03. Hình khoa học sai trong gói dùng chung, hiện ở cả ba studio

| Hình | Sai ở đâu | Vị trí |
| --- | --- | --- |
| Bảng xét dấu | Số 0 của x − 1 nằm giữa 1 và 3, dòng f(x) cũng sai, 2 dấu cuối bị đẩy ra ngoài hình. Dữ liệu mẫu sai cấu trúc và hàm vẽ không kiểm tra đầu vào | `domain-visuals/src/catalog.ts:51`, `src/math/index.tsx:283` |
| Giản đồ pha | Cung φ vẽ tới U_L (90°) nhưng nhãn ghi 36,9° | `src/physics/extra-visuals.tsx:344` |
| Mặt phẳng tọa độ | "y = x²" vẽ bằng 3 điểm nên thành chữ V | `src/catalog.ts:95` |
| Chuẩn độ, động học phản ứng | Đường gấp khúc 4 và 3 điểm thay cho đường cong | `src/catalog.ts` |
| Đồ thị có trọng số | Mẫu dùng tên thuộc tính không tồn tại (`label`) nên trọng số không hiện | `src/catalog.ts` |
| Cây xác suất | Nhãn "P(A∩B) = 0.42" bị cắt ở mép phải | hàm vẽ ProbabilityTree |

Giản đồ pha là lỗi của hàm vẽ. Các dòng về đường cong và đồ thị là lỗi dữ liệu mẫu, nhưng người học nhìn thấy như nhau. Catalog khai báo kiểu `Record<string, unknown>` nên trình biên dịch không báo được.

### P1 — lỗi người dùng gặp, hoặc cổng không bảo vệ

#### F-04. Các cổng kiểm tra báo đạt khi không đo

Tôi cài từng lỗi vào bản sao rồi chạy các cổng liên quan:

| Lỗi cài vào | Đối xứng 30 mục | Lint | Test | Build / hình học |
| --- | :---: | :---: | :---: | :---: |
| Sơ đồ Venn SlideKit trả về rỗng | lọt | lọt ¹ | lọt | hình học lọt |
| Bảng xét dấu đảo mọi dấu | lọt | – | lọt ở 3 bộ test | – |
| Làm trong suốt mọi công thức SlideKit | bắt ² | – | lọt | hình học lọt |
| Video ví dụ ném lỗi khi mở | lọt | lọt | lọt | build lọt |
| Một mục sách trả về rỗng | lọt | lọt | **bắt** | hình học lọt |
| Gỡ `dedupe` React của SlideKit (đã kiểm: app trắng trang) | lọt | lọt | lọt | build lọt |
| Import chéo môn, viết nhiều dòng | lọt | lọt | lọt | – |
| `Math.random` trong cảnh video | lọt | lọt | lọt | – |
| Chữ 3 px trong template Remotion | lọt | lọt | lọt | – |

¹ Lần đầu lint báo lỗi kiểu do cách tôi viết đoạn phá; viết lại hợp lệ thì lọt.
² Chỉ vì tôi tạo một tệp CSS mới và cổng cấm tệp rời. Cổng không nhận ra chữ bị ẩn.

- `verify:interface-symmetry` chỉ đọc tên tệp và so chuỗi, không vẽ gì.
- `verify:geometry` của SlideKit in PASS bằng nhánh dự phòng tĩnh. Đo thật: template 13/28, domain 36/48, diagram 3/7, do chữ nhỏ hơn 11 px (có chỗ 7 px).
- `verify:geometry` của MDX-Book gọi sai hàm trình duyệt (`verify-book-geometry.mjs:140`), nên chế độ trình duyệt chưa từng chạy được.
- `verify-template-geometry.mjs` của Remotion chỉ khai báo hàm; chạy nó không làm gì và vẫn exit 0.
- Bộ dữ liệu kiểm toán có 40/48 domain. Tám hình còn lại nhận dữ liệu rỗng, vẽ khung trống và vẫn "đạt".
- `verify:ecosystem` chỉ chạy 7 trong 1.196 test của MDX-Book.

#### F-05. Không có CI cho ba studio

Workflow duy nhất là `js-compute-gates.yml`. Nó được kích hoạt khi `js-interface-packages/**` thay đổi nhưng chỉ đối chiếu sổ ghi các chỗ studio import 12 gói tính toán; không chạy lint, test hay build của studio nào.

#### F-06. Cài đặt từ bản sao sạch thất bại

`npm run cloud:setup` dừng ở `fastdocs` với `EINTEGRITY`. Tệp `fastdocs/vendor/mdx-books-0.34.1.tgz` đã được thay mà mã băm trong lockfile không đổi. `scripts/sync-mdx-books.mjs` chép tệp mới nhưng không cập nhật lockfile. Máy mới hoặc phiên cloud mới đều gặp lỗi này.

#### F-07. Ảnh bìa, ảnh trong bài và mô phỏng không hiện trong trình đọc sách

Cả bảy tệp mà trình duyệt gọi đều trả về 404. `mdx-book-studio/scripts/dev-api.mjs:75-85` so tên tệp với một đường dẫn đầy đủ, rồi đọc trường `sourcePath`. Kiểu `BookAsset` không có trường đó (dữ liệu nằm ở `bytes`), nên gọi đúng đường dẫn đầy đủ cũng vẫn 404.

#### F-08. SlideKit Blueprint: công thức gần như không đọc được

- Tương phản công thức 1,82–2,08 (chuẩn là 4,5) ở 6 template: định nghĩa, định lý, tiên đề, dẫn giải, ví dụ mẫu, phản ứng hóa học. Có chỗ chữ thường chỉ 1,75.
- **Nguyên nhân:** SlideKit có hai định nghĩa Blueprint trái nhau. `core/tokens/slideTokens.ts:72` là nền tối `#0a1628`; `primitives/shared/tokens.ts:126` là nền sáng với mực `#1E40AF`. Template ghép mực của bản sáng lên nền tối.
- Đây là phần còn sót của P0-1 trong rev-097.
- Số phần tử axe báo thiếu tương phản trên 28 template: Editorial 73, Modern 41, Blueprint 87, Chalkboard 41. Một phần là các bước được cố ý làm mờ.

#### F-09. SlideKit: 7 sơ đồ không đổi theo theme

Ảnh chụp ở bốn theme trùng khớp từng byte. Các sơ đồ dùng thuộc tính cũ `surface` với ba giá trị (`editorial`, `kinetic`, `blueprint`). Các template cũng quy Modern và Chalkboard về cùng `kinetic`, nên bảng Chalkboard có thẻ màu xanh đen lạc tông.

#### F-10. Bốn video mẫu trong 97 mở ra màn hình trống

| Ví dụ | Nguyên nhân |
| --- | --- |
| `ThcsSimilarTriangles`, `OlyDesargues` | Tên tam giác có dấu phẩy trên bị fastgeo từ chối |
| `ThptConicSections` | Tên điểm `e_0.00` bị từ chối |
| `FastStatsHypothesisTestVideo` | Truyền sai tham số cho kiểm định z; kiểu `Record<string, unknown>` che lỗi |

Bốn lỗi có từ trước đợt chuẩn hóa plan-081, không phải do đợt đó gây ra. FastStats cũng nên ném lỗi có mã thay vì `TypeError` thô.

#### F-11. Công thức hỏng trong Remotion

- 16 thuộc tính viết thừa dấu gạch chéo trong `registry.tsx` (vài chỗ nằm trong mẫu mã nguồn), khiến màn hình hiện chữ "frac", "sqrt", "Delta" thay cho công thức. Quét bản chạy thật thấy lỗi hiển thị ở ít nhất 8 mục của catalog, ví dụ AnnotatedEquation, RichMathText, CameraRig, TiltCard3D.
- 3 ví dụ báo lỗi KaTeX: bảng biến thiên hàm hữu tỉ, và hai bài góc dùng `\wideparen` mà KaTeX không hỗ trợ.
- SpeechBubble hiện nguyên `$a > 0$`. Tiêu đề JsComputeShowcase có ký tự hỏng "Ã—".

#### F-12. Bố cục ví dụ Remotion

15 ví dụ có nhãn chồng nhau. Nhiều hình hình học quá nhỏ trong khung, chữ khó đọc khi chiếu; nhận xét về kích thước là quan sát bằng mắt, chưa đo.

#### F-13. Trải nghiệm trong ứng dụng MDX-Book

- Chọn template ở thanh bên khi đang xem lưới 28 mẫu thì màn hình vẫn đứng ở mẫu đầu.
- Mục Tiên đề hiện nguyên `$A \in \mathcal{F}$`.
- Bản xem A4 cắt mất cuối công thức "F(b) − F(a)".

#### F-14. Khung ứng dụng dùng chung chưa đạt WCAG AA

Ở chế độ sáng, mỗi trang có 10–38 phần tử thiếu tương phản; chữ xám `#71717a` trên `#f4f4f5` chỉ đạt 4,39. Chế độ tối sạch ở trang đã đo. Trang đọc sách có khoảng 14 phần tử mỗi bài. Chân trang mặc định vẫn ghi cứng "WCAG AA" (`StudioShellLayout.tsx:41`).

#### F-15. Hàm vẽ im lặng khi thiếu dữ liệu

Hình domain nhận dữ liệu rỗng hoặc sai cấu trúc sẽ vẽ khung trống hoặc hình sai, không báo gì. Đây là gốc chung của F-03 và phần "đạt giả" ở F-04.

### P2 — nợ kỹ thuật

- **F-16. Kiểm tra tương phản sách dùng bảng màu cũ.** `figure-palette.ts:28` còn `classic` và `notebook`, trong khi sách hiện dùng `editorial`, `modern`, `blueprint`, `chalkboard`. Phép kiểm luôn đạt nhưng không nói gì về theme đang dùng.
- **F-17. Hướng phụ thuộc.** Remotion có một chu trình 144 tệp giữa primitives, video và domains. SlideKit có 32 import từ primitives và domains ngược lên slide.
- **F-18. Tệp quá lớn.** Remotion `registry.tsx` dài 20.470 dòng; SlideKit `templates/registry.ts` 3.235 dòng. JavaScript tải lần đầu: Remotion 3,65 MB, SlideKit 3,18 MB, và không ứng dụng nào tải theo nhu cầu.
- **F-19. Màu viết cứng ngoài tệp theme:** SlideKit 347, MDX-Book 108 (nhiều chỗ là giá trị dự phòng), Remotion khoảng 27.
- **F-20. Lệnh chết:** `perf` và `test:host` của MDX-Book trỏ tới thư mục không còn.
- **F-21. Thư viện thừa.** Không tệp nào import `@google/genai`, `express`, `dotenv` ở Remotion và SlideKit, hoặc `motion` ở Remotion. Còn `.env.example` từ mẫu AI Studio.
- **F-22. Tài liệu lệch mã:** AGENTS của Remotion và SlideKit nhắc đường dẫn đã bỏ; có chỗ ghi 26 template thay vì 28.
- **F-23. Số đếm ghi cứng** trong giao diện nên có thể sai khi catalog thay đổi. Remotion khai báo 101 bản dựng nhưng thư viện hiện 97; cần ghi rõ lý do.
- **F-24. Lỗ hổng phụ thuộc mức thấp** qua KaTeX: SlideKit 4, MDX-Book 3. Các gói khác 0.
- **F-25. Màn hẹp 390 px:** không tràn ngang, nhưng chữ ở chân trang SlideKit chồng lên nhau.
- **F-26. Chi tiết hình vẽ:** CodeDiff ở Editorial tô dòng xóa màu xanh, dòng thêm màu đỏ; vạch chia trục lẻ (−3,33; 1,67); ô màu Modern và Blueprint trên khung giống hệt nhau.

## 5. Điểm đang đạt

- 48/48 hình domain thật sự dùng chung và hiện giống nhau ở ba studio.
- 0 import chéo giữa các môn, 0 `export *`, 0 `ts-ignore`, 0 import từ app vào thư viện.
- Thư viện Remotion không có `Math.random`, `Date.now` hay CSS transition, nên khung hình ổn định khi xuất.
- Template Remotion gần như sạch: hình học 27/28 ở mọi khung và theme đã đo; Editorial còn 2 chỗ tương phản sát ngưỡng (3,94 và 4,02).
- Không thấy `NaN` hay `undefined` trên màn hình ở mọi trang đã mở.
- Test MDX-Book là bộ duy nhất bắt được một lỗi hiển thị cài vào.
- Các mục rev-097 đã kiểm lại và đóng: 48/48 domain ở Remotion, `false && allowBookDefault`, breadcrumb SlideKit, `lang="vi"`. P0-1 mới đóng một phần (F-08).

## 6. Ưu tiên xử lý đề xuất

1. **Khôi phục sản phẩm:** F-01, F-02, F-06, F-07.
2. **Sửa nội dung dạy sai:** F-03, F-10, F-11, cùng việc báo lỗi khi dữ liệu sai (F-15).
3. **Làm cổng kiểm tra trung thực:** F-04, F-05. Mỗi cổng phải vẽ thật và phải bắt được các lỗi cài thử ở mục 4. Nên làm trước khi sửa diện rộng, để việc sửa có lưới đỡ.
4. **Thống nhất theme và tiếp cận:** F-08, F-09, F-14, F-16, F-19.
5. **Cấu trúc và dọn dẹp:** các mục P2 còn lại.

## 7. Giới hạn kiểm toán

- **Chưa kiểm:** xuất trọn một video; in slide ra PDF; mở chi tiết từng bộ trong 5 bộ slide mẫu (thao tác tự động không vào được, nên không kết luận); trình duyệt khác Chromium; trình đọc màn hình; máy yếu.
- Sách `calculus-models` có 20 liên kết bài, tôi mở 8. Các sách khác mở đủ số bài tìm thấy.
- Hình học và tương phản của MDX-Book đo trên bản build đã thêm `dedupe` trong bản sao, vì bản gốc trắng trang.
- Tính đúng khoa học được rà bằng mắt trên 48 hình domain mẫu. Tôi không chứng minh lại nội dung của 97 video và các sách, nên có thể còn lỗi chưa thấy.
- Chín lỗi cài thử là mẫu chọn để thăm dò, không phải tỷ lệ bắt lỗi của toàn hệ thống.
- **Tổ chức cần tự kiểm tra:** Remotion hiện cảnh báo về giấy phép; doanh nghiệp có thể phải mua. Báo cáo này không tư vấn pháp lý.

**Bước tiếp theo đề xuất:** chủ dự án duyệt danh sách phát hiện và thứ tự ở mục 6, sau đó viết một kế hoạch theo giai đoạn, bắt đầu từ nhóm 1.
