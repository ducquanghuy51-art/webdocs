# Kế hoạch Phát triển Component Tương thích `faststats` & Sắp xếp Mục Chưa Phân loại (`plan-040`)

- **Ngày:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành (Đủ GĐ 1–4)
- **Phạm vi:** `js-interface-packages/remotion-studio` (`src/lib/compute/engines/math/faststats.ts`, `src/lib/domains/charts/`, `src/lib/domains/math/`, `src/app/showcase/`, `examples/videos/`, `tests/`)
- **Tiền nhiệm (Trước đó):** [plan-039](plan-039_2026-12-17_phan-loai-va-chuan-hoa-remotion-component-tuan-thu-js-interface.md) · [guide-004](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md) · [faststats-remotion-components-report.md](../../js-interface-packages/remotion-studio/docs/design/faststats-remotion-components-report.md)
- **Kế nhiệm (Tiếp theo):** *(chưa có)*

---

## 1. Hiện trạng & Mục tiêu

### 1.1. Bức tranh hiện tại
1. **Về mục `Chưa phân loại` trên Showcase (`src/app/showcase/subgroups.ts`):**
   - `math-unclassified` hiện còn **15 component** đang bị gom chung dù đã có mục đích rõ ràng (`Space3DCanvas`, `OxyzAxes`, `Polyhedron3D`, `SpaceSegment`, `SpacePlaneSlice`, `DihedralAngleMarker`, `FormulaReveal`, `StepDerivation`, `TermGrouping`, `UnitCircle`, `ModularCircle`, `VectorArrow`, `VennDiagram`, `CombinatorialGrid`, `ProbabilityTree`). Đặc biệt, `ProbabilityTree` đã có adapter `fromFastStatsProbabilityTree` trong `compute/engines/math/faststats.ts` nhưng vẫn nằm ở `math-unclassified`.
   - `examples-unclassified` hiện còn **2 video mẫu**: `example-probability-statistics` (`examples/videos/Unclassified_02_XacSuatThongKe_ProbabilityTree.tsx`) và `example-definite-integral` (`examples/videos/Unclassified_01_TichPhanXacDinh_FormulaReveal.tsx`).
2. **Về mức độ khai thác gói `faststats` (`js-compute-packages/faststats/src/index.ts`):**
   - `remotion-studio` đã có 8 component gắn `charts-faststats` (`StatSummaryPanel`, `ContingencyTableView`, `DiscretePMFChart`, `HypothesisTestStage`, `ConfidenceIntervalPlot`, `MarkovChainView`, `MonteCarloConvergence`, `GrowthRateChart`) + `VideoBoxPlot`.
   - Tuy nhiên, nhiều API cốt lõi của `faststats` vẫn chưa có adapter/component tương ứng: `formatSymbolicSteps`, `statJointRV`, `statContinuousDist`, `statOutliers` (hiển thị ngưỡng Tukey), `statEmpiricalProb` / `statProbBound`, `statCombinatorics`, `statClassicalProb` / `statConditionalProb`, và `buildScene` (`faststats/ir`).

### 1.2. Mục tiêu của `plan-040`
1. **Xóa sạch 100% mục `Chưa phân loại` (`15 -> 0` ở `math-unclassified`, `2 -> 0` ở `examples-unclassified`)** bằng cách đưa từng component/example về đúng nhóm chức năng và gói tương thích.
2. **Nâng cấp cầu nối `compute/engines/math/faststats.ts`** để kết nối trực tiếp các kiểu trả về gốc của `faststats` và `faststats/ir` (`SceneIR`).
3. **Phát triển 5 component `faststats` còn thiếu** trong `src/lib/domains/charts/` (tuân thủ `guide-004` & `remotion-studio/AGENTS.md` Mục 6) kèm video mẫu `FastStats_*`.

---

## 2. Phương án Sắp xếp Lại Mục `Chưa phân loại`

### 2.1. Phân loại lại 15 component trong `math-unclassified`

