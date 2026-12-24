# Kế hoạch: Chuẩn hóa `primitives/typography/` & Mở rộng Wave 4 cho `@webdocs/domain-visuals` (`plan-059`)

- **Ngày lập:** 2026-12-18
- **Trạng thái:** ✅ Hoàn thành *(5/5 Giai đoạn)*
- **Phạm vi:** `js-interface-packages/domain-visuals`, `slidekit-studio`, `mdx-book-studio`, `remotion-studio`, `scripts/verify-interface-symmetry.mjs`, [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md).
- **Tiền nhiệm (Trước đó):** [rev-064](../reviews/rev-064_2026-12-18_danh-gia-nguyen-nhan-khac-biet-primitives-va-domains-js-interface.md) · [plan-058](plan-058_2026-12-18_chuan-hoa-cach-dong-goi-file-ngan-domains-ba-studio.md) · [rev-065](../reviews/rev-065_2026-12-18_hau-kiem-dong-goi-domains-ba-studio-plan-058.md)
- **Kế nhiệm (Tiếp theo):** [rev-067](../reviews/rev-067_2026-12-18_hau-kiem-typography-va-wave-4-domain-visuals-plan-059.md) *(Hậu kiểm xác nhận 16/16 cổng CI PASS)* · [rev-066](../reviews/rev-066_2026-12-18_danh-gia-bat-nhat-templates-themes-va-ui-component-ba-studio.md)

---

## 1. Bối cảnh & Mục tiêu

Theo phân tích tại [rev-064](../reviews/rev-064_2026-12-18_danh-gia-nguyen-nhan-khac-biet-primitives-va-domains-js-interface.md) (Nguyên nhân 3 — *Lịch sử phát triển không đồng đều*), sau khi `plan-058` đã chuẩn hóa xong cách đóng gói `1-File = 1-Component` cho ngăn `domains/`, hệ sinh thái vẫn còn **2 điểm chênh lệch thực sự**:

1. **`primitives/typography/` không đồng đều cả về số lượng lẫn cách khai báo:**
   - `remotion-studio` (`13` file) có `RichMathText`, `ScientificNumber`, `AnnotatedEquation` (không prefix `Video*`, chưa có `VideoEquationDerivation`).
   - `mdx-book-studio` (`5` file) có đủ 4 component `BookRichMathText`, `BookScientificNumber`, `BookAnnotatedEquation`, `BookEquationDerivation` (đặt tên file kebab-case `book-*.tsx`).
   - `slidekit-studio` (`2` file) chỉ có `MathBlock`, `EquationDerivation` — **thiếu hoàn toàn 3 component typography khoa học lõi** (`RichMathText`, `ScientificNumber`, `AnnotatedEquation`) và chưa thống nhất prefix `Slide*`.
2. **Wave 4 cho `@webdocs/domain-visuals` (`40 → 48` Canonical Domain Visuals):**
   - Hiện có **8 sơ đồ STEM tĩnh / bán tĩnh** rất hữu ích cho cả Slide và Sách nhưng mới chỉ nằm ở Remotion Native (`standalone/`, `general/`, `fast*`): `StatProbabilityTree`, `StatVennDiagram`, `EmRlcPhasor` / `WavePhasorDiagram`, `QuantumNuclearDecayView`, `ChemHessCycleDiagram`, `HeatmapMatrix`, `RadarChart`, `PieDonutChart`.

**Mục tiêu của `plan-059`:**
- Chuẩn hóa **Bộ 4 Canonical Scientific Typography** (`RichMathText`, `ScientificNumber`, `AnnotatedEquation`, `EquationDerivation`) dùng chung pure parser ở `@webdocs/domain-visuals/typography`, đóng gói thống nhất **`<Prefix><BaseName>.tsx`** + pure barrel `index.ts` trên cả 3 studio (giữ alias cũ để không gãy code).
- Mở rộng `@webdocs/domain-visuals` lên **48 Canonical Domain Visuals (Wave 4: +8 component)** theo đúng kiến trúc **1 Nguồn Chân lý — 3 Hình thái** (`renderers/`, `schemas/`, `catalog.ts`, `adapters/`) và **1-File = 1-Component** trên cả 3 studio, kèm ủy quyền SVG từ Native Remotion (theo `plan-056`) và khóa cứng tại `verify-interface-symmetry.mjs`.

