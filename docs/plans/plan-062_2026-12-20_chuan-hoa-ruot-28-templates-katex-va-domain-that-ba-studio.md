# Kế hoạch: Chuẩn hóa Ruột 28 Templates — `CANONICAL_TEMPLATE_SAMPLES`, KaTeX Thật & Domain Visuals Thật trên 3 Studio (`plan-062`)

- **Ngày lập:** 2026-12-20
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–5)
- **Phạm vi:** `js-interface-packages/domain-visuals`, `mdx-book-studio`, `remotion-studio`, `slidekit-studio`, `scripts/verify-interface-symmetry.mjs`, [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md).
- **Tiền nhiệm (Trước đó):** [rev-070](../reviews/rev-070_2026-12-20_danh-gia-bat-dong-nhat-giao-dien-templates-ba-studio.md) · [plan-061](plan-061_2026-12-18_phan-loai-truc-quan-dong-bo-vs-dac-thu-tren-studio-shell.md) · [rev-069](../reviews/rev-069_2026-12-20_hau-kiem-phan-loai-sync-tier-plan-061.md)
- **Kế nhiệm (Tiếp theo):** [rev-071](../reviews/rev-071_2026-12-20_hau-kiem-chuan-hoa-ruot-28-templates-plan-062.md)

---

## 1. Bối cảnh & Mục tiêu

Theo đánh giá tại [rev-070](../reviews/rev-070_2026-12-20_danh-gia-bat-dong-nhat-giao-dien-templates-ba-studio.md), dù lớp vỏ `@webdocs/studio-shell` đã đồng bộ hoàn toàn, **phần ruột bên trong 28 Templates** vẫn chênh lệch rõ về đẳng cấp hiển thị giữa 3 studio:
- `mdx-book-studio`: chưa nhúng KaTeX (in Unicode thuần), `6/6` template `stem/` vẽ `<svg>` tay, bố cục `BookSectionScaffold` phẳng & thiếu `archetype`.
- `remotion-studio`: `FocusStageView.tsx` đang mượn tạm `DARK_THEME` cho `chalkboard`; các template `stem/` như `VideoFunctionAnalysisScene` vẫn vẽ `<svg>` path hardcode thay vì gọi `Video*` Canonical Domain Visuals.
- `slidekit-studio`: thiết kế thủ công đẹp nhưng thiếu `data-template-purpose` / `groupTag` đồng nhất và chưa dùng chung `CANONICAL_TEMPLATE_SAMPLES`.

**Mục tiêu của `plan-062`:**
1. Xây dựng tầng dữ liệu mẫu & contract dùng chung **`@webdocs/domain-visuals/templates`** (`CANONICAL_TEMPLATE_SAMPLES`) cho các mục đích sư phạm trọng tâm (`opening`, `theory`, `stem`).
2. Nâng cấp **`mdx-book-studio`** lên đẳng cấp học thuật tương đương `slidekit` & `remotion`: nhúng KaTeX thật (`BookRichMathText` / `BookAnnotatedEquation`), nhúng **6/6 wrapper `Book*` thật** vào `stem/`, bổ sung `archetype` & surface theme cho `BookSectionScaffold`.
3. Nâng cấp **`remotion-studio`**: tạo **`CHALKBOARD_THEME`** chính thức (thay vì mượn `DARK_THEME`) và thay `<svg>` hardcode trong **`6/6` template `stem/`** bằng wrapper `Video*` thật.
4. Chuẩn hóa nhẹ **`slidekit-studio`**: giữ trọn thiết kế thủ công cao cấp, chỉ bổ sung `data-template-purpose` / `groupTag` chuẩn và fallback đồng bộ dữ liệu mẫu.

---

## 2. Lộ trình Triển khai (5 Giai đoạn)

### Giai đoạn 1 — Pure Templates Core (`@webdocs/domain-visuals/templates`)
- [x] **1.1. Tạo `js-interface-packages/domain-visuals/src/templates/index.ts` (export `./templates` trong `package.json`):**
  - Định nghĩa `CanonicalTemplateSample`, `CANONICAL_TEMPLATE_GROUP_TAGS` (`28/28` mục đích) và `CANONICAL_TEMPLATE_SAMPLES` cho `lesson-intro`, `6` mục `theory/`, và `6` mục `stem/`.
  - Bao gồm `groupTag`, `defaultEyebrow`, `defaultTitle`, `subtitle`, `formulaLatex`, `notations[]`, `conditions[]`, `steps[]` và `domainPayload` chuẩn hóa cho `Book*`/`Video*`/`Slide*`.
- [x] **1.2. Unit Tests & Build `@webdocs/domain-visuals`:**
  - Viết `tests/templates-core.test.ts` kiểm tra đủ `28` `groupTag` & payload của `CANONICAL_TEMPLATE_SAMPLES`.
  - Chạy `npm.cmd run build` & `npm.cmd test` tại `@webdocs/domain-visuals` (**33/33 PASS**).

### Giai đoạn 2 — Nâng cấp `mdx-book-studio` Templates (KaTeX Thật, 6 `Book*` STEM Thật, Archetypes)
- [x] **2.1. Nâng cấp `BookSectionScaffold` (`book-section-scaffold.tsx`):**
  - Hỗ trợ `archetype?: 'hero' | 'split' | 'theorem' | 'standard'` và surface styling rõ rệt cho `blueprint` (lưới grid tinh tế) & `chalkboard` (bảng phấn xanh lục `#14221b`).
