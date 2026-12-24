# Kế hoạch `plan-083`: Chuẩn hóa catalog, MWE và OutputContract trong JSAtlas

- **Trạng thái:** ✅ Hoàn thành GĐ0–GĐ7 (2026-12-24); các giới hạn còn lại ghi ở mục 5
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** `js-compute-packages/JSAtlas` generator, MWE registry, generated libraries, sandbox worker, output preview, detail/sidebar/switcher UI; nhận contract mới từ plan-082
- **Tiền nhiệm (Trước đó):** [rev-110 — Kiểm toán chuẩn hóa 12 package](../reviews/rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md) · [plan-081 — Chương trình tổng](plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) · [plan-082 — SceneIR/SVG/Canvas contract](plan-082_2026-12-21_cutover-sceneir-svg-canvas-12-package.md)
- **Kế nhiệm (Tiếp theo):** [plan-081 GĐ5 — Integrated acceptance](plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) · rev hậu kiểm sau tích hợp

## 1. Mục tiêu

Generated catalog, MWE execution, runtime preview, API detail labels và picker counts phải mô tả cùng một runtime output contract cho mọi public API của 12 package. “Snippet chạy và trả object” không còn là điều kiện đủ. `OutputContract` phải quyết định validator expectation; output mismatch làm verify fail và UI đưa ra diagnosis trung thực.

## 2. Rev-110 findings cần đóng

- **R110-03:** graphics example hứa hình nhưng chỉ có `{ exported: typeof fn }`.
- **R110-04:** verifier không so declared kind/runtime value; generated examples chỉ quét fastgeo/calc/graph/stats.
- **R110-05:** 207 `typeName: unknown` across generated catalogs.
- **R110-06:** `entryPointRole: core` hiển thị như `CORE` cho API import từ `/ir` hoặc `/svg`.
- **R110-07:** LibrarySwitcher count trên stub `majorGroups: []`, hiện `0 API`.
- **SceneIR bridge:** worker nhận scene bằng heuristic thay vì versioned envelope; old/unknown scene shape phải reject.

## 3. Giai đoạn thực hiện

### Giai đoạn 0 — Baseline catalogs và runner coverage — ✅ Hoàn thành bằng rev-110

- [x] Ghi 611 registry MWE pass / 0 fail.
- [x] Ghi 539 generated MWE pass / 0 fail nhưng chỉ 4/12 package được quét trong generated-catalog loop.
- [x] Tái hiện FastThermodynamics builder stub/caption mismatch và ghi 207 typeName unknown.
- **Nghiệm thu:** Evidence tại [rev-110](../reviews/rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md).

### Giai đoạn 1 — Single source of truth cho contract metadata — ✅ Hoàn thành

- [x] Chốt generator input cho public declaration: package export path, symbol kind, true import source, output type/kind, exact fields, parameter types, return types và example strategy.
- [x] Tách `importSource`/subpath khỏi module role và output kind; bỏ semantic shortcut dùng `entryPointRole: core` thay label import.
- [x] Chốt metadata output registry version sync với canonical SceneIR schema v1 và driver types từ plan-082.
- [x] Chốt policy khi TypeScript AST/parser không giải được type: generation fail với symbol + source position; không fallback `unknown`. *(Generation dừng và nêu tên symbol; chưa in vị trí dòng/cột trong source.)*
- **Nghiệm thu:** Không có hai nguồn sự thật mâu thuẫn giữa source declaration, `outputContract`, `syntax.returnType` và display labels.

### Giai đoạn 2 — Loại `unknown` và sửa import/output labels — ✅ Hoàn thành

- [x] Rà toàn bộ 207 item và phân loại type từ declaration AST thật; sửa generic/overload inference cho tất cả package.
- [x] Sinh `typeName` và exact fields cho `SceneIR`, SVG string, Canvas summary, tables, entities, metrics, booleans, errors và JSON contracts.
- [x] Đảm bảo `outputContract.typeName` và syntax return type tương thích; type alias/generic được resolve mà không làm mất domain-specific type.
- [x] Hiển thị import badge `package`, `/ir`, `/svg`, `/canvas`, `/types` từ actual source path; hiển thị output kind độc lập.
- [x] Thêm gate `typeName === 'unknown'` count **0** và import badge/subpath validator.
- **Nghiệm thu:** Tất cả 12 generated catalogs có unknown = 0; `/ir`/`/svg` không bị dán nhãn CORE; generated types khớp package declarations.

### Giai đoạn 3 — Graphics MWE thật và phân loại scenario — ✅ Hoàn thành

