# rev-027: Rà soát toàn bộ gói `faststat.js` (`v2.0.0`) theo Mục 3 & Mục 4 trong `AGENTS.md`

- **Ngày:** `2026-12-05`
- **Phạm vi:** Toàn bộ public API, kiến trúc Context, các subpath exports (`.`, `./core`, `./ir`, `./svg`, `./canvas`, `./errors`, `./themes`) của `faststat.js` (`v2.0.0`).
- **Căn cứ đối chiếu:** [AGENTS.md](../../AGENTS.md) — **Mục 3** (*Pure Functional + Thin Context Store & 6 tầng API*) và **Mục 4** (*Quy tắc Bắt buộc về Tiền tố Lệnh*).

---

## 1. Đánh giá theo Mục 3 — Kiến trúc & 6 tầng API

### 1.1. Các điểm đã đạt chuẩn
- Subpath `./svg` (2 exports: `SvgDriver`, `renderSvg`), `./canvas` (2 exports: `CanvasDriver`, `renderCanvas`), `./themes` (10 exports chuẩn) và `./ir` (`exportForPlotEngine`, `exportDelimited`, `exportContingencyMatrix`, `buildPlotScene`, `hitTest`) đã tinh gọn và đồng nhất.
- Toàn bộ hàm thống kê `stat*` và hàm tạo `create*` đều là pure top-level functions, bất biến.

### 1.2. Các điểm chưa tuân thủ Mục 3
1. **`FastStatContext` thiếu `register` và còn giữ `initEmpty`:**
   - Mục 3 quy định bộ phương thức chuẩn `set` / `register`; hiện `FastStatContext` (`src/core/registry.ts`) mới có `set`, chưa có `register`.
   - `FastStatContext.initEmpty(id, type)` là method dựng đối tượng trực tiếp trên Context (vi phạm nguyên tắc Thin Context Store).
2. **`./errors` rò rỉ bảng ánh xạ LaTeX/TeX và phình to (11 exports):**
   - Export `ERROR_CODE_TO_TEX` và `TEX_CODE_TO_ERROR` ra cả `./errors` lẫn `.` — trái với Mục 2 (*"không sinh mã TikZ/LaTeX codegen"*).
   - Ngoài `FastStatsError`, `FASTSTAT_ERROR_CODES`, `isFastStatError`, `isFastStatErrorCode`, còn export 5 subclass (`FastStatsComputationError`, `FastStatsRegistryError`, `FastStatsRenderError`, `FastStatsValidationError`, `UnsupportedDriverFeatureError`) không đồng nhất với các gói khác (`fastgeo`/`fastcalc`/`fastgraph` chỉ export 1 Error class + 4 symbols ở `./errors`).
3. **Export dư `renderScene` & `renderSceneAsync` ra `.` và `./ir`:**
   - Bộ đôi render chuẩn ở `5b` là `renderSvg` và `renderCanvas` (`SvgDriver` / `CanvasDriver`); `renderScene` và `renderSceneAsync` là giao thức nội bộ giữa IR và driver (`src/ir/driver-protocol.ts`).

---

## 2. Đánh giá theo Mục 4 — Quy tắc Bắt buộc về Tiền tố Lệnh

Rà soát **229 runtime exports trên `.`** ghi nhận các nhóm vi phạm sau:

| Symbol hiện tại | Vị trí / Subpath | Vi phạm quy tắc Mục 4 | Tiền tố chuẩn đề xuất |
| :--- | :--- | :--- | :--- |
| `initEmpty` | `.`, `./core` | Dùng `init*` ngoài danh mục chuẩn và **trùng lặp** với `createEmptyDataset`. | Gỡ `initEmpty` (chỉ giữ `createEmptyDataset`) |
| `validateDataset` | `.`, `./core` | Dùng `validate*` trùng lặp khi đã có `isValidDataset` (Mục 4 cấm dùng `validate*` lẫn lộn). | Gỡ `validateDataset` hoặc đổi thành `checkDataset` |
| `evaluateMathExpr` | `.`, `./core` | Viết đầy đủ `evaluate*` lệch với `evalExpr` (`fastgeo`) và quy chuẩn `eval*`. | `evalMathExpr` |
| `exprMean`, `exprVarPop`, `exprMedian`, `exprQuartile` | `.`, `./core` | Dùng tiền tố `expr*` ngoài danh mục chuẩn cho hàm xuất chuỗi LaTeX biểu thức. | Hợp nhất thành `formatSymbolicExpr(ds, key)` (hoặc `formatExpr*`) |
| `setMeta`, `removeMeta`, `copyMeta` | `.`, `./core` | Dùng `set*`/`remove*`/`copy*` cho hàm biến đổi bất biến (Mục 4 yêu cầu `transform*`/`derive*`). | `deriveMeta` (hoặc `transformMeta`) |
| `debugDump`, `rebuildCache` | `.`, `./core` | Helper nội bộ/debug dùng `debug*`/`rebuild*` ngoài danh mục chuẩn. | Đưa về internal (hoặc giữ trên diagnostic nội bộ) |
| `mixColor`, `resolveGlue` | `.`, `./core` | Helper đồ họa/màu sắc rò rỉ ra `./core` và `.`, dùng `mix*`/`resolve*`. | Đưa về internal (đã có `./themes`) |
| `renderScene`, `renderSceneAsync` | `.`, `./ir` | Trùng lặp vai trò với `renderSvg` / `renderCanvas`. | Đưa về internal của `./svg` & `./canvas` |
| `ERROR_CODE_TO_TEX`, `TEX_CODE_TO_ERROR` | `.`, `./errors` | Hằng ánh xạ TeX/LaTeX trái quy chuẩn bỏ TeX codegen. | Gỡ khỏi public API |

*(Ghi chú: Nhóm biến đổi thống kê `2c` gồm `center`, `standardize`, `scaleMinMax`, `rebin`, `discretize`, `marginalize`, `convolveRV`, `concatSeries`, `appendItems`, `conditionalSlice`, `zipBivariate`, `topK`, `trimOutliers`, `trimPercent`, `extractAxis`, `extractSeries`, `cloneDataset` dùng tên chuyên ngành thống kê; có thể giữ tên chuyên ngành hoặc từng bước thêm prefix `transform*`/`derive*`/`filter*`/`slice*` ở lộ trình tiếp theo.)*

---

## 3. Đề xuất giải quyết triệt để (2 lớp)

### Lớp A — Chuẩn hóa `faststat.js` (nâng lên `v3.0.0` đồng bậc với `fastgeo`, `fastcalc`, `fastgraph`)
1. **Context & Core:**
   - Thêm `register(id, dataset)` vào `FastStatContext`; bỏ `FastStatContext.initEmpty` (hoặc giữ tương thích tối thiểu nhưng ưu tiên `createEmptyDataset` + `ctx.register`).
   - Gỡ `initEmpty` và `validateDataset` (giữ `createEmptyDataset` và `isValidDataset`).
   - Đổi `evaluateMathExpr` → `evalMathExpr`.
   - Hợp nhất `exprMean`, `exprVarPop`, `exprMedian`, `exprQuartile` thành `formatSymbolicExpr(ds, key)` (đồng bộ với `formatSymbolicSteps`).
   - Đưa `debugDump`, `rebuildCache`, `mixColor`, `resolveGlue` về internal.
2. **IR & Errors:**
   - Gỡ `ERROR_CODE_TO_TEX`, `TEX_CODE_TO_ERROR` khỏi `./errors` và `.`.
   - Đưa `renderScene`, `renderSceneAsync` về internal của driver (giữ `buildPlotScene`, `hitTest`, `createHeuristicTextMeasurer`, `exportForPlotEngine`, `exportDelimited`, `exportContingencyMatrix` ở `./ir`).
3. **Kiểm chứng:** Cập nhật `tests/`, `docs/reference/api-surface.json` và chạy `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run verify:pkg`.

### Lớp B — Đồng bộ `JSAtlas`
1. Cập nhật `JSAtlas/scripts/sync-js-libraries.mjs`, `JSAtlas/scripts/mwe-generator.mjs` và `JSAtlas/scripts/mwe-registry/faststat.mjs`.
2. Chạy `npm run verify:all`, `npm run verify:pkg:all`, `npm run atlas:verify`, `npm run atlas:build`.
