# Kế hoạch `plan-033`: Chuẩn hóa Triệt để `js-compute-packages` theo `guide-003` & `rev-019`

- **Mã tài liệu:** `plan-033`
- **Ngày lập:** 2026-12-16
- **Trạng thái:** ✅ Hoàn thành (4/4 giai đoạn hoàn thành)
- **Tiền nhiệm (Trước đó):** [rev-019](../reviews/rev-019_2026-12-16_danh-gia-tuan-thu-js-compute-theo-guide-003.md) · [guide-003](../guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [rev-020](../reviews/rev-020_2026-12-16_tai-danh-gia-tuan-thu-js-compute-theo-guide-003-sau-plan-033.md)
- **Phạm vi:** `js-compute-packages/` (12 gói `fast*`, `verify-structure.mjs`, `docs/reviews/ver2/`), `js-compute-packages/JSAtlas/`, `docs/guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md`

---

## 1. Mục tiêu & Phạm vi Xử lý từ `rev-019`

Giải quyết triệt để **toàn bộ 5 điểm lệch pha** được chỉ ra trong [rev-019](../reviews/rev-019_2026-12-16_danh-gia-tuan-thu-js-compute-theo-guide-003.md) để `js-compute-packages` đạt **100% tuân thủ `guide-003`** cả về mã nguồn, kiểm định tự động (`verify:structure`, `verify:all`), bộ test và tài liệu:

1. Sửa lỗi trailing comma trong `fastappliedchemistry/tsconfig.json`.
2. Chuẩn hóa tệp `src/core/factories.ts` ở 3 gói Toán đầu (`fastgeo`, `fastgraph`, `faststats`) đang đặt tên `entities.ts`, `graph.ts`, `datasets.ts`.
3. Tái thiết `js-compute-packages/verify-structure.mjs` từ danh sách 4 gói `.js` cũ sang **12 gói `fast*` hiện tại** theo đúng chuẩn `guide-003`, đồng thời xử lý 3 tệp đặt tên cũ trong `js-compute-packages/docs/reviews/ver2/`.
4. Tách & làm giàu bộ unit test cho 5 gói Vật lý/Hóa học hiện chỉ có 1 tệp test gộp (`fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`, `fastgeneralchemistry`, `fastappliedchemistry`).
5. Cập nhật Mục 6 của `guide-003` khớp với cổng `JSAtlas` mới (`3000`) và độ phủ `12/12` gói (`581/581` MWE).

---

## 2. Lộ trình 4 Giai đoạn

### Giai đoạn 1: Sửa lỗi JSON `tsconfig.json` & Chuẩn hóa `src/core/factories.ts` (3 gói Toán) ✅
- [x] **Bước 1.1:** Xóa dấu phẩy thừa ở dòng 16 trong `js-compute-packages/fastappliedchemistry/tsconfig.json` (`"include": ["src/**/*.ts"]`) để hợp lệ cả JSON thuần lẫn `tsc`.
- [x] **Bước 1.2:** Chuẩn hóa tên tệp `src/core/factories.ts` cho 3 gói:
  - `fastgeo/src/core/entities.ts` → `fastgeo/src/core/factories.ts`
  - `fastgraph/src/core/graph.ts` → `fastgraph/src/core/factories.ts`
  - `faststats/src/core/datasets.ts` → `faststats/src/core/factories.ts`
  - Cập nhật toàn bộ import nội bộ tương ứng (giữ nguyên 100% public API export tại `src/index.ts`).
- [x] **Kiểm chứng GĐ 1:** Chạy `npm.cmd run lint:all` và `npm.cmd run test:all` tại `js-compute-packages/` (`12/12 PASS`), xác nhận `ConvertFrom-Json` đọc sạch 12/12 `tsconfig.json`.

### Giai đoạn 2: Tái thiết `verify-structure.mjs` cho 12 gói & Xử lý 3 tệp `docs/reviews/ver2/` ✅
- [x] **Bước 2.1:** Đổi tên chuẩn hóa 3 tệp lưu trữ trong `js-compute-packages/docs/reviews/ver2/` theo quy tắc `<tiền-tố>-<stt>_<YYYY-MM-DD>_<kebab-case>.md` của `js-compute-packages/AGENTS.md`:
  - `giai-tich-coverage-review.md` → `rev-007_2026-12-06_giai-tich-coverage-review.md`
  - `graph-theory-objects.md` → `rev-008_2026-12-06_graph-theory-objects.md`
  - `xac-suat-thong-ke-objects.md` → `rev-009_2026-12-06_xac-suat-thong-ke-objects.md`
- [x] **Bước 2.2:** Viết lại `js-compute-packages/verify-structure.mjs` bám sát chuẩn `guide-003` cho đủ **12 gói** (và bổ sung các hàm `./themes` còn thiếu ở 4 gói Vật lý: `defineTheme`, `withTheme`, `toThemeCssVars`, `resolveContrastSafeColor`, cùng `relativeLuminance` ở `fastelectromagnetics`).
- [x] **Kiểm chứng GĐ 2:** Chạy `npm.cmd run lint:all`, `npm.cmd run build:all` và `npm.cmd run verify:structure` tại `js-compute-packages/` → đạt **12/12 PASS (exit 0)**.

### Giai đoạn 3: Mở rộng & Chuẩn hóa Cấu trúc Unit Test cho 5 gói Vật lý / Hóa học ✅
- [x] **Bước 3.1:** Đối với 5 gói trước đó chỉ có 1 tệp test gộp (`fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`, `fastgeneralchemistry`, `fastappliedchemistry`):
  - Giữ nguyên toàn bộ assertion trong `tests/fast<pkg>.test.ts` (tầng domain) và bổ sung 2 tệp test chuyên biệt cho mỗi gói (`tests/core-themes-errors.test.ts` và `tests/ir-drivers.test.ts`), nâng tổng số tệp test lên **3 tệp/gói** (tổng **59** tệp test trên 12 gói).
- [x] **Kiểm chứng GĐ 3:** Chạy `npm.cmd run test:all` tại `js-compute-packages/` → **12/12 gói PASS (exit 0)**, `0 failed`, `0 skipped`.

### Giai đoạn 4: Cập nhật `guide-003`, `JSAtlas` & Kiểm chứng Toàn hệ thống ✅
- [x] **Bước 4.1:** Cập nhật [guide-003](../guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md):
  - Đổi cổng `JSAtlas` trong Mục 6 từ `3001` sang **`3000`** (đồng bộ với `JSAtlas/package.json` và `guide-001`).
  - Cập nhật danh sách và số liệu kiểm chứng cuối Mục 6.5 từ 4 gói (`196/196`) lên đủ **12 gói (`581/581` Registry MWEs, `539/539` non-stub MWEs)**.
- [x] **Bước 4.2:** Chạy chuỗi kiểm chứng toàn hệ thống:
  - `node scripts/verify-interface-symmetry.mjs` → **13/13 PASS**
  - `npm.cmd run verify:structure` (`js-compute-packages/`) → **12/12 PASS**
  - `npm.cmd run atlas:verify` & `npm.cmd run atlas:build` (`js-compute-packages/`) → **PASS** (`built in 26.77s`)
- [x] **Bước 4.3:** Đánh dấu hoàn thành các bước trong `plan-033` và cập nhật [docs/plans/README.md](README.md).
