# Kế hoạch Chuẩn hóa Triệt để Phân nhóm, Hợp đồng Lệnh `Fast*` & Tách bạch `Charts (UI)` vs `FastStats` (`plan-041`)

- **Ngày:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành (Đủ GĐ 1–4)
- **Phạm vi:** `js-interface-packages/remotion-studio` (`src/app/showcase/`, `src/lib/domains/charts/`, `AGENTS.md`, `tests/app/showcase/`)
- **Tiền nhiệm (Trước đó):** [rev-031](../reviews/rev-031_2026-12-17_tai-danh-gia-phan-nhom-va-dat-ten-remotion-component.md) · [plan-039](plan-039_2026-12-17_phan-loai-va-chuan-hoa-remotion-component-tuan-thu-js-interface.md) · [plan-040](plan-040_2026-12-17_phat-trien-component-faststats-va-sap-xep-chua-phan-loai.md) · [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md)
- **Kế nhiệm (Tiếp theo):** *(chưa có)*

---

## 1. Tôn chỉ & Yêu cầu Cốt lõi (từ `rev-031`)

1. **Loại bỏ 100% cụm từ `"Tương thích"` rườm rà & chuẩn hóa định danh gói:** Dùng hậu tố **`(FastCalc)`**, **`(FastGeo)`**, **`(FastGraph)`**, **`(FastStats)`** (và các gói Lý/Hóa tương ứng) nhất quán trên toàn Showcase.
2. **Minh bạch tuyệt đối Lệnh đầu vào (`compatibleCommands`):** Mọi component gắn gói `Fast*` phải khai báo rõ nhận đầu ra từ **lệnh nào** (ví dụ `buildVariationModel`, `computeAsymptotes`, `statOutliers`, `statJointRV`...), hiển thị trực tiếp trên thẻ/chi tiết và cho phép tìm kiếm theo tên lệnh.
3. **Tách bạch dứt khoát `Charts & Tables (Remotion UI)` với `Statistics & Probability (FastStats)`:** Chấm dứt tình trạng `BoxPlotChart` nằm nhóm khác `VideoBoxPlot`, `HistogramChart` lẫn với `BarChart`, và `FastStats` bị xé lẻ giữa `Math` và `Charts`.
4. **Phân lớp mã nguồn `domains/charts/` & khóa bằng test đối chiếu API thật của `js-compute-packages`:** Bảo toàn 100% ràng buộc `guide-004` (`verify-interface-symmetry.mjs` 13/13 PASS).

---

## 2. Lộ trình Triển khai 4 Giai đoạn

### ✅ Giai đoạn 1: Chuẩn hóa Nhãn Nhóm `(Fast*)` & Tách bạch `Charts (UI)` vs `FastStats` trên Showcase

- [x] **Bước 1.1 — Chuẩn hóa `LIBRARY_SUBGROUPS` trong `src/app/showcase/subgroups.ts`:**
  - Xóa sạch **100%** cụm từ `"Tương thích"` (16 nhãn), chuẩn hóa sang `(FastCalc)`, `(FastGeo)`, `(FastGraph)`, `(FastStats)` và các gói Lý/Hóa tương ứng.
  - Tách `charts` thành 2 cụm rạch ròi: **Remotion UI tổng quát** (`charts-ui-comparison`, `charts-ui-trends`, `charts-ui-tables` — 12 mục) và **Thống kê & Xác suất `(FastStats)`** (`charts-faststats-descriptive`, `charts-faststats-probability`, `charts-faststats-inference`, `charts-faststats-stochastic` — gom đủ `BoxPlotChart` + `VideoBoxPlot`, `HistogramChart`, `ScatterRegressionChart` + toàn bộ `FastStats`).
- [x] **Bước 1.2 — Cập nhật `FilterRibbon.tsx` & `classification.ts`:**
  - Cập nhật chip lọc `Math` và `Charts` theo tên mới, đồng bộ `startsWith('charts-faststats')` trong `classification.ts`.
- [x] **Bước 1.3 — Kiểm chứng:** Cập nhật `tests/app/showcase/subgroups.test.ts` (khẳng định 0 nhãn chứa `"Tương thích"`, `BoxPlotChart` & `VideoBoxPlot` cùng nhóm `charts-faststats-descriptive`), `tsc --noEmit` (**0 lỗi**), `vitest run` (**7/7 PASS**), `verify-interface-symmetry.mjs` (**13/13 PASS**).

---

### ✅ Giai đoạn 2: Thiết lập Hợp đồng `compatibleCommands` & Tìm kiếm theo Lệnh `Fast*` *(Hoàn thành)*

