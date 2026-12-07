# Đánh giá & So sánh Cú pháp theo từng Nhóm lệnh trên 4 Thư viện (`fastgeo`, `fastcalc`, `fastgraph`, `faststat`)

- **Ngày:** 2026-12-05
- **Phạm vi:** Toàn bộ Public API của `fastgeo`, `fastcalc`, `fastgraph`, `faststat` (đối chiếu theo cấu trúc 7 Trụ cột / 17 Nhóm trong `JSAtlas`)
- **Mục tiêu:** Làm cơ sở so sánh trực tiếp sự khác biệt cú pháp giữa 4 gói và đề xuất bộ quy chuẩn đồng nhất hóa (P0 → P2).

---

## Tổng quan Mô hình Lệnh (Paradigm) hiện tại

| Khía cạnh | `fastgeo` | `fastcalc` | `fastgraph` | `faststat` |
|---|---|---|---|---|
| **Phong cách chủ đạo** | Context OOP (`ctx.method`) + `fig.method` | Context OOP (`new FastCalcContext()`) + Functional (`*Layer`) | Functional-first (`createGraph`, `dijkstra`) + Context phụ (`ctx.register`) | Functional-first (`createRaw`, `statMean`) + Context phụ (`ctx`) |
| **Cách truyền tham số** | Object literal (`{ id, pos }`) | Hỗn hợp (`{ name, expression }` + positional) | Positional + Options (`(g, opts)`) | Positional + Options (`(ds, opts)`) |
| **Subpath chính** | `.`, `./core`, `./draw`, `./drivers`, `./svg`, `./canvas`, `./themes`, `./errors` | `.`, `./graphics`, `./serialization`, `./svg`, `./canvas`, `./themes`, `./errors`, `./types` | `.`, `./table`, `./exam`, `./svg`, `./canvas`, `./themes`, `./errors` | `.`, `./core`, `./ir`, `./svg`, `./canvas`, `./themes`, `./errors` |

---

## 1. Trụ cột 1 — Cấu hình, Phiên bản & Ngữ cảnh (`1`)

| Lệnh | `fastgeo` | `fastcalc` | `fastgraph` | `faststat` | Mức độ đồng bộ |
|---|---|---|---|---|---|
| `VERSION`, `VERSION_DATE` | `.` | `.` | `.` | `.` | **100% Đồng bộ** |
| `requireVersion(min)` | `.` | `.` | `.` | `.` | **100% Đồng bộ** |
| `configureGlobal(opts)`, `getGlobalSetup()` | `.` | `.` | `.` | `.` | **100% Đồng bộ** |
| `createContext(opts?)`, `defaultContext` | `.` (`FastGeoContext`) | `.` (`FastCalcContext`) | `.` (`FastGraphContext`) | `.` (`FastStatContext`) | **100% Đồng bộ** |

> **Đánh giá:** Nhóm 1 là chuẩn mực đồng bộ cao nhất (8/8 symbol khớp hoàn toàn ở root `.`).
> **Điểm lưu ý nhỏ:** `fastcalc` thường dùng `new FastCalcContext()` trong ví dụ thay vì `createContext()`, nên thống nhất khuyến khích `createContext()` ở cả 4 gói.

---

## 2. Trụ cột 2 — Khởi tạo & Biến đổi Dữ liệu (`2a / 2b / 2c`)

### 2a. Khởi tạo Đối tượng & Dữ liệu lõi
- **`fastgeo` (14):** Method trên Context `ctx.point(...)`, `ctx.line(...)`, `ctx.circle(...)`, `ctx.triangle(...)`, `ctx.conic(...)`, `ctx.sphere(...)`...
- **`fastcalc` (12):** Method trên Context dùng tiền tố `new*`: `ctx.newFunction(...)`, `ctx.newParametric(...)`, `ctx.newPiecewise(...)`, `ctx.newConic(...)`, `ctx.newSpline(...)`...
- **`fastgraph` (3):** Hàm top-level dùng tiền tố `create*`: `createGraph(id, opts)` + `ctx.get`, `ctx.has`.
- **`faststat` (40):** Hàm top-level dùng tiền tố `create*`: `createRaw(...)`, `createGrouped(...)`, `createFreq(...)`, `createBivariate(...)`, `createContingency(...)`...

