# Báo cáo `rev-003`: Đánh giá Chi tiết, Toàn diện Sự Thống nhất về Cấu trúc, Nguyên lý & Cú pháp của `js-compute-packages`

**Ngày lập:** 2026-12-13  
**Tiền nhiệm (Trước đó):** [rev-001](rev-001_2026-12-12_danh-gia-thong-nhat-va-lech-pha-js-interface-packages.md) · [rev-002](rev-002_2026-12-13_danh-gia-hien-trang-mdx-book-studio.md) · [guide-003](../guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md)  
**Phạm vi:** Toàn bộ 8 thư viện trong `js-compute-packages/` gồm 4 gói Toán (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`) và 4 gói Vật lý (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`).

---

## 1. Tóm tắt Điều hành & Ma trận Đối chiếu 8 Thư viện

Hệ sinh thái `js-compute-packages` (`v2.0.0`) hiện đã đạt **mức thống nhất rất cao về kiến trúc lõi, cấu trúc thư mục, đóng gói ESM và chuẩn TypeScript strict** trên cả 8/8 thư viện (kể cả 4 gói Vật lý mới phát triển độc lập qua Google AI Studio). Tuy nhiên, qua kiểm toán mã nguồn thực tế (`src/`, `dist/types/`, `package.json`, `tsconfig.json`) và quá trình tích hợp vào `JSAtlas`, `@webdocs/scene-renderer`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, đã phát hiện **4 nhóm lệch pha cụ thể về `SceneIR`, driver SVG, cú pháp factory và hạ tầng test/`docs/`** cần nắm rõ và chuẩn hóa trước khi tiếp nhận đợt gói mới (nhóm Hóa học).

| Tiêu chí | 4 Gói Toán (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`) | 4 Gói Vật lý (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`) | Mức độ thống nhất |
| :--- | :--- | :--- | :--- |
| **Phiên bản & Module** | `2.0.0`, `"type": "module"`, `sideEffects: false` | `2.0.0`, `"type": "module"`, `sideEffects: false` | 🟢 **100% Thống nhất** |
| **Runtime Dependencies** | `0` dependencies | `0` dependencies | 🟢 **100% Thống nhất** |
| **Subpath Exports (`package.json`)** | 8 subpath (`.`, `/ir`, `/svg`, `/canvas`, `/themes`, `/errors`, `/serialization`, `/types`) | 8 subpath (`.`, `/ir`, `/svg`, `/canvas`, `/themes`, `/errors`, `/serialization`, `/types`) | 🟢 **100% Thống nhất** |
| **Cấu trúc `src/`** | 9 thư mục (`compute`, `core`, `drivers`, `errors`, `internal`, `ir`, `serialization`, `themes`, `types`) | 9 thư mục (`compute`, `core`, `drivers`, `errors`, `internal`, `ir`, `serialization`, `themes`, `types`) | 🟢 **100% Thống nhất** |
| **TypeScript Strictness** | `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `NodeNext` | `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `NodeNext` | 🟢 **100% Thống nhất** |
| **Core & Error & Theme** | `VERSION`, `configureGlobal`, `createContext`, 12 `ErrorCode`, 12 `ThemeId` (WCAG AA) | `VERSION`, `configureGlobal`, `createContext`, 12 `ErrorCode`, 12 `ThemeId` (WCAG AA) | 🟢 **100% Thống nhất** |
| **`Viewport.padding`** | `number` | `{ top, right, bottom, left }` (`ViewportPadding` / `Padding`) | 🔴 **Lệch pha (P0)** |
| **`CirclePrimitive` radius** | `radiusPx: number` | `radius` (`fastmechanicdynamics`, `fastelectromagnetics`) / `radiusPx` | 🟠 **Lệch pha (P1)** |
| **Primitive mở rộng (`SceneIR`)** | 5 primitive cơ bản (`line`, `polyline`, `circle`, `rect`, `text`) | Thêm `polygon`, `arrow`, `arc`, `symbol`, `coordinateSpace` | 🟠 **Mở rộng (P1)** |
| **Tài liệu `docs/01..08`** | Có đầy đủ cho `docs-portal/` | Chưa có thư mục `docs/` (chỉ dùng `JSAtlas`) | 🟡 **Khác biệt (P2)** |
| **Script `test` & `tsconfig.test`** | `tsc -p tsconfig.test.json` (cần `@types/node`), `fastgraph`/`faststats` hard-code path `JSAtlas` | `tsc -p tsconfig.test.json` (cần `@types/node`) | 🟡 **Lệch pha (P2)** |

