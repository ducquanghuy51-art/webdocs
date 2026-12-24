# Đánh giá Mức độ Tuân thủ `js-compute-packages` theo Chuẩn `guide-003` (`rev-019`)

- **Ngày:** 2026-12-16
- **Phạm vi:** 12 gói tính toán `js-compute-packages` (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`, `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`, `fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`), `JSAtlas` và công cụ kiểm định `js-compute-packages/verify-structure.mjs`
- **Tài liệu chuẩn đối chiếu:** [guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md](../guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md)
- **Tiền nhiệm (Trước đó):** [rev-018](rev-018_2026-12-16_tai-danh-gia-6-ngan-js-interface-packages-sau-plan-032.md)
- **Kế nhiệm (Tiếp theo):** [plan-033](../plans/plan-033_2026-12-16_chuan-hoa-triet-de-js-compute-theo-guide-003-va-rev-019.md)

---

## 1. Bảng Tổng hợp Tuân thủ 12 Gói `fast*`

| Gói `fast*` | Version / Deps | ESM & `sideEffects: false` | 8 Subpath Exports | `tsconfig` Strict (`NodeNext`) | Cấu trúc `src/` chuẩn `guide-003` | 12 Theme / 12 ErrorCode / 9 IR | Số tệp test (`tsx --test`) | `lint` & `test` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`fastcalc`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ✅ `0` thiếu | ✅ `12 / 12 / 9` | `23` | ✅ PASS |
| **`fastgeo`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ⚠️ thiếu `core/factories.ts` *(dùng `entities.ts`)* | ✅ `12 / 12 / 9` | `5` | ✅ PASS |
| **`fastgraph`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ⚠️ thiếu `core/factories.ts` *(dùng `graph.ts`)* | ✅ `12 / 12 / 9` | `4` | ✅ PASS |
| **`faststats`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ⚠️ thiếu `core/factories.ts` *(dùng `datasets.ts`)* | ✅ `12 / 12 / 9` | `4` | ✅ PASS |
| **`fastmechanicdynamics`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ✅ `0` thiếu | ✅ `12 / 12 / 9` | `4` | ✅ PASS |
| **`fastthermodynamics`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ✅ `0` thiếu | ✅ `12 / 12 / 9` | `1` | ✅ PASS |
| **`fastelectromagnetics`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ✅ `0` thiếu | ✅ `12 / 12 / 9` | `1` | ✅ PASS |
| **`fastnuclearquantum`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ✅ `0` thiếu | ✅ `12 / 12 / 9` | `1` | ✅ PASS |
| **`fastgeneralchemistry`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ✅ `0` thiếu | ✅ `12 / 12 / 9` | `1` | ✅ PASS |
| **`fastinorganicchemistry`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ✅ `0` thiếu | ✅ `12 / 12 / 9` | `2` | ✅ PASS |
| **`fastorganicchemistry`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ✅ | ✅ `0` thiếu | ✅ `12 / 12 / 9` | `2` | ✅ PASS |
| **`fastappliedchemistry`** | `2.0.0` / `0` | ✅ | ✅ `8/8` | ⚠️ trailing comma JSON | ✅ `0` thiếu | ✅ `12 / 12 / 9` | `1` | ✅ PASS |

---

## 2. Kết quả Kiểm chứng Thực tế (Chạy ngày 2026-12-16)

1. **`npm.cmd run lint:all` (`js-compute-packages/`):** **12/12 gói PASS** (`tsc --noEmit -p tsconfig.json` thoát `0`).
2. **`npm.cmd run test:all` (`js-compute-packages/`):** **12/12 gói PASS** (tổng **49** tệp test qua `tsx --test`, thoát `0`).
3. **`npm.cmd run verify:examples` (`js-compute-packages/JSAtlas/`):**
   - **581 / 581** Registry MWEs passed (**0 failed**).
   - **539 / 539** non-stub MWEs passed (**0 failed, 0 stubs**).
   - Đã phủ đủ **12/12 gói `fast*`** trong `JSAtlas/src/runtime/sandboxWorker.ts` và `JSAtlas/vite.config.ts`.
4. **`npm.cmd run verify:structure` (`js-compute-packages/`):** **FAIL (exit 1)** — xem chi tiết ở Mục 3.

---

## 3. Các Điểm Lệch pha / Chưa Tuân thủ Hoàn toàn So với `guide-003`

1. **`js-compute-packages/verify-structure.mjs` bị hỏng và lạc hậu (`FAIL`):**
   - Báo `[FAIL] workspace (3 issues)` với 3 tệp cũ trong `js-compute-packages/docs/reviews/ver2/`: `giai-tich-coverage-review.md`, `graph-theory-objects.md`, `xac-suat-thong-ke-objects.md`.
   - Crash `ENOENT` tại `verify-structure.mjs:145` vì tìm `D:\webdocs\js-compute-packages\fastgeo.js\package.json` (tên cũ `fastgeo.js` chưa cập nhật cho 12 gói hiện tại).
2. **Tên tệp trong `src/core/` của 3 gói Toán (`fastgeo`, `fastgraph`, `faststats`):**
   - `guide-003` Mục 2 quy định `src/core/factories.ts`, trong khi `fastgeo` dùng `entities.ts`, `fastgraph` dùng `graph.ts`, `faststats` dùng `datasets.ts` (9 gói còn lại đều dùng `src/core/factories.ts`).
3. **Lỗi cú pháp JSON thuần ở `fastappliedchemistry/tsconfig.json`:**
   - Dòng 16 có dấu phẩy thừa: `"include": ["src/**/*.ts"],`. `tsc` vẫn biên dịch qua dạng JSONC, nhưng các công cụ parse JSON chuẩn (`JSON.parse` / PowerShell `ConvertFrom-Json`) sẽ báo lỗi.
4. **Chênh lệch độ chi tiết của bộ unit test:**
   - `fastcalc` tách chi tiết 23 tệp test, trong khi 5 gói Vật lý/Hóa học (`fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`, `fastgeneralchemistry`, `fastappliedchemistry`) mới có 1 tệp test gộp (`10–12` cases/gói).
5. **Tài liệu `guide-003` cần cập nhật theo hiện trạng mới:**
   - Mục 6 của `guide-003` vẫn ghi cổng `JSAtlas` là `3001` (đã chuyển sang `3000` theo quy hoạch cổng mới trong `guide-001`) và số liệu MWE ví dụ cuối Mục 6.5 mới nhắc 4 gói (`196/196`) thay vì 12 gói (`581/581`).

---

## 4. Kết luận & Khuyến nghị Tiếp theo

- **Mức độ tuân thủ cốt lõi:** **Rất cao (~95%)** — toàn bộ 12 gói đều đạt chuẩn bất biến, 0 runtime dependencies, 8 subpath exports, 12 themes, 12 error codes, 9 hàm `./ir`, vượt qua `lint:all`, `test:all` và `JSAtlas verify:examples` (`581/581`).
- **3 việc nên xử lý sớm (nếu bạn đồng ý sửa trong `js-compute-packages/`):**
  1. Sửa `fastappliedchemistry/tsconfig.json` (xóa dấu phẩy thừa ở dòng 16).
  2. Sửa `js-compute-packages/verify-structure.mjs` để nhận đúng 12 gói hiện tại (bỏ `fastgeo.js`) và xử lý hợp lệ 3 file lưu trữ ở `docs/reviews/ver2/`.
  3. Cập nhật Mục 6 của `guide-003` (cổng `3000` và mốc `581/581` MWE trên 12 gói).