### 2b. Dựng Hình Đặc biệt & Phân phối
- **`fastgeo` (16):** `ctx.midpoint`, `ctx.circumcenterFromPoints`, `ctx.gergonnePoint`, `ctx.harmonicPoint`, `ctx.pointReflect`, `ctx.pointReflection` (trùng nghĩa `Reflect`/`Reflection`).
- **`faststat` (10):** `createBernoulli`, `createBinomial`, `createDiscreteUniform`, `createGeometricTruncated`, `createHypergeometric`, `createRV*`.
- **`fastcalc`, `fastgraph` (0):** Không có nhóm `2b`.

### 2c. Biến đổi, Lọc & Trạng thái
- **`fastgeo` (19):** Biến hình `ctx.translate`, `ctx.rotate`, `ctx.reflect`, `ctx.homothety`, `ctx.invert`, `ctx.glideReflect` + scope `ctx.setup`, `ctx.pushSetup`, `ctx.popSetup`, `ctx.withSetup`, `ctx.beginScope`, `ctx.endScope`, `ctx.clear`, `ctx.clone`.
- **`fastcalc` (5):** `ctx.clear`, `ctx.configure`, `ctx.deleteFunction`, `ctx.derive`, `ctx.setParams`.
- **`fastgraph` (6):** `ctx.register`, `ctx.delete`, `transformGraph`, `encodePruferCode`, `fromPruferCode`, `graphFromPoints`.
- **`faststat` (45):** Hàm thuần (pure functions) không gắn `ctx`: `filterDataset`, `sortDataset`, `sliceDataset`, `mergeDatasets`, `standardize`, `scaleMinMax`, `center`, `trimOutliers`, `trimPercent`, `map*`, `setMeta`, `getMeta` + quản lý store `ctx.clone`, `ctx.delete`, `ctx.deleteMany`, `ctx.purgePrefix`, `ctx.rename`.

> **Vấn đề lệch cú pháp ở Trụ cột 2:**
> 1. **Động từ khởi tạo không đồng nhất:** `fastgeo` dùng danh từ (`ctx.point`), `fastcalc` dùng `ctx.new*` (`ctx.newFunction`), `fastgraph`/`faststat` dùng `create*` top-level (`createGraph`, `createRaw`).
> 2. **Xóa đối tượng trên Context lệch nhau:** `fastcalc` dùng `ctx.deleteFunction`, `fastgraph` dùng `ctx.delete`, `faststat` có cả `ctx.delete` + `ctx.deleteMany`, `fastgeo` dùng `ctx.clear`.
> 3. **Trong nội bộ `fastgeo` có cặp trùng tên:** `ctx.pointReflect` vs `ctx.pointReflection`, `ctx.homothetyCenter` vs `ctx.homotheticCenter` (ở `3b`).

---

## 3. Trụ cột 3 — Tính toán, Giải thuật & Kiểm tra (`3a / 3b / 3c`)

### 3a. Chỉ số, Thuộc tính & Khảo sát Cơ bản
- **`fastgeo` (14):** `ctx.distance`, `ctx.angle`, `ctx.polygonArea`, `ctx.power`, `ctx.val`, `ctx.num`, `ctx.calc`, `ctx.typeOf`.
- **`fastcalc` (13):** Tất cả bắt đầu bằng `ctx.get*`: `ctx.getDomain`, `ctx.getLimit`, `ctx.getAsymptotes`, `ctx.getContinuity`, `ctx.getDifferentiability`, `ctx.getSummary`, `ctx.getVariationTable` (trừ `ctx.piecewiseTable`, `ctx.variationModel` không có `get`).
- **`fastgraph` (7):** Hàm top-level & helper: `BigRatMath`, `detRationalMatrix`, `readProp`, `val`, `reduceCyclotomic`, `ctx.getKind`.
- **`faststat` (44):** Hàm top-level bắt đầu bằng `stat*`: `statMean`, `statMedian`, `statMode`, `statVariance*`, `statSD*`, `statIQR`, `statQuartile`, `statQuantile`, `statSkewness`, `statKurtosis` + `ctx.count`, `ctx.getType`.

