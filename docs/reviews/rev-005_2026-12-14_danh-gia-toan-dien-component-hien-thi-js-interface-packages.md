# Đánh giá Toàn diện `rev-005`: Hệ thống Component Hiển thị trong `js-interface-packages` (Chung – Đặc thù – Kết nối `js-compute-packages`)

**Ngày lập:** 2026-12-14  
**Phạm vi:** `js-interface-packages/scene-renderer`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`  
**Tiền nhiệm / Liên quan:** [rev-004](rev-004_2026-12-14_danh-gia-co-che-su-dung-va-hien-thi-js-compute-trong-js-interface-packages.md) · [plan-014](../plans/plan-014_2026-12-14_tich-hop-4-goi-hoa-hoc-vao-interface-va-fastdocs.md) · [plan-015](../plans/plan-015_2026-12-14_chuan-hoa-unified-scene-view-va-fast-scene-interactive.md)

---

## 1. Tổng quan Kiến trúc 3 Tầng Hiển thị

Hệ sinh thái `js-interface-packages` phân tách các component hiển thị thành **3 tầng rõ rệt**:

| Tầng | Vai trò | Phạm vi áp dụng |
| :--- | :--- | :--- |
| **Tầng 1 — Hiển thị Chung (UI & Layout Primitives)** | Trình bày văn bản, công thức KaTeX, mã nguồn, bảng biểu, biểu đồ phổ thông, khung bố cục. | Dùng chung ở mọi bài giảng/video/sách, không gắn với một môn học cụ thể. |
| **Tầng 2 — Hiển thị Đặc thù Môi trường & Miền (Domain/Medium Components)** | Các component tối ưu cho đặc thù từng đầu ra: Slide `1280×720` (`slides/`), Video diễn hoạt theo frame (`@lib/math`, `@lib/physics`, `@lib/chemistry`, `@lib/charts`, `@lib/code`), Sách đọc dài & in ấn (`ExerciseView`, `SolutionsTabs`, `SimulationView`, `paged.css`). | Gắn với ngữ nghĩa sư phạm hoặc cơ chế tương tác/animation riêng của từng studio. |
| **Tầng 3 — Hiển thị từ `js-compute-packages` (Compute-Driven Visuals)** | Nhận `SceneIR`, chuỗi SVG/Canvas, hoặc kết quả tính toán thuần từ 12 gói `js-compute-packages` để hiển thị thống nhất qua `@webdocs/scene-renderer` (`UnifiedSceneView`) hoặc bộ adapter. | Bảo đảm tính chính xác toán–lý–hóa học và đồng bộ hình vẽ giữa cả 3 studio & sách. |

---

## 2. Kiểm kê & Đánh giá Chi tiết Từng Gói

### 2.1. `@webdocs/scene-renderer` — Lõi Hiển thị Chung `SceneIR`

- **Thành phần cốt lõi:**
  - [UnifiedSceneView.tsx](file:///d:/webdocs/js-interface-packages/scene-renderer/src/UnifiedSceneView.tsx): Render SVG thuần từ `SceneIR` cho đủ **12/12 primitive** (`line`, `polyline`, `polygon`, `circle`, `ellipse`, `rect`, `text`, `arrow`, `curved-arrow`, `arc`, `symbol`, `path`), hỗ trợ cả `coordinateSpace: 'world' | 'screen'` qua `resolveScenePoint`, playback theo bước (`stepIndex`) hoặc liên tục (`progress`), lớp phủ KaTeX (`dom-overlay` & `svg-foreign-object`), hover `hitTest` và `fallbackSvg`.
  - **Các module hỗ trợ:** `viewport.ts` (`normalizeViewportPadding` cho `number`, tuple `[t, r, b, l]`, `{ top, right, bottom, left }`), `theme-bridge.ts` (8 theme giao diện ↔ 12 theme `js-compute`, kiểm định WCAG AA `>= 4.5`), `playback.ts`, `latex-overlay.ts`, `hit-test.ts`, `types.ts` (`FAST_COMPUTE_PACKAGES` đủ 12 gói Toán – Vật lý – Hóa học).
- **Đánh giá:** Là "nguồn sự thật hiển thị" trung tâm, gọn, chạy sạch trong cả trình duyệt (Slide/Video/Web) lẫn SSR.

---

### 2.2. `slidekit-studio` (Cổng `3002`, Khung `1280×720`)

#### A. Component Hiển thị Chung (`src/slide-kit/primitives/` — 36 primitives)
- **`core/` (7):** `CodeBlock`, `DiagramFrame`, `DiffCodeBlock`, `EquationDerivation`, `MathBlock`, `StepItem`, `TerminalBlock`.
- **`data/` (7):** `BarChartBlock`, `DataTableBlock`, `DonutGaugeRing`, `KpiMetricTile`, `LineAreaChart`, `ProgressBenchmarkBar`, `ScatterPlotMatrix`.
- **`diagrams/` (7):** `ConnectorAnnotation`, `CycleRadialDiagram`, `HierarchyTreeGraph`, `MatrixQuadrant2x2`, `ProcessChevronFlow`, `TimelineRail`, `VennOverlapDiagram`.
- **`media/` (6):** `BeforeAfterCompare`, `CalloutBox`, `DeviceMockupFrame`, `FootnoteReferenceBar`, `MediaMaskFrame`, `QuotePullBlock`.
- **`signatures/` (9):** `ArchitectureNodeCanvas`, `BentoShowcaseGrid`, `BlueprintSpecSheet`, `EditorialTheoremCard`, `FocusSpotlightLens`, `LiquidGlassPanel`, `LiveFormulaInspector`, `MarginaliaLayout`, `SumiInkAnnotation`.

#### B. Component Đặc thù Slide (`src/slide-kit/slides/` & `engine/`)
- **26 mẫu slide hoàn chỉnh** chia theo mục đích sư phạm (mỗi mẫu hỗ trợ đủ 3 theme `academic-editorial`, `obsidian-kinetic`, `blueprint-studio`): `agenda-roadmap`, `algorithm-trace`, `chemistry-molecular`, `chemistry-reaction`, `closing-qa`, `code-walkthrough`, `concept-definition`, `data-story-chart`, `function-analysis`, `intuition-analogy`, `key-takeaway-quote`, `lesson-intro`, `narrative-hook`, `physics-experiment-lab`, `physics-force-diagram`, `pillar-grid`, `process-framework`, `section-divider`, `split-comparison`, `step-derivation`, `summary-checklist`, `system-architecture`, `theorem-proof`, `timeline-evolution`, `visual-spotlight`, `worked-example`.
- **Engine trình chiếu:** `SlideDeck`, `SlideStage`, `StepContext`, 32 hiệu ứng chuyển cảnh (`transitions/`) và 42 hiệu ứng chuyển động (`animations/`).

#### C. Component Lấy từ `js-compute-packages` (`src/slide-kit/compute/`)
- **`FastSceneSvg`** & **`FastSceneInteractive`**: Cả hai hiện đều ủy quyền về `UnifiedSceneView` (sau `plan-015`), bảo đảm hiển thị đủ 12/12 primitive, đồng bộ nét vẽ với `remotion-studio` và `mdx-book-studio`.
- **`FastSceneCanvas`**: Render trực tiếp qua `renderCanvas` (Canvas 2D với `devicePixelRatio` và `fallbackSvg` nếu lỗi).
- **`FastTableView`**: Chuyển đổi `Table` của `js-compute` sang `DataTableBlock` qua `convertFastTableToBlockData`.
- **`FastComputeErrorBox`**: Hiển thị lỗi chuẩn hóa `Fast*Error` an toàn trên slide.
- **14 Adapters (`adapters.ts`):** Kết nối đủ 12 gói (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`, 4 gói Vật lý, 4 gói Hóa học).

