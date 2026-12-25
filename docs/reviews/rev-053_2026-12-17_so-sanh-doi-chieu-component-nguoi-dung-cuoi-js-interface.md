# So sánh Đối chiếu Component Người dùng Cuối trên Các Thư viện `js-interface` (`rev-053`)

- **Ngày đối chiếu:** 2026-12-17
- **Phạm vi:** Toàn bộ **component người dùng cuối** (exported React components, không tính tầng `core/` backend) trong 5 ngăn hiển thị (`layouts/`, `primitives/`, `domains/`, `compute/views/`, và Ngăn 6 `video/` | `slide/` | `book/`) của 3 studio thuộc `js-interface-packages/`: `remotion-studio`, `slidekit-studio`, `mdx-book-studio`.
- **Tiền nhiệm (Trước đó):** [rev-052](rev-052_2026-12-17_hau-kiem-toan-thu-vien-remotion-theo-design-001-v2.md) · [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md) · [design-001 v2.0](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-051](../plans/plan-051_2026-12-17_dong-bo-ngan-han-phan-loai-ten-goi-va-chuan-ui-js-interface.md) · [plan-052](../plans/plan-052_2026-12-17_mo-rong-trung-han-primitives-diagrams-va-40-domain-visuals-js-interface.md) · [plan-053](../plans/plan-053_2026-12-17_kien-truc-dai-han-mot-nguon-chan-ly-ba-hinh-thai-js-interface.md)

---

## 1. Bảng Tổng quan Số lượng & Mức độ Đồng bộ theo 5 Ngăn Hiển thị

*(Số liệu thực đo bằng quét AST/export trên mã nguồn hiện hành, không tính các context/provider nội bộ và tầng `core/`.)*

| Ngăn hiển thị | `remotion-studio` | `slidekit-studio` | `mdx-book-studio` | Trạng thái đồng bộ |
| :--- | :---: | :---: | :---: | :--- |
| **1. `layouts/` (Khung bố cục)** | `5` | `5` | `5` | ✅ **Đối xứng 100% về chức năng** *(cần chỉnh tên `SlideFrame` ở Remotion)* |
| **2. `primitives/` (Nguyên tử UI)** | `49` | `43` | `8` | 🔴 **Phân mảnh & lệch ranh giới phân loại** *(SlideKit có `data/`+`diagrams/`; MDX-Book quá mỏng)* |
| **3. `domains/` (Chuyên ngành STEM)** | `181` | `26` | `27` | 🟡 **26 lõi Canonical đối xứng 100%** · **Phần mở rộng chênh 7×** |
| **4. `compute/views/` (`js-compute`)** | `2` | `2` | `2` | ✅ **Đối xứng 100%** (`FastSceneView`, `FastTableView`) |
| **5. Ngăn 6 (`video/` \| `slide/` \| `book/`)** | `44` | `45` | `54` | ✅ **28/28 Templates & 4/4 Themes đối xứng** *(khác biệt tự nhiên theo medium)* |
| **Tổng component người dùng cuối** | **`281`** | **`120`** | **`96`** | **Cấu trúc khung đồng bộ tốt · Độ sâu component chưa đều** |

---

## 2. Bảng Đối chiếu Chi tiết Từng Nhóm Component

### 2.1. Ngăn `layouts/` — 5 Khung Bố cục Cốt lõi

| Slot | Chức năng chung | `remotion-studio` | `slidekit-studio` | `mdx-book-studio` | Đánh giá đồng bộ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `split/` | Chia 2 vùng (`60/40`, `70/30`, `golden`) | `SplitFrame` | `SplitSlideLayout` | `SplitBlockLayout` | ✅ Đồng bộ |
| `grid/` | Lưới Bento / đa ô | `BentoGridFrame` | `GridSlideLayout` | `GridBlockLayout` | ✅ Đồng bộ |
| `focus/` | Vùng trọng tâm + marginalia / PiP | `FocusInsetFrame` | `FocusSlideLayout` | `FocusBlockLayout` | ✅ Đồng bộ |
| `comparison/` | So sánh 2–3 cột song song | `ComparisonFrame` | `ComparisonSlideLayout` | `ComparisonBlockLayout` | ✅ Đồng bộ |
| `shell/` | Vỏ khung trình bày chính | `SlideFrame` *(lệch tên)* | `SlideLayoutShell` | `BookSectionShell` | ⚠️ `remotion-studio` đặt tên `SlideFrame` dễ nhầm với `slidekit` |

