# Rà soát Chuyên sâu Mục 5: Đồ họa, Bảng biểu & Tuần tự hóa (`5a`, `5b`, `5c`) trên 4 Thư viện

- **Mã báo cáo:** `rev-023`
- **Ngày:** 2026-12-05
- **Phạm vi:** `fastgeo.js` (`v3.0.0`), `fastcalc.js` (`v2.0.0`), `fastgraph.js` (`v2.1.0`), `faststat.js` (`v1.0.0`), và bộ phân loại `JSAtlas/scripts/sync-js-libraries.mjs`
- **Tham chiếu:** `AGENTS.md` (Mục 3 — Render Pipeline 2 bước), `rev-021`, `rev-022`

---

## 1. Tóm tắt Kết luận (Executive Summary)

Rà soát **Trụ cột 5 (`5a. graphics-scene`, `5b. graphics-render`, `5c. graphics-tables-exports`)** cho thấy chuỗi Render 2 bước (`buildScene` → `renderSvg` / `renderCanvas`) đã được thiết lập ở `fastgeo.js`, `fastcalc.js`, `faststat.js`, nhưng vẫn còn **5 bất cập rõ rệt** về sự khớp giữa **cú pháp thực tế** và **phân loại**:

1. **`fastgraph.js` — Nhóm `5a (graphics-scene)` trống hoàn toàn (`0` mục) và thiếu tên chuẩn `buildScene`:**
   - Rule `sub.endsWith('/svg') || sub.endsWith('/canvas')` trong `sync-js-libraries.mjs` (dòng 329) chạy **trước** rule `graphics-scene` (dòng 342), hút nhầm `buildGraphScene`, `hitTestScene`, `extractSceneLatexLabels` sang **`5b` (`graphics-render`)**.
   - Ngoài ra, `fastgraph.js` đang dùng `buildGraphScene` (chỉ ở `./svg` & `./canvas`) mà **chưa có alias chuẩn `buildScene`** cũng như chưa có `SvgDriver` / `CanvasDriver` theo chuẩn `AGENTS.md` Mục 3.
2. **`fastcalc.js` — `assertPayload` / `isPayload` / `getNumber` bị hút sang `5c`; thiếu `SvgDriver` / `CanvasDriver`:**
   - Do rule `if (sub.endsWith('/serialization')) return 'graphics-tables-exports'` chạy **trước** rule Nhóm `6`, ba hàm kiểm định payload (`assertPayload`, `isPayload`, `getNumber`) bị kéo vào **`5c` (`graphics-tables-exports`)** thay vì **`6` (`errors-serialization`)**.
   - `fastcalc.js` đã có `buildScene`, `renderSvg`, `renderCanvas`, nhưng driver vẫn dùng `createCanvasRenderer` / `renderSvgString` thay vì class/driver chuẩn `SvgDriver` / `CanvasDriver`.
3. **`fastgeo.js` — `fig.renderToString` bị tách khỏi `fig.render`, đặt nhầm ở `5a`:**
   - `fig.renderToString` là lệnh xuất SVG string cuối cùng (cùng vai trò với `fig.render` ở `5b`), nhưng đang bị đặt ở `5a` (`graphics-scene`).
4. **`faststat.js` — Hằng số đơn vị in ấn lọt vào `5a` (`graphics-scene`):**
   - `BP_PER_INCH`, `PT_PER_INCH`, `PGF_DEFAULT_LINE_WIDTH_PT` là hằng số đơn vị (`1` hoặc `internal`), đang nằm lẫn với `buildPlotScene`, `buildScene`, `hitTest` ở `5a`.
5. **Comment đánh số nhóm trong `sync-js-libraries.mjs` bị lệch với `MAJOR_PILLARS`:**
   - `sync-js-libraries.mjs` dòng 314, 328, 342 vẫn ghi comment `4c / 4b / 4a` cho `graphics-*` (thứ tự cũ) trong khi `MAJOR_PILLARS` đã đổi Đồ họa sang Trụ cột `5` (`5a`, `5b`, `5c`).

---

## 2. Đánh giá Chi tiết từng Thư viện

### 2.1. `fastgeo.js` (`v3.0.0`) — `5a`: 16, `5b`: 31, `5c`: 2

| Nhóm | Số lượng | Danh sách hiện tại | Đánh giá Cú pháp & Phân loại |
|---|---:|---|---|
| **`5a. graphics-scene`** | 16 | `buildScene`, `createFigure`, `createProjector3D`, `fig.bounds`, `fig.build`, `fig.clipActive`, `fig.clipVal`, `fig.createTransform`, `fig.dispose`, `fig.grid`, `fig.isClipActive`, `fig.renderToString`, `fig.transform`, `fig.viewport`, `GeoFigure`, `project3D` | **Chuẩn 93%, 1 điểm lệch:** Đã có đủ `buildScene`, `createFigure`, `GeoFigure`, `fig.viewport`, `fig.grid`. Tuy nhiên **`fig.renderToString`** là lệnh render chuỗi đầu ra, cần nằm ở **`5b` (`graphics-render`)** cùng `fig.render`. |
| **`5b. graphics-render`** | 31 | `CanvasDriver`, `SvgDriver`, `renderSvg`, `renderCanvas`, `fig.render`, cùng 26 lệnh vẽ `fig.draw*`, `fig.mark*`, `fig.emit*` | **Rất chuẩn:** Đủ bộ `SvgDriver`, `CanvasDriver`, `renderSvg`, `renderCanvas` và các primitive vẽ của `GeoFigure`. |
| **`5c. graphics-tables-exports`** | 2 | `buildLegend`, `renderLegend` | **Chuẩn:** Sinh bảng chú giải hình học (`markdown` / `svg`). |

