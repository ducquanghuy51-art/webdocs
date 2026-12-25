# Đánh giá & So sánh Triệt để Sự Bất đồng nhất về Giao diện của Các Component trong `Templates` trên 3 `js-interface` (`rev-070`)

- **Mã tài liệu:** `rev-070`
- **Ngày đánh giá:** `2026-12-20`
- **Phạm vi:** So sánh trực tiếp **mã nguồn giao diện bên trong 28 Template components** của `slidekit-studio`, `remotion-studio`, và `mdx-book-studio` (`src/lib/{slide,video,book}/templates/`).
- **Tiền nhiệm (Trước đó):** [rev-066](rev-066_2026-12-18_danh-gia-bat-nhat-templates-themes-va-ui-component-ba-studio.md) · [plan-060](../plans/plan-060_2026-12-18_chuan-hoa-component-workbench-templates-va-themes-ba-studio.md) · [rev-068](rev-068_2026-12-18_hau-kiem-component-workbench-templates-themes-plan-060.md) · [plan-061](../plans/plan-061_2026-12-18_phan-loai-truc-quan-dong-bo-vs-dac-thu-tren-studio-shell.md) · [rev-069](rev-069_2026-12-20_hau-kiem-phan-loai-sync-tier-plan-061.md)
- **Kế nhiệm (Tiếp theo):** *(Cơ sở lập `plan-062` nếu chủ dự án muốn hợp nhất kiến trúc Scaffold, Contract Props, Render Công thức/SVG và Tokens cho cả 28 Templates)*

---

## 1. Kết luận Tổng quan

Mặc dù **lớp vỏ Web App Showcase** đã đồng bộ hoàn toàn qua `@webdocs/studio-shell` (`plan-057`, `plan-060`, `plan-061`), **bản thân giao diện bên trong của 28 Template components** lại đang tồn tại ở **3 đẳng cấp chất lượng và 2 kiến trúc thiết kế hoàn toàn khác nhau**:

1. **`slidekit-studio`** *(Tầng "Thiết kế thủ công cao cấp — không Scaffold")*: Mỗi template viết tay `200–377` dòng bằng **Tailwind CSS + `motion/react` + CSS vars `--slide-*`**, có header/footer riêng, hiệu ứng nền riêng (`blueprint-grid`, glow xanh `modern`), nhúng **component thật** (`MathBlock`, `SlideVariationTable`, `FastSceneView`, `LiveFormulaInspector`).
2. **`remotion-studio`** *(Tầng "Scaffold chuẩn hóa — KaTeX + Token JS")*: Toàn bộ 28 `Video*Scene` dùng chung **`VideoSceneScaffold`** (hỗ trợ `archetype`, `chromeVariant`, `density`, `opticalCenterLift`, `groupTag`, `accentStrip`), dùng **`TheoryRichText` (KaTeX)** cho công thức, inline style với `theme.colors.*`, **nhưng một số template STEM như `VideoFunctionAnalysisScene` vẫn vẽ SVG minh họa giả thay vì dùng `VideoVariationTable` / `FastSceneView`**.
3. **`mdx-book-studio`** *(Tầng "Scaffold sơ khai — Text thuần / SVG tay")*: Toàn bộ 28 `Book*Section` dùng chung **`BookSectionScaffold`** rất gọn (`46–53` dòng/file), **không nhúng KaTeX** (hiển thị công thức bằng chuỗi Unicode `P(s₀) ∧ ∀k ≥ 0`), **không nhúng `BookVariationTable` hay `BookAnnotatedEquation`** — khiến giao diện `Templates` của sách trông nghèo nàn hơn hẳn `slidekit` và `remotion`.

---

## 2. Ma trận So sánh 10 Chiều Bất đồng nhất về Giao diện Component trong `Templates`

