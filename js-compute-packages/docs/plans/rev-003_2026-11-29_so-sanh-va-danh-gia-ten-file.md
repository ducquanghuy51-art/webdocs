# So sánh & Đánh giá Chuẩn hóa Tên gọi Tệp (File Naming)

Báo cáo này đối chiếu và đánh giá mức độ chuẩn hóa **tên gọi tệp và thư mục con** trên cả 4 dự án (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`) sau khi hoàn tất 6 giai đoạn chuẩn hóa cấu trúc.

---

## 1. Bảng So sánh Tên gọi Tệp theo Từng Thư mục

### 1.1. Cấp gốc (Root) & Tài liệu quy chuẩn (`api/`, `plans/`, `docs/`)

| Thư mục | `fastgeo.js` | `fastcalc.js` | `fastgraph.js` | `faststat.js` | Mức độ đồng nhất |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Root (`.md`, `.json`)** | `README.md`, `CHANGELOG.md`, `LICENSE`, `MIGRATION.md`, `llms.txt`, `.gitignore`, `.size-limit.json` | Giống `fastgeo.js` + `biome.json`, `tsconfig.type-tests.json`, `typedoc.json`, `playwright.config.ts` | Giống `fastgeo.js` + `eslint.config.js`, `tsconfig.json`, `tsup.config.ts`, `vitest.config.ts` | Giống `fastgraph.js` + `tsconfig.build.json`, `playwright.config.ts` | **90%** *(tài liệu chuẩn giống nhau 100%, chỉ khác file config công cụ)* |
| **`api/`** | `api-001_YYYY-MM-DD_<kebab>.md`, `api-002_YYYY-MM-DD_<kebab>.md` | `api-001_YYYY-MM-DD_<kebab>.md` | `api-001_YYYY-MM-DD_<kebab>.md`, `api-002_YYYY-MM-DD_<kebab>.md` | `api-001_YYYY-MM-DD_<snake>.md`, `api-002_YYYY-MM-DD_<snake>.md` | **95%** *(đồng bộ tiền tố `api-NNN_YYYY-MM-DD_`; `faststat.js` dùng `snake_case` ở phần slug)* |
| **`plans/`** | `plan-001_..._<kebab>.md`, `plan-003_..._<snake>.md`, `design/`, `reviews/` | `plan-001_..._<snake>.md` | `plan-001_..._<snake>.md` | `plan-001_..._<snake>.md` | **90%** *(đồng bộ tiền tố `plan-NNN_YYYY-MM-DD_`; phần slug chủ yếu dùng `snake_case`)* |
| **`docs/`** | `01-getting-started.md` … `08-performance-security-ssr.md`, `README.md`, `reference/` | `01-getting-started.md` … `08-performance-security-ssr.md`, `README.md`, `reference/` | `01-getting-started.md` … `08-performance-security-ssr.md`, `README.md`, `.vitepress/` | `01-getting-started.md` … `08-performance-security-ssr.md`, `README.md` | **100%** *(trùng khớp tuyệt đối tên 9 file cốt lõi ở cả 4 dự án)* |

---

### 1.2. Thư mục `examples/` và `scripts/`

| Thư mục | `fastgeo.js` | `fastcalc.js` | `fastgraph.js` | `faststat.js` | Mức độ đồng nhất |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`examples/`** | `01-imo-2009-2010/`, `_shared/`, `README.md` | `00-node-scripts/`, `01-`..`09-<kebab>/`, `_shared/`, `apps/`, `README.md` | `01-`..`04-<kebab>/`, `apps/`, `README.md` | `01-`..`09-<kebab>/`, `_shared/`, `apps/`, `README.md` | **98%** *(100% dùng `NN-<kebab-case>/`, `_shared/`, `apps/`, `README.md`)* |
| **`scripts/`** | `build-examples-bundle.mjs`, `check-examples.mjs`, `check-examples-ui.mjs`, `lint-boundary.js` | `audit-bundles.mjs`, `build-html-examples.mjs`, `release-publish.mjs`, `test-node.mjs`, `type-surface.mjs` | *(Không có thư mục `scripts/`)* | `serve-examples.mjs`, `verify-examples.mjs` | **85%** *(đều dùng `kebab-case`; chỉ có `lint-boundary.js` dùng `.js` thay vì `.mjs`)* |

---

### 1.3. Mã nguồn (`src/`) và Kiểm thử (`tests/`)

| Thư mục | `fastgeo.js` | `fastcalc.js` | `fastgraph.js` | `faststat.js` | Mức độ đồng nhất |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`src/` (cấp 1)** | `core/`, `drivers/`, `errors/`, `internal/`, `themes/`, `types/`, `index.js` | `analysis/`, `core/`, `drivers/`, `errors/`, `graphics/`, `internal/`, `serialization/`, `types/`, `index.ts` | `algorithms/`, `core/`, `drivers/`, `errors/`, `geometry/`, `internal/`, `index.ts` | `codegen/`, `core/`, `drivers/`, `errors/`, `internal/`, `ir/`, `themes/`, `index.ts` | **95%** *(100% viết thường `kebab-case` / 1 từ đơn; đều có `core/`, `drivers/`, `errors/`, `internal/`)* |
| **`src/errors/`** | `index.js` | `fastcalc-error.ts`, `index.ts` | `FastGraphError.ts`, `codes.ts`, `index.ts` | `classes.ts`, `codes.ts`, `index.ts` | **80%** *(`FastGraphError.ts` dùng `PascalCase`, trong khi `fastcalc-error.ts` dùng `kebab-case`)* |
| **`src/drivers/`** | `draw-2d.js`, `draw-3d.js`, `drivers/`, `figure.js`, `index.js`, ... | `canvas/`, `shared/`, `svg/` *(thư mục con)* | `svg.ts`, `canvas.ts`, `tikz.ts`, `table.ts`, `exam.ts`, ... | `svg-driver.ts`, `canvas-driver.ts` | **75%** *(3 phong cách đặt tên file driver khác nhau: `<target>.ts` vs `<target>-driver.ts` vs `<target>/`)* |
| **`tests/unit/`** | `core/*.test.js`, `drivers/*.test.js`, `themes/*.test.js` | `adversarial.test.mjs`, `renderer-canvas.test.mjs`, `renderer-svg.test.mjs`, ... | `driver-canvas.test.ts`, `driver-svg.test.ts`, `errors.test.ts`, ... | `drivers.test.ts`, `errors.test.ts`, `themes.test.ts`, ... | **85%** *(đều dùng `kebab-case` + `.test.*`; `fastcalc.js` còn tiền tố cũ `renderer-*.test.mjs`)* |
| **Đuôi file test** | `.test.js` | `.test.mjs`, `.test-d.ts`, `.spec.ts` | `.test.ts`, `.test-d.ts` | `.test.ts`, `.test-d.ts`, `.spec.ts` | **95%** *(phản ánh đúng ngôn ngữ nguồn JS vs MJS vs TS + Vitest/Playwright)* |

---

## 2. Đánh giá Tổng hợp Mức độ Chuẩn hóa Tên gọi

| Nhóm quy ước | Điểm hiện tại | Nhận xét khoa học |
| :--- | :---: | :--- |
| **1. Quy ước chữ hoa/thường tổng thể** | **9.5 / 10** | Toàn bộ hệ sinh thái nhất quán dùng `kebab-case` cho mã nguồn/tài liệu/ví dụ và `UPPER_CASE.md` cho tệp gốc (`README.md`, `CHANGELOG.md`, `LICENSE`, `MIGRATION.md`). Chỉ có **1 ngoại lệ duy nhất** là `FastGraphError.ts` (`PascalCase`). |
| **2. Tiền tố đánh số & ngày tháng (`docs/`, `api/`, `plans/`, `examples/`)** | **9.5 / 10** | `docs/` đồng nhất 100% (`01-`..`08-`); `examples/` đồng nhất `NN-<kebab-case>/`; `api/` & `plans/` đồng nhất `api-NNN_YYYY-MM-DD_` và `plan-NNN_YYYY-MM-DD_`. Chỉ còn pha trộn `snake_case` vs `kebab-case` ở phần `<slug>` của `api/` và `plans/`. |
| **3. Nhất quán ngữ nghĩa sau tái cấu trúc (`renderers` → `drivers`)** | **8.0 / 10** | Các thư mục cấp 1 đã đổi sang `drivers/`, nhưng tên tệp bên trong vẫn còn dấu vết cũ hoặc khác biệt phong cách: `renderer-*.test.mjs` (`fastcalc.js`), `draw-*.js` (`fastgeo.js`), `svg-driver.ts` (`faststat.js`) vs `svg.ts` (`fastgraph.js`). |
| **4. Phần mở rộng tệp (Extensions)** | **9.0 / 10** | `.md`, `.ts`, `.test-d.ts`, `.spec.ts` rõ ràng; duy chỉ `scripts/lint-boundary.js` ở `fastgeo.js` dùng `.js` trong khi toàn bộ script ở `fastgeo.js`, `fastcalc.js`, `faststat.js` dùng `.mjs`. |
| **Trung bình toàn hệ thống** | **9.0 / 10** | **Tăng mạnh từ 6.0/10 lên 9.0/10**, đạt chuẩn chuyên nghiệp, dễ đọc và dễ tự động hóa bằng regex/CI. |

---

## 3. Các Điểm Nhỏ Còn Có Thể Tinh Chỉnh (Từ 9.0 → 10/10)

Nếu muốn đạt mức hoàn hảo tuyệt đối về quy ước đặt tên tệp (không bắt buộc về mặt kỹ thuật, chỉ phục vụ thẩm mỹ đồng bộ 100%):

1. **`fastcalc.js/tests/unit/`:** Đổi `renderer-shared.test.mjs`, `renderer-svg.test.mjs`, `renderer-canvas.test.mjs` → `driver-shared.test.mjs`, `driver-svg.test.mjs`, `driver-canvas.test.mjs` (và `tests/types/renderers.test-d.ts` → `drivers.test-d.ts`) để khớp với `src/drivers/`.
2. **`fastgraph.js/src/errors/`:** Đổi `FastGraphError.ts` → `fastgraph-error.ts` (hoặc `classes.ts` như `faststat.js`) để loại bỏ tệp `PascalCase` duy nhất trong `src/`.
3. **`fastgeo.js/scripts/`:** Đổi `lint-boundary.js` → `lint-boundary.mjs` để 100% script trong `scripts/` dùng đuôi `.mjs`.
4. **`api/` & `plans/`:** Quy chuẩn hóa phần `<slug>` về `kebab-case` thay vì `snake_case` ở `faststat.js/api/`, `faststat.js/plans/`, `fastgraph.js/plans/`, `fastcalc.js/plans/`.
