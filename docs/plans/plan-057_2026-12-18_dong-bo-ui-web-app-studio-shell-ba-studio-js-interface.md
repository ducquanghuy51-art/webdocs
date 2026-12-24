# Kế hoạch: Đồng bộ Giao diện Web App 3 Studio (`@webdocs/studio-shell`) theo Chuẩn `JSAtlas` (`plan-057`)

- **Ngày lập:** 2026-12-18
- **Trạng thái:** ✅ Hoàn thành *(5/5 Giai đoạn · Hậu kiểm tại [rev-063](../reviews/rev-063_2026-12-18_hau-kiem-dong-bo-ui-studio-shell-plan-057.md))*
- **Phạm vi:** `@webdocs/studio-shell` *(gói lõi mới)*, `mdx-book-studio/src/app/`, `slidekit-studio/src/app/`, `remotion-studio/src/app/`, `scripts/verify-interface-symmetry.mjs`, `scripts/verify-ecosystem-ci.mjs`.
- **Tiền nhiệm (Trước đó):** [rev-062](../reviews/rev-062_2026-12-18_danh-gia-va-de-xuat-dong-bo-ui-web-app-ba-studio-js-interface.md) · [design-002](../design/design-002_2026-12-18_prototype-jsinterface-studio-shell.html) · [rev-057](../reviews/rev-057_2026-12-17_tai-danh-gia-doi-chieu-component-sau-plan-051-052-053.md) · [plan-055](plan-055_2026-12-17_showcase-catalog-component-mien-cho-slidekit-va-mdx-book.md)
- **Kế nhiệm (Tiếp theo):** [rev-063](../reviews/rev-063_2026-12-18_hau-kiem-dong-bo-ui-studio-shell-plan-057.md) *(Hậu kiểm GĐ 5)*

---

## 1. Mục tiêu & Nguyên tắc Kiến trúc Bất biến

1. **Đồng bộ tối đa vỏ Web App 3 studio theo mô hình `JSAtlas`:**
   - Dùng chung **1 gói lõi `@webdocs/studio-shell`**, cùng bố cục Workbench 3 vùng (`Sidebar` + `TopBar` + `Main Stage` + `Inspector`), cùng ngôn ngữ thị giác giao thoa Editorial-Zinc của `SlideKit` + Dark/Light Shell của `JSAtlas` + phân cấp 6 ngăn & `FilterRibbon` của `Remotion`.
   - Thống nhất 100% từ điển **4 trụ cột + 1 nhóm Lab**: `Tổng quan Studio` · `Examples` · `Templates (28)` *(Mục đích × 4 Phong cách kèm swatch)* · `Components` *(`Domains`, `Primitives`, `Layouts`, `Compute`, `Core`)* · `Studio Lab`.
   - Gắn `StudioSwitcher` liên thông trực tiếp `Remotion (:3100)` ↔ `SlideKit (:3101)` ↔ `MDX-Book (:3102)` ↔ `JSAtlas`.
2. **Scoped CSS không xung đột (`Zero Global Reset`):**
   - `@webdocs/studio-shell` xuất CSS có tiền tố `.ws-*` và biến `--ws-*`, **tuyệt đối không dùng Tailwind Preflight toàn cục** trong `mdx-book-studio`, nhằm **bảo toàn 100% typography và giao diện của 7 bộ sách mẫu gốc** (`block-samples`, `calculus-intro`, `calculus-models`, `derivative`, `derivative-showcase`, `modern-sample`, `notebook-sample`) cùng `BookPage`, `BookLessonView`, `BookToc`, `paged.css` và chế độ `"Theo sách"`.
3. **1 Lõi `js-compute` chung — 3 Thiết kế Đặc thù riêng:**
   - Giữ nguyên tách biệt 3 tầng: `js-compute-packages` (Tầng 1) → `@webdocs/scene-renderer` + `@webdocs/domain-visuals` (Tầng 2) → thiết kế đặc thù Ngăn 6 (`video/` | `slide/` | `book/`) + `Studio Lab` của từng studio (Tầng 3).

---

## 2. Lộ trình 5 Giai đoạn Triển khai

### Giai đoạn 1 — Khởi tạo Gói Lõi Vỏ `@webdocs/studio-shell` ✅ *(2026-12-18)*
- [x] **1.1. Thiết lập cấu trúc gói `js-interface-packages/studio-shell/`:**
  - Tạo `package.json` (`@webdocs/studio-shell`, exports `.` và `./styles.css`), `tsconfig.json`, `tsconfig.build.json`.
  - Tạo `src/styles/studio-shell.css` dùng CSS thuần có phạm vi `.ws-*` & biến `--ws-*` (hỗ trợ cả Light Editorial-Zinc và `.ws-dark` giống `JSAtlas`, không rò rỉ style ra ruột sách/slide/video).
- [x] **1.2. Xây dựng bộ component khung vỏ dùng chung (`src/components/`):**
  - `StudioShellLayout`, `StudioSwitcher` (`:3100/:3101/:3102` + `JSAtlas`), `StudioSidebar` (4 trụ cột + `Dev Mode` + `AGENTS.md`), `StudioTopBar` + `StudioThemeSwatches`, `StudioFilterRibbon`, `StudioInspectorDrawer`, `StudioCommandSearch` (`Ctrl+K`), `AgentsDocModal`, `StudioIcons`.
- [x] **1.3. Viết unit tests & kiểm chứng gói lõi:**
  - Tạo `tests/studio-shell.test.ts`; chạy `npm.cmd run lint`, `npm.cmd run build`, `npm.cmd run test` đạt **3/3 PASS** (`fail 0`).