---

### 2.2. `fastcalc.js` (`v2.0.0`) — `5a`: 22, `5b`: 7, `5c`: 10

| Nhóm | Số lượng | Danh sách hiện tại | Đánh giá Cú pháp & Phân loại |
|---|---:|---|---|
| **`5a. graphics-scene`** | 22 | `buildScene`, `plotSubplots`, `fitViewport`, `niceTicks`, `normalizePoints`, `projectSolid`, `toCssPixels`, `toViewportPoint`, và 14 `*Layer` (`axesLayer`, `curveLayer`, `asymptoteLayer`, `endpointLayer`, `legendLayer`, `odeLayer`, `pointLabelsLayer`, `projectionGuidesLayer`, `regionLayer`, `riemannLayer`, `solidLayer`, `specialPointsLayer`, `surfaceLayer`, `tangentLayer`) | **Rất sạch & chuẩn:** 100% là hàm dựng Scene, Viewport, Projection và Layer thuần túy. |
| **`5b. graphics-render`** | 7 | `createCanvasRenderer`, `mountSvg`, `paintLayer`, `renderCanvas`, `renderSvg`, `renderSvgElement`, `renderSvgString` | **Tốt, thiếu `SvgDriver`/`CanvasDriver`:** Đã có `renderSvg`, `renderCanvas` (alias của `renderSvgString` và `paintLayer`/`renderCanvas`), nhưng chưa có cặp `SvgDriver`/`CanvasDriver` đồng nhất với `fastgeo.js` & `faststat.js`. |
| **`5c. graphics-tables-exports`** | 10 | `assertPayload`, `buildPiecewiseTable`, `buildVariationModel`, `encodeAll`, `encodeJson`, `exportTable`, `getNumber`, `isPayload`, `signTable`, `writeJson` | **Lẫn 3 hàm kiểm định payload:** `buildPiecewiseTable`, `buildVariationModel`, `signTable`, `encodeAll`, `encodeJson`, `writeJson`, `exportTable` thuộc `5c` rất chuẩn; nhưng **`assertPayload`**, **`isPayload`**, **`getNumber`** là kiểm định dữ liệu / truy xuất an toàn, thuộc **`6` (`errors-serialization`)**. |

---

### 2.3. `fastgraph.js` (`v2.1.0`) — `5a`: 0, `5b`: 20, `5c`: 8

| Nhóm | Số lượng | Danh sách hiện tại | Đánh giá Cú pháp & Phân loại |
|---|---:|---|---|
| **`5a. graphics-scene`** | 0 | *(trống hoàn toàn)* | **Sai phân loại & thiếu `buildScene`:** `buildGraphScene`, `hitTestScene`, `extractSceneLatexLabels` bị hút sang `5b` vì xuất từ `./svg` & `./canvas`. Ngoài ra `fastgraph.js` chưa export `buildScene` ở `./svg`, `./canvas` hay `.`. |
| **`5b. graphics-render`** | 20 | `buildGraphScene`, `drawGraphCanvas`, `drawGraphStepCanvas`, `drawGridCanvas`, `drawHullCanvas`, `drawSceneToCanvas`, `drawTreeCanvas`, `escapeXml`, `extractSceneLatexLabels`, `hitTestScene`, `renderCanvas`, `renderGraphStepSvg`, `renderGraphSvg`, `renderGridSvg`, `renderHullSvg`, `renderLatexOverlayHtml`, `renderSceneToSvg`, `renderSvg`, `renderTreeSvg`, `svgToDataUri` | **Quá tải:** Chứa lẫn hàm dựng Scene (`buildGraphScene`, `hitTestScene`, `extractSceneLatexLabels`), các hàm tiện ích chuyên biệt (`drawGraphStepCanvas`, `renderGraphStepSvg`, `escapeXml`, `svgToDataUri`), và thiếu `SvgDriver`/`CanvasDriver` chuẩn. |
| **`5c. graphics-tables-exports`** | 8 | `buildTrueFalseItems`, `explainEuler`, `renderDegreeTable`, `renderMatrix`, `renderProofBox`, `renderTraceTable`, `renderTrueFalseItems`, `toTexMath` | **Rất chuẩn:** Bảng biểu đồ thị, chứng minh LaTeX, và sinh câu hỏi trắc nghiệm Đúng/Sai THPT 2025+. |

