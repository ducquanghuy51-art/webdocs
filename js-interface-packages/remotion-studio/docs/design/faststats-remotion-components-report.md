# Báo cáo: Hệ thống Remotion Components cần thiết để khai thác tối đa sức mạnh của `faststats`

Tài liệu này đối chiếu toàn bộ năng lực tính toán của [faststats-ver-2](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/faststats-ver-2/src/index.ts) với tập component hiện có trong [@lib/charts](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/charts/index.ts), [@lib/math](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/index.ts) và [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx), từ đó đề xuất hệ thống **Remotion Components & Adapters** cần bổ sung để khai thác tối đa `faststats` trong giảng dạy Thống kê, Xác suất và Phân tích Dữ liệu.

---

## 1. Đối chiếu hiện trạng: `faststats` đã có gì vs `Remotion-Components` đã phủ tới đâu?

| Nhóm chức năng của `faststats` | Hàm / Cấu trúc tiêu biểu trong `faststats-ver-2` | Hiện có ở `Remotion-Components` | Mức độ bao phủ |
| :--- | :--- | :--- | :--- |
| **Biểu đồ phân phối & tương quan cơ bản** | `createGrouped`, `statOutliers`, `statRegression`, `statCorrelation` | `HistogramChart`, `BoxPlotChart`, `ScatterRegressionChart`, `fromFastStatsBoxGroup`, `fromFastStatsRegression` | **Tốt (~85%)** |
| **Thống kê mô tả & Từng bước công thức** | `statSummary`, `statSkewness`, `statKurtosis`, `formatSymbolicSteps` | Có `KpiStatCard` & `DataTable`, thiếu bảng tổng hợp chuyên dụng kèm công thức LaTeX | **Trung bình (~45%)** |
| **Kiểm định giả thuyết, Khoảng tin cậy, $\chi^2$** | `statHypothesisTest`, `statInference`, `statChiSquare`, `statProbBound` | Mới có `DistributionCurve` (`@lib/math`), chưa có stage kiểm định & forest plot | **Thấp (~20%)** |
| **Biến ngẫu nhiên rời rạc & Bảng chéo** | `createRV`, `convolveRV`, `statExpected`, `createContingency`, `statJointRV` | Mới có `ProbabilityTree` (`@lib/math`), chưa có biểu đồ PMF $P(X=x)$ & bảng chéo kỳ vọng | **Thấp (~25%)** |
| **Xích Markov & Mô phỏng Monte Carlo** | `statMarkovChain`, `statMonteCarlo`, `statEmpiricalProb`, `statStochastic` | Mới có `GraphCanvas` (từ `fastgraph`), chưa có trình diễn hội tụ Monte Carlo & ma trận Markov | **Thiếu (0%)** |
| **Tăng trưởng & Chuỗi thời gian** | `createSeries`, `createMultiSeries`, `statGrowth` | Có `LineChart`, `ComboChart`, chưa có nhãn tăng trưởng % / CAGR tự động | **Trung bình (~55%)** |
| **Adapter dữ liệu `jsCompute.tsx`** | `StatSummaryResult`, `ProbabilityTreeResult`, `ContingencyDataset`, `MarkovChainResult` | Chỉ mới có 2 hàm `fromFastStatsBoxGroup` và `fromFastStatsRegression` | **Rất thấp (~15%)** |

---

## 2. Danh sách các Remotion Component cần xây dựng (chia theo mức ưu tiên)

> **Đề xuất vị trí đặt:** Các biểu đồ thống kê & bảng phân tích đặt tại `@lib/charts`; riêng các thành phần gắn chặt với xác suất/toán học có thể dùng chung qua `@lib/math` hoặc đặt đồng nhất ở `@lib/charts` (theo đúng DAG của `AGENTS.md`).

### Nhóm P0 — Thống kê Mô tả, Biến ngẫu nhiên & Bảng chéo (Ưu tiên cao nhất)

#### 1. `StatSummaryPanel` (`@lib/charts`)
- **Khai thác API `faststats`:** `statSummary`, `statSkewness`, `statKurtosis`, `statOutliers`, `formatSymbolicSteps`.
- **Vai trò:** Bảng tổng hợp các thước đo thống kê (Mean $\bar{x}$, Median $M_e$, Mode $M_o$, Variance $s^2$, StdDev $s$, IQR, Skewness, Kurtosis, Outliers) được trình bày gọn gàng theo lưới thẻ có animation xuất hiện từng chỉ số, kèm tùy chọn hiển thị công thức LaTeX giải thích cách tính (`symbolicSteps`).

#### 2. `DiscretePMFChart` (`@lib/charts`)
- **Khai thác API `faststats`:** `createRV`, `convolveRV`, `statExpected`, `statClassicalProb`.
- **Vai trò:** Biểu đồ cột xác suất rời rạc $P(X = x_i)$ (hoặc hàm phân phối tích lũy CDF $F(x)$) cho biến ngẫu nhiên rời rạc, kèm đường dọc đánh dấu kỳ vọng $E[X]$ và dải $[E[X] - \sigma, E[X] + \sigma]$.

#### 3. `ContingencyTableView` (`@lib/charts`)
- **Khai thác API `faststats`:** `createContingency`, `statJointRV`, `statChiSquare`, `statConditionalProb`.
- **Vai trò:** Hiển thị bảng chéo 2 chiều $R \times C$ với giá trị quan sát $O_{ij}$, tự động hiện thêm giá trị kỳ vọng $E_{ij}$ bên dưới (khi kiểm định Chi bình phương), tổng biên theo hàng/cột và tô màu ô đóng góp nhiều nhất vào thống kê $\chi^2$.

