# Kế hoạch `plan-083`: Chuẩn hóa catalog, MWE và OutputContract trong JSAtlas

- **Trạng thái:** 🟡 GĐ0 catalog audit rev-110 hoàn tất; GĐ1–GĐ7 chưa bắt đầu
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

### Giai đoạn 1 — Single source of truth cho contract metadata — ⬜ Chưa bắt đầu

- [ ] Chốt generator input cho public declaration: package export path, symbol kind, true import source, output type/kind, exact fields, parameter types, return types và example strategy.
- [ ] Tách `importSource`/subpath khỏi module role và output kind; bỏ semantic shortcut dùng `entryPointRole: core` thay label import.
- [ ] Chốt metadata output registry version sync với canonical SceneIR schema v1 và driver types từ plan-082.
- [ ] Chốt policy khi TypeScript AST/parser không giải được type: generation fail với symbol + source position; không fallback `unknown`.
- **Nghiệm thu:** Không có hai nguồn sự thật mâu thuẫn giữa source declaration, `outputContract`, `syntax.returnType` và display labels.

### Giai đoạn 2 — Loại `unknown` và sửa import/output labels — ⬜ Chưa bắt đầu

- [ ] Rà toàn bộ 207 item và phân loại type từ declaration AST thật; sửa generic/overload inference cho tất cả package.
- [ ] Sinh `typeName` và exact fields cho `SceneIR`, SVG string, Canvas summary, tables, entities, metrics, booleans, errors và JSON contracts.
- [ ] Đảm bảo `outputContract.typeName` và syntax return type tương thích; type alias/generic được resolve mà không làm mất domain-specific type.
- [ ] Hiển thị import badge `package`, `/ir`, `/svg`, `/canvas`, `/types` từ actual source path; hiển thị output kind độc lập.
- [ ] Thêm gate `typeName === 'unknown'` count **0** và import badge/subpath validator.
- **Nghiệm thu:** Tất cả 12 generated catalogs có unknown = 0; `/ir`/`/svg` không bị dán nhãn CORE; generated types khớp package declarations.

### Giai đoạn 3 — Graphics MWE thật và phân loại scenario — ⬜ Chưa bắt đầu

- [ ] Rà default MWE của mọi graphics API trong đủ 12 catalogs: scene builder, driver, layer, viewport/helper, pure computation.
- [ ] Builder example gọi builder thật, tạo canonical SceneIR và trả `scene` (runner tự render nếu phù hợp) hoặc SVG được tạo từ renderer thật.
- [ ] Renderer example gọi `renderSvg`/`renderCanvas` thực, trả `svg`/Canvas summary đúng kind; canvas fixture tạo target/mock và chứng minh drawCalls > 0.
- [ ] Chuyển mọi `{ exported: typeof ... }` khỏi graphics default example sang scenario riêng `export-smoke` có contract `json`/`export-inspection`.
- [ ] Viết caption/consumer hint từ output type + consumer; không caption “có hình” nếu MWE chỉ trả JSON/metadata.
- [ ] Bảo đảm MWE targets exported symbol thật, có sample domain data, không lặp snippet/không có uncalled target API.
- **Nghiệm thu:** Mọi default graphics MWE trên 12/12 package gọi target API; export smoke được gắn kind riêng; zero false visual promise.

### Giai đoạn 4 — OutputContract-first verifier cho tất cả 12 package — ⬜ Chưa bắt đầu