---

### 2.2. Ngăn `primitives/` — Nhóm Nguyên tử Trình bày & Hiệu ứng

| Tiểu nhóm | `remotion-studio` (`49`) | `slidekit-studio` (`43`) | `mdx-book-studio` (`8`) | Nhận xét lệch pha & khoảng trống |
| :--- | :--- | :--- | :--- | :--- |
| **`typography/`** | **17** (`VideoTypography`, `RichMathText`, `Latex`, `ScientificNumber`, `BulletRevealList`, `AnnotatedEquation`, `KaraokeCaption`, `KineticText`, `EquationSweep`, `InlineEmphasisText`, `RotatingText`, `AnimatedNumber`, `TimecodeCounter`...) | **2** (`EquationDerivation`, `MathBlock`) | **0** *(chỉ có helper `render-inline` nội bộ)* | 🔴 `mdx-book-studio` thiếu hẳn bộ component `typography/` công khai cho sách |
| **`overlays/`** | **7** (`CalloutBox`, `SectionHeader`, `TitleCard`, `FloatingNotice`, `SpeechBubble`, `TopicPillBar`...) | **5** (`CalloutBox`, `FootnoteReferenceBar`, `QuotePullBlock`, `StepItem`, `SumiInkAnnotation`) | **1** (`BookCallout`) | 🟡 Chưa thống nhất bộ primitive chú thích (`FootnoteReferenceBar`, `SectionHeader`) |
| **`surfaces/`** | **3** (`GlassSurface`, `ShimmerSheen`, `TiltCard3D`) | **4** (`BlueprintSpecSheet`, `DiagramFrame`, `EditorialTheoremCard`, `LiquidGlassPanel`) | **1** (`BookSurfaceCard`) | 🟡 SlideKit tách thẻ theo trường phái (`EditorialTheoremCard`, `BlueprintSpecSheet`) |
| **`media/`** | **1** (`MediaFrame`) | **3** (`BeforeAfterCompare`, `DeviceMockupFrame`, `MediaMaskFrame`) | **5** (`AudioView`, `BookImage`, `SimulationView`, `VideoPlayer`, `VideoView`) | 🟡 Đặc thù theo medium nhưng `BeforeAfterCompare` rất hữu ích cho cả Book & Video |
| **`code/`** | **1** (`CodeSnippet`) | **3** (`CodeBlock`, `DiffCodeBlock`, `TerminalBlock`) | **1** (`CodeView`) | ⚠️ SlideKit đặt `DiffCodeBlock`, `TerminalBlock` ở `primitives/` thay vì `domains/code/` |
| **`effects/` + `animation/`** | **20** (`CompositeBackdrop`, 6 `*Backdrop`, `SpotlightMask`, `HighlighterSweep`, `LeaderCallout`, `PulseWave`, `CameraRig`, `MotionBlurTrail`...) | **7** (`FocusSpotlightLens` + 6 animation: `KineticText`, `MotionBlock`, `MotionPathTrack`, `OdometerRollContent`, `SvgPathDraw`, `AnimationOverlayLayer`) | **0** *(tĩnh / in ấn)* | ✅ Hợp lý theo bản chất động (Video/Slide) vs tĩnh (Book) |
| **`data/`** | **0** *(đặt ở `domains/charts/general/`)* | **7** (`BarChartBlock`, `LineAreaChart`, `DonutGaugeRing`, `DataTableBlock`, `KpiMetricTile`, `ProgressBenchmarkBar`, `ScatterPlotMatrix`) | **0** *(đặt ở `domains/charts/`)* | 🔴 **Lệch ranh giới phân loại:** cùng là biểu đồ UI nhưng SlideKit để ở `primitives/`, Remotion để ở `domains/` |
| **`diagrams/`** | **0** *(mới có template `VideoTimelineEvolutionScene`)* | **7** (`TimelineRail`, `ProcessChevronFlow`, `CycleRadialDiagram`, `HierarchyTreeGraph`, `MatrixQuadrant2x2`, `VennOverlapDiagram`, `ConnectorAnnotation`) | **0** | 🔴 **Khoảng trống lớn:** 7 sơ đồ tư duy tổng quát ở SlideKit chưa có mặt ở Remotion & MDX-Book |
| **`signatures/`** | **0** | **4** (`ArchitectureNodeCanvas`, `BentoShowcaseGrid`, `LiveFormulaInspector`, `MarginaliaLayout`) | **0** | 🟡 Bố cục đặc trưng của SlideKit |