---

### 2.3. `remotion-studio` (Cổng `3003`, Video `1920×1080` / `1080×1920`)

#### A. Component Hiển thị Chung (`src/libs/core/` & `general/`)
- Khung sân khấu & bố cục video: `StageLayout`, `SplitFrame`, `TitleCard`, `ComparisonFrame`, `FocusInsetFrame`, `DotGridBackdrop`, `BlueprintGridBackdrop`.
- Diễn hoạt & công thức an toàn theo frame: `Fade`, `Latex` (KaTeX `svg-foreign-object`), `KineticText`, `useVideoTheme`, `useSafeFrame` (cấm tuyệt đối CSS animation không xác định theo thời gian).

#### B. Component Đặc thù Theo Miền (`src/libs/` — 136+ components)
- **`math/` (54+):** `CoordinatePlane`, `VariationTable`, `SignTable`, `RiemannSum`, `TaylorApproximation`, `SlopeField`, `GeometryCanvas`, `Space3DCanvas`, `OxyzAxes`, `Polyhedron3D`, `SolidOfRevolution`, `GraphCanvas`, `GraphAlgorithmPlayer`, `FlowNetworkView`, `ProbabilityTree`, `VennDiagram`, `FormulaReveal`, `StepDerivation`, v.v.
- **`physics/` (29):** `ElectricCircuit`, `ElectromagneticInduction`, `FieldLines2D`, `ForceVector`, `InclinedPlaneRig`, `PulleySystem`, `CollisionTrack`, `CircularMotionRig`, `PendulumRig`, `SpringOscillator`, `RigidBodyPivot`, `KeplerOrbit`, `ThermoCycleDiagram`, `GasPistonChamber`, `RayOpticsBench`, `StandingWave`, `WaveInterference2D`, `YoungSlitPattern`, `EnergyLevelDiagram`, `NuclearDecayView`, v.v.
- **`chemistry/` (17):** `BohrAtom`, `OrbitalDiagram`, `PeriodicTableHighlight`, `MoleculeDiagram`, `OrganicStructureBuilder`, `CrystalLattice3D`, `EnergyProfile`, `HessCycleDiagram`, `ReactionEquation`, `ReactionKineticsView`, `EquilibriumShiftLab`, `PhaseDiagramPT`, `ElectrochemicalCell`, `TitrationBench`, `BeakerVessel`, `LabApparatus`, `SpectrumAnalyzer`.
- **`charts/` (23):** `BarChart`, `BoxPlotChart`, `ComboChart`, `ComparisonMatrix`, `ConfidenceIntervalPlot`, `ContingencyTableView`, `DataTable`, `DiscretePMFChart`, `FunnelChart`, `GrowthRateChart`, `HeatmapMatrix`, `HistogramChart`, `HypothesisTestStage`, `KpiStatCard`, `LineChart`, `MarkovChainView`, `MonteCarloConvergence`, `PieDonutChart`, `RadarChart`, `ScatterRegressionChart`, `StatSummaryPanel`, `TraceTruthTable`, `WaterfallChart`.
- **`code/` (13):** `CodeAnnotation`, `CodeContext`, `CodeDiff`, `CodeReveal`, `CodeStepPlayer`, `CodeWindow`, `ExecutionWatchPanel`, `FileTreeExplorer`, `HttpApiPlayground`, `LineHighlighter`, `NotebookCodeCell`, `PseudocodeBlock`, `TerminalConsole`.

