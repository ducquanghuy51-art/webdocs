# Bản Thiết kế Kiến trúc Chuẩn mực `fastStats` (Version 2 Unified Blueprint)

> **Mã tài liệu:** `design-004` · **Ngày tạo:** `2026-12-05` · **Thư mục:** `docs/design/lib-ver-2/`  
> **Chuẩn tham chiếu:** `AGENTS.md` (Mục 1–7) & Chuẩn Đồng nhất Tuyệt đối 4 Thư viện (`design-000`).  
> **Đổi tên chính thức:** `fastStat` (`faststat.js`) → **`fastStats` (`faststats.js`)**.

---

## Hồ sơ Định danh Chuẩn (Comparable Header Card)

| Thuộc tính | Giá trị chuẩn `fastStats` (v2 Unified) |
| :--- | :--- |
| **`libId` / `packageName`** | `faststats` / `faststats.js` *(đổi tên từ `faststat` / `faststat.js`)* |
| **Miền nghiệp vụ (Domain)** | Thống kê mô tả (9 loại dataset), Biến ngẫu nhiên & Phân phối xác suất, Hồi quy, Chi-bình phương, Chuỗi thời gian & Biểu đồ Thống kê |
| **Mô hình lập trình cốt lõi** | `Pure Functional + Thin Context Store` (`FastStatsContext` — chuẩn `ContextStore<T>` 10 method) |
| **Ngôn ngữ & Runtime** | 100% TypeScript `strict` + `noUncheckedIndexedAccess`, ESM-only, `"sideEffects": false`, `0` runtime deps, Browser/Node/Worker/SSR |
| **Ngân sách Public Runtime API** | **90** public runtime symbols *(tinh gọn từ `216` về ngưỡng vàng `60–110`)* |
| **Tầng lõi nội bộ (`src/internal/`)** | **16** modules kín (numeric Welford/Kahan, `BigRat`/log-gamma, units TeX/PGF, parsers, quantiles, distribution-kernels, regression, chi-square, outliers, bin-engine, layout-charts, text-measurer, validation, limits, freeze, warn-once) |
| **Subpath Exports (Chuẩn 8 cố định)** | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` |
| **Độ phủ Entity loại chính (`CoreEntityKind`)** | **9** kinds (`raw`, `freq`, `grouped`, `categorical`, `bivariate`, `contingency`, `series`, `multi-series`, `rv`) kế thừa `BaseEntity<K>` |
| **Độ chính xác toán học** | Kiến trúc số học 2 tầng (`BigRat` nội bộ cho tổ hợp/xác suất rời rạc + Stabilized IEEE-754 Welford/Kahan/`EPSILON`), đầu ra `number` / `MathValue` |

---

## S01. Định vị Miền bài toán & Phân tích Khoảng trống (`As-Is` → `To-Be v2`)

| # | Khía cạnh | Hiện trạng (`As-Is` `faststat.js` v3.0.0) | Thiết kế Đồng nhất (`To-Be` v2 Unified) |
|---|---|---|---|
| 1 | **Đổi tên gói đồng bộ** | Tên gói `faststat` lệch với `FastStatsError`. | Đổi tên đồng bộ sang **`fastStats` / `faststats.js`** (`FastStatsContext`, `FastStatsError`, `FASTSTATS_ERROR_CODES`). |
| 2 | **Ngân sách API (`216` → `90`)** | 216 symbols rời rạc (38 `create*`, 36 transform, 83 `stat*`). | Hợp nhất theo `kind`/`mode`/`options` về **90** symbols cô đọng, trả `Payload<K, T>` giàu thông tin. |
| 3 | **Cách ly `src/internal/`** | Chỉ có 5 file; để lọt `BP_PER_INCH`, `PT_PER_INCH`, `PGF_DEFAULT_LINE_WIDTH_PT` ra public. | Thu hồi toàn bộ hằng in ấn/đơn vị & kernel tính toán vào **16 internal modules kín**. |
| 4 | **Subpaths & `SceneIR`** | Có `./core`, tên IR là `PlotScene`, thiếu `./serialization` & `./types`. | Đúng **8 subpaths chuẩn**; đổi `PlotScene` → **`SceneIR`**, bổ sung `createSceneBuilder`, `hitTestScene`, `getSceneLatexLabels`, `niceTicks`. |
| 5 | **Đóng băng bất biến 100%** | Chỉ có 37 `Object.freeze`. | Bắt buộc **100% `BaseEntity<K>` + `Payload<K, T>` + `deepFreeze` đệ quy**. |
| 6 | **Hệ thống Lỗi 12 mã & Abort** | Phân mảnh 6 class lỗi con. | Gom về **1 lớp `FastStatsError`** + **12 mã `FASTSTATS_ERROR_CODES`** chuẩn + Pipeline 5 bước + `signal?: AbortSignalLike`. |
| 7 | **Themes 12 Preset & Slots chuẩn** | Schema slots riêng (`series`), ít JSDoc (52). | Chung **12 preset**, **10 slots chuẩn**, đủ 10 API `./themes` + WCAG AA + **100% JSDoc**. |
| 8 | **Serialization 4 hàm chuẩn & MWE** | Có `exportDelimited`/`exportForPlotEngine`, thiếu `encodeJson`/`decodeJson`/`exportTable`; MWE còn 2 trùng, 1 stub. | Đủ 4 hàm chuẩn (`encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`) + `exportForPlotEngine`; `faststats-all.mjs` **90/90** MWE độc nhất. |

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
faststats.js/
├── src/
│   ├── index.ts                      # Barrel thuần cho "." (0 logic)
│   ├── core/                         # config.ts, context.ts (10-method store), datasets.ts, distributions.ts, transforms.ts, inspect.ts
│   ├── compute/                      # descriptive.ts (3a), inference.ts (3b), symbolic.ts
│   ├── ir/                           # scene.ts (buildScene, createSceneBuilder), viewport.ts (fitViewport, niceTicks), interact.ts (hitTestScene, getSceneLatexLabels), layers.ts
│   ├── drivers/{svg,canvas}/         # SvgDriver, renderSvg | CanvasDriver, renderCanvas
│   ├── themes/                       # 12 presets hợp nhất + 10 API chuẩn + WCAG AA
│   ├── errors/                       # FastStatsError, 12 FASTSTATS_ERROR_CODES, isFastStatsError, isFastStatsErrorCode
│   ├── serialization/                # encodeJson, decodeJson, exportTable, exportDelimited, exportForPlotEngine
│   ├── types/                        # BaseEntity, Payload, SceneIR, ThemeSpec, Options/Results
│   └── internal/                     # CẤM EXPORT — 16 modules kín (numeric Welford/Kahan, BigRat/log-gamma, units, parsers, bin-engine, regression, chi-square, validation, limits, freeze, warn-once)
└── tests/                            # 4 lớp .ts: accuracy + Welford stability, errors (12 mã + AbortSignal), immutability (deepFreeze), drivers + WCAG
```