- [ ] Refactor `verify-examples.mjs` để chạy generated catalogs của cả 12 package, không chỉ 4; lấy output contract từ chính từng `JsApiItem`.
- [ ] Validate `svg`: non-empty well-formed SVG document, dimensions and no renderer fallback marker.
- [ ] Validate `scene-ir`: canonical kind/version/packageId/required keys/layers; gọi package renderer; fail nếu no preview path/unsupported schema.
- [ ] Validate `canvas`: summary exact shape, target draw operation count > 0 nếu visual output được hứa; error simulation riêng.
- [ ] Validate `table`, `entity`, `metrics`, `math-value`, `theme`, `error`, `boolean`, `json`, `void` theo từng contract shape.
- [ ] Tách báo cáo `export-smoke`, `execution-smoke`, `contract-match`, `visual-render`; mỗi category có total/pass/fail/skipped theo package/output kind.
- [ ] Fail process nếu required example thiếu contract, mismatch output, scenario bị skip không khai báo hoặc coverage <100%.
- [ ] Thêm negative fixtures: `typeof`→scene/SVG, old SceneIR shape, wrong package, unknown schema, missing field, non-renderable scene, Canvas 0 draw calls, wrong typeName.
- **Nghiệm thu:** 12/12 catalog × mọi default/example scenario được quét; mismatch hiện tại được negative fixture bắt; summary có denominator minh bạch.

### Giai đoạn 5 — Worker và preview states strict — ⬜ Chưa bắt đầu

- [ ] Đổi sandbox worker sang nhận duy nhất SceneIR canonical từ plan-082; xóa `kind`/field-presence duck typing, package guess và fallback legacy path.
- [ ] Kiểm tra `packageId` với loaded package; mismatch/schema lỗi trả diagnostic có error code và field path.
- [ ] Preview selection dựa trên actual validated runtime result; outputContract chỉ tạo expectation/error state, không giả lập SVG.
- [ ] Khi `scene-ir` hợp lệ nhưng renderer không hỗ trợ layer, hiển thị unsupported-layer diagnosis; `json` là state chủ đích khi API không có visual output.
- [ ] Giữ download/fullscreen/theme/keyboard actions chỉ bật khi loại output hỗ trợ; accessible names dùng title/description canonical.
- **Nghiệm thu:** UI phân biệt được “export smoke”, “SceneIR”, “SVG”, “Canvas”, “JSON” và contract error; không còn mất preview âm thầm.

### Giai đoạn 6 — Picker count và generated-library consistency — ⬜ Chưa bắt đầu

- [ ] Cho LibrarySwitcher sử dụng generated manifest/count mới nhất, không dùng stub `majorGroups: []` để đếm active library.
- [ ] Chọn cùng một count definition cho dropdown, overview, sidebar và ecosystem dashboard; tách runtime functions/types/internal/examples rõ ràng.
- [ ] Test/library-load matrix đủ 12 ids: unloaded, loading, loaded, route switching, failed dynamic import.
- [ ] Regenerate 12 modules hai lần và so idempotence; reject stale catalog drift.
- **Nghiệm thu:** 12/12 switcher option count khớp loaded/generated library; package có API không còn hiện `0 API`; generated data byte-stable qua hai sync.

### Giai đoạn 7 — Browser acceptance và handoff — ⬜ Chưa bắt đầu

- [ ] Browser-check ít nhất một graphics route và một non-graphics route cho mỗi package; bao phủ SVG, Canvas, SceneIR, JSON/table/error cases.
- [ ] Kiểm accessibility labels/keyboard/focus cho preview tabs, contract errors và picker; kiểm theme/responsive/download/fullscreen.
- [ ] Chạy plan-083 verifier và `atlas:build`; cung cấp exact counts của typeName unknown, contract match, visual pass, export smoke và coverage.
- [ ] Handoff order/API manifest/performance needs sang plan-084 và tổng hợp R110 findings vào plan-081.
- **Nghiệm thu:** Rev-110 R110-03/04/05/06/07 đóng bằng report + browser evidence; không có P1/P2 JSAtlas catalog/runner mismatch.

## 4. Trạng thái đích sau khi hoàn tất kế hoạch

Generated catalog của mọi 12 package phản ánh đúng public export/runtime output; typeName unknown bằng 0; source import badge chính xác; 0 graphics default typeof stub; output contract được validate chứ không chỉ chạy; worker chỉ nhận canonical scene; picker counts luôn phản ánh catalog; browser preview và diagnosis khớp output thực. Legacy shape/parser/fallback bị xóa. Bằng chứng là all-12 contract report, generated-sync idempotence, negative fixture evidence, browser matrix và 100% declared-kind coverage.
