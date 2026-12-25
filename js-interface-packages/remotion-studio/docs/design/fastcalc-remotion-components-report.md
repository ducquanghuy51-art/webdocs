# Báo cáo: Hệ thống Remotion Components cần thiết để khai thác tối đa sức mạnh của `fastcalc`

Tài liệu này đối chiếu toàn bộ năng lực tính toán của [fastcalc-ver-2](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastcalc-ver-2/src/index.ts) với tập component hiện có trong [@lib/math](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/index.ts) và [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx), từ đó đề xuất các **Remotion Components & Adapters** cần bổ sung để khai thác tối đa `fastcalc` trong giảng dạy Toán THPT, Đại học và Luyện thi.

---

## 1. Đối chiếu hiện trạng: `fastcalc` đã có gì vs `@lib/math` đã phủ tới đâu?

| Nhóm chức năng của `fastcalc` | Module / Hàm tiêu biểu trong `fastcalc-ver-2` | Hiện có ở `@lib/math` / `adapters` | Mức độ bao phủ |
| :--- | :--- | :--- | :--- |
| **Khảo sát hàm, Đạo hàm, Tiệm cận, Tiếp tuyến** | `buildVariationModel`, `buildSignTable`, `solveTangentLines`, `deriveDerivative` | `CoordinatePlane`, `AnimatedCurve`, `VariationTable`, `SignTable`, `AsymptoteLine`, `TangentLine`, `fromFastCalcVariation`, `fromFastCalcSignTable` | **Rất tốt (~95%)** |
| **Tích phân & Xấp xỉ diện tích** | `computeRiemannLimit`, `FunctionEntity`, tích phân xác định | `ShadedArea`, `RiemannSum`, `SolidOfRevolution` | **Tốt (~90%)** |
| **Tập khoảng & Phép toán tập hợp** | `createIntervalSet`, `computeIntervalOp` ($\cup, \cap, \setminus$) | `NumberLine`, `fromFastCalcDomain` (mới vẽ 1 trục đơn, chưa diễn hoạt phép hợp/giao 2 trục) | **Trung bình (~55%)** |
| **Quy hoạch tuyến tính 2 biến** | `computeLinearFeasibleRegion`, `solveLinearProgram2D` | `HalfPlaneRegion`, `fromFastCalcFeasibleRegion` (chưa có đường trượt hàm mục tiêu) | **Trung bình (~60%)** |
| **Dãy số, Cấp số, Giới hạn, Sai phân** | `createSequence`, `computeSequenceAnalysis`, `computeProgression`, `computeFiniteDifferences`, `computeStolzLimit` | Mới có `CobwebPlot` (dãy truy hồi); thiếu biểu đồ dãy rời rạc $u_n$ & dải $\varepsilon$-hội tụ | **Thấp (~25%)** |
| **Số phức & Quỹ tích phức** | `computeComplex`, `computeComplexLocus` | *Chưa có* | **Thiếu (0%)** |
| **Tọa độ cực & Đường cong ẩn** | `PolarEntity`, `ImplicitEntity`, `computePolarAnalysis`, `computeImplicitAnalysis` | *Chưa có* (`CoordinatePlane` chỉ có lưới Descartes) | **Thiếu (0%)** |
| **Chuỗi Taylor / Fourier & ODE** | `series.ts`, `OdeResult`, `fromFastCalcSeries`, `fromFastCalcFourier`, `fromFastCalcOdeTrajectory` | Có adapter dữ liệu, chưa có component diễn hoạt xấp xỉ đa thức bậc $n$ & trường hướng $y' = f(x,y)$ | **Thấp (~30%)** |
| **Đại số, Phương trình, Vieta, Đa thức** | `simplifyExpression`, `solveEquation`, `solveExpLogEquation`, `theorems-poly.ts`, `formatLatex` | Mới có `StepDerivation` & `TermGrouping` | **Trung bình (~45%)** |
| **Phân phối xác suất liên tục** | `computeContinuousDistribution`, `welfordStats` | *Chưa có* (`ProbabilityTree` chỉ cho rời rạc) | **Thiếu (0%)** |

---

## 2. Danh sách các Remotion Component cần xây dựng (chia theo mức ưu tiên)

### Nhóm P0 — Phủ trọn Giải tích & Đại số THPT (Ưu tiên cao nhất)