---

### 2.3. Ngăn `domains/` — Component Chuyên ngành STEM (`26 Canonical` vs Mở rộng)

| Môn học | Lõi chung 26 Canonical (`Slide*` \| `Video*` \| `Book*`) | Mở rộng riêng `remotion-studio` (`155` bổ sung) | Mở rộng riêng `slidekit` / `mdx-book` | Khoảng trống cần đồng bộ |
| :--- | :--- | :--- | :--- | :--- |
| **`charts/`** | **5** (`BarChart`, `BoxPlot`, `Histogram`, `LineChart`, `ScatterRegression`) | **+28** (`16` `Stat*` cho `FastStats` + `12` UI charts tổng quát) | `0` *(ngoài 7 chart ở `primitives/data/` của SlideKit)* | 🔴 Cần đưa nhóm `FastStats` cốt lõi (phân phối, KĐ giả thuyết, khoảng tin cậy) sang Slide & Book |
| **`math/`** | **6** (`CoordinatePlane`, `GeometryCanvas`, `GraphCanvas`, `NumberLine`, `SignTable`, `VariationTable`) | **+71** (`25` `Calc*`, `18` `Geo*`, `8` `Graph*`, `14` `Space*`, `4` `Alg*`, `3` `Stat*`...) | `0` | 🟡 Các widget phổ dụng (`CalcUnitCircle`, `CalcRiemannSum`, `AlgStepDerivation`) nên có bản Slide/Book |
| **`physics/`** | **5** (`ElectricCircuit`, `EnergyLevel`, `ForceVector`, `RayOpticsBench`, `ThermoCycleDiagram`) | **+27** (`Mech*`, `Wave*`, `Optics*`, `Thermo*`, `Em*`, `Quantum*`) | `0` | 🟡 Cân nhắc đưa 5–8 mô phỏng cơ bản lên `@webdocs/domain-visuals` |
| **`chemistry/`** | **7** (`BohrAtom`, `ElectrochemicalCell`, `EnergyProfile`, `MoleculeDiagram`, `OrbitalBox`, `PeriodicTableHighlight`, `TitrationBench`) | **+17** (`GenChem*`, `OrgChem*`, `InorgChem*`, `AppChem*`, `Chem*`) | `0` | ✅ Lõi 7 component đã bao phủ tốt nhất trong 5 môn |
| **`code/`** | **3** (`CodeDiff`, `CodeWindow`, `TraceTable`) | **+12** (`CodeAnnotation`, `CodeExecutionWatchPanel`, `CodeFileTreeExplorer`, `CodeStepPlayer`, `CodeTerminalConsole`...) | `0` *(ngoài 3 file ở `primitives/code/` của SlideKit)* | ⚠️ Cần thống nhất ranh giới `CodeDiff`/`Terminal` giữa `primitives/` và `domains/` |
| **`dispatcher/`** | — | — | `mdx-book`: `DomainFigureView` (1) | ✅ Bridge riêng cho `<FastFigure>` trong MDX |

---

### 2.4. Ngăn `compute/views/` & Ngăn 6 Đặc thù (`video/` | `slide/` | `book/`)

