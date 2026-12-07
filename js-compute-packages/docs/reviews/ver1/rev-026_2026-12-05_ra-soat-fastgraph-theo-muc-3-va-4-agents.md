# rev-026: Rà soát toàn bộ gói `fastgraph.js` (`v3.0.0`) theo Mục 3 & Mục 4 trong `AGENTS.md`

- **Ngày:** `2026-12-05`
- **Phạm vi:** Toàn bộ public API, kiến trúc Context, các subpath exports (`.`, `./errors`, `./table`, `./exam`, `./svg`, `./canvas`, `./themes`) của `fastgraph.js` (`v3.0.0`).
- **Căn cứ đối chiếu:** [AGENTS.md](../../AGENTS.md) — **Mục 3** (*Pure Functional + Thin Context Store & 6 tầng API*) và **Mục 4** (*Quy tắc Bắt buộc về Tiền tố Lệnh*).

---

## 1. Đánh giá theo Mục 3 — Kiến trúc & 6 tầng API

### 1.1. Các điểm đã đạt chuẩn
- **`FastGraphContext`** (`src/core/store.ts`) đạt chuẩn Thin Context Store (`register`, `set`, `has`, `get`, `delete`, `clear`, `list`, `clone`), tách biệt hoàn toàn với pure top-level functions.
- **Subpath `./errors`** (4 exports: `FASTGRAPH_ERROR_CODES`, `FastGraphError`, `isFastGraphError`, `isFastGraphErrorCode`) và **`./themes`** (10 exports chuẩn) đạt chuẩn 100%.
- **Pipeline 2 bước** đã hợp nhất về `buildScene` → `renderSvg` / `renderCanvas` + `SvgDriver` / `CanvasDriver`.

### 1.2. Các điểm chưa tuân thủ Mục 3
1. **Rò rỉ `./themes` và symbol nội bộ sang `./svg` và `./canvas`:**
   - `./svg` (22 exports) và `./canvas` (23 exports) vẫn tái export toàn bộ `./themes` (`THEMES`, `THEME_IDS`, `contrastRatio`, `getTheme`, `relativeLuminance`, `resolveContrastSafeColor`, `toThemeCssVars`, `withTheme`) cùng 3 symbol theme cũ/nội bộ (`BUILTIN_STYLE_THEMES`, `SEMANTIC_RGB_COLORS`, `ThemeRegistry`), dù `fastgraph` đã có subpath `./themes` riêng.
   - Điều này làm phình bundle & mặt API của `./svg` (22 thay vì 2–8) và `./canvas` (23 thay vì 2–9) so với `fastgeo` (`./svg`: 2, `./canvas`: 2), `fastcalc` (`./svg`: 2, `./canvas`: 2), `faststat` (`./svg`: 2, `./canvas`: 2).
2. **Dư thừa hàm trùng lặp `val` bên cạnh `getValue` trên `.`:**
   - `fastgraph` export đồng thời cả `val` lẫn `getValue` cho cùng một tác vụ đọc thuộc tính.

---

## 2. Đánh giá theo Mục 4 — Quy tắc Bắt buộc về Tiền tố Lệnh

Rà soát **48 runtime exports trên `.`** và các subpath `./table`, `./exam`, `./svg`, `./canvas` ghi nhận các điểm vi phạm tiền tố sau:

| Symbol hiện tại | Vị trí / Subpath | Vi phạm quy tắc Mục 4 | Tiền tố chuẩn đề xuất |
| :--- | :--- | :--- | :--- |
| `val` | `.` | Tên rút gọn, trùng lặp với `getValue`. | Gỡ `val`, chỉ giữ `getValue` |
| `fromPruferCode` | `.` | Khởi tạo đồ thị từ mã Prüfer nhưng thiếu tiền tố `create*`. | `createGraphFromPrufer` |
| `graphFromPoints` | `.` | Khởi tạo đồ thị từ tập điểm nhưng thiếu tiền tố `create*`. | `createGraphFromPoints` |
| `encodePruferCode` | `.` | Dùng tiền tố `encode*` (dành cho tuần tự hóa `5c`) cho phép chuyển đổi/tính mã Prüfer. | `toPruferCode` hoặc `computePruferCode` |
| `detRationalMatrix` | `.` | Thiếu tiền tố `compute*`. | `computeDeterminant` (hoặc `computeDetRationalMatrix`) |
| `reduceCyclotomic` | `.` | Dùng `reduce*` ngoài danh mục chuẩn. | `computeCyclotomic` |
| `findMST` | `.` | Dùng `find*` thay vì `solve*`/`compute*` (lệch với `solveEuler`, `solveHamilton`, `computeMaxFlow`). | `solveMST` |
| `findBipartiteMatching` | `.` | Dùng `find*` thay vì `solve*`/`compute*`. | `solveBipartiteMatching` |
| `traverseGraph` | `.` | Dùng `traverse*` ngoài danh mục chuẩn (`compute*`/`solve*`). | `computeTraversal` (hoặc giữ làm tên chuyên ngành nếu có ngoại lệ, nhưng chuẩn hóa sẽ đồng nhất hơn) |
| `extractSceneLatexLabels` | `./svg`, `./canvas` | Dùng `extract*` ngoài danh mục chuẩn (`get*` hoặc đưa về internal). | Đưa về internal hoặc `getSceneLatexLabels` |
| `BUILTIN_STYLE_THEMES`, `SEMANTIC_RGB_COLORS`, `ThemeRegistry` | `./svg`, `./canvas` | Rò rỉ hằng/lớp theme nội bộ sang driver SVG/Canvas. | Gỡ khỏi `./svg` & `./canvas` (đã có `./themes`) |

*(Lưu ý: Các tên giải thuật kinh điển mang tên riêng như `dijkstra`, `floydWarshall`, `colorGraph` có thể giữ hoặc xem là tên giải thuật chuẩn trong `3b` tương tự `JSAtlas`, không nhất thiết đổi.)*

---

## 3. Đề xuất giải quyết triệt để (2 lớp)

### Lớp A — Chuẩn hóa `fastgraph.js` (`v3.1.0` hoặc `v4.0.0`)
1. **Tinh gọn `./svg` và `./canvas`:**
   - Gỡ toàn bộ re-export `./themes` (`THEMES`, `THEME_IDS`, `contrastRatio`, `getTheme`, `relativeLuminance`, `resolveContrastSafeColor`, `toThemeCssVars`, `withTheme`, `BUILTIN_STYLE_THEMES`, `SEMANTIC_RGB_COLORS`, `ThemeRegistry`) khỏi `src/drivers/svg.ts` và `src/drivers/canvas.ts`.
   - `./svg` chỉ giữ: `SvgDriver`, `renderSvg`, `buildScene` (+ các `build*Scene` & `renderLatexOverlayHtml` / `toTexMath` nếu cần).
   - `./canvas` chỉ giữ: `CanvasDriver`, `renderCanvas`, `buildScene` (+ các `build*Scene` & `hitTestScene`, `renderLatexOverlayHtml`, `toTexMath` nếu cần).
   - Đưa `extractSceneLatexLabels` về internal (hoặc đổi thành `getSceneLatexLabels`).
2. **Chuẩn hóa tiền tố trên `.`:**
   - Gỡ `val` (chỉ giữ `getValue`).
   - Đổi `fromPruferCode` → `createGraphFromPrufer`, `graphFromPoints` → `createGraphFromPoints`, `encodePruferCode` → `toPruferCode`, `detRationalMatrix` → `computeDeterminant`, `reduceCyclotomic` → `computeCyclotomic`, `findMST` → `solveMST`, `findBipartiteMatching` → `solveBipartiteMatching`.
3. **Kiểm chứng:** Cập nhật `tests/`, `docs/reference/api-surface.json` và chạy `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run verify:pkg`.

### Lớp B — Đồng bộ `JSAtlas`
1. Cập nhật `JSAtlas/scripts/sync-js-libraries.mjs`, `JSAtlas/scripts/mwe-generator.mjs` và `JSAtlas/scripts/mwe-registry/fastgraph.mjs`.
2. Chạy `npm run verify:all`, `npm run verify:pkg:all`, `npm run atlas:verify`, `npm run atlas:build`.