#### 1. `IntervalSetVisualizer` (`@lib/math`)
- **Khai thác API `fastcalc`:** `createIntervalSet`, `computeIntervalOp` (`union`, `intersection`, `difference`, `complement`).
- **Vai trò:** Diễn hoạt trực quan phép toán tập hợp trên trục số — đặt 2 trục $A$ và $B$ xếp chồng phía trên, rồi kéo/chiếu vùng giao ($A \cap B$), hợp ($A \cup B$) hoặc hiệu ($A \setminus B$) xuống trục kết quả bên dưới.
- **Props cốt lõi:**
  - `setA: IntervalSetInput`, `setB: IntervalSetInput`, `result: IntervalSetInput`.
  - `operation: 'union' | 'intersection' | 'difference' | 'complement'`.
  - `labelA?: string`, `labelB?: string`, `resultLabel?: string`.
- **Hưởng lợi trực tiếp:** Các bài tìm tập xác định hàm mũ/logarit (`solveExpLogInequality`), giải bất phương trình, hệ bất phương trình lớp 10–12.

#### 2. `LinearProgramSweep` (`@lib/math`)
- **Khai thác API `fastcalc`:** `computeLinearFeasibleRegion`, `solveLinearProgram2D`.
- **Vai trò:** Nâng cấp việc trình diễn bài toán Quy hoạch tuyến tính 2 biến (Toán 10 mới):
  1. Tô miền đa giác nghiệm khả thi $D$ từ `fromFastCalcFeasibleRegion`.
  2. Chấm tọa độ các đỉnh đa giác $(x_i, y_i)$.
  3. **Trượt đường thẳng hàm mục tiêu** $F(x, y) = ax + by = M$ song song qua miền $D$ theo `frame` và dừng/phát sáng tại đỉnh đạt Giá trị lớn nhất / nhỏ nhất!

#### 3. `SequencePlot` (`@lib/math`)
- **Khai thác API `fastcalc`:** `createSequence`, `computeSequenceAnalysis`, `computeProgression`, `computeFiniteDifferences`, `computeSequenceAsymptotic`.
- **Vai trò:** Vẽ biểu đồ dãy số rời rạc $(n, u_n)$ theo từng điểm xuất hiện tuần tự $n = 1, 2, 3, \dots$:
  - Hỗ trợ vẽ đường ngang giới hạn $L = \lim u_n$ và **dải hội tụ $(L - \varepsilon, L + \varepsilon)$** để trực quan hóa định nghĩa giới hạn dãy số ($\forall \varepsilon > 0, \exists N_0 \dots$).
  - Hỗ trợ chế độ `showStem?: boolean` (que đứng từ trục $On$ lên $u_n$) và `showDifferences?: boolean` (nhãn $\Delta u_n$ cho cấp số cộng/nhân).

---

### Nhóm P1 — Khai thác Số phức, Tọa độ cực, Taylor & Vi phân

#### 4. `ComplexPlane` & `ComplexVector` (`@lib/math`)
- **Khai thác API `fastcalc`:** `computeComplex`, `computeComplexLocus`.
- **Vai trò:**
  - `ComplexPlane`: Hệ trục tọa độ phức $(\text{Re}, \text{Im})$ kèm lưới đơn vị và tùy chọn đường tròn đơn vị $|z| = 1$.
  - `ComplexVector`: Vẽ số phức $z = a + bi$ dưới dạng điểm biểu diễn + vector từ gốc $O$, hiển thị cung góc argument $\varphi$, độ dài mô-đun $|z|$, phép cộng quy tắc hình bình hành $z_1 + z_2$, phép nhân xoay $z_1 \cdot z_2$ và **quỹ tích số phức** từ `computeComplexLocus` (ví dụ $|z - z_0| = R$ hoặc $|z - z_1| = |z - z_2|$).

#### 5. `PolarGrid` & `PolarCurve` (`@lib/math`)
- **Khai thác API `fastcalc`:** `PolarEntity`, `computePolarAnalysis`.
- **Vai trò:**
  - `PolarGrid`: Lưới tọa độ cực gồm các đường tròn đồng tâm $r = 1, 2, \dots$ và các tia góc đặc biệt $\theta = 0, \frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2}, \dots$ (nhãn LaTeX).
  - `PolarCurve`: Vẽ động đường cong cực $r = f(\theta)$ (hoa hồng 4 cánh, cardioid, xoắn ốc Archimedes) kèm **tia bán kính quét quay theo góc $\theta(t)$** và vùng tô diện tích cực $\frac{1}{2}\int_{\alpha}^{\beta} r^2 d\theta$.