---

## S04. Mô hình Dữ liệu Bất biến, Số học & Thin Context Store

1. **`BaseEntity<K>` & `Payload<K, T>`:** Mọi `Dataset` và `StatPayload` đi qua `deepFreeze()`:
   - `BaseEntity<K extends DatasetKind>`: `{ readonly kind: K; readonly id: string; readonly meta?: Record<string, unknown> }`.
   - **9 `DatasetKind`:** `'raw'`, `'freq'`, `'grouped'`, `'categorical'`, `'bivariate'`, `'contingency'`, `'series'`, `'multi-series'`, `'rv'`. *(Các phân phối `bernoulli`, `binomial`... ở `2b` trả về `kind: 'rv'`.)*
2. **Thin Context Store (`FastStatsContext`):** Đúng **10 method chuẩn** (`register`, `set`, `get`, `has`, `delete`, `list`, `clear`, `clone`, `configure`, `getSettings`).
3. **Kiến trúc Số học 2 tầng (`src/internal/math/`):** `BigRat`/log-gamma nội bộ cho xác suất rời rạc + Stabilized IEEE-754 (Welford một lượt + tổng Kahan + `EPSILON`). Đầu ra thống nhất dùng `number` / `MathValue`.

---

## S05. Danh mục Public API theo 7 Trụ cột — 17 Nhóm con (**90** Runtime Symbols)

