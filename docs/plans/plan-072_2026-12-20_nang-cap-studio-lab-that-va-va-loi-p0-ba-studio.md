# Kế hoạch `plan-072`: Vá Lỗi Hồi quy P0 & Nâng Cấp `Studio Lab` Thành 9/9 Lab Thật (Chuẩn Split-Pane + Live Compiler) trên 3 Studio

- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4)
- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `remotion-studio` · `mdx-book-studio` · `slidekit-studio` · `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-090_2026-12-20_kiem-toan-giao-dien-studio-lab-ba-studio.md](../reviews/rev-090_2026-12-20_kiem-toan-giao-dien-studio-lab-ba-studio.md) · [plan-071_2026-12-20_dong-bo-studio-lab-va-motion-lab-ba-studio.md](plan-071_2026-12-20_dong-bo-studio-lab-va-motion-lab-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [rev-091_2026-12-20_hau-kiem-anh-chup-studio-lab-that-plan-072.md](../reviews/rev-091_2026-12-20_hau-kiem-anh-chup-studio-lab-that-plan-072.md)

---

## 1. Mục tiêu Cốt lõi (Khắc phục Triệt để `rev-090`)

Biến `Studio Lab` ở cả 3 studio từ trạng thái *"có khung 3 tab nhưng 2/3 vẫn là mockup"* thành **9/9 Lab sản phẩm thật ngang đẳng cấp `SlideKit`**, đồng thời dọn sạch mọi lỗi giao diện đã chụp trên `1440×900`:

1. **Triệt tiêu lỗi hồi quy P0:** xóa vĩnh viễn thanh `<FilterRibbon>` của `Examples` (`HSG / THCS / THPT / Olympiad / 100% fast*`) đang lòi lên đầu cả 3 Lab của `Remotion`.
2. **Dọn trùng lặp điều khiển & rác kiến trúc:**
   - Gỡ nút theme lặp ở `ReaderPrintA4Lab` (hết rớt dòng `chalkboard`) và nút aspect lặp 3 lần ở `PlayerTimelineLab`.
   - Chuẩn hóa Breadcrumb `SlideKit` từ slug thô (`transitions`, `animations`, `mdx-compiler`) sang Title Case; làm dịu nền đen quanh preview `MdxCompilerLab`.
   - Quyết định rõ số phận thư mục mồ côi `PrimitivesLab/` (giữ `PrimitiveRenderer.tsx`, cô lập/dọn 7 file Lab cũ không dùng).
3. **Nâng cấp Pipeline THẬT (Input → Runtime → Output thật):**
   - **`Remotion`:** dùng component/template `Video*Scene` + KaTeX thật + bố cục **split-pane Workbench**; mount **`<Player>` Remotion thật + `<StaticFrameProvider>`** trong `PlayerTimelineLab`; bổ sung **Live Script/Props Compiler** (sửa JSON/MDX-like trực tiếp → cập nhật live `<Player>`).
   - **`MDX-Book`:** biến `BookTocCompilerLab` thành **`MDX Book Live Compiler` thật** (editor + compile Markdown/MDX + KaTeX trực tiếp → preview trang sách + A4 `794px`); nối `PageTurnFlowLab` với bài học thật & KaTeX thật; đổi tên/dọn `notebook-sample`.
4. **Nghiệm thu BẮT BUỘC bằng 9/9 ảnh chụp thực tế `1440×900`** — không chấp nhận chỉ PASS trên CI tĩnh.

---

## 2. Kế hoạch Triển khai theo 4 Giai đoạn

### Giai đoạn 1 — Vá ngay Lỗi P0, Gỡ Trùng lặp Điều khiển & Đồng bộ Header/Breadcrumb (3 Studio) ✅
- [x] **1.1** **`remotion-studio` ([App.tsx:557](../../js-interface-packages/remotion-studio/src/App.tsx#L557)):** thêm điều kiện **`pillar !== 'lab'`** vào `filterRibbon` để xóa vĩnh viễn thanh `FastCalc / THCS / THPT / HSG / Olympiad / 100% fast*` trên cả 3 tab `Studio Lab`.
- [x] **1.2** **`mdx-book-studio` ([ReaderPrintA4Lab.tsx](../../js-interface-packages/mdx-book-studio/src/app/lab/ReaderPrintA4Lab.tsx)):**
  - Gỡ khối `2. Giao diện xem thử` bị trùng với 4 nút theme ở Header (dứt điểm lỗi rớt dòng nút `chalkboard`).
  - Dùng `katex.renderToString` thật thay cho chữ Unicode giả `∫ₐᵇ`.
- [x] **1.3** **`remotion-studio` ([PlayerTimelineLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx)):** gỡ lặp nhóm nút tỷ lệ khung hình dư thừa (đã có trên `StudioTopBar`).
- [x] **1.4** **`slidekit-studio` ([CatalogApp.tsx](../../js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx) & [MdxCompilerLab.tsx](../../js-interface-packages/slidekit-studio/src/app/components/MdxCompilerLab.tsx)):**
  - Chuẩn hóa breadcrumb `Studio Lab` từ slug thô (`transitions`, `animations`, `mdx-compiler`) → `Transitions Gallery`, `Animation Gallery`, `MDX Deck Compiler`.
  - Làm dịu nền đen đặc (`bg-zinc-950`) quanh khung preview slide trong `MdxCompilerLab` → `bg-slate-200/70 ring-slate-300/80`.
  - *(Ghi chú: `PrimitivesLab/` giữ `PrimitiveRenderer.tsx` đang được `CatalogApp.tsx` import; phần còn lại sẽ dọn riêng nếu chủ dự án duyệt.)*
- **Tiêu chí xong GĐ 1:** ✅ `tsc --noEmit` 3/3 studio **0 lỗi (`remotion=0 mdxbook=0 slidekit=0`)**.

### Giai đoạn 2 — Nâng cấp `Remotion Studio Lab` thành 3 Lab Thật (Split-Pane + Live `<Player>`) ✅
- [x] **2.1** **[VideoTransitionsLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/VideoTransitionsLab.tsx):** chuyển sang bố cục **split-pane Workbench** (Stage trái + Inspector 3 tab `Thư viện (20) | Tinh chỉnh | Mã nhúng` cuộn phải); thay gradient giả bằng scene học thuật Editorial/Dark có **KaTeX thật**; wrap mã nguồn sạch (hết scrollbar ngang).
- [x] **2.2** **[VideoAnimationsLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/VideoAnimationsLab.tsx):** chuyển sang split-pane 3 tab (`Thư viện | Timeline | Mã nhúng`); dùng **KaTeX thật** ở sandbox `KaTeX Math`; thêm **`MotionGlyphSwatch`** minh họa chuyển động cho cả 21 preset card.
- [x] **2.3** **[PlayerTimelineLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx):** mount **`<Player>` Remotion thật** và **`<StaticFrameProvider>` thật** chạy `VideoLessonIntroScene`, kèm **Live `scene-props.json` Compiler Editor** (báo lỗi syntax trực tiếp và phản hồi ngay trên `<Player>`).
- **Tiêu chí xong GĐ 2:** ✅ `tsc --noEmit` **0 lỗi**, Vitest **3/3 test files, 11/11 tests PASS**.

### Giai đoạn 3 — Nâng cấp `MDX-Book Studio Lab` thành 3 Lab Thật (Live MDX Compiler) ✅
- [x] **3.1** **[BookTocCompilerLab.tsx](../../js-interface-packages/mdx-book-studio/src/app/lab/BookTocCompilerLab.tsx) → `MDX Book Live Compiler` thật:**
  - Chuyển sang bố cục **split-pane 2 cột**: Trái là **MDX Editor trực tiếp** (frontmatter YAML + heading + đoạn văn + `$$...$$` / `$...$` + `<BookSectionHeader>` / `<BookCallout>`); Phải là **Live Book Preview** biên dịch trực tiếp qua `katex.renderToString` + báo lỗi cú pháp thật + toggle **Web / Print A4 (`794px`)**.
  - Giữ tab phụ `Sách mẫu (7)` để duyệt `book.chapters` của từng bộ sách đang nạp.
- [x] **3.2** **[PageTurnFlowLab.tsx](../../js-interface-packages/mdx-book-studio/src/app/lab/PageTurnFlowLab.tsx):** chuyển toàn bộ công thức sang **`katex.renderToString` thật**, giữ thanh tiến độ đọc, chế độ Lật trang vs Cuộn liên tục, `reducedMotion`.
- [x] **3.3** **Rà soát `notebook-sample`:** xác định là thư mục fixture thực tại `examples/books/notebook-sample` (giữ nguyên tên để không làm gãy test/fixture hiện hữu).
- **Tiêu chí xong GĐ 3:** ✅ `tsc --noEmit` **0 lỗi**, Vitest **2/2 test files, 4/4 tests PASS**.

### Giai đoạn 4 — Khóa CI Mục 25 & Nghiệm thu Bằng 9/9 Ảnh Chụp `1440×900` Thực Tế ✅
- [x] **4.1** Bổ sung **Mục 25** trong [verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs): khóa `pillar !== 'lab'` chặn `FilterRibbon`, khóa `<Player>` + `StaticFrameProvider` ở `PlayerTimelineLab`, khóa `compileBookMdx` + `katex.renderToString` ở `BookTocCompilerLab`, cấm trùng `DesignButtons` ở `ReaderPrintA4Lab`, khóa breadcrumb Title Case ở `SlideKit`.
- [x] **4.2** Chạy **`npm.cmd run verify:ecosystem:browser`** tại `d:\webdocs` — **16/16 cổng PASS** (`remotion-studio` 23/23 files · 201/201 tests, `mdx-book-studio` 5/5 files · 7/7 tests).
- [x] **4.3** Chụp lại **đầy đủ 9/9 ảnh thực tế `1440×900`** (Playwright) và tự soi từng pixel; phát hiện & sửa ngay `initialFrame={45}` + `VideoStageLayout` ở `PlayerTimelineLab` và chụp kiểm chứng lại PASS.
- [x] **4.4** Lưu báo cáo hậu kiểm [rev-091](../reviews/rev-091_2026-12-20_hau-kiem-anh-chup-studio-lab-that-plan-072.md), đánh dấu `[x]` toàn bộ `plan-072` và đồng bộ [docs/plans/README.md](README.md).

---

## 3. Rủi ro & Kiểm soát

- **Tính tất định Remotion:** Mọi live compiler / preview trong `src/app/lab/` chỉ truyền props/frame tường minh xuống component thuần trong `src/lib/`.
- **Hiệu năng `<Player>`:** Chỉ mount **1 `<Player>` sống** tại `PlayerTimelineLab` (không mount `<Player>` trong lưới card preset).
- **Bundle browser khi compile MDX ở `MDX-Book`:** Ưu tiên dùng bộ parser nhẹ / `@mdx-js/mdx` hoặc `parse` sẵn có + `katex.renderToString` để tốc độ phản hồi < 150ms và không làm phình bundle.
- **Git:** không commit, không push.
