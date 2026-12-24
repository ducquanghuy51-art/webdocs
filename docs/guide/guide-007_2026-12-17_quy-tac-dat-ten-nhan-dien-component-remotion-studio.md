# Quy chuẩn Đặt tên Nhận diện Nhóm, Đối tượng & Vai trò Component trong `remotion-studio` (`guide-007`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Toàn bộ `js-interface-packages/remotion-studio` (`src/lib/`, `src/app/showcase/`, `examples/`)
- **Tiền nhiệm (Trước đó):** [guide-004](guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md) · [rev-031](../reviews/rev-031_2026-12-17_tai-danh-gia-phan-nhom-va-dat-ten-remotion-component.md) · [rev-032](../reviews/rev-032_2026-12-17_danh-gia-khat-khe-core-primitives-va-general-presentation.md)
- **Kế nhiệm (Tiếp theo):** *(tài liệu chuẩn mực hiện hành)*

> **Nguyên tắc Vàng (Self-Describing Naming):** Chỉ cần đọc tên một component, hook, adapter hoặc ID nhóm là phải nhận diện ngay **3 chiều thông tin**:
> 1. **Thuộc nhóm / ngăn nào?** (`Core`, `Primitives`, `Layouts & Stages`, `Video Templates`, `Domains`, `Compute`)
> 2. **Dành cho đối tượng nào?** (`dev-backend` | `author-advanced` | `end-user`, và `Canonical Đa Studio` vs `Native Remotion`)
> 3. **Dùng để làm gì & gắn gói/lệnh `Fast*` nào?**

---

## 1. Ma trận Quy ước Đặt tên theo Đối tượng & Nhóm Chức năng

### 1.1. Tầng Hạ tầng Dev / Backend (`audience: 'dev-backend'`)
*(Ẩn mặc định khỏi chế độ Người dùng cuối trên Showcase; chỉ dùng cho lập trình viên phát triển thư viện hoặc tích hợp.)*

| Loại thành phần | Quy ước đặt tên | Vị trí lưu trữ bắt buộc | Ví dụ chuẩn |
| :--- | :--- | :--- | :--- |
| **Context & Provider** | `<Domain>Context`, `<Domain>Provider`, hook `use<Domain>` | `core/runtime/` hoặc `domains/<subject>/contexts/` | `ThemeContext`, `SeedProvider`, `CoordinateContext`, `useGeometryCanvas` |
| **Compute Data Adapter** | `from<FastPkg><Entity>` | `compute/engines/<subject>/<fastpkg>.ts` | `fromFastCalcVariation`, `fromFastStatsOutliers` |
| **Compute Domain Adapter** | `from<FastPkg><Entity>ToDomain` | `compute/engines/<subject>/<fastpkg>.ts` | `fromFastCalcVariationToDomain`, `fromFastStatsBoxToDomain` |
| **Compute SceneIR Builder** | `build<FastPkg><Topic>Scene` | `compute/engines/<subject>/<fastpkg>.ts` | `buildFastGraphDijkstraScene`, `buildFastStatsScene` |
| **Compiler & Pure Helpers** | `compile*`, `parse*`, `resolve*`, `*Math.ts`, `*Utils.ts` | `video/compiler/`, `core/utils/`, `layouts/math/` | `compileVideoScript`, `resolveVideoScriptAssets`, `layoutMath.ts` |

### 1.2. Tầng Core Motion (`libraryId: 'core'`, `audience: 'author-advanced'`)

| Nhóm con | Quy ước đặt tên | Ví dụ chuẩn |
| :--- | :--- | :--- |
| **Transitions (`core/motion/transitions/`)** | Danh từ/Động từ hiệu ứng trực tiếp (không thêm tiền tố `Video*`) | `Fade`, `SpringSlide`, `ClipWipe`, `ScalePop`, `MaskedRise`, `ArcMotion`, `BlurFocusReveal`, `FlipCard3D`, `PrismSplitReveal`, `EmphasisImpulse` |
| **Orchestration & SVG (`core/motion/{orchestration,svg}/`)** | `<VaiTro>Group` / `<VaiTro>Container` / `<HanhDong>Draw` | `StaggerGroup`, `MorphContainer`, `MotionChoreography`, `SvgMotionGroup`, `StrokeDraw` |

