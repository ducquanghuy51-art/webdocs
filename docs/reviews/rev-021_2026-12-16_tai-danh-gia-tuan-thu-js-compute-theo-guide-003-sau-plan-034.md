# Tái đánh giá Mức độ Tuân thủ `js-compute-packages` theo Chuẩn `guide-003` sau `plan-034` (`rev-021`)

- **Ngày:** 2026-12-16
- **Phạm vi:** 12 gói `js-compute-packages`, `JSAtlas`, `js-compute-packages/verify-structure.mjs`, `docs/guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md`
- **Tiền nhiệm (Trước đó):** [rev-020](rev-020_2026-12-16_tai-danh-gia-tuan-thu-js-compute-theo-guide-003-sau-plan-033.md) · [plan-034](../plans/plan-034_2026-12-16_dong-nhat-chu-ky-decodejson-va-hittestscene-js-compute.md)
- **Kế nhiệm (Tiếp theo):** *(chưa có)*

---

## 1. Bảng Tiến hóa 3 Mốc (`rev-019` → `rev-020` → `rev-021`)

| Tiêu chí theo `guide-003` | Mốc `rev-019` | Mốc `rev-020` (Sau `plan-033`) | Mốc `rev-021` (Sau `plan-034`) | Kết luận |
| :--- | :--- | :--- | :--- | :---: |
| **`verify:structure`** | FAIL (`fastgeo.js` & `ver2/`) | PASS 12/12 | **PASS 12/12 + kiểm tra runtime `decodeJson` & `hitTestScene`** | **Đạt 100%** |
| **Nền tảng (`deps=0`, ESM, `sideEffects: false`, 8 subpaths)** | 12/12 | 12/12 | **12/12** | **Đạt 100%** |
| **`tsconfig.json` Strict JSON & `src/core/factories.ts`** | 11/12 & 9/12 | 12/12 | **12/12** | **Đạt 100%** |
| **`./themes` (12 `ThemeId`, 10 API, WCAG AA)** | 8/12 | 12/12 | **12/12** | **Đạt 100%** |
| **`./errors` (12 `ErrorCode`) & `./ir` (9 hàm)** | 12/12 | 12/12 | **12/12** | **Đạt 100%** |
| **Chữ ký `decodeJson<T>(json): Readonly<T>`** | 10/12 (`2` gói trả envelope) | 10/12 | **12/12** (`fastelectromagnetics` & `fastgeneralchemistry` đã unwrap + thêm `decodeJsonEnvelope`) | **Đạt 100%** |
| **Chữ ký `hitTestScene(scene, point: Point2D, ...)`** | 10/12 (`2` gói nhận `(x, y)`) | 10/12 | **12/12** (`fastgeneralchemistry` & `fastappliedchemistry` đã nhận `[x, y]` + giữ overload tương thích ngược) | **Đạt 100%** |
| **Unit Test (`tests/*.test.ts`)** | 49 tệp | 59 tệp (`test:all` 12/12) | **59 tệp (`test:all` 12/12 PASS)** | **Đạt 100%** |
| **`JSAtlas` & `guide-003`** | Cổng cũ `3001`, 4 gói | Cổng `3000`, 12 gói | **Khóa chuẩn `decodeJson` & `hitTestScene` trong `guide-003`, `verify:examples` 581/581 PASS, `atlas:build` PASS** | **Đạt 100%** |

---

## 2. Kết quả Kiểm chứng Thực tế (Ngày 2026-12-16)

- `npm.cmd run verify:structure` (`js-compute-packages/`): **12/12 gói + workspace PASS** (`exit 0`), bao gồm kiểm định runtime `decodeJson(encodeJson({ ok: true, big: 42n }))` và `hitTestScene(scene, [100, 100])`.
- `npm.cmd run verify:examples` (`JSAtlas/`): **581/581** Registry MWEs passed, **539/539** non-stub MWEs passed (**0 failed, 0 stubs**).
- Toàn bộ chuỗi kiểm định cuối `plan-034` (`build:all` 12/12, `atlas:build`, `verify-interface-symmetry.mjs` 13/13): **100% PASS**.

---

## 3. Kết luận

- Toàn bộ **12/12 gói `js-compute-packages`** và **`JSAtlas`** đã đạt mức **tuân thủ 100% theo `guide-003`** cả về cấu trúc tĩnh, hợp đồng subpath exports, chữ ký hàm runtime (`decodeJson`, `hitTestScene`, 10 API `./themes`), bộ unit test 59 tệp và kiểm định tự động (`verify:structure`, `atlas:verify`). Không còn nợ kỹ thuật hay điểm lệch pha nào cần lập kế hoạch tiếp theo.
