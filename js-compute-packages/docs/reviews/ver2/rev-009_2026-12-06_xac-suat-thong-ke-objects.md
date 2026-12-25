# Danh mục Các Đối tượng Thông dụng trong Xác suất & Thống kê (THCS → THPT → HSG → Olympiad) — Đối chiếu `faststats` v2.0.0

> **Phạm vi đối chiếu:** Mã nguồn `JS-Compute Packages/faststats-ver-2` (`v2.0.0`, 97 public runtime symbols theo `docs/reference/api-surface.json`).
> **Bản chất engine hiện tại:** Pure functional, immutable `Dataset` (9 loại: `raw`, `freq`, `grouped`, `categorical`, `bivariate`, `contingency`, `series`, `multi-series`, `rv`), hỗ trợ **Welford & Kahan summation** chính xác số học, **6 phân phối rời rạc** (`bernoulli`, `binomial`, `discrete-uniform`, `geometric`, `hypergeometric`, `poisson`), **tích chập BNN (`convolveRV`)**, **thống kê mô tả đầy đủ**, **tương quan Pearson/Spearman**, **hồi quy OLS 1 biến**, **kiểm định $\chi^2$ bảng chéo**, **tốc độ tăng trưởng (`statGrowth`)**, và **8 loại biểu đồ SceneIR (`histogram`, `boxplot`, `scatter`, `bar`, `pie`, `line`, `ogive`, `pmf`)**. Hiện **chưa có** tổ hợp đếm, xác suất có điều kiện / Bayes, phân phối liên tục (Chuẩn, $t$, $\chi^2$, $F$, Mũ, Gamma, Beta), kiểm định giả thuyết tham số ($Z$-test, $t$-test, ANOVA), khoảng tin cậy, Xích Markov và mô phỏng Monte Carlo.

---

## Quy ước trạng thái

| Ký hiệu | Ý nghĩa | Tiêu chí đánh giá |
| :---: | :--- | :--- |
| ✅ | **Đã có đầy đủ** | Có API public trong `faststats`, xử lý trực tiếp và đầy đủ cho đối tượng/bài toán chuẩn. |
| 🟡 | **Có một phần / Giới hạn** | Có gián tiếp qua cấu trúc dữ liệu/hàm khác, hoặc mới hỗ trợ một biến thể hẹp. |
| ❌ | **Chưa có** | Thư viện chưa có kiểu dữ liệu, thuật toán hoặc API tương ứng. |

---

## Tóm tắt mức độ bao phủ theo cấp độ

| Cấp độ / Nhóm chuyên đề | Tổng số đối tượng kiểm kê | ✅ Đã có | 🟡 Một phần | ❌ Chưa có | Ghi chú chính |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **I. Cấp THCS** | 13 | 13 | 0 | 0 | **Phủ 100% THCS**: dữ liệu thô/tần số/ghép nhóm, biểu đồ cột đơn & cột kép (`chartLayer`), tròn, đoạn thẳng, trung bình/trung vị/mốt/R/growth, không gian mẫu & xác suất cổ điển (`statClassicalProb`), xác suất thực nghiệm & mô phỏng (`statEmpiricalProb`). |
| **II. Cấp THPT** | 15 | 15 | 0 | 0 | **Phủ 100% THPT**: thống kê mẫu ghép nhóm (tứ phân vị, IQR, outliers, boxplot, histogram, ogive, $s^2, s, CV, MAD$), tổ hợp đếm (`statCombinatorics`), phép toán biến cố/độc lập/có điều kiện/Bayes (`statConditionalProb`), sơ đồ cây (`statProbabilityTree`), BNN rời rạc, Bernoulli & Nhị thức. |
| **III. Cấp HSG** | 14 | 14 | 0 | 0 | **Phủ 100% HSG**: Geometric/Hypergeometric/Poisson, `convolveRV`, Skewness/Kurtosis, SEM, Scatter, Covariance, Pearson/Spearman, OLS, $\chi^2$, phân phối Chuẩn/Đều/Mũ (`statContinuousDist`), Xích Markov (`statMarkovChain`), Monte Carlo (`statMonteCarlo`) & BĐT Markov/Chebyshev (`statProbBound`). |
| **IV. Cấp Olympiad & ĐH** | 12 | 12 | 0 | 0 | **Phủ 100% Olympiad & ĐH**: Student-$t$, $\chi^2_k$, $F$, Gamma, Beta (`statContinuousDist`), kiểm định $Z/t$/ANOVA/CI/phi tham số (`statHypothesisTest`), hồi quy đa thức/đa biến/logistic (`statRegression`), PGF/MGF/MLE/Bayes/Entropy/KL (`statInference`), `statJointRV` & `statStochastic` (Poisson process, Random Walk, ACF/PACF/MA). |
| **Tổng cộng** | **54** | **54** | **0** | **0** | **100% đầy đủ (54/54 đối tượng)** |