| Component ID (`subgroups.ts`) | Tên Component | Nhóm đích đề xuất (`subgroupId`) | Gói tương thích (`compatiblePackages`) |
| :--- | :--- | :--- | :--- |
| `math-space-3d-canvas`, `math-oxyz-axes`, `math-polyhedron-3d`, `math-space-segment`, `math-space-plane-slice`, `math-dihedral-angle-marker` | 6 component Không gian 3D & Oxyz | **`math-space3d`** *(nhóm mới: Hình học Không gian & Oxyz)* | `standalone` |
| `math-formula-reveal`, `math-step-derivation`, `math-term-grouping`, `math-modular-circle` | 4 component Đại số & Chứng minh | **`math-algebra-proof`** *(nhóm mới: Đại số, Biến đổi & Chứng minh)* | `standalone` |
| `math-unit-circle` | `UnitCircle` (Đường tròn lượng giác) | **`math-fastcalc`** | `fastcalc` |
| `math-vector-arrow` | `VectorArrow` (Vector 2D) | **`math-fastgeo`** | `fastgeo` |
| `math-probability-tree`, `math-venn-diagram`, `math-combinatorial-grid` | 3 component Xác suất & Tổ hợp | **`math-faststats`** *(nhóm mới: Xác suất & Tổ hợp Tương thích `faststats`)* | `faststats` |

### 2.2. Phân loại lại 2 video trong `examples-unclassified`

| ID hiện tại | Tệp hiện tại | Hướng xử lý | Nhóm đích & Tên tệp mới |
| :--- | :--- | :--- | :--- |
| `example-probability-statistics` | `examples/videos/Unclassified_02_XacSuatThongKe_ProbabilityTree.tsx` | Refactor gọi trực tiếp `faststats` (`statProbabilityTree`, `statSummary`, `statOutliers`, `statRegression`) qua `fromFastStats*` | **`examples-faststats`** → `FastStats_01_XacSuatThongKe_statProbabilityTree.tsx` |
| `example-definite-integral` | `examples/videos/Unclassified_01_TichPhanXacDinh_FormulaReveal.tsx` | Refactor gọi `fastcalc` (tính tích phân & diện tích hình phẳng) | **`examples-fastcalc`** → `FastCalc_13_TichPhanXacDinh_integrate.tsx` |

---

## 3. Lộ trình Triển khai Chi tiết (4 Giai đoạn)

### ✅ Giai đoạn 1: Dọn sạch `math-unclassified` & `examples-unclassified` (Tuân thủ `plan-039` & `guide-004`)

- [x] **Bước 1.1 — Cập nhật `src/app/showcase/subgroups.ts`, `catalogFilters.ts` & `FilterRibbon.tsx`:**
  - Thay `math-unclassified` bằng 3 nhóm: `math-faststats`, `math-space3d`, `math-algebra-proof`.
  - Thay `examples-unclassified` bằng `examples-faststats` (*Tương thích FastStats*).
  - Cập nhật `ITEM_SUBGROUP_ID_MAP` cho đủ 15 mục `math-*` và 2 mục `example-*`, thêm track `'faststats'` vào `catalogFilters.ts` và `FilterRibbon.tsx`.
- [x] **Bước 1.2 — Cập nhật `src/app/showcase/classification.ts`:**
  - Gán `compatiblePackages: ['faststats']` cho `math-faststats` (`ProbabilityTree`, `VennDiagram`, `CombinatorialGrid`), `examples-faststats`, và `charts-histogram` / `charts-box-plot` / `charts-scatter-regression`.
- [x] **Bước 1.3 — Refactor & đổi tên 2 tệp trong `examples/videos/`:**
  - `Unclassified_02_XacSuatThongKe_ProbabilityTree.tsx` → `FastStats_01_XacSuatThongKe_statSummary.tsx` (dùng `createRaw` từ `faststats` + `fromFastStatsBoxGroup` từ `src/lib/compute`).
  - `Unclassified_01_TichPhanXacDinh_FormulaReveal.tsx` → `FastCalc_13_TichPhanXacDinh_computeIntegral.tsx` (dùng `createFunction` & `computeIntegral` từ `fastcalc`).
  - Cập nhật `examples/index.ts` & `src/app/showcase/registry.tsx`.
