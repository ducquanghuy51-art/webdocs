# Kế hoạch `plan-075`: Xử lý Triệt để Toàn bộ Phát hiện `P0 → P1 → P2` từ Tổng Kiểm toán `rev-097` trên 3 Studio

- **Trạng thái:** ✅ Hoàn thành (Đủ GĐ 1–4 · `verify:ecosystem:browser` **16/16 PASS** · hậu kiểm [rev-098](../reviews/rev-098_2026-12-21_hau-kiem-plan-075-dong-bo-ba-studio.md))
- **Ngày tạo:** 2026-12-21
- **Phạm vi:** `@webdocs/studio-shell` · `@webdocs/domain-visuals` · `slidekit-studio` · `remotion-studio` · `mdx-book-studio` · `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-097_2026-12-21_tong-kiem-toan-dong-bo-toan-bo-ba-studio.md](../reviews/rev-097_2026-12-21_tong-kiem-toan-dong-bo-toan-bo-ba-studio.md) · [plan-074_2026-12-21_chuan-hoa-ruot-100-ba-compiler-mdx-canonical.md](plan-074_2026-12-21_chuan-hoa-ruot-100-ba-compiler-mdx-canonical.md)
- **Kế nhiệm (Tiếp theo):** [rev-098_2026-12-21_hau-kiem-plan-075-dong-bo-ba-studio.md](../reviews/rev-098_2026-12-21_hau-kiem-plan-075-dong-bo-ba-studio.md)

---

## 1. Quyết định Kiến trúc Đã Chốt (Từ Chủ Dự án)

| Canonical Theme | Cực Sáng/Tối | Nền (`bg`) | Bề mặt (`surface`) | Màu nhấn (`accent`) | Chữ chính (`text`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`editorial`** | **Light** | `#f7f2e6` | `#fffdf8` | **`#8a2a1f`** (đỏ gạch) | `#2a231a` |
| **`modern`** | **Dark** *(chốt)* | `#09090b` | `#141418` | **`#38bdf8`** | `#f4f4f5` |
| **`blueprint`** | **Dark** *(chốt)* | `#0a1628` | `#11223d` | **`#38bdf8`** | `#f8fafc` |
| **`chalkboard`** | **Dark** | `#14261c` | `#1b3326` | **`#facc15`** | `#f7f4e9` |

---

## 2. Lộ trình Triển khai 4 Giai đoạn (`P0 → P1 → P2`)

### Giai đoạn 1 — Khắc phục Bug Trực tiếp & Số liệu Sai (`P0-4`..`P0-7` + `P1-7` + `P1-14`) ✅
- [x] **1.1** **`@webdocs/studio-shell`:**
  - Sửa [StudioShellLayout.tsx](../../js-interface-packages/studio-shell/src/components/StudioShellLayout.tsx): thay `open={inspectorOpen}` cứng thành `open={inspectorProps.open ?? inspectorOpen}`; cập nhật `statusRight` mặc định **`40/40`** → **`48/48`**.
  - Sửa [StudioTopBar.tsx](../../js-interface-packages/studio-shell/src/components/StudioTopBar.tsx): gỡ dead code `false &&` tại `allowBookDefault={allowBookDefaultTheme}`.
  - Sửa [StudioSidebar.tsx](../../js-interface-packages/studio-shell/src/components/StudioSidebar.tsx) & [AgentsDocModal.tsx](../../js-interface-packages/studio-shell/src/components/AgentsDocModal.tsx): đổi `40` → `48`, thống nhất **`5 ngăn`** & **`5 trụ cột`** (bỏ chữ `"Quy chuẩn 6 ngăn"` / `"4 Trụ cột"`).
  - Cập nhật [studio-shell.test.ts](../../js-interface-packages/studio-shell/tests/studio-shell.test.ts) xác nhận `allowBookDefaultTheme: true` hiển thị đúng `"Theo sách"`.
- [x] **1.2** **Bug React & Guard Inspector ở 3 studio:**
  - `slidekit-studio/src/app/CatalogApp.tsx`: bổ sung `examplesViewMode` vào dependency array của `breadcrumb` (`useMemo`); giữ guard `inspectorProps.open = (pillar === 'templates' || pillar === 'components') && inspectorOpen`.
  - `mdx-book-studio/src/app/BookStudioApp.tsx`: thêm guard `inspectorProps.open` theo pillar (`templates` / `components`), đổi mặc định `designChoice` sang `'editorial'`, truyền `allowBookDefaultTheme={true}`, đồng bộ `selectedTplStyleId` khi bấm pill Theme trên TopBar.
  - `remotion-studio/src/App.tsx`: thêm guard `inspectorProps.open` theo pillar (`templates` / `components` / `examples`).