### 1.3. Tầng Primitives (`libraryId: 'primitives'`, `audience: 'author-advanced' | 'end-user'`)

| Nhóm con | Quy ước đặt tên | Ví dụ chuẩn |
| :--- | :--- | :--- |
| **Typography** | `<TenCongDung>` (không gắn môn học) | `Latex`, `SvgLatex`, `KineticText`, `AnimatedNumber`, `EquationSweep` |
| **Surfaces** | `<VatLieu>Surface` / `<HieuUng>Card3D` / `VideoSurfaceCard` | `GlassSurface`, `TiltCard3D`, `ShimmerSheen`, `VideoSurfaceCard` |
| **Overlays cơ bản** | `TitleCard`, `CalloutBox`, `VideoCallout` | `TitleCard`, `CalloutBox` |
| **Attention & Camera** | `<CongCuChuY>Mask|Sweep|Wave|Callout|Rig|Stack|Trail` | `SpotlightMask`, `HighlighterSweep`, `PulseWave`, `LeaderCallout`, `CameraRig`, `DepthParallaxStack`, `MotionBlurTrail` |
| **Backdrops & Atmosphere** | `<HoaTiet>Backdrop` / `<KhiQuyen>Overlay` | `AuroraMeshBackdrop`, `DotGridBackdrop`, `BlueprintGridBackdrop`, `ConstellationBackdrop`, `FilmGrainOverlay`, `AtmosphericVignette` |

### 1.4. Tầng Layouts & Stages (`libraryId: 'general'`, `audience: 'end-user'`)

| Nhóm con | Quy ước đặt tên | Ví dụ chuẩn |
| :--- | :--- | :--- |
| **Khung Bố cục thuần (`layouts/`)** | **`<KieuChia>Frame`** | `SlideFrame`, `SplitFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame` |
| **Sân khấu & Tỷ lệ (`video/stage/`)** | **`Video<NenTang>Stage`** / `VideoSceneShell` / `VideoStageLayout` / `VideoSafeAreaBox` | `VideoYoutubeStage`, `VideoVerticalShortStage`, `VideoSocialFeedStage` |
| **HUD & Điều hướng (`video/navigation/`)** | **`Video<VaiTroHUD>`** | `VideoLowerThird`, `VideoStepBadge`, `VideoBeatOverlay`, `VideoProgressTrack` |
| **Hiển thị `js-compute` (`compute/views/`)** | **`Fast<DauRa>View`** | `FastSceneView`, `FastTableView` |

### 1.5. Tầng Video Templates (`libraryId: 'templates'`, `audience: 'end-user'`)

- Bắt buộc đặt tên theo mẫu: **`Video<MucDichSuPham>Scene`** (28 mục đích chuẩn theo `CANONICAL_TEMPLATE_PURPOSES`).
- Phân nhóm theo **5 thư mục sư phạm** (không gắn số đếm kỹ thuật `(26)` vào tên nhóm):
  - `opening/` (`Mở bài & Dẫn nhập`): `VideoLessonIntroScene`, `VideoAgendaRoadmapScene`, `VideoSectionDividerScene`, `VideoNarrativeHookScene`
  - `theory/` (`Lý thuyết & Định lý`): `VideoConceptDefinitionScene`, `VideoIntuitionAnalogyScene`, `VideoKeyTakeawayQuoteScene`, `VideoTheoremProofScene`, `VideoTheoremCorollaryScene`, `VideoPropertyAxiomsScene`
  - `analysis/` (`Phân tích & Trực quan`): `VideoSplitComparisonScene`, `VideoPillarGridScene`, `VideoVisualSpotlightScene`, `VideoTimelineEvolutionScene`, `VideoDataStoryChartScene`, `VideoProcessFrameworkScene`
  - `practice/` (`Thực hành & Mã nguồn`): `VideoStepDerivationScene`, `VideoCodeWalkthroughScene`, `VideoWorkedExampleScene`, `VideoSummaryChecklistScene`, `VideoClosingQaScene`, `VideoSystemArchitectureScene`
  - `stem/` (`Kịch bản STEM`): `VideoFunctionAnalysisScene`, `VideoPhysicsForceDiagramScene`, `VideoPhysicsExperimentLabScene`, `VideoChemistryReactionScene`, `VideoChemistryMolecularScene`, `VideoAlgorithmTraceScene`