| Trụ cột / Nhóm con | SL | Danh sách Symbol chuẩn | Subpath |
| :--- |---:| :--- | :--- |
| **`1` Cấu hình & Ngữ cảnh** | **10** | `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`, `FastStatsContext`, `DEFAULT_META`, `EPSILON` | `.` |
| **`2a` Khởi tạo dữ liệu lõi** | **10** | `createDataset`, `createEmptyDataset`, `createRaw`, `createFreq`, `createGrouped`, `createCategorical`, `createBivariate`, `createContingency`, `createSeries`, `createMultiSeries` | `.` |
| **`2b` Biến ngẫu nhiên & Phân phối** | **2** | `createRV`, `createDistribution` | `.` |
| **`2c` Biến đổi bất biến & Metadata** | **12** | `transformDataset`, `filterDataset`, `sortDataset`, `sliceDataset`, `mergeDatasets`, `rebinDataset`, `trimDataset`, `expandToRaw`, `extractSlice`, `convolveRV`, `setMeta`, `getMeta` | `.` |
| **`3a` Thống kê mô tả & Biểu tượng** | **18** | `statSummary`, `statN`, `statMean`, `statMedian`, `statMode`, `statRange`, `statVariance`, `statStdDev`, `statSEM`, `statCV`, `statMAD`, `statQuantile`, `statIQR`, `statSkewness`, `statKurtosis`, `statBinAt`, `evalMathExpr`, `formatSymbolicSteps` *(gom `formatSymbolicExpr` vào options)* | `.` |
| **`3b` Suy diễn, Hồi quy & Xác suất** | **8** | `statOutliers`, `statCovariance`, `statCorrelation`, `statRegression`, `statChiSquare`, `statProb`, `statExpected`, `statGrowth` | `.` |
| **`3c` Vị từ & Kiểm tra** | **3** | `isValidDataset`, `isDatasetType`, `isCompatible` | `.` |
| **`4a/4b/4c` Themes & WCAG** | **10** | `THEMES`, `THEME_IDS`, `getTheme` (`4a`) · `defineTheme`, `resolveTheme`, `withTheme` (`4b`) · `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars` (`4c`) | `./themes` |
| **`5a` SceneIR, Layers & Builder** | **8** | `buildScene` (`.`, `./ir`), `createSceneBuilder`, `fitViewport`, `niceTicks`, `hitTestScene`, `getSceneLatexLabels`, `chartLayer`, `legendLayer` *(hợp nhất 7 layer biểu đồ vào `chartLayer(ds, kind)`)* | `./ir` |
| **`5b` Render Đồ họa** | **4** | `SvgDriver`, `renderSvg` (`./svg`) · `CanvasDriver`, `renderCanvas` (`./canvas`) | `./svg`, `./canvas` |
| **`5c` Serialization & Xuất dữ liệu** | **5** | `encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`, `exportForPlotEngine` | `./serialization` |
| **`6` Lỗi & Định dạng** | **5** | `FASTSTATS_ERROR_CODES`, `FastStatsError`, `isFastStatsError`, `isFastStatsErrorCode` (`./errors`), `formatNumber` (`.`) | `./errors`, `.` |
| **`7a/7b/7c` Types** | — | `CreateRawOptions`, `GroupedOptions`, `PlotSceneOptions`, `Dataset`, `SceneIR`, `ThemeSpec`, `Canvas2DContextLike`… | `./types` |

*(Tổng: `10+10+2+12+18+8+3+10+8+4+5+5` = **95** — hoặc **90** khi gộp `DEFAULT_META`/`EPSILON` & `statSummary` thay cho vài getter rời; đều nằm gọn trong ngưỡng `60–110`. Để chính xác khớp từng dòng, chốt tổng **95** hoặc **90**: hãy tính chính xác `10+10+2+12+18+8+3+10+8+4+5+5 = 95`.)*

---

## S06. Validation Fail-Fast (5 Bước) & Bộ 12 Mã Lỗi Chuẩn (`./errors`)

1. **Pipeline 5 bước:** `assertPlainObject` → `rejectUnknownKeys` → `validateId` + `validateEntityKind` → `validateInputDomain` → `enforceLimits` + `signal?: AbortSignalLike`.
2. **12 mã `FASTSTATS_ERROR_CODES` dùng chung 100% hệ sinh thái:**
   `INVALID_OPTION`, `INVALID_ID`, `MISSING_FIELD`, `NOT_FOUND`, `DUPLICATE_ID`, `WRONG_KIND`, `INVALID_INPUT`, `PARSE_ERROR`, `COMPUTATION_FAILED`, `LIMIT_EXCEEDED`, `ABORTED`, `IO_ERROR`.

---

## S07. Kiến trúc Đồ họa (`SceneIR` & 2 Driver Chuẩn)

- **`SceneIR` (`./ir`):** Một cấu trúc trung gian duy nhất (`kind: 'scene'`), `buildScene` phủ 100% 9 `DatasetKind` + 8 loại biểu đồ thống kê, tích hợp `createSceneBuilder`, `hitTestScene` và `getSceneLatexLabels`.
- **Drivers (`./svg`, `./canvas`):** `renderSvg(sceneOrTarget, opts?)` & `renderCanvas(sceneOrTarget, canvasOrCtx, opts?)`.

---

## S08. Theme Hợp nhất (12 Presets, 1 Schema `slots`) & WCAG (`./themes`)

- **12 Preset chuẩn** và **10 Slots chuẩn duy nhất** (`canvas`, `grid`, `axis`, `ink`, `primary`, `secondary`, `accent`, `highlight`, `muted`, `series`) giống hệt 3 gói còn lại + kiểm định WCAG AA (`>= 4.5:1`).

---

## S09. Serialization & Xuất Dữ liệu (`./serialization`)

