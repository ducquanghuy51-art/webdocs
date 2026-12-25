# Báo cáo Hoàn tất Chuẩn hóa 100% Tên gọi & Phân nhóm `remotion-studio` (`rev-036`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Toàn bộ `js-interface-packages/remotion-studio/src/lib/` (9 gói `@lib/*`) và Showcase (`registry.tsx`, `subgroups.ts`, `classification.ts`)
- **Tài liệu chuẩn đối chiếu:** [guide-007](../guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md) · [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md)
- **Tiền nhiệm (Trước đó):** [rev-035_2026-12-17_kiem-ke-100-phan-tram-dat-ten-va-phan-nhom-remotion.md](rev-035_2026-12-17_kiem-ke-100-phan-tram-dat-ten-va-phan-nhom-remotion.md)
- **Kế nhiệm (Tiếp theo):** *(Hoàn tất chuẩn hóa đồng bộ 100% theo `guide-007`)*

---

## 1. Tổng hợp Thay đổi Thực tế (4 Đợt Chuẩn hóa Triệt để)

| Nhóm / Thư mục | Thay đổi đã thực hiện | Số lượng |
| :--- | :--- | :---: |
| **`guide-007`** | Bổ sung quy chuẩn tiền tố bắt buộc cho toàn bộ `domains/math/` (`Geo*`, `Space*`, `Calc*`, `Graph*`, `Alg*`, `Stat*`), `domains/physics/` (`Mech*`, `Thermo*`, `Em*`, `Quantum*`, `Wave*`, `Optics*`), `domains/chemistry/` (`GenChem*`, `OrgChem*`, `InorgChem*`, `AppChem*`, `Chem*`) và `domains/code/` (`standalone/` + `Code*`) | 1 tệp quy chuẩn |
| **`domains/math/` & `subgroups.ts`** | • Sửa sai phân nhóm: chuyển `SpaceSphere`, `SpacePlane`, `SpaceVector3D` từ `math-fastgeo` → **`math-space3d`** (`Không gian 3D & Oxyz`)<br>• Đổi `OxyzAxes` → **`SpaceOxyzAxes`**<br>• Đổi `ProbabilityTree`, `VennDiagram`, `CombinatorialGrid` → **`StatProbabilityTree`**, **`StatVennDiagram`**, **`StatCombinatorialGrid`**<br>• Chuyển `VectorArrow` → **`CalcVector`** (`fastcalc/layers/CalcVector.tsx`, subgroup `math-fastcalc`)<br>• Chuyển `UnitCircle` → **`CalcUnitCircle`** (`fastcalc/CalcUnitCircle.tsx`)<br>• Ép tiền tố **`Calc*`** cho toàn bộ 25 component `FastCalc` (`CalcCoordinatePlane`, `CalcVariationTable`, `CalcSignTable`, `CalcNumberLine`, `CalcAnimatedCurve`, `CalcShadedArea`, `CalcPointMarker`, `CalcAsymptoteLine`, `CalcTangentLine`, `CalcHalfPlaneRegion`, `CalcPolarGrid`, `CalcPolarCurve`, `CalcRiemannSum`, `CalcComplexPlane`, `CalcComplexVector`, `CalcTaylorApproximation`, `CalcSlopeField`, `CalcDistributionCurve`, `CalcAlgebraicTransformBoard`, `CalcCobwebPlot`, `CalcSolidOfRevolution`, `CalcIntervalSetVisualizer`, `CalcLinearProgramSweep`, `CalcSequencePlot`)<br>• Ép tiền tố **`Alg*`** cho 4 component `Đại số` (`AlgFormulaReveal`, `AlgStepDerivation`, `AlgTermGrouping`, `AlgModularCircle`) | 32 tệp di chuyển/đổi tên, 137 tệp cập nhật |
| **`domains/code/`** | • Di chuyển toàn bộ 12 component Native vào `domains/code/standalone/`<br>• Thêm tiền tố **`Code*`** cho 7 component còn thiếu (`CodeLineHighlighter`, `CodeTerminalConsole`, `CodePseudocodeBlock`, `CodeExecutionWatchPanel`, `CodeFileTreeExplorer`, `CodeNotebookCell`, `CodeHttpApiPlayground`) | 12 tệp di chuyển/đổi tên, 11 tệp cập nhật |
| **`domains/physics/`** | • `fastmechanicdynamics/`: **`Mech*`** (11 component: `MechForceVector`, `MechVectorSumDiagram`, `MechTrajectoryMotion`, `MechInclinedPlaneRig`, `MechSpringOscillator`, `MechPendulumRig`, `MechPulleySystem`, `MechCollisionTrack`, `MechRigidBodyPivot`, `MechCircularMotionRig`, `MechKeplerOrbit`; giữ `PhysicsStage` làm stage gốc)<br>• `fastthermodynamics/`: **`Thermo*`** (`ThermoEnergyBarGauge`, `ThermoGasPistonChamber`, `ThermoCycleDiagram`)<br>• `fastelectromagnetics/`: **`Em*`** (`EmElectricCircuit`, `EmRlcPhasor`, `EmFieldLines2D`, `EmInduction`)<br>• `fastnuclearquantum/`: **`Quantum*`** (`QuantumEnergyLevelDiagram`, `QuantumNuclearDecayView`)<br>• `standalone/`: **`Wave*` / `Optics*`** (`WavePhasorDiagram`, `WaveVisualizer`, `WaveStanding`, `WaveInterference2D`, `WaveYoungSlitPattern`, `OpticsRayBench`) | 23 tệp đổi tên, 26 tệp cập nhật |
| **`domains/chemistry/`** | • `fastgeneralchemistry/`: **`GenChem*`** (`GenChemBohrAtom`, `GenChemOrbitalDiagram`, `GenChemPeriodicTable`)<br>• `fastorganicchemistry/`: **`OrgChem*`** (`OrgChemMoleculeDiagram`, `OrgChemStructureBuilder`)<br>• `fastinorganicchemistry/`: **`InorgChem*`** (`InorgChemCrystalLattice3D`)<br>• `fastappliedchemistry/`: **`AppChem*`** (`AppChemElectrochemicalCell`)<br>• `standalone/`: **`Chem*`** (`ChemReactionEquation`, `ChemEnergyProfile`, `ChemBeakerVessel`, `ChemTitrationBench`, `ChemPhaseDiagramPT`, `ChemReactionKineticsView`, `ChemEquilibriumShiftLab`, `ChemSpectrumAnalyzer`, `ChemHessCycleDiagram`, `ChemLabApparatus`) | 17 tệp đổi tên, 20 tệp cập nhật |

