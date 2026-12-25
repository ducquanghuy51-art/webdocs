# Tái đánh giá Mức độ Tuân thủ `js-compute-packages` theo Chuẩn `guide-003` sau `plan-033` (`rev-020`)

- **Ngày:** 2026-12-16
- **Phạm vi:** 12 gói `js-compute-packages`, `JSAtlas`, `js-compute-packages/verify-structure.mjs`, `js-compute-packages/docs/reviews/ver2/`, `docs/guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md`
- **Tiền nhiệm (Trước đó):** [rev-019](rev-019_2026-12-16_danh-gia-tuan-thu-js-compute-theo-guide-003.md) · [plan-033](../plans/plan-033_2026-12-16_chuan-hoa-triet-de-js-compute-theo-guide-003-va-rev-019.md)
- **Kế nhiệm (Tiếp theo):** [plan-034](../plans/plan-034_2026-12-16_dong-nhat-chu-ky-decodejson-va-hittestscene-js-compute.md)

---

## 1. Bảng Tiến hóa Tuân thủ (`rev-019` → `rev-020`)

| Tiêu chí theo `guide-003` | Mốc `rev-019` (Trước `plan-033`) | Mốc `rev-020` (Sau `plan-033`) | Kết luận |
| :--- | :--- | :--- | :---: |
| **`npm run verify:structure`** | **FAIL** (lỗi 3 tệp `ver2/` & crash `fastgeo.js`) | **PASS 12/12 gói + workspace** (`exit 0`) | **Đạt 100%** |
| **Zero Runtime Dependencies (`deps=0`)** | 12/12 gói | **12/12 gói** (`deps=0`) | **Đạt 100%** |
| **ESM + `sideEffects: false` + 8 Subpaths** | 12/12 gói | **12/12 gói** | **Đạt 100%** |
| **`tsconfig.json` Strict JSON & `NodeNext`** | 11/12 (`fastappliedchemistry` dư dấu phẩy) | **12/12 gói** (`ConvertFrom-Json` & `lint:all` PASS) | **Đạt 100%** |
| **Cấu trúc `src/core/factories.ts`** | 9/12 (`fastgeo`, `fastgraph`, `faststats` lệch tên) | **12/12 gói** (`factories=True`) | **Đạt 100%** |
| **10 API chuẩn `./themes` + 12 `ThemeId` WCAG AA** | 8/12 (4 gói Vật lý thiếu 4–5 hàm) | **12/12 gói** đủ 10/10 API & 12 `ThemeId` | **Đạt 100%** |
| **12 `ErrorCode` & 9 hàm `./ir` bắt buộc** | 12/12 gói | **12/12 gói** | **Đạt 100%** |
| **Bộ Unit Test (`tests/*.test.ts`)** | 49 tệp (5 gói chỉ có 1 tệp gộp) | **59 tệp** (12/12 gói có `>= 2` tệp; 5 gói Vật lý/Hóa học lên 3 tệp/gói; `test:all` 12/12 PASS) | **Đạt 100%** |
| **`JSAtlas` & `guide-003`** | `guide-003` ghi cổng `3001` & 4 gói cũ | `guide-003` cập nhật cổng `3000` & 12 gói; `verify:examples` **581/581** (`0` fail, `0` stub); `atlas:build` PASS | **Đạt 100%** |

---

## 2. Bảng Kiểm toán Chi tiết 12 Gói sau `plan-033`

| Gói `fast*` | `deps` | `src/core/factories.ts` | `tsconfig.json` hợp lệ | 8 Subpaths / 12 Themes (10 API) / 12 Errors / 9 IR | Số tệp test | `verify:structure` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **`fastcalc`** | `0` | ✅ | ✅ | ✅ | `23` | ✅ PASS |
| **`fastgeo`** | `0` | ✅ | ✅ | ✅ | `5` | ✅ PASS |
| **`fastgraph`** | `0` | ✅ | ✅ | ✅ | `4` | ✅ PASS |
| **`faststats`** | `0` | ✅ | ✅ | ✅ | `4` | ✅ PASS |
| **`fastmechanicdynamics`** | `0` | ✅ | ✅ | ✅ | `4` | ✅ PASS |
| **`fastthermodynamics`** | `0` | ✅ | ✅ | ✅ | `3` | ✅ PASS |
| **`fastelectromagnetics`** | `0` | ✅ | ✅ | ✅ | `3` | ✅ PASS |
| **`fastnuclearquantum`** | `0` | ✅ | ✅ | ✅ | `3` | ✅ PASS |
| **`fastgeneralchemistry`** | `0` | ✅ | ✅ | ✅ | `3` | ✅ PASS |
| **`fastinorganicchemistry`** | `0` | ✅ | ✅ | ✅ | `2` | ✅ PASS |
| **`fastorganicchemistry`** | `0` | ✅ | ✅ | ✅ | `2` | ✅ PASS |
| **`fastappliedchemistry`** | `0` | ✅ | ✅ | ✅ | `3` | ✅ PASS |

---

## 3. Kết quả Kiểm chứng Thực tế

- `npm.cmd run verify:structure` (`js-compute-packages/`): **12/12 gói + workspace PASS** (`exit 0`).
- `npm.cmd run lint:all`, `build:all`, `test:all`: **12/12 gói PASS** (`59` tệp test, `0` failed, `0` skipped).
- `npm.cmd run verify:examples` (`JSAtlas/`): **581/581** Registry MWEs passed, **539/539** non-stub MWEs passed (**0 failed, 0 stubs**).
- `npm.cmd run atlas:build`: **PASS** (`tsc --noEmit` + `vite build`, `26.77s`).
- `node scripts/verify-interface-symmetry.mjs` (`d:\webdocs\`): **13/13 PASS** (`exit 0`).

---

## 4. Ghi chú Nhỏ (Không chặn chuẩn `guide-003`)

- **Khác biệt nhỏ về chữ ký hàm phụ giữa một số gói:** Khi bổ sung `core-themes-errors.test.ts` và `ir-drivers.test.ts`, ghi nhận `decodeJson` ở `fastelectromagnetics` và `fastgeneralchemistry` trả về wrapper `SerializedEnvelope<T>` (`.data`), trong khi `fastthermodynamics`, `fastnuclearquantum`, `fastappliedchemistry` trả thẳng `T`; tương tự `hitTestScene` ở nhóm Vật lý nhận điểm `[x, y]` còn nhóm Hóa học nhận `(x, y)`. Các hàm này không thuộc giao diện tích hợp chung `@webdocs/scene-renderer` nên không gây xung đột runtime, chỉ ghi nhận để lưu ý nếu muốn đồng nhất sâu hơn về sau.