| Chiều so sánh | `slidekit-studio` | `remotion-studio` | `mdx-book-studio` |
| --- | --- | --- | --- |
| **1. Khung dựng chung (Scaffold)** | **Không có Scaffold chung** — mỗi template tự dựng `<section>`, `<header>`, đường kẻ, padding (`px-[72px] pt-[48px] pb-[42px]`) (`SlideLessonIntroTemplate.tsx:131-190`). | Dùng **`VideoSceneScaffold`** chung cho cả 28/28 `Video*Scene` (`VideoSceneScaffold.tsx:32-100`). | Dùng **`BookSectionScaffold`** chung cho cả 28/28 `Book*Section` (`book-section-scaffold.tsx:16-100`). |
| **2. Công nghệ Styling** | **Tailwind CSS utility classes** + `cssVars` (`--slide-bg`, `--slide-text`, `--slide-accent`, `--slide-border`). | **Inline `React.CSSProperties`** đọc trực tiếp từ JS object `useVideoTheme()` (`theme.colors.*`, `theme.typography.*`, `theme.layout.*`). | **Inline `React.CSSProperties`** kết hợp fallback CSS variable (`var(--surface, ${theme.surface})`, `var(--accent, ${theme.accent})`). |
| **3. Cấu trúc Header & Nhãn phân loại** | Header chạy ngang dạng slide bài giảng (`subject · seriesLabel · level` bên trái, `course` bên phải, không dùng `groupTag` chuẩn). | Header có **Eyebrow pill badge**, **`groupTag` chuẩn** (`OPENING · 01`, `THEORY · 01`, `STEM · 01 · MATH`), tiêu đề căn giữa/trái theo `archetype`. | Header HTML5 `<header>` có **Eyebrow pill badge**, **`groupTag` chuẩn**, thẻ `<h3>` `22px` cố định (không scale theo loại template). |
| **4. Xử lý 4 Canonical Themes (`editorial`, `modern`, `blueprint`, `chalkboard`)** | Rẽ nhánh thủ công `isEditorial`, `isModern`, `isBlueprint`, `isChalkboard` (`SlideLessonIntroTemplate.tsx:123-149`); `modern` tự vẽ **radial blur glow**, `blueprint` thêm class `.blueprint-grid`. | Đổi bảng màu & `surfaces` hoàn toàn qua `VideoThemeProvider` (tự động, không rẽ nhánh từng template); `chalkboard` trong `FocusStageView` **đang dùng tạm `DARK_THEME`** (chỉ đổi nền `bg-[#14221b]`). | Đổi biến CSS `--surface / --line / --text / --accent` qua `BookThemeProvider`; **không có hiệu ứng bề mặt đặc trưng** (grid blueprint, phấn bảng chalkboard) trên từng template. |
| **5. Hiển thị Công thức Toán (KaTeX vs Unicode)** | Dùng **`<MathBlock />` (KaTeX thật)** có đánh số phương trình `(2.1)` (`SlideConceptDefinitionTemplate.tsx:9,30-31`). | Dùng **`<TheoryRichText />` (KaTeX thật)** render cú pháp `$...$` inline và display (`VideoConceptDefinitionScene.tsx:9,22-23`). | **Không dùng KaTeX** — in chuỗi Unicode thuần trong `<div>` (`"P(s₀) ∧ ∀k ≥ 0: ..."` — `book-concept-definition-section.tsx:48`). |
| **6. Đồ thị & Minh họa STEM (`FunctionAnalysis`)** | Nhúng **engine & component thật**: `sampleFunctionCurve`, `FastSceneView` (`computeFastCalcPlot`), `SlideVariationTable`, `LiveFormulaInspector`, `FootnoteReferenceBar` (`SlideFunctionAnalysisTemplate.tsx:10-19`). | Vẽ **SVG path hardcode (`<svg viewBox="0 0 360 175">`)** với 1 đường cong mẫu & `dashOffset` animation (`VideoFunctionAnalysisScene.tsx:59-60`), **chưa tái sử dụng `VideoVariationTable` / `VideoCoordinatePlane`**. | Vẽ **SVG path hardcode (`<svg viewBox="0 0 320 150">`)** (`book-function-analysis-section.tsx:27-33`) + 3 dòng bullet chữ thuần `• Cực đại...`, **chưa tái sử dụng `BookVariationTable` / `BookCoordinatePlane`**. |
| **7. Hợp đồng Props (API không đồng nhất)** | Props rất giàu & khác hẳn 2 studio kia: `lessonNumber`, `seriesLabel`, `moduleCode`, `level`, `specCode`, `objectives: ObjectiveItem[]`, `notations: NotationItem[]`, `plot: FunctionPlotSpec`, `variationTable`. | Kế thừa `VideoSceneTemplateBaseProps` gọn: `title`, `subtitle`, `eyebrow`, `highlights`, `caption`, `footer`, `maxItems`, `delayFrames`, `staggerFrames`, `objectives: string[]`, `notations: {symbol, meaning}[]`. | Kế thừa `BookSectionTemplateBaseProps` tối giản: `title`, `subtitle`, `eyebrow`, `highlights`, `caption`, `footer`, `objectives: string[]`, `expression?: string` (thiếu hẳn `notations`, `conditions`, `instructor`, `durationLabel`). |
| **8. Mật độ Thông tin & Dữ liệu Mẫu (Sample Data)** | **Dày đặc, giàu học thuật**: mỗi template có `sampleProps` riêng (ví dụ `SlideLessonIntroTemplate` có đủ số bài `04`, môn, series, 3 mục tiêu có `title + description`, giảng viên, thời lượng, mã lớp `CS204`). | **Cân đối, vừa khung video**: chia thẻ `grid 2 cột` rõ ràng (`courseLabel/instructor/duration` bên trái, danh sách `objectives` có badge bên phải). | **Rất mỏng / sơ sài**: `BookLessonIntroSection` chỉ xếp dọc 1 dòng `div` + 1 thẻ `<p>` + 1 danh sách `<ol>` không có card/grid (`book-lesson-intro-section.tsx:33-43`). |
| **9. Bố cục Không gian & Thích ứng Khung hình** | Khóa cứng tỉ lệ **16:9 thuyết trình (`w-full h-full px-[72px]`)**, tối ưu cho màn chiếu lớn; chữ display rất lớn, không hỗ trợ `portrait` 9:16. | Tự động thích ứng **4 tỉ lệ (`16:9`, `9:16`, `4:5`, `1:1`)** qua `useStageContext()` (`isPortrait ? '1fr' : '1.1fr 1.2fr'`) và `stageScale`. | Bố cục **dòng chảy tài liệu dọc (`flex-direction: column`)**, ưu tiên đọc chậm & ngắt trang in A4 (`breakInside: "avoid"`, `pageBreakInside: "avoid"`). |
| **10. Độ hoàn thiện Thị giác & Hiệu ứng** | Có **hệ phân cấp thị giác hoàn chỉnh** (running header, hairline divider, radial blur glow, micro-motion `framer-motion`/`motion/react`). | Có **hệ archetype sư phạm rõ ràng** (`editorial-hero`, `asymmetric-split`, `full-bleed-visual`), motion theo frame (`resolveStaggeredReveal`). | **Phẳng & đơn điệu**: toàn bộ 28 template dùng chung 1 thẻ bo góc `12px`, `padding: 24px`, `h3 22px`, thiếu nhấn nhá bố cục riêng theo từng nhóm (`opening`, `theory`, `stem`). |

