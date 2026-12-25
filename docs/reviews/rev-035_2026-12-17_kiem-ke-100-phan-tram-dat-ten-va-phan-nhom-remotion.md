# Kiểm kê 100% Thực trạng Đặt tên & Phân nhóm Showcase `remotion-studio` (`rev-035`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Toàn bộ 339 mục trên Showcase (`src/app/showcase/registry.tsx`, `subgroups.ts`, `classification.ts`) và toàn bộ mã nguồn `src/lib/**`
- **Tài liệu chuẩn đối chiếu:** [guide-007](../guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md) · [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md)
- **Tiền nhiệm (Trước đó):** [rev-034](rev-034_2026-12-17_tai-danh-gia-dat-ten-component-remotion-sau-cai-to-guide-007.md)
- **Kế nhiệm (Tiếp theo):** [rev-036_2026-12-17_hoan-tat-chuan-hoa-100-phan-tram-ten-va-phan-nhom-remotion.md](rev-036_2026-12-17_hoan-tat-chuan-hoa-100-phan-tram-ten-va-phan-nhom-remotion.md)

---

## 1. Kết luận Tổng quan: Vì sao `rev-034` chưa triệt để?

`rev-034` chỉ kiểm tra theo danh sách ngoại lệ hẹp được nêu trong `rev-033`, dẫn đến **2 nhóm lỗi hệ thống vẫn còn nguyên**:
1. **Sai lệch phân nhóm trong `subgroups.ts`:** Một số component 3D hoặc tọa độ bị gán nhầm vào nhóm `Hình học Phẳng & Tọa độ (FastGeo)`.
2. **Sót tên component chưa chuẩn hóa tiền tố:** Nhiều component ở `domains/math/`, `domains/physics/`, `domains/chemistry/`, `domains/code/` vẫn giữ tên cũ không thể hiện nhóm/gói tương thích, và `domains/code/` vẫn để 12 file Native ở gốc thay vì `standalone/`.

Tổng kết mức độ đạt chuẩn thực tế trên toàn bộ 10 thư viện Showcase:

| Thư viện (`libraryId`) | Số lượng | Tình trạng đặt tên & phân nhóm hiện tại |
| :--- | :---: | :--- |
| `core` | 21 | ✅ Đạt chuẩn (`Fade`, `SpringSlide`, `*Provider`, `*Group`) |
| `primitives` | 25 | ✅ Đạt chuẩn (`*Backdrop`, `*Surface`, `TitleCard`, `CalloutBox`, ...) |
| `general` (`layouts` + `video` + `compute`) | 14 | ✅ Đạt chuẩn (`*Frame`, `Video*Stage`, `Fast*View`) |
| `templates` | 26 | ✅ Đạt chuẩn (`Video*Scene`, 5 nhóm sư phạm) |
| `charts` | 29 | ✅ Đạt chuẩn (`Stat*` cho FastStats; `*Chart`/`*Table`/`*Matrix`/`*Card` cho UI) |
| **`math`** | **69** | ❌ **Còn nhiều lỗi phân nhóm (`subgroups.ts`) & thiếu tiền tố (`OxyzAxes`, `VectorArrow`, `ProbabilityTree`, `VennDiagram`, `CombinatorialGrid`, toàn bộ `fastcalc/` & `standalone/`)** |
| **`physics`** | **28** | ⚠️ Đã phân thư mục theo gói `fast*`, nhưng **tên component chưa có tiền tố gói** (`Mech*`, `Thermo*`, `Em*`, `Quantum*`) |
| **`chemistry`** | **18** | ⚠️ Đã phân thư mục theo gói `fast*`, nhưng **tên component chưa có tiền tố gói/môn** (`Chem*` / `GenChem*`...) |
| **`code`** | **12** | ❌ **12 file Native vẫn nằm ở gốc `domains/code/` (chưa vào `standalone/`) và 7/12 thiếu tiền tố `Code*`** |
| `examples` | 105 | ⚠️ 74 tệp `FastGeo_*` đã chuẩn hóa hậu tố lệnh; cần rà thêm `FastCalc_*` / `FastStats_*` nếu cần đồng bộ 100% |

---

## 2. Kiểm kê Chi tiết Lỗi & Đề xuất Chuẩn hóa 100%

### 2.1. Nhóm `Math & Coordinates` (`math`: 69 mục)

