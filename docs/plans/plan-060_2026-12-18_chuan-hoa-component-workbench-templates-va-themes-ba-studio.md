# Kế hoạch: Chuẩn hóa Unified Component Workbench (`@webdocs/studio-shell`), 28 Templates Tree & 4 Canonical Themes trên 3 Studio (`plan-060`)

- **Ngày lập:** 2026-12-18
- **Trạng thái:** ✅ Hoàn thành *(5/5 Giai đoạn)*
- **Phạm vi:** `js-interface-packages/studio-shell`, `remotion-studio`, `slidekit-studio`, `mdx-book-studio`, `scripts/verify-interface-symmetry.mjs`, [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md).
- **Tiền nhiệm (Trước đó):** [rev-066](../reviews/rev-066_2026-12-18_danh-gia-bat-nhat-templates-themes-va-ui-component-ba-studio.md) · [plan-057](plan-057_2026-12-18_dong-bo-ui-web-app-studio-shell-ba-studio-js-interface.md) · [plan-059](plan-059_2026-12-18_chuan-hoa-typography-va-mo-rong-wave-4-domain-visuals.md)
- **Kế nhiệm (Tiếp theo):** [rev-068](../reviews/rev-068_2026-12-18_hau-kiem-component-workbench-templates-themes-plan-060.md) *(Hậu kiểm xác nhận 16/16 cổng CI PASS)*

---

## 1. Bối cảnh & Mục tiêu

Theo đánh giá tại [rev-066](../reviews/rev-066_2026-12-18_danh-gia-bat-nhat-templates-themes-va-ui-component-ba-studio.md), dù `plan-057` đã lắp chung lớp vỏ `@webdocs/studio-shell`, phần ruột bên trong cả 3 app vẫn tồn tại 3 nhóm bất nhất nghiêm trọng:

1. **Giao diện khi mở vào một Component khác nhau hoàn toàn:** `remotion-studio` dùng `ShowcaseCard` + `FocusStageView`, `slidekit-studio` dùng Master-Detail `DomainCatalogStudio` (nhét textarea JSON xuống dưới) + `PrimitivesLabStudio` khác hẳn + `layouts/compute/core` chỉ hiện text tĩnh; `mdx-book-studio` dùng Stage đơn cột không có `Prev/Next` và không chỉnh được Props.
2. **28 Templates không đồng nhất:** `slidekit` & `mdx-book` tổ chức theo `28 mục đích × 4 theme`, trong khi `remotion` vẫn chạy trên `SHOWCASE_ITEMS` phẳng (`libraryId === 'templates'`).
3. **4 Canonical Themes (`editorial`, `modern`, `blueprint`, `chalkboard`) bị chồng chéo:** `remotion` có thêm thanh `dark | light | paper | high-contrast` trong `FocusStageView`; `slidekit` vẫn suy diễn từ `academic-editorial` / `obsidian-kinetic` / `blueprint-studio` và lặp lại 4 nút theme bên trong `DomainCatalogStudio`; `mdx-book` dùng lẫn `BookStyleProvider` và `BookThemeProvider`, còn nhiều chỗ hardcode `40` thay vì `48`.

**Mục tiêu của `plan-060`:**
- Xây dựng **`StudioComponentWorkbench` + `StudioTemplateWorkbench`** dùng chung trong `@webdocs/studio-shell` để mọi màn hình xem/chỉnh Component (`domains`, `primitives`, `layouts`, `compute`, `core`) và Templates trên cả 3 studio có **cùng 1 bố cục, 1 luồng điều hướng, 1 Inspector Drawer thống nhất**, chỉ khác phần slot `mediaControls` đặc thù medium.
- Thống nhất **duy nhất 4 `CanonicalThemeId`** (`editorial`, `modern`, `blueprint`, `chalkboard`) điều khiển từ Topbar `@webdocs/studio-shell` cho cả Templates và Components trên cả 3 studio.
- Đồng bộ động số liệu **`48` Canonical Domain Visuals** (`DOMAIN_CATALOG_METADATA.length`) trên toàn bộ UI Overview, Sidebar và Chips.

---

## 2. Kiến trúc Chuẩn Hóa Đích

### 2.1. `StudioComponentWorkbench` trong `@webdocs/studio-shell`