---

## 2. Phần I — Những Điểm Thống nhất Tuyệt đối (8/8 Thư viện)

### 2.1. Cấu trúc Thư mục & Đóng gói (`package.json`, `tsconfig.json`)
- **Cấu trúc `src/` 9 phần đồng nhất:** Mọi gói đều phân tầng sạch theo 9 thư mục:
  `core/` (config, context, constants, units, factories) → `compute/` (thuật toán thuần) → `ir/` (`SceneIR` builders) → `drivers/` (`svg/`, `canvas/`) → `themes/` → `errors/` → `serialization/` → `types/` → `internal/`.
- **Đóng gói Zero-Dependency & Tree-Shakeable:** Cả 8 gói đều khai báo `"sideEffects": false`, không có `dependencies` ngoài, xuất đúng 8 entrypoint (`"."`, `"./ir"`, `"./svg"`, `"./canvas"`, `"./themes"`, `"./errors"`, `"./serialization"`, `"./types"`) trỏ tới `./dist/*.js` và `./dist/*.d.ts`.
- **Kỷ luật TypeScript tối đa:** 8/8 gói bật đồng thời `"strict": true`, `"noUncheckedIndexedAccess": true`, `"exactOptionalPropertyTypes": true`, `"module": "NodeNext"`, `"moduleResolution": "NodeNext"`.

### 2.2. Nguyên lý Thiết kế Lõi
1. **Pure Functional & Immutability (`deepFreeze`):** Mọi thực thể (`BaseEntity` với `kind`, `id`, `meta?`), cấu hình (`configureGlobal`, `createContext`) và kết quả tính toán/SceneIR đều bất biến sau khởi tạo.
2. **Hệ thống Lỗi 12 mã chuẩn (`./errors`):** Tất cả 8 gói dùng chung đúng 12 mã `ErrorCode` (`INVALID_OPTION`, `INVALID_ID`, `MISSING_FIELD`, `NOT_FOUND`, `DUPLICATE_ID`, `WRONG_KIND`, `INVALID_INPUT`, `PARSE_ERROR`, `COMPUTATION_FAILED`, `LIMIT_EXCEEDED`, `ABORTED`, `IO_ERROR`), xuất lớp `Fast<Pkg>Error`, mảng `FAST<PKG>_ERROR_CODES`, và type guard `isFast<Pkg>Error` / `isFast<Pkg>ErrorCode`.
3. **Hệ thống 12 Theme WCAG AA (`./themes`):** Cả 8 gói đều chia sẻ bộ 12 `ThemeId` chuẩn (`sgk-vietnam`, `nordic-textbook`, `ams-classic`, `swiss-editorial`, `architect-sketch`, `blueprint-cad`, `chalkboard-atelier`, `cinema-dark`, `obsidian-glass`, `risograph-studio`, `manuscript-parchment`, `exam-universal`) với kiểm định tương phản `>= 4.5:1`.
4. **Hợp đồng Đồ họa Tách lớp (`./ir` + `./svg` + `./canvas`) & Tuần tự hóa (`./serialization`):** Tách hoàn toàn tầng tính toán hình học/vật lý (`SceneIR` JSON-serializable) khỏi tầng vẽ (`SvgDriver`/`renderSvg`, `CanvasDriver`/`renderCanvas`), và hỗ trợ xuất `encodeJson`/`decodeJson` (an toàn `BigInt`/`Infinity`/`NaN`) + bảng CSV.

---

## 3. Phần II — Các Điểm Lệch pha & Khác biệt Cần Lưu ý

