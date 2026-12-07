# rev-024: Rà soát toàn bộ gói `fastcalc.js` (`v2.0.0`) theo Mục 3 & Mục 4 trong `AGENTS.md`

- **Ngày:** `2026-12-05`
- **Phạm vi:** Toàn bộ public API, kiến trúc Context, các subpath exports (`.`, `./errors`, `./graphics`, `./serialization`, `./svg`, `./canvas`, `./themes`, `./types`) của `fastcalc.js` (`v2.0.0`).
- **Căn cứ đối chiếu:** [AGENTS.md](../../AGENTS.md) — **Mục 3** (*Pure Functional + Thin Context Store & 6 tầng API*) và **Mục 4** (*Quy tắc Bắt buộc về Tiền tố Lệnh*).

---

## 1. Đánh giá theo Mục 3 — Kiến trúc & 6 tầng API

### 1.1. Các điểm đã đạt chuẩn
- **`FastCalcContext`** (`src/core/fastcalc.ts`) đã tuân thủ mô hình *Thin Context Store* (`configure`, `getSettings`, `derive`, `clone`, `set`, `setMany`, `get`, `has`, `delete`, `list`, `clear`, `snapshot`, `analysisContext`), không còn chứa logic dựng đối tượng hay giải thuật tính toán trên method của Context.
- Toàn bộ hàm dựng (`create*`), tính toán (`compute*`, `solve*`) và render đều là pure top-level functions, tree-shakable, zero-dependency.
- Subpath `./errors` (`FastCalcError`, `FASTCALC_ERROR_CODES`, `isFastCalcError`, `isFastCalcErrorCode`) và `./themes` (đủ 10 symbol chuẩn) đã tuân thủ đúng Mục 3.

### 1.2. Các điểm chưa tuân thủ Mục 3
1. **Thiếu phương thức chuẩn `register` trên `FastCalcContext`**: Mục 3 quy định `set` / `register`; hiện `FastCalcContext` mới có `set` và `setMany`, chưa có alias `register`.
2. **Pipeline 2 bước ở `./svg` và `./canvas` chưa tinh gọn về bộ 4 chuẩn**:
   - `./svg` (`src/drivers/svg/index.ts`) export dư `renderSvgString` (trùng `renderSvg`), `renderSvgElement`, `mountSvg`.
   - `./canvas` (`src/drivers/canvas/index.ts`) export dư `createCanvasRenderer` và `paintLayer`.
3. **Lẫn ranh giới ở `./serialization` và root `.`**: `src/serialization/index.ts` và `src/index.ts` đang export `assertPayload`, `isPayload`, `getNumber` — đây là các helper kiểm định/truy xuất payload nội bộ, không thuộc nhóm tuần tự hóa dữ liệu đầu ra.

---

## 2. Đánh giá theo Mục 4 — Quy tắc Bắt buộc về Tiền tố Lệnh

Rà soát **89 runtime exports** trên `.` và các subpath phụ ghi nhận **12 nhóm vi phạm**:

| Symbol hiện tại | Vị trí | Vi phạm quy tắc Mục 4 | Tiền tố chuẩn đề xuất |
| :--- | :--- | :--- | :--- |
| `setParams` | `src/core/factories.ts` | Dùng `set*` cho hàm biến đổi bất biến (bị cấm ở public API). | `deriveParams` hoặc `transformParams` |
| `addBranch` | `src/core/factories.ts` | Dùng `add*` thay vì `derive*`/`transform*`. | `derivePiecewiseBranch` (hoặc `transformPiecewise`) |
| `integrate` | `src/core/compute.ts` | Thiếu tiền tố `compute*` (lệch với `computeArea`, `computeArcLength`, `computeSolid`). | `computeIntegral` |
| `querySolutionsAt` | `src/core/compute.ts` | Dùng tiền tố `query*` ngoài danh mục chuẩn. | `solveAt` hoặc `computeSolutionsAt` |
| `signTable` | `src/graphics/tables.ts` | Thiếu tiền tố `build*` (lệch với `buildVariationModel`, `buildPiecewiseTable`). | `buildSignTable` |
| `plotSubplots` | `src/graphics/index.ts` | Thiếu tiền tố `build*` cho hàm dựng SceneIR đa khung. | `buildSubplotsScene` (hoặc gộp vào `buildScene`) |
| `createCanvasRenderer` | `src/drivers/canvas/index.ts` | Dùng `create*` cho đối tượng renderer thay vì `CanvasDriver`. | Gộp vào `CanvasDriver` / `renderCanvas` |
| `paintLayer` | `src/drivers/canvas/index.ts` | Dùng `paint*` thay vì `render*` hoặc giữ internal. | Đưa về internal |
| `renderSvgString` / `renderSvgElement` / `mountSvg` | `src/drivers/svg/index.ts` | Phân mảnh quanh `renderSvg`; `mount*` ngoài danh mục chuẩn. | Giữ `renderSvg` + `SvgDriver` (DOM mount qua `SvgDriver.mount` hoặc option `target`) |
| `encodeAll` / `writeJson` | `src/core/compute.ts`, `src/serialization/index.ts` | `encodeAll` chồng chéo `encodeJson`; `writeJson` dùng `write*` cho tuần tự hóa JSON thuần. | Gộp thành `encodeJson(target, opts)` duy nhất |
| `getNumber` | `src/serialization/index.ts` | Dùng `get*` trong module tuần tự hóa cho helper ép kiểu nội bộ. | Đưa về internal |
| `isPayload` / `assertPayload` | `src/serialization/index.ts` | Nằm sai module (`./serialization`), tên chung chung dễ nhầm lẫn. | Đưa về internal hoặc chuyển sang `./errors` với tên `isCalcPayload` |

> **Ghi chú nội bộ:** Trong `src/analysis/measure.ts` (`getArea`, `getCentroid`, ...) và `src/analysis/parametric.ts` (`getParametricAnalysis`, `getParamCondition`), các hàm nội bộ vẫn dùng `get*` cho phép tính nặng; dù `src/core/compute.ts` đã bọc lại thành `compute*`, nên đổi tên nội bộ để đồng nhất codebase.

---

## 3. Đề xuất giải quyết triệt để (Lộ trình 2 lớp)

### Lớp A — Tái cấu trúc `fastcalc.js` (nâng lên `v3.0.0`)
1. **Core & Factories:**
   - Thêm `register(id, entry)` trên `FastCalcContext`.
   - Đổi `setParams` → `deriveParams`, `addBranch` → `derivePiecewiseBranch`, `integrate` → `computeIntegral`, `querySolutionsAt` → `computeSolutionsAt` (hoặc `solveAt`).
2. **Graphics & Renderers:**
   - Đổi `signTable` → `buildSignTable`, `plotSubplots` → `buildSubplotsScene` (hoặc gộp vào `buildScene`).
   - Thu gọn `./svg` về `renderSvg` + `SvgDriver` và `./canvas` về `renderCanvas` + `CanvasDriver` (đưa `paintLayer` về internal).
3. **Serialization:**
   - Hợp nhất `encodeAll` + `encodeJson` + `writeJson` thành `encodeJson(target, opts)`.
   - Thu hồi `getNumber`, `isPayload`, `assertPayload` khỏi public export của `.` và `./serialization`.
4. **Kiểm chứng:** Cập nhật `tests/`, `docs/reference/api-surface.json` và chạy `lint`, `typecheck`, `test`, `build`, `verify:pkg`.

### Lớp B — Đồng bộ `JSAtlas`
1. Cập nhật `JSAtlas/scripts/sync-js-libraries.mjs`, `JSAtlas/scripts/mwe-generator.mjs` và `JSAtlas/scripts/mwe-registry/fastcalc.mjs` theo các tên API chuẩn mới.
2. Chạy `npm run verify:all`, `npm run verify:pkg:all`, `npm run atlas:verify`, `npm run atlas:build`.
