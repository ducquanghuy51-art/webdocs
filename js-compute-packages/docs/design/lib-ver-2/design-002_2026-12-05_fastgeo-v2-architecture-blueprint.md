# Bản Thiết kế Kiến trúc Chuẩn mực `fastGeo` (Version 2 Unified Blueprint)

> **Mã tài liệu:** `design-002` · **Ngày tạo:** `2026-12-05` · **Thư mục:** `docs/design/lib-ver-2/`  
> **Chuẩn tham chiếu:** `AGENTS.md` (Mục 1–7) & Chuẩn Đồng nhất Tuyệt đối 4 Thư viện (`design-000`).

---

## Hồ sơ Định danh Chuẩn (Comparable Header Card)

| Thuộc tính | Giá trị chuẩn `fastGeo` (v2 Unified) |
| :--- | :--- |
| **`libId` / `packageName`** | `fastgeo` / `fastgeo.js` |
| **Miền nghiệp vụ (Domain)** | Hình học Euclid 2D, Hình học Olympic (tâm tam giác, đường tròn/đường thẳng đặc biệt, điểm liên hợp, cực–đối cực), Biến hình, Quỹ tích & 3D chiếu phẳng |
| **Mô hình lập trình cốt lõi** | `Pure Functional + Thin Context Store` (`FastGeoContext` — chuẩn `ContextStore<T>` 10 method) |
| **Ngôn ngữ & Runtime** | 100% TypeScript `strict` + `noUncheckedIndexedAccess`, ESM-only, `"sideEffects": false`, `0` runtime deps, Browser/Node/Worker/SSR |
| **Ngân sách Public Runtime API** | **88** public runtime symbols *(tinh gọn từ `159` về ngưỡng vàng `60–110`)* |
| **Tầng lõi nội bộ (`src/internal/`)** | **18** modules kín (eps, linalg 2D/3D, `BigRat`, intersections, conic, barycentric, olympic, locus-sampler, projection-3d, parser, validation, limits, freeze) |
| **Subpath Exports (Chuẩn 8 cố định)** | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` |
| **Độ phủ Entity loại chính (`CoreEntityKind`)** | **10** kinds (`point`, `line`, `circle`, `arc`, `sector`, `triangle`, `vector`, `conic`, `plane`, `sphere`) kế thừa `BaseEntity<K>` |
| **Độ chính xác toán học** | Kiến trúc số học 2 tầng (`BigRat` nội bộ cho thẳng hàng/đồng quy/đồng viên + Stabilized IEEE-754 `EPSILON = 1e-9`), đầu ra `number` / `MathValue` |

---

## S01. Định vị Miền bài toán & Phân tích Khoảng trống (`As-Is` → `To-Be v2`)

| # | Khía cạnh | Hiện trạng (`As-Is` v3.0.0) | Thiết kế Đồng nhất (`To-Be` v2 Unified) |
|---|---|---|---|
| 1 | **Ngôn ngữ mã nguồn (`src/`)** | Hỗn hợp `.js` + `.ts` (91 file, chủ yếu `.js`). | Chuyển **100% TypeScript `strict`** cho toàn bộ `src/` và `tests/`. |
| 2 | **Ngân sách API (`159` → `88`)** | 159 symbols; riêng `2b` có 44 hàm Olympic rời rạc; `3c` có 14 `assert*`. | Hợp nhất theo `kind` (`createTriangleCenter`, `createSpecialCircle`, `createTheoremLine`, `createConjugatePoint`, `assertRelation`), tinh gọn còn **88** symbols. |
| 3 | **Subpaths (`./draw` → `./ir`, thêm `./serialization`, `./types`)** | Có `./core`, `./drivers`, `./draw`; thiếu `./ir`, `./serialization`, `./types`. | Đúng **8 subpaths chuẩn**; đưa `createSceneBuilder` (alias `createFigure`) vào `./ir`, bỏ `./draw` và `./drivers`. |
| 4 | **Cách ly `src/internal/`** | Chỉ có `1` file `internal/index.js`. | Tách **18 internal modules kín** (tuyệt đối không export). |
| 5 | **Hệ thống Lỗi 12 mã & Abort** | Thiếu bảng mã chuẩn 12 mã và `AbortSignalLike`. | Chuẩn **12 mã `FASTGEO_ERROR_CODES`** + Pipeline 5 bước + `signal?: AbortSignalLike` cho Quỹ tích/Sweep/Solver. |
| 6 | **IR, Drivers & Tương tác** | Thiếu `SvgDriver`/`CanvasDriver` class, `hitTestScene`, `getSceneLatexLabels`. | Kiểu chung `SceneIR`, đủ `SvgDriver`/`CanvasDriver`, `hitTestScene`, `getSceneLatexLabels`. |
| 7 | **Themes 12 Preset & Slots chuẩn** | Thiếu `THEME_IDS`, `withTheme`, `relativeLuminance`, `contrastRatio` ở `./themes`. | Đủ **10 API `./themes`**, chung **12 preset** & **10 slots chuẩn** + WCAG AA. |
| 8 | **Serialization 4 hàm chuẩn & MWE** | Chỉ có `buildLegend`/`renderLegend`; MWE còn 4 trùng, 1 stub, 2 uncalled. | Đủ 4 hàm `./serialization` (`encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`) + `fastgeo-all.mjs` **88/88** MWE độc nhất. |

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
fastgeo.js/
├── src/
│   ├── index.ts                      # Barrel thuần cho "." (0 logic)
│   ├── core/                         # config.ts, context.ts (10-method store), entities-2d/3d.ts, olympic.ts, transforms.ts, format.ts
│   ├── compute/                      # metrics.ts (3a), algorithms.ts (3b), predicates.ts (3c)
│   ├── ir/                           # scene.ts (buildScene, createSceneBuilder / createFigure), viewport.ts, interact.ts (hitTestScene, getSceneLatexLabels), layers.ts
│   ├── drivers/{svg,canvas}/         # SvgDriver, renderSvg | CanvasDriver, renderCanvas
│   ├── themes/                       # 12 presets hợp nhất + 10 API chuẩn + WCAG AA
│   ├── errors/                       # FastGeoError, 12 FASTGEO_ERROR_CODES, isFastGeoError, isFastGeoErrorCode
│   ├── serialization/                # encodeJson, decodeJson, exportTable, exportDelimited, buildLegend, renderLegend
│   ├── types/                        # BaseEntity, Payload, SceneIR, ThemeSpec, Options/Results
│   └── internal/                     # CẤM EXPORT — 18 modules kín (math/BigRat/linalg, olympic-*, solver, locus-sampler, projection-3d, parser, validation, limits, freeze)
└── tests/                            # 4 lớp .ts: accuracy + Olympic theorems, errors (12 mã), immutability (deepFreeze), drivers + WCAG
```