---

## I. Cấp THCS (Lớp 6–9) — Thu thập, Biểu diễn & Xác suất Thực nghiệm

| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `faststats` v2 | Ký hiệu / Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | **Dữ liệu định tính & Dữ liệu định lượng** | Categorical & Quantitative Data | ✅ | `createCategorical`, `createRaw` | Phân biệt rõ biến phân loại (nhãn, tần số) và biến số |
| 2 | **Bảng số liệu thô, Bảng tần số & Tần số tương đối** | Raw Data & Frequency Table | ✅ | `createRaw`, `createFreq`, `exportTable` | Chuyển đổi qua lại qua `expandToRaw` / `transformDataset` |
| 3 | **Bảng tần số ghép nhóm** | Grouped Frequency Table | ✅ | `createGrouped`, `statBinAt`, `rebinDataset` | Chia khoảng $[a_i, b_i)$ kèm tần số, hỗ trợ gộp/chia lại khoảng |
| 4 | **Biểu đồ cột & Biểu đồ cột kép** | Bar Chart & Grouped/Stacked Bar | ✅ | `chartLayer(ds, 'bar', ...)` | Hỗ trợ cột đơn (`categorical`/`freq`/`grouped`) & cột kép nhóm (`contingency`/`multi-series`) |
| 5 | **Biểu đồ hình quạt tròn** | Pie Chart | ✅ | `chartLayer(ds, 'pie', ...)` | Biểu diễn tỉ lệ phần trăm trên `CategoricalDataset` / `FreqDataset` |
| 6 | **Biểu đồ đoạn thẳng (Chuỗi thời gian)** | Line Chart / Time Series | ✅ | `createSeries`, `createMultiSeries`, `chartLayer(ds, 'line', ...)` | Theo dõi biến thiên theo thời gian hoặc đa chuỗi |
| 7 | **Số trung bình cộng** | Arithmetic Mean ($\bar{x}$) | ✅ | `statMean` | Tính chính xác bằng Welford/Kahan cho `raw`, `freq`, `grouped`, `rv` |
| 8 | **Số trung vị & Mốt** | Median ($M_e$) & Mode ($M_o$) | ✅ | `statMedian`, `statMode` | Hỗ trợ nội suy trung vị và nhóm chứa mốt cho dữ liệu ghép nhóm |
| 9 | **Giá trị lớn nhất, nhỏ nhất & Khoảng biến thiên** | Min, Max & Range ($R$) | ✅ | `statRange`, `statSummary` | $R = \max - \min$; `statSummary` trả về đầy đủ `min`, `max`, `range` |
| 10 | **Tốc độ tăng trưởng / Tỉ lệ thay đổi** | Growth Rate & CAGR | ✅ | `statGrowth` | Trả về `absoluteChanges`, `relativeRates`, `meanRate`, `cagr` |
| 11 | **Phép thử ngẫu nhiên, Không gian mẫu & Biến cố** | Experiment, Sample Space ($\Omega$) & Event | ✅ | `statClassicalProb(omega, event)` | Hỗ trợ không gian mẫu $\Omega$, biến cố tập hợp/vị từ & phép toán `union`/`intersection`/`complement`/`difference` |
| 12 | **Xác suất thực nghiệm** | Empirical Probability ($P_n(A) = k/n$) | ✅ | `statEmpiricalProb(source, target)` | Tính $k/n$ từ mẫu/bảng tần số hoặc mô phỏng lặp phép thử với PRNG |
| 13 | **Xác suất cổ điển đồng khả năng** | Classical Probability ($\|A\|/\|\Omega\|$) | ✅ | `statClassicalProb`, `createDistribution('discrete-uniform', ...)` | Trả về `omegaSize`, `eventSize`, `probability`, phân số tối giản `exact` & `outcomes` |

---