---

## 2. Quy chuẩn Chi tiết

### 2.1. Bộ 4 Canonical Scientific Typography (`primitives/typography/`)

| Canonical BaseName | Pure Parser / Helper dùng chung (`@webdocs/domain-visuals/typography`) | `slidekit-studio` (`Slide*`) | `mdx-book-studio` (`Book*`) | `remotion-studio` (`Video*`) |
| --- | --- | --- | --- | --- |
| `RichMathText` | `parseRichMathTokens()` | `SlideRichMathText.tsx` | `BookRichMathText.tsx` | `VideoRichMathText.tsx` *(tương thích `RichMathText`)* |
| `ScientificNumber` | `formatScientificNumber()`, `buildScientificLatex()` | `SlideScientificNumber.tsx` | `BookScientificNumber.tsx` | `VideoScientificNumber.tsx` *(tương thích `ScientificNumber`)* |
| `AnnotatedEquation` | `AnnotatedEquationSpec`, `EquationTermAnnotation` | `SlideAnnotatedEquation.tsx` | `BookAnnotatedEquation.tsx` | `VideoAnnotatedEquation.tsx` *(tương thích `AnnotatedEquation`)* |
| `EquationDerivation` | `DerivationStepSpec` | `SlideEquationDerivation.tsx` *(đồng bộ `EquationDerivation`)* | `BookEquationDerivation.tsx` | `VideoEquationDerivation.tsx` |

- **Quy tắc khai báo thống nhất:**
  - Mỗi component nằm tại tệp `<Prefix><BaseName>.tsx` với `export type <Prefix><BaseName>Props = ...` và `export const <Prefix><BaseName>: React.FC<<Prefix><BaseName>Props> = ...`.
  - Pure barrel `primitives/typography/index.ts` xuất khẩu đầy đủ bộ 4 `<Prefix>*` kèm các alias/component đặc thù medium hiện có (`MathBlock`, `KineticText`, `KaraokeCaption`, `renderInline`, v.v.).

### 2.2. Danh mục 8 Component Wave 4 (`@webdocs/domain-visuals`, `40 → 48`)

| STT | Môn học | BaseName (41–48) | Nguồn tham chiếu Remotion Native | `Slide*` / `Video*` / `Book*` |
| :-: | --- | --- | --- | --- |
| 41 | `math` *(10→12)* | `ProbabilityTree` | `math/standalone/StatProbabilityTree.tsx` | `SlideProbabilityTree` · `VideoProbabilityTree` · `BookProbabilityTree` |
| 42 | `math` *(10→12)* | `VennProbability` | `math/standalone/StatVennDiagram.tsx` | `SlideVennProbability` · `VideoVennProbability` · `BookVennProbability` |
| 43 | `physics` *(8→10)* | `PhasorDiagram` | `physics/fastelectromagnetics/EmRlcPhasor.tsx` & `WavePhasorDiagram.tsx` | `SlidePhasorDiagram` · `VideoPhasorDiagram` · `BookPhasorDiagram` |
| 44 | `physics` *(8→10)* | `NuclearDecayCurve` | `physics/fastnuclearquantum/QuantumNuclearDecayView.tsx` | `SlideNuclearDecayCurve` · `VideoNuclearDecayCurve` · `BookNuclearDecayCurve` |
| 45 | `chemistry` *(9→10)* | `HessCycleDiagram` | `chemistry/standalone/ChemHessCycleDiagram.tsx` | `SlideHessCycleDiagram` · `VideoHessCycleDiagram` · `BookHessCycleDiagram` |
| 46 | `charts` *(10→13)* | `HeatmapMatrix` | `charts/general/HeatmapMatrix.tsx` | `SlideHeatmapMatrix` · `VideoHeatmapMatrix` · `BookHeatmapMatrix` |
| 47 | `charts` *(10→13)* | `RadarChart` | `charts/general/RadarChart.tsx` | `SlideRadarChart` · `VideoRadarChart` · `BookRadarChart` |
| 48 | `charts` *(10→13)* | `PieDonutChart` | `charts/general/PieDonutChart.tsx` | `SlidePieDonutChart` · `VideoPieDonutChart` · `BookPieDonutChart` |