### Giai đoạn 2 — Tái sinh Vỏ Web App `mdx-book-studio` *(Ưu tiên cao nhất · Bảo toàn 100% 7 Bộ Sách Mẫu)* ✅ *(2026-12-18)*
- [x] **2.1. Chuyển `BookStudioApp.tsx` lên `@webdocs/studio-shell`:**
  - Gắn `@webdocs/studio-shell` + `@webdocs/studio-shell/styles.css` (scoped `.ws-*`); rút gọn `preview.css` không xung đột với ruột sách.
  - **Trang chủ / `Examples`:** lưới **Book Cover Cards** đọc từ `/api/library` cho 7 bộ sách mẫu (`block-samples`, `calculus-intro`, `calculus-models`, `derivative`, `derivative-showcase`, `modern-sample`, `notebook-sample`).
  - **Khi đọc sách/bài (`/books/:book` & `/books/:book/:lesson`):** giữ nguyên 100% `BookPage`, `BookLessonView`, `BookToc`, `BookLessonNav`, `BookLessonDone`, `TrialArea` và chế độ `"Theo sách"` gốc; đưa `Web / Tablet 768 / Mobile 390 / In A4 (794px)` và `4 Theme Swatches` lên TopBar.
- [x] **2.2. Nâng cấp `Templates (28)` & `Components (5 ngăn)` của `mdx-book-studio`:**
  - Tích hợp `BOOK_TEMPLATE_REGISTRY` theo cây `Mục đích → 4 Phong cách`, hiển thị đủ 5 ngăn (`Domains 40`, `Primitives 18`, `Layouts 5`, `Compute 2`, `Core` khi bật `Dev Mode`), kèm `StudioInspectorDrawer` copy `<DomainFigure>` MDX snippet và `Ctrl+K`.
- [x] **2.3. Kiểm chứng `mdx-book-studio`:**
  - Bổ sung SSR test cho `BookStudioApp`; chạy `tsc --noEmit`, `vitest run` (**4 files · 7/7 PASS**), `verify:geometry`, `vite build` (`✓ built in 3.11s`) đạt 100%.

### Giai đoạn 3 — Chuẩn hóa Vỏ Web App `slidekit-studio` lên `@webdocs/studio-shell` ✅ *(2026-12-18)*
- [x] **3.1. Ánh xạ `CatalogApp.tsx` sang `StudioShellLayout`:**
  - Gắn `@webdocs/studio-shell` + `@webdocs/studio-shell/styles.css`, chuẩn hóa từ điển 4 trụ cột (`Tổng quan Studio`, `Examples` từ `Live Deck Demo`, `Templates (28)` giữ nguyên cây `Mục đích → 4 Phong cách` kèm swatch & `PropsEditor`, `Components` đủ 5 ngăn `Domains 40+7`, `Primitives`, `Layouts 5`, `Compute 2`, `Core`, và `Studio Lab` gồm `Transitions`, `Animations`, `MDX Compiler`).
  - Giữ nguyên `?print=1` Print/PDF mode, `StagePreview`, `LiveDeckWorkspace`, `Ctrl+K` và `AgentsDocModal`.
- [x] **3.2. Kiểm chứng `slidekit-studio`:**
  - Bổ sung SSR test cho `CatalogApp`; chạy `tsc --noEmit`, `npm.cmd test` (**20 files · 127/127 PASS**), `verify:geometry`, `vite build` (`✓ built in 11.12s`) đạt 100%.

### Giai đoạn 4 — Đồng bộ Vỏ Web App `remotion-studio` lên `@webdocs/studio-shell` ✅ *(2026-12-18)*
- [x] **4.1. Tích hợp `StudioShellLayout` vào `remotion-studio/src/App.tsx`:**
  - Gắn `StudioSidebar` cố định + `StudioSwitcher` (`:3100/:3101/:3102`) + `StudioTopBar` (`4 Canonical Theme Swatches`, nút tỷ lệ `16:9`/`9:16`/`4:5`/`1:1`, Dark/Light Shell) + cây `Templates (28)` (`Mục đích → 4 Phong cách`) + cây `Components` 5 ngăn (`Domains`, `Primitives`, `Layouts`, `Compute`, `Core` khi bật `Dev Mode`).
  - Giữ trọn `FilterRibbon` đa chiều (`js-compute`, `Audience`, `Role`, `Backend`), `ShowcaseCard`/`ShowcaseListView`, `FocusStageView` và `SourceCodeDialog` (`?raw`).
- [x] **4.2. Kiểm chứng `remotion-studio`:**
  - Tạo `tests/app/studio-shell-integration.test.tsx`; chạy `tsc --noEmit`, `vitest run` (**22 files · 197/197 PASS**), `build:libs` (**9/9** `@lib/*`), `vite build` (`✓ built in 11.85s`) đạt 100%.

### Giai đoạn 5 — Khóa CI Đối xứng Vỏ 3 Studio & Hậu kiểm (`rev-063`) ✅ *(2026-12-18)*
- [x] **5.1. Nâng cấp cổng kiểm định tự động:**
  - Cập nhật `scripts/verify-interface-symmetry.mjs` (thêm **Mục 16** khóa `@webdocs/studio-shell` dist & wiring trên cả 3 studio).
  - Cập nhật `scripts/verify-ecosystem-ci.mjs` (thêm `2d/2e/2f` chạy `lint`, `build`, `test` cho `@webdocs/studio-shell`).
- [x] **5.2. Kiểm chứng toàn hệ sinh thái & đóng kế hoạch:**
  - Chạy `npm.cmd run verify:ecosystem:browser` đạt **16/16 cổng kiểm định PASS**.
  - Xuất báo cáo hậu kiểm [rev-063](../reviews/rev-063_2026-12-18_hau-kiem-dong-bo-ui-studio-shell-plan-057.md), đánh dấu hoàn thành `plan-057` và đồng bộ `docs/plans/README.md`.
