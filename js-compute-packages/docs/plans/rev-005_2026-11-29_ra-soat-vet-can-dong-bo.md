# Rà soát Vét cạn: Các Điểm Chưa Thống nhất Toàn Hệ sinh thái

Báo cáo này thực hiện **rà soát vét cạn từ thư mục gốc (`d:\0. Web Development\`) đến từng thư mục con cấp 1–3** của cả 4 dự án (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`), liệt kê **đầy đủ mọi điểm còn lệch nhau** để làm cơ sở thống nhất tuyệt đối 100%.

---

## 1. Bảng Đối chiếu Vét cạn Theo Từng Cấp Thư mục

### 1.1. Thư mục gốc Workspace (`d:\0. Web Development\`)
Hiện có **8 tệp `.md` báo cáo/kế hoạch nằm phẳng trực tiếp ở gốc**:
`rev-002_2026-11-29_danh-gia-cau-truc-thu-muc.md`, `rev-004_2026-11-29_de-xuat-dong-bo-tiep-theo.md`, `plan-002_2026-11-29_from-rev-002_ke-hoach-chuan-hoa-100-phan-tram.md`, `plan-001_2026-11-29_from-rev-001_ke-hoach-chuan-hoa-cau-truc.md`, `plan-004_2026-11-29_from-rev-004_ke-hoach-dong-bo-toan-dien.md`, `plan-003_2026-11-29_from-rev-003_chuan-hoa-ten-file-10-10.md`, `rev-001_2026-11-29_so-sanh-cau-truc-thu-muc.md`, `rev-003_2026-11-29_so-sanh-va-danh-gia-ten-file.md`.
- **Vấn đề:** Gốc workspace chưa gom các tài liệu này vào `plans/` hoặc `docs/` (và chưa có `README.md` ở gốc).

---

### 1.2. Cấp gốc Dự án (`<project>/`)