- [x] **Bước 1.4 — Kiểm chứng:** Cập nhật `tests/app/showcase/subgroups.test.ts` & `catalogFilters.test.ts` (**7/7 PASS**), `tsc --noEmit` (**0 lỗi**), `verify-interface-symmetry.mjs` (**13/13 PASS**).

---

### ✅ Giai đoạn 2: Mở rộng Cầu nối `compute/engines/math/faststats.ts` (Adapter & SceneIR Builder)

- [x] **Bước 2.1 — Chuẩn hóa các adapter hiện có nhận trực tiếp kiểu gốc từ `faststats`:**
  - `fromFastStatsSummary` hỗ trợ trực tiếp `StatSummaryResult` (kèm `skewness`, `kurtosis`, `iqr`, `n`).
  - `fromFastStatsContingency` hỗ trợ trực tiếp `ContingencyDataset` (`ds.matrix`) + `ChiSquareResult` (`chi.expected`).
- [x] **Bước 2.2 — Bổ sung 9 Data Adapters mới trong `src/lib/compute/engines/math/faststats.ts`:**
  - `fromFastStatsSymbolicSteps` (`SymbolicStepsResult`), `fromFastStatsOutliers` (`OutliersResult`), `fromFastStatsJointRV` (`JointRVResult`), `fromFastStatsContinuousDist` (`ContinuousDistResult`), `fromFastStatsEmpiricalProb` (`EmpiricalProbResult` + `ProbBoundResult`), `fromFastStatsCombinatorics` (`CombinatoricsResult`), `fromFastStatsMarkov` (`MarkovChainResult`), `fromFastStatsMonteCarlo` (`MonteCarloResult`), `fromFastStatsGrowth` (`GrowthResult`).
- [x] **Bước 2.3 — Bổ sung SceneIR Builder cho `faststats/ir`:**
  - `buildFastStatsScene(input, options)` gọi `buildScene` từ `faststats/ir` trả về `SceneIR` cho `<FastSceneView />`.
- [x] **Bước 2.4 — Xuất tường minh qua facade `engines/math.ts` & `compute/index.ts`:** 0 `export *` trần; `tsc --noEmit` (0 lỗi), `build:libs` (9/9 PASS), `verify-interface-symmetry.mjs` (**13/13 PASS**).

---

### ✅ Giai đoạn 3: Phát triển 5 Component `faststats` Mới (`src/lib/domains/charts/`)

Mỗi component đặt trong `src/lib/domains/charts/<ComponentName>.tsx`, export tường minh tại `domains/charts/index.ts`, tuân thủ `useSafeFrame()`, `useVideoTheme()`, `useSvgId()`, `<Latex />` KaTeX và `remotion-studio/AGENTS.md`:

- [x] **`SymbolicStepsCard` (`SymbolicStepsCard.tsx`):** Trình diễn từng bước công thức LaTeX (`formatSymbolicSteps`) theo nhịp `staggerFrames` và ô kết quả cuối.
- [x] **`JointRVMatrixView` (`JointRVMatrixView.tsx`):** Bảng phân phối đồng thời $P(X=x_i, Y=y_j)$ kèm phân phối biên, $E[X], E[Y], \text{Cov}(X,Y), \rho_{XY}$ (`statJointRV`).
- [x] **`ContinuousDistExplorer` (`ContinuousDistExplorer.tsx`):** Trực quan hàm mật độ các phân phối liên tục của `statContinuousDist` với tô miền $P(a \le X \le b)$ và vạch phân vị $z_\alpha$.
- [x] **`OutlierFencePlot` (`OutlierFencePlot.tsx`):** Trực quan hộp $Q_1, Q_2, Q_3$, hai rào Tukey $[Q_1 - 1.5\text{IQR}, Q_3 + 1.5\text{IQR}]$ và điểm ngoại lai (`statOutliers`).
- [x] **`EmpiricalConvergenceChart` (`EmpiricalConvergenceChart.tsx`):** So sánh tần suất thực nghiệm $f_n = k/n$, xác suất lý thuyết $P(A)$ và cận bất đẳng thức Markov/Chebyshev (`statEmpiricalProb`, `statProbBound`).
- [x] **Kiểm chứng:** `tsc --noEmit` (**0 lỗi**), `npm run build:libs` (**9/9 PASS**), `verify-interface-symmetry.mjs` (**13/13 PASS**).