### 3.1. Lệch pha Hợp đồng `SceneIR` (Ảnh hưởng trực tiếp tới `@webdocs/scene-renderer` & Các Studio)
1. **`Viewport.padding` không đồng nhất kiểu dữ liệu (P0):**
   - 4 gói Toán (`fastgeo`, `fastcalc`, `fastgraph`, `faststats`): `readonly padding: number`.
   - 4 gói Vật lý (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`): `readonly padding: { readonly top: number; readonly right: number; readonly bottom: number; readonly left: number }` (`ViewportPadding` / `Padding`).
   - **Hệ quả thực tế:** Hàm `toViewportPoint()` và `hitTestScene()` của `fastcalc/ir` giả định `viewport.padding` là `number`, nên khi nhận `SceneIR` từ gói Vật lý sẽ cộng chuỗi `"[object Object]NaN"` và ném `TypeError: px.toFixed is not a function`. *(Đã được bọc chuẩn hóa tạm thời ở `@webdocs/scene-renderer` tại `plan-010` & `plan-011`, nhưng bản thân các gói `js-compute-packages` vẫn chưa đồng nhất.)*
2. **Thuộc tính bán kính `CirclePrimitive` & tọa độ `TextPrimitive` (P1):**
   - Nhóm Toán dùng `circle.radiusPx` và `text.at: [number, number]`.
   - Một số gói Vật lý dùng `circle.radius` (hoặc `r`) và `text.position` / `text.point`, hoặc tọa độ `{ x, y }` bên cạnh `[x, y]`.
3. **Tập `ScenePrimitive` mở rộng không đồng đều (P1):**
   - Nhóm Toán dùng 5 primitive cốt lõi (`line`, `polyline`, `circle`, `rect`, `text`).
   - Nhóm Vật lý bổ sung `polygon`, `arrow`, `arc`, `symbol` và `coordinateSpace?: 'world' | 'screen'`. Các driver `renderSvg` nội bộ của từng gói Vật lý tự render được, nhưng khi đưa qua renderer dùng chung hoặc kiểm tra SVG (`check-svg.ts` của `mdx-book-studio`), các thuộc tính mới như `data-label`, `data-id`, `data-latex` (chứa `\`), `font-family` (chứa `&#39;`) và `id` nội bộ chưa gắn `idPrefix` từng gây lỗi biên dịch trước khi được chuẩn hóa ở tầng `mdx-book-studio`.
4. **Trùng `layer.id` (như `'axes'`) trong một số cấu hình ghép layer (P1):**
   - Nếu `SceneIR` chứa nhiều hơn 1 layer mang `id: 'axes'`, các UI React (`UnifiedSceneView`) dùng `key={layer.id}` sẽ gặp cảnh báo trùng key.

### 3.2. Lệch pha Cú pháp API & Driver
1. **Chữ ký Factory `create*`:**
   - Mẫu chuẩn ở đa số gói (đặc biệt 4 gói Vật lý): `create<Entity>(id: Identifier, options: ...)` (ví dụ `createBody('m1', {...})`, `createGasState('s1', {...})`, `createPointCharge('q1', q, [x, y])`, `createPhotocell('c1', {...})`).
   - Ngoại lệ lịch sử: `fastcalc` dùng `createFunction(expression, { id })` (tham số biểu thức đứng trước `id`), `fastgeo` hỗ trợ `createPoint('A', x, y)` (tọa độ rời) bên cạnh options.
2. **Tùy chọn `renderSvg(scene, options)` (`./drivers/svg`):**
   - Một số gói cho phép truyền `theme` trong `RenderSvgOptions`, trong khi các gói Vật lý cố định theme trong `scene.theme` và chỉ nhận `includeBackground`, `className`... Nếu caller truyền `{ theme }` vào `renderSvg` của gói Vật lý sẽ bị lỗi TypeScript `TS2353`.
3. **Hàm dựng `buildScene` vs `build*Scene`:**
   - Nhóm Toán chủ yếu xoay quanh `buildScene(target, options)` + `createSceneBuilder(options)`.
   - Nhóm Vật lý vẫn giữ `buildScene` + `createSceneBuilder`, nhưng trọng tâm thực tế nằm ở các builder chuyên biệt theo bài toán (`buildProjectileScene`, `buildPVDiagramScene`, `buildEmWaveScene`, `buildBohrEnergyScene`, ...), và **yêu cầu truyền đúng kết quả phân tích/entity đầu vào** (ví dụ `buildProjectileScene(solveProjectileMotion(...))`, `buildEmWaveScene(analyzeEmWave(...))`).

### 3.3. Lệch pha Hạ tầng Kiểm thử & Tài liệu (`package.json`, `docs/`)
1. **Thiếu `@types/node` dùng chung ở `js-compute-packages/node_modules`:**
   - Cả 8 gói đều có `tsconfig.test.json` yêu cầu `"types": ["node"]`, nên lệnh `npm.cmd run test` (`tsc -p tsconfig.test.json`) thất bại ở môi trường gốc nếu chưa có `@types/node` tại `js-compute-packages/node_modules`.
2. **Script hard-code & giả định thư mục test:**
   - `fastgraph/package.json` và `faststats/package.json` hard-code đường dẫn `..\JSAtlas\node_modules\.bin\tsc.cmd` trong `scripts` (`lint`, `build`, `test`), trong khi `fastgeo`, `fastcalc` và 4 gói Vật lý dùng `tsc` chuẩn qua `PATH`.
   - `fastgeo/tests/wave4-audit.test.ts` đọc `../../package.json` (giả định chạy từ `dist-test/tests/`), nên nếu chạy trực tiếp qua `tsx --test tests/*.test.ts` sẽ đọc nhầm `js-compute-packages/package.json` (`fast-ecosystem-workspace`).
3. **Chênh lệch tài liệu `docs/`:**
   - 4 gói Toán có đủ bộ `docs/01..08.md` phục vụ `docs-portal/` (VitePress).
   - 4 gói Vật lý chưa có thư mục `docs/` (hiện tại `docs-portal` phải trỏ nhóm Vật lý sang `JSAtlas` ở cổng `3001`).

---

## 4. Phần III — Khuyến nghị Chuẩn hóa (Cho Đợt Mở rộng Tiếp theo)

Để giữ vững sự thống nhất tuyệt đối khi mở rộng sang **4 gói Hóa học** (`fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry` theo `guide-003`), đề xuất 4 điểm chuẩn hóa ưu tiên:

1. **[P0] Chuẩn hóa hợp đồng `SceneIR` gốc trong `guide-003`:**
   - Quy định rõ trong `guide-003` kiểu `Viewport.padding` hỗ trợ union `number | { top: number; right: number; bottom: number; left: number }` (khuyến nghị `number` làm mặc định nếu không cần lề bất đối xứng), thống nhất `CirclePrimitive` luôn có `radiusPx` (hoặc `radius`), và quy ước `layer.id` duy nhất trong một `SceneIR`.
2. **[P1] Chuẩn hóa `RenderSvgOptions` & `SvgDriver`:**
   - Mọi gói mới đều chấp nhận `{ includeBackground?: boolean; theme?: ThemeId }` ở `renderSvg` (nếu không đổi theme thì bỏ qua an toàn thay vì từ chối ở tầng type) và thống nhất danh sách `data-*` an toàn.
3. **[P1] Đồng bộ `scripts` trong `package.json` của `fastgraph` & `faststats`:**
   - Bỏ hard-code `..\JSAtlas\node_modules\.bin\tsc.cmd`, thống nhất dùng `tsc` chuẩn qua `PATH` (và xem xét cài `@types/node` ở `js-compute-packages` `devDependencies` hoặc dùng `tsx --test` nhất quán trong `scripts/run-all.mjs`).
4. **[P2] Duy trì nguyên tắc "Một nguồn sự thật" ở tầng tiêu thụ:**
   - Mọi gói mới tiếp tục tuân thủ [Checklist 5 bước tích hợp](../guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md#9-checklist-5-bước-tích-hợp-gói-fast-mới-từ-google-ai-studio-vào-webdocs) để đồng bộ đồng loạt từ `JSAtlas` → `@webdocs/scene-renderer` → `slidekit-studio` & `remotion-studio` → `mdx-book-studio` & `fastdocs`.