| Khu vực UI | Chuẩn thống nhất trên cả 3 Studio | Phần đặc thù Medium (`mediaControls` / `renderStage`) |
| --- | --- | --- |
| **Thanh Filter (`StudioFilterRibbon`)** | Tìm kiếm + Chip môn học/nhóm + Lọc gói `fast*` + Chuyển chế độ `Gallery Grid` / `Stage Focus` | — |
| **Header Chi tiết Component** | Breadcrumb · `← Danh sách` · Tên component (`Slide*`/`Video*`/`Book*`) + mô tả · **`Prev` / `Next`** · Nút `Copy Snippet` · Nút `Inspector` | `mediaControls`: Remotion (`Player / Static`, `16:9 · 9:16 · 4:5 · 1:1`, Frame scrubber); SlideKit (`animateOnStep`, `Step 1..6`); MDX-Book (`Web · Tablet · Mobile · A4`) |
| **Stage Trung tâm** | Khung preview sạch, tự nhận **`activeThemeId` (`editorial | modern | blueprint | chalkboard`)** từ Topbar — **0 thanh đổi theme trùng lặp trong stage** | `renderStage(item, props, themeId)` |
| **Inspector Drawer Phải (`StudioInspectorDrawer`)** | Mở thống nhất cho cả 5 ngăn (`domains`, `primitives`, `layouts`, `compute`, `core`) với **3 tab chuẩn**: `Props` (Live Editor) · `Usage` (JSX/MDX) · `Schema / API` | — |

### 2.2. Thống nhất `28 Templates Tree` & `4 Canonical Themes`

- **`remotion-studio`:** Nhóm 28 `Video*Scene` theo `CANONICAL_TEMPLATE_PURPOSES` (`5` nhóm × `28` mục đích × `4` theme), khi chọn Template mở thẳng `StudioTemplateWorkbench` (Player + Props + Code) thay vì ép đi qua lưới Gallery phẳng.
- **`slidekit-studio`:** Map 1-1 `academic-editorial → editorial`, `obsidian-kinetic → modern`, `blueprint-studio → blueprint`, bổ sung preset/wrapper `chalkboard` (nền bảng phấn xanh lục `#14221b` + tokens `SLIDE_CORE_TOKENS.chalkboard`) để Topbar đổi mượt 4/4 `CanonicalThemeId` trên mọi template.
- **`mdx-book-studio`:** Hợp nhất `BookStyleProvider` và `BookThemeProvider` nhận chung `activeThemeId` từ Topbar (giữ `paperTheme` riêng cho phần đọc 7 bộ sách mẫu ở `Examples`).

---

## 3. Lộ trình Triển khai (5 Giai đoạn)

### Giai đoạn 1 — Mở rộng `@webdocs/studio-shell` (`StudioComponentWorkbench` & `StudioInspectorDrawer` 3 Tab)
- [x] **1.1. Thiết kế & cài đặt `StudioComponentWorkbench` và `StudioTemplateWorkbench`:**
  - Thêm `js-interface-packages/studio-shell/src/components/StudioComponentWorkbench.tsx` (hỗ trợ chế độ `grid | stage`, header `Prev / Next`, slot `mediaControls`, nút `Copy Snippet` & mở Inspector) và `StudioTemplateWorkbench.tsx`.
  - Nâng cấp `StudioInspectorDrawer.tsx` hỗ trợ 3 tab chuẩn (`props`, `usage`, `schema`, giữ tương thích ngược `'code'`) kèm `schemaRows` / `schemaPanel`.
  - Bổ sung CSS chuẩn hóa trong `styles/studio-shell.css` (`ws-workbench*`, `ws-schema*`).
- [x] **1.2. Export & Unit Tests cho `@webdocs/studio-shell`:**
  - Export các component & type mới tại `src/index.ts` và `src/types.ts`.
  - Viết unit test trong `tests/studio-shell.test.ts` kiểm tra SSR `StudioComponentWorkbench` (`grid` & `stage`), `StudioTemplateWorkbench`, `StudioInspectorDrawer` (`schema` tab).
  - Chạy `npm.cmd run lint`, `npm.cmd run build` & `npm.cmd test` tại `@webdocs/studio-shell` (**4/4 PASS**).

### Giai đoạn 2 — Chuẩn hóa `remotion-studio` (Templates Tree 28×4, Xóa Theme Kép, Workbench Thống nhất)
- [x] **2.1. Thống nhất Theme & Xóa thanh `dark/light/paper/high-contrast` trùng lặp:**
  - Thay `previewTheme: ShowcaseThemeId` trong `FocusStageView.tsx` & `App.tsx` bằng ánh xạ trực tiếp từ `canonicalTheme` (`editorial`, `modern`, `blueprint`, `chalkboard`) trên Topbar `@webdocs/studio-shell`, gỡ hoàn toàn nhóm nút `dark/light/paper/high-contrast` trùng lặp khỏi `FocusStageView.tsx`.
