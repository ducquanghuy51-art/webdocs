# Tái đánh giá & Đối chiếu Component Người dùng Cuối sau `plan-051`, `plan-052`, `plan-053` (`rev-057`)

- **Ngày đối chiếu:** 2026-12-17
- **Phạm vi:** Toàn bộ **component người dùng cuối** (exported React components, không tính tầng `core/` backend) trong 5 ngăn hiển thị (`layouts/`, `primitives/`, `domains/`, `compute/views/`, và Ngăn 6 `video/` | `slide/` | `book/`) của 3 studio thuộc `js-interface-packages/`: `remotion-studio`, `slidekit-studio`, `mdx-book-studio`, cùng tầng lõi `@webdocs/domain-visuals`.
- **Tiền nhiệm (Trước đó):** [rev-053](rev-053_2026-12-17_so-sanh-doi-chieu-component-nguoi-dung-cuoi-js-interface.md) · [plan-051](../plans/plan-051_2026-12-17_dong-bo-ngan-han-phan-loai-ten-goi-va-chuan-ui-js-interface.md) · [plan-052](../plans/plan-052_2026-12-17_mo-rong-trung-han-primitives-diagrams-va-40-domain-visuals-js-interface.md) · [plan-053](../plans/plan-053_2026-12-17_kien-truc-dai-han-mot-nguon-chan-ly-ba-hinh-thai-js-interface.md) · [rev-056](rev-056_2026-12-17_tong-ket-kien-truc-dai-han-plan-053-mot-nguon-ba-hinh-thai.md)
- **Kế nhiệm (Tiếp theo):** [plan-054](../plans/plan-054_2026-12-17_playwright-visual-craft-bounding-box-gate-slidekit-va-mdx-book.md) · [plan-055](../plans/plan-055_2026-12-17_showcase-catalog-component-mien-cho-slidekit-va-mdx-book.md) · [plan-056](../plans/plan-056_2026-12-17_hop-nhat-loi-svg-native-remotion-voi-canonical-domain-visuals.md)

---

## 1. Bảng Tổng quan Số lượng & Biến động Trước → Sau theo 5 Ngăn Hiển thị

*(Đối chiếu trực tiếp số liệu gốc tại [rev-053](rev-053_2026-12-17_so-sanh-doi-chieu-component-nguoi-dung-cuoi-js-interface.md) với trạng thái thực đo sau khi đóng `plan-051` → `plan-052` → `plan-053`.)*

| Ngăn hiển thị | `remotion-studio` *(Trước → Sau)* | `slidekit-studio` *(Trước → Sau)* | `mdx-book-studio` *(Trước → Sau)* | Trạng thái đồng bộ mới |
| :--- | :---: | :---: | :---: | :--- |
| **1. `layouts/` (Khung bố cục)** | `5` → **`5`** *(6 exports)* | `5` → **`5`** | `5` → **`5`** | ✅ **Đối xứng 100%** *(đã đổi `SlideFrame` → `VideoFrame`)* |
| **2. `primitives/` (Nguyên tử UI)** | `49` → **`56`** *(+7 `diagrams/`)* | `43` → **`34`** *(chuyển `data/` & `code/`)* | `8` → **`24`** *(tăng 3×: +9 khoa học, +7 `diagrams/`)* | ✅ **Ranh giới sạch · Không còn lệch `data/`/`code/`** |
| **3. `domains/` (Chuyên ngành STEM)** | `181` → **`196`** *(+14 `Video*`, +1 shell)* | `26` → **`50`** *(40 `Slide*`, +9 di dời, +1 shell)* | `27` → **`42`** *(40 `Book*`, `DomainFigureView`, +1 shell)* | ✅ **40/40 Canonical + 3 `*CoreRendererShell` đối xứng** |
| **4. `compute/views/` (`js-compute`)** | `2` → **`2`** | `2` → **`2`** | `2` → **`2`** | ✅ **Đối xứng 100%** + 5 adapter engine mới |
| **5. Ngăn 6 (`video/` \| `slide/` \| `book/`)** | `44` → **`44`** | `45` → **`45`** | `54` → **`54`** | ✅ **28/28 Templates & 4/4 `CanonicalThemeId` đối xứng** |

---

## 2. Đối chiếu Chi tiết Từng Nhóm Component

### 2.1. Ngăn `layouts/` — 5 Khung Bố cục Cốt lõi