---

### ✅ Giai đoạn 4: Video Mẫu `FastStats_*`, Showcase & Nghiệm thu Toàn diện

- [x] **Bước 4.1 — Đăng ký 5 component mới lên Showcase (`registry.tsx`, `subgroups.ts`):**
  - Đưa `SymbolicStepsCard`, `JointRVMatrixView`, `ContinuousDistExplorer`, `OutlierFencePlot`, `EmpiricalConvergenceChart` vào `charts-faststats` (tổng Showcase: **339 mục**).
- [x] **Bước 4.2 — Xây dựng bộ video mẫu `FastStats_*` (`examples/videos/`):**
  - [FastStats_01_XacSuatThongKe_statSummary.tsx](../../js-interface-packages/remotion-studio/examples/videos/FastStats_01_XacSuatThongKe_statSummary.tsx) (từ GĐ 1).
  - [FastStats_02_KiemDinhGiaThuyet_statHypothesisTest.tsx](../../js-interface-packages/remotion-studio/examples/videos/FastStats_02_KiemDinhGiaThuyet_statHypothesisTest.tsx) (`statHypothesisTest`, `statContinuousDist`, `formatSymbolicSteps`).
  - [FastStats_03_PhanPhoiDongThoi_statJointRV.tsx](../../js-interface-packages/remotion-studio/examples/videos/FastStats_03_PhanPhoiDongThoi_statJointRV.tsx) (`statJointRV`, `statOutliers`, `statEmpiricalProb`, `statProbBound`).
- [x] **Bước 4.3 — Kiểm thử & Nghiệm thu CI:**
  - `node scripts/verify-interface-symmetry.mjs`: **13/13 mục PASS**.
  - `npx.cmd tsc --noEmit`: **0 lỗi**.
  - `npm.cmd run build:libs`: **PASS** (9/9 `@lib/*`).
  - `npm.cmd run build`: **PASS** (`vite build`, 2777 modules).
  - `npx.cmd vitest run tests/app/showcase/catalogFilters.test.ts tests/app/showcase/subgroups.test.ts`: **7/7 tests PASS**.

---

## 4. Checklist Nghiệm thu Tổng thể

- [x] **GĐ 1:** `math-unclassified` (0 mục) & `examples-unclassified` (0 mục); Showcase có nhóm `math-space3d`, `math-algebra-proof`, `math-faststats`, `examples-faststats`.
- [x] **GĐ 2:** `compute/engines/math/faststats.ts` phủ đủ adapter cho các API cốt lõi của `faststats` & `buildFastStatsScene` (`faststats/ir`), 0 `export *` trần.
- [x] **GĐ 3:** Hoàn thiện 5 component mới (`SymbolicStepsCard`, `JointRVMatrixView`, `ContinuousDistExplorer`, `OutlierFencePlot`, `EmpiricalConvergenceChart`) đạt chuẩn deterministic & theme-first.
- [x] **GĐ 4:** Đủ video mẫu `FastStats_01..03_*`, cập nhật Showcase & tests; `verify-interface-symmetry.mjs` 13/13 PASS, `tsc` 0 lỗi, `build:libs` & `vite build` thành công.