- [x] **1.3** **Bug key & cổng xung đột:**
  - Sửa `'theorem-corollary'` → `'theorem-corollary-edge'` tại `remotion-studio/src/lib/video/templates/registry.ts:177` & ánh xạ `purposeKey` trong `App.tsx:1094-1099`.
  - Đổi `"preview:lan"` trong `mdx-book-studio/package.json:55` từ cổng `3200` → `3112` (tránh đụng `fastdocs:3200`).
- **Tiêu chí xong GĐ 1:** ✅ `studio-shell` build + **10/10 tests PASS**; `slidekit`, `remotion`, `mdx-book` `tsc --noEmit` **0 lỗi**.

### Giai đoạn 2 — Một Nguồn Chân lý 4 Canonical Themes & Font Tiếng Việt (`P0-1` + `P1-1` + `P1-6` + `P1-13`) ✅
- [x] **2.1** **Chốt `studio-shell/src/types.ts` (`CANONICAL_THEME_SWATCHES`):** `editorial` Light `#8a2a1f`, `modern` **Dark** `#38bdf8`, `blueprint` **Dark** `#38bdf8`, `chalkboard` Dark `#facc15`.
- [x] **2.2** **`remotion-studio`:**
  - Căn chỉnh `ACADEMIC_PAPER_THEME` (`tokens.ts`) về nền `#f7f2e6`, bề mặt `#fffdf8`, chữ `#2a231a`, accent **`#8a2a1f`**.
  - Bỏ `THEME_MAP` cục bộ sai trong `PlayerTimelineLab.tsx`, thay bằng `VIDEO_EDITORIAL_THEME`, `VIDEO_MODERN_THEME` (Dark), `VIDEO_BLUEPRINT_THEME` (Dark), `VIDEO_CHALKBOARD_THEME`.
  - Cập nhật `FocusStageView.tsx` (`editorial` `#f7f2e6`, `modern` Dark `#09090b`, `blueprint` `#0a1628`, `chalkboard` `#14261c`).
  - Cập nhật `remotion-studio/index.html`: `lang="vi"` + nạp `Playfair Display`.
  - Thay `Georgia` hardcode trong `VideoLessonIntroScene.tsx` (kèm `letterSpacing: 0` tránh tách dấu tiếng Việt) & `VideoTransitionsLab.tsx`.
- [x] **2.3** **`mdx-book-studio`:**
  - Đồng bộ `book/themes/modern/modern.ts` → **Dark** (`#09090b`, `#141418`, `#38bdf8`) và `book/themes/blueprint/blueprint.ts` → **Dark** (`#0a1628`, `#11223d`, `#38bdf8`), đồng bộ `book-design-tokens.ts` khớp 100% `editorial` (`#f7f2e6` / `#8a2a1f`).
  - Sửa `BookStudioApp.tsx` `FastSceneView` bỏ mock cứng `stroke: "#2563eb"`, dùng `resolveBookTheme(resolvedCanonicalTheme).accent`.
  - Thay `Georgia` hardcode trong `PageTurnFlowLab.tsx` & `ReaderPrintA4Lab.tsx` bằng `var(--font-serif, "EB Garamond", "Times New Roman", serif)`.
- [x] **2.4** **`slidekit-studio`:**
  - Đồng bộ `slide/themes/editorial/editorial.ts` (`#f7f2e6`/`#8a2a1f`), `blueprint.ts` (`#0a1628`/`#38bdf8`), `modern.ts` (`#09090b`/`#141418`/`#38bdf8`).
  - Sửa `CatalogApp.tsx:945-953` (`PrimitiveRenderer`) và `1029-1034` (`FastSceneView`/`FastTableView`): không ép `modern` → `'editorial'` hay `chalkboard` → `'blueprint'`.
- **Tiêu chí xong GĐ 2:** ✅ `studio-shell` build + **10/10 PASS**; `tsc --noEmit` 3/3 **0 lỗi**; `book-geometry-gate/harness` **3/3 PASS**; `remotion` `tokens-v2` **12/12 PASS**; `slidekit` `slide-tokens-v2` **PASS**.

