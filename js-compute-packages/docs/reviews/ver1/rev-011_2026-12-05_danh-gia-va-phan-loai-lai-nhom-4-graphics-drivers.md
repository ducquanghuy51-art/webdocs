# Đánh giá Thực tế Nhóm `4. Đồ họa, SceneIR & Driver` & Đề xuất Phân loại Lại (`4a / 4b / 4c`)

**Mã tài liệu:** `rev-011`  
**Ngày lập:** 2026-12-05  
**Phạm vi:** `fastgeo`, `fastcalc`, `fastgraph`, `faststat` trên `JSAtlas`

---

## 1. Đánh giá Thẳng thắn Hiện trạng Nhóm 4

Qua kiểm toán toàn bộ danh sách mục trong Nhóm 4 (`fastgeo: 9`, `fastcalc: 30`, `fastgraph: 38`, `faststat: 37`), có **3 bất cập rõ rệt**:

1. **`fastgeo` bị thiếu hơn 30 lệnh vẽ cốt lõi (`GeoFigure` methods & Drivers):**
   - `fastgeo` hiện chỉ hiện 9 mục vì `sync-js-libraries.mjs` chưa trích xuất các method vẽ của `GeoFigure` (`fig.drawPoint`, `fig.drawSegment`, `fig.drawCircle`, `fig.drawTriangle`, `fig.drawPolygon`, `fig.markRightAngle`, `fig.render`...) và `src/types/index.d.ts` chưa khai báo `SvgDriver`, `CanvasDriver`, `TikzDriver`, `exportTikZ`.
2. **Trộn lẫn 3 tầng hoàn toàn khác nhau trong cùng 1 danh sách (30–38 mục):**
   - **Tầng SceneIR / Layer / Viewport** (`buildPlotScene`, `buildGraphScene`, `axesLayer`, `curveLayer`, `fitViewport`) nằm lẫn với
   - **Tầng Render SVG / HTML5 Canvas** (`renderSvgString`, `renderCanvas`, `SvgDriver`, `CanvasDriver`, `drawGraphCanvas`) và
   - **Tầng Codegen TikZ / LaTeX / Bảng biểu / Xuất tọa độ** (`toTikZ`, `toLatex`, `renderGraphTikz`, `renderDegreeTable`, `exportHistRects`, `exportBoxSummary`).
3. **Còn sót vài mục phụ không phải đồ họa:**
   - `getGlobalTheme`, `setGlobalTheme`, `getThemeStyle` (`fastgeo`), `THEME_COUNT` (`faststat`).

---

## 2. Đề xuất Phân loại Lại Nhóm 4 Thành `4a`, `4b`, `4c`

| Nhóm mới | Tên hiển thị đề xuất | Nội dung & Mục đích |
| :--- | :--- | :--- |
| **`4a`** | `4a. SceneIR, Layer & Khung nhìn (Viewport)` | **Dựng cấu trúc đồ họa trung gian, layer, hệ trục & tọa độ:**<br>• `fastgeo`: `createFigure`, `GeoFigure`, `createProjector3D`, `ctx.project3D`, `buildLegend`, `renderLegend`, `fig.viewport`, `fig.grid`, `fig.bounds`, `fig.build`<br>• `fastcalc`: `ctx.plot`, `plotSubplots`, `fitViewport`, `niceTicks`, `normalizePoints`, `projectSolid`, `toCssPixels`, `toViewportPoint`, toàn bộ `*Layer` (`axesLayer`, `curveLayer`, `tangentLayer`, `riemannLayer`, `solidLayer`, `surfaceLayer`, `odeLayer`, `regionLayer`, `asymptoteLayer`, `endpointLayer`, `legendLayer`, `pointLabelsLayer`, `projectionGuidesLayer`, `specialPointsLayer`)<br>• `fastgraph`: `buildGraphScene`, `hitTestScene`, `extractSceneLatexLabels`<br>• `faststat`: `buildPlotScene`, `hitTest`, `createHeuristicTextMeasurer`, `toPt`, `resolveGlue`, `BP_PER_INCH`, `PT_PER_INCH`, `PGF_DEFAULT_LINE_WIDTH_PT`, `mixColor`, `parseCssColor` |
| **`4b`** | `4b. Render Đồ họa SVG & Canvas` | **Kết xuất trực tiếp ra DOM SVG hoặc HTML5 Canvas:**<br>• `fastgeo`: `SvgDriver`, `CanvasDriver`, và các lệnh vẽ `fig.draw*` (`fig.drawPoint`, `fig.drawSegment`, `fig.drawCircle`, `fig.drawTriangle`, `fig.drawPolygon`, `fig.drawArc`, `fig.drawVector`, `fig.drawLabel`, `fig.markRightAngle`, `fig.markAngle`, `fig.render`, ...)<br>• `fastcalc`: `renderSvgString`, `renderSvgElement`, `mountSvg`, `createCanvasRenderer`, `renderCanvas`, `paintLayer`, `CanvasRenderer`<br>• `fastgraph`: `renderGraphSvg`, `renderGraphStepSvg`, `renderGridSvg`, `renderHullSvg`, `renderTreeSvg`, `renderSceneToSvg`, `escapeXml`, `svgToDataUri`, `drawGraphCanvas`, `drawGraphStepCanvas`, `drawGridCanvas`, `drawHullCanvas`, `drawTreeCanvas`, `drawSceneToCanvas`, `renderLatexOverlayHtml`<br>• `faststat`: `SvgDriver`, `CanvasDriver`, `renderScene`, `renderSceneAsync`, `MountedSvgHandle`, `sketchCircle`, `sketchLine`, `sketchRect`, `generateHandHachure`, `generateWatercolorWash` |
| **`4c`** | `4c. Codegen (TikZ / LaTeX), Bảng biểu & Xuất Tọa độ` | **Sinh mã LaTeX/TikZ, bảng biến thiên/đề thi, và xuất mảng tọa độ:**<br>• `fastgeo`: `TikzDriver`, `exportTikZ`<br>• `fastcalc`: `signTable`<br>• `fastgraph`: `renderGraphTikz`, `renderGraphStepTikz`, `renderGridTikz`, `renderHullTikz`, `renderTreeTikz`, `renderGraphEdgesTikz`, `renderGraphVerticesTikz`, `renderGraphHighlightTikz`, `exportTikzCoords`, `toTexMath`, `ThemeRegistry`, `TIKZ_COLORS`, `TIKZ_THEMES`, `renderDegreeTable`, `renderMatrix`, `renderProofBox`, `renderTraceTable`, `explainEuler`, `buildTrueFalseItems`, `renderTrueFalseItems`<br>• `faststat`: `toLatex`, `toTikZ`, `exportBoxSummary`, `exportContingencyMatrix`, `exportCoords`, `exportDelimited`, `exportForPlotEngine`, `exportFreqPolygon`, `exportHistRects`, `exportOgiveCoords`, `exportPieAngles`, `exportRegressionSegment`, `exportScatterCoords`, `exportStepCDF`, `exportSymbolicSteps`, `exportTickSpecs` |

### Bổ sung cho `fastgeo`
- Trích xuất public methods của `GeoFigure` (`fig.<method>`) và các driver (`SvgDriver`, `CanvasDriver`, `TikzDriver`, `exportTikZ`) trong `sync-js-libraries.mjs` để `fastgeo` đầy đủ tương xứng với 3 gói còn lại.
