# Kế hoạch `plan-078`: Đại tu Giao diện Examples của JSAtlas — Không gian Biên tập Kỹ thuật Tương tác

- **Trạng thái:** 🟡 Hậu kiểm hoàn tất GĐ 1–7; baseline trước triển khai GĐ0.2 không được ghi và không thể khôi phục hồi tố (xem [rev-104](../reviews/rev-104_2026-12-21_hau-kiem-plan-078-giao-dien-examples-jsatlas.md))
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** Chỉ giao diện Examples trong `js-compute-packages/JSAtlas` và dữ liệu ví dụ mà màn hình này đọc; trọng tâm `src/components/examples/LibraryExamplesView.tsx`, `src/components/ui/JsCodeBlock.tsx`, `src/components/ui/JsLiveRunner.tsx`, stylesheet/tokens dùng bởi JSAtlas, cùng điều hướng/empty state nếu cần.
- **Tiền nhiệm (Trước đó):** [design-004 — Hiến pháp Thiết kế JSAtlas Examples](../design/design-004_2026-12-21_hien-phap-thiet-ke-examples-jsatlas.md) · [rev-103 — Đánh giá giao diện Examples của JSAtlas](../reviews/rev-103_2026-12-21_danh-gia-giao-dien-examples-jsatlas.md) · [plan-037 — Bổ sung mục Examples đa góc nhìn cho JSAtlas](plan-037_2026-12-16_bo-sung-muc-examples-da-goc-nhin-cho-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [rev-104 — Hậu kiểm plan-078](../reviews/rev-104_2026-12-21_hau-kiem-plan-078-giao-dien-examples-jsatlas.md)

---

## 1. Chuẩn Thiết kế và Nhiệm vụ Triển khai

Các nguyên lý, art direction, token, kiến trúc thông tin, responsive contract, interaction state, accessibility và Craft Gate được quy định đầy đủ tại **[design-004 — Hiến pháp Thiết kế JSAtlas Examples](../design/design-004_2026-12-21_hien-phap-thiet-ke-examples-jsatlas.md)**. Đây là nguồn chuẩn khi triển khai; nội dung kế hoạch dưới đây chuyển chuẩn đó thành các giai đoạn và việc có thể nghiệm thu.

Nền tảng kiến trúc JSAtlas tiếp tục tuân theo [guide-003 — Chuẩn Thiết kế Toàn diện cho hệ sinh thái `js-compute-packages` và JSAtlas](../guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md) và [guide-005 — Kiến trúc và Thiết kế chuẩn JSAtlas](../guide/guide-005_2026-12-16_kien-truc-va-thiet-ke-chuan-jsatlas.md). `design-004` chỉ đặc tả bề mặt trải nghiệm Examples, không thay thế kiến trúc toàn ứng dụng/API.

## 2. Kết quả cần đạt

- Người mới nhận biết trong vài giây: đang xem package/ví dụ nào, bài toán là gì, kết quả được xác nhận ra sao và bước tiếp theo là gì.
- Code và kết quả đồng tồn tại trên màn hình desktop mà không làm vùng code thành cột hẹp khó đọc.
- Trên viewport hẹp, mỗi khối code vẫn có bề rộng đọc hữu ích; không chia đôi chỉ vì một breakpoint CSS đã đạt.
- Tất cả control bộc lộ trạng thái selected/expanded/busy/error cho bàn phím và công nghệ hỗ trợ.
- Mở route Examples không phải khởi động toàn bộ editor hoặc renderer không cần thiết; chạy lại không làm trang giật hoặc nhảy bố cục.
- Dark/light theme dùng cùng hệ token, có đủ tương phản và phân cấp.

## 3. Cấu trúc trang mục tiêu

### 3.1 Thanh ngữ cảnh và tiêu đề

- Giữ breadcrumb và quay về tổng quan package, nhưng giảm độ nổi so với tiêu đề ví dụ.
- Header gọn gồm package, số lượng/định danh ví dụ, tiêu đề, 1–2 tag hữu ích và mô tả rút gọn.
- Không lặp lại tên package/Examples bằng nhiều nhãn ở các thanh gần nhau.
- Nếu có nhiều ví dụ, dùng danh sách chọn có tên dễ quét, trạng thái chọn rõ; ở mobile chuyển thành menu/selector có nhãn thay vì một dải chip dày.

### 3.2 Hero bài toán và kết quả

- Desktop: khối bài toán ở cột nội dung chính, kết quả trực quan ở cột phụ. Cho kết quả xuất hiện phía trên nếp gấp trên màn hình làm việc phổ biến.
- Bài toán có nhãn ngắn: **Bài toán**, **Kết quả kiểm chứng**, **Trạng thái thực thi**. Kết quả mong đợi không chỉ dựa vào một khối xanh nhạt.
- Tóm tắt đầy đủ có thể mở rộng; mặc định trình bày đoạn ngắn, dễ đọc. Thông tin đầu vào/đầu ra tách bạch bằng nhãn và giá trị.
- Khu vực SVG/Canvas có kích thước ổn định, skeleton cùng kích thước, thông báo rỗng/lỗi cụ thể và thao tác phóng to/tải đặt trong thanh công cụ phụ.

### 3.3 Dẫn giải và code workspace

- Thêm dải bước giải thích có thứ tự, ví dụ **Dựng cấu hình → Tính toán → Kiểm chứng → Kết xuất**. Mỗi bước gắn với đoạn code/API tương ứng; bước này có thể bỏ qua đối với ví dụ không có nội dung giải thích.
- Chỉ một code pane làm vùng đọc chính. Chọn các chế độ bằng tab thật: **Đầy đủ**, **Dùng fast***, **JS thuần**, **Kết xuất**. Mô tả ngắn nằm dưới tên chế độ hoặc trong help text, không thành một dải văn bản phụ lặp lại.
- Toolbar code giữ các hành động theo thứ tự: trạng thái/đếm dòng trung tính, chỉnh sửa, sao chép, khôi phục (khi có thay đổi), chạy lại. Phím tắt được hiển thị khi có không gian và không thay thế nút thao tác.
- Không thay code pane bằng editor nặng nếu nhu cầu không đòi hỏi; ưu tiên textarea/editable hiện có, trải nghiệm focus rõ và trạng thái đã sửa.

### 3.4 Chế độ đối chiếu

- Chọn “So sánh” chuyển workspace sang trạng thái đối chiếu có nhãn rõ; có nút quay lại chế độ đọc code.
- Chỉ đặt hai pane cạnh nhau khi **bề rộng vùng nội dung thực tế** đạt ngưỡng đọc đã kiểm chứng. Nếu không, xếp dọc hoặc cho chọn một bên.
- Làm rõ phần code đang so: thuật toán tính toán thuần với phần tính toán dùng thư viện. Tách render/setup khỏi phép so sánh hoặc đánh dấu chính xác phạm vi được tính.
- Xóa tuyên bố “Tiết kiệm N dòng”. Số dòng chỉ được giữ như metadata trung tính, nếu thực sự hữu ích.
- Nếu thiết kế side-by-side được giữ trên màn hình rất rộng, nghiên cứu đồng bộ cuộn và đánh dấu các đoạn tương ứng; không làm đồng bộ cuộn gây giật hoặc mất quyền cuộn độc lập.

### 3.5 API liên quan và trạng thái trống

- API liên quan nằm trong mục phụ có nhãn “API trong ví dụ”, dùng chip/link thống nhất và accessible name đầy đủ.
- Với package chưa có ví dụ, giữ thông điệp ngắn, trung tính; cung cấp đường ra hữu ích tới API/Quick Start phù hợp. Không yêu cầu người dùng cuối chỉnh file nội bộ trong repository.
- Không tạo ví dụ toán/khoa học mới trong phạm vi kế hoạch chỉ để lấp số lượng. Độ phủ nội dung được báo cáo chính xác; bổ sung ví dụ thuộc quyết định nội dung riêng.

## 4. Hệ thống layout, tokens và phản hồi

- Dùng chiều rộng nội dung tối đa nhất quán; gutter thích ứng theo bề rộng sau khi trừ sidebar/topbar thực tế.
- Đặt ngưỡng breakpoint theo **chiều rộng panel khả dụng**, không chỉ viewport. Trước khi xếp hai code pane, mỗi pane phải đạt min-width đã xác nhận qua code mẫu dài nhất.
- Thiết lập token ngữ nghĩa cho canvas, surface, elevated surface, text primary/secondary, border, focus, accent, success, warning và error. Tránh hex tùy tiện lặp trong từng component.
- Tạo thang spacing nhất quán, bán kính/border/shadow tiết chế; vùng code, preview, header và callout phải phân biệt bằng chức năng lẫn cấp độ, không chỉ đổi màu nền.
- Focus ring nhìn thấy rõ trong cả hai theme. Hover/pressed/disabled/loading/error có phản hồi nhưng không làm kích thước phần tử thay đổi.
- Chuẩn hóa icon về một bộ hiện dùng; icon chức năng có nhãn accessible khi đứng độc lập, icon trang trí được ẩn khỏi accessibility tree.

## 5. Hiệu năng và độ bền khi tương tác

- Ghi baseline route Examples trước khi sửa: JS/CSS tải ban đầu, thời gian đến nội dung hữu ích, layout shift khi sandbox hoàn tất, khả năng phản hồi khi chuyển chế độ và chạy lại.
- Kiểm tra dynamic import/lazy mount cho syntax highlighting/editor, sandbox output và control tải/phóng to; chỉ tải phần nặng khi vùng/tính năng được dùng.
- Giữ code và dữ liệu ở dạng văn bản nhẹ; không mount bốn bản code pane ẩn đồng thời nếu chỉ một bản được xem.
- Giữ runner trong Web Worker theo kiến trúc hiện có. Tách trạng thái idle/running/success/error, không khóa thao tác điều hướng khi chạy.
- Dùng container có kích thước dự kiến để kết quả SVG/Canvas không đẩy nội dung nhảy sau khi render. Tránh hiệu ứng hoạt ảnh liên tục quanh kết quả.
- Đo lại sau khi triển khai; chặn hồi quy nếu tải lần đầu tăng đáng kể so với baseline mà không có lợi ích tương ứng. Ghi số trước/sau và lý do nếu chấp nhận tăng tải.

## 6. Lộ trình triển khai

### Giai đoạn 0 — Khóa baseline và contract nội dung — ⚠️ Hoàn tất một phần

- [x] **0.1** Bản đồ route/trạng thái được ghi trong rev-103 và cập nhật qua GĐ6 với compare, loading/error, light/dark, fullscreen và empty state.
- [ ] **0.2** Baseline trước triển khai không được đo. Hậu kiểm ghi số build hiện tại tại [rev-104](../reviews/rev-104_2026-12-21_hau-kiem-plan-078-giao-dien-examples-jsatlas.md), nhưng không thể tính delta trước/sau hồi tố.
- [x] **0.3** Bề rộng đọc/breakpoint đã được kiểm tra bằng pane thực ở GĐ2, GĐ3 và các viewport của GĐ6.
- **Tiêu chí xong GĐ 0:** ⚠️ Chưa đạt phần baseline định lượng trước thay đổi; trạng thái, reflow và giới hạn hiện tại đã được ghi rõ.

### Giai đoạn 1 — Chốt art direction và token Examples — ✅ Hoàn thành

- [x] **1.1** Tạo 6 artboard desktop/hẹp cho 3 trạng thái: ví dụ thường, compare, empty/error trong [design-004 §13](../design/design-004_2026-12-21_hien-phap-thiet-ke-examples-jsatlas.md#13-bản-thiết-kế-gđ1--sáu-artboard-chuẩn).
- [x] **1.2** Chốt palette “Orbital Editorial”, font stack không cần tải thêm, type scale, spacing, border, focus và màu semantic sáng/tối; điều chỉnh `muted`/`orbitWarm` theo kết quả contrast trong [design-004 §14](../design/design-004_2026-12-21_hien-phap-thiet-ke-examples-jsatlas.md#14-token-đã-khóa-và-kiểm-chứng).
- [x] **1.3** Đặc tả preview SVG, toolbar code, runner success/loading/error, API chip và stepper trên artboard; khóa compare ở content `≥984px` với pane tối thiểu `480px`.
- [x] **1.4** Stress check bằng dữ liệu thật: title FastGeo dài, mô tả nhiều mệnh đề, API `createCircleFromPoints`/`intersectLineCircle`, code 80/56/97 dòng; ghi rõ bước kiểm tra pixel thực sẽ làm ở GĐ6.
- **Tiêu chí xong GĐ 1:** ✅ Đạt — design-004 v1.1 có token/variant/state, 6 artboard và stress check nội dung thực; ưu tiên độ đọc và khả năng kiểm chứng hơn trang trí.

### Giai đoạn 2 — Tái cấu trúc luồng đọc và layout responsive — ✅ Hoàn thành

- [x] **2.1** Tách empty state và selector thành component riêng; chia view thành vùng header, bài toán/đầu ra, code workspace, runner và API liên quan trong `LibraryExamplesView`.
- [x] **2.2** Thu gọn header, đưa bài toán và đầu ra mong đợi lên trước workspace; runner hiển thị cạnh code ở panel đủ rộng.
- [x] **2.3** Chuyển bốn mode code thành tab semantic (`tablist`/`tab`/`tabpanel`), hỗ trợ ArrowLeft/ArrowRight/Home/End và giữ route/hash ví dụ như cũ.
- [x] **2.4** Dùng selector `select` ở content hẹp và danh sách nút ở content rộng. Chưa thể thao tác chọn qua nhiều item vì dữ liệu hiện có chỉ có một ví dụ FastGeo và không có ví dụ ở FastCalc/FastStats.
- [x] **2.5** Dùng container queries theo content sau shell/gutter: overview hai cột từ `880px`, code/runner từ `864px`, compare pane đôi từ `984px`; compare mode chuyển runner xuống dưới để không làm code hẹp.
- **Tiêu chí xong GĐ 2:** ✅ Đạt ở các trạng thái có thể dựng từ dữ liệu hiện có — không xuất hiện overflow ngang trang; code/runner xếp cột ở viewport hẹp và cạnh nhau khi đủ chỗ; tab focus/selected hoạt động. Chuyển selector giữa nhiều ví dụ sẽ được xác nhận khi có data nhiều hơn một item.

### Giai đoạn 3 — Hoàn thiện code workspace và compare công bằng — ✅ Hoàn thành

- [x] **3.1** Chuẩn hóa header code pane và hành động edit/copy/reset/run; có focus ring, nhãn “Đã chỉnh sửa”, khôi phục khi có thay đổi, và thông báo sao chép thành công/thất bại qua live region.
- [x] **3.2** Compare dùng hai cột khi content container đạt `984px`; hẹp hơn thì xếp dọc. Mỗi pane có chiều cao tối đa và scroll riêng.
- [x] **3.3** Bỏ tuyên bố tiết kiệm dòng. Số dòng chỉ còn là metadata trung tính trong pane đơn; compare ghi rõ phạm vi core imports + tính toán so với phép tính JavaScript tự cài đặt.
- [x] **3.4** Dữ liệu `JsLibraryExampleSections` chưa cung cấp mapping bước hoặc đoạn code tương ứng; thay vì căn chỉnh giả, hai pane được gắn nhãn phạm vi và callout nói rõ thiết lập có thể khác nhau.
- [x] **3.5** Code dài cuộn độc lập với trang bằng `overflow:auto` và `overscroll-behavior:contain`; edit/copy/run vẫn nằm trong toolbar. Đã xem compare tại content hẹp có sidebar và xác nhận stack.
- **Tiêu chí xong GĐ 3:** ✅ Đạt — code toolbar có trạng thái/hành động rõ, compare stack theo chiều rộng vùng nội dung và không dùng metric gây hiểu lầm.

### Giai đoạn 4 — Tinh chỉnh runner và tốc độ cảm nhận — ✅ Hoàn thành

- [x] **4.1** Đưa trạng thái/thời gian lên đầu, đặt “Chạy lại” trước bộ chọn kiểu xem/theme; các thao tác xuất giữ trong vùng kết quả.
- [x] **4.2** Thêm trạng thái chữ `Chưa chạy`/`Đang chạy`/`Hoàn tất`/`Có lỗi` với live region, skeleton chiều cao ổn định và thông báo giữ kết quả gần nhất khi chạy lại. Vùng lỗi có tên lỗi, mã lỗi và thông điệp.
- [x] **4.3** Giữ nhánh Canvas tải động khi người dùng chọn tab Canvas; phần SVG/SceneIR/metrics/table/swatches chỉ render khi tab tương ứng được chọn. Không thêm dependency hoặc mount pane code ẩn.
- [x] **4.4** Rà lần chạy lặp, đổi mode code ngay sau khi khởi chạy worker, và output SVG thực của ví dụ FastGeo trong layout có sidebar; điều hướng vẫn hoạt động. Đường Canvas đã xác nhận qua lazy import theo tab, phần output lớn được giữ trong vùng kết quả có chiều cao tối thiểu.
- **Tiêu chí xong GĐ 4:** ✅ Đạt về trạng thái và phản hồi giao diện — không thêm dependency/driver vào lần tải đầu và đã giữ lazy import Canvas. Chưa có số baseline để đối chiếu định lượng do GĐ0.2 chưa thực hiện; cần ghi con số ở GĐ0/GĐ7.

### Giai đoạn 5 — Accessibility, theme và nội dung trống — ✅ Hoàn thành

- [x] **5.1** Giữ roving `tabIndex` và Arrow/Home/End cho mode code; bổ sung tablist/tab/tabpanel cùng keyboard pattern cho kiểu kết quả runner. Icon trang trí được ẩn khỏi AT, controls có focus ring/accessible name; runner dùng `aria-busy` và status live region. SVG fullscreen là dialog modal có focus trap, Escape và focus return.
- [x] **5.2** Rà light/dark cho trạng thái và focus, tăng tương phản các nhãn runner/code mờ, và xác nhận nội dung dài wrap ở viewport hiệu dụng 640px (tương đương mức thu hẹp ngang của zoom 200% trên viewport 1280px).
- [x] **5.3** Tôn trọng `prefers-reduced-motion` cho animation/transition trong Examples; fullscreen không để focus lọt ra nội dung nền.
- [x] **5.4** Giữ empty state ngắn, nêu rõ chưa có ví dụ và cung cấp lối ra tới tổng quan/API sidebar; không bổ sung dữ liệu ví dụ.
- **Tiêu chí xong GĐ 5:** ✅ Đạt về semantic, bàn phím, trạng thái, reduced motion và reflow hẹp; ảnh ở viewport 640px được rà lại trong GĐ6.

### Giai đoạn 6 — Craft pass và responsive review — ✅ Hoàn thành

- [x] **6.1** Soát nhịp dọc, title/tag wrap, toolbar, pane alignment, code overflow và trạng thái. Ở code dài, cuộn ngang được giới hạn trong pane để giữ nguyên source; trang không cuộn ngang.
- [x] **6.2** Dùng cùng ví dụ FastGeo dài tại viewport 1600×1000, 1024×900, 640×900 và 390×844. Compare là 2 cột 588.5px mỗi pane ở 1600; stack 610px ở 1024 và 320px ở 390. `document.scrollWidth` lần lượt không vượt viewport; 640px đại diện vùng ngang hiệu dụng ở mức zoom 200% trên viewport chuẩn 1280px.
- [x] **6.3** Rà light/dark, compare, loading, error, SVG fullscreen và empty state FastGraph. Không phát hiện P0/P1. P2: thanh breadcrumb của shell rút gọn tên ví dụ ở viewport 1024px; tiêu đề H1 vẫn đầy đủ và trong phạm vi layout shell, ghi nhận để theo dõi, không chặn Examples.
- **Tiêu chí xong GĐ 6:** ✅ Không còn P0/P1 thị giác/tương tác; không tràn ngang trang ở các kích thước đã đo; compare và nội dung dài giữ được khả năng đọc. P2 breadcrumb truncation không che tiêu đề nội dung.

### Giai đoạn 7 — Hậu kiểm và đóng kế hoạch — ✅ Hoàn thành

- [x] **7.1** Đối chiếu đủ 3 P1 và 3 P2 của rev-103; P1 đã đóng, các phần step-by-step/coverage và breadcrumb P2 có quyết định trong [rev-104](../reviews/rev-104_2026-12-21_hau-kiem-plan-078-giao-dien-examples-jsatlas.md).
- [x] **7.2** Ghi build hiện tại: entry JS `782.93 kB` (`151.29 kB gzip`), CSS `51.70 kB` (`8.85 kB gzip`), HTML `1.25 kB` (`0.71 kB gzip`); Vite cảnh báo chunk >`500 kB`. Baseline trước sửa không tồn tại nên không đưa ra delta. Phạm vi sản phẩm chỉ ở JSAtlas.
- [x] **7.3** Tạo [rev-104](../reviews/rev-104_2026-12-21_hau-kiem-plan-078-giao-dien-examples-jsatlas.md), cập nhật dòng trạng thái này và đồng bộ [docs/plans/README.md](README.md).
- **Tiêu chí xong GĐ 7:** ✅ Đạt — mọi phase có trạng thái; P1 được đóng; P2 và giới hạn baseline được công khai trong hậu kiểm.

## 7. Tiêu chí nghiệm thu tổng

- [ ] **Định hướng:** người xem nhận ra đây là một sản phẩm tài liệu kỹ thuật cao cấp, tiết chế; bản sắc đến từ typography, hierarchy và craft, không từ hiệu ứng phủ kín.
- [ ] **Luồng:** bài toán, kết quả, cách giải và code có thứ tự rõ; người mới không phải chọn giữa bốn chế độ trước khi biết ví dụ nói gì.
- [ ] **Responsive:** compare không tạo hai code cột khó đọc; không tràn ngang ngoài vùng code có chủ đích; controls không biến mất khi thu hẹp.
- [ ] **Truthfulness:** không còn metric ngụ ý chất lượng chỉ dựa trên số dòng; trạng thái kết quả có nội dung rõ.
- [ ] **Accessibility:** tab/mode và runner states có semantic/keyboard support; focus rõ; theme, zoom và reduced-motion ổn.
- [ ] **Performance:** so với baseline, tải ban đầu không tăng vượt ngưỡng đã thống nhất ở GĐ 0; kết quả không gây layout shift đáng kể; thao tác còn phản hồi trong khi thực thi.
- [ ] **Scope:** không sửa `fastdocs`, `js-interface-packages`, APIs package hoặc các gói khác; không thêm nội dung ví dụ chuyên môn chưa được duyệt.

## 8. Rủi ro và quyết định cần giữ

- **Nguy cơ quá trang trí:** motif orbital/ánh sáng có thể lấn code. Giới hạn motif ở header/đường dẫn và một accent; mọi biểu đồ/code giữ nền đọc trung tính.
- **Nguy cơ hero chiếm quá nhiều diện tích:** preview lớn nhưng đẩy code xa. Hero phải compact theo breakpoint; đảm bảo hành động tới code chỉ cần cuộn ngắn.
- **Nguy cơ so sánh giả:** hai pane nhìn cân nhưng nội dung không cùng phạm vi. Chỉ giữ khi mapping input/output và phần logic tương ứng có thể diễn đạt chính xác.
- **Nguy cơ tăng tải do editor/highlighting:** không thêm editor framework/package mới nếu DOM hiện tại đáp ứng; mọi thư viện mới cần chứng minh giá trị qua baseline.
- **Ranh giới dự án:** mọi thay đổi sản phẩm trong kế hoạch nằm trong `js-compute-packages/JSAtlas`; không tự chỉnh integration ở `fastdocs` hay các dự án `js-interface-packages`.

