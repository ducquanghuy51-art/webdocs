# Báo cáo & Đánh giá Toàn diện Phân loại Remotion Component (`rev-030`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Thư viện component `js-interface-packages/remotion-studio/src/lib/` (6 ngăn, 363 tệp nguồn) và hệ thống phân loại, trưng bày trên Showcase (`src/app/showcase/`)
- **Tiền nhiệm (Trước đó):** [rev-015](rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md) · [rev-022](rev-022_2026-12-16_danh-gia-tuan-thu-js-interface-theo-guide-004.md)
- **Kế nhiệm (Tiếp theo):** [plan-039](../plans/plan-039_2026-12-17_phan-loai-va-chuan-hoa-remotion-component-tuan-thu-js-interface.md)

> **Tóm tắt điều hành:** Về mặt *tuân thủ cấu trúc 6 ngăn kỹ thuật* (`guide-004`), `remotion-studio` đạt 100% (`rev-022`). Tuy nhiên, về mặt **phân loại chức năng, phân tách đối tượng sử dụng (Dev/Backend vs Người dùng cuối), tổ chức nội bộ trong từng ngăn và quy ước đặt tên**, hệ thống component hiện tại đang bộc lộ **5 nhóm bất cập lớn** gây khó theo dõi, khó bảo trì và dễ nhầm lẫn khi sử dụng hoặc mở rộng.

---

## 1. Bức tranh Hiện trạng (Số liệu Kiểm kê Thực tế)

### 1.1. Phân bổ tệp nguồn trong `src/lib/` (6 ngăn chuẩn)

| Ngăn (`src/lib/*`) | Số tệp `.ts`/`.tsx` *(trừ `dist/`)* | Thành phần chính bên trong | Vai trò thực tế |
| :--- | :---: | :--- | :--- |
| **`index.ts`** | **1** | Barrel xuất `VideoCore`, `VideoLayouts`, `VideoPrimitives`, `VideoDomains`, `VideoCompute`, `Video` | Điểm vào công khai của thư viện |
| **`core/`** | **36** | `runtime/` (5 file Context/Font), `timeline/` (5 file), `motion/` (16 file), `tokens/` (2), `types/` (1), `utils/` (5) | Hạ tầng runtime, timeline, token, hàm toán/màu & hiệu ứng motion nền |
| **`layouts/`** | **13** | 5 khung bố cục (`SlideFrame`, `SplitFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`) + `math/layoutMath.ts` | Khung dàn trang & tính toán layout |
| **`primitives/`** | **40** | `typography/` (6), `surfaces/` (5), `overlays/` (4), `code/` (2), `media/` (2), `effects/` (20: atmosphere, attention, backdrops, camera, temporal, `opticsMath.ts`) | Thành phần nội dung cơ sở & hiệu ứng thị giác |
| **`domains/`** | **190** | `math/` (63), `physics/` (36), `chemistry/` (27), `charts/` (31), `code/` (20), `native/` (1), `shared/` (1), `index.ts` (1) | Component chuyên ngành + 26 wrapper `Video*` |
| **`compute/`** | **8** | `engines/` (`math.ts`, `physics.ts`, `chemistry.ts`), `runtime/` (`scene-helpers.ts`), `theme/` (`theme-mapper.ts`), `views/` (`FastSceneView`, `FastTableView`), `index.ts` | Cầu nối 12 gói `js-compute-packages` |
| **`video/`** | **75** | `compiler/` (7), `navigation/` (13), `stage/` (13), `templates/` (35 — gồm 26 `Video*Scene`), `themes/` (6), `index.ts` (1) | Đặc thù video: compiler, stage, navigation, themes, 26 scene templates |
| **Tổng cộng** | **363** | — | — |

### 1.2. Phân bổ trên Web App Showcase (`src/app/showcase/registry.tsx` & `subgroups.ts`)

