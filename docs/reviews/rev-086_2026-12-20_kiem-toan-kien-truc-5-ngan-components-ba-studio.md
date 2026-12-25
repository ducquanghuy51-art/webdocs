# Kiểm toán Kiến trúc Toàn diện (Zero-Omission Audit): Cách chia 5 Ngăn `Components` trên 3 Studio (`rev-086`)

- **Ngày kiểm toán:** 2026-12-20
- **Loại:** Kiểm toán kiến trúc toàn diện (Zero-Omission Audit) — Cách chia 5 ngăn `Components` trên 3 studio (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`)
- **Tiền nhiệm (Trước đó):** [rev-085_2026-12-20_hau-kiem-anh-chup-thuc-te-layouts-plan-069.md](file:///d:/webdocs/docs/reviews/rev-085_2026-12-20_hau-kiem-anh-chup-thuc-te-layouts-plan-069.md) · [plan-069](file:///d:/webdocs/docs/plans/plan-069_2026-12-20_thong-nhat-giao-dien-layouts-va-live-preview-ba-studio.md) · [guide-004](file:///d:/webdocs/docs/guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md)
- **Kế nhiệm (Tiếp theo):** Chờ chủ dự án chốt phương án kiến trúc để lập kế hoạch tái chuẩn hóa (`plan-070`)

> [!IMPORTANT]
> Mọi số liệu file, đường dẫn và phán quyết trong báo cáo này được đối chiếu trực tiếp từ cây mã nguồn `src/lib/` và bộ đăng ký UI `src/app/` của cả 3 studio ngày 2026-12-20 (loại trừ `index.ts` / `index.tsx`). **Không sửa bất kỳ dòng mã nguồn nào trong đợt kiểm toán này.**

---

## Phần 1 — Tổng kiểm kê toàn bộ Component không bỏ sót (`src/lib/` vs UI Catalog `src/app/`)

### 1.1. Bảng đối chiếu định lượng 3 studio trên cả 5 ngăn

| Ngăn (`slot`) | `slidekit-studio` (Source `src/lib/` vs UI) | `remotion-studio` (Source `src/lib/` vs UI) | `mdx-book-studio` (Source `src/lib/` vs UI) |
| :--- | :--- | :--- | :--- |
| **`core/`** | **24 file nguồn** (gồm `AnimationSequence.tsx` là UI wrapper). UI hiển thị `core` qua chế độ Dev (`4` mục mô tả tĩnh `SLIDE_CORE_SPECS`). | **29 file nguồn + 36 `.d.ts` rác** trong `core/dist/` (**trong đó 15 file là React UI motion components** như `Fade`, `SpringSlide`, `StaggerGroup`, `StrokeDraw`!). UI `SHOWCASE_ITEMS` ghi `21` mục `core`; sidebar Dev ghi `6`. | **12 file nguồn** — **sạch 100% Zero-Visual-Chrome** (`links/`, `preferences/`, `progress/`, `runtime/`, `state/`, `text/`, `tokens/`). UI Dev hiện `4` mục `CORE_SPECS`. |
| **`layouts/`** | **5 file nguồn** (`ComparisonSlideLayout`, `FocusSlideLayout`, `GridSlideLayout`, `SlideLayoutShell`, `SplitSlideLayout`) / **5 UI** (đã có Live Preview sau `plan-069`). | **6 file nguồn** (5 frame: `ComparisonFrame`, `FocusInsetFrame`, `BentoGridFrame`, `VideoFrame`, `SplitFrame` + `layoutMath.ts`) + **13 `.d.ts` rác** trong `layouts/dist/` / **UI hiển thị `14` mục** (lấy từ `libraryId === 'general'`, trộn cả `FastSceneView`, `FastTableView`, `VideoLowerThird`, `VideoStepBadge`, `VideoStageLayout`, `VideoSafeAreaBox`!). | **5 file nguồn** (`ComparisonBlockLayout`, `FocusBlockLayout`, `GridBlockLayout`, `BookSectionShell`, `SplitBlockLayout`) / **5 UI** (đã có Live Preview sau `plan-069`). |
| **`primitives/`** | **40 file nguồn** (gồm 4 file `shared/*`, 7 `diagrams/*`, 6 `typography/*`, 5 `animation/*`, 5 `overlays/*`, 4 `surfaces/*`, 4 `signatures/*`, 3 `media/*`, 1 `effects/*`, 1 `code/*`) / **36 UI** — nhưng UI `PRIMITIVE_REGISTRY` lại **kéo 7 chart & 2 code từ `domains/` vào `Primitives`**. | **59 file nguồn + 59 `.d.ts` rác** trong `primitives/dist/` / **38 UI** (`libraryId === 'primitives'`, thiếu nhiều file thật như `VideoRichMathText`, `VideoScientificNumber`, `VideoAnnotatedEquation`, `VideoEquationDerivation`, `CameraRig`, `CameraContext`, `TitleCard`, `TopicPillBar`, `CodeSnippet`, `MediaFrame` và 7 `diagrams/*`). | **25 file nguồn / 18 UI** — **thiếu 6 component thật + 1 helper không xuất hiện trên UI**: `code/code-view.tsx`, `media/audio-view.tsx`, `media/book-image.tsx`, `media/simulation-view.tsx`, `media/video-player.tsx`, `media/video-view.tsx` (và `typography/render-inline.tsx`). |
| **`domains/`** | **59 file nguồn:** `48` `Slide*` canonical + `7` `charts/general/*` + `2` `code/standalone/*` + `2` `shared/*` / **UI hiển thị `48+7`** (kéo ngược 7 `diagrams` từ `primitives/` sang `Domains`). | **~204+ component nguồn** (`48` `Video*` canonical + `~156` component native across `math/fastcalc`, `math/fastgeo`, `math/fastgraph`, `math/space3d`, `math/standalone`, `physics/fast*`, `physics/standalone`, `chemistry/fast*`, `chemistry/standalone`, `charts/faststats`, `charts/general`, `code/standalone`) + **hàng trăm `.d.ts` rác trong `domains/*/dist/`** (tổng cộng 432 file trong `domains/`!). UI `SHOWCASE_ITEMS`: `math: 73, physics: 31, chemistry: 20, charts: 34, code: 12` = **170 mục** (nhãn sidebar ghi `180+`). | **50 file nguồn:** `48` `Book*` canonical + `dispatcher/domain-figure-view.tsx` + `shared/theme.ts` / **48 UI** (sạch nhất và khớp nhất trong 3 studio!). |
| **`compute/`** | **7 file nguồn** (`engines/*`, `runtime/scene-helpers.ts`, `theme/theme-mapper.ts`, `views/fast-scene-view.tsx`, `views/fast-table-view.tsx`) / **2 UI** (2 thẻ text chết, không live preview). | **11 file nguồn** (thêm 4 file con `engines/math/fast{calc,geo,graph,stats}.ts`) / **UI hiển thị `2` nhưng bấm sidebar lại lọc bằng từ khóa `searchQuery = 'Fast'`**, đồng thời `FastSceneView` & `FastTableView` lại bị xếp vào `libraryId === 'general'` (`Layouts`)! | **9 file nguồn** (`engines/*`, `runtime/{check-svg,disk-cache,run-figure}.ts`, `theme/figure-palette.ts`, `views/fast-{scene,table}-view.tsx`) / **2 UI** (2 thẻ text chết, không live preview). |

### 1.2. Các điểm rác / build artifact nghiêm trọng trong `src/lib/` của `remotion-studio`

- `remotion-studio/src/lib/core/dist/` chứa **36 file `.d.ts`**.
- `remotion-studio/src/lib/layouts/dist/` chứa **13 file `.d.ts`**.
- `remotion-studio/src/lib/primitives/dist/` chứa **59 file `.d.ts`**.
- `remotion-studio/src/lib/domains/*/dist/` chứa **hàng trăm file `.d.ts`** (riêng `domains/` lên tới **432 file** khi tính cả `dist/`).

> [!WARNING]
> Việc build artifact `.d.ts` nằm lẫn bên trong `src/lib/*/dist/` khiến công cụ kiểm đếm, tìm kiếm mã nguồn, bundler và các agent AI đều bị nhiễu nghiêm trọng về quy mô thực tế của thư viện (ví dụ `primitives` trông như 118 file trong khi chỉ có 59 file nguồn).

---

## Phần 2 — 6 Lỗ hổng kiến trúc mang tính sống còn

### Lỗ hổng 1 — Nghịch lý "2 bản đồ trái ngược" giữa `src/lib/` và UI Catalog
Cây thư mục `src/lib/` và giao diện `src/app/` đang kể **hai câu chuyện khác nhau** cho người dùng và lập trình viên:
- **`slidekit-studio`:** `7` file `charts/general/*` và `2` file `code/standalone/*` nằm ở `src/lib/domains/` trên đĩa, nhưng UI lại hiển thị chúng bên trong **`Primitives`**; ngược lại, `7` sơ đồ `primitives/diagrams/*` nằm ở `src/lib/primitives/` trên đĩa, nhưng UI lại kéo sang **`Domains (48+7)`**.
- **`remotion-studio`:** `FastSceneView` & `FastTableView` nằm ở `src/lib/compute/views/`, nhưng trên UI lại mang `libraryId: 'general'` và hiện ở **`Layouts`** cùng với `VideoLowerThird`, `VideoStepBadge`, `VideoSafeAreaBox`. Ngăn `Domains` trên đĩa có `48` `Video*` + `~156` native, nhưng `SHOWCASE_ITEMS` chỉ liệt kê `170`, còn sidebar ghi `180+`.
- **`mdx-book-studio`:** `src/lib/primitives/` có **25 file nguồn**, nhưng UI chỉ hiển thị **18** — ẩn mất 6 component thực sự dùng cho sách (`code-view`, `audio-view`, `book-image`, `simulation-view`, `video-player`, `video-view`) cùng helper `render-inline`.

### Lỗ hổng 2 — Vi phạm nguyên tắc "Zero-Visual-Chrome Core"
Theo `guide-004` Mục 3.1B, `src/lib/core/` **chỉ chứa headless runtime/tokens/utils/state/timeline**, cấm chứa UI hiển thị. Thực tế:
- **`remotion-studio/src/lib/core/motion/`** chứa **15 React UI components** trực tiếp render DOM/SVG (`Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `ArcMotion`, `BlurFocusReveal`, `FlipCard3D`, `MaskedRise`, `PrismSplitReveal`, `EmphasisImpulse`, `MorphContainer`, `MotionChoreography`, `StaggerGroup`, `StrokeDraw`, `SvgMotionGroup`).
- **`slidekit-studio/src/lib/core/animation/AnimationSequence.tsx`** là React UI wrapper nằm trong `core/`.
- Chỉ duy nhất **`mdx-book-studio/src/lib/core/`** sạch 100% đúng chuẩn Zero-Visual-Chrome.

### Lỗ hổng 3 — Loạn ranh giới bên trong `primitives/`
Ngăn `primitives/` đang bị biến thành "thùng chứa vạn năng" cho đủ mọi tầng trừu tượng:
- **Chứa nhầm `Layouts`:** `BentoShowcaseGrid.tsx` và `MarginaliaLayout.tsx` (ở `slidekit-studio/src/lib/primitives/signatures/`).
- **Chứa nhầm `Domains` / `Compound`:** `ArchitectureNodeCanvas.tsx`, `LiveFormulaInspector.tsx` (ở `slidekit-studio/src/lib/primitives/signatures/`).
- **Chứa nhầm `Core` runtime:** `CameraContext.tsx` (ở `remotion-studio/src/lib/primitives/effects/camera/`).
- **Chứa nhầm `Templates` (Ngăn 6):** `TitleCard.tsx` (ở `remotion-studio/src/lib/primitives/overlays/`).
- **Trùng lặp kép ngay trong cùng 1 thư mục `primitives/typography/`:**
  - `remotion-studio`: tồn tại song song `RichMathText` vs `VideoRichMathText`, `ScientificNumber` vs `VideoScientificNumber`, `AnnotatedEquation` vs `VideoAnnotatedEquation`, `EquationSweep` vs `VideoEquationDerivation`.
  - `slidekit-studio`: tồn tại song song `EquationDerivation` vs `SlideEquationDerivation`, `MathBlock` vs `SlideRichMathText` / `SlideAnnotatedEquation`.

### Lỗ hổng 4 — Xung đột phân loại chéo giữa `primitives/` và `domains/`
- **`code` bị xé làm 2 nơi:** `primitives/code/` (`CodeBlock`, `CodeSnippet`, `code-view`) vs `domains/code/` (`*CodeWindow`, `*CodeDiff`, `*TraceTable`, `standalone/DiffCodeBlock`, `standalone/TerminalBlock`).
- **`diagrams` chồng lấn `domains/math/`:**
  - `VennOverlapDiagram` (ở `primitives/diagrams/`) vs `*VennProbability` (ở `domains/math/`).
  - `HierarchyTreeGraph` (ở `primitives/diagrams/`) vs `GraphTreeHierarchyView` (ở `domains/math/fastgraph/`).
- **`charts/general/` trùng 1-1 với Canonical `domains/charts/`:**
  - `slidekit-studio/src/lib/domains/charts/general/` (`BarChartBlock`, `LineAreaChart`, `DonutGaugeRing`, `ScatterPlotMatrix`...) trùng với `SlideBarChart`, `SlideLineChart`, `SlidePieDonutChart`, `SlideScatterRegression`.
  - `remotion-studio/src/lib/domains/charts/general/` (12 file: `BarChart`, `LineChart`, `PieDonutChart`, `RadarChart`, `HeatmapMatrix`, `DataTable`, `KpiStatCard`...) trùng trực tiếp với bộ `Video*` canonical.

### Lỗ hổng 5 — Ngăn 5 `compute/` là "Ngăn Ma" trên giao diện
- Trên cả 3 studio, UI ngăn `Compute (js-compute)` chỉ hiện **2 thẻ text chết** (`FastSceneView`, `FastTableView`) — **không có live preview, không có schema/props thật, không có ví dụ chạy trực tiếp**.
- Nặng hơn ở **`remotion-studio`**: `FastSceneView` và `FastTableView` bị gắn `libraryId: 'general'` (nên chui vào **`Layouts`**!), còn khi người dùng bấm vào ngăn `Compute` trên sidebar, `handleSelectComponentSlot('compute')` chỉ đặt **`setSearchQuery('Fast')`** — lọc ăn may theo chữ `'Fast'` trong tên!

### Lỗ hổng 6 — "Dual-Stack Bloat" ở `remotion-studio/src/lib/domains/`
`remotion-studio` đang duy trì **hai ngăn xếp song song khổng lồ**:
- Ngăn xếp **Canonical** (dùng chung `@webdocs/domain-visuals`): **48** component `Video*`.
- Ngăn xếp **Native cũ**: **~156** component (`math/fastcalc`, `math/fastgeo`, `math/fastgraph`, `math/space3d`, `math/standalone`, `physics/fast*`, `physics/standalone`, `chemistry/fast*`, `chemistry/standalone`, `charts/faststats`, `charts/general`, `code/standalone`).
- Nhiều cặp trùng chức năng **1-1 hoàn toàn** nhưng khác API/props (`VideoVariationTable` vs `CalcVariationTable`, `VideoSignTable` vs `CalcSignTable`, `VideoNumberLine` vs `CalcNumberLine`, `VideoCoordinatePlane` vs `CalcCoordinatePlane`, `VideoUnitCircle` vs `CalcUnitCircle`, `VideoBohrAtom` vs `GenChemBohrAtom`, `VideoBoxPlot` vs `StatBoxPlot`, `VideoHistogram` vs `StatHistogram`, `VideoForceVector` vs `MechForceVector`, `VideoElectricCircuit` vs `EmElectricCircuit`, `VideoCodeWindow` vs `CodeWindow`, `VideoCodeDiff` vs `CodeDiff`...). Hậu quả: tăng gấp đôi chi phí bảo trì, kiểm thử và khiến người dùng cuối không biết nên chọn cái nào.

---

## Phần 3 — Ma trận 5 trục phân loại chuẩn quốc tế (5-Axis Taxonomy)

Mọi component muốn sống lâu dài, không tranh cãi và AI/người đều đặt đúng chỗ ngay lần đầu phải vượt qua **5 câu hỏi nhị phân theo thứ tự từ trên xuống**:

| Trục | Câu hỏi phân loại | Kết quả → Ngăn đúng |
| :--- | :--- | :--- |
| **Trục 1: Runtime vs Visual** | Là logic thuần / context / tokens / hook / store (không tự vẽ UI DOM/SVG)? | **Có** → `core/` (hoặc `compute/` nếu thuộc `js-compute` / `SceneIR`) · **Không** → đi tiếp Trục 2 |
| **Trục 2: Domain-Agnostic vs Domain-Specific** | Phụ thuộc tri thức môn học (Toán/Lý/Hóa/Thống kê/Thuật toán) **hoặc** biểu đồ dữ liệu định lượng? | **Có** → `domains/<subject>/` · **Không** → đi tiếp Trục 3 |
| **Trục 3: Spatial Container vs Content Atom** | Nhiệm vụ chính là chia không gian cho `children`/slots mà không chứa nội dung riêng? | **Có** → `layouts/` · **Không (nguyên tử nội dung / trang trí)** → `primitives/` |
| **Trục 4: Canonical vs Studio-Native** | Có thể biểu diễn 1-1 trên cả 3 hình thái (Video / Slide / Book) qua `@webdocs/domain-visuals`? | **Có** → gắn badge **`Đồng bộ 100%`** (`synced-100`) · **Không (chỉ phục vụ 1 studio)** → **`Đặc thù Studio`** (`studio-native`) |
| **Trục 5: Single Source of Truth** | Đã có component canonical cùng chức năng trong cùng studio chưa? | **Có** → **Cấm tạo bản song song ngang hàng**; chỉ được ủy quyền render, đánh dấu `legacy`/`native-only`, hoặc hợp nhất dần vào 1 API duy nhất |

*(Riêng **ngăn 6 `slide/ | video/ | book/`** giữ các Template 28 mục, vỏ trình diễn đặc thù đầu ra như `SlideDeck`, `TitleCard`, `BookPageTurner`.)*

---

## Phần 4 — Bảng đối chiếu & phán quyết đích danh cho từng nhóm đặt nhầm / trùng lặp

| Studio | Nhóm / Component | Vị trí hiện tại | Phán quyết theo 5 trục | Hành động chuẩn hóa |
| :--- | :--- | :--- | :--- | :--- |
| **Remotion** | 15 React UI motion (`Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `ArcMotion`, `BlurFocusReveal`, `FlipCard3D`, `MaskedRise`, `PrismSplitReveal`, `EmphasisImpulse`, `MorphContainer`, `MotionChoreography`, `StaggerGroup`, `StrokeDraw`, `SvgMotionGroup`) | `core/motion/` | Vi phạm Trục 1 (có render DOM/SVG) | **Di chuyển** sang `primitives/motion/` (giữ pure math ở `core/timeline/` & `core/motion/`). |
| **SlideKit** | `AnimationSequence.tsx` | `core/animation/` | Vi phạm Trục 1 (UI wrapper) | **Di chuyển** sang `primitives/animation/`. |
| **Remotion** | `CameraContext.tsx` | `primitives/effects/camera/` | Vi phạm Trục 1 (Context headless) | **Di chuyển** sang `core/runtime/`. |
| **SlideKit** | `BentoShowcaseGrid.tsx`, `MarginaliaLayout.tsx` | `primitives/signatures/` | Vi phạm Trục 3 (Spatial Container) | **Di chuyển** sang `layouts/` (hoặc gộp làm biến thể của `GridSlideLayout` / `FocusSlideLayout`). |
| **SlideKit** | `ArchitectureNodeCanvas.tsx`, `LiveFormulaInspector.tsx` | `primitives/signatures/` | Vi phạm Trục 2/3 (Compound/Domain) | **Gắn rõ** là `Compound Signature` (`studio-native`) hoặc đưa sang `slide/` nếu chỉ phục vụ slide đặc thù. |
| **Remotion** | `TitleCard.tsx` | `primitives/overlays/` | Là Template mở đầu (Ngăn 6) | **Di chuyển / liên kết** sang `video/templates/` (tránh lẫn với overlay nguyên tử). |
| **Remotion** | `FastSceneView`, `FastTableView` | `src/lib/compute/views/` nhưng UI ở **`Layouts`** | Vi phạm ranh giới `compute/` ↔ `layouts/` | **Khóa cứng** `libraryId: 'compute'`, xóa khỏi `Layouts`; thay `searchQuery = 'Fast'` bằng lọc theo slot thật. |
| **Remotion** | `VideoRichMathText` vs `RichMathText`, `VideoScientificNumber` vs `ScientificNumber`, `VideoAnnotatedEquation` vs `AnnotatedEquation`, `VideoEquationDerivation` vs `EquationSweep` | Trùng trong `primitives/typography/` | Vi phạm Trục 5 (trùng kép 1-1) | **Hợp nhất** API / tách rõ canonical `Video*` (xuất chính) vs native `Motion*` (ẩn khỏi catalog chính hoặc gắn tab `Native`). |
| **SlideKit** | `EquationDerivation` vs `SlideEquationDerivation`, `MathBlock` vs `SlideRichMathText` | Trùng trong `primitives/typography/` | Vi phạm Trục 5 | **Hợp nhất** để mỗi khái niệm typography chỉ còn 1 component chuẩn trên UI. |
| **SlideKit** | 7 `charts/general/*` (`BarChartBlock`, `LineAreaChart`, `DonutGaugeRing`, `ScatterPlotMatrix`, `DataTableBlock`, `KpiMetricTile`, `ProgressBenchmarkBar`) | `src/lib/domains/charts/general/` nhưng UI ở **`Primitives`** | Vi phạm Trục 2 + nghịch lý 2 bản đồ | **Khóa cứng** về `Domains → Charts` (hoặc tách rõ `KPI/DataCard` phi thống kê nếu giữ ở `Primitives`). |
| **Remotion** | 12 `charts/general/*` | `src/lib/domains/charts/general/` | Vi phạm Trục 5 (trùng canonical `Video*Chart`) | **Ẩn khỏi luồng mặc định**, gắn cờ `studio-native` hoặc hợp nhất vào `Video*`. |
| **SlideKit** | 7 `diagrams/*` (`TimelineRail`, `ProcessChevronFlow`, `CycleRadialDiagram`, `HierarchyTreeGraph`, `MatrixQuadrant2x2`, `VennOverlapDiagram`, `ConnectorAnnotation`) | `src/lib/primitives/diagrams/` nhưng UI kéo sang **`Domains`** | Nghịch lý 2 bản đồ | **Giữ đúng 1 nơi:** `Primitives → Diagrams` trên cả đĩa lẫn UI ở cả 3 studio (đúng chuẩn `guide-004`). |
| **SlideKit** | `code/standalone/{DiffCodeBlock, TerminalBlock}` | `src/lib/domains/code/standalone/` nhưng UI ở **`Primitives`** | Nghịch lý 2 bản đồ | **Đồng bộ 1-1:** đưa về `Domains → Code` (hoặc `Primitives → Code` thống nhất cho cả 3 studio). |
| **MDX-Book** | `code-view`, `audio-view`, `book-image`, `simulation-view`, `video-player`, `video-view` | `src/lib/primitives/` nhưng **ẩn khỏi UI** | Thiếu sót kiểm kê UI | **Bổ sung đầy đủ** vào Gallery `Primitives` của `mdx-book-studio` để UI khớp 100% nguồn `src/lib/primitives/`. |
| **Remotion** | `~156` component native trong `domains/{math,physics,chemistry,charts,code}/{fast*,space3d,standalone}` | `src/lib/domains/` | Vi phạm Trục 5 (Dual-Stack Bloat) | **Phân tầng rõ 2 lớp** trên UI: mặc định hiện **48 `Video*` Canonical**, gom `~156` native vào bộ lọc/chế độ **`Chuyên sâu (Native)`** để hết gây rối. |
| **Remotion** | Toàn bộ thư mục `src/lib/*/dist/*.d.ts` | Nằm lẫn trong `src/lib/` | Rác build artifact | **Tách hẳn** output build ra ngoài `src/` (như `dist-lib/` ở gốc gói) và thêm vào `.gitignore` / kiểm định CI. |

---

## Phần 5 — Đề xuất Kiến trúc 5 Ngăn Chuẩn Mực Mới (So sánh 2 Phương án chiến lược)

### Phương án A (Khuyến nghị mạnh) — Giữ 5 ngăn của `guide-004` nhưng siết chặt 100% ranh giới 5 trục & đồng nhất 1-1 `src/lib/` ↔ UI

| Ngăn | Được phép chứa | Cấm tuyệt đối | Mục tiêu UI |
| :--- | :--- | :--- | :--- |
| **1. `Core`** *(Dev only)* | Context, Providers, Tokens, Theme, Pure Math/Geometry, State/Timeline/Step, Hooks, Text/Link helpers | Mọi component render DOM/SVG trực quan | Hiện đúng kiến trúc runtime headless, có sơ đồ luồng dữ liệu |
| **2. `Layouts`** | Đúng **5 khung bố cục cốt lõi** (`Shell`, `Split`, `Grid`, `Focus`, `Comparison`) + các frame mở rộng đặc thù (đặt riêng tab `Native`) | HUD, overlay trang trí, `FastSceneView`, `FastTableView` | Live Preview wireframe thật 100% trên cả 3 studio |
| **3. `Primitives`** | Khối UI nguyên tử **phi môn học**: `Typography`, `Overlays`, `Surfaces`, `Media`, `Diagrams` (7 sơ đồ tư duy), `Motion/Effects` (video/slide), `Code` cơ bản | Biểu đồ thống kê/định lượng (`Bar/Line/Pie/Scatter`), Domain visuals, Context headless, Template mở đầu | UI khớp 1-1 file nguồn, không lặp tên nhóm, phân loại rõ `Đồng bộ 100%` vs `Đặc thù Studio` |
| **4. `Domains`** | Toàn bộ **48 Canonical** (`Slide*`/`Video*`/`Book*`) theo 5 môn (`Math`, `Physics`, `Chemistry`, `Charts`, `Code`) + tab phụ `Native` cho mở rộng riêng studio | Kéo `Diagrams` từ `Primitives` sang; trộn 200+ native lẫn vào Canonical mặc định | Mặc định sạch **48/48**, công tắc xem thêm `Native` nếu cần |
| **5. `Compute`** | `engines/`, `runtime/`, `theme-mapper/`, `views/` (`FastSceneView`, `FastTableView`) kết nối 12 gói `js-compute` & `@webdocs/scene-renderer` | Để bị đẩy sang `Layouts` hay lọc ăn may theo chữ `'Fast'` | **Có Live Preview thật** render `SceneIR` + bảng `faststats` mẫu ngay trong ngăn `Compute` |

**Ưu điểm:** Bảo toàn tương thích với `guide-004`, 22 mục kiểm định `verify-interface-symmetry.mjs` và toàn bộ hệ tài liệu từ `plan-051` → `plan-069`; tách bạch tuyệt đối giữa tầng Compute/SceneIR và tầng UI; giảm chi phí refactor so với thay đổi số ngăn.

### Phương án B (Để cân nhắc) — Hợp nhất `Compute` vào `Core` thành 4 ngăn (`Core & Compute`, `Layouts`, `Primitives`, `Domains`)

- **Ưu điểm:** UI gọn còn 4 ngăn vì `Compute` hiện chỉ có 2 component view (`FastSceneView`, `FastTableView`).
- **Nhược điểm lớn:** Phá vỡ hợp đồng `COMPUTE_VISUAL_CONTRACT v3` và CI Mục 5/10; trộn lẫn tầng runtime headless (`Core`) với tầng cầu nối dữ liệu/renderer (`Compute` — có cả UI view); làm mờ vai trò chiến lược của hệ sinh thái 12 gói `js-compute`.
- **Kết luận:** **Không khuyến nghị** hợp nhất — **Phương án A** vượt trội cả về tính đúng đắn kỹ thuật lẫn sự sống còn dài hạn của dự án.

---

## Phần 6 — 4 Quyết định chiến lược cần chủ dự án chốt trước khi lập `plan-070`

1. **Chọn Phương án A (giữ 5 ngăn chuẩn, siết ranh giới 5 trục + đồng nhất 1-1 `src/lib/` ↔ UI)** hay Phương án B (gộp còn 4 ngăn)?
2. **Vị trí chuẩn của `Diagrams (7)` và `Code` cơ bản:** khóa cứng **`Diagrams (7)` thuộc `Primitives → Diagrams`** ở cả đĩa lẫn UI (bỏ kéo sang `Domains` ở SlideKit), và thống nhất rõ ranh giới **`code` cơ bản** (`Primitives → Code` vs `Domains → Code`)?
3. **Chính sách đối với `~156` component Native trong `remotion-studio/src/lib/domains/` và 15 UI motion trong `core/motion/`:**
   - Mặc định UI `Domains` của Remotion chỉ hiện **48 `Video*` Canonical** + công tắc bật **`Xem bản Native (~156)`**?
   - Tách riêng rác `.d.ts` trong `remotion-studio/src/lib/*/dist/` ra ngoài `src/`?
4. **Hồi sinh ngăn 5 `Compute`:** chuyển `FastSceneView` & `FastTableView` đúng về `Compute` (gỡ khỏi `Layouts` ở Remotion, bỏ lọc ăn may `'Fast'`), và dựng **Live Preview `SceneIR` thật** cho ngăn `Compute` trên cả 3 studio?