---

## 3. Đối chiếu Cụ thể trên 3 Template Tiêu biểu

### 3.1. `LessonIntro` (`opening`)
- **`slidekit-studio`** ([SlideLessonIntroTemplate.tsx](../../js-interface-packages/slidekit-studio/src/lib/slide/templates/opening/lesson-intro/SlideLessonIntroTemplate.tsx)): Có running header, số bài lớn `04`, glow nền (Modern) / grid nền (Blueprint), 3 mục tiêu dạng đối tượng `{ id, title, description }`.
- **`remotion-studio`** ([VideoLessonIntroScene.tsx](../../js-interface-packages/remotion-studio/src/lib/video/templates/opening/VideoLessonIntroScene.tsx)): Dùng `VideoSceneScaffold` (`archetype="editorial-hero"`), grid 2 cột (`course/instructor/duration` | danh sách mục tiêu stagger reveal).
- **`mdx-book-studio`** ([book-lesson-intro-section.tsx](../../js-interface-packages/mdx-book-studio/src/lib/book/templates/opening/book-lesson-intro-section.tsx)): Chỉ render 1 dòng `div` + 1 thẻ `<p>` + 1 danh sách `<ol>` trần bên trong `BookSectionScaffold`.

### 3.2. `ConceptDefinition` (`theory`)
- **`slidekit-studio`** ([SlideConceptDefinitionTemplate.tsx](../../js-interface-packages/slidekit-studio/src/lib/slide/templates/theory/concept-definition/SlideConceptDefinitionTemplate.tsx)): Render KaTeX bằng `<MathBlock equationNumber="(2.1)" />`, tách rõ `notations[]` và `boundaryCondition`.
- **`remotion-studio`** ([VideoConceptDefinitionScene.tsx](../../js-interface-packages/remotion-studio/src/lib/video/templates/theory/VideoConceptDefinitionScene.tsx)): Render KaTeX bằng `<TheoryRichText />`, lưới thẻ `notations` tự chia `1–4` cột theo số lượng phần tử.
- **`mdx-book-studio`** ([book-concept-definition-section.tsx](../../js-interface-packages/mdx-book-studio/src/lib/book/templates/theory/book-concept-definition-section.tsx)): Render chuỗi Unicode thuần (`P(s₀) ∧ ∀k ≥ 0`), **không có KaTeX, không có `notations[]`, không có `conditions[]`**.