---

### Nhóm P1 — Suy diễn Thống kê, Kiểm định Giả thuyết & Khoảng tin cậy

#### 4. `HypothesisTestStage` (`@lib/charts` hoặc `@lib/math`)
- **Khai thác API `faststats`:** `statHypothesisTest`, `statContinuousDist`, `statChiSquare`.
- **Vai trò:** Khung trình diễn bài toán kiểm định giả thuyết ($Z$-test, $t$-test, $\chi^2$-test):
  1. Vẽ đường cong phân phối $H_0$.
  2. Tô đỏ miền bác bỏ $\alpha$ (1 phía hoặc 2 phía) và vạch giá trị tới hạn $z_{\alpha}$.
  3. Thả vạch thống kê quan sát $z_{\text{obs}}$, tô vùng $p\text{-value}$ và hiện huy hiệu kết luận (*Bác bỏ $H_0$* / *Chưa đủ cơ sở bác bỏ $H_0$*).

#### 5. `ConfidenceIntervalPlot` (`@lib/charts`)
- **Khai thác API `faststats`:** `statInference`, `statProbBound`.
- **Vai trò:** Biểu đồ Forest Plot hiển thị nhiều khoảng tin cậy $(\hat{\theta}_i \pm \text{ME}_i)$ nằm ngang song song quanh đường tham chiếu $\theta_0$, tô màu phân biệt các khoảng chứa $\theta_0$ và các khoảng nằm ngoài $\theta_0$.

---

### Nhóm P2 — Quá trình Ngẫu nhiên & Mô phỏng (Markov, Monte Carlo, Growth)

#### 6. `MarkovChainView` (`@lib/math` hoặc `@lib/charts`)
- **Khai thác API `faststats`:** `statMarkovChain`, `statStochastic`.
- **Vai trò:** Kết hợp đồ thị trạng thái có hướng (trọng số xác suất chuyển $p_{ij}$) với thanh phân phối xác suất $\pi^{(n)}$ thay đổi qua từng bước $n = 0, 1, 2, \dots$ cho đến khi hội tụ về phân phối dừng $\pi^*$.

#### 7. `MonteCarloConvergence` (`@lib/charts`)
- **Khai thác API `faststats`:** `statMonteCarlo`, `statEmpiricalProb`.
- **Vai trò:** Chia 2 khung: bên trái là vùng gieo điểm mô phỏng (ví dụ gieo điểm trong hình vuông để ước lượng $\pi$ hoặc tung xúc xắc), bên phải là đường tần suất thực nghiệm $f_n$ dao động và hội tụ dần về xác suất lý thuyết $p$ theo trục số lần thử $N$.

#### 8. `GrowthRateChart` (`@lib/charts`)
- **Khai thác API `faststats`:** `statGrowth`, `createSeries`, `createMultiSeries`.
- **Vai trò:** Biểu đồ chuỗi thời gian có gắn mũi tên tốc độ tăng trưởng `%` giữa các mốc liên tiếp và nhãn tốc độ tăng trưởng kép hàng năm (**CAGR**).

---

## 3. Nâng cấp Cầu nối Adapter (`src/adapters/jsCompute.tsx`)

Hiện tại [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx) mới có **2** hàm `fromFastStats*`. Cần bổ sung đồng bộ 6 adapter mới:

1. `fromFastStatsSummary(summary)` $\rightarrow$ chuyển `StatSummaryResult` sang props cho `StatSummaryPanel` & `KpiStatCard`.
2. `fromFastStatsHistogram(grouped)` $\rightarrow$ chuyển `GroupedDataset` sang `HistogramChart` (`@lib/charts`).
3. `fromFastStatsProbabilityTree(treeResult)` $\rightarrow$ chuyển `ProbabilityTreeResult` sang `ProbabilityTree` (`@lib/math`).
4. `fromFastStatsContingency(contingency)` $\rightarrow$ chuyển `ContingencyDataset` + `ChiSquareResult` sang `ContingencyTableView` / `HeatmapMatrix`.
5. `fromFastStatsHypothesis(testResult)` $\rightarrow$ chuyển `HypothesisTestResult` sang `HypothesisTestStage`.
6. `fromFastStatsInference(inferenceList)` $\rightarrow$ chuyển `InferenceResult[]` sang `ConfidenceIntervalPlot`.

---

## 4. Lộ trình triển khai đề xuất (3 Wave)

| Wave | Phạm vi | Mục tiêu chính |
| :--- | :--- | :--- |
| **Wave 1 (Mô tả, PMF & Bảng chéo)** | `StatSummaryPanel`, `DiscretePMFChart`, `ContingencyTableView` | Phủ trọn thống kê mô tả, biến ngẫu nhiên rời rạc & bảng chéo Chi-square |
| **Wave 2 (Suy diễn & Kiểm định)** | `HypothesisTestStage`, `ConfidenceIntervalPlot` | Phủ trọn kiểm định giả thuyết ($Z/t/\chi^2$), $p$-value & khoảng tin cậy |
| **Wave 3 (Ngẫu nhiên, Tăng trưởng & Adapters)** | `MarkovChainView`, `MonteCarloConvergence`, `GrowthRateChart`, 6 hàm `fromFastStats*` | Khai thác Markov, Monte Carlo, tăng trưởng và nối 100% đầu ra `faststats` |