#### 6. `TaylorApproximation` (`@lib/math`)
- **Khai thác API `fastcalc`:** `series.ts`, `fromFastCalcSeries`, `fromFastCalcFourier`.
- **Vai trò:** Đặt bên trong `CoordinatePlane` để vẽ đường cong hàm mục tiêu $f(x)$ (ví dụ $\sin x$, $e^x$, $\ln(1+x)$) và **lần lượt morph/chuyển bậc các đa thức Taylor/Fourier** $P_1(x) \rightarrow P_3(x) \rightarrow P_5(x) \rightarrow \dots$ kèm nhãn bậc $n$ và sai số tại điểm $x_0$, giúp người xem cảm nhận rõ sự hội tụ.

#### 7. `SlopeField` (`@lib/math`)
- **Khai thác API `fastcalc`:** `OdeResult`, `fromFastCalcOdeTrajectory`.
- **Vai trò:** Vẽ lưới các đoạn tiếp tuyến ngắn biểu diễn trường hướng của phương trình vi phân $y' = f(x, y)$ bên trong `CoordinatePlane`, sau đó vẽ đè đường cong nghiệm đi qua điểm đầu $(x_0, y_0)$ từ `fromFastCalcOdeTrajectory`.

---

### Nhóm P2 — Xác suất Liên tục & Biến đổi Đại số

#### 8. `DistributionCurve` (`@lib/math`)
- **Khai thác API `fastcalc`:** `computeContinuousDistribution`.
- **Vai trò:** Vẽ đường cong mật độ xác suất (Normal, Student-t, Chi-square, Exponential) trên `CoordinatePlane`, tự động tô miền xác suất $P(a \le X \le b)$ hoặc đuôi kiểm định $p\text{-value}$ kèm các vạch đứng $\mu, \mu \pm \sigma, \mu \pm 2\sigma$.

#### 9. `AlgebraicTransformBoard` (`@lib/math`)
- **Khai thác API `fastcalc`:** `simplifyExpression`, `expandExpression`, `solveEquation`, `theorems-poly.ts` (Vieta, phân tích nhân tử), `formatLatex`.
- **Vai trò:** Bổ sung cho `StepDerivation`: hiển thị hai dòng biểu thức kế tiếp nhau kèm **mũi tên chú thích phép biến đổi** (ví dụ: *Chuyển vế*, *Nhân liên hợp*, *Áp dụng Vieta*, *Đặt ẩn phụ $t = 2^x$*) và highlight màu đồng bộ các hạng tử tương ứng trước và sau khi rút gọn.

---

## 3. Nâng cấp Cầu nối Adapter (`src/adapters/jsCompute.tsx`)

Hiện tại [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx) đã có 9 hàm `fromFastCalc*`. Để ghép nối không cần boilerplate với các component mới, cần bổ sung:

1. `fromFastCalcSequence(seqResult)` $\rightarrow$ chuyển trực tiếp kết quả `computeSequenceAnalysis` sang props cho `SequencePlot` (mảng `{n, value}`, `limit`, `isMonotonic`).
2. `fromFastCalcComplexLocus(locusResult)` $\rightarrow$ chuyển mẫu quỹ tích số phức sang props cho `ComplexVector` / `GeoLocus`.
3. `fromFastCalcIntervalOp(a, b, opResult)` $\rightarrow$ chuyển thẳng đầu ra `computeIntervalOp` sang props cho `IntervalSetVisualizer`.
4. `fromFastCalcLinearProgram(lpResult)` $\rightarrow$ chuyển đa giác khả thi + vector hàm mục tiêu + đỉnh tối ưu từ `solveLinearProgram2D` sang `LinearProgramSweep`.
5. `fromFastCalcDistribution(distResult)` $\rightarrow$ chuyển đường cong mật độ + miền xác suất từ `computeContinuousDistribution` sang `DistributionCurve`.

---

## 4. Lộ trình triển khai đề xuất (3 Wave)

| Wave | Phạm vi | Mục tiêu chính |
| :--- | :--- | :--- |
| **Wave 1 (THPT & Luyện thi)** | `IntervalSetVisualizer`, `LinearProgramSweep`, `SequencePlot` | Phủ trọn tập hợp/bất phương trình, quy hoạch tuyến tính lớp 10 và dãy số/giới hạn lớp 11 |
| **Wave 2 (Số phức, Cực & Giải tích nâng cao)** | `ComplexPlane` + `ComplexVector`, `PolarGrid` + `PolarCurve`, `TaylorApproximation`, `SlopeField` | Khai thác trọn vẹn Số phức, Tọa độ cực, Chuỗi Taylor/Fourier và ODE |
| **Wave 3 (Xác suất liên tục, Đại số & Adapters)** | `DistributionCurve`, `AlgebraicTransformBoard`, 5 hàm `fromFastCalc*` mới trong `jsCompute.tsx` | Kết nối 100% đầu ra `fastcalc` với `Render` thuần component, không cần helper chuyển đổi tay |