| Thành phần | `fastgeo.js` | `fastcalc.js` | `fastgraph.js` | `faststat.js` | Vấn đề chưa thống nhất |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Lockfile** | ❌ Không có | `pnpm-lock.yaml` | `package-lock.json` | `package-lock.json` | 3 trạng thái khác nhau (`pnpm` vs `npm` vs không lock) |
| **Linter config** | ❌ *(chỉ có `scripts/lint-boundary.mjs`)* | `biome.json` | `eslint.config.js` | `eslint.config.js` | Phân mảnh giữa Biome, ESLint và script tự viết |
| **`tsconfig*.json`** | `tsconfig.json` | `tsconfig.json`, `tsconfig.type-tests.json` | `tsconfig.json` | `tsconfig.json`, `tsconfig.build.json` | Tồn tại `tsconfig.type-tests.json` (`fastcalc.js`) và `tsconfig.build.json` (`faststat.js`) |
| **Build & Test configs** | ❌ Không có `tsup`/`vitest` | `tsup.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `typedoc.json` | `tsup.config.ts`, `vitest.config.ts` | `tsup.config.ts`, `vitest.config.ts`, `playwright.config.ts` | `fastgeo.js` chưa có `tsup`/`vitest`; `typedoc.json` chỉ có ở `fastcalc.js` |
| **`.github/`** | `workflows/` | `actions/`, `workflows/` | `workflows/` | `workflows/` | Chỉ `fastcalc.js` có `.github/actions/` |

---

### 1.3. `examples/` *(Điểm bất nhất rõ rệt nhất)*

| Thư mục con trong `examples/` | `fastgeo.js` | `fastcalc.js` | `fastgraph.js` | `faststat.js` |
| :--- | :---: | :---: | :---: | :---: |
| **`README.md`** | ✅ | ✅ | ✅ | ✅ |
| **`_shared/`** | ✅ | ✅ | ❌ **Thiếu** | ✅ |
| **`apps/`** | ❌ **Thiếu** | ✅ *(4 apps)* | ✅ *(2 apps)* | ✅ *(3 apps)* |
| **Thư mục `00-*`** | ❌ | ✅ `00-node-scripts/` | ❌ | ❌ |
| **Đánh số `01-..0N-`** | `01-imo-2009-2010/` | `01-`..`09-` | `01-`..`04-` | `01-`..`09-` |

> **Kết luận về `examples/`:**
> - `fastgeo.js` thiếu `apps/` (trong khi `01-imo-2009-2010/` thực chất là app web tĩnh hoặc nên có `apps/` trống/tách riêng nếu giữ quy chuẩn).
> - `fastgraph.js` thiếu `_shared/` (3 dự án còn lại đều có).
> - `fastcalc.js` là dự án duy nhất dùng số `00-` (`00-node-scripts/`), các dự án khác bắt đầu từ `01-`.

---

### 1.4. `scripts/`, `docs/`, `plans/`

| Thư mục | Vấn đề phát hiện khi rà soát vét cạn |
| :--- | :--- |
| **`scripts/`** | `fastgeo.js` (4 file), `fastcalc.js` (5 file), `faststat.js` (2 file) đều có `scripts/`; riêng **`fastgraph.js` hoàn toàn không có thư mục `scripts/`**. |
| **`docs/`** | - `fastgeo.js/docs/` và `fastcalc.js/docs/` có **`reference/`**.<br>- `fastgraph.js/docs/` có **`.vitepress/`** (dù đã tạo `docs-portal/` ở gốc).<br>- `faststat.js/docs/` **không có** cả `reference/` lẫn `.vitepress/`. |
| **`plans/`** | `fastgeo.js/plans/` có 2 thư mục con **`design/`** và **`reviews/`**; 3 dự án còn lại chỉ chứa tệp `plan-*.md` phẳng. |

---

### 1.5. `src/` và `src/drivers/`

| Thư mục | Vấn đề phát hiện khi rà soát vét cạn |
| :--- | :--- |
| **`src/drivers/drivers/` (`fastgeo.js`)** | **Lỗi cấu trúc lồng trùng tên:** Bên trong `fastgeo.js/src/drivers/` có một thư mục con tên là `drivers/` (`src/drivers/drivers/`), do trước đây vốn là `src/draw/drivers/`. |
| **`src/themes/`** | Chỉ tồn tại ở **`fastgeo.js`** và **`faststat.js`**. Trong khi đó, `fastcalc.js` đặt theme ở `src/graphics/themes.ts` và `fastgraph.js` đặt ở `src/drivers/{geo,scene,tikz}-themes.ts`. |
| **`src/types/`** | Chỉ tồn tại ở **`fastgeo.js`** và **`fastcalc.js`**. `fastgraph.js` đặt ở `src/core/types.ts` + `src/drivers/scene-types.ts`; `faststat.js` đặt ở `src/core/types.ts` + `src/themes/types.ts`. |

---

### 1.6. `tests/` và `tests/runtime/`

| Thư mục con trong `tests/` | `fastgeo.js` | `fastcalc.js` | `fastgraph.js` | `faststat.js` |
| :--- | :---: | :---: | :---: | :---: |
| **`unit/`** | ✅ | ✅ | ✅ | ✅ |
| **`types/`** | ✅ | ✅ | ✅ | ✅ |
| **`runtime/`** | ✅ *(1 file)* | ✅ *(4 file + `browser/`)* | ✅ *(1 file)* | ✅ *(thư mục `ssr/`)* |
| **`browser/` (cấp 1)** | ❌ | ❌ *(đặt trong `runtime/browser/`)* | ❌ | ✅ *(đặt ở `tests/browser/`)* |
| **`_helpers/`** | ❌ | ✅ | ❌ | ❌ |
| **`property/`** | ❌ | ✅ | ✅ | ❌ |
| **`parity/`** | ❌ | ✅ | ❌ | ❌ |

> **Điểm lệch nghiêm trọng nhất ở `tests/`:** Cùng là test Playwright (`playwright.config.ts`), nhưng **`fastcalc.js`** đặt ở `tests/runtime/browser/`, còn **`faststat.js`** lại đặt ở `tests/browser/`.

---

## 2. Danh sách Các Điểm Cần Thống nhất Ngay để Đạt Đồng bộ Tuyệt đối

1. **Sửa lỗi lồng `src/drivers/drivers/` ở `fastgeo.js`:** Đổi `src/drivers/drivers/` → `src/drivers/renderers/` hoặc đưa các file ra trực tiếp `src/drivers/` (không để `drivers/drivers/`).
2. **Thống nhất vị trí `browser/` trong `tests/`:** Đưa `fastcalc.js/tests/runtime/browser/` ra `fastcalc.js/tests/browser/` (cập nhật `playwright.config.ts`) để khớp 100% với `faststat.js/tests/browser/`.
3. **Thống nhất cấu trúc `examples/`:**
   - Đổi `fastcalc.js/examples/00-node-scripts/` → `01-node-scripts/` (hoặc gom vào `examples/scripts/` / đánh số tiếp `10-node-scripts/`), để mọi dự án đều bắt đầu từ `01-`.
   - Thêm `_shared/` (hoặc quy ước rõ chỉ có khi dùng chung) cho `fastgraph.js/examples/`.
   - Với `fastgeo.js/examples/`: nếu giữ quy chuẩn mọi dự án đều có `apps/` hoặc chỉ có `apps/` khi có framework app (Next.js/Vite), cần ghi rõ quy tắc trong `verify-structure.mjs` (hoặc đưa `01-imo-2009-2010/` thành `01-imo-diagrams/` và tạo `apps/README.md` nếu muốn hiện diện đồng đều).
4. **Dọn `docs/.vitepress/` ở `fastgraph.js`:** Khi đã có `docs-portal/` ở gốc, cân nhắc bỏ `.vitepress/` cục bộ trong `fastgraph.js/docs/` (hoặc đồng bộ tất cả dự án đều có `docs/reference/`).
5. **Dọn thư mục gốc `d:\0. Web Development\`:** Gom 8 file `.md` báo cáo/kế hoạch ở gốc vào một thư mục `docs-meta/` hoặc `plans/` ở cấp workspace để thư mục gốc gọn sạch.
6. **Thêm `scripts/` cho `fastgraph.js`:** Bổ sung `scripts/check-cycles.mjs` (hoặc script verify) để 4/4 dự án đều có thư mục `scripts/`.