- [x] **2.2. Nhúng KaTeX thật vào `theory/` (`6` tệp) & nâng cấp `opening/book-lesson-intro-section.tsx`:**
  - Cập nhật `book-concept-definition-section.tsx`, `book-theorem-proof-section.tsx`, `book-theorem-corollary-section.tsx`, `book-property-axioms-section.tsx`, `book-intuition-analogy-section.tsx`, `book-key-takeaway-quote-section.tsx` dùng `BookRichMathText` / `BookAnnotatedEquation` / `BookEquationDerivation` (KaTeX thật) + `notations[]` + `conditions[]`.
  - Nâng cấp `book-lesson-intro-section.tsx` sang grid 2 cột (`courseLabel / instructor / durationLabel` | thẻ mục tiêu `objectives[]`).
- [x] **2.3. Nhúng `6/6` wrapper `Book*` thật vào `stem/`:**
  - `book-function-analysis-section.tsx` → `BookVariationTable` (thay SVG hardcode).
  - `book-physics-force-diagram-section.tsx` → `BookForceVector`.
  - `book-physics-experiment-lab-section.tsx` → `BookSpringOscillator`.
  - `book-chemistry-reaction-section.tsx` → `BookEnergyProfile`.
  - `book-chemistry-molecular-section.tsx` → `BookMoleculeDiagram`.
  - `book-algorithm-trace-section.tsx` → `BookTraceTable`.
  - Verify `tsc --noEmit` (PASS), `vitest run` (**3/3 files, 5/5 tests PASS**), `verify:geometry` (**PASS**, 86 audit items read/print) & `vite build` (**built in 4.39s**).

### Giai đoạn 3 — Nâng cấp `remotion-studio` (`CHALKBOARD_THEME` & 6 `Video*` STEM Thật)
- [x] **3.1. Tạo `CHALKBOARD_THEME` chính thức:**
  - Khai báo `CHALKBOARD_THEME` (nền bảng phấn `#14221b`, text trắng phấn `#f8fafc`, accent vàng phấn `#facc15`, đạt WCAG AA) tại `remotion-studio/src/lib/core/tokens/tokens.ts`, re-export ở `tokens/index.ts` & `core/index.ts`, và kết nối trực tiếp vào `FocusStageView.tsx` (không mượn `DARK_THEME` nữa).
- [x] **3.2. Thay `<svg>` hardcode trong `6/6` `Video*Scene` (`stem/`) bằng `Video*` Canonical Domain Visuals:**
  - `VideoFunctionAnalysisScene.tsx` → `VideoVariationTable`.
  - `VideoPhysicsForceDiagramScene.tsx` → `VideoForceVector`.
  - `VideoPhysicsExperimentLabScene.tsx` → `VideoSpringOscillator`.
  - `VideoChemistryReactionScene.tsx` → `VideoEnergyProfile`.
  - `VideoChemistryMolecularScene.tsx` → `VideoMoleculeDiagram`.
  - `VideoAlgorithmTraceScene.tsx` → `VideoTraceTable`.
  - Verify `tsc --noEmit` (PASS), `vitest run` (**22/22 files, 197/197 tests PASS**) & `vite build` (**built in 15.12s**).

### Giai đoạn 4 — Chuẩn hóa Metadata `slidekit-studio` Templates & Đồng bộ `groupTag`
- [x] **4.1. Gắn `data-template-purpose` & `groupTag` đồng nhất cho `Slide*Template`:**
  - Giữ nguyên bố cục Tailwind + `motion/react` cao cấp của `slidekit-studio`, bổ sung `data-template-purpose` / `data-template-group` trên root `<section>` và đọc fallback dữ liệu mẫu từ `CANONICAL_TEMPLATE_SAMPLES` cho `SlideLessonIntroTemplate`, `SlideConceptDefinitionTemplate`, `SlideFunctionAnalysisTemplate`.
- [x] **4.2. Verify `slidekit-studio`:**
  - Chạy `tsc --noEmit` (PASS), `npm.cmd test` (**127/127 PASS**), `verify:geometry` (**PASS**, 4 WCAG AA themes + 75 audit items) & `vite build` (**built in 6.50s**).

### Giai đoạn 5 — Khóa CI (`Mục 21`), Tài liệu `guide-004` & Hậu kiểm (`rev-071`)
- [x] **5.1. Nâng cấp `scripts/verify-interface-symmetry.mjs` (thêm Mục 21):**
  - Kiểm tra `@webdocs/domain-visuals/dist/templates/index.js` tồn tại.
  - Kiểm tra `mdx-book-studio` `stem/` & `remotion-studio` `stem/` đều tái sử dụng `6/6` wrapper `Book*` / `Video*` thật (không còn SVG hardcode).
  - Kiểm tra `FocusStageView.tsx` dùng `CHALKBOARD_THEME` chính thức.
- [x] **5.2. Chạy `npm.cmd run verify:ecosystem:browser` & xuất hậu kiểm `rev-071`:**
  - Cập nhật [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md) (Mục 6), chạy toàn bộ cổng kiểm định hệ sinh thái (**16/16 PASS**, exit code `0`, `3m56s`), xuất [rev-071](../reviews/rev-071_2026-12-20_hau-kiem-chuan-hoa-ruot-28-templates-plan-062.md) và đồng bộ [docs/plans/README.md](README.md).