#### A. Lỗi phân nhóm sai trong `subgroups.ts` + thiếu tiền tố `Space*` / `Geo*` / `Stat*`
| Tên hiện tại | Subgroup hiện tại trên UI | Vị trí file hiện tại | Vấn đề | Đề xuất sửa dứt điểm |
| :--- | :--- | :--- | :--- | :--- |
| `SpaceSphere` | `Hình học Phẳng & Tọa độ (FastGeo)` | `space3d/layers/SpaceSphere.tsx` | Là 3D (`Space3DCanvas`), không phải Hình học Phẳng | Chuyển subgroup → **`math-space3d`** (`Không gian 3D & Oxyz`) |
| `SpacePlane` | `Hình học Phẳng & Tọa độ (FastGeo)` | `space3d/layers/SpacePlane.tsx` | Là 3D (`Space3DCanvas`), không phải Hình học Phẳng | Chuyển subgroup → **`math-space3d`** (`Không gian 3D & Oxyz`) |
| `SpaceVector3D` | `Hình học Phẳng & Tọa độ (FastGeo)` | `space3d/layers/SpaceVector3D.tsx` | Là 3D (`Space3DCanvas`), không phải Hình học Phẳng | Chuyển subgroup → **`math-space3d`** (`Không gian 3D & Oxyz`) |
| `VectorArrow` | `Hình học Phẳng & Tọa độ (FastGeo)` | `standalone/VectorArrow.tsx` | Dùng trên `CoordinatePlane`, trùng vai trò với `GeoVector`, thiếu tiền tố nhóm | Đổi tên → **`CoordVector`** (chuyển vào `math-fastcalc` hoặc `fastcalc/layers/`) hoặc hợp nhất khái niệm với `GeoVector` |
| `OxyzAxes` | `Không gian 3D & Oxyz` | `space3d/layers/OxyzAxes.tsx` | Nằm trong `space3d/layers/` nhưng thiếu tiền tố `Space*` | Đổi tên → **`SpaceOxyzAxes`** |
| `ProbabilityTree` | `Xác suất & Tổ hợp (FastStats)` | `standalone/ProbabilityTree.tsx` | Nhóm `FastStats` nhưng thiếu tiền tố `Stat*` | Đổi tên → **`StatProbabilityTree`** (và cân nhắc chuyển về `charts/faststats/` hoặc giữ ở `math-faststats`) |
| `VennDiagram` | `Xác suất & Tổ hợp (FastStats)` | `standalone/VennDiagram.tsx` | Nhóm `FastStats` nhưng thiếu tiền tố `Stat*` | Đổi tên → **`StatVennDiagram`** |
| `CombinatorialGrid` | `Xác suất & Tổ hợp (FastStats)` | `standalone/CombinatorialGrid.tsx` | Nhóm `FastStats` nhưng thiếu tiền tố `Stat*` | Đổi tên → **`StatCombinatorialGrid`** |

#### B. Nhóm `FastGeo` (`math-fastgeo`) — Đạt chuẩn sau khi xử lý 4 mục trên
Gồm 15 mục đã đúng tiền tố `Geo*`: `GeometryCanvas`, `GeoTheoremBadge`, `GeoPoint`, `GeoSegment`, `GeoLine`, `GeoPolygon`, `GeoCircle`, `GeoArc`, `GeoSector`, `GeoSegmentMark`, `GeoConic`, `GeoTransformMorph`, `GeoLocus`, `GeoSweep` (+ `GeoVector` trong `layers/`).

#### C. Nhóm `FastGraph` (`math-fastgraph`) — Đã đạt chuẩn
Gồm 11 mục đều có tiền tố `Graph*`: `GraphCanvas`, `GraphNode`, `GraphEdge`, `GraphAlgorithmView`, `GraphMinHeapView`, `GraphFlowNetworkView`, `GraphBipartiteView`, `GraphTreeHierarchyView`, `GraphDisjointSetView`, `GraphTwoSatView`, `GraphGridTilingView`.

#### D. Nhóm `FastCalc` (`math-fastcalc`: 26 mục) — Cần quyết định áp tiền tố `Calc*` hay giữ nguyên
Hiện có 25 component Native + 1 `VideoVariationTable`:
- Stage & Bảng: `CoordinatePlane`, `VariationTable`, `SignTable`, `NumberLine`, `IntervalSetVisualizer`, `LinearProgramSweep`, `SequencePlot`, `ComplexPlane`, `TaylorApproximation`, `SlopeField`, `DistributionCurve`, `AlgebraicTransformBoard`, `CobwebPlot`, `SolidOfRevolution`, `UnitCircle` (nằm ở `standalone/`)
- Layers: `AnimatedCurve`, `ShadedArea`, `PointMarker`, `AsymptoteLine`, `TangentLine`, `HalfPlaneRegion`, `ComplexVector`, `PolarGrid`, `PolarCurve`, `RiemannSum`
- **Vấn đề:** Không có tiền tố chung `Calc*` nên không tự nhận diện được nhóm `FastCalc` qua tên.
- **Đề xuất:** Nếu áp dụng triệt để nguyên tắc 100% nhận diện nhóm qua tên: thêm tiền tố **`Calc*`** cho toàn bộ component Native trong `fastcalc/` (ví dụ `CalcCoordinatePlane`, `CalcAnimatedCurve`, `CalcVariationTable`, `CalcSignTable`, `CalcNumberLine`, `CalcUnitCircle`, `CalcRiemannSum`, `CalcTangentLine`...), giữ `VideoVariationTable` cho bản Đa Studio.

#### E. Nhóm `Đại số & Chứng minh Từng bước` (`math-algebra-proof`: 4 mục)
- Hiện tại: `FormulaReveal`, `StepDerivation`, `TermGrouping`, `ModularCircle` (đều ở `standalone/`).
- **Đề xuất:** Thống nhất tiền tố **`Alg*`** (`AlgFormulaReveal`, `AlgStepDerivation`, `AlgTermGrouping`, `AlgModularCircle`).

