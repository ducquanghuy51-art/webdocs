# Kế hoạch `plan-080`: Chuẩn hóa SceneIR, SVG/Canvas Drivers và ví dụ đồ họa cho 12 gói

- **Trạng thái:** ⏹ DỪNG sau GĐ1 theo rev-110; GĐ0 kiểm kê và GĐ1 đặc tả hợp đồng hoàn tất; GĐ2–7 không tiếp tục theo plan này và được thay bằng plan-081 cùng ba kế hoạch con
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** `js-compute-packages` — 12 package `fast*` và `JSAtlas`; không sửa các dự án `js-interface-packages` hoặc `fastdocs` trong kế hoạch này
- **Tiền nhiệm (Trước đó):** [rev-109 — Kiểm toán luồng đồ họa và giải nghĩa SVG / IR](../reviews/rev-109_2026-12-21_kiem-toan-luong-do-hoa-va-svg-ir-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [rev-110 — Kiểm toán chuẩn hóa toàn bộ 12 package JSAtlas](../reviews/rev-110_2026-12-21_kiem-toan-chuan-hoa-toan-bo-12-goi-jsatlas.md) · [plan-081 — Chương trình xử lý toàn bộ rev-110](plan-081_2026-12-21_chuong-trinh-chuan-hoa-triet-de-jsatlas-12-goi.md)

> **Thông báo dừng:** Plan này được đóng phạm vi sau GĐ1. GĐ2–GĐ7 dưới đây là bản kế hoạch cũ để truy vết, hiện không còn được thực hiện theo tài liệu này; lộ trình thay thế có acceptance matrix rev-110 trong plan-081 và các plan-082/083/084.

## 1. Mục tiêu

Đóng toàn bộ vấn đề trong `rev-109`: người dùng nhìn thấy hình khi ví dụ hứa có hình; hợp đồng SceneIR và driver đọc được, có parity xuyên 12 package; JSAtlas phân biệt rõ API dựng scene, SVG renderer, Canvas renderer và helper; kiểm tra tự động bắt mismatch thay vì chỉ xác nhận snippet không throw.

## 2. Quyết định kiến trúc đích

1. **100% SVG/Canvas contract trên 12/12 gói:** mỗi package expose cùng cặp function `renderSvg`/`renderCanvas` và cùng cặp class `SvgDriver`/`CanvasDriver`; signature, option precedence, error model và lifecycle thống nhất. `SvgDriver.renderToString()` là method SVG duy nhất trả string; method `SvgDriver.render()` bị xóa khỏi toàn bộ packages. `CanvasDriver.render()` vẽ lên target/context và trả một `CanvasRenderSummary` chuẩn. Function convenience và class gọi chung backend, không có engine thứ hai.
2. **SVG/Canvas parity nghĩa là cùng semantic scene contract**, options dùng chung có cùng nghĩa, cùng dimensions/theme/viewport/labels và cùng hành vi lỗi; SVG trả text vector, Canvas vẽ lên target/context và trả summary. Khác biệt tất yếu của medium chỉ nằm ở return/transport; option medium-specific phải được phân loại rõ. Không chấp nhận package-level ngoại lệ ngầm.
3. **100% IR/SceneIR contract trên 12/12 gói:** `IR` chỉ là tên module/subpath `pkg/ir` và namespace chứa builder/type exports; `SceneIR` là tên duy nhất của data type canonical, không tồn tại một “IR schema” thứ hai cạnh tranh. Mọi builder đồ họa phát ra cùng envelope và cùng field names/types/version/discriminant/package identity/theme/viewport/layers/metadata contract. Domain-specific layer payload vẫn typed nhưng phải gắn trong envelope canonical, không thay hình dạng top-level.
4. **Cutover sạch, không có compatibility layer:** contract type/validator có thể dùng tool build-time chung nhưng runtime mỗi package độc lập. Xóa triệt để mọi SceneIR legacy shapes, adapters, normalizers, duck-typing branches, deprecated method aliases, fallback parsers và compatibility exports. Không phát hành giai đoạn dual-read/dual-write. Cập nhật producers, consumers, worker, examples, tests, metadata và docs cùng một lần; consumer cũ phải chuyển sang API/schema mới trước khi cắt phát hành. Sau cutover, legacy input bị từ chối rõ ràng, không tự chuyển đổi.
5. **API được gắn nhãn theo import path:** `pkg`, `pkg/ir`, `pkg/svg`, `pkg/canvas`; output kind được hiển thị tách biệt. Không dùng `CORE` thay cho subpath.
6. **MWE phải khớp OutputContract:** export smoke riêng với ví dụ trực quan. Một example chỉ mang caption “có hình” nếu nó thật sự trả SVG hoặc SceneIR runner render được.

## 3. Phạm vi phát hiện cần đóng

| Finding rev-109 | Đầu ra kế hoạch |
| --- | --- |
| MWE `typeof` nhưng caption hứa hình | Snippet chạy API thật, dựng data mẫu và trả kết quả đúng kind |
| `verify:examples` PASS giả | Validator so output contract với runtime result và ghi riêng pass smoke/visual |
| SceneIR typeName `unknown` | Type name + fields lấy từ type thực, không sinh placeholder không giải thích |
| Badge `CORE` lệch subpath | Source badge chính xác: package root / `ir` / `svg` / `canvas` |
| LibrarySwitcher hiện `0 API` từ stub | Hiển thị số đúng của library đã load và giữ ổn định qua route/load |
| SceneIR schema khác nhau | 12/12 dùng chính xác một canonical envelope/type contract; mọi schema và adapter legacy bị xóa, legacy input bị từ chối |
| Driver parity thiếu/khác method | 12/12 cùng expose function pair và class pair; method/signature/options/error contract chính xác như nhau |
| Worker nhận diện SceneIR bằng heuristic | Chỉ nhận envelope chính thức; xóa heuristic và fallback; mismatch/legacy input bị từ chối với thông báo cụ thể |

## 4. Trạng thái đích sau khi hoàn tất kế hoạch

Bảng này mô tả trạng thái cần đạt **sau GĐ7**, không phải trạng thái hiện tại. Mục tiêu là cutover breaking, toàn bộ hệ thống chuyển sang hợp đồng mới trong cùng đợt; không giữ compatibility layer hoặc giai đoạn hỗ trợ song song.

| Finding rev-109 | Trạng thái đích sau kế hoạch | Bằng chứng đóng |
| --- | --- | --- |
| Graphics MWE chỉ kiểm tra `typeof` nhưng caption hứa có hình | **Đóng:** default example gọi API thật và trả đúng output; export smoke được gắn nhãn riêng | MWE 12 gói được chạy và preview/contract được xác nhận trong browser |
| `verify:examples` báo PASS dù output không khớp contract | **Đóng:** validator thất bại khi output kind không khớp; smoke và render được báo riêng | Negative fixtures bắt được mismatch; coverage report theo package/output kind |
| SceneIR typeName hiển thị `unknown` | **Đóng:** catalog sinh tên type/field có thật, hoặc ghi rõ kiểu chưa công bố với lý do | Kiểm tra metadata graphics catalog không còn placeholder sai |
| Badge `CORE` gây hiểu nhầm nguồn import | **Đóng:** UI hiển thị chính xác package root/subpath và phân biệt output kind | Kiểm tra detail/sidebar cho `/ir`, `/svg`, `/canvas` và package root |
| LibrarySwitcher hiện `0 API` trong khi catalog có API | **Đóng:** count lấy từ dữ liệu library đã tải hoặc manifest đồng bộ | Count switcher khớp catalog của cả 12 package qua route/load |
| SceneIR cùng tên nhưng schema package-local không đồng nhất | **Đóng 100%:** 12/12 dùng đúng một envelope/type contract; mọi builder trả canonical SceneIR; tất cả legacy shape và adapter đã bị xóa, legacy input bị từ chối | Exact schema conformance test 12/12; builder → SVG/Canvas pass; negative fixtures chứng minh mọi legacy shape bị reject |
| Driver class, method và Canvas return shape thiếu parity | **Đóng 100%:** đủ function/class surface, method names, signature, defaults, override/error behavior ở 12/12; SVG/Canvas semantic parity, return transport riêng theo medium | Exact API parity check 12/12 và browser render matrix; không có package-level contract exceptions |
| Worker nhận SceneIR bằng heuristic | **Đóng:** chỉ nhận envelope/version chính thức; xóa heuristic/fallback; legacy và unsupported schema báo lỗi cụ thể | Negative/positive fixtures và browser xác nhận auto-render/error state; không còn adapter |

**Trạng thái tổng thể mong đợi:** chuẩn hóa chính xác 100% bề mặt `SVG`/`Canvas` và `IR`/`SceneIR` của cả 12/12 package; không còn package tự chọn tên method, top-level scene shape, schema version hoặc output summary riêng. Không còn finding P1/P2 của rev-109, legacy shape, adapter, alias, heuristic hay compatibility fallback. Khác biệt duy nhất được giữ là khác biệt bản chất giữa medium (SVG string với Canvas drawing + summary) và typed layer payload theo domain, bên trong một envelope SceneIR duy nhất. Nếu bất cứ gói nào còn contract drift hoặc code đọc legacy, GĐ7 và plan-080 vẫn mở, README không được chuyển sang hoàn tất.

## 5. Giai đoạn thực hiện

### Giai đoạn 0 — Baseline toàn workspace — ✅ Hoàn thành bằng rev-109

- [x] **0.1** Đối chiếu package exports của đủ 12 gói: `/ir`, `/svg`, `/canvas`, `renderSvg`, `renderCanvas` đều có 12/12.
- [x] **0.2** Xác định class parity hiện tại: `SvgDriver` + `CanvasDriver` có 10/12; `fastinorganicchemistry` và `fastorganicchemistry` chỉ có function API. `SvgDriver` dùng `renderToString` ở 4 gói, `render` ở 6 gói.
- [x] **0.3** So sánh interface SceneIR và ghi khác biệt `kind`, version, package, theme, viewport, latexLabels/meta.
- [x] **0.4** Chốt lỗi MWE đại diện trên live UI và baseline `verify:examples` 611 PASS / 0 FAIL; xác nhận PASS chưa bảo đảm example render output.
- **Nghiệm thu:** Evidence và giới hạn được ghi trong [rev-109](../reviews/rev-109_2026-12-21_kiem-toan-luong-do-hoa-va-svg-ir-jsatlas.md).

### Giai đoạn 1 — Đặc tả hợp đồng và cutover breaking — ⬜ Chưa bắt đầu

- [x] **1.1** Viết contract table cho function API và class façade: input scene/target, option merge precedence, SSR behavior, output/result shape, accessibility labels, errors.
- [x] **1.2** Chốt exact SceneIR envelope field names/types/schema version và duy nhất một canonical top-level type; định nghĩa `IR` là module/subpath, `SceneIR` là data contract; ghi rõ mọi legacy shape sẽ bị xóa, không adapter/alias/fallback.
- [x] **1.3** Chốt exact SVG/Canvas parity matrix cho 12 package: function/class names, signatures, options, errors, SVG string contract và exact `CanvasRenderSummary` fields; không cho package-specific exception.
- [x] **1.4** Lập danh mục producer/consumer trong workspace cho một breaking cutover; consumer downstream phải được xác định và phối hợp trước release, không có alias hoặc adapter window.
- **Nghiệm thu:** Có normative contract table mà mọi package phải match 100%; không còn lựa chọn “function-only”, schema riêng hoặc compatibility path. Đã chốt trong [design-003 — Hợp đồng chuẩn tắc SceneIR và Drivers SVG / Canvas](../../js-compute-packages/docs/design/api/design-003_2026-12-21_sceneir-svg-canvas-contract.md). Runtime migration chưa thuộc GĐ1.

### Giai đoạn 2 — Chuẩn hóa SceneIR envelope — ⏹ Dừng, chuyển sang plan-082

- [ ] **2.1** Cập nhật cả 12 package để export `SceneIR` có đúng cùng top-level envelope, field names/types, discriminant/schemaVersion/packageId/themeId/viewport/layers/metadata semantics; `IR` chỉ còn module path/namespace.
- [ ] **2.2** Chuyển các builder `buildScene` / `build*Scene` trả envelope mới; giữ primitives, layer variants, Latex labels và metadata domain-specific.
- [ ] **2.3** Xóa toàn bộ `normalizeSceneInput`, legacy adapters và mọi nhánh nhận SceneIR cũ; renderer chỉ nhận canonical SceneIR và trả lỗi có mã ổn định với mọi input cũ/sai schema.
- [ ] **2.4** Thêm exact contract validator cho 12 package: drift ở required/optional fields, names, types, literal values hoặc schema version là fail; thêm negative fixtures xác nhận mọi legacy shape đều bị reject; không thêm runtime dependency giữa packages.
- **Nghiệm thu:** 12/12 có cấu trúc top-level SceneIR giống hệt; không còn adapter/normalizer/legacy parser nào trong source; mọi builder → renderer hoạt động.

### Giai đoạn 3 — Đồng bộ renderer functions và driver classes — ⏹ Dừng, chuyển sang plan-082

- [ ] **3.1** Chuẩn hóa signature/option names/overloads của `renderSvg` và `renderCanvas`; mọi overload phải dùng common SceneIR envelope, không có alternate top-level scene shape.
- [ ] **3.2** Thêm `SvgDriver` và `CanvasDriver` vào `fastinorganicchemistry` / `fastorganicchemistry` với default options immutability và contract đã chốt.
- [ ] **3.3** Chuẩn hóa `SvgDriver.renderToString()` và `CanvasDriver.render()`; xóa hoàn toàn `SvgDriver.render()` ở mọi package, không giữ alias.
- [ ] **3.4** Chuẩn hóa Canvas return summary (width, height, drawCalls) cho 12 gói; không để package cũ trả `void` nếu contract mới cam kết summary.
- [ ] **3.5** Bảo đảm function và class delegate về một backend duy nhất; option override precedence giống nhau; theme/background/aria semantics nhất quán; lỗi sai package/scene có code ổn định.
- [ ] **3.6** So sánh semantic drawing cho common primitives trên SVG/Canvas; ghi exceptions cho primitive đặc thù và không giả pass.
- **Nghiệm thu:** 12/12 có function pair và class pair khớp normative interface 100%; parity suite chứng minh nội dung/options/error equivalence, không yêu cầu SVG bytes giống Canvas summary.

### Giai đoạn 4 — Sửa catalog, nhãn và loader JSAtlas — ⏹ Dừng, chuyển sang plan-083

- [ ] **4.1** Sửa generation/sync metadata để trả typeName thật (`SceneIR`, `SvgRenderResult`...); rà placeholder `unknown` trên toàn graphics catalog.
- [ ] **4.2** Thay badge `CORE` bằng subpath badge nhất quán; hiển thị riêng `Output: SceneIR / SVG / Canvas` và nguồn import.
- [ ] **4.3** Sửa LibrarySwitcher lấy stats từ loaded library (hoặc static manifest count đúng); không hiện `0 API` khi sidebar có entries.
- [ ] **4.4** Đổi worker từ SceneIR duck-typing thành exact envelope reader; xóa heuristic/legacy adapters/fallback, chỉ auto-render SceneIR canonical có version hợp lệ.
- [ ] **4.5** Khi output contract hứa SVG/SceneIR nhưng result không khớp, hiển thị state chẩn đoán “Ví dụ kiểm tra export / chưa dựng hình” thay vì chỉ hiện JSON mà vẫn trông như render lỗi.
- **Nghiệm thu:** UI subpath/output type, preview tabs, error state và library counts khớp runtime data; không còn badge import gây hiểu nhầm.

### Giai đoạn 5 — Viết lại MWE graphics và OutputContract — ⏹ Dừng, chuyển sang plan-083

- [ ] **5.1** Rà toàn bộ graphics API của 12 gói theo nhóm builder, SVG driver, Canvas driver, layer/viewport helper và pure computation.
- [ ] **5.2** Builder MWE gọi API thật, tạo SceneIR mẫu rồi trả scene/preview. Driver MWE gọi `renderSvg`/`renderCanvas` thực và trả kết quả tương ứng.
- [ ] **5.3** Với layer/helper không sinh hình đơn lẻ, sample ghép helper vào một scene hoàn chỉnh để người dùng thấy vai trò API; caption mô tả đúng giá trị trực tiếp và preview.
- [ ] **5.4** Chuyển snippet `{ exported: typeof fn }` vào scenario “Kiểm tra export” riêng, không dùng làm default runnable example cho graphics API.
- [ ] **5.5** Đồng bộ `outputContract`, typeName, fields, `consumerHint`, `exampleCaption`, capabilities và runtime output.
- **Nghiệm thu:** 100% graphics default example đáp ứng contract hoặc được gắn rõ `export-smoke`/`no-visual-output`; không caption nào hứa hình khi sample không thể đưa hình ra.

### Giai đoạn 6 — Validator contract-first — ⏹ Dừng, chuyển sang plan-083 và plan-084

- [ ] **6.1** Nâng `verify:examples` để kiểm tra từng output kind: SVG string/tag, SceneIR envelope/version + renderer success, Canvas summary/draw-call > 0, table structure, metrics/entity/boolean/json.
- [ ] **6.2** Tách kết quả thành export smoke, execution smoke, contract match và visual render; exit code fail khi required category không đạt.
- [ ] **6.3** Thêm negative fixtures cho `typeof` example khai báo SceneIR/SVG, mọi legacy SceneIR shape, unknown schema version, unsupported primitive và renderer throw; tất cả shape cũ phải bị reject.
- [ ] **6.4** Chạy đủ MWE/scenario của 12 package và báo coverage theo package/output kind.
- **Nghiệm thu:** Validator bắt được các lỗi hiện tại `buildPistonScene`/`renderSvg` trước khi catalog được merge; summary chứng minh tỷ lệ coverage theo contract.

### Giai đoạn 7 — Browser acceptance và hậu kiểm — ⏹ Dừng, chuyển sang plan-081 tích hợp

- [ ] **7.1** Mở representative route mỗi nhóm domain và cả 12 package qua browser automation; xác nhận SVG image, Canvas drawing, SceneIR tab, theme switching, error/no-preview state và download/fullscreen.
- [ ] **7.2** So sánh chung scene qua SVG/Canvas ở light/dark và package-specific theme; kiểm tra bounds, clipping, empty state, responsive preview và keyboard/tab semantics.
- [ ] **7.3** Chạy `npm run lint`, `npm run build`, `npm run verify:examples`, `npm run verify:all`/các verify per-package theo workspace; ghi baseline build và chunk/CSS deltas.
- [ ] **7.4** Kiểm tra docs/package entrypoint/mwe registry/generated catalog không drift; review accessibility labels và renderer errors.
- [ ] **7.5** Tạo review hậu kiểm mới, cập nhật trạng thái tất cả giai đoạn và bảng tại `docs/plans/README.md`.
- **Nghiệm thu:** Không còn P1/P2 của rev-109; 12/12 API surface/contract gate đạt; representative browser matrix có hình thật và không lẫn export smoke với visual example.

## 6. Thứ tự phụ thuộc

```text
GĐ0 baseline ✅
   ↓
GĐ1 contract decision
   ├──→ GĐ2 SceneIR envelope ─→ GĐ3 driver parity ─┐
   └──→ GĐ4 JSAtlas metadata/loader ────────────────┤
                                                    ↓
                                      GĐ5 real MWE/catalog
                                                    ↓
                                       GĐ6 contract validator
                                                    ↓
                                       GĐ7 browser/review
```

GĐ5 không được đóng trước khi GĐ2–4 cung cấp output contract ổn định. GĐ6 phải kiểm tra đúng schema được GĐ1 chốt; không dùng lại điều kiện “snippet trả khác `undefined`” làm tiêu chí đủ.

## 7. Rủi ro và cách kiểm soát

- **Breaking TypeScript/API changes:** SceneIR fields, function options hoặc `void → summary` sẽ buộc consumer chuyển đổi. Thực hiện như breaking cutover duy nhất; nâng major version nếu phát hành theo semver và cập nhật toàn bộ consumer nội bộ trong cùng đợt. Không thêm adapter, deprecated alias hoặc fallback để che lỗi chuyển đổi.
- **Domain-specific drawing semantics:** Không phải primitive hóa học, cơ học và hình học đều có parity 1-1. So semantic subset chung; domain-only layer phải được đánh dấu, không bị ép flatten/mất nghĩa.
- **Duplicate hand-maintained contract:** Không tạo runtime dependency giữa 12 package. Validator/sync script kiểm tra envelope fields và method parity để chống drift.
- **Chi phí sample lớn:** Ưu tiên MWE ngắn có scene đại diện và mỗi API helper được ghép vào một showcase; không nhân bản scene khổng lồ trong từng example.
- **False green ở tool verification:** Giữ `execution smoke` nhưng không gọi nó là render verification; report coverage từng tầng độc lập.

## 8. Tiêu chuẩn hoàn thành toàn kế hoạch

- 12/12 `package.json` có đủ `./ir`, `./svg`, `./canvas`; 12/12 function pair và class pair khớp chính xác cùng public contract, không có ngoại lệ package-level.
- `IR` chỉ là module/subpath; `SceneIR` là một canonical top-level data contract duy nhất ở 12/12. Toàn bộ legacy inputs, shapes, parsers, adapters, aliases và fallback đã bị xóa; input cũ bị reject rõ ràng.
- Function/class output, defaults, overrides và error semantics được parity-verified.
- Mọi MWE graphics khớp `OutputContract`; export smoke được phân loại riêng; verify script phát hiện contract mismatch.
- JSAtlas hiển thị chính xác import path, output kind, package count và preview/error state.
- 12 package verify/build cùng browser representative render đạt; review hậu kiểm ghi evidence và giới hạn.