### 3b. Giải thuật, Giải tích & Suy diễn Nâng cao
- **`fastgeo` (32):** Hình học nâng cao trên Context (`ctx.orthocenter`, `ctx.simsonLine`, `ctx.radicalAxis`, `ctx.solve`, `ctx.optimize`, `ctx.sampleLocus`...).
- **`fastcalc` (21):** Toàn bộ dùng `ctx.get*` (`ctx.getArea`, `ctx.getArcLength`, `ctx.getCentroid`, `ctx.getOde`, `ctx.getOdeRungeKutta`, `ctx.getRiemann`, `ctx.getTaylor`, `ctx.getTangents`, `ctx.getNormal`, `ctx.getOptimum`) + `ctx.querySolutionsAt`.
- **`fastgraph` (20):** Động từ rõ ràng ở top-level (`dijkstra`, `floydWarshall`, `findMST`, `findBipartiteMatching`, `solveEuler`, `solveHamilton`, `solveGridTiling`, `colorGraph`, `computeMaxFlow`, `computeConvexHull`, `computeFarey`, `analyzeGraph`, `analyzeExtremal`, `analyzeLatticePolygon`, `analyzeTournament`, `traverseGraph`).
- **`faststat` (51):** Tiền tố `stat*` (`statChiSquare`, `statTTest*`, `statAnova*`, `statRegression*`, `statCorr*`...) + `expr*` (`exprMean`, `exprMedian`...) + `evaluateMathExpr`.

### 3c. Kiểm tra Điều kiện & Vị từ (`is*` / `check*`)
- **`fastgeo` (9):** `ctx.isCollinear`, `ctx.isConcurrent`, `ctx.isConcyclic`, `ctx.isInside`, `ctx.isParallel`, `ctx.isPerpendicular`, `ctx.isTangent`, `ctx.isDefined`, `ctx.isType`.
- **`fastgraph` (2):** `checkDegreeSequence`, `checkLandauSequence` (dùng `check*` thay vì `is*`).
- **`fastcalc`, `faststat` (0):** Chưa tách nhóm vị từ riêng.

> **Vấn đề lệch cú pháp ở Trụ cột 3:**
> 1. **Tiền tố truy vấn/tính toán lệch nhau giữa 4 gói:** `fastcalc` bọc mọi thứ dưới `ctx.get*` (kể cả giải ODE/tích phân như `ctx.getOde`, `ctx.getRiemann` thay vì `solveOde`/`integrate`), `faststat` dùng `stat*`, `fastgraph` dùng động từ tự nhiên (`solve*`, `find*`, `compute*`, `analyze*`), `fastgeo` không dùng `get*` (`ctx.distance`, `ctx.polygonArea`).
> 2. **Cùng một khái niệm `val` nhưng khác vai trò:** `fastgeo` có `ctx.val` / `ctx.valStrict`, `fastgraph` có `val(ctx, 'G.spanningTrees')` và `readProp`.
> 3. **Trong `fastcalc`, có cặp không nhất quán tiền tố:** `ctx.getVariationTable` (có `get`) vs `ctx.variationModel` / `ctx.piecewiseTable` (không có `get`).

---

## 4. Trụ cột 4 — Giao diện, Theme & Màu sắc (`4a / 4b / 4c`)