#### C. Component Lấy từ `js-compute-packages` (`src/adapters/jsCompute.tsx`)
- **Luồng 1 — `SceneIRCanvas`:** Bọc `UnifiedSceneView` với `mode: 'svg-foreign-object'` và `progress` tính từ `useSafeFrame()`, kèm 8 hàm dựng `SceneIR` cho Vật lý & Hóa học (`buildFastMechanicsProjectileScene`, `buildFastThermoCarnotScene`, `buildFastEmWaveScene`, `buildFastNuclearBohrScene`, `buildFastGeneralBohrScene`, `buildFastInorganicComplexScene`, `buildFastOrganicMoleculeScene`, `buildFastAppliedCftScene`).
- **Luồng 2 — Data Adapters sang `@lib/math` & `@lib/charts`:** Hơn 20 hàm chuyển đổi (`fromFastCalcVariation` → `<VariationTable />`, `fromFastCalcSignTable` → `<SignTable />`, `fromFastCalcDomain` → `<NumberLine />`, `fromFastStatsBoxGroup` → `<BoxPlotChart />`, `fromFastGraphShortestPath` → `<GraphAlgorithmPlayer />`, v.v.) để tận dụng animation từng thành phần đặc trưng của Remotion.

---

### 2.4. `mdx-book-studio` (Cổng `3100`) & `fastdocs` (Cổng `3000`)

