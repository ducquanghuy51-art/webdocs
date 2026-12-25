# Kiểm toán & Lập Bảng Đối chiếu 1-1 giữa Native `remotion-studio` và Canonical `@webdocs/domain-visuals/renderers` (`rev-060`)

- **Ngày kiểm toán:** 2026-12-18
- **Phạm vi:** 40/40 Canonical Renderers trong `@webdocs/domain-visuals/renderers` đối chiếu 1-1 với các component Native trong `remotion-studio/src/lib/domains/` (ưu tiên 17 cặp trọng tâm nêu tại mục 1.1 của `plan-056`, đồng thời phủ đủ 40/40 để không bỏ sót).
- **Tiền nhiệm (Trước đó):** [plan-056](../plans/plan-056_2026-12-17_hop-nhat-loi-svg-native-remotion-voi-canonical-domain-visuals.md) · [rev-057](rev-057_2026-12-17_tai-danh-gia-doi-chieu-component-sau-plan-051-052-053.md) · [rev-055](rev-055_2026-12-17_hau-kiem-trung-han-plan-052-40-domain-visuals-va-7-so-do.md)
- **Kế nhiệm (Tiếp theo):** Triển khai Giai đoạn 2 & 3 của `plan-056` → Hậu kiểm tại `rev-061`.

---

## 1. Tóm tắt Kết quả Phân loại (40/40 Cặp · 17 Cặp Trọng tâm)

Sau khi kiểm toán toàn bộ mã nguồn props, kiến trúc render (`<svg>` độc lập vs `<g>` tiêu thụ React Context vs DOM HTML/KaTeX), và mức độ tham chiếu thực tế trong `examples/`, `tests/`, `src/app/` của `remotion-studio`, toàn bộ **40/40 cặp** được phân vào 3 nhóm:

| Phân loại | Toàn bộ 40 cặp | 17 cặp trọng tâm (`plan-056`) | Nguyên tắc xử lý |
| :--- | :---: | :---: | :--- |
| **Nhóm (A) — Hợp nhất hoàn toàn lõi SVG** | **12** | **6** | Props tương đồng hoặc ánh xạ 1-1 trực tiếp; chuyển thẳng ruột vẽ sang `*Renderer` của `@webdocs/domain-visuals/renderers` kết hợp `useSafeFrame()` / `resolveMediumProgress()` hoặc `useResolvedVideoDomainContext()`. |
| **Nhóm (B) — Ủy quyền lõi + giữ lớp trang trí video** | **18** | **8** | Ủy quyền lõi vẽ chính sang `*Renderer`, giữ lại các overlay/nhãn LaTeX, badge hoặc hiệu ứng frame đặc thù (hoặc fallback khi dùng tính năng nâng cao chưa có ở core). |
| **Nhóm (C) — Ngoại lệ kiến trúc (Giữ nguyên lõi Native)** | **10** | **3** | Không ép thay `<svg>` phẳng vì là Container cung cấp React Context (`C1`), Layer `<g>` tiêu thụ React Context (`C2`), hoặc khác hẳn bản chất sư phạm/hiển thị (`C3`). |

### Chi tiết danh sách theo từng nhóm

1. **Nhóm (A) — 12 cặp (`6` trọng tâm + `6` mở rộng):**
   - *6 cặp trọng tâm:* `StatConfidenceIntervalPlot` ↔ `ConfidenceIntervalPlotRenderer`, `StatDiscretePMFChart` ↔ `DiscretePMFChartRenderer`, `StatSummaryPanel` ↔ `SummaryStatsPanelRenderer`, `StatContingencyTableView` ↔ `ContingencyTableRenderer`, `CalcUnitCircle` ↔ `UnitCircleRenderer`, `MechCollisionTrack` ↔ `CollisionTrackRenderer`.
   - *6 cặp mở rộng (đợt sau):* `BarChart` ↔ `BarChartRenderer`, `LineChart` ↔ `LineChartRenderer`, `CalcNumberLine` ↔ `NumberLineRenderer`, `QuantumEnergyLevelDiagram` ↔ `EnergyLevelRenderer`, `OpticsRayBench` ↔ `RayOpticsBenchRenderer`, `GenChemBohrAtom` ↔ `BohrAtomRenderer`.

