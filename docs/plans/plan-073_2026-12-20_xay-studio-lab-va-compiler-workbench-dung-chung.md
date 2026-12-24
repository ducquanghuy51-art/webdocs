# Kế hoạch `plan-073`: Xây `<StudioLabWorkbench />` & `<StudioCompilerWorkbench />` trong `@webdocs/studio-shell` và Đồng bộ 9/9 `Studio Lab` trên 3 Studio

- **Trạng thái:** ✅ Hoàn thành (GĐ 1–3)
- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `@webdocs/studio-shell` · `slidekit-studio` · `remotion-studio` · `mdx-book-studio` · `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-092_2026-12-20_chuan-hoa-giao-dien-chung-studio-lab-va-doi-ten-compiler.md](../reviews/rev-092_2026-12-20_chuan-hoa-giao-dien-chung-studio-lab-va-doi-ten-compiler.md) · [plan-072_2026-12-20_nang-cap-studio-lab-that-va-va-loi-p0-ba-studio.md](plan-072_2026-12-20_nang-cap-studio-lab-that-va-va-loi-p0-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [rev-093_2026-12-20_hau-kiem-studio-lab-va-compiler-workbench-plan-073.md](../reviews/rev-093_2026-12-20_hau-kiem-studio-lab-va-compiler-workbench-plan-073.md)

---

## 1. Mục tiêu Cốt lõi (Từ Đặc tả `rev-092`)

Xóa bỏ hoàn toàn **8 điểm bất nhất giao diện** đã chẩn đoán ở [rev-092](../reviews/rev-092_2026-12-20_chuan-hoa-giao-dien-chung-studio-lab-va-doi-ten-compiler.md) bằng cách **tập trung hóa 2 vỏ dùng chung vào `@webdocs/studio-shell`**, áp dụng token `var(--ws-*)` duy nhất trên cả 3 studio:

1. **`<StudioCompilerWorkbench />`** — chuẩn hóa 100% **`SlideKit Compiler`**, **`Remotion Compiler`**, **`MDX-Book Compiler`**:
   - Toolbar `44px`: `<Tên> Compiler` + **status badge xanh/đỏ** (`LIVE · N items` / `SYNTAX ERROR`) + **mode tabs** (tùy chọn) | nút đặc thù medium + **`Mẫu gốc` + `Copy`** bắt buộc trên cả 3 studio.
   - Split-pane **`48% / 52%`**, khoảng cách `12px`, cùng token `var(--ws-*)`.
   - **Đồng bộ 1 tông màu Editor theo `shellDark`** (chấm dứt cảnh `SlideKit` trắng, `Remotion` & `MDX-Book` đen).
   - **Nền Preview thống nhất `--ws-canvas` (`#f1f5f9`)**, khử thanh letterbox đen đặc `#000` ở `SlideKit Compiler`.
2. **`<StudioLabWorkbench />`** — chuẩn hóa 100% **6 Lab còn lại** (`Transitions`, `Motion/Animations`, `Page Turn & Flow`, `Reader & Print A4`):
   - Toolbar `44px`: tên Lab + pill số lượng + filter chips gọn | tối đa 2 nút chế độ (`So sánh A/B` / `reducedMotion`...).
   - Split-pane: `Stage` trái (`min-h-0 flex-1`, hỗ trợ slot `transportBar` ở đáy) + `Inspector` phải rộng cố định `360px` (hỗ trợ 3 tab chuẩn `Thư viện | Tinh chỉnh/Timeline | Mã nhúng`).
3. **Đồng bộ `StudioTopBar`:** thống nhất hiển thị nút bật/tắt Inspector trên `SlideKit` giống `Remotion` và `MDX-Book`.

---

## 2. Kế hoạch Triển khai theo 3 Giai đoạn

### Giai đoạn 1 — Xây dựng `<StudioLabWorkbench />` & `<StudioCompilerWorkbench />` trong `@webdocs/studio-shell` ✅
- [x] **1.1** Tạo [StudioCompilerWorkbench.tsx](../../js-interface-packages/studio-shell/src/components/StudioCompilerWorkbench.tsx) (toolbar `44px`, status badge xanh/đỏ, `modeTabs`, `onReset` / `onCopy`, split-pane `48% / 52%`, `alternateSlot`).
- [x] **1.2** Tạo [StudioLabWorkbench.tsx](../../js-interface-packages/studio-shell/src/components/StudioLabWorkbench.tsx) (toolbar `44px`, `countLabel`, `filtersSlot`, `stageSlot`, `transportBar`, `inspectorTabs`, `inspectorWidthPx = 360`).
- [x] **1.3** Bổ sung CSS classes `.ws-lab-*` & `.ws-compiler-*` dùng token `var(--ws-*)` vào [studio-shell.css](../../js-interface-packages/studio-shell/src/styles/studio-shell.css) (hỗ trợ cả light mode & `.ws-dark`).
- [x] **1.4** Export cả 2 component từ [index.ts](../../js-interface-packages/studio-shell/src/index.ts), bổ sung 2 unit test vào [studio-shell.test.ts](../../js-interface-packages/studio-shell/tests/studio-shell.test.ts), chạy `build` & `test` (**10/10 PASS**).
- **Tiêu chí xong GĐ 1:** ✅ `@webdocs/studio-shell` build sạch, `tsc` 0 lỗi, **10/10 tests PASS**.