| `libraryId` trên Showcase | Số lượng mục (`registry.tsx`) | Nguồn gốc thực tế bị gom vào |
| :--- | :---: | :--- |
| `core` (`Core Primitives`) | **46** | Trộn lẫn `core/runtime`, `core/timeline`, `core/motion`, `primitives/surfaces`, `primitives/typography`, `primitives/effects`, và `video/stage` (`VideoStageLayout`, `VideoSafeAreaBox`) |
| `general` (`General Presentation`) | **13** *(+26 template map động = 38 mục)* | Trộn lẫn `layouts/*`, `primitives/overlays`, `video/navigation/overlays`, `video/stage/view`, và `video/templates/*` |
| `math` (`Math & Coordinates`) | **69** | Component trong `domains/math/` + `math-domain-variation` |
| `physics` (`Physics Simulation`) | **28** | Component trong `domains/physics/` + `physics-domain-energy` |
| `chemistry` (`Chemistry`) | **18** | Component trong `domains/chemistry/` + `chemistry-domain-bohr` |
| `charts` (`Charts & Tables`) | **24** | Component trong `domains/charts/` + `charts-domain-boxplot` |
| `code` (`Code Walkthrough`) | **12** | Component trong `domains/code/` |
| `examples` | **95** | Video ví dụ hoàn chỉnh trong `examples/` |
| **Tổng cộng** | **209 mục component** *(+ 95 examples)* | — |

---

## 2. Đánh giá Chi tiết Các Vấn đề Cốt lõi

### Vấn đề 1: Chưa tách bạch Component Backend (dành cho Dev) và Component cho Người dùng cuối

Hiện tại cả trong mã nguồn (`src/lib/`) lẫn giao diện Showcase (`registry.tsx`, `subgroups.ts`, `FilterRibbon.tsx`), thành phần hạ tầng kỹ thuật cho lập trình viên và thành phần dựng cảnh cho người dùng cuối đang **đứng ngang hàng nhau**:

1. **Showcase hiển thị trực tiếp các Provider/Context/Hook nội bộ cho người dùng cuối:**
   - Trong nhóm `core` (46 mục), 6 mục thuộc `core-runtime` (`core-theme-provider`, `core-static-frame-provider`, `core-render-capabilities-provider`, `core-seed-provider`, `core-math-backend-provider`, `core-use-motion-progress`) thực chất là **React Context Provider và Hook hạ tầng** (`ThemeContext.tsx`, `RenderCapabilitiesContext.tsx`, `SeedContext.tsx`, `MathBackendContext.tsx`, `useMotionProgress.ts`). Người viết bài giảng hoặc dựng video từ template không bao giờ tự gọi trực tiếp `SeedProvider` hay `RenderCapabilitiesProvider`, nhưng vẫn phải lướt qua chúng như các component hiển thị thông thường.
2. **Thiếu phân tách trong `domains/` và `video/`:**
   - Các Context nội bộ như `CoordinateContext`, `GeometryContext`, `Space3DContext`, `PhysicsContext`, `CodeContext`, `CameraContext` được export trực tiếp chung barrel với các component UI (`domains/math/index.ts`, `primitives/effects/camera/`).
   - Trong `src/lib/video/`, tầng **compiler & scaffold nội bộ** (`compileVideoScript`, `parseVideoSceneTimeline`, `resolveVideoScriptAssets`, `VideoCompilerError`, `VideoSceneScaffold`, `video-template-helpers.ts`, `VideoPlatformProfiles.ts`) nằm cùng ngăn với **26 `Video*Scene` templates** và **overlays** (`VideoLowerThird`, `VideoStepBadge`) vốn là thứ người dùng cuối chọn để lắp ghép video.