2. **Nhóm (B) — 18 cặp (`8` trọng tâm + `10` mở rộng):**
   - *8 cặp trọng tâm:* `StatHypothesisTestStage` ↔ `HypothesisTestStageRenderer`, `StatBoxPlot` ↔ `BoxPlotRenderer` (`2` examples), `StatHistogram` ↔ `HistogramRenderer` (`1` example), `StatScatterRegression` ↔ `ScatterRegressionRenderer` (`1` example), `CalcVariationTable` ↔ `VariationTableRenderer` (`5` examples), `AlgStepDerivation` ↔ `StepDerivationBoardRenderer` (`81` examples — rủi ro hồi quy cao nhất), `WaveInterference2D` ↔ `WaveInterferenceRenderer`, `ChemPhaseDiagramPT` ↔ `PhaseDiagramPTRenderer`.
   - *10 cặp mở rộng:* `CalcSignTable` ↔ `SignTableRenderer`, `ThermoCycleDiagram` ↔ `ThermoCycleDiagramRenderer`, `EmElectricCircuit` ↔ `ElectricCircuitRenderer`, `ChemEnergyProfile` ↔ `EnergyProfileRenderer`, `GenChemOrbitalDiagram` ↔ `OrbitalBoxRenderer`, `GenChemPeriodicTable` ↔ `PeriodicTableHighlightRenderer`, `OrgChemMoleculeDiagram` ↔ `MoleculeDiagramRenderer`, `ChemTitrationBench` ↔ `TitrationBenchRenderer`, `AppChemElectrochemicalCell` ↔ `ElectrochemicalCellRenderer`, `TraceTruthTable` ↔ `TraceTableRenderer`.

3. **Nhóm (C) — 10 cặp (`3` trọng tâm + `7` mở rộng):**
   - **C1. Container cung cấp React Context + `children` (`4` cặp):**
     `CalcCoordinatePlane` (`CoordinateContext`, `8` examples), `GeometryCanvas` (`GeometryContext`, `80` examples), `GraphCanvas` (`children`), `CodeWindow` (`children`/`tabs`).
   - **C2. Layer tiêu thụ React Context, render `<g>` thay vì `<svg>` độc lập (`5` cặp):**
     `CalcRiemannSum` (`useCoordinate()`, trọng tâm `plan-056`: chỉ trích helper tính toán nếu cần, không bọc `<svg>`), `CalcSlopeField` (`useCoordinate()`), `MechForceVector` (`usePhysics()`), `MechSpringOscillator` (`usePhysics()`, trọng tâm `plan-056`), `CodeDiff` (`useCode()`).
   - **C3. Khác bản chất sư phạm / hiển thị (`1` cặp):**
     `ChemReactionKineticsView` (trọng tâm `plan-056`: buồng va chạm phân tử + đường cong Maxwell-Boltzmann theo $T$, $E_a$, xúc tác) khác hẳn `ReactionKineticsPlotRenderer` (đồ thị nồng độ theo thời gian $[A](t)$) — giữ riêng, không ép gộp.

---

## 2. Ma trận Đối chiếu Chi tiết 1-1 cho 17 Cặp Trọng tâm (`plan-056`)