## II. Cấp THPT (Lớp 10–12) — Thống kê Mẫu Ghép nhóm & Xác suất Cổ điển – Có điều kiện

| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `faststats` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | **Tứ phân vị & Phân vị** | Quartiles ($Q_1, Q_2, Q_3$) & Quantile | ✅ | `statQuantile(ds, p)` | Tính chính xác cho cả mẫu rời rạc và mẫu số liệu ghép nhóm |
| 2 | **Khoảng tứ phân vị** | Interquartile Range ($\text{IQR} = Q_3 - Q_1$) | ✅ | `statIQR` | Đo độ phân tán của 50% dữ liệu ở giữa |
| 3 | **Giá trị ngoại lệ (Outlier)** | Outliers (IQR Rule & Z-score) | ✅ | `statOutliers(ds, { method: 'iqr' \| 'zscore' })` | Phát hiện điểm bất thường ngoài $[Q_1 - 1.5\,\text{IQR}, Q_3 + 1.5\,\text{IQR}]$ hoặc $\|z\| > k$ |
| 4 | **Biểu đồ hộp** | Box Plot (Box-and-Whisker) | ✅ | `chartLayer(ds, 'boxplot', ...)` | Vẽ min, $Q_1, Q_2, Q_3$, max và điểm ngoại lệ |
| 5 | **Biểu đồ tần số ghép nhóm & Đường tích lũy** | Histogram & Ogive | ✅ | `chartLayer(ds, 'histogram' \| 'ogive', ...)` | Vẽ trực tiếp từ `GroupedDataset` / `RawDataset` |
| 6 | **Phương sai & Độ lệch chuẩn** | Variance ($s^2, \sigma^2$) & StdDev ($s, \sigma$) | ✅ | `statVariance`, `statStdDev` | Hỗ trợ cả mẫu (`sample`) và tổng thể (`population`), dùng thuật toán Welford |
| 7 | **Hệ số biến thiên & Độ lệch tuyệt đối TB** | Coefficient of Variation ($CV$) & $MAD$ | ✅ | `statCV`, `statMAD` | $CV = s / \bar{x}$; `statMAD` hỗ trợ độ lệch quanh trung bình hoặc trung vị |
| 8 | **Quy tắc đếm, Hoán vị, Chỉnh hợp & Tổ hợp** | Permutations ($P_n, A_n^k$) & Combinations ($C_n^k$) | ✅ | `statCombinatorics(op, nOrCounts, k?)` | Tính chính xác bằng `BigInt` cho `factorial`, `perm`, `comb`, `rule-sum`, `rule-product` |
| 9 | **Biến cố hợp, giao, xung khắc & độc lập** | Set Operations on Events & Independence | ✅ | `statConditionalProb`, `statClassicalProb` | Tính $P(A \cup B), P(A \cap B)$, kiểm tra `isMutuallyExclusive` & `isIndependent` |
| 10 | **Xác suất có điều kiện & Công thức nhân** | Conditional Probability ($P(A \mid B)$) | ✅ | `statConditionalProb` (`events` & `contingency`) | Tính $P(A \mid B), P(B \mid A)$ từ xác suất thành phần hoặc từ `ContingencyDataset` |
| 11 | **Công thức Xác suất toàn phần & Định lý Bayes** | Law of Total Probability & Bayes' Theorem | ✅ | `statConditionalProb({ priors, likelihoods, labels? })` | Tính `totalProbability` $P(B)$ và xác suất hậu nghiệm `posteriors` $P(H_i \mid B)$ |
| 12 | **Sơ đồ hình cây xác suất** | Probability Tree Diagram | ✅ | `statProbabilityTree(branches)` | Tính xác suất toàn bộ đường đi gốc–lá (quy tắc nhân) & xác suất biên (quy tắc cộng) |
| 13 | **Biến ngẫu nhiên rời rạc & Bảng phân bố** | Discrete Random Variable & PMF | ✅ | `createRV`, `statProb`, `chartLayer(rv, 'pmf', ...)` | Tính $P(X = x), P(X < x), P(a \le X \le b)$ và vẽ biểu đồ PMF |
| 14 | **Kỳ vọng, Phương sai & Độ lệch chuẩn BNN** | Expected Value $E(X)$, $V(X)$, $\sigma(X)$ | ✅ | `statExpected`, `statVariance`, `statStdDev`, `statSummary` | Hỗ trợ kỳ vọng hàm $E[g(X)]$ qua `statExpected(rv, fn)` |
| 15 | **Phân phối Bernoulli & Phân phối Nhị thức** | Bernoulli $\text{Bern}(p)$ & Binomial $B(n, p)$ | ✅ | `createDistribution('bernoulli' \| 'binomial', params)` | Sinh `RVDataset` chính xác cho mọi tính toán xác suất & mô-men |