3. **Ngăn `compute/` lẫn lộn tầng Backend Adapter và tầng View hiển thị:**
   - `src/lib/compute/` chứa 3 loại thành phần hoàn toàn khác đối tượng:
     - **Dev/Backend pure logic:** `engines/math.ts`, `engines/physics.ts`, `engines/chemistry.ts` (hơn 40 hàm `fromFast*`, `buildFast*`), `runtime/scene-helpers.ts`, `theme/theme-mapper.ts`.
     - **End-user View components:** `views/fast-scene-view.tsx` (`FastSceneView`), `views/fast-table-view.tsx` (`FastTableView`).
   - Đồng thời trên Showcase **không có nhóm/bộ lọc riêng** cho `compute` hoặc phân loại `Audience` (Dev vs Author/End-user).

---

### Vấn đề 2: Tổ chức lộn xộn, Component Backend không phân rõ mục đích — Khó theo dõi, bảo trì, mở rộng

1. **Lệch pha nặng giữa Cấu trúc Mã nguồn (`src/lib/` 6 ngăn) và Cấu trúc Showcase (`libraryId` 7 nhóm):**
   - Mã nguồn tuân theo 6 ngăn (`core`, `layouts`, `primitives`, `domains`, `compute`, `video`), nhưng Showcase vẫn dùng 7 nhóm lịch sử (`core`, `general`, `math`, `physics`, `chemistry`, `charts`, `code`).
   - Kết quả là:
     - `core` trên Showcase hút cả `core/` lẫn hầu hết `primitives/` (`Latex`, `GlassSurface`, `AuroraMeshBackdrop`, `CameraRig`, `SpotlightMask`) và cả `video/stage/` (`VideoStageLayout`, `VideoSafeAreaBox`).
     - `general` trên Showcase gom hỗn hợp `layouts/` (`SlideFrame`, `SplitFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`) + `primitives/overlays` (`TitleCard`, `CalloutBox`) + `video/navigation/overlays` (`VideoLowerThird`, `VideoStepBadge`) + `video/stage/view` (3 stage nền tảng) + 26 `Video*Scene` templates.
   - Khi dev muốn tìm hoặc sửa một component từ Showcase (hoặc ngược lại), đường dẫn thư mục không phản ánh nhóm trên Showcase, làm tăng chi phí tra cứu và dễ đặt sai chỗ khi thêm mới.

2. **Thư mục `domains/math/` phình to phẳng (63 tệp ngang hàng, không phân lớp):**
   - Toàn bộ 63 tệp trong `src/lib/domains/math/` nằm phẳng ở 1 cấp thư mục duy nhất, trộn lẫn 5 nhóm vai trò khác nhau:
     - **Context & Type hạ tầng (4 file):** `CoordinateContext.tsx`, `GeometryContext.tsx`, `Space3DContext.tsx`, `fastcalcTypes.ts`.
     - **Canvas/Stage chứa (4 file):** `CoordinatePlane.tsx`, `GeometryCanvas.tsx`, `Space3DCanvas.tsx`, `GraphCanvas.tsx`.
     - **Layer/Primitive con bắt buộc nằm trong Canvas (22+ file):** `GeoPoint`, `GeoSegment`, `GeoLine`, `GeoCircle`, `GeoArc`, `GeoSector`, `GeoSegmentMark`, `GeoAngle`, `GeoPolygon`, `GeoVector`, `GeoConic`, `GeoLocus`, `GeoSweep`, `GeoTransformMorph`, `AnimatedCurve`, `AsymptoteLine`, `ShadedArea`, `TangentLine`, `PointMarker`, `RiemannSum`, `HalfPlaneRegion`, `OxyzAxes`, `SpaceSegment`, `SpacePlane`, `SpacePlaneSlice`, `SpaceSphere`, `SpaceVector3D`, `DihedralAngleMarker`...
     - **Widget/Diagram độc lập (18+ file):** `VariationTable`, `SignTable`, `NumberLine`, `IntervalSetVisualizer`, `UnitCircle`, `ModularCircle`, `VennDiagram`, `ProbabilityTree`, `CombinatorialGrid`, `AlgebraicTransformBoard`, `StepDerivation`, `FormulaReveal`, `TermGrouping`, `GraphAlgorithmPlayer`, `FlowNetworkView`, `BipartiteGraphView`, `TreeHierarchyView`, `MinHeapQueueView`, `DisjointSetVisualizer`, `TwoSatImplicationView`, `GridTilingBoard`...
     - **Canonical Cross-Studio Wrappers (6 file):** `VideoVariationTable`, `VideoSignTable`, `VideoNumberLine`, `VideoCoordinatePlane`, `VideoGeometryCanvas`, `VideoGraphCanvas` + `videoShared.ts`.
   - Việc để phẳng 63 tệp khiến không thể nhìn cấu trúc thư mục mà biết được component nào là *canvas mẹ*, component nào là *layer con phụ thuộc Context*, component nào *chạy độc lập*.