| STT | Native Component (`remotion-studio/src/lib/domains/`) | Canonical Renderer (`@webdocs/domain-visuals/renderers`) | Tham chiếu (`ex` / `test` / `app`) | Nhóm | Chênh lệch Props & Tính năng cần giữ | Chiến lược GĐ 2–3 |
| :---: | :--- | :--- | :---: | :---: | :--- | :--- |
| 1 | `StatConfidenceIntervalPlot` (`charts/faststats/StatConfidenceIntervalPlot.tsx`, 198L) | `ConfidenceIntervalPlotRenderer` (`intervals`, `referenceValue`, `confidenceLabel`) | `1 / 0 / 1` | **(A)** | Native có `title`, `domain`, `width`, `height`, `delayFrames`, `durationFrames`, `style`. Canonical chưa có `domain` cố định. | Thêm `domain?: [number, number]` + `title?` vào `ConfidenceIntervalPlotRenderer`; Native tính `progress` rồi ủy quyền thẳng. |
| 2 | `StatDiscretePMFChart` (`charts/faststats/StatDiscretePMFChart.tsx`, 212L) | `DiscretePMFChartRenderer` (`points`, `highlightKs`, `showCumulative`) | `1 / 0 / 1` | **(A)** | Native dùng `outcomes` (`k`, `p`, `label`), `expectedValue`, `highlightIndices`, `color`, `title`, có KaTeX ở nhãn kỳ vọng. | Thêm `expectedValue?: number` và `accentColor?: string` vào `DiscretePMFChartRenderer`; Native ánh xạ `outcomes` → `points` và `highlightIndices` → `highlightKs`. |
| 3 | `StatSummaryPanel` (`charts/faststats/StatSummaryPanel.tsx`, 170L) | `SummaryStatsPanelRenderer` (`stats`, `columns`) | `0 / 0 / 1` | **(A)** | Native nhận `title`, `subtitle`, `metrics`, `columns`, `staggerFrames` (render thẻ HTML/KaTeX). | Thêm `title?: string`, `subtitle?: string` vào `SummaryStatsPanelRenderer`; Native ánh xạ `metrics` → `stats` và giữ `staggerFrames` ở vỏ hoặc qua `progress`. |
| 4 | `StatContingencyTableView` (`charts/faststats/StatContingencyTableView.tsx`, 229L) | `ContingencyTableRenderer` (`rowLabels`, `columnLabels`, `counts`, `expected`, `showMarginals`) | `0 / 0 / 1` | **(A)** | Native dùng `colLabels`, `observed`, `highlightCell: [r, c]`, `title`. | Thêm `highlightCell?: [number, number]` + `title?: string` vào `ContingencyTableRenderer`; Native ánh xạ `colLabels` → `columnLabels`, `observed` → `counts`. |
| 5 | `CalcUnitCircle` (`math/fastcalc/CalcUnitCircle.tsx`, 328L) | `UnitCircleRenderer` (`angleDeg`, `showSin`, `showCos`, `showTan`, `specialAngles`) | `0 / 1 / 1` | **(A)** | Native dùng `fromAngle`, `toAngle` (radians), `showSpecialAngles`, `showProjections`, `showTanAxis`, `showCotAxis`, `angleLabel`, `pointLabel`. | Thêm `showCotAxis?`, `angleLabel?`, `pointLabel?` vào `UnitCircleRenderer`; Native nội suy `fromAngle → toAngle` sang `angleDeg` theo frame rồi gọi `UnitCircleRenderer`. |
| 6 | `MechCollisionTrack` (`physics/fastmechanicdynamics/MechCollisionTrack.tsx`, 246L) | `CollisionTrackRenderer` (`bodies`, `elastic`) | `0 / 1 / 1` | **(A)** | Native dùng `collisionType`, `m1`, `m2`, `v1`, `v2`, `x1Initial`, `x2Initial`, `massLabels`, `showMomentumBar`, `pixelsPerMeter`. | Thêm `showMomentumBar?: boolean` vào `CollisionTrackRenderer`; Native ánh xạ `m1/m2/v1/v2` → `bodies` và `progress` theo `delayFrames`. |
| 7 | `StatHypothesisTestStage` (`charts/faststats/StatHypothesisTestStage.tsx`, 235L) | `HypothesisTestStageRenderer` (`h0`, `h1`, `statisticLabel`, `statisticValue`, `criticalValue`, `pValue`, `alpha`, `tails`) | `1 / 0 / 1` | **(B)** | Native dùng `tailMode` (`two-tailed`/`right-tailed`/`left-tailed`), `observedStat`, có badge kết luận KaTeX & nhãn `SvgLatex`. | Chuẩn hóa `tails` nhận alias/union tương ứng trong `HypothesisTestStageRenderer`; Native ủy quyền đường chuẩn & vùng bác bỏ sang Renderer, giữ lớp nhãn `SvgLatex` / badge video. |
| 8 | `StatBoxPlot` (`charts/faststats/StatBoxPlot.tsx`, 696L) | `BoxPlotRenderer` (`groups`) | `2 / 1 / 1` | **(B)** | Native rất giàu tính năng: `orientation`, `domain`, `valueLabelLatex`, `showOutliers`, `showMean`, `showAnnotations`, `showIqrBracket`, `referenceLine`, `highlightGroupId`. | Bổ sung `orientation?`, `showOutliers?`, `showMean?`, `referenceLine?`, `highlightGroupId?`, `domain?` vào `BoxPlotRenderer`; Native ủy quyền trục & hộp chính, giữ annotation/LaTeX overlay. |
| 9 | `StatHistogram` (`charts/faststats/StatHistogram.tsx`, 588L) | `HistogramRenderer` (`bins`) | `1 / 1 / 1` | **(B)** | Native hỗ trợ nhận `values` thô tự chia bin, `showPolygon`, `showOgive`, `intervalNotation`, `highlightBins`, `xLabelLatex`, `yLabelLatex`. | Bổ sung `showPolygon?`, `showOgive?`, `highlightBins?` vào `HistogramRenderer`; Native giữ logic binning `values` + overlay nhãn LaTeX. |
| 10 | `StatScatterRegression` (`charts/faststats/StatScatterRegression.tsx`, 670L) | `ScatterRegressionRenderer` (`points`, `slope`, `intercept`, `rSquared`) | `1 / 1 / 1` | **(B)** | Native nhận `series`, `regression` tự tính, `showEquation`, `showR2`, `showResiduals`, `showConfidenceBand`, `showLegend`, nhãn LaTeX. | Bổ sung `showEquation?`, `showR2?`, `showResiduals?` vào `ScatterRegressionRenderer`; Native giữ tính hồi quy/dải tin cậy & overlay LaTeX. |
| 11 | `CalcVariationTable` (`math/fastcalc/CalcVariationTable.tsx`, 589L) | `VariationTableRenderer` (`xValues`, `derivativeSigns`, `yValues`, `variableLabel`, `derivativeLabel`, `functionLabel`, `extrema`) | `5 / 2 / 2` | **(B)** | Native dùng `nodes`/`intervals`, `highlightColumn`, `colorSigns`, `revealMode` (`all`/`sequential`), `stepFrames`, render KaTeX tinh xảo. | Bổ sung `highlightColumn?: number` vào `VariationTableRenderer`; Native chuyển đổi `nodes/intervals` và giữ lớp reveal từng bước + KaTeX. |
| 12 | `AlgStepDerivation` (`math/standalone/AlgStepDerivation.tsx`, 229L) | `StepDerivationBoardRenderer` (`steps`, `activeStep`) | `81 / 1 / 1` | **(B)** | Dùng ở **81 examples**; Native có `alignRelations`, `focusMode`, `inactiveOpacity`, `fontSize`, `staggerFrames`, KaTeX căn dấu `=`. | Rủi ro hồi quy cao nhất: chỉ ủy quyền phần render bước cơ bản sang `StepDerivationBoardRenderer`, giữ nguyên cơ chế `staggerFrames` & căn chỉnh `alignRelations` của Native. |
| 13 | `WaveInterference2D` (`physics/standalone/WaveInterference2D.tsx`, 348L) | `WaveInterferenceRenderer` (`amplitude1`, `amplitude2`, `wavelength1`, `wavelength2`, `phaseShift`) | `0 / 1 / 1` | **(B)** | Native có `sourceDistance`, `frequency`, `phaseDiffRad`, `maxRadius`, `showHyperbolas`, `showWavefronts`, `probePoint`, `sourceLabels`. | Ủy quyền lõi sóng cơ bản khi ở chế độ chuẩn; giữ lớp vân cực đại/cực tiểu hyperbola & `probePoint` của Native. |
| 14 | `ChemPhaseDiagramPT` (`chemistry/standalone/ChemPhaseDiagramPT.tsx`, 775L) | `PhaseDiagramPTRenderer` (`triplePoint`, `criticalPoint`, `meltingTopT`, `substance`, `state`) | `0 / 1 / 1` | **(B)** | Native có `solidLiquidSlope`, `tDomain`, `pDomain`, `showRegions`, `showReferenceLine1Atm`, `stateTrajectory`, `animateTracer`, `cyclePeriodSec`. | Ủy quyền đường biên pha & điểm đặc biệt sang `PhaseDiagramPTRenderer`; giữ `stateTrajectory` & `animateTracer` theo frame ở lớp video. |
| 15 | `CalcRiemannSum` (`math/fastcalc/layers/CalcRiemannSum.tsx`, 156L) | `RiemannSumRenderer` (`fn`, `a`, `b`, `n`, `rule`, `exactValue`) | `0 / 1 / 0` | **(C2)** | Native là **layer `<g>`** tiêu thụ `useCoordinate()` bên trong `<CalcCoordinatePlane>`, không render `<svg>` độc lập. | **Không thay bằng `<svg>` phẳng.** Giữ nguyên vai trò layer trong `CoordinateContext`; chỉ dùng chung helper toán học nếu cần. |
| 16 | `MechSpringOscillator` (`physics/fastmechanicdynamics/MechSpringOscillator.tsx`, 228L) | `SpringOscillatorRenderer` (`amplitude`, `period`, `time`, `massLabel`, `springConstantLabel`) | `0 / 1 / 1` | **(C2)** | Native là **layer `<g>`** tiêu thụ `usePhysics()`, hỗ trợ `angleDeg`, `direction`, `coils`, `showVectors`. | **Không thay bằng `<svg>` phẳng.** Giữ nguyên kiến trúc layer trong `PhysicsStage`/`PhysicsContext`. |
| 17 | `ChemReactionKineticsView` (`chemistry/standalone/ChemReactionKineticsView.tsx`, 666L) | `ReactionKineticsPlotRenderer` (`series`, `rateConstantLabel`, `order`, `halfLife`, `timeUnit`) | `0 / 1 / 1` | **(C3)** | Native là **buồng va chạm phân tử + phân bố Maxwell-Boltzmann** theo $T, E_a$, xúc tác; Canonical là đồ thị nồng độ $[A](t)$. | **Khác bản chất hiển thị.** Giữ nguyên tách biệt, không ép gộp 2 khái niệm vật lý/hóa học khác nhau. |