- [x] Rà default MWE của mọi graphics API trong đủ 12 catalogs: scene builder, driver, layer, viewport/helper, pure computation.
- [x] Builder example gọi builder thật, tạo canonical SceneIR và trả `scene` (runner tự render nếu phù hợp) hoặc SVG được tạo từ renderer thật.
- [x] Renderer example gọi `renderSvg`/`renderCanvas` thực, trả `svg`/Canvas summary đúng kind; canvas fixture tạo target/mock và chứng minh drawCalls > 0.
- [x] Chuyển mọi `{ exported: typeof ... }` khỏi graphics default example sang scenario riêng `export-smoke` có contract `json`/`export-inspection`.
- [x] Viết caption/consumer hint từ output type + consumer; không caption “có hình” nếu MWE chỉ trả JSON/metadata.
- [x] Bảo đảm MWE targets exported symbol thật, có sample domain data, không lặp snippet/không có uncalled target API.
- **Nghiệm thu:** Mọi default graphics MWE trên 12/12 package gọi target API; export smoke được gắn kind riêng; zero false visual promise.

### Giai đoạn 4 — OutputContract-first verifier cho tất cả 12 package — ✅ Hoàn thành

- [x] Refactor `verify-examples.mjs` để chạy generated catalogs của cả 12 package, không chỉ 4; lấy output contract từ chính từng `JsApiItem`.
- [x] Validate `svg`: non-empty well-formed SVG document, dimensions and no renderer fallback marker.
- [x] Validate `scene-ir`: canonical kind/version/packageId/required keys/layers; gọi package renderer; fail nếu no preview path/unsupported schema.
- [x] Validate `canvas`: summary exact shape, target draw operation count > 0 nếu visual output được hứa; error simulation riêng.
- [x] Validate `table`, `entity`, `metrics`, `math-value`, `theme`, `error`, `boolean`, `json`, `void` theo từng contract shape.
- [x] Tách báo cáo `export-smoke`, `execution-smoke`, `contract-match`, `visual-render`; mỗi category có total/pass/fail/skipped theo package/output kind.
- [x] Fail process nếu required example thiếu contract, mismatch output, scenario bị skip không khai báo hoặc coverage <100%.
- [x] Thêm negative fixtures: `typeof`→scene/SVG, old SceneIR shape, wrong package, unknown schema, missing field, non-renderable scene, Canvas 0 draw calls, wrong typeName.
- **Nghiệm thu:** 12/12 catalog × mọi default/example scenario được quét; mismatch hiện tại được negative fixture bắt; summary có denominator minh bạch.

### Giai đoạn 5 — Worker và preview states strict — ✅ Hoàn thành

- [x] Đổi sandbox worker sang nhận duy nhất SceneIR canonical từ plan-082; xóa `kind`/field-presence duck typing, package guess và fallback legacy path.
- [x] Kiểm tra `packageId` với loaded package; mismatch/schema lỗi trả diagnostic có error code và field path.
- [x] Preview selection dựa trên actual validated runtime result; outputContract chỉ tạo expectation/error state, không giả lập SVG.
- [x] Khi `scene-ir` hợp lệ nhưng renderer không hỗ trợ layer, hiển thị unsupported-layer diagnosis; `json` là state chủ đích khi API không có visual output.
- [x] Giữ download/fullscreen/theme/keyboard actions chỉ bật khi loại output hỗ trợ; accessible names dùng title/description canonical.
- **Nghiệm thu:** UI phân biệt được “export smoke”, “SceneIR”, “SVG”, “Canvas”, “JSON” và contract error; không còn mất preview âm thầm.

### Giai đoạn 6 — Picker count và generated-library consistency — ✅ Hoàn thành

- [x] Cho LibrarySwitcher sử dụng generated manifest/count mới nhất, không dùng stub `majorGroups: []` để đếm active library.
- [x] Chọn cùng một count definition cho dropdown, overview, sidebar và ecosystem dashboard; tách runtime functions/types/internal/examples rõ ràng.
- [x] Test/library-load matrix đủ 12 ids: unloaded, loading, loaded, route switching, failed dynamic import. *(Kiểm thủ công bằng Playwright: tải và chuyển route đủ 12 id; lỗi dynamic import thử với fastcalc; chưa có test tự động trong repo.)*
- [x] Regenerate 12 modules hai lần và so idempotence; reject stale catalog drift.
- **Nghiệm thu:** 12/12 switcher option count khớp loaded/generated library; package có API không còn hiện `0 API`; generated data byte-stable qua hai sync.

### Giai đoạn 7 — Browser acceptance và handoff — ✅ Hoàn thành