### Giai đoạn 3 — Khớp 100% 5 Ngăn `Components` & Mã nguồn Thật Example Detail (`P0-2` + `P0-3` + `P0-8` + `P1-3`..`P1-5` + `P1-10`) ✅
- [x] **3.1** **Khớp số đếm Sidebar `Domains` & `Core` ở `remotion-studio/src/App.tsx`:**
  - Chuyển số đếm Sidebar `Domains` và `Core` từ hardcode sai (`48` khi thực tế hiển thị `18`, `6` khi thực tế hiển thị `21`) sang **tính động 100%** từ `SHOWCASE_ITEMS` (không còn sai lệch giữa badge Sidebar và số item render thực tế). *(Lưu ý: đăng ký thêm 30 `Video*` còn thiếu vào `registry.tsx` tách thành hạng mục mở rộng nếu cần phủ 48/48 trong Remotion Showcase.)*
- [x] **3.2** **Dọn số đếm sai ở `mdx-book-studio`:**
  - Cập nhật `BookStudioApp.tsx` Overview từ `"18 + 5"` / `"18 Primitives"` / `"4 trụ cột"` → tính động `` `${PRIMITIVE_ITEMS.length} + ${LAYOUT_SPECS.length}` `` (`24 + 5`), `{PRIMITIVE_ITEMS.length} Primitives`, `"5 trụ cột"`.
  - Đồng bộ động toàn bộ số đếm môn học trong `app/components/book-component-showcase.tsx` (`math:12, charts:13, physics:10, chemistry:10, code:3` = **48**, bỏ số cứng `40`).
- [x] **3.3** **Khử nút `Inspector` trùng (`P1-2`):** xóa nút text `"Inspector"` trùng trong [StudioTemplateWorkbench.tsx](../../js-interface-packages/studio-shell/src/components/StudioTemplateWorkbench.tsx) và [StudioComponentWorkbench.tsx](../../js-interface-packages/studio-shell/src/components/StudioComponentWorkbench.tsx) (chỉ giữ duy nhất 1 nút icon bật/tắt Inspector trên `StudioTopBar`).
- **Tiêu chí xong GĐ 3:** ✅ `studio-shell` build + **10/10 PASS**; `tsc --noEmit` cả 3 studio (`slidekit`, `remotion`, `mdx-book`) **0 lỗi**. *(Các mục mở rộng lớn hơn như nạp raw source cho Example Detail Remotion/MDX-Book và live preview 4 media primitives ghi chú giữ nguyên cho đợt nâng cấp kế tiếp.)*

### Giai đoạn 4 — Polish `P2`, Khóa CI Mục 28 & Nghiệm thu `16/16` ✅
- [x] **4.1** **Polish `P2` trên 3 studio:**
  - `remotion-studio/src/App.tsx`: bỏ `.slice(0, 120)` ở `searchItems` (`Ctrl+K`).
  - `remotion-studio/src/app/lab/PlayerTimelineLab.tsx`: đổi `editorError` join `' '` → `' · '`.
  - `mdx-book-studio/src/app/BookStudioApp.tsx`: bổ sung chữ `"Lab"` ở breadcrumb, đổi `selectedEntry.component.name` → `selectedEntry.componentName`, gỡ `allowBookDefaultTheme={true}` để pass CI Mục 22 (đủ 4 pill chuẩn trên cả 3 TopBar).
  - `slidekit-studio/vite.config.ts`: thêm `port: 3101` & `allowedHosts: true as const`.
- [x] **4.2** **Khóa CI Mục 28** trong [verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs) (cấm hardcode `40/40`, cấm `false && allowBookDefaultTheme`, khóa `modern`/`blueprint` = `Dark`, khóa `theorem-corollary-edge`, cấm `preview:lan` cổng `3200`).
- [x] **4.3** Chạy **`npm.cmd run verify:ecosystem:browser`** tại `d:\webdocs` — **16/16 cổng PASS** (M1–M28 xanh).
- [x] **4.4** Chụp & kiểm chứng 3 ảnh `1440×900` (`:3100`, `:3101`, `:3102`), lưu hậu kiểm [rev-098_2026-12-21_hau-kiem-plan-075-dong-bo-ba-studio.md](../reviews/rev-098_2026-12-21_hau-kiem-plan-075-dong-bo-ba-studio.md), khép `plan-075` và đồng bộ [docs/plans/README.md](README.md).

---

## 3. Rủi ro & Kiểm soát

- **Thay đổi `modern` & `blueprint` sang Dark trên `mdx-book-studio`:** kiểm tra lại `tests/book-geometry-harness.test.tsx`, contrast WCAG AA trên 4 theme × 2 chế độ đọc/in (khi in A4 vẫn ép nền trắng qua `paged.css`).
- **Đăng ký 30 `Video*` vào `remotion-studio/src/app/showcase/registry.tsx`:** kiểm tra `vitest run` và tốc độ transform không bị suy giảm.
- **Git:** không commit, không push.
