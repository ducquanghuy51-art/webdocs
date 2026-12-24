# Kế hoạch `plan-079`: Nâng cấp Toàn diện UI các Component JSAtlas ngoài Examples

- **Trạng thái:** 🟡 GĐ0 đã tái đo đầy đủ trên snapshot hiện tại (baseline lịch sử pre-change không thể phục dựng); GĐ1 hoàn tất, benchmark search p95 `80.470 ms`; GĐ2–5 đã triển khai; GĐ6 đã sửa và đạt craft gate theo rev-108; GĐ7 đã hoàn tất responsive matrix, keyboard smoke, build và có quyết định CSS ngoại lệ; còn mở riêng screen reader thực và ảnh matrix lưu thành artifact
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** `js-compute-packages/JSAtlas`; các component `Sidebar`, `LibrarySwitcher`, `TopBar`, `LibraryOverview`, `EcosystemDashboard`, `ApiDetail` và stylesheet dùng chung. Không tái thiết kế màn Examples đã hoàn tất ở plan-078.
- **Tiền nhiệm (Trước đó):** [rev-105 — Đánh giá giao diện các component JSAtlas còn lại](../reviews/rev-105_2026-12-21_danh-gia-giao-dien-cac-component-jsatlas-con-lai.md) · [plan-078 — Đại tu giao diện Examples JSAtlas](plan-078_2026-12-21_dai-tu-giao-dien-examples-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [rev-106 — Hậu kiểm plan-079](../reviews/rev-106_2026-12-21_hau-kiem-plan-079-jsatlas.md) · [rev-107 — Tự đánh giá API detail](../reviews/rev-107_2026-12-21_tu-danh-gia-giao-dien-api-detail-jsatlas.md) · [rev-108 — Hậu kiểm sửa GĐ6–GĐ7](../reviews/rev-108_2026-12-21_hau-kiem-sua-gd6-gd7-plan-079-jsatlas.md) · [rev-109 — Kiểm toán luồng đồ họa SVG / IR](../reviews/rev-109_2026-12-21_kiem-toan-luong-do-hoa-va-svg-ir-jsatlas.md) · [plan-080 — Chuẩn hóa SceneIR và renderer 12 gói](plan-080_2026-12-21_chuan-hoa-hop-dong-sceneir-va-renderer-12-goi.md)

---

## 1. Tầm nhìn và kết quả cần đạt

JSAtlas phải vận hành như một bản đồ API có thể tra cứu nhanh: người dùng nhập điều họ biết (tên hàm, kiểu, tham số hoặc mục đích), tìm được API liên quan, hiểu trạng thái điều hướng bằng mắt hoặc trình đọc màn hình, rồi đọc chữ ký và ví dụ mà không phải sàng qua nhiều lớp trang trí.

Art direction hướng tới **độ chính xác, yên tĩnh và tốc độ**. Cảm giác cao cấp đến từ phân cấp rõ, khoảng trắng có chủ đích, chữ dễ quét và phản hồi tức thời; không thêm hiệu ứng vũ trụ, gradient trang trí hoặc thư viện nặng để tạo vẻ “tương lai”.

Kết quả nghiệm thu:

- Có thể tìm API theo tên, tên kiểu, chữ ký, tham số, output contract và related API; kết quả cho biết trường nào khớp.
- Mọi bộ lọc, disclosure, chế độ Public/Dev và picker đều công bố trạng thái đúng cho accessibility tree; thao tác bàn phím đầy đủ theo semantics đã chọn.
- Overview tận dụng bề rộng khả dụng sau sidebar, ưu tiên đường vào nhóm/API và phân biệt rõ dữ liệu cốt lõi với metadata phụ.
- Dashboard 12 package không kéo thẻ ngắn thành khối rỗng, không lặp dày đặc cùng một lượng metadata cho mọi package.
- API detail ưu tiên chữ ký, tham số, output và ví dụ; bố cục nhiều cột chỉ bật khi vùng nội dung còn lại đủ rộng.
- Giao diện giữ đúng thứ tự nhóm/symbol theo [guide-006](../guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md). Không sắp xếp A–Z làm đảo luồng kiến thức.
- Không thêm dependency runtime mới; tìm kiếm và điều hướng không làm chậm thao tác thường ngày.

## 2. Nguồn chuẩn và ranh giới

- [rev-105](../reviews/rev-105_2026-12-21_danh-gia-giao-dien-cac-component-jsatlas-con-lai.md) là danh sách vấn đề cần đóng.
- [plan-078](plan-078_2026-12-21_dai-tu-giao-dien-examples-jsatlas.md) là precedent cho quy trình baseline, responsive craft pass, accessibility và hậu kiểm JSAtlas; chỉ tái sử dụng nguyên tắc phù hợp, không kéo scope Examples vào đợt này.
- [guide-003](../guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md) và [guide-005](../guide/guide-005_2026-12-16_kien-truc-va-thiet-ke-chuan-jsatlas.md) là nền tảng kiến trúc/thiết kế ứng dụng.
- [guide-006](../guide/guide-006_2026-12-16_cac-phuong-an-phan-nhom-api-public-jsatlas.md) là hợp đồng bất biến cho thứ tự phân nhóm và hiển thị API.
- Chỉ sửa trong `js-compute-packages/JSAtlas` và tài liệu kế hoạch/hậu kiểm tại `docs/` gốc. Không sửa schema hay nội dung package `fast*`, không đổi public API, không tác động `js-interface-packages`, `fastdocs` hoặc tích hợp bên ngoài.
- Không đưa ví dụ API mới, không xóa metadata có ý nghĩa, không đổi số liệu thống kê để làm trang trông gọn hơn. Nếu dữ liệu chưa đủ, phải biểu đạt thiếu dữ liệu thay vì suy diễn.

## 3. Hệ thống giao diện đích

### 3.1 Sidebar và tìm kiếm

- Giữ cây 3 khối và thứ tự nhóm theo guide-006; cải thiện khả năng quét bằng khoảng cách giữa các cấp, kiểu chữ và trạng thái đang chọn.
- Mở rộng search index từ các trường hiện tại sang `syntax.signature`, tên/kiểu tham số, output contract, related API, semantic identity, tên nhóm và mô tả.
- Chuẩn hóa truy vấn không phân biệt hoa thường, dấu tiếng Việt và khoảng trắng dư; không cần fuzzy search nặng nếu exact/token-prefix đã giải quyết truy vấn thật.
- Kết quả nêu tên API, nhóm, loại symbol và lý do khớp (ví dụ: “tham số `u`: `VectorInput`”). Dùng cùng một thứ tự xếp hạng ổn định, giữ thứ tự guide-006 làm tie-breaker; không sort A–Z toàn catalog.
- Giữ output filters như bộ lọc bổ sung, tách bạch với ô search. Mỗi filter có trạng thái selected nhìn thấy được và `aria-pressed`.
- Không render lại toàn cây nếu chỉ đổi focus; memoize normalized index và kết quả lọc. Tối ưu virtualization chỉ khi đo thực tế chứng minh cần thiết.

### 3.2 Hợp đồng tương tác và accessibility

- Disclosure major group/group có `aria-expanded` và quan hệ điều khiển phù hợp.
- Public/Dev là toggle có `aria-pressed`, hoặc tabs thật nếu nội dung được mô hình như hai tab; không giữ pattern nửa vời.
- Library picker chọn một pattern rõ ràng. Nếu là listbox, hoàn thiện Arrow Up/Down, Home/End, typeahead, Enter/Space, Escape và focus management; nếu không, dùng menu/button semantics đơn giản hơn.
- Filter button truyền trạng thái qua `aria-pressed`; search có label truy cập, thông báo số kết quả/không kết quả bằng status phù hợp, và clear có tên chức năng rõ.
- TopBar breadcrumb dùng `aria-current="page"` cho mục hiện tại; tên bị cắt thị giác vẫn có accessible name đầy đủ. Toggle theme công bố hành động đích nhất quán.
- Duy trì focus ring ở light/dark, vùng bấm tối thiểu 40×40 CSS px cho control chính, không phụ thuộc màu đơn lẻ để biểu đạt trạng thái.

### 3.3 Overview và Dashboard

- Overview dùng bề rộng theo vùng content khả dụng; paragraph vẫn có measure đọc thoải mái. Đặt tên package/mô tả và các lối vào API/Examples/ma trận ở đầu, sau đó mới đến số liệu.
- Các nhóm chuyên đề hiển thị đúng thứ tự; số lượng, API chips và card chuyên đề cùng một hệ phân cấp. Gaps/roadmap ở mức secondary, không cạnh tranh headline.
- Dashboard dùng thẻ tự theo nội dung, căn đầu hàng thay vì giãn chiều cao ép buộc. Thể hiện một bộ chỉ số ngắn dùng chung; metadata chuyên sâu nằm trong details theo hành động hoặc ở Overview package.
- `Mở` vẫn là hành động chính; card không biến toàn bộ mô tả thành nút nếu điều đó làm phát sinh vùng bấm mơ hồ.
- Ở mobile, giữ được lối mở package rõ và tránh grid 4 KPI ép nhãn thành chữ khó đọc.

### 3.4 API detail

- Header gọn: tên symbol, loại, package/subpath, mô tả và summary. Các badge không được đẩy chữ ký xuống quá xa.
- Luồng đọc mặc định: **chữ ký → tham số → kiểu/kết quả trả về → ví dụ ngắn**. Related API, module, semantic tags, hợp đồng nâng cao và gợi ý tích hợp là vùng phụ có thể quét/mở theo nhu cầu.
- Không bỏ thông tin hoặc nút copy hiện có. Chỉ đổi thứ tự, nhóm và độ nổi để nội dung cốt lõi đọc nhanh hơn.
- Chia cột bằng container query theo chiều rộng bài viết thực tế sau sidebar và gutters, không dựa riêng vào breakpoint viewport `xl`. Hai cột chỉ xuất hiện khi mỗi cột giữ được chiều rộng đọc; nếu hẹp thì xếp dọc.
- Sticky code/runner phải dừng ghim khi nội dung hoặc viewport thấp gây che khuất, tranh scroll hay khóa bàn phím.

### 3.5 Visual system và hiệu năng

- Tạo/chuẩn hóa token semantic cho page/surface/elevated surface, text primary/secondary, border, focus, accent, success/warning/error; giảm hex riêng trong component.
- Thiết lập type scale và spacing scale có ít mức; giảm heading uppercase cỡ li ti, border lồng nhiều tầng, chip đồng hạng và shadow không mang ý nghĩa.
- Giữ font và icon hiện có nếu chúng đáp ứng được; không cài framework UI/search mới. Không thêm ảnh nền/animation trang trí.
- Dùng stable width/height cho dashboard và detail sections để tránh layout shift; chỉ lazy load phần thực sự nặng khi đo thấy lợi ích và không làm chậm nội dung đầu tiên.
- Mục tiêu thao tác search/filter: p95 dưới 100 ms trên catalog 12 package ở môi trường phát triển chuẩn; không tạo dependency hoặc worker mới nếu chỉ mục nhỏ chạy tốt trên main thread.

## 4. Lộ trình triển khai

### Giai đoạn 0 — Baseline, bản đồ trạng thái và tiêu chí đo — ✅ Hoàn tất tái đo trên snapshot hiện tại

- [x] **0.1** Lập bản đồ route/state: Overview `/#/fastgeo`, Dashboard `/#/ecosystem`, API detail `/#/fastgeo/fastgeo-computetripleproduct`; shell gồm Sidebar, picker, search/filter, Public/Dev, theme và disclosure nhóm. Quan sát trạng thái mặc định và kết quả search `VectorInput`, `computeTripleProduct`, `MathValue`, `tinh duong tron`, `getTheme`, no-result. Route/API được chọn và thứ tự nhóm theo guide-006 giữ nguyên.
- [x] **0.2** Build lại production trên snapshot hiện tại: Vite `6.4.6`, `1715 modules`, `61s`; entry JS `786.71 kB` (`152.71 kB gzip`), CSS `52.92 kB` (`9.38 kB gzip`), HTML `1.25 kB` (`0.71 kB gzip`). Vite còn cảnh báo chunk vượt `500 kB`; file lớn nhất ngoài entry là `fastcalc` `624.26 kB` (`67.93 kB gzip`). Baseline pre-change từng ghi `1714 modules`, JS `782.93 kB` (`151.29 kB gzip`), CSS `51.70 kB` (`8.85 kB gzip`), HTML `1.25 kB` (`0.71 kB gzip`) trong rev-106/GĐ7; giữ các số đó như lịch sử nhưng không thể dựng lại ảnh hoặc search p95 pre-change từ snapshot hiện tại.
- [x] **0.3** Đo lại ba route tại `1920×1080`, `1440×900`, `1280×800`, `1024×768`, `390×844`. `document.documentElement.scrollWidth` (theo thứ tự viewport) là Overview `1905/1425/1265/1009/375px`, Dashboard `1920/1440/1280/1024/390px`, API detail `1920/1440/1265/1009/375px`; mọi giá trị `≤ innerWidth`, không có tràn ngang toàn trang. `main` lần lượt rộng `1585/1105/945/689/375px` ở Overview, `1600/1120/960/704/390px` ở Dashboard, và `1600/1120/945/689/375px` ở API detail. Đã xem screenshot live của cả ba route; ảnh không được lưu riêng thành file trong workspace.
- **Nghiệm thu:** Hoàn tất tái đo GĐ0 trên code hiện tại. Bản đồ route/state, build production và viewport matrix đã có số liệu. Baseline cũ trước thay đổi vẫn thiếu ảnh lưu và search p95; không thể điền hồi tố. Phép thử `VectorInput` xác nhận 7 kết quả, gồm type `VectorInput` và API dùng type này như `computeTripleProduct`.

### Giai đoạn 1 — Hợp đồng search và discovery API — ✅ Hoàn tất

- [x] **1.1** Thêm search fields cho tên, title/summary, chữ ký, tham số, output contract, trường kết quả, gợi ý tích hợp, related API và semantic identity trong [`src/utils/apiSearch.ts`](../../js-compute-packages/JSAtlas/src/utils/apiSearch.ts); cache field đã normalize theo item bằng `WeakMap`.
- [x] **1.2** Chuẩn hóa query không phân biệt hoa thường/dấu tiếng Việt và khoảng trắng; yêu cầu mọi token khớp trong corpus của item. Không xếp lại API theo điểm khớp để bảo toàn thứ tự guide-006; giữ thứ tự catalog hiện hữu ổn định.
- [x] **1.3** Kết quả hiện “Khớp [trường]: [giá trị]”, cùng loại symbol và nhóm; tên API vẫn là dòng chính.
- [x] **1.4** Placeholder mô tả trường tìm kiếm mới, có trạng thái số kết quả/không kết quả qua `role=status`; native search field hỗ trợ xóa query. Output filter vẫn kết hợp với truy vấn.
- [x] **1.5** Thêm benchmark tái lập [`scripts/benchmark-api-search.mjs`](../../js-compute-packages/JSAtlas/scripts/benchmark-api-search.mjs), chạy bằng `npm run benchmark:search`. Nạp đủ 12 library qua loader thật, quét 2.621 item; 5 warm-up/query và 20 mẫu/query × 6 query = 120 mẫu. Kết quả Node `v26.14.0` / Windows: median `51.308 ms`, mean `55.610 ms`, p95 `80.470 ms`, max `97.851 ms`, đạt mục tiêu p95 `<100 ms`. Sáu query smoke: `VectorInput` 7 kết quả, `computeTripleProduct` 1, `MathValue` 62, `tinh duong tron` 12, `getTheme` 14, no-result 0.
- **Nghiệm thu:** Đã xác minh UI cho tên, type, chữ ký/summary, query tiếng Việt bỏ dấu và no-result; nhóm/symbol giữ thứ tự guide-006, result status công bố qua `role=status`. Benchmark có lệnh dùng lại, đo đủ 12 package và p95 `80.470 ms` dưới ngưỡng `100 ms`. `npm run lint` và `npm run build` đạt. GĐ1 hoàn tất; GĐ0 được tái đo đầy đủ trên snapshot hiện tại, còn thiếu sót lịch sử của pre-change baseline được ghi rõ thay vì suy diễn.

### Giai đoạn 2 — Accessibility contract cho shell và điều hướng — ✅ Hoàn tất

- [x] **2.1** Output filters và Public/Dev công bố state bằng `aria-pressed`; theme toggle công bố trạng thái hiện tại và nhãn hành động.
- [x] **2.2** Disclosure major/group có `aria-expanded` và `aria-controls` trỏ tới container luôn tồn tại; API đang chọn và breadcrumb hiện tại công bố `aria-current="page"`.
- [x] **2.3** Thay listbox tự dựng bằng `<select>` native có `<optgroup>` theo Toán/Vật lý/Hóa học; hỗ trợ điều hướng/chọn package bằng phím theo native select.
- [x] **2.4** Search có accessible name, status kết quả/không kết quả nằm trong `role="status"`; nút mở sidebar mobile công bố `aria-expanded` và `aria-controls`.
- **Nghiệm thu:** `npm run lint` (TypeScript) đạt. AX tree xác nhận trạng thái pressed/expanded, tên search, native select và trạng thái Public/Dev/theme. Keyboard smoke đã đổi package, bật filter và mở disclosure; `aria-controls` đều có target. Chưa chạy screen reader thực và chưa thử focus behavior của mobile drawer; ghi là giới hạn xác minh, không khẳng định đã kiểm tra.

### Giai đoạn 3 — Nền thiết kế chung và thanh điều hướng — ✅ Hoàn tất

- [x] **3.1** Thêm semantic tokens light/dark và class dùng chung cho canvas, surface, control, text, border, hover, selected và focus trong `src/index.css`; tăng filter/mode control lên cỡ chữ 12px và giữ font system hiện có.
- [x] **3.2** Áp dụng token lên shell, Sidebar, picker, filter và TopBar; selected state có cả nền lẫn text, disclosure giữ indentation và focus ring dùng cùng token.
- [x] **3.3** TopBar dùng surface/border/mode tokens; tên nhóm/item có `title`. Ở viewport 1024px breadcrumb ẩn cấp nhóm và chỉ giữ `12 gói / FastGeo / computeTripleProduct`; đã sửa separator để không còn dấu `/` kép. Nội dung nhóm đầy đủ vẫn hiện ở header bài API.
- [x] **3.4** Dùng các semantic CSS class hiện có thay vì thêm framework hoặc abstraction component mới.
- **Nghiệm thu:** Đã xem light/dark qua browser và chạy TypeScript/lint đạt. Contrast ratio tính từ token pairs: muted text `7.58:1` light / `12.92:1` dark; selected text `6.16:1` light / `10.34:1` dark; focus `6.70:1` light / `7.54:1` dark; border `4.76:1` light / `3.97:1` dark. Không thấy surface/text mất phân cấp ở hai theme. Contrast đánh giá cho token pairs đã nêu, không đại diện mọi badge/callout còn mang màu riêng ngoài shell scope.

### Giai đoạn 4 — Overview theo hướng tra cứu, không phải bảng kiểm kê — ✅ Hoàn thành

- [x] **4.1** Giới hạn bề rộng toàn trang ở `max-w-[1440px]`; đoạn mô tả dùng `max-w-4xl`, còn các grid tự chia cột theo bề rộng khả dụng.
- [x] **4.2** Đưa tên/mô tả, Examples/ma trận và nhóm API lên đầu luồng; chuyển bốn chỉ số xuống một hàng thứ cấp sau danh mục nhóm.
- [x] **4.3** Chuẩn hóa supported topics thành lưới 1/2/3 cột, API chips có thể wrap; gaps và roadmap gom thành vùng phụ có điều kiện render. Thứ tự major/group giữ nguyên từ dữ liệu đầu vào.
- [x] **4.4** Đưa code sample và runner xuống cuối Overview, sau nhóm API và năng lực thư viện.
- **Nghiệm thu:** Screenshot trình duyệt ở viewport hiện hành `1265px` xác nhận lưới nhóm dùng hai cột, header và lối vào API rõ ràng, không còn khoảng trống rộng cạnh content; AX tree xác nhận các group/API là hành động trực tiếp bằng nút. Quy tắc CSS cho `390px` xếp nhóm và capability thành một cột, KPI thành hai cột và API chips wrap; phiên browser không cung cấp điều khiển viewport nên chưa đo `scrollWidth` thực tế ở `390px` sau thay đổi. Đây là giới hạn đo, không phải khẳng định đã chạy nghiệm thu mobile đầy đủ.

### Giai đoạn 5 — Dashboard 12 package gọn và cân bằng — ✅ Hoàn thành

- [x] **5.1** Gỡ `justify-between` khỏi card, dùng `items-start` cho grid để card theo chiều cao nội dung và căn từ đầu hàng.
- [x] **5.2** Mặt trước mỗi card giữ tên, package/version, mô tả, ba chỉ số cốt lõi và nút `Mở`. `Kiểu TypeScript`, `Module nội bộ`, miền hỗ trợ, giới hạn/gaps và roadmap nằm trong `<details>/<summary>` native có thể mở bằng bàn phím.
- [x] **5.3** Đồng bộ ba nhãn `Hàm tính toán`, `SceneIR / SVG API`, `Ví dụ SVG` trên mọi card; chuyển `typeCount` khỏi mặt trước để không lẫn với số hàm tính toán. Tổng dashboard vẫn ghi rõ `Hàm tính toán (3a–3c)`.
- [x] **5.4** Đã rà AX tree của route `#/ecosystem`: đủ ba cụm Toán/Vật lý/Hóa học và đủ 12 gói theo thứ tự cấu hình; các stats và coverage được render có điều kiện cho gói. Nguồn data bao phủ card có và không có capability metadata, đồng thời số tổng ở header khớp tổng số liệu trong catalog.
- **Nghiệm thu:** Screenshot route `#/ecosystem` xác nhận card cao theo nội dung, căn đầu hàng, không còn khoảng trống do ép chiều cao; AX tree xác nhận mỗi card có heading, nút `Mở`, definition list và disclosure. Các tổng header `661` hàm tính toán, `227` SceneIR/SVG API và `135` ví dụ SVG khớp tổng catalog; `typeCount` được tách khỏi nhóm hàm. Disclosure dùng semantics native hỗ trợ bàn phím; chưa chạy walkthrough bàn phím thủ công riêng hoặc ma trận viewport/theme ở giai đoạn này (thuộc craft pass GĐ7).

### Giai đoạn 6 — API detail theo thứ tự tra cứu và responsive thực tế — ✅ Hoàn thành sau khắc phục rev-107

- [x] **6.1** Đưa chữ ký/tham số vào cột ưu tiên; cột kế đặt kiểu trả về/output trước ví dụ và runner. Definition, semantic identity, modules và related APIs xuống mục `Ngữ cảnh API` sau luồng tra cứu chính.
- [x] **6.2** Giảm badge ở header còn kind/core; nâng heading từng vùng lên cỡ 16px; chuẩn hóa bảng tham số/output. Signature wrap nhưng giữ monospace; bảng co theo khung và ngắt chuỗi dài thay vì ép cuộn ngang.
- [x] **6.3** Dùng container query `atlas-api-detail` ở 960px: desktop chia hàng tra cứu Chữ ký/Tham số (`0.82fr`) và Kiểu trả về (`1.18fr`); dưới ngưỡng xếp dọc. Ví dụ và runner được đưa thành vùng làm việc toàn chiều rộng bên dưới hàng tra cứu để không tạo khoảng trống đối diện chữ ký ngắn; runner không sticky.
- [x] **6.4** Rà các nhánh output contract và dùng `Record<OutputDataKind, string>` để TypeScript buộc nhãn toàn union. Contract vắng dùng `syntax.returnType`/trạng thái thiếu metadata; scenario rỗng dùng `exampleCode` mặc định.
- **Nghiệm thu:** Đã sửa các P1/P2 của rev-107. `computeTripleProduct` có `scrollWidth - clientWidth = 0` cho chữ ký và bảng output tại 1920/1440/1280/1024/390, cả light/dark. Container query bật hai cột ở 1920/1440, một cột dưới đó; breadcrumb không còn separator kép; consumer hint là disclosure sau runner; section tham số rỗng được thay bằng ghi chú ngắn. Sau phản hồi về khoảng trống desktop, vùng ví dụ/runner đã được chuyển xuống dưới và mở toàn chiều rộng; ảnh live Chrome desktop xác nhận dòng đọc liền mạch, không còn khoảng trống đối diện chữ ký. GĐ6 đạt craft gate theo [rev-108](../reviews/rev-108_2026-12-21_hau-kiem-sua-gd6-gd7-plan-079-jsatlas.md) và refinement desktop tiếp theo.

### Giai đoạn 7 — Craft pass, hiệu năng và hậu kiểm — 🟡 Hậu kiểm còn thiếu screen reader/artifact

- [x] **7.1** Đo route Overview, Dashboard và API detail ở 5 viewport × light/dark (30 tổ hợp); không có tràn ngang toàn trang. API sample signature và output table không tràn nội bộ. Ảnh live 1440/390 đã xem nhưng 30 screenshot chưa lưu thành artifact.
- [x] **7.2** `npm run lint` và `npm run build` đạt. Vite `6.4.6`, `1715 modules`, `76s`; entry JS `786.89 kB` (`152.73 kB gzip`), CSS `53.21 kB` (`9.41 kB gzip`), HTML `1.25 kB` (`0.71 kB gzip`). So baseline pre-change: JS gzip `+0.94%`; CSS gzip `+6.33%`, vượt trần 5% khoảng `0.1175 kB`. CSS deviation được chấp nhận có ghi lý do tại rev-108; số đo vẫn báo vượt, không đổi thành pass ngân sách. Benchmark cuối `npm run benchmark:search`: 12 package, 2.621 items, 120 mẫu, median `44.213 ms`, p95 `73.732 ms`, max `156.655 ms`; p95 đạt mục tiêu `<100 ms`. Cảnh báo chunk >500 kB còn nguyên.
- [ ] **7.3 — Một phần.** Keyboard smoke đã đi search → output filter → group disclosure → API → breadcrumb → native picker; AX tree xác nhận semantics API. Runner không sticky, reduced-motion có rule, matrix scrollWidth đạt. Chưa thử screen reader thực vì inventory CUA không có Narrator/NVDA/JAWS và không có tool phát/thu giọng đọc; chưa đo layout shift sau route change.
- [x] **7.4** Tạo [rev-108 — Hậu kiểm sửa GĐ6–GĐ7](../reviews/rev-108_2026-12-21_hau-kiem-sua-gd6-gd7-plan-079-jsatlas.md), phân loại lỗi đã đóng, sai lệch CSS và giới hạn screen reader/artifact.
- **Nghiệm thu:** GĐ6 đóng. GĐ7 đã hoàn tất matrix responsive/theme, keyboard smoke, build/lint và quyết định rõ về CSS gzip. GĐ7 vẫn mở một phần đến khi kiểm tra screen reader thực; không tuyên bố tuyệt đối hoàn thành khi thiếu bước này. Ảnh matrix đã quan sát live nhưng không lưu thành artifact.

## 5. Kế hoạch xác minh

- `npm run lint` và `npm run build` trong `js-compute-packages/JSAtlas`; dùng script verify UI/browser có sẵn nếu project cung cấp, không tạo test suite rời không gắn với pipeline hiện hữu.
- Kiểm tra bằng bàn phím theo flow search → filter → mở group → chọn item → back/overview → chọn package; ghi AX name/role/state cho từng control.
- Dùng sample truy vấn đại diện: tên API, title, type, tên/kiểu tham số, output type, related API, chữ Việt có dấu/không dấu, query không có kết quả, query kết hợp output filter.
- Rà route đại diện ít nhất FastGeo, FastCalc, FastGraph, FastStats và một package Vật lý/Hóa học; bảo đảm metadata rỗng/ít/nhiều không làm gãy layout.
- Ghi viewport, theme, route và trạng thái trong mọi ảnh hậu kiểm. Mọi screenshot dùng cùng zoom 100%, fonts tải xong và app idle.
- Không benchmark bằng số đo một lần; dùng median/p95 sau warm-up và ghi máy/runtime. Không suy diễn cải thiện từ build time đơn lẻ.

## 6. Rủi ro và quyết định cần giữ

- **Search index rộng hơn** có thể tạo kết quả nhiễu. Kiểm soát bằng trường match reason, ranking ổn định, filter rõ và truy vấn mẫu đo precision; tránh chấm điểm khó giải thích.
- **Giảm mật độ card** có thể làm một số chi tiết khó thấy. Giữ disclosures có nhãn rõ, trạng thái được nhớ trong phiên nếu chi phí thấp, và link tới trang package.
- **Responsive detail** có thể tạo breakpoint khác nhau giữa package/component. Dựa trên container thực tế, kiểm tra API signature/table dài; tránh chốt ngưỡng chỉ từ một route.
- **Design tokens** chỉ dùng cho JSAtlas. Không sửa `@webdocs/studio-shell` hay `js-interface-packages` trong plan này; nếu phát hiện nhu cầu tích hợp chéo, tạo đề xuất riêng và tuân thủ quy tắc dự án đó.
- **Phạm vi nội dung** không bao gồm bổ sung ví dụ hoặc đổi taxonomy; mọi yêu cầu nội dung phải được cân nhắc trong một kế hoạch riêng.

## 7. Checklist hoàn tất

- [ ] GĐ0 ghi baseline và ma trận states. (Một phần; ảnh/p95 baseline thiếu.)
- [x] GĐ1 đóng P1 chức năng search của rev-105; p95 hậu triển khai đã đo ở GĐ7.
- [ ] GĐ2 đóng P1 accessibility của rev-105. (Semantics và keyboard smoke đã xác minh; screen reader thực còn thiếu.)
- [x] GĐ3–6 hoàn thiện Sidebar/TopBar, Overview, Dashboard và API detail.
- [ ] GĐ7 craft pass, hiệu năng và hậu kiểm đạt. (Build/lint/benchmark, keyboard smoke và ma trận responsive/theme đã hoàn tất; CSS gzip vượt trần 5% khoảng 120 bytes nhưng được chấp nhận có lý do tại rev-108; screen reader thực còn thiếu.)
- [x] Cập nhật `docs/plans/README.md` và trạng thái giai đoạn/bước theo quy tắc workspace.
