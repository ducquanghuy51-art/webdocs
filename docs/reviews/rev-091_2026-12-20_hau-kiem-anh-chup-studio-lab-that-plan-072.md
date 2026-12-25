# Báo cáo Hậu kiểm `rev-091`: Nghiệm thu Ảnh chụp Thực tế `1440×900` — 9/9 `Studio Lab` Thật (`plan-072`)

- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `remotion-studio` (`:3100`) · `slidekit-studio` (`:3101`) · `mdx-book-studio` (`:3102`) · `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-090_2026-12-20_kiem-toan-giao-dien-studio-lab-ba-studio.md](rev-090_2026-12-20_kiem-toan-giao-dien-studio-lab-ba-studio.md) · [plan-072_2026-12-20_nang-cap-studio-lab-that-va-va-loi-p0-ba-studio.md](../plans/plan-072_2026-12-20_nang-cap-studio-lab-that-va-va-loi-p0-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [rev-092_2026-12-20_chuan-hoa-giao-dien-chung-studio-lab-va-doi-ten-compiler.md](rev-092_2026-12-20_chuan-hoa-giao-dien-chung-studio-lab-va-doi-ten-compiler.md)

---

## 1. So sánh Trước / Sau (Dựa trên Ảnh chụp Thực tế `1440×900`)

| Tab `Studio Lab` | Trước (`rev-090`) | Sau (`plan-072`) |
| :--- | :--- | :--- |
| **`Remotion` · `Video Transitions Lab`** | 🔴 Lòi thanh lọc `HSG/THCS/THPT`, 2 `div` gradient mờ, ô JSX cắt ngang | ✅ **0 thanh HSG**, split-pane Workbench 3 tab (`Thư viện (20) \| Tinh chỉnh \| Mã nhúng`), scene Editorial/Dark + **KaTeX thật**, thumbnail từng preset |
| **`Remotion` · `Video Motion Lab`** | 🔴 Lòi thanh lọc `HSG`, lưới thẻ chữ trắng trơn, công thức Unicode giả | ✅ **0 thanh HSG**, split-pane 3 tab (`Thư viện (21) \| Timeline \| Mã nhúng`), **KaTeX thật**, **`MotionGlyphSwatch`** trực quan cho cả 21 thẻ |
| **`Remotion` · `Player & Frame Timeline Lab`** | 🔴 Lòi thanh lọc `HSG`, hộp xanh đen `F0120` rỗng, lặp nút aspect 3 lần | ✅ **0 thanh HSG**, mount **`<Player>` Remotion thật + `<StaticFrameProvider>` thật** chạy `VideoLessonIntroScene` từ **Live `scene-props.json` Compiler** (đã fix `initialFrame={45}` + `VideoStageLayout`) |
| **`SlideKit` · `Transitions Gallery`** | ✅ Chuẩn tham chiếu, breadcrumb slug thô (`transitions`) | ✅ Breadcrumb Title Case (`Transitions Gallery`), 32 presets thật |
| **`SlideKit` · `Animation Gallery`** | ✅ Chuẩn tham chiếu, breadcrumb slug thô (`animations`) | ✅ Breadcrumb Title Case (`Animation Gallery`), 42 presets thật |
| **`SlideKit` · `MDX Deck Compiler`** | ✅ Live compiler thật, breadcrumb slug thô, nền đen đặc nặng mắt | ✅ Breadcrumb Title Case (`MDX Deck Compiler`), làm dịu nền bao quanh preview |
| **`MDX-Book` · `Page Turn & Flow Lab`** | 🟡 Công thức Unicode giả | ✅ **KaTeX thật**, thanh tiến độ đọc, chế độ Lật trang vs Cuộn liên tục |
| **`MDX-Book` · `Reader & Print A4 Lab`** | 🟡 Trùng 4 theme với Header, rớt dòng nút `chalkboard`, Unicode giả | ✅ **Gỡ trùng lặp**, hết rớt dòng, **KaTeX thật** trên cả Web & A4 (`794px`) |
| **`MDX-Book` · `MDX Book Live Compiler`** | 🔴 Chỉ là list sách + text tĩnh (không compile MDX) | ✅ **Split-pane Live Compiler thật**: gõ YAML frontmatter + `<BookSectionHeader>` + `<BookCallout>` + `$$...$$` / `$...$` → biên dịch live **KaTeX thật**, báo lỗi cú pháp, toggle **Web / A4 `794px`**, tab phụ `Sách mẫu (7)` |

---

## 2. Lỗi Phát hiện & Đã sửa Ngay trong Lúc Soi Ảnh `1440×900`

- Ở lần chụp đầu sau GĐ 2, **`remotion-3-player-timeline.png`** hiển thị khung `<Player>` trắng do `VideoLessonIntroScene` fade-in từ `opacity: 0` tại `frame = 0`.
- **Đã khắc phục ngay trong [PlayerTimelineLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx):** bọc `<VideoStageLayout>` và đặt `initialFrame={Math.min(45, Math.max(0, durationInFrames - 1))}`.
- **Chụp kiểm chứng lại `remotion-3-player-timeline-fixed.png`:** hiển thị rõ nét `VideoLessonIntroScene` (`Nguyên lý Bất biến & Ứng dụng Giải thuật`, `CS204 · Toán Rời Rạc & Giải Thuật`, 3 mục tiêu, `0:01 / 0:06`, Safe Area overlay).

---

## 3. Bằng chứng Kiểm định Hệ sinh thái (`verify:ecosystem:browser`)

Chạy `npm.cmd run verify:ecosystem:browser` tại `d:\webdocs` — **exit code 0**:

- **`verify-interface-symmetry.mjs` (Mục 1–25):** ✅ **PASS**
  - **Mục 25 (`plan-072`):** `✔ 3 studio dat chuan M25: 0 ro FilterRibbon vao Lab, Remotion <Player> + Live Props Compiler, MDX-Book Live MDX Compiler + KaTeX, SlideKit Breadcrumb Title Case`
- **`remotion-studio: vitest run`:** ✅ **23/23 test files, 201/201 tests PASS**.
- **`mdx-book-studio: vitest run`:** ✅ **5/5 test files, 7/7 tests PASS**.
- **Static Geometry & Contrast Gates (`slidekit`, `mdx-book`, `remotion`):** ✅ **PASS** (SlideKit 75 items, MDX-Book 86 items, Remotion 8/8 catalog tests).
- **Tổng kết:** **`✔ TOAN BO 16/16 CONG KIEM DINH HE SINH THAI PASS!`**

---

## 4. Ghi chú Còn lại (Không chặn)
- `slidekit-studio/src/app/components/PrimitivesLab/` (chỉ còn `PrimitiveRenderer.tsx` được `CatalogApp.tsx` import): có thể dọn gọn 7 tệp mồ côi ở đợt bảo trì riêng.
- `mdx-book-studio/examples/books/notebook-sample`: giữ nguyên tên thư mục fixture để tránh phá vỡ test hiện hữu.