---

## 2. Kết quả Kiểm chứng Thực tế (Sau lần sửa cuối cùng)

1. **`npm.cmd run build:libs`:** Build thành công **9/9 gói `@lib/*`** (`@lib/core`, `@lib/video`, `@lib/primitives`, `@lib/general`, `@lib/math`, `@lib/physics`, `@lib/chemistry`, `@lib/charts`, `@lib/code`).
2. **`npx.cmd tsc --noEmit`:** **0 lỗi** (exit 0).
3. **`npm.cmd run build` (`vite build`):** **3227 modules transformed**, build thành công (`11.80s`).
4. **`npx.cmd vitest run tests/app/showcase/`:** **3/3 test files passed (12/12 tests passed)** — kiểm chứng mọi `ShowcaseItem.filePath` tồn tại trên đĩa, không còn chữ `"Tương thích"` trong nhãn nhóm, và mọi lệnh `compatibleCommands` khớp export thật trong `js-compute-packages`.
5. **`node d:\webdocs\scripts\verify-interface-symmetry.mjs`:** **13/13 kiểm tra PASS** (`0 export *`, `0 @deprecated`, `26/26 Video*` & `VIDEO_TEMPLATE_REGISTRY`, `4/4 CanonicalThemeId`, 0 file rơi rạc).
