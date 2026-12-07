# Bản Thiết kế Kiến trúc Chuẩn mực `fastCalc` (Version 2 Unified Blueprint)

> **Mã tài liệu:** `design-001` · **Ngày tạo:** `2026-12-05` · **Thư mục:** `docs/design/lib-ver-2/`  
> **Chuẩn tham chiếu:** `AGENTS.md` (Mục 1–7) & Chuẩn Đồng nhất Tuyệt đối 4 Thư viện (`design-000`).

---

## Hồ sơ Định danh Chuẩn (Comparable Header Card)

| Thuộc tính | Giá trị chuẩn `fastCalc` (v2 Unified) |
| :--- | :--- |
| **`libId` / `packageName`** | `fastcalc` / `fastcalc.js` |
| **Miền nghiệp vụ (Domain)** | Giải tích 1 biến/tham số, Hình học giải tích phẳng (Conic/Implicit/Polar), ODE, Bảng biến thiên & Đồ thị hàm số |
| **Mô hình lập trình cốt lõi** | `Pure Functional + Thin Context Store` (`FastCalcContext` — chuẩn `ContextStore<T>` 10 method) |
| **Ngôn ngữ & Runtime** | 100% TypeScript `strict` + `noUncheckedIndexedAccess`, ESM-only, `"sideEffects": false`, `0` runtime deps, Browser/Node/Worker/SSR |
| **Ngân sách Public Runtime API** | **96** public runtime symbols *(ngưỡng vàng `60–110`)* |
| **Tầng lõi nội bộ (`src/internal/`)** | **28** modules kín (lexer, parser, AST, symbolic, `BigRat`, evaluators, solvers, validators, limits, freeze) |
| **Subpath Exports (Chuẩn 8 cố định)** | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` |
| **Độ phủ Entity loại chính (`CoreEntityKind`)** | **8** kinds (`function`, `piecewise`, `parametric`, `polar`, `implicit`, `conic`, `polyline`, `spline`) kế thừa `BaseEntity<K>` |
| **Độ chính xác toán học** | Kiến trúc số học 2 tầng (`BigRat` nội bộ + Stabilized IEEE-754 Kahan/Welford/`EPSILON`), đầu ra thống nhất `number` / `MathValue` |

---

## S01. Định vị Miền bài toán & Phân tích Khoảng trống (`As-Is` → `To-Be v2`)

| # | Khía cạnh | Hiện trạng (`As-Is` v3.0.0) | Thiết kế Đồng nhất (`To-Be` v2 Unified) |
|---|---|---|---|
| 1 | **Subpath `./graphics` → `./ir`** | Dùng `./graphics`, tên IR là `Scene`, thiếu `hitTestScene` và `getSceneLatexLabels`. | Chuẩn hóa subpath **`./ir`**, kiểu **`SceneIR`**, đủ `buildScene` (phủ 100% 8 entity + `Ode`), `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels`, `createSceneBuilder`. |
| 2 | **Công thái học Render** | `renderSvg` chỉ nhận `Scene`. | `renderSvg(sceneOrTarget, opts?)` & `renderCanvas(sceneOrTarget, canvasOrCtx, opts?)` nhận cả `SceneIR` lẫn `CalcEntity` / mảng `CalcEntity`. |
| 3 | **Thống nhất `Entity.kind` & `id`** | `createFunction` dùng `name` thay vì `id`; gộp cả biến thể dẫn xuất vào 12 kind. | Thống nhất `id` trên `BaseEntity<K>`; thu gọn `CoreEntityKind` về **8 kinds gốc** (`accumulation`/`composite`/`transform` trả về `kind: 'function'` kèm `subKind`). |
| 4 | **Hệ thống Lỗi 12 mã** | 19 mã lỗi chi tiết (`BAD_KNOTS`, `BAD_CONIC`, `BAD_RANGE`...). | Chuẩn hóa về **12 mã `FASTCALC_ERROR_CODES`** thống nhất toàn hệ sinh thái (chi tiết ở `details.reason`). |
| 5 | **Validation & Cancellation** | Đã có fail-fast nhưng chưa hỗ trợ `AbortSignalLike` cho tác vụ nặng. | Pipeline 5 bước thống nhất + hỗ trợ `signal?: AbortSignalLike` cho ODE/Marching Squares/tích phân. |
| 6 | **Themes 12 Preset & Slots chuẩn** | 16 preset với schema riêng chỉ có `{ slots, showBackground }`. | Chung **12 preset** & **1 `ThemeSpec.slots`** (`canvas`, `grid`, `axis`, `ink`, `primary`, `secondary`, `accent`, `highlight`, `muted`, `series`) + WCAG AA. |
| 7 | **Serialization 4 hàm chuẩn** | Có `encodeJson`, `exportTable`, thiếu `decodeJson` và `exportDelimited`. | Đủ 4 hàm chuẩn trong `./serialization`: `encodeJson`, `decodeJson`, `exportTable`, `exportDelimited` (+ bảng biến thiên ở `5c`). |

---

## S02. Ràng buộc Kỹ thuật & Bản đồ Subpath Exports (8 Subpaths Chuẩn)

- **TypeScript:** `"strict": true`, `"noUncheckedIndexedAccess": true`, `"exactOptionalPropertyTypes": true`, `"declaration": true`.
- **Đóng gói:** `"type": "module"`, `"sideEffects": false`, `dependencies: {}`, `0` import `node:*` trong `src/`.

```json
{
  "exports": {
    ".":               { "types": "./dist/index.d.ts",                "import": "./dist/index.js" },
    "./ir":            { "types": "./dist/ir/index.d.ts",             "import": "./dist/ir/index.js" },
    "./svg":           { "types": "./dist/drivers/svg/index.d.ts",    "import": "./dist/drivers/svg/index.js" },
    "./canvas":        { "types": "./dist/drivers/canvas/index.d.ts", "import": "./dist/drivers/canvas/index.js" },
    "./themes":        { "types": "./dist/themes/index.d.ts",         "import": "./dist/themes/index.js" },
    "./errors":        { "types": "./dist/errors/index.d.ts",         "import": "./dist/errors/index.js" },
    "./serialization": { "types": "./dist/serialization/index.d.ts",  "import": "./dist/serialization/index.js" },
    "./types":         { "types": "./dist/types/index.d.ts",          "import": "./dist/types/index.js" }
  }
}
```

---

## S03. Kiến trúc Thư mục & Phân lớp (`src/` vs `src/internal/`)

```text
fastcalc.js/
├── src/
│   ├── index.ts                      # Barrel thuần cho "." (0 logic)
│   ├── core/                         # config.ts, context.ts (10-method store), factories.ts (8 kinds + 2b/2c), format.ts
│   ├── compute/                      # metrics.ts (3a), calculus/geometry/measure/ode (3b)
│   ├── ir/                           # scene.ts (buildScene, createSceneBuilder), viewport.ts, interact.ts (hitTestScene, getSceneLatexLabels), layers.ts
│   ├── drivers/{svg,canvas}/         # SvgDriver, renderSvg | CanvasDriver, renderCanvas
│   ├── themes/                       # 12 presets hợp nhất + 10 API chuẩn + WCAG AA
│   ├── errors/                       # FastCalcError, 12 FASTCALC_ERROR_CODES, isFastCalcError, isFastCalcErrorCode
│   ├── serialization/                # encodeJson, decodeJson, exportTable, exportDelimited, buildVariationModel, buildSignTable, buildPiecewiseTable
│   ├── types/                        # BaseEntity, Payload, SceneIR, ThemeSpec, Options/Results
│   └── internal/                     # CẤM EXPORT — 28 modules kín (parser, symbolic, BigRat, evaluators, integrator, solver, validation, limits, freeze, lru-cache)
└── tests/                            # 4 lớp .ts: accuracy, errors (12 mã), immutability (deepFreeze), drivers + WCAG
```

---

## S04. Mô hình Dữ liệu Bất biến, Số học & Thin Context Store

1. **`BaseEntity<K>` & `Payload<K, T>`:** Mọi thực thể và kết quả đều đi qua `deepFreeze()`:
   - `BaseEntity<K extends CalcEntityKind>`: `{ readonly kind: K; readonly id: string; readonly meta?: Record<string, unknown> }`.
   - **8 `CalcEntityKind`:** `'function'`, `'piecewise'`, `'parametric'`, `'polar'`, `'implicit'`, `'conic'`, `'polyline'`, `'spline'`.
2. **Thin Context Store (`FastCalcContext`):** Đúng **10 method chuẩn** (`register`, `set`, `get`, `has`, `delete`, `list`, `clear`, `clone`, `configure`, `getSettings`). Mọi hàm top-level nhận `ctx: FastCalcContext = defaultContext` ở tham số cuối.
3. **Kiến trúc Số học 2 tầng (`src/internal/math/`):** `BigRat` nội bộ cho đa thức/nghiệm hữu tỷ + Stabilized IEEE-754 (Kahan + Welford + `EPSILON`). Đầu ra thống nhất dùng `number` / `MathValue { value, exact?, display }`.

---

## S05. Danh mục Public API theo 7 Trụ cột — 17 Nhóm con (**96** Runtime Symbols)

| Trụ cột / Nhóm con | SL | Danh sách Symbol chuẩn | Subpath |
| :--- |---:| :--- | :--- |
| **`1` Cấu hình & Ngữ cảnh** | **8** | `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`, `FastCalcContext` | `.` |
| **`2a` Khởi tạo dữ liệu lõi** | **8** | `createFunction`, `createPiecewise`, `createParametric`, `createPolar`, `createImplicit`, `createConic`, `createPolyline`, `createSpline` | `.` |
| **`2b` Dựng đối tượng dẫn xuất** | **4** | `createAccumulation`, `createComposite`, `createTransform`, `derivePiecewiseBranch` *(đều trả `kind: 'function'`)* | `.` |
| **`2c` Biến đổi bất biến** | **1** | `deriveParams` | `.` |
| **`3a` Chỉ số & Khảo sát cơ bản** | **7** | `computeArea`, `computeDomain`, `computeLimit`, `computeLineRelation`, `computeSummary`, `computeSymmetry`, `computeValueTable` | `.` |
| **`3b` Giải thuật Giải tích & ODE** | **25** | `computeArcLength`, `computeAsymptotes`, `computeCentroid`, `computeConcavity`, `computeConic`, `computeContinuity`, `computeCurveIntersections`, `computeCurvePath`, `computeDifferentiability`, `computeIntegral`, `computeInverse`, `computeKinematics`, `computeNormal`, `computeOptimum`, `computeParamCondition`, `computeParametricAnalysis`, `computeSolid`, `computeSolutionsAt`, `computeSpecialPoints`, `computeSurfaceArea`, `computeTangents`, `computeTaylor`, `computeVariationTable`, `solveOde`, `solveOdeRk4` | `.` |
| **`3c` Vị từ & Kiểm tra** | **0** | *(Miền giải tích trả cấu trúc chi tiết ở `computeContinuity`/`computeDifferentiability`)* | — |
| **`4a/4b/4c` Themes & WCAG** | **10** | `THEMES`, `THEME_IDS`, `getTheme` (`4a`) · `defineTheme`, `resolveTheme`, `withTheme` (`4b`) · `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars` (`4c`) | `./themes` |
| **`5a` SceneIR, Layers & Tương tác** | **17** | `buildScene` (`.`, `./ir`), `createSceneBuilder`, `buildSubplotsScene`, `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels`, `axesLayer`, `curveLayer`, `asymptoteLayer`, `specialPointsLayer`, `regionLayer`, `riemannLayer`, `tangentLayer`, `odeLayer`, `solidLayer`, `legendLayer` *(gom helper nhỏ vào nội bộ)* | `./ir` |
| **`5b` Render Đồ họa** | **4** | `SvgDriver`, `renderSvg` (`./svg`) · `CanvasDriver`, `renderCanvas` (`./canvas`) | `./svg`, `./canvas` |
| **`5c` Serialization & Bảng biểu** | **7** | `encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`, `buildVariationModel`, `buildSignTable`, `buildPiecewiseTable` | `./serialization` |
| **`6` Lỗi & Định dạng** | **5** | `FASTCALC_ERROR_CODES`, `FastCalcError`, `isFastCalcError`, `isFastCalcErrorCode` (`./errors`), `formatNumber` (`.`) | `./errors`, `.` |
| **`7a/7b/7c` Types** | — | `FunctionInput`, `ConicInput`, `PlotOptions`, `CalcEntity`, `SceneIR`, `ThemeSpec`, `Canvas2DContextLike`… | `./types` |

---

## S06. Validation Fail-Fast (5 Bước) & Bộ 12 Mã Lỗi Chuẩn (`./errors`)

1. **Pipeline 5 bước:** `assertPlainObject` → `rejectUnknownKeys` → `validateId` + `validateEntityKind` → `validateInputDomain` → `enforceLimits` + `signal?: AbortSignalLike`.
2. **12 mã `FASTCALC_ERROR_CODES` dùng chung 100% hệ sinh thái:**
   `INVALID_OPTION`, `INVALID_ID`, `MISSING_FIELD`, `NOT_FOUND`, `DUPLICATE_ID`, `WRONG_KIND`, `INVALID_INPUT`, `PARSE_ERROR`, `COMPUTATION_FAILED`, `LIMIT_EXCEEDED`, `ABORTED`, `IO_ERROR`.

---

## S07. Kiến trúc Đồ họa (`SceneIR` & 2 Driver Chuẩn)

- **`SceneIR` (`./ir`):** Một cấu trúc trung gian duy nhất (`kind: 'scene'`), `buildScene` phủ 100% 8 `CalcEntityKind` + `Ode`, tích hợp `hitTestScene(scene, pt)` và `getSceneLatexLabels(scene)`.
- **Drivers (`./svg`, `./canvas`):** `renderSvg(sceneOrTarget, opts?)` (SSR-safe XML) & `renderCanvas(sceneOrTarget, canvasOrCtx, opts?)` (`CanvasLike | Canvas2DContextLike`).

---

## S08. Theme Hợp nhất (12 Presets, 1 Schema `slots`) & WCAG (`./themes`)

- **12 Preset chuẩn:** `sgk-vietnam`, `nordic-textbook`, `ams-classic`, `swiss-editorial`, `architect-sketch`, `blueprint-cad`, `chalkboard-atelier`, `cinema-dark`, `obsidian-glass`, `risograph-studio`, `manuscript-parchment`, `exam-universal`.
- **10 Slots chuẩn duy nhất:** `canvas`, `grid`, `axis`, `ink`, `primary`, `secondary`, `accent`, `highlight`, `muted`, `series: readonly string[]`.
- **Kiểm định WCAG AA tự động:** `contrastRatio(ink, canvas) >= 4.5` trên 100% preset.

---

## S09. Serialization & Bảng biểu (`./serialization`)

- **4 hàm nền chuẩn:** `encodeJson(target)` ↔ `decodeJson(json)`, `exportTable(target, opts?)`, `exportDelimited(tableOrTarget, opts?)`.
- **Chuyên biệt giải tích (`5c`):** `buildVariationModel`, `buildSignTable`, `buildPiecewiseTable`.

---

## S10. Kiểm thử 4 Lớp & Giới hạn Chống DoS

- 4 lớp `.ts`: Accuracy (`1e-6`), Error Contract (đủ 12 mã + `AbortSignal`), Deep Immutability (`Object.isFrozen`), Drivers (`Svg`/`Canvas` mock/`hitTestScene`/WCAG AA).
- Giới hạn DoS (`src/internal/validation/limits.ts`): `MAX_EXPRESSION_LENGTH = 512`, `MAX_AST_DEPTH = 32`, `MAX_SAMPLES = 2000`, `MAX_ODE_STEPS = 5000`.

---

## S11. Tài liệu hóa & MWE Mục 6 (`JSAtlas`)

- JSDoc 100% cho 96 symbols; `fastcalc-all.mjs` đạt **96/96** MWE độc nhất (`0` trùng, `0` stub, `0` uncalled; mọi lệnh đồ thị xuất `svg` nổi bật).

---

## S12. Bảng Chỉ số Đối chiếu So sánh (`Comparative Snapshot Row`)

| # | Chiều so sánh (Fixed Dimension) | Giá trị chuẩn `fastCalc` (v2 Unified) |
|---:| :--- | :--- |
| 1 | **Miền toán học** | Giải tích 1 biến/tham số, Conic/Implicit/Polar, ODE, Bảng biến thiên |
| 2 | **Ngôn ngữ & Strictness** | 100% TypeScript `strict` + `noUncheckedIndexedAccess` |
| 3 | **Dependencies & Side Effects** | `0` runtime deps, `"sideEffects": false`, `0` import `node:*` |
| 4 | **Public Runtime Symbols** | `96` *(ngưỡng `60–110`)* |
| 5 | **Internal Modules (`src/internal/`)** | `28` modules kín |
| 6 | **Subpath Exports (Chuẩn 8)** | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` |
| 7 | **Context Store (`ContextStore<T>`)** | `FastCalcContext` (đúng 10 method chuẩn: `register/set/get/has/delete/list/clear/clone/configure/getSettings`) |
| 8 | **Định danh thực thể chuẩn** | `id` (`/^[A-Za-z][A-Za-z0-9_-]*$/`) trên `BaseEntity<K>` |
| 9 | **Core Entity Kinds (`CoreEntityKind`)** | `8` kinds (`function`, `piecewise`, `parametric`, `polar`, `implicit`, `conic`, `polyline`, `spline`) |
| 10 | **Tính bất biến (Immutability)** | 100% `BaseEntity<K>` + `Payload<K, T>` + `deepFreeze` đệ quy |
| 11 | **Kiến trúc Số học 2 tầng** | `BigRat` nội bộ + Stabilized IEEE-754 (Kahan/Welford/`EPSILON`); đầu ra thống nhất `number` / `MathValue` |
| 12 | **Validation Fail-Fast** | Pipeline 5 bước (`assertPlainObject` → `rejectUnknownKeys` → `validateId/Kind` → `validateDomain` → `enforceLimits` + `AbortSignalLike`) |
| 13 | **Hệ thống Lỗi (`./errors`)** | `FastCalcError`, bộ **12 mã** `FASTCALC_ERROR_CODES` chuẩn chung, `isFastCalcError`, `isFastCalcErrorCode` |
| 14 | **Kiến trúc Đồ họa (`./ir`)** | `SceneIR`, `buildScene` (phủ 100% 8 entity + `Ode`), `createSceneBuilder`, `fitViewport`, `hitTestScene`, `getSceneLatexLabels`, `10` layers |
| 15 | **Fluent Builder** | `createSceneBuilder` tích hợp ngay trong `./ir` (không tách `./draw`) |
| 16 | **Drivers Đầu ra** | `SvgDriver`/`renderSvg`, `CanvasDriver`/`renderCanvas` (nhận cả `SceneIR` & `CalcEntity`) |
| 17 | **Themes & WCAG (`./themes`)** | 12 presets chung, 10 slots chung (`canvas..series`), 10 API chuẩn, WCAG AA |
| 18 | **Serialization & MWE Mục 6** | 4 hàm chuẩn (`encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`) + `VariationModel/SignTable`; `96/96` MWE độc nhất |