- [x] **2.2. Nâng cấp `Templates` & Component Detail lên `StudioComponentWorkbench`:**
  - Tổ chức `templateGroups` theo đúng `CANONICAL_TEMPLATE_PURPOSES` (`5` nhóm × `28` mục đích × `4` theme), mở thẳng `StudioTemplateWorkbench` khi chọn Template từ Sidebar.
  - Chuẩn hóa màn hình chi tiết Component trong `App.tsx` dùng `StudioComponentWorkbench` (`grid | stage`, `Prev / Next`, `mediaControls`, `Copy Snippet`, `Inspector`) + Inspector Drawer `3` tab (`Props`, `Usage`, `Schema`); cập nhật Overview `40 / 40 → 48 / 48`.
  - Verify `tsc --noEmit`, `vitest run` (`22` files, **197/197 PASS**) & `vite build` (`10.49s`).

### Giai đoạn 3 — Chuẩn hóa `slidekit-studio` (4/4 Canonical Themes, Mở Workbench cho Cả 5 Ngăn)
- [x] **3.1. Bổ sung hỗ trợ `chalkboard` & ánh xạ chuẩn 4/4 `CanonicalThemeId` ở Templates:**
  - Cập nhật `CatalogApp.tsx` để Topbar đổi trực tiếp `editorial | modern | blueprint | chalkboard` không bị suy diễn ngược, tổ chức `templateGroups` đủ `4` theme swatches trên mỗi `28` mục đích và mở trong `StudioTemplateWorkbench`.
- [x] **3.2. Thay `DomainCatalogStudio` & `PrimitivesLab` rời rạc bằng `StudioComponentWorkbench`:**
  - Đưa cả `domains` (`48 + 7`), `primitives` (`36`), `layouts` (`5`), `compute` (`2`), `core` (`4`) vào `StudioComponentWorkbench` + `StudioInspectorDrawer` (`Props`, `Usage`, `Schema`), mở khóa `inspectorOpen` cho mọi pillar; cập nhật Overview `40 + 7 → 48 + 7`.
  - Verify `tsc --noEmit`, `npm.cmd test` (`20` files, **127/127 PASS**), `verify:geometry` (`3/3` PASS) & `vite build` (`8.14s`).

### Giai đoạn 4 — Chuẩn hóa `mdx-book-studio` (Workbench + Prev/Next + Live Props + Số đếm 48)
- [x] **4.1. Đưa 5 ngăn Components (`domains`, `primitives`, `layouts`, `compute`, `core`) vào `StudioComponentWorkbench`:**
  - Thay phần render đơn cột/text tĩnh trong `BookStudioApp.tsx` bằng `StudioComponentWorkbench` thống nhất: có `Gallery Grid / Stage`, `Prev / Next`, bộ chọn viewport `Web | Tablet | Mobile | A4`, Live Props JSON Editor trong Inspector Drawer `3` tab (`Props`, `Usage`, `Schema`), và nút Copy `<DomainFigure>` MDX.
  - Đồng bộ `SUBJECT_CHIPS` & `CORE_SPECS` dùng động `DOMAIN_CATALOG_METADATA.length` (`48`: `math: 12`, `charts: 13`, `physics: 10`, `chemistry: 10`, `code: 3`).
- [x] **4.2. Thống nhất Theme Context cho Templates & Components:**
  - Gắn `resolvedCanonicalTheme` từ Topbar trực tiếp vào cả `BookThemeProvider` & `BookStyleProvider` cho `Templates` (`StudioTemplateWorkbench`) và `Components` (giữ `paperTheme` độc lập cho phần đọc 7 bộ sách mẫu ở `Examples`).
  - Verify `tsc --noEmit`, `vitest run` (`2` files, **4/4 PASS**), `verify:geometry` (`3/3` PASS) & `vite build` (`3.22s`).

### Giai đoạn 5 — Khóa CI Đối xứng UI (`Mục 19`), Tài liệu & Hậu kiểm (`rev-068`)
- [x] **5.1. Nâng cấp `scripts/verify-interface-symmetry.mjs` (thêm Mục 19):**
  - Kiểm tra cả 3 studio sử dụng `StudioComponentWorkbench` + `StudioTemplateWorkbench` từ `@webdocs/studio-shell`, không còn hardcode `40 / 40` hay `40 + 7` trong UI Overview/Chips, và `FocusStageView` không còn thanh theme trùng lặp `high-contrast` (`19/19` Mục PASS).
- [x] **5.2. Chạy `npm.cmd run verify:ecosystem:browser` & xuất hậu kiểm `rev-068`:**
  - Chạy toàn bộ cổng kiểm định hệ sinh thái (**16/16 PASS**, `3m49s`, exit code `0`).
  - Cập nhật [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md#L193), xuất [rev-068](../reviews/rev-068_2026-12-18_hau-kiem-component-workbench-templates-themes-plan-060.md), đánh dấu hoàn thành `plan-060` và đồng bộ [docs/plans/README.md](README.md).