3. **Component Backend (`compute/engines/` & `core/utils/`) không phân rõ mục đích & bị dồn cục:**
   - **`compute/engines/math.ts` ôm đồm 4 gói `fast*` trong 1 tệp:** Hiện xuất khẩu 31 hàm thuộc cả `fastcalc` (`fromFastCalcVariation`, `fromFastCalcAsymptotes`, `fromFastCalcSignTable`, `fromFastCalcFourier`...), `fastgeo` (`fromFastGeoPoints`), `fastgraph` (`fromFastGraphEntity`, `fromFastGraphShortestPath`, `fromFastGraphMst`, `fromFastGraphMaxFlow`, `fromFastGraphMatrix`, `buildFastGraphDijkstraScene`), lẫn `faststats` (`fromFastStatsBoxGroup`, `fromFastStatsSummary`, `fromFastStatsHistogram`, `fromFastStatsProbabilityTree`, `fromFastStatsContingency`, `fromFastStatsHypothesis`, `fromFastStatsInference`, `fromFastStatsRegressionToDomain`). Trong đó trộn lẫn cả 3 mục đích khác nhau:
     - *Data Adapter thuần* (`fromFast*` -> trả về props cho component `domains/`).
     - *Domain Visual Adapter* (`*ToDomain` -> trả về payload cho `@webdocs/domain-visuals`).
     - *Full Scene Builder* (`buildFast*Scene` -> trả về `SceneIR` cho `FastSceneView`).
   - **Tiện ích toán/hình học bị phân tán:** `core/utils/geometry.ts`, `core/utils/layoutScale.ts`, `core/utils/colorUtils.ts` nằm ở `core/utils/`, trong khi `layouts/math/layoutMath.ts`, `primitives/effects/opticsMath.ts`, `primitives/effects/backdrops/backdropMath.ts` lại nằm rải ở các ngăn khác mà không có bản đồ quy hoạch rõ ràng cho tầng *Pure Math/Geometry Helpers*.

4. **Song trùng 2 thế hệ Component (`Video*` vs Native) gây nhiễu:**
   - Theo `guide-004`, `domains/` chuẩn hóa 26 component tiền tố `Video*` dùng chung đa studio. Tuy nhiên, trong `remotion-studio`, các bản gốc không có `Video*` vẫn tồn tại song song ngay cùng thư mục và trên Showcase:
     - `VariationTable` vs `VideoVariationTable`
     - `SignTable` vs `VideoSignTable`
     - `CoordinatePlane` vs `VideoCoordinatePlane`
     - `GeometryCanvas` vs `VideoGeometryCanvas`
     - `NumberLine` vs `VideoNumberLine`
     - `GraphCanvas` vs `VideoGraphCanvas`
     - Tương tự ở `primitives/` & `layouts/` & `video/`: `GlassSurface` vs `VideoSurfaceCard`, `CalloutBox` vs `VideoCallout`, `SlideFrame` vs `VideoSceneShell` vs `VideoStageLayout`, `CodeSnippet` vs `CodeWindow` vs `VideoCodeWindow`, `TitleCard` vs `VideoLessonIntroScene`.
   - Người dùng cuối hoặc AI/dev mới rất dễ chọn nhầm giữa component gốc (nhiều prop Remotion chi tiết) và wrapper `Video*` (chuẩn schema đa studio).

