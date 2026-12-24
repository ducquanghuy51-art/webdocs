# Kế hoạch `plan-082`: Breaking cutover SceneIR và SVG / Canvas cho 12 package

- **Trạng thái:** ✅ GĐ0–GĐ6 hoàn tất ở phạm vi 12 gói; xem rev-111.
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** Runtime/source/types/builders/drivers/tests/docs của 12 package `fast*` trong `js-compute-packages`; JSAtlas consumers được bàn giao sang plan-083
- **Tiền nhiệm (Trước đó):** [rev-110 — Kiểm toán chuẩn hóa toàn bộ 12 package](../reviews/rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md) · [plan-081 — Chương trình chuẩn hóa triệt để](plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md) · [design-003 — Hợp đồng SceneIR và renderer](../../js-compute-packages/docs/design/api/design-003_2026-12-21_sceneir-svg-canvas-contract.md)
- **Kế nhiệm (Tiếp theo):** [plan-083 — Catalog, MWE và output contracts JSAtlas](plan-083_2026-12-21_chuan-hoa-catalog-mwe-outputcontract-jsatlas.md) · plan-081 GĐ5 integrated acceptance

## 1. Mục tiêu

Đưa mọi scene producer, layer type, renderer function/class và package export về đúng một hợp đồng SceneIR/SVG/Canvas theo design-003. Thực hiện cutover breaking sạch trên cả 12 package. Tất cả old shapes và old APIs bị xóa cùng lúc trong workspace; không hỗ trợ đọc song song, adapter, alias, heuristic hay fallback.

### 1.1 Acceptance từ rev-110 cần đóng

- R110-01: SceneIR có một canonical envelope, `IR` chỉ module/subpath.
- R110-02: SVG/Canvas pair có parity 12/12 và mọi Canvas render trả summary chuẩn.
- Không làm mất layer primitives/labels/domain semantics.
- Builder output chạy trực tiếp qua renderer cùng package; input old package shape, wrong package và wrong schema bị reject.

## 2. Phạm vi producer / consumer

| Vùng | Thành phần phải cập nhật |
| --- | --- |
| Types | `src/types/**`, SceneIR/viewport/layer/metadata/options/context target types |
| Builders | `src/ir/**` và mọi domain `build*Scene`/`buildScene`/scene builder trực tiếp trả envelope |
| Renderers | `src/drivers/svg/**`, `src/drivers/canvas/**`, subpath barrels và package root re-exports |
| Package exports | Mọi `package.json` export map; phải có cùng `./ir`, `./svg`, `./canvas`, `./types` contract |
| In-package consumers | Core/domain consumers, serialization bridge nếu nó đọc/ghi scene, tests, examples, docs, API surface manifests |
| JSAtlas handoff | Worker/registry/catalog không sửa trong plan này; cung cấp exact type/export metadata cho plan-083 |

Package set: `fastgeo`, `fastcalc`, `fastgraph`, `faststats`, `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`, `fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`.

## 3. Giai đoạn thực hiện

### Giai đoạn 0 — Baseline per-package — ✅ Hoàn thành bằng rev-110

- [x] Ghi class/method/result shape, function overload split, schema differences và package roster.
- [x] Ghi được build/typecheck 12/12; test suite chưa có kết quả do toolchain failure.
- **Nghiệm thu:** Rà soát chi tiết ở [rev-110](../reviews/rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md).

### Giai đoạn 1 — Migration map và freeze API inventory — ✅ Hoàn thành

- [x] Lập matrix từng package: builders trực tiếp/trung gian, layer unions, label/meta producers, SVG/Canvas entry points, class methods, tests/examples/docs và package re-exports.
- [x] Search mọi SceneIR construction ngoài `src/ir/**` và mọi userland code nội bộ dựa vào `.theme`, `.version`, `.package`, `.latexLabels`, `.meta`, viewport cũ hoặc kind cũ.
- [x] Chốt full consumer edit list; đánh dấu external consumers để chủ package phối hợp release gate plan-081.
- [x] Freeze design-003 schema; implementation inventory chưa phát hiện thiếu field; không thay đổi schema/API manifest/sample.
- **Nghiệm thu:** Không còn SceneIR producer/consumer chưa owner hoặc chưa có migration mapping; mọi changeset được xác định là breaking cutover.

#### Migration map đã khóa