| Nhóm | `remotion-studio` | `slidekit-studio` | `mdx-book-studio` | Trạng thái đồng bộ |
| :--- | :--- | :--- | :--- | :--- |
| **`compute/views/`** | `FastSceneView`, `FastTableView` (`2`) | `FastSceneView`, `FastTableView` (`2`) | `FastSceneView`, `FastTableView` (`2`) | ✅ **Đối xứng 100%** cho 12/12 gói `js-compute-packages` |
| **`templates/` (28 mục đích)** | `28` `Video*Scene` + `VideoSceneScaffold` + `TheoryRichText` (`30`) | `28` `Slide*Template` + `diagrams` (`29`) | `28` `Book*Section` + 4 widget bài tập (`book-exercise-*`, `book-solutions-tabs`) (`32`) | ✅ **Đối xứng 28/28** theo 5 nhóm (`opening` 4, `theory` 6, `analysis` 6, `practice` 6, `stem` 6) |
| **`stage/`** | `VideoStageLayout`, `VideoSceneShell`, `VideoSafeAreaBox`, `VideoYoutubeStage`, `VideoVerticalShortStage`, `VideoSocialFeedStage`, `VideoSequenceFlow` (`7`) | `SlideStage`, `SlideDeck`, `SlideFlowContainer` (`3`) | `BookPage`, `BookToc`, `BookLessonView`, `BookBlockView`, `BookLessonHeader`... (`10`) | ✅ Phù hợp đặc thù medium (Khung 16:9/9:16 vs Deck vs Trang sách) |
| **`navigation/`** | `7` (`VideoTimelineControls`, `VideoProgressTrack`, `VideoChapterIndex`, `VideoLowerThird`...) | `13` (`SlidePresenterControls`, `SlideStepProgress`, `SlideOverviewSearch`, `SlideMorphElement`...) | `10` (`BookReaderToolbar`, `BookPageTurner`, `BookSearch`, `BookProgressWidgets`...) | ✅ Phù hợp đặc thù điều hướng từng medium |
| **`themes/`** | `4` (`editorial`, `modern`, `blueprint`, `chalkboard`) | `4` (`editorial`, `modern`, `blueprint`, `chalkboard`) | `4` (`editorial`, `modern`, `blueprint`, `chalkboard`) | ✅ **Đối xứng 100%** |

---

## 3. Kiểm toán Tính Đồng bộ & Thống nhất Toàn Hệ sinh thái

| Trục kiểm toán | Điểm đồng bộ | Thực trạng & Nguyên nhân |
| :--- | :---: | :--- |
| **1. Kiến trúc 6 ngăn & `compute/`** | `9.5 / 10` | Được khóa cứng bởi `verify-interface-symmetry.mjs` (13/13 PASS): `core/`, `layouts/`, `primitives/`, `domains/`, `compute/`, Ngăn 6. |
| **2. Lõi 26 Canonical + 28 Templates + 4 Themes** | `9.5 / 10` | Dùng chung `@webdocs/domain-visuals` & `@webdocs/scene-renderer`, bảo đảm 1 kịch bản/nội dung render được cả Video, Slide, Book. |
| **3. Ranh giới `primitives/` vs `domains/`** | `5.0 / 10` | **Điểm lệch lớn nhất:** `slidekit-studio` để biểu đồ (`data/`) và code (`code/`) trong `primitives/`, trong khi `remotion-studio` để ở `domains/`. `mdx-book-studio` thì gần như bỏ trống `primitives/typography/`. |
| **4. Quy ước đặt tên** | `6.5 / 10` | `remotion-studio` đã chuẩn hóa tiền tố theo `guide-007` (`Calc*`, `Geo*`, `Stat*`, `Mech*`...) nhưng còn `SlideFrame` ở `layouts/shell/`; `mdx-book-studio` dùng tên file `kebab-case` (`book-callout.tsx`) trong khi `remotion`/`slidekit` dùng `PascalCase`. |
| **5. Chuẩn UI & Kiểm định thị giác (`design-001` v2.0)** | `6.0 / 10` | `remotion-studio` đã nâng cấp toàn diện lên `design-001` v2.0 (spacing 8px, `L0–L3`, `measureMaxCh`, 6 archetypes, Playwright Gate v2 168/168 PASS), nhưng `slidekit-studio` và `mdx-book-studio` **chưa áp dụng** đồng bộ chuẩn này. |

---

## 4. Định hướng Phát triển Chiến lược trong Tương lai