#### A. Component Hiển thị Chung & Đặc thù Sách (`src/reader/` & `src/core/blocks.ts`)
- **Khối học thuật MDX (`BLOCKS`):** `Epigraph`, `Lead`, `Objectives`, `Definition`, `Theorem`, `Lemma`, `Corollary`, `Proof`, `Example`, `Remark`, `Warning`, `Exercise` (`ExerciseView`), `Hint`, `Solution`, `Solutions` (`SolutionsTabs`), `Steps`, `Step`, `Equation`, `Table`, `Figure`, `Reference`, `CodeView`, `StatementList`.
- **Điều hướng, tìm kiếm & bảo vệ nội dung:** `BookPage`, `BookToc`, `LessonHeader`, `LessonNav`, `PageTurner`, `Search`, `ReaderToolbar`, `ReaderOptions`, `LockedLesson` (cổng đọc `reader-gate`).
- **Đa phương tiện đặc thù sách tương tác:** `BookImage`, `SimulationView` (iframe HTML cách ly cho `.sim.ts`, hỗ trợ `3dmol` mô phỏng phân tử 3D), `AudioView`, `VideoView`.
- **3 Theme đọc & in ấn:** `classic`, `modern`, `notebook` + `paged.css` cho xuất bản/in PDF.

#### B. Component Lấy từ `js-compute-packages` (`FastSceneView` & `run-figure.ts`)
- **`FastSceneView`** (`src/reader/fast-scene-view.tsx`):
  - **Chế độ Web tương tác:** Gọi `UnifiedSceneView` (`mode: 'dom-overlay'`, `interactive`, điều khiển từng lớp `Trước` / `Sau` / `Đầy đủ`).
  - **Chế độ In ấn / PDF:** Giữ `div[data-part="fast-scene-print-fallback"]` render `fallbackSvg` do `renderSvg()` của chính gói compute sinh ra ở build-time (`run-figure.ts`).
  - **Phạm vi hỗ trợ:** Đủ 12/12 gói qua `<FastFigure engine="..." src="..." | preset="..." />`, minh họa đầy đủ tại `books/fast-compute-showcase/`.

---

## 3. Đánh giá Tổng hợp: Điểm Mạnh & Khuyến nghị Tiếp theo

### Điểm mạnh hiện tại
1. **Phân vai rõ ràng giữa 3 studio:** `slidekit-studio` mạnh về bố cục trình chiếu + motion nhẹ; `remotion-studio` mạnh về animation theo frame & thư viện component miền đồ sộ (136+ components); `mdx-book-studio` mạnh về cấu trúc học thuật, `reader-gate` và in ấn `paged.css`.
2. **Đã thống nhất lõi vẽ `SceneIR`:** Sau `plan-014` và `plan-015`, cả 3 nơi (`FastSceneSvg` + `FastSceneInteractive`, `SceneIRCanvas`, `FastSceneView`) đều đi qua `UnifiedSceneView` với 12/12 primitive và hỗ trợ đủ 12 gói Toán – Vật lý – Hóa học.

### Khoảng trống nhỏ & Khuyến nghị (nếu cần tối ưu sâu hơn)
1. **Ranh giới giữa `SceneIRCanvas` và `@lib/*` ở `remotion-studio`:** Hiện 12 gói compute có thể vẽ qua `SceneIRCanvas` (đồng nhất 100% với Slide & Sách), nhưng các component `@lib/chemistry` (17) và `@lib/physics` (29) vẫn nhận dữ liệu thô riêng; nếu cần, có thể bổ sung thêm vài adapter nhẹ chuyển kết quả `fastgeneralchemistry` / `fastinorganicchemistry` / `fastorganicchemistry` / `fastappliedchemistry` sang `@lib/chemistry` (`<BohrAtom />`, `<TitrationBench />`, `<ElectrochemicalCell />`, `<EnergyProfile />`) tương tự cách đã làm với `@lib/math` và `@lib/charts`.
2. **Kiểm tra `FastSceneCanvas` (`slidekit-studio`):** `FastSceneCanvas` hiện chưa có test unit riêng trong `compute-adapters.test.ts` với mock `Canvas2DContextLike`; nên bổ sung 1 test nhẹ để bảo đảm parity với `FastSceneSvg` / `FastSceneInteractive`.
3. **Đồng bộ `docs-portal` với `portal.mjs`:** Có thể cân nhắc thêm một thẻ hoặc liên kết tới `docs-portal` trong `scripts/portal.mjs` nếu muốn mở nhanh tài liệu 12 gói dạng VitePress bên cạnh `JSAtlas`.