---

### Vấn đề 3: Tên Component chưa làm rõ (1) Tương thích gói nào, (2) Cho đối tượng nào, (3) Dùng để làm gì

| Khía cạnh thiếu rõ ràng | Ví dụ thực tế trong mã nguồn | Hệ quả |
| :--- | :--- | :--- |
| **1. Không rõ tương thích gói `fast*` nào** | `VariationTable`, `SignTable`, `AnimatedCurve`, `GeoCircle`, `GraphCanvas`, `FlowNetworkView`, `BoxPlotChart`, `DiscretePMFChart`, `ConfidenceIntervalPlot`, `BohrAtom`, `ThermoCycleDiagram`, `ElectricCircuit` | Nhìn tên không thể biết component nào nhận output từ `fastcalc`, `fastgeo`, `fastgraph`, `faststats`, `fastgeneralchemistry`, `fastthermodynamics`..., hay component nào chỉ là UI thuần chưa có backend `fast*`. Hiện tại thông tin này chỉ nằm rời rạc trong `subgroups.ts` (như `math-fastgeo`, `math-fastcalc`, `math-fastgraph`, `charts-faststats`), hoàn toàn không có ở cấp tên file, JSDoc chuẩn hay `ShowcaseItem` metadata của phần lớn domain. |
| **2. Không rõ đối tượng sử dụng (Dev vs Người dùng cuối)** | `MotionChoreography`, `MorphContainer`, `SvgMotionGroup`, `BackdropStage`, `VideoPlatformProfiles`, `useMotionProgress`, `VideoSceneScaffold`, `CoordinateContext`, `FastSceneView` | Ngoại trừ các tên có đuôi `*Context` / `*Provider` hoặc tiền tố `use*`, phần lớn component không phân biệt được đâu là **khối lắp ghép hạ tầng cho Dev** (cần hiểu Remotion timeline/SVG/Context) và đâu là **khối nội dung cho Tác giả/Người dùng cuối**. |
| **3. Không rõ vai trò / cấp độ (Canvas mẹ vs Layer con vs Widget độc lập vs Scene hoàn chỉnh)** | `GeometryCanvas` vs `GeoLine` vs `VariationTable` vs `VideoFunctionAnalysisScene`; `CodeSnippet` vs `CodeWindow` vs `CodeStepPlayer` vs `VideoCodeWalkthrough` | `GeoLine`, `AnimatedCurve`, `AsymptoteLine` là *layer SVG con* (báo lỗi hoặc không hiển thị đúng nếu đặt ngoài `GeometryCanvas` / `CoordinatePlane`), nhưng tên không mang hậu tố `*Layer` hay dấu hiệu phụ thuộc. Ngược lại `TitleCard` (overlay) nằm chung nhóm `general-layouts` với `SplitFrame` (layout). |

---

## 3. Đề xuất Khung Phân loại & Quy ước Đặt tên Mới (Định hướng Cho Plan Tiếp theo)

Để giải quyết triệt để cả 3 vấn đề trên mà **không phá vỡ** cấu trúc 6 ngăn chuẩn `guide-004` đã đạt 100% (`rev-022`), đề xuất áp dụng **mô hình phân loại 3 trục** (tổ chức lại bên trong các ngăn hiện có + nâng cấp metadata & UX của Showcase):

### 3.1. Trục 1 — Phân tầng Đối tượng (`Audience Tier`)

Chia toàn bộ symbol/component trong `remotion-studio` thành **3 tầng rõ ràng**:

1. **`Tier 1 — Dev / Backend & Runtime` (Ẩn mặc định khỏi chế độ Người dùng cuối trên Showcase; chỉ mở ở tab/chế độ "Dev & Architecture"):**
   - **Runtime & Contexts:** `ThemeContext`, `StaticFrameProvider`, `SeedProvider`, `RenderCapabilitiesProvider`, `MathBackendProvider`, `TimelineContext`, `CameraContext`, `CoordinateContext`, `GeometryContext`, `Space3DContext`, `PhysicsContext`, `CodeContext`, `useMotionProgress`, `useSafeFrame`, `useVideoTheme`.
   - **Compute Bridges (`src/lib/compute/`):** toàn bộ `engines/*` (tách riêng theo từng gói `fast*`), `runtime/scene-helpers.ts`, `theme/theme-mapper.ts`.
   - **Compiler & Pure Helpers:** `video/compiler/*`, `core/utils/*`, `layouts/math/*`, `opticsMath.ts`, `backdropMath.ts`, `VideoSceneScaffold`, `VideoPlatformProfiles`.
2. **`Tier 2 — Authoring Primitives & Layers` (Dành cho Dev dựng scene tùy biến & Tác giả nâng cao):**
   - Các hiệu ứng chuyển động (`Fade`, `SpringSlide`, `StrokeDraw`...), phông nền (`AuroraMeshBackdrop`...), và các **lớp vẽ con trong Canvas** (`GeoPoint`, `GeoLine`, `AnimatedCurve`, `AsymptoteLine`...).
3. **`Tier 3 — End-User Components & Templates` (Mặc định hiển thị cho Người dùng cuối trên Showcase):**
   - **26 `Video*Scene` Templates** (lắp ghép kịch bản hoàn chỉnh theo mục đích sư phạm).
   - **26 `Video*` Domain Widgets + `FastSceneView` / `FastTableView`** (khối hiển thị độc lập, chuẩn hóa đa studio).
   - **5 Layouts (`*Frame`) + Stage theo nền tảng (`VideoYoutubeStage`, `VideoVerticalShortStage`, `VideoSocialFeedStage`) + Overlays (`VideoLowerThird`, `VideoStepBadge`, `CalloutBox`)**.

### 3.2. Trục 2 — Quy ước Đặt tên làm rõ Vai trò & Tương thích Gói

| Loại thành phần | Quy ước đặt tên / Hậu tố | Ví dụ chuẩn hóa |
| :--- | :--- | :--- |
| **Backend Context / Provider (Dev)** | `*Context` / `*Provider` | `ThemeContext`, `CoordinateContext`, `MathBackendProvider` |
| **Compute Data Adapter (Dev)** | `adapt<FastPkg><Entity>` hoặc `from<FastPkg><Entity>` *(tách file theo đúng tên gói `fast*`)* | `compute/engines/fastcalc.ts`, `fastgeo.ts`, `fastgraph.ts`, `faststats.ts`, `fastphysics.ts`, `fastchemistry.ts` |
| **Compute Scene Builder (Dev)** | `build<FastPkg><Topic>Scene` | `buildFastGeoSimsonScene`, `buildFastThermoCarnotScene` |
| **Khung chứa có Context (Stage/Canvas)** | `*Stage` hoặc `*Canvas` hoặc `*Plane` | `GeometryCanvas`, `CoordinatePlane`, `Space3DCanvas`, `PhysicsStage` |
| **Lớp con phụ thuộc Canvas** | Nhóm vào thư mục `layers/` (hoặc hậu tố `*Layer` / tiền tố rõ ngữ cảnh như `Geo*Layer`, `Plot*Layer`) | `GeoPoint`, `GeoCircle`, `AnimatedCurve`, `AsymptoteLine` → gom vào `domains/math/fastgeo/layers/` & `domains/math/fastcalc/layers/` |
| **Widget độc lập (End-user)** | `*Table` / `*Chart` / `*Diagram` / `*View` + `Video*` (nếu là bản chuẩn đa studio) | `VideoVariationTable`, `VideoBoxPlot`, `FastSceneView` |
| **Mẫu cảnh hoàn chỉnh (End-user)** | `Video<MucDich>Scene` | `VideoLessonIntroScene`, `VideoFunctionAnalysisScene` |