### 4.1. Ngắn hạn (Đồng bộ hóa Phân loại, Tên gọi & Chuẩn UI — P0)
1. **Chuẩn hóa ranh giới `primitives/` vs `domains/` trong `guide-004`:**
   - Quy định dứt khoát: mọi biểu đồ dữ liệu (`BarChartBlock`, `LineAreaChart`, `DonutGaugeRing`...) thuộc `domains/charts/general/`, mọi component IDE/Diff/Terminal thuộc `domains/code/`; `primitives/` chỉ giữ thành phần **nguyên tử phi môn học** (`typography`, `overlays`, `surfaces`, `media`, `diagrams`, `effects`).
2. **Dọn lệch tên gọi cục bộ:**
   - Đổi `SlideFrame` trong `remotion-studio/src/lib/layouts/shell/` sang `VideoFrame` (hoặc `SceneFrame`) để khớp với `remotion-studio`.
   - Thống nhất quy ước đặt tên file ở `mdx-book-studio` (hoặc ghi nhận ngoại lệ rõ trong `guide-004`).
3. **Nhân rộng `design-001` v2.0 sang `slidekit-studio` & `mdx-book-studio`:**
   - Đưa thang spacing 8px, `measureMaxCh`, `tabular-nums`, Surface Elevation `L0–L3` và bài đo Playwright bounding-box sang 28 `Slide*Template` và 28 `Book*Section` để cả 3 studio có cùng chuẩn thẩm mỹ.

### 4.2. Trung hạn (Bù đắp Khoảng trống Giá trị Cao nhất giữa 3 Studio — P1)
1. **Nâng cấp `primitives/` cho `mdx-book-studio` (từ `8` → `~20` component):**
   - Bổ sung bộ đọc sách khoa học thiết yếu: `BookRichMathText`, `BookScientificNumber`, `BookAnnotatedEquation`, `BookSectionHeader`, `BookBeforeAfterCompare`, `BookTimelineRail`.
2. **Phổ cập nhóm 7 Sơ đồ Tư duy (`diagrams/`) từ `slidekit-studio` sang `remotion-studio` & `mdx-book-studio`:**
   - 7 component (`TimelineRail`, `ProcessChevronFlow`, `CycleRadialDiagram`, `HierarchyTreeGraph`, `MatrixQuadrant2x2`, `VennOverlapDiagram`, `ConnectorAnnotation`) có giá trị sư phạm rất cao cho cả Video và Sách giáo trình — nên chuẩn hóa thành nhóm `primitives/diagrams/` dùng chung ở cả 3 studio.
3. **Mở rộng lõi `@webdocs/domain-visuals` từ `26` → `~40` Canonical Domain Visuals:**
   - Ưu tiên đưa các component `FastStats` (`StatConfidenceIntervalPlot`, `StatHypothesisTestStage`, `StatDiscretePMFChart`, `StatSummaryPanel`) và Toán/Lý/Hóa cốt lõi (`CalcUnitCircle`, `CalcRiemannSum`, `AlgStepDerivation`) từ `remotion-studio` lên tầng lõi chung để `slidekit-studio` và `mdx-book-studio` tự động có đủ cặp `Slide*` / `Book*`.

### 4.3. Dài hạn (Kiến trúc "1 Nguồn Chân lý — 3 Hình thái Trình diễn" — P2)
- **Tách lõi hình học/SVG thuần (`stateless` & `frame-agnostic`) vào `@webdocs/domain-visuals`:** Các biểu đồ và hình vẽ khoa học thuần SVG không phụ thuộc `useSafeFrame()` nên được kết xuất từ 1 nguồn chung duy nhất; 3 studio chỉ giữ lớp vỏ đặc thù:
  - `remotion-studio`: biên đạo chuyển động theo frame (`useMotionProgress`), lồng tiếng/karaoke, xuất 16:9 & 9:16.
  - `slidekit-studio`: điều khiển từng nhịp trình chiếu (`StepItem`, `PresenterControls`), hiệu ứng chuyển slide.
  - `mdx-book-studio`: tối ưu typography đọc dài, in ấn/PDF, bài tập tương tác & lời giải ẩn/hiện (`book-exercise-*`).