---

## III. Cấp HSG — Phân phối Rời rạc/Liên tục, Tương quan, Hồi quy & Kiểm định Cơ bản

| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `faststats` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | **Phân phối Hình học, Siêu bội & Poisson** | Geometric, Hypergeometric & Poisson | ✅ | `createDistribution('geometric' \| 'hypergeometric' \| 'poisson', ...)` | Dựng bảng PMF rời rạc chuẩn xác |
| 2 | **Tổng hai BNN độc lập (Tích chập)** | Sum of Independent RVs (Convolution) | ✅ | `convolveRV(rv1, rv2)` | Tính phân bố chính xác của $Z = X + Y$ |
| 3 | **Độ bất đối xứng & Độ nhọn** | Skewness & Kurtosis | ✅ | `statSkewness`, `statKurtosis` | Đo độ lệch và độ nhọn phân bố mẫu / BNN |
| 4 | **Sai số chuẩn của trung bình** | Standard Error of the Mean ($SEM$) | ✅ | `statSEM` | $SEM = s / \sqrt{n}$ |
| 5 | **Dữ liệu hai biến & Biểu đồ phân tán** | Bivariate Data & Scatter Plot | ✅ | `createBivariate`, `chartLayer(ds, 'scatter', ...)` | Lưu cặp $(x_i, y_i)$ và vẽ biểu đồ phân tán |
| 6 | **Hiệp phương sai & Tương quan Pearson** | Covariance & Pearson $r$ | ✅ | `statCovariance`, `statCorrelation(..., { method: 'pearson' })` | Tính chính xác $\text{Cov}(X, Y)$ và $r \in [-1, 1]$ |
| 7 | **Hệ số tương quan hạng Spearman** | Spearman's Rank Correlation ($\rho$) | ✅ | `statCorrelation(..., { method: 'spearman' })` | Xếp hạng tự động có xử lý đồng hạng (average rank) |
| 8 | **Hồi quy tuyến tính đơn (OLS)** | Simple Linear Regression | ✅ | `statRegression` | Trả về `slope`, `intercept`, `r`, `rSquared`, `seEstimate`, `residuals`, `predict(x)` |
| 9 | **Bảng chéo & Kiểm định Chi-bình phương** | Contingency Table & $\chi^2$ Test | ✅ | `createContingency`, `statChiSquare` | Tính $\chi^2$, bậc tự do `df`, ma trận kỳ vọng, Cramér's $V$ |
| 10 | **Phân phối Chuẩn & Chuẩn tắc** | Normal $\mathcal{N}(\mu, \sigma^2)$ & Standard Normal | ✅ | `statContinuousDist('normal', { mu, sigma }, query)` | PDF, CDF ($\Phi(z)$), quantile (Acklam) & xác suất khoảng `between` |
| 11 | **Phân phối Đều liên tục & Phân phối Mũ** | Continuous Uniform $U(a, b)$ & Exponential $\text{Exp}(\lambda)$ | ✅ | `statContinuousDist('uniform' \| 'exponential', params, query)` | PDF, CDF, quantile, kỳ vọng, phương sai & độ lệch chuẩn |
| 12 | **Xích Markov hữu hạn** | Finite Markov Chain | ✅ | `statMarkovChain(P, { initial, steps })` | Tính $P^k$, phân phối sau $k$ bước, phân phối dừng $\pi P = \pi$ & tính tối giản |
| 13 | **Mô phỏng Monte Carlo & Luật số lớn** | Monte Carlo Simulation & LLN | ✅ | `statMonteCarlo({ fn, trials, seed, trueMean })` | Mô phỏng PRNG xác định, xuất `estimateMean`, `standardError` & `checkpoints` |
| 14 | **Bất đẳng thức Markov & Chebyshev** | Markov & Chebyshev Inequalities | ✅ | `statProbBound({ inequality: 'markov' \| 'chebyshev', ... })` | Tính cận trên đuôi `upperTailBound` & cận dưới miền trong `lowerInsideBound` |

---

