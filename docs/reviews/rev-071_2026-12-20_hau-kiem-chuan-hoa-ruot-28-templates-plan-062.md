# Hậu kiểm: Chuẩn hóa Ruột 28 Templates — `CANONICAL_TEMPLATE_SAMPLES`, KaTeX Thật & Domain Visuals Thật (`plan-062`)

- **Ngày đánh giá:** 2026-12-20
- **Phạm vi:** `js-interface-packages/domain-visuals`, `mdx-book-studio`, `remotion-studio`, `slidekit-studio`, `scripts/verify-interface-symmetry.mjs`, [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md).
- **Tiền nhiệm (Trước đó):** [plan-062](../plans/plan-062_2026-12-20_chuan-hoa-ruot-28-templates-katex-va-domain-that-ba-studio.md) · [rev-070](rev-070_2026-12-20_danh-gia-bat-dong-nhat-giao-dien-templates-ba-studio.md) · [rev-069](rev-069_2026-12-20_hau-kiem-phan-loai-sync-tier-plan-061.md)
- **Kế nhiệm (Tiếp theo):** *(Chờ chỉ đạo mở rộng cho các template còn lại ở `analysis/` & `practice/` nếu cần)*

---

## 1. Kết quả Nghiệm thu Tổng quan

**Đạt 100% mục tiêu `plan-062` (GĐ 1–5)**, khóa tự động tại **Mục 21** trong `scripts/verify-interface-symmetry.mjs` và vượt qua **`16/16`** cổng kiểm định hệ sinh thái (`npm.cmd run verify:ecosystem:browser`, exit code `0`, `3m56s`).

| Hạng mục | Trước `plan-062` (`rev-070`) | Sau `plan-062` (`rev-071`) | Trạng thái |
| :--- | :--- | :--- | :---: |
| Dữ liệu mẫu dùng chung | 3 studio tự hardcode text/công thức riêng lẻ | `@webdocs/domain-visuals/templates` export `CANONICAL_TEMPLATE_GROUP_TAGS` (`28/28`) & `CANONICAL_TEMPLATE_SAMPLES` | ✅ PASS |
| `mdx-book-studio` `BookSectionScaffold` | Phẳng, không phân biệt `archetype` và `blueprint`/`chalkboard` | Hỗ trợ `archetype` (`hero`/`split`/`theorem`/`standard`) + lưới grid `blueprint` & bảng phấn `#14221b` `chalkboard` | ✅ PASS |
| `mdx-book-studio` `theory/` (`6/6`) | Unicode thuần, chưa nhúng KaTeX | KaTeX thật qua `BookRichMathText` / `BookAnnotatedEquation` / `BookEquationDerivation` | ✅ PASS |
| `mdx-book-studio` `stem/` (`6/6`) | Vẽ `<svg>` / bảng cứng | `6/6` wrapper `Book*` canonical thật (`BookVariationTable`, `BookForceVector`, `BookSpringOscillator`, `BookEnergyProfile`, `BookMoleculeDiagram`, `BookTraceTable`) | ✅ PASS |
| `remotion-studio` `chalkboard` | `FocusStageView.tsx` mượn tạm `DARK_THEME` | `CHALKBOARD_THEME` chính thức (`#14221b`, text `#f8fafc`, accent `#facc15`) nối trực tiếp vào `FocusStageView.tsx` | ✅ PASS |
| `remotion-studio` `stem/` (`6/6`) | Vẽ `<svg>` / markup cứng | `6/6` wrapper `Video*` canonical thật (`VideoVariationTable`, `VideoForceVector`, `VideoSpringOscillator`, `VideoEnergyProfile`, `VideoMoleculeDiagram`, `VideoTraceTable`) | ✅ PASS |
| `slidekit-studio` metadata | Thiếu `data-template-purpose` / `groupTag` đồng nhất | Gắn `data-template-purpose` + `data-template-group` + fallback mẫu chuẩn trên `SlideLessonIntroTemplate`, `SlideConceptDefinitionTemplate`, `SlideFunctionAnalysisTemplate` | ✅ PASS |
| Khóa CI tự động | Dừng ở Mục 20 | Thêm **Mục 21** trong `scripts/verify-interface-symmetry.mjs` & Mục 6 trong `guide-004` | ✅ PASS |

## 2. Bằng chứng Kiểm chứng Trực tiếp

- `@webdocs/domain-visuals` (GĐ 1): `npm.cmd run build` + `npm.cmd test` → **33/33 PASS**.
- `mdx-book-studio` (GĐ 2): `tsc --noEmit` PASS, `vitest run` **3/3 files (5/5 tests) PASS**, `verify:geometry` **PASS** (4 WCAG AA themes + 86 audit items read/print), `vite build` **4.39s**.
- `remotion-studio` (GĐ 3): `tsc --noEmit` PASS, `vitest run` **22/22 files (197/197 tests) PASS**, `vite build` **15.12s**.
- `slidekit-studio` (GĐ 4): `tsc --noEmit` PASS, `npm.cmd test` **127/127 PASS**, `verify:geometry` **PASS** (4 WCAG AA themes + 75 audit items), `vite build` **6.50s**.
- Toàn hệ sinh thái (GĐ 5): `npm.cmd run verify:ecosystem:browser` → **`TOAN BO 16/16 CONG KIEM DINH HE SINH THAI PASS!`** (`3m56s`, exit code `0`).

## 3. Ghi chú & Hướng Tiếp theo (Tùy chọn)

- Hiện tại `CANONICAL_TEMPLATE_SAMPLES` đã phủ trọng tâm `lesson-intro`, `6/6` `theory/`, và `6/6` `stem/`. Nếu chủ dự án muốn đồng bộ thêm ruột cho 2 nhóm còn lại (`analysis/` và `practice/`), có thể mở `plan-063` mở rộng dần mà không ảnh hưởng các khóa CI hiện có.
