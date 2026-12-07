# Đánh giá Trung thực & Khoa học Cấu trúc Thư mục các Dự án

Báo cáo này thực hiện kiểm toán độc lập (audit) hiện trạng thực tế của 4 dự án con (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`) sau các đợt chuẩn hóa vừa qua. Mục tiêu là chỉ ra **thẳng thắn, chính xác và có bằng chứng** các điểm còn rải rác, thiếu nhất quán và chưa đồng bộ giữa 4 kho mã nguồn.

---

## 1. Kết luận Tổng quan

Dù đã có bước tiến ở cấp gốc (`.gitignore`, `README.md`, `LICENSE`, `CHANGELOG.md`, `llms.txt`, `.github/workflows/`, `package.json` script aliases), **cấu trúc thực tế của 4 dự án hiện tại mới đạt mức đồng bộ bề mặt (~60–65%)**. Khi đi sâu vào từng thư mục con (`api/`, `docs/`, `examples/`, `src/`, `tests/`, `scripts/`) và hệ thống công cụ, vẫn tồn tại **5 nhóm bất nhất lớn** và nhiều **tệp rải rác** chưa được xử lý triệt để.

---

## 2. Phân tích Chi tiết Các Điểm Rải rác & Bất nhất

### 2.1. Cấp gốc (Root-level Sprawl & Tooling Fragmentation)

| Hạng mục | `fastgeo.js` | `fastcalc.js` | `fastgraph.js` | `faststat.js` | Đánh giá |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Package Manager** | Không có lockfile | `pnpm-lock.yaml` | `package-lock.json` | `package-lock.json` | **Chưa thống nhất** (`pnpm` vs `npm` vs không lock) |
| **Linter / Formatter** | `scripts/lint-boundary.js` | `biome.json` | `eslint.config.js` | `eslint.config.js` | **Phân mảnh 3 công cụ khác nhau** |
| **Cấu hình `tsconfig*`** | Không có | `tsconfig.json`, `tsconfig.type-tests.json` | `tsconfig.json` | `tsconfig.json`, `tsconfig.build.json` | **Tên & số lượng file không đồng nhất** |
| **Tài liệu di trú** | Không có | `MIGRATION.md` | Không có | `MIGRATION.md` | **Chỉ có ở 2/4 dự án** |
| **Tài liệu quy trình** | `design/`, `reviews/` | Không có | Không có | Không có | **Chỉ còn sót ở `fastgeo.js`** |
| **Docs Engine** | Không có | `typedoc.json` | `.vitepress/` | Không có | **3 dự án dùng 3 cách khác nhau** |
| **Bundle size check** | Không có `.size-limit.json` | `.size-limit.json` | `.size-limit.json` | `.size-limit.json` | **`fastgeo.js` thiếu kiểm soát size** |

> **Lưu ý về tệp sinh tự động:** `fastcalc.js` vẫn xuất hiện `.test-dist/` và `coverage/` ở gốc sau khi chạy `pnpm test` / `vitest` (dù đã nằm trong `.gitignore`).

---

### 2.2. Thư mục `examples/` — Nơi có nhiều file rải rác nhất

Đây là thư mục **thiếu đồng nhất nghiêm trọng nhất** trong toàn bộ 4 dự án:

1. **`fastcalc.js/examples/` (19 mục — Trộn lẫn 4 kiểu tổ chức):**
   - Nhóm đánh số: `01-themes-gallery/` … `09-integral-and-area/`
   - **5 tệp rải rác trực tiếp ở gốc `examples/`:** `calculus-complete.mjs`, `graphics-3d-and-layers.mjs`, `node-workflow.mjs`, `theme-showcase.mjs`, `index.html`
   - Nhóm app không đánh số: `nextjs-ssr/`, `vite-canvas-renderer/`, `vite-showcase/`, `vite-svg-renderer/`
2. **`faststat.js/examples/` (17 mục — Trộn lẫn ví dụ đánh số, app, script & `node_modules`):**
   - Nhóm đánh số: `01-quickstart-cli/` … `09-themes-svg-canvas-gallery/`
   - Nhóm không đánh số: `nextjs-ssr/`, `node-headless-svg/`, `vite-canvas-interactive/`
   - Tệp/thư mục hạ tầng nằm chung cấp: `_shared/`, `scripts/`, `tsconfig.base.json`, `node_modules/`
3. **`fastgraph.js/examples/` (7 mục — Lỗi đánh số trùng lặp):**
   - Có **hai thư mục cùng mang số `05-`**: `05-tikz-drawing-gallery/` và `05-visual-drivers-gallery/`.
4. **`fastgeo.js/examples/` (8 mục — Không phân thư mục con):**
   - Toàn bộ 5 file HTML (`index.html`, `imo-2009-p2.html`, `imo-2009-p4.html`, `imo-2010-p2.html`, `imo-2010-p4.html`) và `fastgeo.bundle.js` nằm trực tiếp ở gốc `examples/` thay vì gom vào thư mục con theo từng bài hoặc `01-...`.

---

### 2.3. Thư mục `api/`, `plans/`, `design/`, `reviews/`

- **`api/` có tới 3 quy ước đặt tên khác nhau:**
  - Chuẩn `api-NNN_YYYY-MM-DD_<slug>.md`: `fastcalc.js` (1 file), `faststat.js` (2 file).
  - Hỗn hợp: `fastgeo.js` có `api-001_2026-11-24_fastgeo-api-reference.md` **nhưng** file thứ 2 lại là `fastgeo_js_ts_api_reference.md` (không đánh số, không ngày, dùng gạch dưới).
  - Không theo chuẩn nào: `fastgraph.js` dùng `API_SPECIFICATION.md` và `fastgraph_js_ts_api_reference_v2_0_0.md`.
- **`design/` & `reviews/` (`fastgeo.js`):**
  - Chỉ tồn tại ở `fastgeo.js`, và chính 2 file bên trong cũng đặt tên lệch nhau: `design_001_...` (gạch dưới) vs `rev-001_...` (gạch ngang).

---

### 2.4. Thư mục `docs/` — Ba mô hình hoàn toàn khác nhau

- **`fastgraph.js/docs/` & `faststat.js/docs/`:** Cùng dùng bộ 8 bài đánh số `01-...` đến `08-...`, nhưng tên bài `06` và `08` vẫn khác nhau (`06-theming-lifecycle-extensibility.md` vs `06-extensibility-plugins.md`; `08-performance-ssr-migration.md` vs `08-performance-security-ssr.md`).
- **`fastcalc.js/docs/`:** Dùng cấu trúc phân cấp `README.md` + `guides/renderers.md` + `reference/` (TypeDoc), **không có** bộ 8 bài `01-`..`08-`.
- **`fastgeo.js/docs/`:** Mới có 3 bài (`01`, `02`, `05`) và chứa 1 file dữ liệu JSON (`ADAPTER_MAP.json`) nằm lẫn cùng cấp với các file Markdown.

---

### 2.5. Thư mục `src/` — Lệch chuẩn đặt tên tầng & vị trí kiểu dữ liệu

- **Tầng kết xuất (Output/Rendering Layer) có 3 tên gọi:**
  - `fastgeo.js`: `src/draw/`
  - `fastcalc.js`: `src/renderers/`
  - `fastgraph.js` & `faststat.js`: `src/drivers/`
- **Vị trí khai báo Type (`types`):**
  - `fastcalc.js`: gom vào `src/types/` (4 file).
  - `fastgeo.js`: đặt 1 file `src/types.d.ts` ở gốc `src/`.
  - `fastgraph.js` & `faststat.js`: đặt phân tán trong từng module (`core/`, `ir/`...).
- **Lớp bọc chuyển tiếp ở `fastgeo.js`:**
  - `src/errors/index.js` hiện chỉ là file re-export từ `src/core/errors.js` (tức logic lỗi vẫn nằm trong `core/` thay vì chuyển hẳn sang `errors/`).

---

### 2.6. Thư mục `tests/` & `scripts/`

- **`fastcalc.js/tests/`:** Có tệp `harness.mjs` nằm lẻ ở gốc `tests/` (không đặt trong `tests/_helpers/` hay `tests/fixtures/`). Dùng tên `runtime/` cho test SSR/exports, trong khi có `playwright.config.ts` ở gốc nhưng không có `tests/browser/`.
- **`faststat.js/tests/`:** Tách `browser/` và `ssr/` ở cấp 1 của `tests/` (khác với `runtime/` của `fastcalc.js` và `fastgraph.js`).
- **`fastgeo.js/tests/`:** Dùng `integration/` (khác với `runtime/` / `ssr/` của 3 dự án kia) và chưa có `tests/types/`.
- **`scripts/`:** Chỉ `fastgeo.js` (4 file) và `fastcalc.js` (5 file) đặt ở gốc; `faststat.js` đặt `scripts/` bên trong `examples/scripts/`; `fastgraph.js` không có `scripts/`.

---

## 3. Bảng Chấm điểm Mức độ Đồng nhất Hiện tại (Thang 10)

| Tiêu chí | Điểm | Giải trình ngắn gọn |
| :--- | :---: | :--- |
| **1. Tệp gốc tối thiểu** (`README`, `LICENSE`, `CHANGELOG`, `.gitignore`, `llms.txt`, `.github`) | **8.5 / 10** | Đã có đủ ở cả 4 repo; chỉ còn lệch ở `MIGRATION.md`, `.size-limit.json`, `tsconfig.*` |
| **2. Công cụ & CI/PM** (`pnpm` vs `npm`, `biome` vs `eslint`) | **4.5 / 10** | Vẫn song song `pnpm`/`npm` và `biome`/`eslint`/`lint-boundary.js` |
| **3. Tài liệu (`docs/`, `api/`, `plans/`)** | **5.5 / 10** | `plans/` đồng nhất; nhưng `api/` có 3 kiểu tên và `docs/` có 3 cấu trúc khác nhau |
| **4. Kiến trúc `src/`** | **7.5 / 10** | Đều tách module tốt, nhưng lệch ở `draw/` vs `renderers/` vs `drivers/` và `types` |
| **5. Tổ chức `tests/`** | **6.5 / 10** | Có phân loại rõ, nhưng lệch giữa `integration/` vs `runtime/` vs `ssr/`+`browser/`, và `harness.mjs` nằm lẻ |
| **6. Tổ chức `examples/`** | **3.5 / 10** | Kém đồng nhất nhất: file `.mjs`/`.html` rải rác ở gốc `examples/`, trùng số `05-`, lẫn `node_modules/` & `scripts/` |
| **Trung bình toàn hệ thống** | **6.0 / 10** | **Đạt mức ổn định để chạy/build, nhưng chưa đạt chuẩn đồng bộ kiến trúc sâu** |

---

## 4. Khuyến nghị Hành động để Đạt Chuẩn 9.5+/10

Nếu mục tiêu là **xóa bỏ triệt để tình trạng file rải rác và bất nhất**, cần thực hiện đợt chuẩn hóa sâu (Refactor Phase) tập trung vào 5 điểm sau:

1. **Dọn sạch `examples/` trên cả 4 dự án:**
   - `fastcalc.js/examples/`: Gom 4 file `.mjs` + `index.html` ở gốc vào `00-scripts/` (hoặc từng thư mục con `10-...`) và chuyển 4 app `nextjs-ssr/`, `vite-*` vào `apps/` hoặc đánh số tiếp `10-`..`13-`.
   - `fastgraph.js/examples/`: Đổi `05-visual-drivers-gallery/` → `06-visual-drivers-gallery/`.
   - `faststat.js/examples/`: Gom các app `nextjs-ssr/`, `node-headless-svg/`, `vite-canvas-interactive/` vào quy chuẩn đánh số `10-`..`12-` hoặc `apps/`.
   - `fastgeo.js/examples/`: Gom các trang IMO vào `01-imo-2009-2010/` hoặc giữ `index.html` làm cổng vào duy nhất ở gốc `examples/` và đưa các bài toán vào `problems/`.
2. **Chuẩn hóa `api/` và `design/`/`reviews/`:**
   - Đổi tên file trong `fastgraph.js/api/` (`api-001_...`, `api-002_...`) và `fastgeo.js/api/` (`api-002_...`).
   - Di chuyển `fastgeo.js/design/` và `fastgeo.js/reviews/` vào `plans/design/` và `plans/reviews/` (hoặc `docs/internal/`) để cấp gốc không bị phình bởi thư mục đặc thù của riêng 1 repo.
3. **Thống nhất 1 Package Manager & 1 Linter thực sự:**
   - Chốt **1** công cụ duy nhất (ví dụ `pnpm` + `biome` hoặc `npm` + `eslint`) và chuyển đổi cấu hình ở các repo còn lại thay vì giữ song song.
4. **Chuẩn hóa `tests/`:**
   - Đưa `fastcalc.js/tests/harness.mjs` vào `tests/_helpers/harness.mjs`.
   - Thống nhất dùng `tests/runtime/` (cho Node/SSR) và `tests/browser/` (cho Playwright) trên các repo có kiểm thử môi trường.
5. **Chuẩn hóa `docs/`:**
   - Đưa `fastgeo.js/docs/ADAPTER_MAP.json` vào `docs/reference/adapter-map.json` (tương đồng với `fastcalc.js/docs/reference/`).
   - Đồng bộ bộ 8 bài `01-`..`08-` cho cả `fastcalc.js` và `fastgeo.js`.