---

### 2.2. Nhóm `Code Walkthrough` (`code`: 12 mục)
- **Lỗi cấu trúc:** Tất cả 12 file Native vẫn nằm ở gốc `src/lib/domains/code/` thay vì `src/lib/domains/code/standalone/` (khác với `physics` và `chemistry`).
- **Lỗi tên gọi (7/12 thiếu tiền tố `Code*`):**
  - Đã có `Code*`: `CodeWindow`, `CodeReveal`, `CodeAnnotation`, `CodeDiff`, `CodeStepPlayer`.
  - Thiếu `Code*`:
    - `LineHighlighter` → **`CodeLineHighlighter`**
    - `TerminalConsole` → **`CodeTerminalConsole`**
    - `PseudocodeBlock` → **`CodePseudocodeBlock`**
    - `ExecutionWatchPanel` → **`CodeExecutionWatchPanel`**
    - `FileTreeExplorer` → **`CodeFileTreeExplorer`**
    - `NotebookCodeCell` → **`CodeNotebookCell`**
    - `HttpApiPlayground` → **`CodeHttpApiPlayground`**

---

### 2.3. Nhóm `Physics Simulation` (`physics`: 28 mục) & `Chemistry` (`chemistry`: 18 mục)
Hiện 100% file đã nằm đúng thư mục con theo gói `fast*` / `standalone/`, nhưng **tên component chưa mang tiền tố gói**:
- **Physics (`27 Native + 1 VideoEnergyLevel`):**
  - `fastmechanicdynamics/`: `PhysicsStage` (Stage gốc), `ForceVector`, `VectorSumDiagram`, `TrajectoryMotion`, `InclinedPlaneRig`, `SpringOscillator`, `PendulumRig`, `PulleySystem`, `CollisionTrack`, `RigidBodyPivot`, `CircularMotionRig`, `KeplerOrbit` → có thể dùng tiền tố **`Mech*`** (hoặc giữ `Physics*` cho Stage/Vector).
  - `fastthermodynamics/`: `EnergyBarGauge`, `GasPistonChamber`, `ThermoCycleDiagram` → **`Thermo*`**.
  - `fastelectromagnetics/`: `ElectricCircuit`, `RlcPhasor`, `FieldLines2D`, `ElectromagneticInduction` → **`Em*`**.
  - `fastnuclearquantum/`: `EnergyLevelDiagram`, `NuclearDecayView` → **`Quantum*`**.
  - `standalone/`: `PhasorDiagram`, `WaveVisualizer`, `StandingWave`, `WaveInterference2D`, `RayOpticsBench`, `YoungSlitPattern` → **`Wave*` / `Optics*`**.
- **Chemistry (`17 Native + 1 VideoBohrAtom`):**
  - `fastgeneralchemistry/`: `BohrAtom`, `OrbitalDiagram`, `PeriodicTableHighlight` → **`Chem*`** (hoặc `GenChem*`).
  - `fastorganicchemistry/`: `MoleculeDiagram`, `OrganicStructureBuilder` → **`OrgChem*`** (hoặc `Chem*`).
  - `fastinorganicchemistry/`: `CrystalLattice3D` → **`InorgChem*`** (hoặc `Chem*`).
  - `fastappliedchemistry/`: `ElectrochemicalCell` → **`AppChem*`** (hoặc `Chem*`).
  - `standalone/`: `ReactionEquation`, `EnergyProfile`, `BeakerVessel`, `TitrationBench`, `PhaseDiagramPT`, `ReactionKineticsView`, `EquilibriumShiftLab`, `SpectrumAnalyzer`, `HessCycleDiagram`, `LabApparatus` → **`Chem*`**.

---

## 3. Câu hỏi cần Chủ dự án Chốt trước khi Thực thi

Để tránh làm nửa vời hoặc đổi tên sai ý muốn, xin chủ dự án xác nhận 3 điểm sau:
1. **Nhóm `Math`:** Chốt chuyển `SpaceSphere`, `SpacePlane`, `SpaceVector3D` sang `Không gian 3D & Oxyz`; đổi `OxyzAxes` → `SpaceOxyzAxes`; đổi 3 mục `FastStats` (`ProbabilityTree`, `VennDiagram`, `CombinatorialGrid`) → `Stat*`; xử lý `VectorArrow` → `CoordVector`; và **có áp tiền tố `Calc*` cho 25 component trong `FastCalc` + `Alg*` cho 4 component `Đại số` không?**
2. **Nhóm `Code`:** Chốt chuyển 12 component vào `standalone/` và thêm tiền tố `Code*` cho 7 component còn thiếu (`CodeLineHighlighter`, `CodeTerminalConsole`, ...).
3. **Nhóm `Physics` & `Chemistry`:** Bạn muốn dùng tiền tố theo **từng gói con** (`Mech*`, `Thermo*`, `Em*`, `Quantum*` / `GenChem*`, `OrgChem*`...) hay tiền tố **theo môn học** (`Physics*` / `Chem*`)?