| Slot | Chức năng chung | `remotion-studio` | `slidekit-studio` | `mdx-book-studio` | Thay đổi so với `rev-053` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `split/` | Chia 2 vùng (`60/40`, `70/30`, `golden`) | `SplitFrame` | `SplitSlideLayout` | `SplitBlockLayout` | Giữ ổn định |
| `grid/` | Lưới Bento / đa ô | `BentoGridFrame` | `GridSlideLayout` | `GridBlockLayout` | Giữ ổn định |
| `focus/` | Vùng trọng tâm + marginalia / PiP | `FocusInsetFrame` | `FocusSlideLayout` | `FocusBlockLayout` | Giữ ổn định |
| `comparison/` | So sánh 2–3 cột song song | `ComparisonFrame` | `ComparisonSlideLayout` | `ComparisonBlockLayout` | Giữ ổn định |
| `shell/` | Vỏ khung trình bày chính | **`VideoFrame`** *(đã sửa)* | `SlideLayoutShell` | `BookSectionShell` | ✅ Đã dọn lệch tên `SlideFrame` ở Remotion (`plan-051`) |

---

### 2.2. Ngăn `primitives/` — Nhóm Nguyên tử Trình bày & Hiệu ứng

| Tiểu nhóm | `remotion-studio` (`56`) | `slidekit-studio` (`34`) | `mdx-book-studio` (`24`) | Thay đổi so với `rev-053` |
| :--- | :--- | :--- | :--- | :--- |
| **`typography/`** | **17** | **2** (`EquationDerivation`, `MathBlock`) | **4** (`BookRichMathText`, `BookScientificNumber`, `BookAnnotatedEquation`, `BookEquationDerivation`) | ✅ `mdx-book` có đủ bộ typography KaTeX/NFC/tabular-nums (`plan-052` GĐ1) |
| **`overlays/`** | **7** | **5** | **5** (`BookCallout`, `BookSectionHeader`, `BookFootnoteBar`, `BookQuotePullBlock`, `BookTopicPillBar`) | ✅ `mdx-book` tăng từ 1 → 5, ngang `slidekit` |
| **`surfaces/`** | **3** | **4** | **1** (`BookSurfaceCard`) | Ổn định theo nhu cầu medium |
| **`media/`** | **1** | **3** | **6** (`+BookBeforeAfterCompare`) | ✅ `mdx-book` bổ sung đối chiếu Trước/Sau |
| **`code/`** | **1** (`CodeSnippet`) | **1** (`CodeBlock`) | **1** (`CodeView`) | ✅ Đã dời `DiffCodeBlock`, `TerminalBlock` sang `domains/code/` (`plan-051`) |
| **`effects/` + `animation/`** | **20** | **7** | **0** *(tĩnh / in ấn)* | Hợp lý theo bản chất động vs tĩnh |
| **`data/`** | **0** | **0** *(đã dời)* | **0** | ✅ Đã xóa `primitives/data/` ở `slidekit`, dời 7 biểu đồ sang `domains/charts/` |
| **`diagrams/`** | **7** *(mới)* | **7** | **7** *(mới)* | ✅ **Phổ cập 7/7 sơ đồ tư duy** (`TimelineRail`..`ConnectorAnnotation`) cho cả 3 studio (`plan-052` GĐ2) |
| **`signatures/`** | **0** | **4** | **0** | Đặc trưng của `slidekit-studio` |

---

### 2.3. Ngăn `domains/` — 40 Canonical Domain Visuals + Tầng `renderers/` & `lessons/`

| Môn học | Lõi chung 40 Canonical (`Slide*` \| `Video*` \| `Book*`) | Bổ sung từ `rev-053` (`26 → 40`) | Tầng lõi mới `@webdocs/domain-visuals` |
| :--- | :--- | :--- | :--- |
| **`charts/` (`10`)** | 5 cũ + 5 `FastStats` mới | `+ConfidenceIntervalPlot`, `+HypothesisTestStage`, `+DiscretePMFChart`, `+SummaryStatsPanel`, `+ContingencyTable` | `renderers/charts.tsx` + 4 adapter mới |
| **`math/` (`10`)** | 6 cũ + 4 mới | `+UnitCircle`, `+RiemannSum`, `+StepDerivationBoard`, `+VectorField2D` | `renderers/math.tsx` |
| **`physics/` (`8`)** | 5 cũ + 3 mới | `+WaveInterference`, `+SpringOscillator`, `+CollisionTrack` | `renderers/physics.tsx` |
| **`chemistry/` (`9`)** | 7 cũ + 2 mới | `+PhaseDiagramPT`, `+ReactionKineticsPlot` | `renderers/chemistry.tsx` + `adaptKineticsToPlotProps` |
| **`code/` (`3`)** | `CodeDiff`, `CodeWindow`, `TraceTable` | Giữ ổn định (`slidekit` + `DiffCodeBlock`, `TerminalBlock` ở `domains/code/`) | `renderers/code.tsx` |
| **Vỏ Medium (`shared/` / `dispatcher/`)** | `VideoCoreRendererShell` \| `SlideCoreRendererShell` \| `BookCoreRendererShell` + `DomainFigureView` | Kết nối trực tiếp `getCoreRenderer()` + `UnifiedVisualTheme` + `resolveMediumProgress()` | `theme.ts`, `progress.ts`, `lessons/index.ts` (5 bài, 12/12 compute) |

