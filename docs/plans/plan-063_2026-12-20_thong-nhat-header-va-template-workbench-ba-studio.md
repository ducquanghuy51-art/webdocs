# Kế hoạch: Thống nhất 100% Header (`StudioTopBar`) & Giao diện `Templates` (Pha trộn `SlideKit` Stage + `Remotion` Inspector) trên 3 Studio (`plan-063`)

- **Ngày lập:** 2026-12-20
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4)
- **Phạm vi:** `js-interface-packages/studio-shell`, `domain-visuals` (nếu cần map `purposeLabel`), `remotion-studio`, `slidekit-studio`, `mdx-book-studio`, `scripts/verify-interface-symmetry.mjs`, [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md).
- **Tiền nhiệm (Trước đó):** [rev-072](../reviews/rev-072_2026-12-20_de-xuat-giao-dien-thong-nhat-templates-va-header-ba-studio.md) · [rev-071](../reviews/rev-071_2026-12-20_hau-kiem-chuan-hoa-ruot-28-templates-plan-062.md) · [plan-062](plan-062_2026-12-20_chuan-hoa-ruot-28-templates-katex-va-domain-that-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [rev-073](../reviews/rev-073_2026-12-20_hau-kiem-thong-nhat-header-va-template-workbench-plan-063.md)

---

## 1. Quyết định Thiết kế Đã Được Chủ Dự án Duyệt

Theo phê duyệt từ [rev-072](../reviews/rev-072_2026-12-20_de-xuat-giao-dien-thong-nhat-templates-va-header-ba-studio.md):
1. **Nhãn tab Inspector bên phải (phong cách `Remotion`):** dùng **`Props & Đầu vào | Cú pháp | Schema`** rõ ràng bằng tiếng Việt.
2. **Theme Swatches trên Header:** gỡ nút `"Theo sách"` khỏi `StudioTopBar` của `mdx-book-studio`; cả 3 app dùng **đúng 4 nút** `Editorial · Modern · Blueprint · Chalkboard`. Tùy chọn `"Theo sách gốc"` (nếu cần) được đặt gọn bên trong tab `Props & Đầu vào` hoặc trang đọc sách.
3. **Media Preset trên Header (đặt duy nhất 1 lần, không lặp lại trong toolbar phụ):**
   - `Remotion Studio`: `16:9 · 9:16 · 4:5 · 1:1`
   - `SlideKit Studio`: `16:9 · 4:3` *(bổ sung mới)*
   - `MDX-Book Studio`: `Web · Tab · Mob · A4` *(rút gọn để chống cắt mép phải)*
4. **Breadcrumb cố định đúng 3 tầng trên cả 3 app:**
   - `<Studio Name> / Templates / <Purpose Label>` (vd: `Lesson Intro`).
   - Loại bỏ hoàn toàn chữ legacy (`Blueprint Studio`, `Obsidian Kinetic`, `Academic Editorial`) khỏi breadcrumb/header.
5. **Sân khấu `Templates` (phong cách `SlideKit`):**
   - Thanh tab ngay trên đầu sân khấu: **`[ Preview ] [ MDX ] [ JSX ]`** + nhãn `groupTag` + tên component `PascalCase` + badge theme hiện hành + nút **Sao chép** nhanh khi đang ở tab `MDX`/`JSX`.
   - Điều khiển đặc thù medium (`Play/Seek/Player|Static` cho Video, `Prev/Next/Transition` cho Slide, `Đọc/In A4` cho Book) đặt gọn **dưới đáy canvas**.

---

## 2. Lộ trình Triển khai (4 Giai đoạn)

### Giai đoạn 1 — Nâng cấp lõi `@webdocs/studio-shell`
- [x] **1.1. Chuẩn hóa `StudioTopBar.tsx` & `studio-shell.css` chống cắt mép:**
  - Ép `flex-wrap: nowrap; min-width: 0; overflow: hidden;` cho vùng breadcrumb bên trái (ellipsis an toàn nếu hẹp) và `flex-shrink: 0` cho nhóm theme/viewport/icon bên phải để 2 nút icon cuối (`☾/☀`, `Inspector`) không bao giờ bị thanh cuộn dọc cắt mất.
  - Gỡ mặc định prop `allowBookDefaultTheme` trên `StudioTopBar` để cả 3 app chỉ hiển thị đúng 4 nút Theme.
- [x] **1.2. Nâng cấp `StudioTemplateWorkbench.tsx` sang thanh tab `Preview / MDX / JSX` kiểu `SlideKit`:**
  - Bỏ render `mediaControls` lặp lại trên toolbar phụ.
  - Bổ sung props tùy chọn: `componentName`, `groupTag`, `mdxSnippet`, `jsxSnippet`, `stageFooter`, `activeViewTab` / `onViewTabChange`.
  - Hiển thị thanh tab `[ Preview ] [ MDX ] [ JSX ]` + nút `Sao chép` 1 chạm + khung `pre.ws-code-box` cho mã `MDX` / `JSX`.
- [x] **1.3. Nâng cấp `StudioInspectorDrawer.tsx` theo phong cách `Remotion`:**
  - Đổi nhãn 3 tab thành **`Props & Đầu vào` | `Cú pháp` | `Schema`** (giữ nguyên giá trị enum nội bộ `'props' | 'usage' | 'schema'`).
- [x] **1.4. Kiểm chứng `@webdocs/studio-shell`:**
  - Chạy `npm.cmd run build` (PASS) & `npm.cmd test` (**5/5 PASS**).

### Giai đoạn 2 — Đồng bộ Header 3 tầng & Media Preset trên cả 3 App
- [x] **2.1. `remotion-studio/src/App.tsx`:**
  - Breadcrumb khi xem `templates` → `['Remotion Studio', 'Templates', purposeLabel]` (đúng 3 tầng, không chữ thường `templates`, không nhét `VideoLessonIntroScene` vào breadcrumb).
  - Bỏ truyền `mediaControls={viewportControls}` vào `StudioTemplateWorkbench` (giữ duy nhất 1 bộ trên Header).
- [x] **2.2. `slidekit-studio/src/app/CatalogApp.tsx`:**
  - Breadcrumb khi xem `templates` → `['SlideKit Studio', 'Templates', activeSlideEntry.purposeLabel]` (bỏ hẳn tầng 4 `activeSlideEntry.styleLabel` đang rò `"Blueprint Studio"`).
  - Thêm bộ chọn Media Preset **`16:9 · 4:3`** vào `viewportControls` của `StudioShellLayout` và áp tỷ lệ khung hình vào vùng preview.
- [x] **2.3. `mdx-book-studio/src/app/BookStudioApp.tsx`:**
  - Breadcrumb khi xem `templates` → `['MDX-Book Studio', 'Templates', selectedEntry.label]` (dùng nhãn đẹp thay vì kebab-case `lesson-intro`).
  - Gỡ `allowBookDefaultTheme` khỏi `StudioShellLayout` (đúng 4 nút Theme).
  - Rút gọn nhãn `viewportControls` trên Header thành **`Web · Tab · Mob · A4`** và bỏ truyền lặp `mediaControls={viewportControls}` vào `StudioTemplateWorkbench`.
  - Verify `tsc --noEmit` cả 3 app: `REMOTION_TSC_OK`, `SLIDEKIT_TSC_OK`, `MDXBOOK_TSC_OK`.

### Giai đoạn 3 — Nối Ruột `Preview / MDX / JSX` & `Props & Đầu vào + Cú pháp` trên 3 App
- [x] **3.1. `remotion-studio`:**
  - Truyền `componentName`, `groupTag`, `mdxSnippet`, `jsxSnippet` vào `StudioTemplateWorkbench`; giữ Player/Static/Seek/Replay trong Preview và bảng `Props & Đầu vào` + `Cú pháp` ở Inspector phải.
- [x] **3.2. `slidekit-studio`:**
  - Truyền `groupTag`, `mdxSnippet`, `jsxSnippet` lên thanh tab `Preview / MDX / JSX` của `StudioTemplateWorkbench`, giữ `Prev / Next / Transition` trong Preview và Inspector phải.
- [x] **3.3. `mdx-book-studio`:**
  - Truyền `componentName`, `groupTag`, `mdxSnippet`, `jsxSnippet` (`<Book*Section />`) vào `StudioTemplateWorkbench`, đặt nút chuyển `"Theo sách gốc"` gọn ở `stageFooter` dưới canvas.
- [x] **3.4. Kiểm chứng build & test riêng từng app:**
  - `remotion-studio`: `tsc --noEmit` PASS, `vite build` **10.00s**.
  - `slidekit-studio`: `tsc --noEmit` PASS, `npm.cmd test` **127/127 PASS**, `verify:geometry` **PASS** (4 WCAG AA themes + 75 audit items), `vite build` **6.59s**.
  - `mdx-book-studio`: `tsc --noEmit` PASS, `verify:geometry` **PASS** (4 WCAG AA themes + 86 audit items read/print), `vite build` **3.63s**.

### Giai đoạn 4 — Khóa CI (`Mục 22`), Tài liệu `guide-004` & Hậu kiểm (`rev-073`)
- [x] **4.1. Nâng cấp `scripts/verify-interface-symmetry.mjs` (thêm Mục 22):**
  - Kiểm tra `StudioTemplateWorkbench` có `Preview`, `MDX`, `JSX`; `StudioInspectorDrawer` có `Props & Đầu vào`, `Cú pháp`, `Schema`.
  - Kiểm tra 3 app không truyền lặp `mediaControls={viewportControls}` vào `<StudioTemplateWorkbench>`.
  - Kiểm tra `CatalogApp.tsx` không còn `styleLabel` trong breadcrumb `templates`, và `BookStudioApp.tsx` không bật `allowBookDefaultTheme` trên Topbar.
- [x] **4.2. Chạy `npm.cmd run verify:ecosystem:browser` & xuất hậu kiểm `rev-073`:**
  - Cập nhật [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md) (Mục 7), chạy toàn bộ cổng kiểm định hệ sinh thái (**16/16 PASS**, exit code `0`, `5m3s`), xuất [rev-073](../reviews/rev-073_2026-12-20_hau-kiem-thong-nhat-header-va-template-workbench-plan-063.md) và đồng bộ [docs/plans/README.md](README.md).