| Nhóm con | `fastgeo` | `fastcalc` | `fastgraph` | `faststat` | Tình trạng đồng bộ |
|---|---|---|---|---|---|
| **4a. Presets** | `THEMES`, `THEME_IDS`, `getTheme` (`./themes`) | `THEMES`, `THEME_IDS`, `getTheme` (`./themes`) | `THEMES`, `THEME_IDS`, `getTheme` (`./themes`) + **`ThemeRegistry`, `TIKZ_THEMES` (`./canvas`)** | `THEMES`, `THEME_IDS`, `getTheme` + **`THEME_COUNT`** (`./themes`) | **Gần đồng bộ** (dư `TIKZ_THEMES`, `ThemeRegistry`, `THEME_COUNT`) |
| **4b. Scope** | `defineTheme`, `resolveTheme`, `withTheme` (`./themes`) + **`getGlobalTheme`, `setGlobalTheme`, `getThemeStyle` (`.d.ts` only)** + `ctx.isThemesOn` | `defineTheme`, `resolveTheme`, `withTheme` (`./themes`) + `ctx.setTheme`, `ctx.setVariationTheme` | `defineTheme`, `resolveTheme`, `withTheme` (`./themes`) | `defineTheme`, `resolveTheme`, `withTheme` (`./themes`) | **100% Đồng bộ ở `./themes`**, lệch ở helper phụ |
| **4c. WCAG & CSS** | `relativeLuminance`, `contrastRatio`, `resolveContrastSafeColor`, `toThemeCssVars` (`./themes`) | 4 hàm chuẩn (`./themes`) | 4 hàm chuẩn (`./themes`) + **`TIKZ_COLORS` (`./canvas`)** | 4 hàm chuẩn (`./themes`) + `parseCssColor`, `mixColor` | **100% Đồng bộ ở `./themes`** |

> **Vấn đề lệch cú pháp ở Trụ cột 4:**
> 1. **`defineTheme` lệch chữ ký:** `fastgeo` bản cũ trong `src/types/index.d.ts` khai báo `defineTheme(name: string, def: ThemeDefinition)`, trong khi `./themes` chuẩn của cả 4 gói dùng `defineTheme(spec: ThemeSpec)`.
> 2. **Tàn dư đặt tên cũ ở `fastgraph`:** `TIKZ_THEMES`, `TIKZ_COLORS` vẫn còn re-export trong `svg.ts` và `canvas.ts` (đã có `BUILTIN_STYLE_THEMES` và `SEMANTIC_RGB_COLORS` trong `scope.ts`).
> 3. **Dư thừa khai báo `.d.ts` ở `fastgeo`:** `getGlobalTheme`, `setGlobalTheme`, `getThemeStyle` có trong `src/types/index.d.ts` nhưng không export thực tế ở `src/index.js`.

---

## 5. Trụ cột 5 — Đồ họa, Bảng biểu & Tuần tự hóa (`5a / 5b / 5c`)

### 5a. SceneIR, Layer & Khung nhìn (Viewport)
- **`fastgeo` (14):** `createFigure(ws, opts)` -> `fig.viewport`, `fig.bounds`, `fig.grid`, `fig.build`, `fig.createTransform`, `fig.dispose` + `createProjector3D`.
- **`fastcalc` (22):** Functional layer builders ở `./graphics`: `axesLayer`, `curveLayer`, `asymptoteLayer`, `endpointLayer`, `legendLayer`, `odeLayer`, `riemannLayer`, `tangentLayer`, `fitViewport`, `niceTicks` + `ctx.plot`, `plotSubplots`.
- **`fastgraph` (0 trong `5a`):** `buildGraphScene` hiện đang export chung ở `./canvas` & `./svg` nên bị xếp vào `5b`.
- **`faststat` (8):** `buildPlotScene(ds, opts)`, `hitTest`, `createHeuristicTextMeasurer`, `toPt`, `resolveGlue`, `BP_PER_INCH`, `PT_PER_INCH`.

### 5b. Render Đồ họa SVG & Canvas
- **`fastgeo` (29):** `SvgDriver`, `CanvasDriver` (`./draw`), `fig.drawPoint`, `fig.drawSegment`, `fig.drawCircle`, `fig.drawTriangle`, `fig.drawLabel`, `fig.markRightAngle`, `fig.render()`.
- **`fastcalc` (7):** Functional ở `./svg` & `./canvas`: `renderSvgString`, `renderSvgElement`, `mountSvg`, `createCanvasRenderer`, `renderCanvas`, `paintLayer`.
- **`fastgraph` (18):** Functional ở `./svg` & `./canvas`: `renderGraphSvg`, `renderGraphStepSvg`, `renderTreeSvg`, `renderHullSvg`, `renderGridSvg`, `svgToDataUri`, `drawGraphCanvas`, `drawGraphStepCanvas`, `drawSceneToCanvas`, `hitTestScene`.
- **`faststat` (10):** Class drivers + Functional: `SvgDriver` (`.renderToString(scene)`), `CanvasDriver`, `renderScene`, `renderSceneAsync`, `sketchCircle`, `sketchLine`, `sketchRect`, `generateHandHachure`, `generateWatercolorWash`.