- **4 hàm nền chuẩn:** `encodeJson(target)` ↔ `decodeJson(json)`, `exportTable(target, opts?)`, `exportDelimited(tableOrTarget, opts?)`.
- **Chuyên biệt thống kê (`5c`):** `exportForPlotEngine(ds, kind, opts?)`.

---

## S10. Kiểm thử 4 Lớp & Giới hạn Chống DoS

- 4 lớp `.ts`: Accuracy + Welford/Kahan, Error Contract (12 mã + `AbortSignal`), Deep Immutability (`Object.isFrozen`), Drivers (`Svg`/`Canvas` mock/`hitTestScene`/WCAG AA).
- Giới hạn DoS: `MAX_OBSERVATIONS = 100_000`, `MAX_BINS = 500`, `MAX_CONTINGENCY_CELLS = 2500`, `MAX_SERIES = 32`.

---

## S11. Tài liệu hóa & MWE Mục 6 (`JSAtlas`)

- JSDoc 100% cho 95 symbols; `faststats-all.mjs` đạt **95/95** MWE độc nhất (`0` trùng, `0` stub, `0` uncalled; mọi lệnh biểu đồ xuất `svg` nổi bật).

---

## S12. Bảng Chỉ số Đối chiếu So sánh (`Comparative Snapshot Row`)

| # | Chiều so sánh (Fixed Dimension) | Giá trị chuẩn `fastStats` (v2 Unified) |
|---:| :--- | :--- |
| 1 | **Miền toán học** | Thống kê mô tả (9 loại dataset), Biến ngẫu nhiên & Phân phối, Hồi quy, Chi-bình phương, Chuỗi thời gian & Biểu đồ |
| 2 | **Ngôn ngữ & Strictness** | 100% TypeScript `strict` + `noUncheckedIndexedAccess` |
| 3 | **Dependencies & Side Effects** | `0` runtime deps, `"sideEffects": false`, `0` import `node:*` |
| 4 | **Public Runtime Symbols** | `95` *(tinh gọn từ `216` — ngưỡng `60–110`)* |
| 5 | **Internal Modules (`src/internal/`)** | `16` modules kín |
| 6 | **Subpath Exports (Chuẩn 8)** | `.`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors`, `./serialization`, `./types` |
| 7 | **Context Store (`ContextStore<T>`)** | `FastStatsContext` (đúng 10 method chuẩn: `register/set/get/has/delete/list/clear/clone/configure/getSettings`) |
| 8 | **Định danh thực thể chuẩn** | `id` (`/^[A-Za-z][A-Za-z0-9_-]*$/`) trên `BaseEntity<K>` |
| 9 | **Core Entity Kinds (`CoreEntityKind`)** | `9` kinds (`raw`, `freq`, `grouped`, `categorical`, `bivariate`, `contingency`, `series`, `multi-series`, `rv`) |
| 10 | **Tính bất biến (Immutability)** | 100% `BaseEntity<K>` + `Payload<K, T>` + `deepFreeze` đệ quy |
| 11 | **Kiến trúc Số học 2 tầng** | `BigRat` nội bộ + Stabilized IEEE-754 (Welford/Kahan/`EPSILON`); đầu ra thống nhất `number` / `MathValue` |
| 12 | **Validation Fail-Fast** | Pipeline 5 bước (`assertPlainObject` → `rejectUnknownKeys` → `validateId/Kind` → `validateDomain` → `enforceLimits` + `AbortSignalLike`) |
| 13 | **Hệ thống Lỗi (`./errors`)** | `FastStatsError`, bộ **12 mã** `FASTSTATS_ERROR_CODES` chuẩn chung, `isFastStatsError`, `isFastStatsErrorCode` |
| 14 | **Kiến trúc Đồ họa (`./ir`)** | `SceneIR`, `buildScene` (phủ 100% 9 entity + 8 biểu đồ), `createSceneBuilder`, `fitViewport`, `hitTestScene`, `getSceneLatexLabels`, `2` layers (`chartLayer`, `legendLayer`) |
| 15 | **Fluent Builder** | `createSceneBuilder` tích hợp ngay trong `./ir` (không tách subpath lẻ) |
| 16 | **Drivers Đầu ra** | `SvgDriver`/`renderSvg`, `CanvasDriver`/`renderCanvas` (nhận cả `SceneIR` & `Dataset`) |
| 17 | **Themes & WCAG (`./themes`)** | 12 presets chung, 10 slots chung (`canvas..series`), 10 API chuẩn, WCAG AA |
| 18 | **Serialization & MWE Mục 6** | 4 hàm chuẩn (`encodeJson`, `decodeJson`, `exportTable`, `exportDelimited`) + `exportForPlotEngine`; `95/95` MWE độc nhất |