### 3.3. Trục 3 — Tái cấu trúc Nội bộ Ngăn & Metadata Showcase

1. **Sắp xếp lại `src/lib/domains/math/` (63 tệp) theo mục đích & gói tương thích** (giữ nguyên barrel `domains/math/index.ts` để không gãy import):
   - `contexts/` (`CoordinateContext`, `GeometryContext`, `Space3DContext`, `fastcalcTypes`)
   - `fastcalc/` (widget `VariationTable`, `SignTable`, `NumberLine`, `CoordinatePlane` + `layers/` gồm `AnimatedCurve`, `AsymptoteLine`, `TangentLine`, `RiemannSum`, `ShadedArea`...)
   - `fastgeo/` (`GeometryCanvas` + `layers/` gồm `GeoPoint`, `GeoSegment`, `GeoLine`, `GeoCircle`...)
   - `fastgraph/` (`GraphCanvas`, `GraphAlgorithmPlayer`, `FlowNetworkView`, `MinHeapQueueView`...)
   - `space3d/` (`Space3DCanvas`, `OxyzAxes`, `Polyhedron3D`, `SpacePlaneSlice`...)
   - `general/` (`FormulaReveal`, `StepDerivation`, `TermGrouping`, `UnitCircle`, `VennDiagram`...)
   - `wrappers/` (6 file `Video*.tsx` + `videoShared.ts`)
2. **Tách `src/lib/compute/engines/math.ts`** thành các module nhỏ theo từng gói (`fastcalc.ts`, `fastgeo.ts`, `fastgraph.ts`, `faststats.ts`), phân nhóm rõ `Data Adapters` vs `Domain Visual Adapters` vs `Scene Builders`.
3. **Bổ sung trường metadata bắt buộc vào `ShowcaseItem` (`src/app/showcase/registry.tsx`):**
   - `audience: 'end-user' | 'author-advanced' | 'dev-backend'`
   - `role: 'template' | 'widget' | 'stage' | 'layer' | 'layout' | 'effect' | 'runtime' | 'bridge'`
   - `compatiblePackages: Array<'fastcalc' | 'fastgeo' | 'fastgraph' | 'faststats' | ... | 'standalone'>`
   - Trên giao diện Showcase (`FilterRibbon.tsx` + `ShowcaseCard.tsx`): mặc định lọc `audience !== 'dev-backend'` cho người dùng cuối, có công tắc chuyển sang chế độ **Developer**, và hiển thị badge gói tương thích (`FastCalc`, `FastGeo`, `FastStats`...) cùng vai trò (`Template`, `Widget`, `Stage`, `Layer`, `Dev/Runtime`) ngay trên từng thẻ component.

---

## 4. Kết luận & Đề xuất Bước tiếp theo

1. **Giữ nguyên 6 ngăn cấp cao** (`core`, `layouts`, `primitives`, `domains`, `compute`, `video`) vì đã đạt chuẩn đối xứng `guide-004` (`rev-022`).
2. **Lập kế hoạch (`plan-*`) triển khai 4 giai đoạn:**
   - **GĐ 1:** Chuẩn hóa metadata `audience`, `role`, `compatiblePackages` trong `ShowcaseItem` và tách chế độ xem `End-user` vs `Developer` trên Showcase UI.
   - **GĐ 2:** Tái cấu trúc thư mục nội bộ `domains/math/` (63 tệp) và `compute/engines/` (tách theo từng gói `fast*` và phân loại adapter/builder).
   - **GĐ 3:** Làm rõ vai trò và xử lý trùng lặp nhận diện giữa bộ 26 `Video*` (đa studio) và native components (gắn badge/hướng dẫn chọn dùng rõ ràng).
   - **GĐ 4:** Đồng bộ lại nhóm hiển thị trên Showcase với cấu trúc 6 ngăn thực tế để người dùng và lập trình viên tra cứu nhất quán.