### Giai đoạn 2 — Áp dụng `<StudioCompilerWorkbench />` cho cả 3 `Compiler` + Đồng bộ `StudioTopBar` ✅
- [x] **2.1** **`SlideKit Compiler`** ([MdxCompilerLab.tsx](../../js-interface-packages/slidekit-studio/src/app/components/MdxCompilerLab.tsx)): bọc trong `<StudioCompilerWorkbench />`, bổ sung nút **`Copy MDX`**, khử nền đen `#000` quanh slide từ `<SlideDeck>` bằng scoped CSS `.sk-compiler-stage`.
- [x] **2.2** **`Remotion Compiler`** ([PlayerTimelineLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx)): bọc trong `<StudioCompilerWorkbench />`, bổ sung nút **`Mẫu gốc`** + **`Copy JSON`** + tab phụ **`Export Spec`**, đồng bộ tông Editor theo `shellDark`.
- [x] **2.3** **`MDX-Book Compiler`** ([BookTocCompilerLab.tsx](../../js-interface-packages/mdx-book-studio/src/app/lab/BookTocCompilerLab.tsx)): bọc trong `<StudioCompilerWorkbench />`, đồng bộ tông Editor theo `shellDark` & tỷ lệ split-pane `48% / 52%`.
- [x] **2.4** Đồng bộ nút bật/tắt Inspector trên `StudioTopBar` ở [CatalogApp.tsx](../../js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx#L559-L560) (`slidekit-studio`).
- **Tiêu chí xong GĐ 2:** ✅ `tsc --noEmit` 3/3 studio **0 lỗi (`slidekit=0 remotion=0 mdxbook=0`)**.

### Giai đoạn 3 — Áp dụng `<StudioLabWorkbench />` cho 6 Lab còn lại, Khóa CI Mục 26 & Chụp 9/9 Ảnh `1440×900` ✅
- [x] **3.1** Áp dụng `<StudioLabWorkbench />` cho cả 6 Lab:
  - `Remotion`: `VideoTransitionsLab.tsx` & `VideoAnimationsLab.tsx`.
  - `MDX-Book`: `PageTurnFlowLab.tsx` & `ReaderPrintA4Lab.tsx` (chuyển điều khiển sang cột Inspector phải `360px`).
  - `SlideKit`: `TransitionGalleryStudio.tsx` & `AnimationGalleryStudio.tsx` (giữ 100% tính năng A/B, Slow-Mo, Timeline, Export).
- [x] **3.2** Bổ sung **Mục 26** trong [verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs) khóa 9/9 `Studio Lab` dùng chung `StudioCompilerWorkbench` (3/3) & `StudioLabWorkbench` (6/6).
- [x] **3.3** Chạy **`npm.cmd run verify:ecosystem:browser`** tại `d:\webdocs` — **16/16 cổng PASS**.
- [x] **3.4** Chụp lại **9/9 ảnh thực tế `1440×900`** (Playwright) xác nhận đồng bộ 100%, lưu [rev-093](../reviews/rev-093_2026-12-20_hau-kiem-studio-lab-va-compiler-workbench-plan-073.md), đánh dấu `[x]` toàn bộ `plan-073` và đồng bộ [docs/plans/README.md](README.md).

---

## 3. Rủi ro & Kiểm soát

- **Bảo toàn tính năng `SlideKit`:** `TransitionGalleryStudio` & `AnimationGalleryStudio` có nhiều state chuyên sâu — chỉ bọc vỏ `<StudioLabWorkbench />`, không viết lại logic nội tại.
- **Khử nền đen `#000` ở `SlideKit Compiler`:** kiểm tra xem `<SlideDeck>` nhận class/style override hay prop `background` để không ảnh hưởng chế độ trình chiếu fullscreen.
- **Git:** không commit, không push.