| Package | SceneIR/builders chính | SVG / Canvas entry points | Điểm chuyển đổi riêng cần giữ trong GĐ2–G5 |
| --- | --- | --- | --- |
| `fastgeo` | `src/types/index.ts`, `src/ir/index.ts`; domain scene builders trong `src/` | `src/drivers/svg/index.ts`, `src/drivers/canvas/index.ts` | Scene kind `scene`, legacy `Viewport`, geometry layers và hit testing |
| `fastcalc` | `src/types/index.ts`, `src/ir/index.ts`; graph/plot builders | Cùng hai driver paths | Scene kind `scene`, `ThemeSpec`/theme ID và axis/legend layers |
| `fastgraph` | `src/types/index.ts`, `src/ir/index.ts`; graph scene builders | Cùng hai driver paths | Scene kind `scene`, graph node/edge primitives và viewport consumers |
| `faststats` | `src/types/index.ts`, `src/ir/index.ts`; statistical plot builders | Cùng hai driver paths | Scene kind `scene`, chart labels/legend and data layers |
| `fastmechanicdynamics` | `src/types/index.ts`, `src/ir/{index,core,diagrams}.ts` | Cùng hai driver paths | Domain diagram producers outside the central scene builder |
| `fastthermodynamics` | `src/types/index.ts`, `src/ir/index.ts`; direct scene returns | Cùng hai driver paths | Direct envelope constructors and thermodynamic labels/metadata |
| `fastelectromagnetics` | `src/types/index.ts`, `src/ir/index.ts`; direct scene builder | Cùng hai driver paths | Direct envelope constructors, typed circuit/field payloads |
| `fastnuclearquantum` | `src/types/index.ts`, `src/ir/index.ts`; direct scene builder | Cùng hai driver paths | Direct envelope constructors and nuclear annotation payloads |
| `fastgeneralchemistry` | `src/types/index.ts`, `src/ir/index.ts`; reaction/chemistry builders | Cùng hai driver paths | Top-level `latexLabels`, reaction labels and chemistry-specific layers |
| `fastinorganicchemistry` | `src/types/index.ts`, `src/ir/index.ts`; domain builder | Cùng hai driver paths | `kind: 'SceneIR'`, string version, and missing canonical driver class parity |
| `fastorganicchemistry` | `src/types/index.ts`, `src/ir/index.ts`; domain builder | Cùng hai driver paths | Missing canonical driver class parity and domain annotations |
| `fastappliedchemistry` | `src/types/index.ts`, `src/ir/index.ts`; several manual scene-return paths | Cùng hai driver paths | Multiple direct envelope returns and applied chemistry label payloads |

Consumer boundary: tests/examples/docs/package barrels/export maps inside the twelve listed packages are in scope; JSAtlas consumers are handed to plan-083. Downstream projects are release-coordination consumers only and are not edited by plan-082.

### Giai đoạn 2 — Canonical types và exact envelope — ✅ Hoàn thành

- [x] Implement exact `PackageId`, `SceneViewport`, recursive JSON-safe metadata, common `SceneLayerBase`, domain-typed `SceneLayer` và `SceneIR` type trong cả 12 package.
- [x] Enforce top-level keys exactly: `kind`, `schemaVersion`, `packageId`, `width`, `height`, `themeId`, `viewport`, `layers`, `title`, `metadata`; dùng `kind: 'scene-ir'`, numeric schema `1`, package-specific literal `packageId`.
- [x] Chuẩn hóa `SceneViewport` ranges/padding và package layer base (`id`, `kind`, `visible`); renderable LaTeX labels/annotations chuyển thành typed layer payload.
- [x] Đảm bảo deepFreeze scene, viewport, metadata, layer array, layer và nested values.
- [x] Xóa SceneIR interface variants (`kind: scene/SceneIR`, string version, `package`, object theme, top-level `latexLabels`/`meta`) khỏi source declarations.
- **Nghiệm thu:** Type-level contract 12/12 byte-for-byte tương đương ở top-level keys/types/literals; chỉ domain layer unions khác nhau.

### Giai đoạn 3 — Chuyển đổi toàn bộ Scene builders — ✅ Hoàn thành

- [x] Refactor mọi `buildScene`, `createSceneBuilder().build()` và builder domain-specific để trực tiếp tạo canonical envelope.
- [x] Chuyển builder outputs ở các package có manual-return path (đặc biệt applied chemistry, mechanics, thermo, electromagnetics, nuclear và chemistry builders) về cùng constructor flow; không để một vài function phát schema cũ.
- [x] Chuẩn hóa `themeId` resolve từ ThemeSpec/ThemeId; width/height hữu hạn dương; title luôn `string | null`; metadata luôn JSON-safe record.
- [x] Giữ nguyên typed primitives/layer semantics, latex labels và domain metadata trong `layers` hoặc metadata theo contract.
- [x] Xóa internal `isSceneIR`/heuristic branches chỉ dùng để nhận một SceneIR cũ; không thêm `normalizeSceneInput` hoặc compatibility adapters.
- **Nghiệm thu:** Mọi scene-producing public function trong 12 package trả canonical shape; source search không thấy old output keys/literals trong SceneIR builders.

### Giai đoạn 4 — Renderer strict input và exact parity — ✅ Hoàn thành