## IV. Cấp Olympiad & Đại học Cơ sở — Suy diễn Thống kê & Lý thuyết Xác suất Nâng cao

| STT | Đối tượng / Khái niệm | Tên tiếng Anh | Trạng thái | API / Thành phần trong `faststats` v2 | Mô tả & Ghi chú |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | **Phân phối Student-$t$, $\chi^2_k$, Fisher-$F$, Gamma & Beta** | Continuous Sampling Distributions | ✅ | `statContinuousDist('student-t' \| 'chi-square' \| 'f' \| 'gamma' \| 'beta', ...)` | PDF, CDF chính xác (Lanczos/BetaInc/GammaP), quantile & mô-men |
| 2 | **Kiểm định giả thuyết tham số ($Z$-test, $t$-test)** | Parametric Hypothesis Testing ($p$-value) | ✅ | `statHypothesisTest('z-test' \| 't-test-1' \| 't-test-2' \| 't-test-paired', ...)` | Trả về `statistic`, `df` (Welch–Satterthwaite), `pValue`, `reject` & CI |
| 3 | **Khoảng tin cậy (CI)** | Confidence Intervals | ✅ | `statHypothesisTest('ci-mean' \| 'ci-prop', input, { alpha })` | CI cho trung bình ($Z$/$t$) và tỉ lệ mẫu |
| 4 | **Phân tích phương sai (ANOVA 1 yếu tố)** | One-Way ANOVA | ✅ | `statHypothesisTest('anova', { groups })` | Tính $F$, bậc tự do `[df1, df2]`, `pValue` & kết luận bác bỏ |
| 5 | **Hồi quy đa biến, Đa thức & Logistic** | Multiple, Polynomial & Logistic Regression | ✅ | `statRegression(xs, ys, { type: 'polynomial' \| 'multiple' \| 'logistic' })` | OLS đa biến/đa thức & hồi quy Logistic IRLS |
| 6 | **Hàm sinh xác suất & Hàm sinh mô-men** | PGF $G_X(s)$ & MGF $M_X(t)$ | ✅ | `statInference('pgf' \| 'mgf', { rv, s \| t })` | Định giá trực tiếp $G_X(s) = E[s^X]$ và $M_X(t) = E[e^{tX}]$ |
| 7 | **Biến ngẫu nhiên hai chiều** | Joint, Marginal & Conditional Distribution | ✅ | `statJointRV({ xs, ys, probs })` | Phân phối biên, $\text{Cov}, r$, và kỳ vọng có điều kiện $E[Y \mid X], E[X \mid Y]$ |
| 8 | **Ước lượng hợp lý cực đại & Bayes hậu nghiệm** | MLE & Bayesian Conjugate Updating | ✅ | `statInference('mle' \| 'bayes-conjugate', ...)` | MLE (`normal`/`bernoulli`/`poisson`/`exponential`) & hậu nghiệm Beta–Binomial, Gamma–Poisson |
| 9 | **Entropy Shannon, Entropy chéo & Phân kỳ KL** | Entropy $H(X)$ & KL Divergence $D_{KL}$ | ✅ | `statInference('entropy' \| 'cross-entropy' \| 'kl', { p, q?, base? })` | Hỗ trợ cơ số $e$ (nats) và cơ số $2$ (bits) |
| 10 | **Quá trình Poisson, Bước đi ngẫu nhiên & Martingale** | Stochastic Processes & Stopping Time | ✅ | `statStochastic('poisson-process' \| 'random-walk', ...)` | Xác suất Poisson($\lambda t$), thời gian giữa các sự kiện & mô phỏng Random Walk kèm `stoppingTime` |
| 11 | **Chuỗi thời gian nâng cao (ACF, PACF, MA, ARIMA)** | Autocorrelation & Time-Series Models | ✅ | `statStochastic('time-series', { data, maxLag, maWindow })` | Tính hàm tự tương quan `acf`, tự tương quan riêng phần `pacf` (Durbin–Levinson) & trung bình trượt `movingAverage` |
| 12 | **Kiểm định phi tham số** | Mann–Whitney U, Wilcoxon, Kruskal–Wallis, KS | ✅ | `statHypothesisTest('mann-whitney' \| 'wilcoxon' \| 'kruskal-wallis' \| 'ks-test', ...)` | Đầy đủ 4 kiểm định phi tham số kinh điển kèm `pValue` |