### 5c. Bảng biểu, Đề thi, Tuần tự hóa & Xuất dữ liệu
- **`fastgeo` (4):** `buildLegend`, `renderLegend` (`.`).
- **`fastcalc` (8):** `signTable` (`./graphics`), `encodeJson`, `exportTable`, `writeJson`, `assertPayload`, `isPayload`, `getNumber` (`./serialization`), `ctx.encodeAll`.
- **`fastgraph` (8):** `renderDegreeTable`, `renderMatrix`, `renderTraceTable`, `explainEuler`, `renderProofBox` (`./table`), `buildTrueFalseItems`, `renderTrueFalseItems` (`./exam`), `toTexMath` (`./canvas`).
- **`faststat` (16):** `serializeDataset`, `deserializeDataset`, `exportDelimited`, `exportContingencyMatrix`, `exportCoords`, `exportFreqPolygon`, `exportHistRects`, `exportOgiveCoords`, `exportPieAngles`, `exportRegressionSegment`, `exportStepCDF`, `exportTickSpecs` (`.`).

> **Vấn đề lệch cú pháp ở Trụ cột 5 (Nghiêm trọng nhất):**
> 1. **Cách gọi Render SVG hoàn toàn khác nhau giữa 4 gói:**
>    - `fastgeo`: `fig.render()` (dùng `SvgDriver` mặc định)
>    - `fastcalc`: `renderSvgString(scene)` (hàm thuần)
>    - `fastgraph`: `renderGraphSvg(graph, opts)` (truyền thẳng `Graph`, không bắt buộc qua `buildGraphScene`)
>    - `faststat`: `new SvgDriver().renderToString(scene)` (khác cả tên method: `renderToString` vs `render` ở `fastgeo`!)
> 2. **Tên hàm dựng SceneIR không thống nhất:** `buildGraphScene` (`fastgraph`) vs `buildPlotScene` (`faststat`) vs `createFigure` (`fastgeo`) vs `{ viewport, layers }` (`fastcalc`).
> 3. **Subpath `SceneIR` khác nhau:** `faststat` dùng `./ir`, `fastcalc` dùng `./graphics`, `fastgeo` dùng `./draw` & `./drivers`, `fastgraph` nhét chung vào `./canvas` & `./svg`.

---

## 6. Trụ cột 6 — Lỗi, Kiểm định & Chẩn đoán (`6`)

| Thành phần | `fastgeo` | `fastcalc` | `fastgraph` | `faststat` |
|---|---|---|---|---|
| **Lớp lỗi chính** | `FastGeoError` (`.`) | `FastCalcError` (`./errors`) | `FastGraphError` (`./errors`) | `FastStatsError` + 4 lớp con (`./errors`) |
| **Type Guard** | *(thiếu `isFastGeoError`)* | `isFastCalcError` (`./errors`) | `isFastGraphError`, `isFastGraphErrorCode` (`./errors`) | `isFastStatsError`, `isFastStatsErrorCode` (`./errors`) |
| **Bảng mã lỗi** | *(DiagnosticCode union)* | *(ErrorCode union)* | `FASTGRAPH_ERROR_CODES` (`./errors`) | `ERROR_CODE_TO_TEX` (`./errors`) |
| **Assertion / Validation** | `ctx.assert*` (13 hàm), `ctx.valCheck` | `assertPayload`, `isPayload` (`./serialization`) | `ctx.verifyResultGraph` | `validateDataset`, `isValidDataset`, `isCompatible`, `debugDump`, `rebuildCache` |