- [x] Cho `renderSvg`/`renderCanvas` và driver classes validate canonical `schemaVersion`, `packageId`, fields/ranges/metadata/layers trước render.
- [x] Dùng đúng function signatures `renderSvg(scene, options?)` và `renderCanvas(scene, target, options?)`; xóa entity/`BuildSceneInput` renderer overload khỏi cả 12 package.
- [x] Chuẩn hóa `SvgDriver.renderToString(scene, options?)`; xóa `.render()` method cũ hoàn toàn; không giữ alias. Thêm `SvgDriver`/`CanvasDriver` vào inorganic/organic.
- [x] Chuẩn hóa common options, constructor defaults và per-call override merge precedence; reject unknown option keys bằng branded package error.
- [x] Chuẩn hóa `CanvasRenderSummary` `{width,height,drawCalls,layersRendered}` và return shape 12/12; Canvas driver không trả `void`.
- [x] Đồng bộ SVG/Canvas semantics: visible layers, background, theme, viewport, scale, labels, unsupported layer errors; bảo toàn Canvas state save/restore.
- [x] Normalize error code union đúng design-003; wrong package/version/old shape trả error ổn định thay vì render partial.
- **Nghiệm thu:** Exact API parity check 12/12; function/class đi chung backend; positive/negative render contract tests pass.

### Giai đoạn 5 — Xóa legacy consumers và cập nhật docs/tests — ✅ Hoàn thành

- [x] Cập nhật toàn bộ in-package test, examples, generated source references, docs/reference, README/sample snippets và type fixtures sang contract mới.
- [x] Xóa old scene factories, package-local alternate SceneIR types, deprecated method references, old metadata fields, renderer overloads và stale SVG/Canvas options.
- [x] Thêm negative fixtures cho tất cả legacy kind/version/package/theme/viewport/label/meta shapes; mọi case phải reject.
- [x] Cập nhật package export maps và barrels; không còn export alias cho legacy type/method.
- **Nghiệm thu:** Source search + declaration scan zero legacy references; old inputs đều reject; không mất public domain layer capabilities.

### Giai đoạn 6 — Contract validation và handoff — ✅ Hoàn thành

- [x] Thêm build-time `verify-sceneir-contract` không runtime dependency, kiểm type declaration/output builders/exports ở đủ 12 packages.
- [x] Validator bắt sai required/optional key, literal, type, package ID, version, layer base, summary, driver method, old shape và missing class.
- [x] Chạy test/typecheck/build đủ 12 package qua toolchain đã được plan-084 chuẩn hóa; lưu riêng lint/test/build/parity report.
- [x] Bàn giao manifest ký hiệu/type/output mới cho plan-083; mọi API catalog metadata còn thiếu không chuyển thành `unknown` fallback.
- **Nghiệm thu:** 12/12 exact schema/API validator pass; toàn bộ negative fixtures fail đúng; plan-081 integrated acceptance có evidence đầy đủ.

## 4. Rủi ro

- Scene domain payloads có thể khác nhau nhiều; chỉ envelope được thống nhất, typed layer union giữ nguyên ý nghĩa theo domain.
- Breaking changes có thể ảnh hưởng downstream packages; GĐ1/GĐ6 phải giữ external consumer list và release coordination gate.
- Serialization API đang dùng envelope `schemaVersion: '2.0'` riêng cho JSON serialization; migration phải phân biệt rõ schema SceneIR v1 với serialization envelope, không đổi nhầm contract ngoài phạm vi.
- Source có nhiều builder trả trực tiếp object; audit direct constructors phải bao phủ mọi call path, không chỉ builder trung tâm.

## 5. Trạng thái đích sau khi hoàn tất kế hoạch

Kết thúc plan-082: 12/12 package có đúng một SceneIR output schema, một SVG/Canvas API/class contract, Canvas summary thống nhất và strict reject semantics. Toàn bộ scene producers và renderer consumers nội bộ dùng contract mới; old shape, old method, overload, adapter/alias/fallback bị xóa. `IR` chỉ còn là module/subpath, `SceneIR` chỉ là data contract. Chỉ domain-specific typed layer payload khác nhau. Bằng chứng bắt buộc là exact parity report, positive/negative test suite, source search zero-legacy và 12/12 package build/test.

### Nhật ký nghiệm thu

- ✅ GĐ2–GĐ4 hoàn tất trên 12/12 gói. SceneIR v1, builder, SVG và Canvas đã chuyển sang hợp đồng design-003.
- ✅ GĐ5 hoàn tất. Đã cập nhật test, ví dụ trong tài liệu và API manifest, loại bỏ các tên kiểu và nhánh nhận SceneIR cũ trong nguồn.
- ✅ GĐ6 hoàn tất ở phạm vi runtime. Lint, test và build 12/12 đạt, tổng 344 test đạt. Bộ kiểm tra SceneIR và API manifest đều đạt 12/12.
- Bằng chứng chi tiết và giới hạn kiểm tra toàn workspace ở [rev-111](../reviews/rev-111_2026-12-21_nghiem-thu-runtime-plan-082.md). Catalog JSAtlas còn cũ và được bàn giao cho plan-083.