---

### 2.4. `faststat.js` (`v1.0.0`) — `5a`: 9, `5b`: 6, `5c`: 16

| Nhóm | Số lượng | Danh sách hiện tại | Đánh giá Cú pháp & Phân loại |
|---|---:|---|---|
| **`5a. graphics-scene`** | 9 | `BP_PER_INCH`, `buildPlotScene`, `buildScene`, `createHeuristicTextMeasurer`, `hitTest`, `PGF_DEFAULT_LINE_WIDTH_PT`, `PT_PER_INCH`, `resolveGlue`, `toPt` | **Lọt 3 hằng số đơn vị:** `buildScene` (`buildPlotScene`), `hitTest`, `createHeuristicTextMeasurer`, `toPt`, `resolveGlue` hợp lệ ở `5a`, nhưng `BP_PER_INCH`, `PT_PER_INCH`, `PGF_DEFAULT_LINE_WIDTH_PT` là hằng số vật lý/cấu hình (thuộc `1` giống `EPSILON`). |
| **`5b. graphics-render`** | 6 | `CanvasDriver`, `renderCanvas`, `renderScene`, `renderSceneAsync`, `renderSvg`, `SvgDriver` | **Chuẩn mẫu mực 100%:** Đủ `SvgDriver`, `CanvasDriver`, `renderSvg`, `renderCanvas`. |
| **`5c. graphics-tables-exports`** | 16 | `deserializeDataset`, `exportBoxSummary`, `exportContingencyMatrix`, `exportCoords`, `exportDelimited`, `exportForPlotEngine`, `exportFreqPolygon`, `exportHistRects`, `exportOgiveCoords`, `exportPieAngles`, `exportRegressionSegment`, `exportScatterCoords`, `exportStepCDF`, `exportSymbolicSteps`, `exportTickSpecs`, `serializeDataset` | **Chuẩn 100%:** Toàn bộ `export*` tọa độ/CSV/TikZ-PGF và `serializeDataset`/`deserializeDataset` rất đồng nhất. |

---

## 3. Đề xuất Phương án Xử lý

### Lớp A — Sửa Bộ Phân loại `JSAtlas/scripts/sync-js-libraries.mjs` (Không phá vỡ API)
1. **Đưa các hàm kiểm định/truy xuất payload & hằng số đơn vị về đúng nhóm:**
   - `assertPayload`, `isPayload`, `getNumber` → **`6` (`errors-serialization`)** (kiểm tra trước rule `sub.endsWith('/serialization')`).
   - `BP_PER_INCH`, `PT_PER_INCH`, `PGF_DEFAULT_LINE_WIDTH_PT` → **`1` (`config-context`)**.
2. **Tách đúng `5a` (`graphics-scene`) khỏi `5b` (`graphics-render`) trước khi kiểm tra subpath `/svg` & `/canvas`:**
   - Kiểm tra các tên scene/viewport (`buildScene`, `buildPlotScene`, `buildGraphScene`, `hitTest`, `hitTestScene`, `extractSceneLatexLabels`, `fitViewport`, `niceTicks`, `normalizePoints`, `projectSolid`, `toCssPixels`, `toViewportPoint`, `toPt`, `resolveGlue`, `createHeuristicTextMeasurer`, `*Layer`) **trước** nhánh `sub.endsWith('/svg') || sub.endsWith('/canvas')`, để `fastgraph.js` có `buildGraphScene`, `hitTestScene`, `extractSceneLatexLabels` nằm đúng ở **`5a`**.
   - Đưa `fig.renderToString` từ `5a` sang **`5b` (`graphics-render`)** (cùng `fig.render`).
3. **Sửa comment đánh số Trụ cột trong `sync-js-libraries.mjs`** (`5a`/`5b`/`5c` cho Graphics thay vì `4a`/`4b`/`4c`).

### Lớp B — Chuẩn hóa `buildScene` & `SvgDriver` / `CanvasDriver` trên `fastgraph.js` và `fastcalc.js` (Giữ tương thích ngược)
1. **`fastgraph.js`:**
   - Export `buildGraphScene as buildScene` ở `./svg`, `./canvas`, và root `src/index.ts` (giống `faststat.js` export `buildPlotScene as buildScene`) để cả 4 gói đều có `buildScene` thống nhất.
   - Bổ sung wrapper class `SvgDriver` (có `.render(scene, opts)` / `.renderToString(scene, opts)`) trên `./svg` và `CanvasDriver` (có `.render(scene, opts)`) trên `./canvas`.
2. **`fastcalc.js`:**
   - Bổ sung wrapper class `SvgDriver` trên `./svg` (gọi `renderSvgString` / `renderSvgElement`) và `CanvasDriver` trên `./canvas` (gọi `renderCanvas` / `createCanvasRenderer`) để cả 4 gói đều có đủ cặp `SvgDriver` + `CanvasDriver` theo đúng `AGENTS.md` Mục 3.