---

## S04. Mô hình Dữ liệu Bất biến, Số học & Thin Context Store

1. **`BaseEntity<K>` & `Payload<K, T>`:** Mọi thực thể và kết quả đi qua `deepFreeze()`:
   - `BaseEntity<K extends GeoEntityKind>`: `{ readonly kind: K; readonly id: string; readonly meta?: Record<string, unknown> }`.
   - **10 `GeoEntityKind`:** `'point'`, `'line'`, `'circle'`, `'arc'`, `'sector'`, `'triangle'`, `'vector'`, `'conic'`, `'plane'`, `'sphere'`. *(Mọi phép dựng Olympic ở `2b` trả về `point`, `line`, hoặc `circle` chuẩn.)*
2. **Thin Context Store (`FastGeoContext`):** Đúng **10 method chuẩn** (`register`, `set`, `get`, `has`, `delete`, `list`, `clear`, `clone`, `configure`, `getSettings`). Tham số `ctx = defaultContext` ở cuối mọi hàm top-level.
3. **Kiến trúc Số học 2 tầng (`src/internal/math/`):** `BigRat` nội bộ cho kiểm định chính xác (thẳng hàng/đồng quy/đồng viên) + Stabilized IEEE-754 (`EPSILON = 1e-9`). Đầu ra thống nhất dùng `number` / `MathValue`.

---

## S05. Danh mục Public API theo 7 Trụ cột — 17 Nhóm con (**88** Runtime Symbols)

