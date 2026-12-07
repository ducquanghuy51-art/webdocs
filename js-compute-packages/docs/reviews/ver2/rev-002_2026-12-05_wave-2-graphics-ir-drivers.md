# Báo cáo Triển khai Thực tế Wave 2 — Tầng Đồ họa `SceneIR` & Đa Driver (`./ir`, `./svg`, `./canvas`)

> **Mã tài liệu:** `rev-002` · **Ngày tạo:** `2026-12-05` · **Thư mục:** `docs/reviews/ver2/`  
> **Phạm vi:** Triển khai song song **Wave 2 (Mục 14, 15, 16 trong `design-000`)** cho cả 4 thư viện `fastcalc-ver-2`, `fastgeo-ver-2`, `fastgraph-ver-2`, `faststats-ver-2`.

---

## 1. Kết quả Tổng quan & Kiểm định Thực thi

| Thư viện | File `.ts` (`src/`) | File `.js` (`src/`) | Import `node:*` (`src/`) | Subpaths `dist/` | `npm run build` (`tsc`) | `npm test` (Wave 1 + Wave 2) |
|---|---|---:|---:|---:|---|---|
| **`fastcalc-ver-2`** | 13 | 0 | 0 | 8 / 8 | Exit `0` (0 lỗi) | **10 / 10 passed** (6 W1 + 4 W2) |
| **`fastgeo-ver-2`** | 13 | 0 | 0 | 8 / 8 | Exit `0` (0 lỗi) | **10 / 10 passed** (6 W1 + 4 W2) |
| **`fastgraph-ver-2`** | 13 | 0 | 0 | 8 / 8 | Exit `0` (0 lỗi) | **10 / 10 passed** (6 W1 + 4 W2) |
| **`faststats-ver-2`** | 13 | 0 | 0 | 8 / 8 | Exit `0` (0 lỗi) | **10 / 10 passed** (6 W1 + 4 W2) |

---

## 2. Thành phần Đã Triển khai Đồng nhất 100%

1. **Mở rộng Hợp đồng Kiểu Đồ họa (`src/types/index.ts`):**
   - `Point2D`, `Bounds`, `TickSet`, `Viewport`, `ViewportOptions`.
   - `ScenePrimitive` (5 loại nguyên thủy thuần: `line`, `polyline`, `circle`, `rect`, `text`), `Layer`, `LegendItem`.
   - `SceneIR` (`kind: 'scene'`), `SceneOptions`, `HitTestResult`, `LatexLabel`.
   - `SvgRenderOptions`, `Canvas2DContextLike`, `CanvasLike`, `CanvasRenderOptions`, `CanvasRenderSummary`.
2. **Subpath `./ir` (`src/ir/index.ts`):**
   - `niceTicks(span, count)` & `fitViewport(boundsOrPoints, opts)` & `toViewportPoint(viewport, pt)`: tính toán lề, bước chia đẹp và ánh xạ tọa độ toán học → pixel.
   - `axesLayer(viewport, theme)` & `legendLayer(items, viewport, theme)`: dựng lưới, trục tọa độ, nhãn chia và hộp chú giải tự động.
   - `buildScene(input, options)`: chấp nhận `SceneIR`, `Layer`, `Layer[]`, `BaseEntity`, hoặc `BaseEntity[]`, kiểm tra options bằng `assertPlainObject` + `rejectUnknownKeys` và đóng băng sâu (`deepFreeze`).
   - `createSceneBuilder(options)`: fluent builder thống nhất bọc trên `SceneIR` (`setViewport`, `addLayer`, `addLine`, `addPolyline`, `addCircle`, `addRect`, `addText`, `addLegend`, `build()`). Riêng `fastgeo-ver-2` export thêm alias `createFigure = createSceneBuilder` ngay trong `./ir` (không tách subpath `./draw`).
   - `hitTestScene(scene, pixelPoint, tolerance)` & `getSceneLatexLabels(scene)`: hỗ trợ tương tác chọn đối tượng và trích xuất tọa độ LaTeX overlay.
3. **Subpath `./svg` (`src/drivers/svg/index.ts`):**
   - `SvgDriver` & `renderSvg(sceneOrTarget, options?)`: sinh chuỗi XML `<svg ...>` thuần SSR-safe, tự escape `& < > " '`, hỗ trợ nhận trực tiếp cả `SceneIR` lẫn `BaseEntity`, và kiểm tra options fail-fast.
4. **Subpath `./canvas` (`src/drivers/canvas/index.ts`):**
   - `CanvasDriver` & `renderCanvas(sceneOrTarget, target, options?)`: nhận cả `CanvasLike` (`getContext('2d')`) lẫn `Canvas2DContextLike` thuần, bọc `save()` / `restore()` an toàn, áp `setTransform(dpr, ...)`, `clearRect`, `clip()`, và ném `Fast<Pkg>Error(INVALID_OPTION)` khi truyền target không hợp lệ.

---

## 3. Checklist Nghiệm thu Wave 2 (`AGENTS.md` Mục 7.5 & 7.8) & Sẵn sàng Wave 3

- [x] Toàn bộ 4 gói dùng chung **1 kiểu `SceneIR`**, **1 bộ hàm `./ir`**, **1 bộ chữ ký `renderSvg`/`renderCanvas`**.
- [x] `wave1-foundation.test.ts` (6 tests/gói) và `wave2-graphics.test.ts` (4 tests/gói) pass **40 / 40**.
- [x] `0` file `.js` trong `src/`, `0` import `node:*` trong `src/`, `8/8` subpaths `dist/` build sạch.
- [x] **Sẵn sàng chuyển sang Wave 3:** Triển khai song song lõi nghiệp vụ đặc thù của từng thư viện (`2a/2b/2c` & `3a/3b/3c` + bảng biểu chuyên biệt ở `./serialization`) theo đúng danh mục API trong `design-001` → `design-004`.