> **Vấn đề lệch cú pháp ở Trụ cột 6:**
> 1. `fastgeo` thiếu `isFastGeoError` (trong khi 3 gói kia đều có `isFast*Error`) và không tách `FastGeoError` sang `./errors` đầy đủ như 3 gói kia.
> 2. Tên bảng mã lỗi không thống nhất (`FASTGRAPH_ERROR_CODES` vs `ERROR_CODE_TO_TEX`).
> 3. Tên lỗi của `faststat` là `FastStatsError` (có `s` ở `Stats`) trong khi tên gói là `faststat`.

---

## 7. Trụ cột 7 — Hợp đồng TypeScript (`7a / 7b / 7c`)

- **7a (`types-options`):** 4 gói đều tuân thủ tốt hậu tố `*Options`, `*Input`, `*Config`, `*Spec`, `*Rule` (tổng 117 types). Ngoại lệ nhỏ: `fastgeo` có `CompatVersion`, `fastcalc` có `FileSink`, `Locale`.
- **7b (`types-models-results`):** `fastgraph` cực kỳ nhất quán với `*Result` (`DijkstraResult`, `EulerResult`, `ColoringResult`...); `faststat` nhất quán với `*Dataset` (`RawDataset`, `GroupedDataset`...); `fastcalc` dùng danh từ trực tiếp (`Domain`, `Asymptotes`, `Limit`, `VariationTable`).
- **7c (`types-graphics-theme`):**
  - `Canvas2DContextLike` đã thống nhất giữa `fastcalc`, `fastgraph`, `faststat`.
  - `BuiltinThemeName` thống nhất ở `fastgeo`, `fastgraph`.
  - `fastgraph` vẫn còn `TikzStyleLayer` dù đã bỏ driver TikZ (nên đổi tên thành `GraphStyleLayer`).
  - `faststat` export chi tiết `GeoTheme*` (18 types) ở `./themes`, trong khi 3 gói kia chỉ export `ThemeId`, `ThemeSpec`, `ResolvedTheme`.

---

## Tổng kết Lộ trình Chuẩn hóa Cú pháp (Ưu tiên P0 → P2)

1. **P0 — Đồng nhất Render & SceneIR (Trụ cột 5) — ĐÃ THỰC HIỆN:**
   - Chuẩn hóa `GeoFigure.renderToString()` ở `fastgeo` đồng bộ với `SvgDriver.render()` / `renderToString()` ở `faststat`.
   - Đổi `TikzStyleLayer` → `GraphStyleLayer`, gỡ `TIKZ_THEMES` và `TIKZ_COLORS` khỏi `fastgraph` (`BUILTIN_STYLE_THEMES`, `SEMANTIC_RGB_COLORS`).
   - Dọn `toLatex`, `toTikZ`, `./codegen` khỏi `faststat.js/docs/reference/api-surface.json` và `TIKZ_*`/`./tikz` khỏi `fastgraph.js/docs/reference/api-surface.json`.
2. **P1 — Đồng nhất Error & Theme Contracts (Trụ cột 4 & 6) — ĐÃ THỰC HIỆN:**
   - Bổ sung `FASTGEO_ERROR_CODES`, `isFastGeoError` (ra cả root và `./errors` ở `fastgeo.js`), `FASTCALC_ERROR_CODES`, `isFastCalcErrorCode` (`fastcalc.js/errors`), `FASTSTAT_ERROR_CODES` (`faststat.js/errors`).
   - Xóa các khai báo ma trong `fastgeo.js/src/types/index.d.ts` (`getGlobalTheme`, `setGlobalTheme`, `getThemeStyle`, `defineTheme(name, def)` cũ, `'latex'` trong `LegendOptions`).
3. **P2 — Đồng nhất Quy ước Đặt tên Hàm/Method (Trụ cột 2 & 3) — ĐÃ THỰC HIỆN:**
   - Đánh dấu `@deprecated` cho các alias trùng nghĩa trong `fastgeo.js` (`pointReflection` → `reflect`, `homotheticCenter` → `homothetyCenter`) và lọc khỏi danh sách chính thức trên `JSAtlas`.
   - Xác nhận giữ `checkDegreeSequence` / `checkLandauSequence` (`fastgraph`) vì trả về object phân tích chi tiết, không phải boolean.