| Trụ cột / Nhóm con | SL | Danh sách Symbol chuẩn | Subpath |
| :--- |---:| :--- | :--- |
| **`1` Cấu hình & Ngữ cảnh** | **8** | `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`, `FastGeoContext` | `.` |
| **`2a` Khởi tạo dữ liệu lõi** | **10** | `createPoint`, `createLine`, `createCircle`, `createArc`, `createSector`, `createTriangle`, `createVector`, `createConic`, `createPlane`, `createSphere` | `.` |
| **`2b` Dựng hình đặc biệt & Olympic** | **10** | `createMidpoint`, `createDivideSegment`, `createAngleBisector`, `createPerpendicularLine`, `createRealizedTriangle`, `createPointCoordinates`, `createTriangleCenter`, `createSpecialCircle`, `createTheoremLine`, `createConjugatePoint` | `.` |
| **`2c` Biến đổi bất biến** | **6** | `transformGeo` *(đủ mọi phép)* + `translate`, `rotate`, `reflect`, `homothety`, `invert` | `.` |
| **`3a` Chỉ số & Đo lường** | **10** | `computeDistance`, `computeAngle`, `computeArea`, `computePolygonArea`, `computePower`, `computeTangentLength`, `evalExpr`, `getValue`, `getTypeOf`, `toBarycentric` | `.` |
| **`3b` Giải thuật & Tối ưu** | **7** | `computeBitangents`, `computeLocusSamples`, `computeRadicalAxis`, `computeRadicalCenter`, `computeSweep`, `solveGeo`, `solveOptimization` | `.` |
| **`3c` Vị từ & Khẳng định** | **11** | `isCollinear`, `isConcurrent`, `isConcyclic`, `isDefined`, `isInside`, `isParallel`, `isPerpendicular`, `isTangent`, `isType`, `checkValue`, `assertRelation` | `.` |
| **`4a/4b/4c` Themes & WCAG** | **10** | `THEMES`, `THEME_IDS`, `getTheme` (`4a`) · `defineTheme`, `resolveTheme`, `withTheme` (`4b`) · `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars` (`4c`) | `./themes` |
| **`5a` SceneIR, Layers & Builder** | **11** | `buildScene` (`.`, `./ir`), `createSceneBuilder` *(alias `createFigure`)*, `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels`, `createProjector3D`, `project3D`, `shapeLayer`, `markLayer`, `labelLayer` | `./ir` |
| **`5b` Render Đồ họa** | **4** | `SvgDriver`, `renderSvg` (`./svg`) · `CanvasDriver`, `renderCanvas` (`./canvas`) | `./svg`, `./canvas` |
| **`5c` Serialization & Chú giải** | **6** | `encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`, `buildLegend`, `renderLegend` | `./serialization` |
| **`6` Lỗi & Định dạng** | **5** | `FASTGEO_ERROR_CODES`, `FastGeoError`, `isFastGeoError`, `isFastGeoErrorCode` (`./errors`), `formatGeo` (`.`) | `./errors`, `.` |
| **`7a/7b/7c` Types** | — | `PointInput`, `ConicInput`, `TransformOp`, `RelationKind`, `GeoEntity`, `SceneIR`, `ThemeSpec`, `Canvas2DContextLike`… | `./types` |

---

## S06. Validation Fail-Fast (5 Bước) & Bộ 12 Mã Lỗi Chuẩn (`./errors`)

1. **Pipeline 5 bước:** `assertPlainObject` → `rejectUnknownKeys` → `validateId` + `validateEntityKind` → `validateInputDomain` → `enforceLimits` + `signal?: AbortSignalLike`.
2. **12 mã `FASTGEO_ERROR_CODES` dùng chung 100% hệ sinh thái:**
   `INVALID_OPTION`, `INVALID_ID`, `MISSING_FIELD`, `NOT_FOUND`, `DUPLICATE_ID`, `WRONG_KIND`, `INVALID_INPUT`, `PARSE_ERROR`, `COMPUTATION_FAILED`, `LIMIT_EXCEEDED`, `ABORTED`, `IO_ERROR`.

---

## S07. Kiến trúc Đồ họa (`SceneIR` & 2 Driver Chuẩn)

- **`SceneIR` (`./ir`):** Một cấu trúc trung gian duy nhất (`kind: 'scene'`), `buildScene` phủ 100% 10 `GeoEntityKind` + `Locus`, tích hợp `createSceneBuilder` (alias `createFigure`) ngay trong `./ir` (không tách `./draw`), `hitTestScene` và `getSceneLatexLabels`.
- **Drivers (`./svg`, `./canvas`):** `renderSvg(sceneOrTarget, opts?)` & `renderCanvas(sceneOrTarget, canvasOrCtx, opts?)`.

---

## S08. Theme Hợp nhất (12 Presets, 1 Schema `slots`) & WCAG (`./themes`)

- **12 Preset chuẩn** và **10 Slots chuẩn duy nhất** (`canvas`, `grid`, `axis`, `ink`, `primary`, `secondary`, `accent`, `highlight`, `muted`, `series`) giống hệt `fastCalc` + kiểm định WCAG AA (`>= 4.5:1`).

---

## S09. Serialization & Chú giải (`./serialization`)