- [x] Browser-check ít nhất một graphics route và một non-graphics route cho mỗi package; bao phủ SVG, Canvas, SceneIR, JSON/table/error cases.
- [x] Kiểm accessibility labels/keyboard/focus cho preview tabs, contract errors và picker; kiểm theme/responsive/download/fullscreen. *(Đã thử phím mũi tên trên preview tabs, mở/đóng fullscreen, viewport 390 px và dark mode; chưa chạy công cụ audit accessibility hoặc screen reader.)*
- [x] Chạy plan-083 verifier và `atlas:build`; cung cấp exact counts của typeName unknown, contract match, visual pass, export smoke và coverage.
- [x] Handoff order/API manifest/performance needs sang plan-084 và tổng hợp R110 findings vào plan-081. *(Xem mục 5.)*
- **Nghiệm thu:** Rev-110 R110-03/04/05/06/07 đóng bằng report + browser evidence; không có P1/P2 JSAtlas catalog/runner mismatch.

## 4. Trạng thái đích sau khi hoàn tất kế hoạch

Generated catalog của mọi 12 package phản ánh đúng public export/runtime output; typeName unknown bằng 0; source import badge chính xác; 0 graphics default typeof stub; output contract được validate chứ không chỉ chạy; worker chỉ nhận canonical scene; picker counts luôn phản ánh catalog; browser preview và diagnosis khớp output thực. Legacy shape/parser/fallback bị xóa. Bằng chứng là all-12 contract report, generated-sync idempotence, negative fixture evidence, browser matrix và 100% declared-kind coverage.


## 5. Kết quả nghiệm thu (2026-12-24)

### Báo cáo verifier

`npm run atlas:verify`; thêm `--json=<file>` cho `JSAtlas/scripts/verify-examples.mjs` để lấy chi tiết theo output kind. 1634 mục `type` không chạy vì không có giá trị runtime. 0 mục bị skip.

| Package | Coverage | Execution | Contract match | Visual render | Export smoke |
| --- | --- | --- | --- | --- | --- |
| fastgeo | 160/160 | 160/160 | 160/160 | 65/65 | 0/0 |
| fastcalc | 175/175 | 175/175 | 175/175 | 6/6 | 0/0 |
| fastgraph | 94/94 | 94/94 | 94/94 | 6/6 | 0/0 |
| faststats | 110/110 | 110/110 | 110/110 | 5/5 | 0/0 |
| fastmechanicdynamics | 93/93 | 93/93 | 93/93 | 16/16 | 0/0 |
| fastthermodynamics | 93/93 | 93/93 | 93/93 | 15/15 | 0/0 |
| fastelectromagnetics | 100/100 | 100/100 | 100/100 | 14/14 | 0/0 |
| fastnuclearquantum | 90/90 | 90/90 | 90/90 | 13/13 | 0/0 |
| fastgeneralchemistry | 86/86 | 86/86 | 86/86 | 27/27 | 0/0 |
| fastinorganicchemistry | 95/95 | 95/95 | 95/95 | 15/15 | 0/0 |
| fastorganicchemistry | 86/86 | 86/86 | 86/86 | 19/19 | 0/0 |
| fastappliedchemistry | 79/79 | 79/79 | 79/79 | 19/19 | 0/0 |
| **Tổng** | 1261/1261 | 1261/1261 | 1261/1261 | 220/220 | 0/0 |

- Ví dụ cấp thư viện: 9/9. Fixture âm: 10/10 bị từ chối đúng.
- `typeName: unknown` = 0; graphics default `typeof` stub = 0.
- Sync hai lần cho dữ liệu trùng SHA-256.
- Đạt: `atlas:build` (gồm `tsc --noEmit`), `guide:verify-order`, `api:verify`, `verify:sceneir` 12/12, `verify:structure` 12/12, test faststats 23/23.

### Kiểm tra trình duyệt

Chromium (Playwright) trên bản `vite preview`: mỗi package một route đồ họa và một route dữ liệu (24/24 đạt, 0 console error); tab Canvas có pixel khác rỗng; đổi theme làm SVG đổi; tải `.svg`/`.png`; fullscreen đóng bằng Escape; mobile không tràn ngang. Đã thử lỗi scene shape cũ, sai `packageId`, layer lạ, tab Bảng, nhãn "Chỉ kiểm tra export" và tải chunk thất bại.

### Thay đổi ngoài JSAtlas

- `faststats/src/core/factories.ts`: thêm overload kiểu cho `getMeta` để hết `unknown` (chỉ đổi type).
- Cập nhật `api-surface.json` của faststats, fastnuclearquantum, fastappliedchemistry bằng `api:sync`.
- Chưa sửa dự án nào ngoài `js-compute-packages`.

### Giới hạn còn mở (không thuộc R110-03..07)

- `buildScene(entity)` của fastcalc, fastgraph, faststats chỉ dựng preview 1D "entities" cho đối tượng hàm/đồ thị vì chưa có layer builder tương ứng; MWE đang dựng scene bằng builder primitive.
- `fitViewport`/`setViewport` của các package toán bỏ qua im lặng object bounds sai dạng (ví dụ `{ xMin, xMax }`).
- Bundle: `index` và `fastcalc` vượt 500 kB; xử lý ở plan-084 GĐ4.
