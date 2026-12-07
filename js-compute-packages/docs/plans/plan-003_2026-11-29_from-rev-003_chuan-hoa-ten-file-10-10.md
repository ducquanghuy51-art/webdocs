# Kế hoạch Chuẩn hóa Tên gọi Tệp Đạt Chuẩn 10/10

Kế hoạch này giải quyết **100% các điểm lệch về đặt tên tệp** được chỉ ra trong [rev-003_2026-11-29_so-sanh-va-danh-gia-ten-file.md](file:///d:/0.%20Web%20Development/rev-003_2026-11-29_so-sanh-va-danh-gia-ten-file.md), đưa hệ sinh thái `fast*.js` (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`) từ mức **9.0/10** lên **10/10** về tính nhất quán đặt tên, đồng thời khóa chặt quy chuẩn bằng kiểm toán tự động trong [verify-structure.mjs](file:///d:/0.%20Web%20Development/verify-structure.mjs).

---

## 1. Mục tiêu & Quy chuẩn Tên gọi Tuyệt đối (Naming Standard 10/10)

| Phạm vi | Quy chuẩn bắt buộc | Ví dụ hợp lệ | Không cho phép |
| :--- | :--- | :--- | :--- |
| **Root docs** | `UPPER_CASE.md` | `README.md`, `CHANGELOG.md`, `MIGRATION.md`, `LICENSE` | `readme.md`, `changelog.md` |
| **`api/` & `plans/`** | `^(api\|plan\|design\|rev)-\d{3}_\d{4}-\d{2}-\d{2}_[a-z0-9-]+\.md$` *(slug thuần `kebab-case`)* | `api-001_2026-11-27_faststats-js-api-spec.md` | `snake_case` trong slug (`faststats_js_...`) |
| **`docs/`** | `01-`..`08-<kebab-case>.md`, `README.md` | `06-theming-extensibility.md` | Tên khác bộ 8 bài chuẩn |
| **`examples/`** | `NN-<kebab-case>/`, `_shared/`, `apps/`, `README.md` | `01-imo-2009-2010/`, `03-tikz-drawing-gallery/` | File `.js/.mjs/.html` lẻ ở gốc |
| **`scripts/`** | `<kebab-case>.mjs` | `lint-boundary.mjs`, `verify-examples.mjs` | `.js` hoặc `snake_case` |
| **`src/`** | `<kebab-case>.(ts\|js)` *(trừ `index.ts/js`)* | `fastgraph-error.ts`, `svg-driver.ts` | `PascalCase` (`FastGraphError.ts`), `snake_case` |
| **`tests/`** | `<kebab-case>.test.(ts\|js\|mjs)`, `.test-d.ts`, `.spec.ts` | `driver-svg.test.mjs`, `drivers.test.ts` | Tiền tố cũ `renderer-*.test.*` |

---

## 2. Lộ trình Thực thi Chi tiết (5 Bước)

### Bước 1: Đồng bộ tên test `renderer-*` → `driver-*` ở `fastcalc.js`
**Mục tiêu:** Xóa bỏ tàn dư thuật ngữ cũ `renderer` trong `tests/` sau khi `src/renderers/` đã đổi sang `src/drivers/`.

1. **Quét tham chiếu trước khi đổi tên:**
   - Kiểm tra `scripts/test-node.mjs`, `package.json`, `vitest.config.ts`, `.github/workflows/ci.yml` xem có đường dẫn cứng tới `renderer-*.test.mjs` hoặc `renderers.test-d.ts` hay không.
2. **Đổi tên tệp:**
   - `tests/unit/renderer-shared.test.mjs` → `tests/unit/driver-shared.test.mjs`
   - `tests/unit/renderer-svg.test.mjs` → `tests/unit/driver-svg.test.mjs`
   - `tests/unit/renderer-canvas.test.mjs` → `tests/unit/driver-canvas.test.mjs`
   - `tests/types/renderers.test-d.ts` → `tests/types/drivers.test-d.ts`
3. **Kiểm chứng:** Chạy `pnpm test` và `pnpm run test:types` đảm bảo 100% pass.

---

### Bước 2: Loại bỏ tệp `PascalCase` duy nhất trong `src/` ở `fastgraph.js`
**Mục tiêu:** Đảm bảo 100% tệp mã nguồn trong `src/` của cả 4 dự án dùng `kebab-case`.

1. **Quét tham chiếu:** Tìm tất cả import `./FastGraphError.js` hoặc `FastGraphError.ts` trong `fastgraph.js/src/` và `fastgraph.js/tests/`.
2. **Đổi tên tệp:**
   - `fastgraph.js/src/errors/FastGraphError.ts` → `fastgraph.js/src/errors/fastgraph-error.ts`
   - Cập nhật import trong `src/errors/index.ts` và mọi tệp nội bộ (giữ nguyên tên symbol export `export { FastGraphError } from './fastgraph-error.js'` để không phá vỡ Public API).
3. **Kiểm chứng:** Chạy `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:types`, `npm run build`, `npm run verify:pkg`.

---

### Bước 3: Chuẩn hóa phần mở rộng `.mjs` trong `fastgeo.js/scripts/`
**Mục tiêu:** 100% script trong `scripts/` ở mọi dự án đều dùng phần mở rộng ESM `.mjs`.

1. **Quét tham chiếu:** Tìm tất cả tham chiếu tới `lint-boundary.js` trong `fastgeo.js/package.json`, `fastgeo.js/tests/` (đặc biệt `tests/runtime/e2e-olympiad-3d.test.js`), và `fastgeo.js/docs/`.
2. **Đổi tên & Cập nhật:**
   - `fastgeo.js/scripts/lint-boundary.js` → `fastgeo.js/scripts/lint-boundary.mjs`
   - Cập nhật `lint` và `lint:boundary` trong `fastgeo.js/package.json`.
   - Cập nhật import trong `tests/runtime/e2e-olympiad-3d.test.js` và các tài liệu liên quan.
3. **Kiểm chứng:** Chạy `npm run lint` và `npm test` (đủ `228+` tests).

---

### Bước 4: Chuẩn hóa `<slug>` từ `snake_case` → `kebab-case` trong `api/` & `plans/`
**Mục tiêu:** Thống nhất định dạng `api-NNN_YYYY-MM-DD_<kebab-case>.md` và `plan-NNN_YYYY-MM-DD_<kebab-case>.md` trên toàn hệ sinh thái.

1. **Danh sách tệp cần đổi tên:**
   - **`faststat.js/api/`:**
     - `api-001_2026-11-27_faststats_javascript_designed_api_reference.md` → `api-001_2026-11-27_faststats-javascript-designed-api-reference.md`
     - `api-002_2026-11-27_faststats_js_api_specification.md` → `api-002_2026-11-27_faststats-js-api-specification.md`
   - **`faststat.js/plans/`:**
     - `plan-001_2026-11-27_ke-hoach-trien-khai-thu-vien-faststats_js.md` → `plan-001_2026-11-27_ke-hoach-trien-khai-thu-vien-faststats-js.md`
     - `plan-002_2026-11-27_ke-hoach-he-thong-manual-faststats_js.md` → `plan-002_2026-11-27_ke-hoach-he-thong-manual-faststats-js.md`
     - `plan-003_2026-11-27_ke-hoach-he-thong-examples-faststats_js.md` → `plan-003_2026-11-27_ke-hoach-he-thong-examples-faststats-js.md`
   - **`fastcalc.js/plans/`:**
     - `plan-001_2026-11-26_ke-hoach-trien-khai-fastcalc_js_perfection_edition.md` → `plan-001_2026-11-26_ke-hoach-trien-khai-fastcalc-js-perfection-edition.md`
     - `plan-002_2026-11-26_ke-hoach-trien-khai-svg-canvas-drivers.md` *(đã đạt chuẩn)*
     - `plan-003_2026-11-26_ke-hoach-tao-bo-vi-du-toan-dien-examples.md` *(đã đạt chuẩn)*
   - **`fastgraph.js/plans/`:**
     - `plan-001_2026-11-26_fastgraph_js_ts_implementation_masterplan_v2_0_0.md` → `plan-001_2026-11-26_fastgraph-js-ts-implementation-masterplan-v2-0-0.md`
     - `plan-002_2026-11-26_fastgraph_js_ts_manual_system_masterplan_v2_0_0.md` → `plan-002_2026-11-26_fastgraph-js-ts-manual-system-masterplan-v2-0-0.md`
     - `plan-003_2026-11-26_fastgraph_svg_canvas_drivers_masterplan_v2_1_0.md` → `plan-003_2026-11-26_fastgraph-svg-canvas-drivers-masterplan-v2-1-0.md`
   - **`fastgeo.js/plans/`:**
     - `plan-003_2026-11-24_ke-hoach-trien-khai-10-phong-cach_fastgeo_js.md` → `plan-003_2026-11-24_ke-hoach-trien-khai-10-phong-cach-fastgeo-js.md`
     - `plans/design/design-001_2026-11-24_thiet-ke-10-phong-cach-hien-thi-cao-cap-cho-fastgeo_js.md` → `plans/design/design-001_2026-11-24_thiet-ke-10-phong-cach-hien-thi-cao-cap-cho-fastgeo-js.md`
2. **Cập nhật toàn bộ liên kết nội bộ** trỏ tới các file trên trong `README.md`, `docs/*.md`, `llms.txt` của từng dự án.

---

### Bước 5: Nâng cấp `verify-structure.mjs` & Nghiệm thu 10/10
1. **Cập nhật [verify-structure.mjs](file:///d:/0.%20Web%20Development/verify-structure.mjs) bổ sung 4 luật kiểm tra tên tệp:**
   - Luật `api/` & `plans/`: Regex chặt `^(api|plan|design|rev)-\d{3}_\d{4}-\d{2}-\d{2}_[a-z0-9-]+\.md$` (không cho phép `_` hay `.` trong phần slug).
   - Luật `scripts/`: Mọi file trong `scripts/` phải kết thúc bằng `.mjs`.
   - Luật `src/`: Mọi tên file/thư mục trong `src/` phải viết thường `kebab-case` (`^[a-z0-9-]+(\.[a-z0-9-]+)*$`), không cho phép `PascalCase` hay `snake_case`.
   - Luật `tests/`: Không cho phép tiền tố `renderer-` trong tên tệp test.
2. **Nghiệm thu cuối cùng:**
   - Chạy `node verify-structure.mjs` → **4/4 dự án PASS**.
   - Chạy lại toàn bộ `lint`, `typecheck`, `test`, `test:types`, `build`, `verify:pkg` trên cả 4 dự án → **100% PASS**.

---

## 3. Lưu ý về Tên tệp bên trong `src/drivers/`
- `fastgraph.js` (`svg.ts`, `canvas.ts`, `tikz.ts`), `faststat.js` (`svg-driver.ts`, `canvas-driver.ts`), và `fastcalc.js` (`svg/index.ts`, `canvas/index.ts`) đều đã tuân thủ quy ước `kebab-case`. Không cần ép gộp tên nội bộ bên trong `src/drivers/` vì cấu trúc module của mỗi thư viện có độ phức tạp khác nhau (đơn file vs đa file).