- [x] **Bước 2.1 — Mở rộng `ShowcaseClassification` & `ShowcaseItem` (`classification.ts`, `registry.tsx`):**
  - Thêm trường bắt buộc **`compatibleCommands: readonly string[]`** và bảng ánh xạ `COMPATIBLE_COMMANDS_MAP` phủ đầy đủ các component `FastCalc`, `FastGeo`, `FastGraph`, `FastStats` và `FastSceneView`/`FastTableView`.
  - Lập bảng ánh xạ đầy đủ trong `classification.ts` từ `id` → danh sách lệnh thực tế:
    - **`FastCalc`:** `VariationTable` / `VideoVariationTable` (`buildVariationModel`, `computeVariationTable`), `SignTable` / `VideoSignTable` (`buildSignTable`), `AsymptoteLine` (`computeAsymptotes`), `TangentLine` (`solveTangentLines`), `RiemannSum` / `ShadedArea` (`computeIntegral`), `AnimatedCurve` / `CoordinatePlane` (`createFunction`, `sampleFunction`), `TaylorApproximation` (`computeTaylor`), `CobwebPlot` / `SlopeField` (`solveOde`, `solveOdeRk4`), `SequencePlot` (`computeInfiniteSeries`), `LinearProgramSweep` (`computeLinearFeasibleRegion`), `IntervalSetVisualizer` (`intervalUnion`, `intervalIntersect`).
    - **`FastGeo`:** `GeometryCanvas` / `VideoGeometryCanvas` (`createPoint`, `createLine`, `createCircle`, `buildScene`), `GeoPoint` (`createPoint`, `createMiquelPoint`, `intersectLines`), `GeoLine` / `GeoSegment` (`createLine`, `createTheoremLine`, `isTangent`), `GeoCircle` (`createCircle`, `circumcircle`, `incircle`), `GeoConic` (`createEllipse`, `createParabola`, `createHyperbola`).
    - **`FastGraph`:** `GraphCanvas` / `VideoGraphCanvas` (`createGraph`, `buildScene`), `GraphAlgorithmPlayer` (`dijkstra`, `bfs`, `dfs`, `kruskal`, `prim`), `FlowNetworkView` (`maxFlow`), `BipartiteGraphView` (`bipartiteMatching`), `DisjointSetVisualizer` (`createDisjointSet`), `TwoSatImplicationView` (`solve2Sat`).
    - **`FastStats`:** `StatSummaryPanel` (`statSummary`), `BoxPlotChart` / `VideoBoxPlot` (`statSummary`, `statOutliers`), `HistogramChart` (`createGrouped`), `ScatterRegressionChart` (`statRegression`, `statCorrelation`), `ContingencyTableView` (`createContingency`, `statChiSquare`), `DiscretePMFChart` (`createRV`, `statExpected`), `HypothesisTestStage` (`statHypothesisTest`), `ConfidenceIntervalPlot` (`statInference`), `MarkovChainView` (`statMarkovChain`), `MonteCarloConvergence` (`statMonteCarlo`), `GrowthRateChart` (`statGrowth`), `SymbolicStepsCard` (`formatSymbolicSteps`), `JointRVMatrixView` (`statJointRV`), `ContinuousDistExplorer` (`statContinuousDist`), `OutlierFencePlot` (`statOutliers`, `statSummary`), `EmpiricalConvergenceChart` (`statEmpiricalProb`, `statProbBound`), `ProbabilityTree` (`statProbabilityTree`), `VennDiagram` (`statClassicalProb`, `statConditionalProb`), `CombinatorialGrid` (`statCombinatorics`).
- [x] **Bước 2.2 — Hiển thị & Tìm kiếm theo lệnh (`ShowcaseCard.tsx`, `FocusStageView.tsx`, `catalogFilters.ts`):** (`tsc` 0 lỗi, `vitest` 7/7 PASS)
  - Trên `ShowcaseCard`: hiển thị tối đa 2–3 chip lệnh (`statOutliers()`, `statSummary()`) bên cạnh badge gói `(FastStats)`.
  - Trên `FocusStageView` (trang chi tiết): hiển thị mục **"Lệnh `js-compute` đầu vào"** liệt kê đầy đủ `compatibleCommands` kèm hướng dẫn gọi adapter (`fromFastStatsOutliers(...)`).
  - Trong `filterShowcaseItems` (`catalogFilters.ts`): đưa `item.compatibleCommands.join(' ')` vào `haystack` tìm kiếm để gõ tên lệnh là tìm ra đúng component.

---