---

## 2. Quy tắc Nhận diện trong Ngăn `domains/` (Đa Studio vs Native & Gói `Fast*`)

### 2.1. Phân biệt `Canonical · Đa Studio` vs `Native · Remotion`
- **Bản chuẩn Đa Studio (`canonical-cross-studio`):** Bắt buộc mang tiền tố **`Video*`** (`VideoVariationTable`, `VideoBoxPlot`, `VideoBohrAtom`...) nằm tại gốc `domains/<subject>/Video*.tsx` theo `guide-004`.
- **Bản Native Remotion (`native-remotion`):** Không dùng tiền tố `Video*`, phân lớp vào thư mục con theo gói tương thích và vai trò.

### 2.2. Phân biệt 3 vai trò trong `domains/`
1. **Khung chứa có Context (Stage/Canvas mẹ):** Mang tiền tố nhóm tương ứng + hậu tố **`*Canvas`**, **`*Plane`**, **`*Stage`** (`GeometryCanvas`, `CalcCoordinatePlane`, `Space3DCanvas`, `GraphCanvas`, `PhysicsStage`).
2. **Lớp vẽ con & Thành phần chuyên đề (`domains/<subject>/<pkg>/`):**
   - **Toán (`domains/math/`):**
     - `fastgeo/`: bắt buộc tiền tố **`Geo*`** (`GeoPoint`, `GeoLine`, `GeoCircle`, `GeoVector`, `GeoTheoremBadge`...).
     - `space3d/`: bắt buộc tiền tố **`Space*`** (`Space3DCanvas`, `SpaceOxyzAxes`, `SpaceSegment`, `SpacePlane`, `SpaceSphere`, `SpaceVector3D`, `SpacePolyhedron3D`, `SpacePlaneSlice`, `SpaceDihedralAngleMarker`).
     - `fastcalc/`: bắt buộc tiền tố **`Calc*`** (`CalcCoordinatePlane`, `CalcAnimatedCurve`, `CalcVariationTable`, `CalcSignTable`, `CalcNumberLine`, `CalcUnitCircle`, `CalcVector`, ...).
     - `fastgraph/`: bắt buộc tiền tố **`Graph*`** (`GraphCanvas`, `GraphNode`, `GraphEdge`, `Graph*View`).
     - `standalone/` Đại số & Chứng minh: bắt buộc tiền tố **`Alg*`** (`AlgFormulaReveal`, `AlgStepDerivation`, `AlgTermGrouping`, `AlgModularCircle`).
     - `standalone/` Xác suất & Tổ hợp (`FastStats`): bắt buộc tiền tố **`Stat*`** (`StatProbabilityTree`, `StatVennDiagram`, `StatCombinatorialGrid`).
     - Các layer con đặt trong `layers/` và bắt buộc ghi `@requires <ParentCanvas>` trong JSDoc.
   - **Vật lý (`domains/physics/`):** Phân thư mục theo gói, dùng tiền tố gói/phân ngành: **`Mech*`** (`fastmechanicdynamics/`), **`Thermo*`** (`fastthermodynamics/`), **`Em*`** (`fastelectromagnetics/`), **`Quantum*`** (`fastnuclearquantum/`), **`Wave*` / `Optics*`** (`standalone/`), giữ `PhysicsStage` làm stage gốc.
   - **Hóa học (`domains/chemistry/`):** Phân thư mục theo gói, dùng tiền tố gói/môn: **`GenChem*`** (`fastgeneralchemistry/`), **`OrgChem*`** (`fastorganicchemistry/`), **`InorgChem*`** (`fastinorganicchemistry/`), **`AppChem*`** (`fastappliedchemistry/`), **`Chem*`** (`standalone/`).
   - **Lập trình (`domains/code/`):** Toàn bộ component Native đặt trong `standalone/` và bắt buộc dùng tiền tố **`Code*`** (`CodeWindow`, `CodeLineHighlighter`, `CodeTerminalConsole`, ...).