- **4 hàm nền chuẩn:** `encodeJson(target)` ↔ `decodeJson(json)`, `exportTable(target, opts?)`, `exportDelimited(tableOrTarget, opts?)`.
- **Chuyên biệt hình học (`5c`):** `buildLegend`, `renderLegend`.

---

## S10. Kiểm thử 4 Lớp & Giới hạn Chống DoS

- 4 lớp `.ts`: Accuracy + Olympic Theorems, Error Contract (12 mã + `AbortSignal`), Deep Immutability (`Object.isFrozen`), Drivers (`Svg`/`Canvas` mock/`createSceneBuilder`/`hitTestScene`/WCAG AA).
- Giới hạn DoS: `MAX_LOCUS_SAMPLES = 2000`, `MAX_SWEEP_STEPS = 1000`, `MAX_SOLVER_ITERATIONS = 500`, `MAX_POLYGON_VERTICES = 500`.

---

## S11. Tài liệu hóa & MWE Mục 6 (`JSAtlas`)

- JSDoc 100% cho 88 symbols; `fastgeo-all.mjs` đạt **88/88** MWE độc nhất (`0` trùng, `0` stub, `0` uncalled; mọi lệnh dựng/tính hình xuất `svg` nổi bật).

---

## S12. Bảng Chỉ số Đối chiếu So sánh (`Comparative Snapshot Row`)

| # | Chiều so sánh (Fixed Dimension) | Giá trị chuẩn `fastGeo` (v2 Unified) |
|---:| :--- | :--- |
| 1 | **Miền toán học** | Hình học Euclid 2D, Hình học Olympic, Biến hình, Quỹ tích, Cực–Đối cực & 3D chiếu phẳng |
| 2 | **Ngôn ngữ & Strictness** | 100% TypeScript `strict` + `noUncheckedIndexedAccess` |
| 3 | **Dependencies & Side Effects** | `0` runtime deps, `"sideEffects": false`, `0` import `node:*` |
| 4 | **Public Runtime Symbols** | `88` *(tinh gọn từ `159` — ngưỡng `60–110`)* |
| 5 | **Internal Modules (`src/internal/`)** | `18` modules kín |
| 6 | **Subpath Exports (Chuẩn 8)** | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` |
| 7 | **Context Store (`ContextStore<T>`)** | `FastGeoContext` (đúng 10 method chuẩn: `register/set/get/has/delete/list/clear/clone/configure/getSettings`) |
| 8 | **Định danh thực thể chuẩn** | `id` (`/^[A-Za-z][A-Za-z0-9_-]*$/`) trên `BaseEntity<K>` |
| 9 | **Core Entity Kinds (`CoreEntityKind`)** | `10` kinds (`point`, `line`, `circle`, `arc`, `sector`, `triangle`, `vector`, `conic`, `plane`, `sphere`) |
| 10 | **Tính bất biến (Immutability)** | 100% `BaseEntity<K>` + `Payload<K, T>` + `deepFreeze` đệ quy |
| 11 | **Kiến trúc Số học 2 tầng** | `BigRat` nội bộ + Stabilized IEEE-754 (`EPSILON = 1e-9`); đầu ra thống nhất `number` / `MathValue` |
| 12 | **Validation Fail-Fast** | Pipeline 5 bước (`assertPlainObject` → `rejectUnknownKeys` → `validateId/Kind` → `validateDomain` → `enforceLimits` + `AbortSignalLike`) |
| 13 | **Hệ thống Lỗi (`./errors`)** | `FastGeoError`, bộ **12 mã** `FASTGEO_ERROR_CODES` chuẩn chung, `isFastGeoError`, `isFastGeoErrorCode` |
| 14 | **Kiến trúc Đồ họa (`./ir`)** | `SceneIR`, `buildScene` (phủ 100% 10 entity + `Locus`), `createSceneBuilder`, `fitViewport`, `hitTestScene`, `getSceneLatexLabels`, `3` layers |
| 15 | **Fluent Builder** | `createSceneBuilder` *(alias `createFigure`)* tích hợp ngay trong `./ir` (không tách `./draw`) |
| 16 | **Drivers Đầu ra** | `SvgDriver`/`renderSvg`, `CanvasDriver`/`renderCanvas` (nhận cả `SceneIR` & `GeoEntity`) |
| 17 | **Themes & WCAG (`./themes`)** | 12 presets chung, 10 slots chung (`canvas..series`), 10 API chuẩn, WCAG AA |
| 18 | **Serialization & MWE Mục 6** | 4 hàm chuẩn (`encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`) + `Legend`; `88/88` MWE độc nhất |