---

## 3. Bảng Tổng hợp 23 Cặp Mở rộng Còn lại (Đủ 40/40)

| STT | Native Component (`remotion-studio`) | Canonical Renderer (`domain-visuals`) | Tham chiếu (`ex / test / app`) | Nhóm | Lý do phân loại ngắn gọn |
| :---: | :--- | :--- | :---: | :---: | :--- |
| 18 | `BarChart` (`charts/general/BarChart.tsx`, 264L) | `BarChartRenderer` | `0 / 1 / 1` | **(A)** | Props `data` / `unit` / `orientation` ánh xạ thẳng sang `BarChartRenderer`. |
| 19 | `LineChart` (`charts/general/LineChart.tsx`, 243L) | `LineChartRenderer` | `0 / 1 / 1` | **(A)** | Props `series` / `xDomain` / `yDomain` ánh xạ thẳng sang `LineChartRenderer`. |
| 20 | `CalcNumberLine` (`math/fastcalc/CalcNumberLine.tsx`, 357L) | `NumberLineRenderer` | `0 / 1 / 1` | **(A)** | Trục số + khoảng + dấu ngoặc ánh xạ trực tiếp sang `NumberLineRenderer`. |
| 21 | `QuantumEnergyLevelDiagram` (`physics/fastnuclearquantum/QuantumEnergyLevelDiagram.tsx`, 280L) | `EnergyLevelRenderer` | `0 / 1 / 1` | **(A)** | `levels` + `transitions` khớp 1-1 với `EnergyLevelRenderer`. |
| 22 | `OpticsRayBench` (`physics/standalone/OpticsRayBench.tsx`, 395L) | `RayOpticsBenchRenderer` | `0 / 1 / 1` | **(A)** | `lensType`, `focalLength`, `objectDistance`, `objectHeight` khớp 1-1. |
| 23 | `GenChemBohrAtom` (`chemistry/fastgeneralchemistry/GenChemBohrAtom.tsx`, 290L) | `BohrAtomRenderer` | `0 / 1 / 1` | **(A)** | `symbol`, `protons`, `shells` khớp lõi `BohrAtomRenderer`; animation quay lấy từ `progress`. |
| 24 | `CalcSignTable` (`math/fastcalc/CalcSignTable.tsx`, 404L) | `SignTableRenderer` | `3 / 2 / 2` | **(B)** | Ủy quyền bảng dấu lõi, giữ `staggerFrames` & nhãn KaTeX. |
| 25 | `ThermoCycleDiagram` (`physics/fastthermodynamics/ThermoCycleDiagram.tsx`, 431L) | `ThermoCycleDiagramRenderer` | `0 / 1 / 1` | **(B)** | Ủy quyền chu trình trạng thái, giữ `animateTracer` & vùng công $W$. |
| 26 | `EmElectricCircuit` (`physics/fastelectromagnetics/EmElectricCircuit.tsx`, 463L) | `ElectricCircuitRenderer` | `0 / 1 / 1` | **(B)** | Ủy quyền nhánh mạch chính, giữ `showChargeFlow` theo frame. |
| 27 | `ChemEnergyProfile` (`chemistry/standalone/ChemEnergyProfile.tsx`, 460L) | `EnergyProfileRenderer` | `0 / 1 / 1` | **(B)** | Ủy quyền đường năng lượng cơ bản, giữ đường xúc tác & `intermediates`. |
| 28 | `GenChemOrbitalDiagram` (`chemistry/fastgeneralchemistry/GenChemOrbitalDiagram.tsx`, 356L) | `OrbitalBoxRenderer` | `0 / 1 / 1` | **(B)** | Ủy quyền ô lượng tử, giữ chế độ `aoShape` & kiểm tra quy tắc Hund/Pauli. |
| 29 | `GenChemPeriodicTable` (`chemistry/fastgeneralchemistry/GenChemPeriodicTable.tsx`, 350L) | `PeriodicTableHighlightRenderer` | `0 / 2 / 1` | **(B)** | Ủy quyền lưới nguyên tố, giữ `zoomAtomicNumber` & `trendOverlay`. |
| 30 | `OrgChemMoleculeDiagram` (`chemistry/fastorganicchemistry/OrgChemMoleculeDiagram.tsx`, 450L) | `MoleculeDiagramRenderer` | `0 / 1 / 1` | **(B)** | Ủy quyền nguyên tử/liên kết, giữ `aromaticRings` & `curvedArrows`. |
| 31 | `ChemTitrationBench` (`chemistry/standalone/ChemTitrationBench.tsx`, 370L) | `TitrationBenchRenderer` | `0 / 1 / 1` | **(B)** | Ủy quyền đường chuẩn độ pH, giữ bình chuẩn độ & đổi màu `indicator`. |
| 32 | `AppChemElectrochemicalCell` (`chemistry/fastappliedchemistry/AppChemElectrochemicalCell.tsx`, 371L) | `ElectrochemicalCellRenderer` | `0 / 1 / 1` | **(B)** | Ủy quyền bình điện hóa, giữ `showElectronFlow` & phản ứng bán phần. |
| 33 | `TraceTruthTable` (`charts/general/TraceTruthTable.tsx`, 516L) | `TraceTableRenderer` | `0 / 1 / 1` | **(B)** | Ủy quyền bảng trace, giữ chế độ `truth-table` & `progressiveReveal`. |
| 34 | `CalcCoordinatePlane` (`math/fastcalc/CalcCoordinatePlane.tsx`, 439L) | `CoordinatePlaneRenderer` | `8 / 2 / 2` | **(C1)** | Container cung cấp `CoordinateContext` cho hàng loạt layer con (`children`). |
| 35 | `GeometryCanvas` (`math/fastgeo/GeometryCanvas.tsx`, 195L) | `GeometryCanvasRenderer` | `80 / 2 / 1` | **(C1)** | Container cung cấp `GeometryContext` cho `80` examples hình học phẳng. |
| 36 | `GraphCanvas` (`math/fastgraph/GraphCanvas.tsx`, 326L) | `GraphCanvasRenderer` | `0 / 0 / 1` | **(C1)** | Container nhận `children` tùy biến trên đồ thị. |
| 37 | `CodeWindow` (`code/standalone/CodeWindow.tsx`, 332L) | `CodeWindowRenderer` | `0 / 1 / 1` | **(C1)** | Container nhận `children`, `tabs`, `tokenizeLine` & cuộn dòng theo frame. |
| 38 | `CalcSlopeField` (`math/fastcalc/CalcSlopeField.tsx`, 125L) | `VectorField2DRenderer` | `0 / 0 / 0` | **(C2)** | Layer `<g>` tiêu thụ `useCoordinate()`. |
| 39 | `MechForceVector` (`physics/fastmechanicdynamics/MechForceVector.tsx`, 230L) | `ForceVectorRenderer` | `0 / 1 / 1` | **(C2)** | Layer `<g>` tiêu thụ `usePhysics()`. |
| 40 | `CodeDiff` (`code/standalone/CodeDiff.tsx`, 478L) | `CodeDiffRenderer` | `0 / 1 / 1` | **(C2)** | Component đọc `CodeContext` (`useCode()`), diff cấp từ theo frame. |

