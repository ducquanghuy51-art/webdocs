# rev-025: Rà soát toàn bộ gói `fastgeo.js` (`v3.0.0`) theo Mục 3 & Mục 4 trong `AGENTS.md`

- **Ngày:** `2026-12-05`
- **Phạm vi:** Toàn bộ public API, kiến trúc Context/Figure, các subpath exports (`.`, `./core`, `./drivers`, `./draw`, `./errors`, `./themes`, `./svg`, `./canvas`) của `fastgeo.js` (`v3.0.0`).
- **Căn cứ đối chiếu:** [AGENTS.md](../../AGENTS.md) — **Mục 3** (*Pure Functional + Thin Context Store & 6 tầng API*) và **Mục 4** (*Quy tắc Bắt buộc về Tiền tố Lệnh*).

---

## 1. Đánh giá theo Mục 3 — Kiến trúc & 6 tầng API

### 1.1. Các điểm đã đạt chuẩn
- Hệ thống thuần hàm hình học (`create*`, `compute*`, `assert*`, `is*`, `translate`/`rotate`/`reflect`...), hệ thống `*Layer` + `buildScene` + `renderSvg`/`renderCanvas`, và `./themes` (đủ 10 symbol chuẩn) đã hoàn thiện và nhất quán cao.
- `FastGeoContext` (`src/core/workspace.js`) quản lý registry theo `id`, tách biệt với pure functions.

### 1.2. Các điểm chưa tuân thủ Mục 3
1. **`./svg` và `./canvas` thiếu hàm render top-level (`renderSvg`, `renderCanvas`):**
   - Trong `package.json`, `./svg` trỏ thẳng vào `./src/drivers/targets/svg-driver.js` nên **chỉ export `SvgDriver`** (thiếu `renderSvg`).
   - Tương tự `./canvas` trỏ thẳng vào `./src/drivers/targets/canvas-driver.js` nên **chỉ export `CanvasDriver`** (thiếu `renderCanvas`).
   - Điều này trái trực tiếp với quy chuẩn *"Render Pipeline 2 bước (`./svg`, `./canvas`): `buildScene` → `renderSvg` / `renderCanvas` (kèm `SvgDriver` / `CanvasDriver`)"* ở Mục 3.
2. **Subpath `./errors` bị rò rỉ hàm ngoài phạm vi lỗi:**
   - `./errors` (`src/errors/index.js`) hiện export 6 symbols: `FASTGEO_ERROR_CODES`, `FastGeoError`, `compareSemver`, `emitDiagnostic`, `isFastGeoError`, `requireVersion`.
   - `requireVersion` thuộc tầng Cấu hình & Ngữ cảnh (`.`, `./core`), không thuộc `./errors`. `compareSemver` và `emitDiagnostic` là helper nội bộ; thiếu `isFastGeoErrorCode` nếu muốn đồng bộ với `fastcalc`/`fastgraph`.
3. **`FastGeoContext` thiếu phương thức `register`:**
   - Mục 3 quy định bộ phương thức chuẩn `set` / `register`; hiện `FastGeoContext` mới có `set`, chưa có alias `register`.
4. **Rò rỉ ranh giới ở `./core` và trùng lặp `./drivers` vs `./draw`:**
   - `./core` (`src/core/index.js`) đang export lẫn `buildLegend`, `renderLegend`, `project3D` (thuộc Trụ cột 5 — Đồ họa/Bảng biểu).
   - `./drivers` và `./draw` trỏ tới cùng một file `./src/drivers/index.js` (export trùng 26 symbols).

---

## 2. Đánh giá theo Mục 4 — Quy tắc Bắt buộc về Tiền tố Lệnh

Rà soát **162 runtime exports** trên `.` ghi nhận các điểm lệch chuẩn tiền tố sau:

| Symbol hiện tại | Vị trí / Subpath | Vi phạm quy tắc Mục 4 | Tiền tố chuẩn đề xuất |
| :--- | :--- | :--- | :--- |
| `realizeTriangle` | `.`, `./core` | Thiếu tiền tố `create*` (dù tạo thực thể tam giác từ điều kiện cạnh/góc). | `createTriangleFromMetrics` hoặc giữ alias `createRealizedTriangle` |
| `optimizeGeo` | `.`, `./core` | Dùng tiền tố `optimize*` ngoài danh mục chuẩn (`compute*`/`solve*`). | `solveOptimization` hoặc `computeOptimum` |
| `sampleLocus` | `.`, `./core` | Dùng tiền tố `sample*` ngoài danh mục chuẩn. | `computeLocusSamples` hoặc `createLocusSamples` |
| `sweepGeo` | `.`, `./core` | Dùng tiền tố `sweep*` ngoài danh mục chuẩn. | `computeSweep` hoặc `deriveSweep` |
| `spiral` | `.`, `./core` | Phép biến đổi hình học dùng danh từ trần (trong khi đã có `transformGeo` và các phép đẳng cự/vị tự chuẩn). | `transformSpiral` (hoặc gộp qua `transformGeo`) |
| `fitViewport` | `.`, `./drivers`, `./draw` | Tiền tố `fit*` ngoài danh mục chuẩn (tuy nhiên đang dùng chung giữa `fastgeo` & `fastcalc` ở `5a`). | Có thể giữ như helper viewport chuẩn hoặc chuẩn hóa `computeViewportFit` |
| `project3D` | `.`, `./core` | Thiếu tiền tố `compute*` hoặc `to*` nếu là hàm tính chiếu 3D. | `computeProjection3D` / `toProjected3D` (hoặc giữ ở `./drivers` thay vì `./core`) |

*(Ghi chú thêm: Lớp `GeoFigure` trong `src/drivers/figure.js` vẫn dùng các method kiểu builder như `drawPoint`, `markRightAngle`, `renderToString`; đây là API nội bộ của object `GeoFigure` phục vụ tương thích ngược, nhưng về lâu dài khuyến nghị người dùng ưu tiên pipeline pure `*Layer` + `buildScene` + `renderSvg`/`renderCanvas`.)*

---

## 3. Đề xuất giải quyết triệt để (2 lớp)

### Lớp A — Chuẩn hóa `fastgeo.js` (`v3.1.0` hoặc `v4.0.0` nếu cắt tên cũ)
1. **Chuẩn hóa subpath `./svg`, `./canvas`, `./errors`, `./core`:**
   - `./svg`: tạo barrel export gồm `{ SvgDriver, renderSvg }`.
   - `./canvas`: tạo barrel export gồm `{ CanvasDriver, renderCanvas }`.
   - `./errors`: chỉ export `{ FASTGEO_ERROR_CODES, FastGeoError, isFastGeoError, isFastGeoErrorCode }`; chuyển `requireVersion` về `.` / `./core`, giữ `compareSemver` và `emitDiagnostic` nội bộ.
   - `./core`: gỡ `buildLegend`, `renderLegend`, `project3D` khỏi `./core` (giữ ở `.` và `./drivers`).
2. **Chuẩn hóa Context & Tiền tố lệnh:**
   - Thêm `register(id, entry)` (alias của `set`) vào `FastGeoContext`.
   - Chuẩn hóa 5 hàm lệch tiền tố: `realizeTriangle` → `createRealizedTriangle` (hoặc `createTriangleFromMetrics`), `optimizeGeo` → `solveOptimization`, `sampleLocus` → `computeLocusSamples`, `sweepGeo` → `computeSweep`, `spiral` → `transformSpiral`.
3. **Kiểm chứng:** Cập nhật `tests/`, `examples/`, `docs/reference/api-surface.json` và chạy `npm run lint`, `npm test`, `npm run verify:pkg`.

### Lớp B — Đồng bộ `JSAtlas`
1. Cập nhật `JSAtlas/scripts/sync-js-libraries.mjs`, `JSAtlas/scripts/mwe-generator.mjs` và `JSAtlas/scripts/mwe-registry/fastgeo.mjs`.
2. Chạy `npm run verify:all`, `npm run verify:pkg:all`, `npm run atlas:verify`, `npm run atlas:build`.