---

## 3. Lộ trình Triển khai (5 Giai đoạn)

### Giai đoạn 1 — Pure Typography Core (`@webdocs/domain-visuals/typography`) & Chuẩn hóa `typography/` 3 Studio
- [x] **1.1. Tạo tầng pure helper `@webdocs/domain-visuals/typography`:**
  - Xây dựng `js-interface-packages/domain-visuals/src/typography/index.ts` (xuất qua `package.json` `exports["./typography"]`) chứa: `parseRichMathTokens()`, `formatScientificNumber()`, `buildScientificLatex()`, `EquationTermAnnotation`, `DerivationStepSpec`.
  - Viết unit test kiểm tra parse LaTeX (`$...$`, `$$...$$`), số khoa học (`a × 10^n`), chú thích và bước biến đổi (`29/29` tests PASS).
- [x] **1.2. Đồng bộ 4 Canonical `<Prefix><BaseName>.tsx` trên cả 3 studio:**
  - `slidekit-studio/src/lib/primitives/typography/`: thêm `SlideRichMathText.tsx`, `SlideScientificNumber.tsx`, `SlideAnnotatedEquation.tsx`, `SlideEquationDerivation.tsx` (tái sử dụng `getEffectivePrimitiveTokens`, giữ `MathBlock` & `EquationDerivation`).
  - `mdx-book-studio/src/lib/primitives/typography/`: chuẩn hóa tên file `BookRichMathText.tsx`, `BookScientificNumber.tsx`, `BookAnnotatedEquation.tsx`, `BookEquationDerivation.tsx` (dùng helper từ `@webdocs/domain-visuals/typography`, xóa 4 file kebab-case cũ).
  - `remotion-studio/src/lib/primitives/typography/`: thêm `VideoRichMathText.tsx`, `VideoScientificNumber.tsx`, `VideoAnnotatedEquation.tsx`, `VideoEquationDerivation.tsx` (giữ export tương thích `RichMathText`, `ScientificNumber`, `AnnotatedEquation`).
  - Verify `tsc --noEmit` & unit tests `typography` trên cả 3 studio (`slidekit`: `127/127` PASS, `mdx-book`: `57` files / `1196/1196` PASS, `remotion`: `tsc --noEmit` PASS).

### Giai đoạn 2 — Mở rộng Lõi `@webdocs/domain-visuals` Wave 4 (`40 → 48` Component)
- [x] **2.1. Khai báo Props, Core Renderers & Schemas cho 8 component Wave 4:**
  - Bổ sung props types & View trong `src/math/extra-visuals.tsx`, `src/physics/extra-visuals.tsx`, `src/chemistry/extra-visuals.tsx`, `src/charts/stats-visuals.tsx` và export qua `src/<subject>/index.tsx` + `src/index.ts`.
  - Cài đặt 8 thuần SVG renderer (`ProbabilityTreeRenderer`, `VennProbabilityRenderer`, `PhasorDiagramRenderer`, `NuclearDecayCurveRenderer`, `HessCycleDiagramRenderer`, `HeatmapMatrixRenderer`, `RadarChartRenderer`, `PieDonutChartRenderer`) tuân thủ `CoreSvgCanvas`, `UnifiedVisualTheme`, `progress` (`0..1`) và WCAG AA contrast.
  - Đăng ký đủ **48/48** vào `CORE_RENDERER_REGISTRY` (`src/renderers/index.ts`), `DOMAIN_VISUAL_SCHEMAS` (`src/schemas/index.ts`), và `DOMAIN_CATALOG_METADATA` (`src/catalog.ts`).
- [x] **2.2. Adapters & Tests cho Wave 4:**
  - Bổ sung 5 adapters (`adaptPhasorToProps`, `adaptDecayCurveToProps`, `adaptHessCycleToProps`, `adaptHeatmapMatrixToProps`, `adaptPieDonutToProps`) trong `src/adapters/index.ts` và viết `tests/domain-visuals-wave4.test.ts`.
  - Chạy `npm.cmd run build` và `npm.cmd test` trong `@webdocs/domain-visuals` (**31/31 PASS**).

