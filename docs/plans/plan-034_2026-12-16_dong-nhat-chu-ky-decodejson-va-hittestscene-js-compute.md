# Kế hoạch `plan-034`: Đồng nhất Chữ ký `decodeJson` và `hitTestScene` trên 12 Gói `js-compute-packages`

- **Mã tài liệu:** `plan-034`
- **Ngày lập:** 2026-12-16
- **Trạng thái:** ✅ Hoàn thành (3/3 giai đoạn hoàn thành)
- **Tiền nhiệm (Trước đó):** [rev-020](../reviews/rev-020_2026-12-16_tai-danh-gia-tuan-thu-js-compute-theo-guide-003-sau-plan-033.md) · [plan-033](plan-033_2026-12-16_chuan-hoa-triet-de-js-compute-theo-guide-003-va-rev-019.md)
- **Kế nhiệm (Tiếp theo):** [rev-021](../reviews/rev-021_2026-12-16_tai-danh-gia-tuan-thu-js-compute-theo-guide-003-sau-plan-034.md)
- **Phạm vi:** `js-compute-packages/` (`fastelectromagnetics`, `fastgeneralchemistry`, `fastappliedchemistry`, `verify-structure.mjs`), `js-compute-packages/JSAtlas/scripts/mwe-registry/`, `docs/guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md`

---

## 1. Bối cảnh & Hiện trạng Lệch pha (Từ `rev-020`)

Kết quả rà soát toàn bộ 12 gói trong `js-compute-packages` cho thấy chỉ còn **2 khác biệt chữ ký hàm phụ** (chiếm 2/12 gói mỗi mục):

1. **`decodeJson<T>(json: string)` (`./serialization`):**
   - **10/12 gói** trả về trực tiếp dữ liệu đã khôi phục (`Readonly<T>` / `T`).
   - **2/12 gói** (`fastelectromagnetics`, `fastgeneralchemistry`) trả về lớp vỏ `SerializedEnvelope<T>` (`{ schemaVersion, package, data }`).
2. **`hitTestScene(...)` (`./ir`):**
   - **10/12 gói** nhận tham số tọa độ dạng **`Point2D` (`[x, y]`)**: `hitTestScene(scene, point, tolerance?)`.
   - **2/12 gói** (`fastgeneralchemistry`, `fastappliedchemistry`) nhận 2 số rời **`(px: number, py: number)`**: `hitTestScene(scene, px, py, tolerancePx?)`.

---

## 2. Quyết định Thiết kế Chuẩn hóa

1. **`decodeJson<T>(json: string): Readonly<T>` (theo đa số 10/12 gói):**
   - Thống nhất `decodeJson` ở `fastelectromagnetics` và `fastgeneralchemistry` trả về trực tiếp `Readonly<T>` (unwrap `envelope.data`, đồng thời vẫn giữ kiểm định `schemaVersion` & `package` hợp lệ).
   - Nếu có caller/test cần đọc metadata vỏ gói, cung cấp thêm helper `decodeJsonEnvelope<T>(json)` mà không làm lệch chữ ký `decodeJson`.
2. **`hitTestScene(scene, point: Point2D, tolerancePx?)` (theo đa số 10/12 gói):**
   - Chuẩn hóa `fastgeneralchemistry` và `fastappliedchemistry` nhận chuẩn `Point2D` (`[x, y]`) làm overload chính đầu tiên, đồng thời hỗ trợ overload tương thích `(scene, px: number, py: number, tolerancePx?)` để không làm gãy mã hoặc MWE cũ nếu có.
3. **Cập nhật `guide-003` & `verify-structure.mjs`:**
   - Ghi rõ chuẩn chữ ký `decodeJson<T>(json): Readonly<T>` và `hitTestScene(scene, point: Point2D, tolerance?)` trong `guide-003`, kèm kiểm tra tự động trong `verify-structure.mjs`.

---

## 3. Lộ trình 3 Giai đoạn

### Giai đoạn 1: Đồng nhất `decodeJson` trên `fastelectromagnetics` & `fastgeneralchemistry` ✅
- [x] **Bước 1.1:** Kiểm tra mọi nơi gọi `decodeJson` trong `fastelectromagnetics/{src,tests}/`, `fastgeneralchemistry/{src,tests}/` và `JSAtlas/scripts/mwe-registry/{fastelectromagnetics,fastgeneralchemistry}.mjs`.
- [x] **Bước 1.2:** Cập nhật `decodeJson<T>(json: string): Readonly<T>` trong `fastelectromagnetics/src/serialization/index.ts` và `fastgeneralchemistry/src/serialization/index.ts` (trả về `data` đã khôi phục `bigint`/`NaN`/`Infinity`, giữ validation envelope; xuất thêm `decodeJsonEnvelope`).
- [x] **Bước 1.3:** Cập nhật các test & MWE tương ứng trong 2 gói và `JSAtlas`.
- [x] **Kiểm chứng GĐ 1:** `lint:all`, `build:all`, `test:all` (`12/12 PASS`) và `atlas:verify` (`581/581 PASS`, `0 failed, 0 stubs`).

### Giai đoạn 2: Đồng nhất `hitTestScene` nhận `Point2D` trên `fastgeneralchemistry` & `fastappliedchemistry` ✅
- [x] **Bước 2.1:** Kiểm tra mọi nơi gọi `hitTestScene` trong `fastgeneralchemistry/{src,tests}/`, `fastappliedchemistry/{src,tests}/` và `JSAtlas/scripts/mwe-registry/`.
- [x] **Bước 2.2:** Thêm overload chuẩn `hitTestScene(scene: SceneIR, point: Point2D, tolerancePx?: number)` (giữ overload `(scene, px, py, tolerancePx?)` để tương thích ngược) trong `fastgeneralchemistry/src/ir/index.ts` và `fastappliedchemistry/src/ir/index.ts`.
- [x] **Bước 2.3:** Cập nhật `tests/ir-drivers.test.ts` của 2 gói và MWE `fastappliedchemistry.mjs` sang gọi chuẩn `hitTestScene(scene, [x, y])` đồng nhất với các gói còn lại.
- [x] **Kiểm chứng GĐ 2:** `lint:all`, `build:all`, `test:all` (`12/12 PASS`) và `atlas:verify` (`581/581 PASS`, `0 failed, 0 stubs`).

### Giai đoạn 3: Khóa chuẩn trong `guide-003` & `verify-structure.mjs` + Kiểm chứng toàn cục ✅
- [x] **Bước 3.1:** Bổ sung chuẩn chữ ký `decodeJson` (`Readonly<T>`) & `hitTestScene(scene, point: Point2D, ...)` vào [guide-003](../guide/guide-003_2026-12-12_thiet-ke-chuan-cac-goi-js-compute-va-jsatlas.md).
- [x] **Bước 3.2:** Bổ sung kiểm tra runtime cho `decodeJson` (round-trip trả về trực tiếp payload `BigInt`) và `hitTestScene(scene, [x, y])` (không ném lỗi với `Point2D`) vào `js-compute-packages/verify-structure.mjs`.
- [x] **Bước 3.3:** Chạy `build:all` (**12/12 PASS**), `npm.cmd run verify:structure` (**12/12 PASS**), `npm.cmd run atlas:verify` (**581/581 PASS**), `npm.cmd run atlas:build` (`27.15s` PASS), `node scripts/verify-interface-symmetry.mjs` (**13/13 PASS**).
- [x] **Bước 3.4:** Đánh dấu hoàn thành `plan-034` và đồng bộ [docs/plans/README.md](README.md).