---

## 4. Đặc tả Đầu vào cho Giai đoạn 2 (`@webdocs/domain-visuals/renderers`)

Để triển khai Giai đoạn 3 sạch sẽ mà không làm mất tính năng sư phạm của các component ưu tiên (Nhóm A & B trọng tâm), Giai đoạn 2 cần bổ sung các tùy chọn **`stateless`, `frame-agnostic`** (tùy chọn không bắt buộc, mặc định giữ nguyên hành vi cũ cho `slidekit-studio` và `mdx-book-studio`) vào các core renderer sau:

1. **`ConfidenceIntervalPlotRenderer`:** thêm `domain?: [number, number]`, `title?: string`.
2. **`DiscretePMFChartRenderer`:** thêm `expectedValue?: number`, `accentColor?: string`, `title?: string`.
3. **`SummaryStatsPanelRenderer`:** thêm `title?: string`, `subtitle?: string`.
4. **`ContingencyTableRenderer`:** thêm `title?: string`, `highlightCell?: readonly [number, number]`.
5. **`UnitCircleRenderer`:** thêm `showCotAxis?: boolean`, `angleLabel?: string`, `pointLabel?: string`.
6. **`CollisionTrackRenderer`:** thêm `showMomentumBar?: boolean`.
7. **`HypothesisTestStageRenderer`:** hỗ trợ alias `tailMode` (`'two-tailed' | 'right-tailed' | 'left-tailed'`) hoặc chuẩn hóa ánh xạ từ `tails`, kèm `title?: string`.
8. **`BoxPlotRenderer`:** thêm `orientation?: 'horizontal' | 'vertical'`, `domain?: readonly [number, number]`, `showOutliers?: boolean`, `showMean?: boolean`, `referenceLine?: number`, `highlightGroupId?: string`.
9. **`HistogramRenderer`:** thêm `showPolygon?: boolean`, `showOgive?: boolean`, `highlightBins?: readonly number[]`.
10. **`ScatterRegressionRenderer`:** thêm `showEquation?: boolean`, `showR2?: boolean`, `showResiduals?: boolean`.
11. **`VariationTableRenderer`:** thêm `highlightColumn?: number`.