### ✅ Giai đoạn 3: Tái cấu trúc Nội bộ `src/lib/domains/charts/` & Quy ước Đặt tên (`guide-004`)

- [x] **Bước 3.1 — Phân lớp `src/lib/domains/charts/` (28 tệp di chuyển) thành 2 thư mục con rõ ràng:**
  - Giữ gốc `domains/charts/` gồm `index.ts`, `videoShared.ts` và 5 file `Video*.tsx` chuẩn đa studio theo `guide-004`.
  - Tạo **`domains/charts/general/`**: 12 component UI tổng quát (`BarChart`, `ComboChart`, `WaterfallChart`, `LineChart`, `RadarChart`, `PieDonutChart`, `FunnelChart`, `HeatmapMatrix`, `KpiStatCard`, `DataTable`, `ComparisonMatrix`, `TraceTruthTable`).
  - Tạo **`domains/charts/faststats/`**: 16 component Thống kê – Xác suất tương thích `FastStats` (`StatSummaryPanel`, `HistogramChart`, `BoxPlotChart`, `ScatterRegressionChart`, `ContingencyTableView`, `DiscretePMFChart`, `HypothesisTestStage`, `ConfidenceIntervalPlot`, `MarkovChainView`, `MonteCarloConvergence`, `GrowthRateChart`, `SymbolicStepsCard`, `JointRVMatrixView`, `ContinuousDistExplorer`, `OutlierFencePlot`, `EmpiricalConvergenceChart`).
  - Cập nhật 28 đường dẫn `filePath` trong `src/app/showcase/registry.tsx`.
- [x] **Bước 3.2 — Cập nhật `remotion-studio/AGENTS.md` (Mục 6.4):** Quy chuẩn đặt tên `(Fast*)`, tách bạch `general/` vs `faststats/`, bắt buộc khai báo `compatibleCommands`.
- [x] **Bước 3.3 — Kiểm chứng:** `tsc --noEmit` (**0 lỗi**), `npm run build:libs` (**9/9 PASS**), `verify-interface-symmetry.mjs` (**13/13 PASS**).

---

### ✅ Giai đoạn 4: Kiểm chứng Tự động Hóa `compatibleCommands` ↔ `js-compute-packages` & Nghiệm thu Toàn hệ thống

- [x] **Bước 4.1 — Tạo test hợp đồng [classification.test.ts](../../js-interface-packages/remotion-studio/tests/app/showcase/classification.test.ts):**
  - Khẳng định **0** nhãn chứa `"Tương thích"` trong `LIBRARY_SUBGROUPS`.
  - Khẳng định **100%** component nhóm `(FastCalc)`, `(FastGeo)`, `(FastGraph)`, `(FastStats)` có `compatibleCommands.length > 0`.
  - Đối chiếu runtime trực tiếp với `fastcalc`, `fastgeo`, `fastgraph`, `faststats`: mọi lệnh khai báo đều là hàm thực sự tồn tại (`typeof pkg[cmd] === 'function'`).
  - Khẳng định 12 UI Charts (`charts-ui-*`) tách bạch khỏi cụm `(FastStats)` (`BoxPlotChart` & `VideoBoxPlot` cùng nằm `charts-faststats-descriptive`).
- [x] **Bước 4.2 — Nghiệm thu toàn bộ CI & Build:**
  - `node scripts/verify-interface-symmetry.mjs` → **13/13 PASS**.
  - `npx.cmd tsc --noEmit` → **0 lỗi**.
  - `npm.cmd run build:libs` → **PASS** (9/9 `@lib/*`).
  - `npm.cmd run build` → **PASS** (`vite build`, 2777 modules).
  - `npx.cmd vitest run tests/app/showcase/` → **100% PASS**.

---

## 3. Checklist Nghiệm thu Tổng thể

- [x] **GĐ 1:** 0 nhãn chứa `"Tương thích"`; tách rạch ròi 12 UI Charts (`charts-ui-*`) với cụm `(FastStats)` (`charts-faststats-*`).
- [x] **GĐ 2:** 100% component `Fast*` có `compatibleCommands`, hiển thị trên `ShowcaseCard` + `FocusStageView` và tìm kiếm được theo tên lệnh.
- [x] **GĐ 3:** `domains/charts/` tách `general/` vs `faststats/`, giữ `Video*` ở gốc theo `guide-004`, cập nhật `registry.tsx` & `AGENTS.md`.
- [x] **GĐ 4:** `classification.test.ts` đối chiếu 100% lệnh tồn tại trong `js-compute-packages`; `verify-interface-symmetry.mjs` 13/13 PASS, `tsc` 0 lỗi, `build:libs` & `vite build` thành công.