---

### 2.4. Ngăn `compute/views/` & Ngăn 6 Đặc thù (`video/` | `slide/` | `book/`)

- **`compute/views/`:** vẫn đối xứng **100%** (`FastSceneView`, `FastTableView`); riêng `mdx-book-studio` (`run-figure.ts`) đã nâng từ 15 → **20 adapter engine** hỗ trợ các visual mới.
- **Ngăn 6 (`video/` | `slide/` | `book/`):** giữ nguyên đối xứng **28/28 Templates**, **4/4 `CanonicalThemeId`**, đã thống nhất token `L0–L3`, `tabular-nums`, spacing 8px theo `design-001` v2.0 trên cả 3 studio (`plan-051` GĐ3–4).

---

## 3. Kiểm toán Tính Đồng bộ & Thống nhất Toàn Hệ sinh thái (Trước → Sau)

| Trục kiểm toán | Trước (`rev-053`) | Sau (`rev-057`) | Biến động & Bằng chứng |
| :--- | :---: | :---: | :--- |
| **1. Kiến trúc 6 ngăn & `compute/`** | `9.5 / 10` | **`10.0 / 10`** | **+0.5** · Khóa cứng 15/15 mục ở `verify-interface-symmetry.mjs` & `npm run verify:ecosystem` (10/10 bước PASS). |
| **2. Lõi Canonical + 28 Templates + 4 Themes** | `9.5 / 10` | **`10.0 / 10`** | **+0.5** · Nâng 26 → **40 Canonical**, 3 `*CoreRendererShell`, pipeline `lessons/` 5 môn 12/12 compute (Cross-Medium Parity 23/23 PASS). |
| **3. Ranh giới `primitives/` vs `domains/`** | `5.0 / 10` | **`9.5 / 10`** | **+4.5** · Dọn sạch `primitives/data/` và `DiffCodeBlock`/`TerminalBlock` ở `slidekit`; nâng `mdx-book` `primitives/` 8 → 24; phổ cập 7/7 `diagrams/`. |
| **4. Quy ước đặt tên** | `6.5 / 10` | **`9.0 / 10`** | **+2.5** · Đổi `SlideFrame` → `VideoFrame`, chuẩn hóa `guide-004` v2.0, 40/40 `Slide*`/`Video*`/`Book*` không bare `*View`/`Domain*` lạc. |
| **5. Chuẩn UI & Kiểm định thị giác (`design-001` v2.0)** | `6.0 / 10` | **`8.5 / 10`** | **+2.5** · Đồng bộ `UnifiedVisualTheme`, `L0–L3`, `strokeScale`, `scaleFloors`, `tabular-nums`, NFC trên cả 3 studio. |
| **Điểm trung bình toàn hệ sinh thái** | **`7.3 / 10`** | **`9.4 / 10`** | **+2.1 điểm** *(chuyển từ "Lệch ranh giới & mỏng ở MDX-Book" sang "1 Nguồn Chân lý — 3 Hình thái đồng bộ")* |

---

## 4. Các Điểm Tồn đọng Còn lại (Trung thực, Chưa đạt 10/10)

1. **Playwright Visual Craft & Bounding-Box Gate cho Slide & Book:** hiện mới tự động hóa đầy đủ 168/168 case trên `remotion-studio`; `slidekit-studio` và `mdx-book-studio` chưa có suite Playwright đo bounding-box tự động tương đương.
2. **Showcase / Catalog UI cho component miền ở `slidekit-studio` & `mdx-book-studio`:** mới chỉ `remotion-studio` có Showcase đầy đủ (368 mục); hai studio còn lại chủ yếu hiển thị ở mức template/preview.
3. **Song song giữa bản Native Remotion và bản Canonical:** ở `remotion-studio`, một số component native (`StatConfidenceIntervalPlot`, `CalcUnitCircle`, `MechSpringOscillator`, `ChemPhaseDiagramPT`, ...) vẫn tồn tại song song với bản Canonical `Video*` (đã phân biệt qua nhãn `"Canonical đa studio"` trong Showcase, chưa hợp nhất ruột SVG về 1 file duy nhất).
