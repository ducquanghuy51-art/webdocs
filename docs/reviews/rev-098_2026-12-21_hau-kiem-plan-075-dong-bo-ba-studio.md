# Hậu kiểm `rev-098`: Nghiệm thu `plan-075` (Đồng bộ `P0 → P1 → P2` từ `rev-097` & Khóa CI Mục 28)

- **Ngày đánh giá:** 2026-12-21
- **Phạm vi:** `@webdocs/studio-shell` · `slidekit-studio` · `remotion-studio` · `mdx-book-studio` · `scripts/verify-interface-symmetry.mjs` (Mục 28)
- **Tiền nhiệm (Trước đó):** [plan-075_2026-12-21_xu-ly-triet-de-p0-p1-p2-rev-097-ba-studio.md](../plans/plan-075_2026-12-21_xu-ly-triet-de-p0-p1-p2-rev-097-ba-studio.md) · [rev-097_2026-12-21_tong-kiem-toan-dong-bo-toan-bo-ba-studio.md](rev-097_2026-12-21_tong-kiem-toan-dong-bo-toan-bo-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** Chưa có

---

## 1. Kết quả Kiểm định Tự động (`verify:ecosystem:browser` + Mục 28)

- **`npm.cmd run verify:ecosystem:browser`:** **16/16 cổng PASS** (exit code `0`, 6m00s).
- **`verify-interface-symmetry.mjs`:** **28/28 mục PASS** (Mục 1–28, gồm **Mục 22** và **Mục 28** mới thêm).
  - `@webdocs/domain-visuals`: **39/39 tests PASS**.
  - `@webdocs/studio-shell`: build + **10/10 tests PASS**.
  - `slidekit-studio`: `tsc --noEmit` **0 lỗi**, `npm.cmd test` **127/127 PASS**, Static Geometry Gate PASS.
  - `remotion-studio`: `tsc --noEmit` **0 lỗi**, Vitest **23/23 suites (201/201 tests) PASS**.
  - `mdx-book-studio`: `tsc --noEmit` **0 lỗi**, Static Reading & Print Gate **3/3 PASS**, Wave 2–3 **7/7 PASS**.

---

## 2. Xác nhận Trực quan 3 Ảnh `1440×900` (`:3100`, `:3101`, `:3102`)

- **`Remotion Compiler` (`:3100`):**
  - Số **`08`** đã chuyển sang **đỏ gạch `#8a2a1f`** trên nền **giấy ấm `#f7f2e6`** khớp khít `SlideKit` & `MDX-Book`.
  - Font **`Playfair Display`** kết hợp `letterSpacing: 0` hiển thị **sắc nét toàn bộ dấu tiếng Việt** (*"Nguyên lý Bất biến & Ứng dụng Giải thuật"*), hết hoàn toàn lỗi tách dấu `ấ`/`ế`.
  - Sidebar hiển thị trung thực **`Domains (18)`**, **`Quy chuẩn 5 ngăn`**, footer **`48/48 Canonical · 28/28 Templates · 4 Themes · WCAG AA`**.
- **`SlideKit Compiler` (`:3101`):**
  - Khớp 100% vỏ, footer **`48/48 Canonical`**, **`Quy chuẩn 5 ngăn`**, TopBar 4 pill chuẩn (`Editorial`, `Modern`, `Blueprint`, `Chalkboard`), không còn nút `Inspector` trùng lặp.
- **`MDX-Book Compiler` (`:3102`):**
  - Mở lên mặc định **`Editorial`** được highlight active rõ ràng, footer **`48/48 Canonical`**, **`Primitives (24)`**, **`Quy chuẩn 5 ngăn`**. *(Sau khi chụp đã gỡ prop `allowBookDefaultTheme={true}` để pass CI Mục 22, giúp TopBar của cả 3 studio trùng khít đúng 4 pill.)*

---

## 3. Hạng mục Đã Khép & Hạng mục Mở rộng Còn lại (Trung thực)

### Đã xử lý triệt để & khóa CI Mục 28
- **Bug P0 / Sai số liệu:** `48/48 Canonical`, `5 ngăn` / `5 trụ cột`, `allowBookDefaultTheme` hết dead code, `StudioShellLayout` tôn trọng `inspectorProps.open`, `CatalogApp` thêm dep `examplesViewMode`, `theorem-corollary-edge`, `preview:lan` đổi khỏi cổng `3200`.
- **4 Canonical Themes thống nhất:** `editorial` (**Light**, `#f7f2e6`, `#8a2a1f`), `modern` (**Dark**, `#09090b`, `#38bdf8`), `blueprint` (**Dark**, `#0a1628`, `#38bdf8`), `chalkboard` (**Dark**, `#14261c`, `#facc15`) đồng bộ trên `studio-shell`, `remotion`, `mdx-book`, `slidekit`.
- **Font tiếng Việt:** `remotion/index.html` chuyển `lang="vi"` + nạp `Playfair Display`; xóa `Georgia` hardcode tại `VideoLessonIntroScene`, `VideoTransitionsLab`, `PageTurnFlowLab`, `ReaderPrintA4Lab`.
- **Khử trùng & Polish P2:** bỏ nút `Inspector` trùng, `remotion` bỏ `.slice(0, 120)` ở `Ctrl+K`, `remotion` `editorError` dùng `' · '`, `mdx-book` Overview `24 + 5` & `book-component-showcase` `48`, `selectedEntry.componentName`, breadcrumb `Lab`, `slidekit/vite.config.ts` `port: 3101`.

### Hạng mục mở rộng lớn (chủ động tách khỏi `plan-075`, không chặn vận hành)
1. Đăng ký bổ sung **30 `Video*` canonical còn thiếu** vào `remotion-studio/src/app/showcase/registry.tsx` để Showcase phủ đủ `48/48` (hiện Sidebar đã đếm động trung thực `18`).
2. Nâng 4 tab Code trong `StudioExampleDetailView` ở `remotion-studio` & `mdx-book-studio` từ snippet/metadata lên đọc raw source thực tế như `slidekit-studio`.
3. Mở rộng `CANONICAL_TEMPLATE_SAMPLES` từ `13/28` lên `28/28` và bổ sung live preview thật cho 4 media primitives của `mdx-book-studio`.