### Giai đoạn 3 — Triển khai 8 Wrapper `<Prefix><BaseName>.tsx` trên 3 Studio & Ủy quyền Native Remotion
- [x] **3.1. `slidekit-studio` (8 tệp `Slide*.tsx` + Geometry Audit 75 → 83):**
  - Thêm 8 tệp `SlideProbabilityTree.tsx`, `SlideVennProbability.tsx`, `SlidePhasorDiagram.tsx`, `SlideNuclearDecayCurve.tsx`, `SlideHessCycleDiagram.tsx`, `SlideHeatmapMatrix.tsx`, `SlideRadarChart.tsx`, `SlidePieDonutChart.tsx`; cập nhật 4 pure barrel `index.ts`, `domains/index.ts`, `src/lib/index.ts`.
  - Cập nhật `tests/slide-geometry-harness.test.tsx` (75 → 83 mục), `verify:geometry` (`3/3` PASS) & `vite build` (`6.41s`).
- [x] **3.2. `mdx-book-studio` (8 tệp `Book*.tsx` + Geometry Audit 86 → 94):**
  - Thêm 8 tệp `Book*.tsx`; cập nhật 4 pure barrel `index.ts`, `domains/index.ts`, `src/lib/index.ts` và `tests/book-geometry-harness.test.tsx` (86 → 94 mục), `verify:geometry` (`3/3` PASS) & `vite build` (`2.74s`).
- [x] **3.3. `remotion-studio` (8 tệp `Video*.tsx`):**
  - Thêm 8 tệp `Video*.tsx`; cập nhật 4 pure barrel `index.ts`, `domains/index.ts` (giữ nguyên các Native Remotion component có API animation đặc thù frame-by-frame để đảm bảo tương thích ngược), `tsc --noEmit` + `build:libs` (`9/9`) + `vite build` (`9.36s`) PASS.

### Giai đoạn 4 — Nâng cấp Cổng CI (`Mục 18` & `48/48`) + Tài liệu `guide-004`
- [x] **4.1. Cập nhật `scripts/verify-interface-symmetry.mjs`:**
  - Nâng ngưỡng kiểm soát Canonical Domain Visuals từ `40` lên **`48`** (`math: 12`, `physics: 10`, `chemistry: 10`, `charts: 13`, `code: 3`) ở Mục 5, 9, 14, 15, 17.
  - Thêm **Mục 18**: Khóa cứng cả 3 studio phải có đủ **4/4 tệp `<Prefix><BaseName>.tsx`** (`RichMathText`, `ScientificNumber`, `AnnotatedEquation`, `EquationDerivation`), pure barrel `index.ts` trong `src/lib/primitives/typography/`, và `@webdocs/domain-visuals/dist/typography/index.js` — chạy thử `18/18` Mục PASS.
- [x] **4.2. Cập nhật `guide-004`:**
  - Bổ sung mục quy chuẩn `primitives/typography/` (`4` Canonical `<Prefix>*` + `@webdocs/domain-visuals/typography`) và cập nhật bảng số lượng `48` Canonical Domain Visuals trong [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md#L170-L195).

### Giai đoạn 5 — Kiểm chứng Toàn Hệ sinh thái & Hậu kiểm (`rev-067`)
- [x] **5.1. Chạy `npm.cmd run verify:ecosystem:browser`:**
  - Xác nhận toàn bộ cổng CI (bao gồm Mục 17 & Mục 18, lint, unit tests, build, Geometry/Reading Gates) đạt **16/16 PASS** (`3m52s`), exit code `0`.
- [x] **5.2. Xuất báo cáo hậu kiểm & đóng kế hoạch:**
  - Ghi [rev-067](../reviews/rev-067_2026-12-18_hau-kiem-typography-va-wave-4-domain-visuals-plan-059.md), đánh dấu `✅ Hoàn thành (5/5 Giai đoạn)` vào `plan-059` và đồng bộ [docs/plans/README.md](README.md).