### 3.3. `FunctionAnalysis` (`stem`)
- **`slidekit-studio`** ([SlideFunctionAnalysisTemplate.tsx](../../js-interface-packages/slidekit-studio/src/lib/slide/templates/stem/function-analysis/SlideFunctionAnalysisTemplate.tsx)): Đầy đủ đồ thị từ `FastSceneView` / `sampleFunctionCurve`, `SlideVariationTable`, `LiveFormulaInspector`, `FootnoteReferenceBar`.
- **`remotion-studio`** ([VideoFunctionAnalysisScene.tsx](../../js-interface-packages/remotion-studio/src/lib/video/templates/stem/VideoFunctionAnalysisScene.tsx)): SVG hardcode vẽ 1 đường cong tĩnh kèm hiệu ứng `strokeDashoffset`, chưa gọi `VideoVariationTable` / `VideoCoordinatePlane`.
- **`mdx-book-studio`** ([book-function-analysis-section.tsx](../../js-interface-packages/mdx-book-studio/src/lib/book/templates/stem/book-function-analysis-section.tsx)): SVG hardcode nhỏ hơn (`320×150`) + 3 dòng bullet chữ thuần.

---

## 4. Nguyên nhân Gốc rễ

1. **Lịch sử xây dựng 2 đợt khác nhau:**
   - 28 `Slide*Template` ở `slidekit-studio` được thiết kế công phu **riêng từng file** (không dùng scaffold).
   - 28 `Video*Scene` (`remotion`) và 28 `Book*Section` (`mdx-book`) được **sinh hàng loạt theo `VideoSceneScaffold` / `BookSectionScaffold`** để đạt nhanh mục tiêu đối xứng số lượng `28/28`, dẫn đến phần ruột bên trong (`Book*Section`, một số `Video*Scene`) còn mỏng và chưa nhúng component thật (`KaTeX`, `domains/`, `primitives/`).
2. **Thiếu Hợp đồng Props & Visual Parity cho tầng Templates ở `@webdocs/domain-visuals`:**
   - Ta đã chuẩn hóa lõi `48` Domain Visuals và `4` Scientific Typography ở `@webdocs/domain-visuals`, **nhưng chưa có `CanonicalTemplateProps` hay `TemplateSampleData` dùng chung cho 28 Templates**.

---

## 5. Đề xuất Lộ trình Khắc phục Triệt để (Gợi ý `plan-062`)

1. **Chuẩn hóa `CANONICAL_TEMPLATE_SAMPLES` & Props Contract tại `@webdocs/domain-visuals/templates`** *(dùng chung dữ liệu mẫu giàu học thuật cho cả 28 mục đích)*.
2. **Nâng cấp `mdx-book-studio` Templates (ưu tiên cao nhất):**
   - Nhúng `BookRichMathText` / `BookAnnotatedEquation` (KaTeX thật) thay chuỗi Unicode ở toàn bộ template `theory/` và `practice/`.
   - Nhúng **wrapper `Book*` thật** (`BookVariationTable`, `BookForceVector`, `BookMoleculeDiagram`, `BookTraceTable`...) vào 6 template `stem/` thay SVG hardcode.
   - Bổ sung bố cục card/grid & biến thể `archetype` (`hero`, `split`, `theorem`) vào `BookSectionScaffold`.
3. **Nâng cấp 6 `stem/` & `chalkboard` theme ở `remotion-studio`:**
   - Tạo `CHALKBOARD_THEME` chính thức (thay vì mượn `DARK_THEME` trong `FocusStageView.tsx`).
   - Thay SVG hardcode trong `VideoFunctionAnalysisScene` & các `stem/` khác bằng `VideoVariationTable` / `VideoCoordinatePlane` / `VideoForceVector` thật.
4. **Chuẩn hóa `SlideTemplateScaffold` nhẹ ở `slidekit-studio`:**
   - Giữ trọn vẻ đẹp thủ công của `slidekit-studio`, chỉ chuẩn hóa thêm `data-template-purpose`, `groupTag` đồng nhất và fallback `props` khớp `CANONICAL_TEMPLATE_SAMPLES`.