3. **Widget độc lập (`Charts UI` vs `FastStats`):**
   - **`domains/charts/general/` (UI tổng quát):** Dùng hậu tố **`*Chart`** (`BarChart`, `LineChart`, `PieDonutChart`, `FunnelChart`, `WaterfallChart`, `ComboChart`, `RadarChart`), **`*Table`** (`DataTable`, `TraceTruthTable`), **`*Card`** (`KpiStatCard`), **`*Matrix`** (`HeatmapMatrix`, `ComparisonMatrix`).
   - **`domains/charts/faststats/` (Thống kê & Xác suất `FastStats`):** Đặt trong `faststats/`, bắt buộc dùng tiền tố **`Stat*`** (`StatSummaryPanel`, `StatOutlierFencePlot`, `StatBoxPlot`, `StatHistogram`, ...) và khai báo `compatibleCommands` trong `classification.ts`.

---

## 3. Quy tắc Đặt tên Showcase ID, Nhãn Nhóm & Tệp Ví dụ

1. **Nhãn nhóm (`LIBRARY_SUBGROUPS.label`):**
   - Nhóm gắn gói tính toán: **`<Chủ đề> (<FastPackage>)`** (ví dụ `Hình học Phẳng & Tọa độ (FastGeo)`, `Thống kê Mô tả & Phân phối (FastStats)`).
   - Nhóm UI tổng quát: **`<Chủ đề> (UI)`** (ví dụ `Biểu đồ So sánh & Tỷ trọng (UI)`).
   - **Cấm** dùng chữ `"Tương thích"` hoặc con số kiểm đếm kỹ thuật như `(26)`.
2. **ID nhóm (`subgroupId`) & ID mục (`item.id`):**
   - `subgroupId`: `<libraryId>-<slug>` (ví dụ `charts-faststats-descriptive`, `charts-ui-comparison`, `templates-opening`).
   - `item.id`: `<libraryId>-<kebab-case-name>` (hoặc `video-template-<purpose>`, `example-<slug>`).
3. **Tệp ví dụ (`examples/videos/`):**
   - Bắt buộc theo mẫu: **`<FastPkg>[_<FastPkg2>...]_<STT>_<ChuDePascal>_<LenhNoiBat>.tsx`**
   - Ví dụ: `FastStats_02_KiemDinhGiaThuyet_statHypothesisTest.tsx`, `FastCalc_13_TichPhanXacDinh_computeIntegral.tsx`.

---

## 4. Checklist Kiểm tra Tên gọi trước khi Hoàn tất Tác vụ

- [ ] Đã rà soát toàn bộ `src/lib/` (`core/`, `layouts/`, `primitives/`, `domains/`, `video/navigation/`, `video/templates/`, `compute/`) để bảo đảm component mới **không trùng lặp hoặc chồng chéo** với ngăn khác.
- [ ] Tên file `.tsx` trùng khớp chính xác với tên component export chính (`<ComponentName>.tsx`).
- [ ] Component thuộc nhóm `Fast*` đã khai báo đầy đủ `compatibleCommands` (tên hàm có thật trong `js-compute-packages`) tại `classification.ts`.
- [ ] Tên nhóm trên Showcase dùng chuẩn `<Chủ đề> (<FastPackage>)` hoặc `<Chủ đề> (UI)`, không chứa `"Tương thích"` hay `(26)`.
- [ ] `filePath` trong `registry.tsx` tồn tại thực tế trên đĩa và vượt qua `tests/app/showcase/classification.test.ts`.
- [ ] Không vi phạm `guide-004` (`node scripts/verify-interface-symmetry.mjs` đạt **13/13 PASS**).
