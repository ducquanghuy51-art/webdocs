# Báo cáo Kiểm kê Toàn diện Các Đối tượng Giải tích (THCS → THPT → HSG → Olympic Toán) & Mức độ Đáp ứng của `fastcalc` v2.0.0

> **Phạm vi đối chiếu:** Mã nguồn `packages/fastcalc` (`v2.0.0`, 139 public runtime symbols theo `docs/reference/api-surface.json`).
> **Bản chất engine hiện tại:** Pure functional, kết hợp **Exact Symbolic/Algebraic Engine** (số hữu tỉ `BigRatMath`, căn thức chính xác `AlgScalar`, rút gọn/khai triển AST, đa thức 1 biến, giải PT/BPT/Hệ chính xác, tương giao tham số, cực trị SOS/miền giá trị $\Delta_x$, chứng minh BĐT sơ cấp, lượng giác symbolic, dãy số/truy hồi tuyến tính/CSC/CSN chính xác, **giới hạn dãy số & hàm số symbolic (liên hợp, L'Hôpital, 7 dạng vô định, thứ tự tăng trưởng), liên tục trên đoạn & Bolzano–Cauchy**, **hàm mũ & lôgarit cơ số bất kỳ `logBase(a, x)` cùng bộ giải PT/BPT mũ – lôgarit symbolic (`solveExpLogEquation`, `solveExpLogInequality`)**, đạo hàm & nguyên hàm bất định symbolic AST, phương trình vi phân/hàm ẩn tích phân, tiếp tuyến/BBT/đối xứng & biện luận tham số $m$, **số phức & quỹ tích cực trị môđun**, xuất LaTeX) và **Numeric-first Calculus Engine** (sai phân hữu hạn bậc 4, tích phân Simpson + Kahan, chia đôi *bisection*, *golden-section*, ODE RK4/Euler, **conic xoay & tiếp tuyến conic, giải tích cực, Marching Squares cho đường cong ẩn, phân phối xác suất liên tục**). Chưa hỗ trợ **chuỗi vô hạn tổng quát** và **giải tích nhiều biến vi tích phân**.

---

## Quy ước trạng thái

| Ký hiệu | Ý nghĩa | Tiêu chí đánh giá |
| :---: | :--- | :--- |
| ✅ | **Đã có đầy đủ** | Có API public trong `fastcalc`, xử lý trực tiếp và đầy đủ cho bài toán chuẩn. |
| 🟡 | **Có một phần / Giới hạn** | Chỉ tính xấp xỉ số (thiếu symbolic/chính xác tuyệt đối), chỉ hỗ trợ miền hẹp/1 biến, hoặc mới có trong `internal/*` chưa export public. |
| ❌ | **Chưa có** | Thư viện chưa có kiểu dữ liệu, thuật toán hoặc API tương ứng. |

---

## Tóm tắt mức độ bao phủ theo cấp độ

| Cấp độ / Nhóm chuyên đề | Tổng số đối tượng kiểm kê | ✅ Đã có | 🟡 Một phần | ❌ Chưa có | Ghi chú chính |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **I. Tiền Giải tích (THCS)** | 24 | 24 | 0 | 0 | Phủ 100% THCS: số học `BigRat`, tập hợp số/khoảng, biểu thức/đa thức, giải PT/BPT/Hệ, Oxy, tương giao `(d)-(P)` tham số `m`, cực trị đại số & BĐT sơ cấp. |
| **II. Giải tích THPT (10–12)** | 66 | 66 | 0 | 0 | Phủ 100% Giải tích THPT (10–12): Hàm số, Đạo hàm & Khảo sát, Nguyên hàm & Tích phân, Mũ & Lôgarit, Giới hạn & Liên tục, **Số phức, Hình học Giải tích phẳng (Conic/Tham số/Cực/Ẩn) & Xác suất liên tục**. |
| **III. Chuyên đề HSG** | 29 | 15 | 2 | 12 | Đã hoàn thiện **Dãy số nâng cao & Giới hạn HSG (5/5 ✅)** và **Định lí Trung bình, Taylor & Đa thức nâng cao (9/9 ✅)**, cùng `gcd`, ODE cấp 1, kiểm tra khả vi/tiếp tuyến. |
| **IV. Giải tích Olympic & ĐH** | 28 | 5 | 1 | 22 | Đã hoàn thiện Chuỗi số & Chuỗi hàm (`computeInfiniteSeries`, `computePowerSeries`, `computeFourierSeries`, `computeInfiniteProduct`); còn thiếu tích phân suy rộng, giải tích nhiều biến, giải tích phức, biến phân. |
| **V. Hạ tầng Toán & Đồ họa** | 8 | 2 | 6 | 0 | Parser bổ sung `cot/sec/csc/arccot/acot/cbrt/log2/logBase/round/trunc/frac` & chế độ góc `rad`/`deg`; `BigRatMath` & tầng Symbolic đại số + đạo hàm & nguyên hàm symbolic AST + PT/BPT mũ–lôgarit + LaTeX + `VariationModel` chuẩn SGK; thiếu CAS đa biến. |
| **Tổng cộng** | **155** | **112** | **9** | **34** | **~72% đầy đủ, ~6% một phần, ~22% chưa có** |

---

## I. Nền tảng Đại số – Tiền Giải tích (THCS: Lớp 6–9)

### 1. Tập hợp số, Biểu thức & Số học chính xác

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 1 | Tập hợp số ($\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}$) & kiểm tra thuộc tập | ✅ | `classifyNumber`, `isInNumberSet` | Phân loại tập hợp ($\mathbb{N}, \mathbb{N}^*, \mathbb{Z}, \mathbb{Q}, \mathbb{I}, \mathbb{R}$), kiểm tra chẵn/lẻ, chính phương, nguyên tố (Miller-Rabin chính xác). |
| 2 | Số hữu tỉ chính xác (phân số $\frac{p}{q}$ rút gọn) | ✅ | `BigRatMath`, `evaluateExact` | Export đầy đủ `BigRatMath` (`parse`, `add`, `sub`, `mul`, `div`, `pow`, `toMixed`, `gcd`, `lcm`, ...) và đánh giá biểu thức chính xác tuyệt đối. |
| 3 | Khoảng, đoạn, nửa khoảng & phép toán tập hợp ($\cup, \cap, \setminus$) | ✅ | `createIntervalSet`, `computeIntervalOp`, `computeDomain` | Hỗ trợ phân tích chuỗi khoảng/tập rời rạc (`R \ {0, 2}`), hợp nhất chuẩn hóa và đầy đủ `union`, `intersection`, `difference`, `symmetricDifference`, `complement`. |
| 4 | Giá trị tuyệt đối $\|A\|$ & hàm chứa dấu GTTĐ | ✅ | `abs(x)` trong parser, `createTransform`, `solveEquation`, `solveInequality`, `computeAlgebraicExtremum` | Khử dấu GTTĐ theo từng khoảng phân hoạch chính xác cho PT, BPT và cực trị; hỗ trợ biến đổi đồ thị `absX`/`absY`. |
| 5 | Căn thức bậc 2 ($\sqrt{A}$), căn bậc 3 ($\sqrt[3]{A}$), trục căn thức | ✅ | `simplifyRadical`, `evaluateExact`, `sqrt`, `cbrt` trong parser | Đưa thừa số ra ngoài dấu căn, trục căn thức ở mẫu cho căn bậc 2 & bậc 3, hỗ trợ `cbrt(x)` an toàn cho $x < 0$ và rút gọn căn lồng nhau. |
| 6 | Phần nguyên $\lfloor x \rfloor$, phần trần $\lceil x \rceil$, phần lẻ $\{x\}$ | ✅ | `floor`, `ceil`, `frac`, `round`, `trunc` trong parser | Đã bổ sung đầy đủ `frac(x)`, `round(x)`, `trunc(x)` vào parser. |
| 7 | Đơn thức, đa thức 1 biến (bậc, hệ số, cộng/trừ/nhân/chia đa thức) | ✅ | `createPolynomial`, `computePolynomial`, `computePolynomialOp` | Đầy đủ thực thể `PolynomialEntity`, Horner chính xác, chia Euclid lấy thương/dư, `gcd`, hợp hàm $P(Q(x))$, đạo hàm & nguyên hàm đa thức. |
| 8 | Hằng đẳng thức đáng nhớ, khai triển & phân tích nhân tử | ✅ | `expandExpression`, `simplifyExpression`, `computePolynomial` | Khai triển đa biến, gộp số hạng đồng dạng, tách nhân tử tuyến tính theo định lí nghiệm hữu tỉ. |
| 9 | Phân thức đại số (tìm ĐKXĐ symbolic, rút gọn, quy đồng) | ✅ | `solveEquation`, `solveInequality`, `computeAlgebraicExtremum`, `formatLatex` | Trích xuất ĐKXĐ symbolic (mẫu $\neq 0$), quy đồng LCD chính xác không làm mất nghiệm ngoại lai, xuất phân thức sang LaTeX. |

### 2. Phương trình, Bất phương trình & Hệ phương trình THCS

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 10 | Phương trình bậc nhất $ax + b = 0$ (giải & biện luận theo tham số) | ✅ | `solveEquation` | Giải chính xác phân số, nhận diện vô nghiệm (`none`) và nghiệm đúng với mọi $x$ (`infinite`). |
| 11 | Phương trình tích, phương trình chứa ẩn ở mẫu | ✅ | `solveEquation` | Phân tích thừa số tích, tự động tìm ĐKXĐ, tách rõ nghiệm thỏa mãn (`solutions`) và nghiệm ngoại lai (`extraneousRoots`). |
| 12 | Phương trình bậc hai $ax^2 + bx + c = 0$ & công thức nghiệm $\Delta$ | ✅ | `solveEquation` | Tính $\Delta$ chính xác, xuất nghiệm dạng phân số / căn thức rút gọn `p + q*sqrt(m)` kèm LaTeX. |
| 13 | Định lí Vi-ét ($S = x_1+x_2, P = x_1x_2$) & ứng dụng đối xứng nghiệm | ✅ | `solveEquation`, `computeLineParabola`, `computePolynomial` | Xuất `sumOfRoots`, `productOfRoots`, phân loại dấu nghiệm và giải điều kiện Vi-ét theo tham số $m$. |
| 14 | Phương trình trùng phương, phương trình quy về bậc hai | ✅ | `solveEquation` | Nhận diện và giải chính xác phương trình trùng phương $ax^4 + bx^2 + c = 0$, đặt ẩn phụ quy về bậc 2. |
| 15 | Phương trình vô tỉ ($\sqrt{f(x)} = g(x)$, $\sqrt{f(x)} = \sqrt{g(x)}$) | ✅ | `solveEquation` | Giải chính xác PT chứa 1–2 căn bậc 2 hoặc căn bậc 3, tự động kiểm tra điều kiện và loại nghiệm ngoại lai. |
| 16 | Hệ phương trình bậc nhất 2 ẩn ($a_1x+b_1y=c_1$, Cramer/Gauss) | ✅ | `solveSystem` | Tính định thức Cramer ($D, D_x, D_y$), giải chính xác hệ $n \times n$ bằng Gauss-Jordan, xuất phương trình tham số khi vô số nghiệm. |
| 17 | Hệ phương trình đối xứng loại I, II & hệ đẳng cấp (THCS nâng cao) | ✅ | `solveSystem` | Hỗ trợ hệ đặt ẩn phụ, hệ bậc nhất–bậc hai, hệ đối xứng loại I ($S, P$), đối xứng loại II và hệ đẳng cấp bậc 2. |
| 18 | Bất phương trình bậc nhất 1 ẩn & hệ bất phương trình 1 ẩn | ✅ | `solveInequality` | Hỗ trợ BPT bậc nhất, kép và hệ BPT; xuất tập nghiệm `IntervalSet`, ĐKXĐ và bảng xét dấu chính xác `signSegments`. |

### 3. Hàm số & Đồ thị THCS + Bất đẳng thức sơ cấp

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 19 | Hệ tọa độ Oxy, khoảng cách 2 điểm, trung điểm | ✅ | `computeCoord2D`, `ir`, `Point2D` | Tính chính xác dạng căn thức khoảng cách $AB$, trung điểm, điểm chia tỉ số $k$, PT đường thẳng, đường trung trực, trọng tâm, diện tích tam giác & tích vô hướng/góc 2 vectơ. |
| 20 | Hàm số bậc nhất $y = ax + b$ (chiều biến thiên, hệ số góc, vị trí tương đối 2 đường thẳng) | ✅ | `createFunction`, `computeLineRelation` | `computeLineRelation` hỗ trợ trực tiếp 2 đường thẳng `LineSpec`: song song, vuông góc, trùng, cắt nhau, góc giữa 2 đường thẳng! |
| 21 | Hàm số $y = ax^2$ ($a \neq 0$) & parabol | ✅ | `createFunction`, `computeSummary`, `computeVariationTable`, `computeCurvePath` | Đầy đủ khảo sát bảng giá trị, cực trị, tính chẵn, đối xứng, bảng biến thiên và điểm vẽ. |
| 22 | Tương giao đường thẳng $(d)$ và Parabol $(P)$ (tìm tọa độ giao điểm, điều kiện tiếp xúc) | ✅ | `computeLineParabola`, `computeLineRelation`, `computeCurveIntersections` | `computeLineParabola` tìm chính xác giao điểm/tiếp điểm và tự động biện luận tham số $m$ (2 giao điểm, tiếp xúc, vô giao điểm, điều kiện Vi-ét). |
| 23 | Bất đẳng thức sơ cấp (AM-GM / Cauchy, Bunyakovsky sơ cấp) | ✅ | `verifyInequality` | Hỗ trợ AM-GM (Cauchy), Cauchy-Schwarz (Bunyakovsky), Engel (Schwarz), tự tách tổng bình phương SOS cho BĐT đa biến & tìm phản ví dụ. |
| 24 | Cực trị đại số THCS (đưa về bình phương $A^2 + c$, phân thức bậc 2) | ✅ | `computeAlgebraicExtremum`, `computeOptimum` | `computeAlgebraicExtremum` hoàn thành bình phương 1–nhiều biến, miền giá trị $\Delta_x \ge 0$ cho phân thức bậc 2, AM-GM & chia khoảng GTTĐ trên toàn $\mathbb{R}$ hoặc miền ràng buộc. |

---

## II. Giải tích THPT (Lớp 10–12 – Chuẩn, Nâng cao & GDPT 2018)

### 1. Hàm số đại cương & Biến đổi đồ thị (Lớp 10)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 25 | Tập xác định (TXĐ) của hàm số sơ cấp | ✅ | `computeDomain` | Phân tích TXĐ giải tích chính xác trên toàn $\mathbb{R}$ (`domainSet`, `notation`, `latex`, `isAllReal`, `exactExcludedPoints`, `conditions`, `contains`) cho phân thức, căn thức, lũy thừa hữu tỉ, lôgarit, lượng giác ngược, `tan`/`cot`, hàm nhiều công thức; giữ tương thích hoàn toàn `intervals`, `excludedPoints`. |
| 26 | Tập giá trị (TGT / Range) của hàm số | ✅ | `computeRange`, `computeOptimum` | `computeRange` tính TGT chính xác trên TXĐ tự nhiên hoặc miền ràng buộc cho hàm hằng, bậc 1, bậc 2, nhất biến, phân thức bậc 2/2, căn thức, trị tuyệt đối, mũ/lôgarit, $a\sin+b\cos$, `piecewise` và fallback giới hạn số. |
| 27 | Tính chẵn, tính lẻ của hàm số | ✅ | `computeSymmetry` | Kiểm tra tính đối xứng qua 0 của TXĐ giải tích (loại ngay hàm có TXĐ lệch như $\sqrt{x}$) và đối chiếu $f(-x) = \pm f(x)$, trả về `'even' \| 'odd' \| 'neither'`. |
| 28 | Hàm hợp $(f \circ g)(x) = f(g(x))$ | ✅ | `createComposite` | Tạo `FunctionEntity` hợp nối hàm/piecewise và tự động lan truyền công thức `expr` symbolic khi cả hàm ngoài và trong có biểu thức AST. |
| 29 | Hàm ngược $f^{-1}(x)$ & kiểm tra đơn điệu 1-1 | ✅ | `computeInverse` | Hỗ trợ tùy chọn không cần truyền `range`, kiểm tra 1-1 / loại hằng & tiệm cận đứng, suy ra công thức symbolic `inverseExpr`, `inverseLatex`, `inverseFunction`, `inverseDomain`, `inverseRange` cho bậc 1, nhất biến, nhánh bậc 2 đơn điệu, lũy thừa bậc lẻ, căn thức, mũ/log và lượng giác. |
| 30 | Hàm số cho bởi nhiều công thức (Piecewise) | ✅ | `createPiecewise`, `derivePiecewiseBranch`, `buildPiecewiseTable` | Rất đầy đủ: hỗ trợ điều kiện hàm hoặc đoạn `range`, tách nhánh, tính TXĐ/TGT và xuất bảng tổng hợp nhánh. |
| 31 | Biến đổi đồ thị $\|f(x)\|$ và $f(\|x\|)$ | ✅ | `createTransform` (`'absY'`, `'absX'`) | Hỗ trợ trực tiếp 2 phép biến đổi trị tuyệt đối kèm lan truyền `expr` và `domain`. |
| 32 | Tịnh tiến & co giãn đồ thị ($f(x+a)+b$, $kf(x)$, $f(kx)$) | ✅ | `createTransform` (`'translate'`, `'scale'`, `'reflectX'`, `'reflectY'`, `'reflectOrigin'`, `'affine'`, pipeline mảng) | Hỗ trợ đầy đủ phép tịnh tiến, co giãn, đối xứng qua $Ox$/$Oy$/$O$, biến đổi affine và chuỗi biến đổi nhiều bước với lan truyền `expr` & `domain`. |

### 2. Bất đẳng thức, Dấu tam thức bậc hai & Quy hoạch tuyến tính (Lớp 10)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 33 | Bảng xét dấu nhị thức bậc nhất, tam thức bậc hai, tích/thương | ✅ | `solveInequality`, `buildSignTable` | `solveInequality` phân hoạch khoảng xét dấu chính xác (`signSegments`), tách biệt điểm không xác định khỏi nghiệm `= 0`. |
| 34 | Điều kiện tam thức không đổi dấu trên $\mathbb{R}$ ($\Delta \le 0$) | ✅ | `computeQuadraticSignCondition` | Giải chính xác điều kiện tham số $m$ để $a(m)x^2+b(m)x+c(m) > 0$ ($\ge 0, < 0, \le 0$) $\forall x \in \mathbb{R}$, tự động kiểm tra nhánh $a(m) \neq 0$ (dấu $a$, $\Delta/\Delta'$) và các trường hợp suy biến $a(m) = 0$. |
| 35 | Bất phương trình bậc hai, hữu tỉ, chứa căn, GTTĐ | ✅ | `solveInequality` | Trả về tập nghiệm `IntervalSet` chính xác trên toàn $\mathbb{R}$ cho BPT bậc hai, phân thức, chứa căn và dấu GTTĐ. |
| 36 | Hệ bất phương trình bậc nhất 2 ẩn & Miền nghiệm đa giác | ✅ | `computeLinearFeasibleRegion` | Giải chính xác theo phân số hữu tỉ `BigRat` miền nghiệm hệ BPT/PT bậc nhất 2 ẩn: xuất các đỉnh theo chiều ngược kim đồng hồ, cạnh (`strict`), tia vô hạn (`recessionRays`), diện tích chính xác (Shoelace), dải song song và hàm `contains(x, y)`. |
| 37 | Bài toán Quy hoạch tuyến tính 2 biến ($\max/\min F = ax + by$ trên miền đa giác) | ✅ | `solveLinearProgram2D` | Giải chính xác bài toán tối ưu $\max/\min F = ax + by + c$ trên miền nghiệm hệ BPT 2 ẩn: bảng giá trị tại các đỉnh, tập các đỉnh tối ưu (phát hiện vô số nghiệm trên cạnh), kiểm tra biên ngặt (`attained`) và hướng không bị chặn. |

### 3. Lượng giác & Hàm lượng giác (Lớp 10–11)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 38 | Hàm lượng giác cơ bản ($\sin, \cos, \tan, \cot$) & ngược ($\arcsin, \arccos, \arctan, \operatorname{arccot}$) | ✅ | `sin, cos, tan, cot, sec, csc, asin, acos, atan, arccot, acot` trong parser, `computeInverse` | Đầy đủ tất cả hàm lượng giác & lượng giác ngược trong parser, định dạng LaTeX và suy luận hàm ngược symbolic cho `cot` qua `arccot`. |
| 39 | Chuyển đổi Đơn vị góc (Radian $\leftrightarrow$ Độ $\leftrightarrow$ Grad) & chế độ góc | ✅ | `convertAngle`, `angleUnit: 'rad' \| 'deg'` (`configureGlobal`, `FastCalcContext`, `createFunction`) | Hỗ trợ `convertAngle` giữa `rad`, `deg`, `grad`, chuỗi DMS (`30° 15' 30"`), chuẩn hóa góc chính, bội $\pi$ chính xác, phân loại góc phần tư và giá trị lượng giác chính xác tại bội $\pi/12$; hỗ trợ chế độ góc `rad`/`deg` toàn cục, theo context và theo từng hàm. |
| 40 | Chu kì tuần hoàn $T$ của hàm số lượng giác | ✅ | `computePeriod` | Tính chính xác chu kì cơ bản dạng $\pi$ (`LCM` hữu tỉ, hạ chu kì cho lũy thừa bậc chẵn/GTTĐ và triệt tiêu hài như $\sin^4 x + \cos^4 x \to \pi/2$), phát hiện hàm hằng và fallback số cho callback. |
| 41 | Rút gọn / Biến đổi công thức lượng giác (cộng, nhân đôi, nhân ba, hạ bậc, tích-tổng) | ✅ | `transformTrig` | Engine biến đổi symbolic theo các chế độ `simplify`, `expand`, `reduce-power`, `product-to-sum`, `sum-to-product`, `to-sin-cos`, `evaluate-exact`; rút gọn hài đa thức lượng giác Fourier và kiểm chứng tương đương số `verifiedEquivalence`. |
| 42 | Phương trình lượng giác cơ bản ($\sin x = m$, $\cos x = m$, $\tan x = m$, $\cot x = m$) | ✅ | `solveTrigEquation`, `computeSolutionsAt` | Giải symbolic ra họ nghiệm chuẩn $x = \alpha + kT$ (radian bội $\pi$/`asin`/`acos`/`atan`/`arccot` hoặc độ), gộp họ đặc biệt ($\pm 1, 0$), lọc ĐKXĐ tách `extraneousFamilies` và lấy nghiệm trên đoạn `[a, b]` (`rangeSolutions`, `evaluateInRange`). |
| 43 | Phương trình lượng giác cổ điển ($a\sin x + b\cos x = c$, đẳng cấp bậc 2, đối xứng) | ✅ | `solveTrigEquation`, `computeSolutionsAt` | Hỗ trợ đầy đủ PT đối xứng lượng giác (`sin u = sin v`, `sin u = cos v`), bậc nhất $a\sin u + b\cos u = c$, bậc cao quy về 1 hàm lượng giác, đẳng cấp bậc 2, đối xứng theo $\sin u + \cos u$ & $\sin u \cos u$, nhân đôi và PT tích/phân thức lọc nghiệm ngoại lai. |

### 4. Dãy số, Cấp số cộng & Cấp số nhân (Lớp 11)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 44 | Dãy số $u_n$: công thức tổng quát, liệt kê $n$ số hạng đầu | ✅ | `createSequence`, `FastCalcContext` (`kind: 'sequence'`) | Hỗ trợ công thức tổng quát AST/callback, tùy chọn chỉ số đầu `startIndex`, tính số hạng/tổng riêng chính xác `BigRat` (`termExact`, `termsExact`, `partialSumExact`) và đăng ký vào context. |
| 45 | Dãy truy hồi ($u_{n+1} = f(u_n)$, truy hồi bậc $k$) | ✅ | `createSequence` (`SequenceRecurrenceSpec`) | Hỗ trợ truy hồi bậc $1 \dots k$ bằng biểu thức hoặc callback (`prevVars`, `indexConvention: 'prev' \| 'target'`), memoization `BigRat` an toàn kích thước và tự trích công thức tổng quát cho truy hồi tuyến tính hệ số hằng (gồm cả dạng Binet căn thức). |
| 46 | Kiểm tra tính tăng/giảm, bị chặn của dãy số | ✅ | `computeSequenceAnalysis` | Phân loại tăng ngặt, tăng, giảm ngặt, giảm, không đổi, đan dấu, không đơn điệu; kiểm tra bị chặn trên/dưới kèm chứng minh giải tích (`symbolic`) cho dãy hữu tỉ/CSC/CSN, bảng sai phân, tỉ số liên tiếp và tự nhận diện CSC/CSN. |
| 47 | Cấp số cộng (CSC): $u_n = u_1 + (n-1)d$, tổng $S_n$ | ✅ | `computeProgression` (`type: 'arithmetic'`), `createSequence` | Tính thuận từ $(u_1, d)$ và giải ngược hệ tuyến tính chính xác `BigRat` từ mọi bộ $\ge 2$ giả thiết số hạng (`terms`, `u1`, `un`) hoặc tổng (`sumAt`, `Sn`), xuất công thức $u_n$, $S_n$ dạng đại số & LaTeX. |
| 48 | Cấp số nhân (CSN): $u_n = u_1 q^{n-1}$, tổng $S_n$, tổng CSN lùi vô hạn $\frac{u_1}{1-q}$ | ✅ | `computeProgression` (`type: 'geometric'`), `createSequence` | Tính thuận & giải ngược đa nhánh $\pm q$ với căn bậc $n$ / căn bậc hai chính xác `AlgScalar`, giải phương trình $S_m(q)$, lọc `positiveRatioOnly` và tính chính xác tổng CSN lùi vô hạn ($|q|<1$). |

### 5. Giới hạn & Tính liên tục (Lớp 11)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 49 | Giới hạn dãy số $\lim_{n \to \infty} u_n$ | ✅ | `computeSequenceLimit`, `createSequence` | Giải theo ngữ nghĩa rời rạc $n \in \mathbb{N}$: phân thức hữu tỉ, liên hợp căn bậc 2–3, tỉ số hàm mũ chủ đạo, dạng Euler $(1+a/n)^{bn}$, CSC/CSN, dãy truy hồi (kèm gia tốc Aitken $\Delta^2$), đan dấu $(-1)^n / \sin(k\pi n) / \cos(k\pi n)$ và định lí kẹp. |
| 50 | Giới hạn hàm số tại điểm $\lim_{x \to x_0} f(x)$ (trái, phải, hai bên) | ✅ | `computeLimit`, `createPiecewise` | Giải symbolic rút gọn phân thức, liên hợp căn bậc 2–3, tách trị tuyệt đối một phía, L'Hôpital tự động (tới bậc 6), nhận diện dao động ($\sin(1/x)$) & định lí kẹp ($x\sin(1/x)$), nhánh `PiecewiseEntity` và fallback Richardson; xuất `exactValue`, `latex`, `method`. |
| 51 | Giới hạn hàm số tại vô cực ($\pm \infty$) & giới hạn vô cực ($\pm \infty$) | ✅ | `computeLimit`, `computeAsymptotes` | Đổi biến $x = \pm 1/t$ bảo toàn dấu căn bậc chẵn/lẻ tại $\pm\infty$, khử mẫu $1/t$ trong thương chứa căn, thứ tự tăng trưởng $\ln^a x \ll x^b \ll c^x \ll e^{x^2}$ (tránh tràn số IEEE-754 với $e^x/x^{100}$), tỉ số tổng hàm mũ và giới hạn vô cực tại cực theo dấu một phía. |
| 52 | Các dạng vô định ($\frac{0}{0}, \frac{\infty}{\infty}, 0\cdot\infty, \infty-\infty, 1^\infty, 0^0, \infty^0$) | ✅ | `computeLimit` | Khử symbolic đầy đủ cả 7 dạng vô định qua liên hợp, quy đồng phân thức, L'Hôpital tự động và logarit hóa $\exp(B\ln A)$, gắn nhãn `indeterminateForm` và xuất `exactValue` ($e^k$, phân số hữu tỉ). |
| 53 | Tính liên tục tại điểm & phân loại gián đoạn (bỏ được, bước nhảy, vô cực) | ✅ | `computeContinuity` | Phân loại rõ `'none' \| 'removable' \| 'jump' \| 'infinite' \| 'missing'` dựa trên `computeLimit` symbolic và $f(x_0)$. |
| 54 | Tính liên tục trên khoảng/đoạn & Định lí Giá trị Trung gian (Bolzano-Cauchy) | ✅ | `computeIntervalContinuity`, `verifyIntermediateValue` | `computeIntervalContinuity` kiểm tra TXĐ giải tích trên khoảng/đoạn $(a,b)$ / $[a,b]$ / nửa khoảng, dò điểm gián đoạn trong lòng đoạn (lỗ hổng, cực $\tan$/phân thức, bậc thang `floor`/`ceil`/`sign`, `piecewise`) và giới hạn 1 phía ở hai đầu mút, trả về `continuousIntervals` (`IntervalSetEntity`). `verifyIntermediateValue` kiểm chứng đồng thời tính liên tục trên $[a,b]$ và đổi dấu $(f(a)-c)(f(b)-c)\le 0$ (hoặc $f(x)=g(x)$) kèm chia đôi tìm `witnesses`. |

### 6. Hàm số Mũ & Lôgarit (Lớp 11–12)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 55 | Lũy thừa $a^x$, $e^x$ và Lôgarit ($\ln x$, $\log_{10} x$, $\log_2 x$, $\log_a x$) | ✅ | `exp`, `ln`, `log`, `log2`, `logBase(a, x)` trong parser, `evaluateExact`, `formatLatex` | Hỗ trợ đầy đủ hàm 2 tham số `logBase(a, x)` cùng `exp`, `ln`, `log`, `log2` trong parser, đánh giá hữu tỉ chính xác (`logBase(4, 8) = 3/2`, `logBase(1/2, 8) = -3`), rút gọn/biến đổi đại số, kiểm tra điều kiện cơ số $a > 0, a \neq 1$ và xuất LaTeX `\log_{a}(x)`. |
| 56 | Khảo sát & vẽ đồ thị hàm mũ $y = a^x$, hàm lôgarit $y = \log_a x$ | ✅ | `createFunction`, `computeDomain`, `computeRange`, `computeInverse`, `computeDerivative`, `computeVariationTable`, `computeAsymptotes`, `computeLimit`, `computeAntiderivative` | Hỗ trợ xuyên suốt cả $a^x, e^x, \ln x, \log x, \log_2 x$ và `logBase(a, x)` (kể cả cơ số biến thiên $a(x)$): TXĐ/TGT chính xác, hàm ngược $a^x \leftrightarrow \log_a x$, đạo hàm & nguyên hàm symbolic, BBT đơn điệu ($a>1$ đồng biến, $0<a<1$ nghịch biến), tiệm cận đứng/ngang và giới hạn. |
| 57 | Phương trình & Bất phương trình Mũ – Lôgarit | ✅ | `solveExpLogEquation`, `solveExpLogInequality`, `solveEquation`, `solveInequality` | Giải chính xác các dạng PT/BPT mũ & lôgarit lớp 11–12: cơ bản, đưa về cùng cơ số, lôgarit hóa ($a^f = b^g$), đặt ẩn phụ ($4^x - 5\cdot 2^x + 4 = 0$, $\log_2^2 x - 3\log_2 x + 2 = 0$), đẳng cấp bậc 2 ($4^x + 6^x = 2\cdot 9^x$), liên hợp ($(2+\sqrt{3})^x + (2-\sqrt{3})^x = 4$), đổi cơ số ($\log_2 x + \log_4 x = 3$, $\log_2 x + \log_x 2 = 5/2$), cơ số chứa ẩn $a(x)$, tính đơn điệu ($2^x + 3^x = 5$, $\ln x + x = 1$); lọc ĐKXĐ, loại nghiệm ngoại lai và đảo chiều khi $0 < a < 1$. |

### 7. Đạo hàm, Vi phân & Khảo sát hàm số (Lớp 11–12)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 58 | Đạo hàm tại điểm & tính khả vi (đạo hàm trái/phải) | ✅ | `computeDifferentiability` | Kiểm tra liên tục + đạo hàm trái/phải, trả về `differentiable`, `derivative`, `leftDerivative`, `rightDerivative`. |
| 59 | Đạo hàm symbolic $f'(x)$ (tạo hàm mới dạng biểu thức AST) | ✅ | `computeDerivative`, `deriveDerivative` | Tính đạo hàm symbolic trên AST kèm rút gọn đại số / GCD phân thức, xuất `expr`, `latex` và dựng `FunctionEntity` mới (`deriveDerivative`). |
| 60 | Đạo hàm cấp cao $f''(x), \dots, f^{(n)}(x)$ | ✅ | `computeDerivative`, `deriveDerivative`, `computeTaylor` | Hỗ trợ `order` tùy biến (symbolic AST tới bậc 20, fallback sai phân số tới bậc 8 cho callback) và tính trực tiếp giá trị `at`; `computeTaylor` tận dụng đạo hàm symbolic AST khi có biểu thức. |
| 61 | Vi phân $dy = f'(x)\,dx$ & xấp xỉ tuyến tính | ✅ | `computeDifferential` | Tính vi phân $dy = f'(x_0)\,dx$, biểu thức vi phân symbolic $f'(x)\,dx$, xấp xỉ tuyến tính $L(x) = f(x_0) + f'(x_0)(x - x_0)$ và đánh giá sai số so với $f(x_0 + dx)$. |
| 62 | Tiếp tuyến tại điểm $(x_0, f(x_0))$ | ✅ | `computeTangents`, `solveTangentLines` | Trả về điểm tiếp xúc, hệ số góc, tung độ gốc, chuỗi phương trình và hàm `evaluate(x)`. |
| 63 | Tiếp tuyến đi qua điểm $A(x_A, y_A)$ / có hệ số góc $k$ cho trước | ✅ | `solveTangentLines` | Giải đầy đủ các dạng: qua điểm $A(x_A, y_A)$ (kể cả ngoài đồ thị), có hệ số góc $k$, song song (tự loại tiếp tuyến trùng), vuông góc với đường thẳng cho trước, tại tung độ $y_0$ hoặc tại hoành độ $x_0$. |
| 64 | Pháp tuyến của đồ thị tại điểm $x_0$ | ✅ | `computeNormal` | Trả về `LineEquationResult` và báo lỗi rõ khi tiếp tuyến nằm ngang ($f'(x_0)=0$). |
| 65 | Ứng dụng đạo hàm trong Động học ($v = s'$, $a = s''$, chuyển động cong) | ✅ | `computeKinematics` | Hỗ trợ cả hàm $s(t)$ 1D và đường tham số $(x(t), y(t))$: trả về vị trí, vận tốc, gia tốc, tốc độ, độ cong $\kappa$. |
| 66 | Tính đơn điệu & Cực trị (điều kiện cần/đủ, cực đại, cực tiểu) | ✅ | `computeVariationTable`, `computeOptimum` | Tìm điểm dừng, kiểm tra đổi dấu $f'$ để phân loại `extremum` / `stationary`, tìm GTLN/GTNN trên đoạn `[a, b]`. |
| 67 | Bảng biến thiên (BBT) đầy đủ | ✅ | `computeVariationTable`, `buildVariationModel` | Hỗ trợ cả đoạn `[a, b]` lẫn toàn $\mathbb{R}$ / biên $\pm\infty$, nhận diện tiệm cận đứng (`||` / `doubleBar`), miền không xác định (`undefined`), giới hạn 1 phía $\pm\infty$, xuất `columns`, `markdown` & `latex` chuẩn SGK Việt Nam. |
| 68 | Tiệm cận đứng, tiệm cận ngang, tiệm cận xiên | ✅ | `computeAsymptotes` | Hỗ trợ cả 3 loại tiệm cận (đứng, ngang, xiên) bằng dò cực trị nghịch đảo + giới hạn tại $\pm 10^4..4\cdot10^4$. |
| 69 | Tính lồi/lõm & Điểm uốn của đồ thị | ✅ | `computeConcavity`, `computeSpecialPoints` | Tìm nghiệm $f''(x)=0$ có đổi dấu, phân chia khoảng `'up' | 'down' | 'linear'` và liệt kê điểm uốn. |
| 70 | Điểm đặc biệt của đồ thị (giao Ox, giao Oy, cực trị, điểm uốn) | ✅ | `computeSpecialPoints` | Tổng hợp đầy đủ trên `[a, b]`. |
| 71 | Tâm đối xứng & Trục đối xứng bất kì của đồ thị (vd tâm đối xứng hàm bậc 3, hàm phân thức) | ✅ | `computeSymmetry` | Kiểm tra chẵn/lẻ, tự động tìm & kiểm chứng trục đối xứng $x = x_0$ (`symmetryAxis`) và tâm đối xứng $I(x_0, y_0)$ (`symmetryCenter`) cho bậc 3, nhất biến, phân thức 2/1, bậc 2, lượng giác; hỗ trợ truyền `axis` hoặc `center` cần kiểm chứng. |
| 72 | Tương giao 2 đồ thị $f(x) = g(x)$ | ✅ | `computeCurveIntersections` | Tìm tất cả giao điểm trên `[a, b]`. |
| 73 | Bài toán chứa tham số $m$ (biện luận số nghiệm, đơn điệu trên $K$, cực trị thỏa điều kiện) | ✅ | `solveParametricCalculus`, `deriveParams`, `computeParamCondition` | `solveParametricCalculus` biện luận giải tích ra tập khoảng liên tục `IntervalSetEntity` chính xác (đơn điệu trên $\mathbb{R}$ / khoảng $K$ cho bậc 3, nhất biến; cực trị / Vi-ét / trùng phương; số nghiệm tương giao), bổ trợ cùng quét tham số `computeParamCondition`. |

### 8. Nguyên hàm, Tích phân & Ứng dụng (Lớp 12)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 74 | Nguyên hàm bất định $\int f(x)\,dx = F(x) + C$ (tìm công thức symbolic) | ✅ | `computeAntiderivative`, `deriveAntiderivative` | Tìm nguyên hàm symbolic trên AST (bảng cơ bản, phân thức hữu tỉ tách phần thực/bậc 2 chính xác, đổi biến $u$-substitution, từng phần IBP, biến đổi lượng giác, căn tuyến tính) kèm kiểm chứng $F'(x)=f(x)$, giải hằng số $C$ từ điều kiện đầu $F(x_0)=y_0$ và fallback tích lũy số. |
| 75 | Tích phân xác định $\int_a^b f(x)\,dx$ | ✅ | `computeIntegral` | Dùng Simpson tổng hợp + cộng bù Kahan (chính xác cao với hàm trơn không kỳ dị). |
| 76 | Hàm tích phân tích lũy $A(x) = \int_a^x f(t)\,dt$ | ✅ | `createAccumulation` | Rất hay: tạo hẳn một `FunctionEntity` có thể đưa ngược vào khảo sát/vẽ đồ thị/tính đạo hàm! |
| 77 | Diện tích hình phẳng (giữa đường cong & $Ox$, hoặc giữa 2 đường cong) | ✅ | `computeArea` | Hỗ trợ diện tích đại số (`signed: true`) và diện tích hình học $|f(x)-g(x)|$ (`signed: false`). |
| 78 | Thể tích vật thể tròn xoay (quay quanh $Ox$, quanh $Oy$) | ✅ | `computeSolid` | Hỗ trợ quanh $Ox$ ($\pi\int y^2 dx$), quanh $Oy$ (phương pháp ống trụ $2\pi\int |x y| dx$) và khối tròn xoay giữa 2 đường cong (`second`, vòng đệm / vỏ trụ). |
| 79 | Thể tích vật thể có thiết diện $S(x)$ vuông góc trục $Ox$ | ✅ | `computeCrossSectionVolume`, `computeIntegral` | Tính $V = \int_a^b S(x)\,dx$ với $S(x)$ cho trực tiếp (`raw`) hoặc dựng tự động từ cạnh/đường kính cho thiết diện hình vuông, tam giác đều, nửa hình tròn và hình tròn. |
| 80 | Bài toán hàm ẩn tích phân (cho $f'(x)$, $f(a)=b$ tìm $f(x)$; hệ thức tích phân) | ✅ | `solveIntegralEquation`, `solveOde`, `createAccumulation` | Giải symbolic (và RK4/Simpson fallback) các bài toán hàm ẩn tích phân lớp 12: IVP $f'(x)=g(x)$, PTVP tuyến tính cấp 1 (nhân tử tích phân / quy tắc nhân $(p_1 f)'$), tách biến, Fredholm chứa tham số tích phân, Volterra đạo hàm cận biến $\int_a^{v(x)} f(t)\,dt = G(x)$ và phương trình hàm đối xứng. |

### 9. Số phức, Hình học Giải tích phẳng & Xác suất liên tục (THPT)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 81 | Số phức $z = a + bi$ (phép toán, môđun, liên hợp, argumen, lượng giác, Moivre, căn bậc $n$) | ✅ | `computeComplex` | Hỗ trợ phép toán chính xác `ExactScalar`/`BigRat`, lũy thừa lớn, dạng lượng giác, Moivre, căn bậc $n$, giải PT phức tuyến tính (gồm `conj(z)`), bậc 2 (`discriminant`, `vieta`), bậc 3. |
| 82 | Quỹ tích số phức & Cực trị môđun số phức | ✅ | `computeComplexLocus` | Nhận diện đường tròn, đường trung trực, Apollonius, elip và tìm cực trị `min`/`max` môđun (hỗ trợ cả `{ extremum, kind }` lẫn prefix `'min:'`/`'max:'`). |
| 83 | Ba đường Conic (Đường tròn, Elip, Hyperbol, Parabol) | ✅ | `createConic`, `computeConic`, `analyzeConicFull`, `sampleConicCurvePath` | Hỗ trợ đầy đủ cả conic tổng quát xoay trục ($B\neq 0$), tâm, tâm sai, tiêu điểm, đỉnh, đường chuẩn (`directrices`), tiệm cận hyperbol (`asymptotes`) và tiếp tuyến conic (`tangentAt`, `tangentSlope`, `tangentThrough`). |
| 84 | Đường cong tham số $(x(t), y(t))$ | ✅ | `createParametric`, `computeParametricAnalysis`, `computeArcLength`, `computeKinematics`, `computeCurvePath` | Hỗ trợ đầy đủ phân tích, độ dài cung, bao đóng, vận tốc/gia tốc/độ cong, lấy mẫu vẽ. |
| 85 | Đường cong tọa độ cực $r = r(\theta)$ | ✅ | `createPolar`, `computePolarAnalysis`, `computeArea`, `computeArcLength`, `computeTangents` | Hỗ trợ biến `theta` & `t`, tính độ dài cung cực, diện tích hình quạt cực $\frac{1}{2}\int r^2 d\theta$, tiếp tuyến cực, tiếp tuyến ngang/đứng và đối xứng trục. |
| 86 | Đường cong ẩn $F(x, y) = 0$ | ✅ | `createImplicit`, `computeImplicitAnalysis`, `extractMarchingSquares`, `computeCurvePath` | Dò đường mức bằng **Marching Squares** (`computeCurvePath`), tính độ dài cung, đạo hàm riêng $(F_x, F_y)$, tiếp tuyến/pháp tuyến ẩn (`-Fx/Fy`) và nhận diện điểm kỳ dị (`isSingular`). |
| 87 | Độ dài cung & Diện tích bề mặt tròn xoay | ✅ | `computeArcLength`, `computeSurfaceArea` | Tính được cho hàm $y=f(x)$, tham số và tọa độ cực (với arc length). |
| 88 | Trọng tâm hình phẳng (Centroid) | ✅ | `computeCentroid` | Tính $(\bar{x}, \bar{y})$ của miền dưới $y=f(x)$ trên $[a, b]$. |
| 89 | Đường gấp khúc & Đường cong nội suy Spline (Catmull-Rom) | ✅ | `createPolyline`, `createSpline`, `computeCurvePath` | Có sẵn. |
| 90 | Phân phối xác suất liên tục (PDF, CDF, kỳ vọng, phương sai tích phân) | ✅ | `computeContinuousDistribution`, `welfordStats` | Hỗ trợ `uniform`, `exponential`, `normal` và custom PDF (chuẩn hóa `normalize`, kiểm tra không âm, `mean`, `variance`, `median`, `mode`, `cdf`, `quantile`, `probability(a,b)`); `welfordStats` đã export public. |

---

## III. Chuyên đề Học sinh giỏi (HSG Tỉnh / Quốc gia / Chuyên Toán)

### 1. Phương trình hàm (Functional Equations)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 91 | Phương trình hàm Cauchy ($f(x+y)=f(x)+f(y)$ và các biến thể lũy thừa/mũ/log) | ❌ | — | Chưa có công cụ kiểm chứng nghiệm hoặc giải phương trình hàm symbolic. |
| 92 | Phương trình hàm Jensen, Pexider, D'Alembert | ❌ | — | Chưa có. |
| 93 | Phương trình hàm trên $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}$ có điều kiện liên tục / đơn điệu / khả vi | ❌ | — | Chưa có. |
| 94 | Phương trình hàm đa thức (so sánh bậc, hệ số bất định, nghiệm đặc biệt) | ❌ | — | Chưa có. |

### 2. Dãy số nâng cao & Giới hạn dãy HSG

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 95 | Dãy lặp $u_{n+1} = f(u_n)$ (điểm bất động $f(x)=x$, hội tụ mạng nhện / cobweb) | ✅ | `computeIterativeSequence` | Tính quỹ đạo dãy lặp, các đoạn cobweb, điểm bất động $x^*$, đạo hàm tại $x^*$ và kiểm tra ánh xạ co $|f'(x^*)| < 1$. |
| 96 | Dãy phân tuyến tính $u_{n+1} = \frac{au_n+b}{cu_n+d}$ & phương trình đặc trưng | ✅ | `solveLinearFractionalSequence` | Giải phương trình đặc trưng, phân loại nghiệm phân biệt/kép/phức, xuất công thức đóng và giới hạn dãy. |
| 97 | Định lí Stolz–Cesaro & Giới hạn dãy dạng tổng/tích | ✅ | `computeStolzLimit` | Tính $\lim (a_n / b_n)$ qua dãy tỉ số sai phân $(a_{n+1}-a_n)/(b_{n+1}-b_n)$. |
| 98 | Tổng Riemann (chuyển giới hạn tổng $\lim \frac{1}{n}\sum f(\frac{k}{n})$ thành tích phân) | ✅ | `computeRiemannLimit` | Quy đổi trực tiếp giới hạn tổng Riemann sang $\int_a^b f(x)\,dx$ bằng Simpson kết hợp mẫu đối chiếu. |
| 99 | Xác định bậc tăng / tiệm cận của dãy số ($u_n \sim c \cdot n^\alpha$) | ✅ | `computeSequenceAsymptotic` | Ước lượng bậc lũy thừa $\alpha$, hệ số $c$ và phân loại tốc độ tăng trưởng (`decaying`/`constant`/`polynomial`/`superpolynomial`). |

### 3. Bất đẳng thức Giải tích & Cổ điển nâng cao

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 100 | Bất đẳng thức Jensen (kiểm tra tính lồi/lõm $f'' \ge 0$ trên miền) | 🟡 | `computeConcavity` | Kiểm tra được $f$ lồi/lõm số trên `[a, b]`, chưa có bất đẳng thức Jensen/trọng số tổng quát. |
| 101 | Bất đẳng thức Holder, Minkowski, Chebyshev, Karamata, Schur, Muirhead | ❌ | — | Chưa có. |
| 102 | Phương pháp tiếp tuyến (Tangent line method) chứng minh BĐT tổng $\sum f(x_i)$ | 🟡 | `computeTangents`, `computeConcavity` | Có thể tính phương trình tiếp tuyến tại điểm đẳng thức để người dùng tự kiểm tra $f(x) \ge ax + b$ bằng đồ thị/hiệu số. |
| 103 | Phương pháp dồn biến (MV, SOS, $pqr$, $uvw$) | ❌ | — | Chưa có CAS đa biến/đa thức đối xứng. |
| 104 | Bất đẳng thức tích phân (Cauchy-Schwarz, Hermite-Hadamard, Wirtinger) | ❌ | — | Chưa có kiểm chứng bất đẳng thức phiếm hàm tích phân. |

### 4. Định lí Trung bình, Taylor & Đa thức nâng cao

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 105 | Định lí Rolle, Lagrange (MVT), Cauchy (tìm điểm $c \in (a,b)$ thỏa $f'(c) = \frac{f(b)-f(a)}{b-a}$) | ✅ | `verifyMeanValueTheorem` | Kiểm chứng Rolle, Lagrange và Cauchy; tìm chính xác các điểm $c \in (a, b)$ và `targetSlope`. |
| 106 | Định lí Darboux (tính chất giá trị trung gian của đạo hàm) | ✅ | `verifyDarbouxProperty` | Kiểm tra $k$ nằm giữa $f'(a^+), f'(b^-)$ và xác định các điểm $c \in (a, b)$ thỏa $f'(c) = k$. |
| 107 | Khai triển Taylor – Maclaurin $P_n(x)$ | ✅ | `computeTaylor`, `computeTaylorRemainder` | Xuất biểu thức đa thức `polynomialExpr` cùng đạo hàm symbolic AST (khi có biểu thức) và hàm `evaluate`. |
| 108 | Đánh giá phần dư Taylor (dạng Lagrange / Peano / tích phân) | ✅ | `computeTaylorRemainder` | Tính đồng thời sai số thực `actualError`, cận trên phần dư `lagrangeBound` và phần dư dạng tích phân `integralRemainder`. |
| 109 | Quy tắc L'Hôpital (tính giới hạn lặp qua đạo hàm) | ✅ | `computeLhopitalSteps`, `computeLimit` | Tích hợp tự động trong `computeLimit` và xuất từng bước biến đổi tử/mẫu `computeLhopitalSteps` qua AST. |
| 110 | Đa thức nội suy Lagrange, Newton & Đa thức Chebyshev | ✅ | `computePolynomialInterpolation` | Hỗ trợ nội suy Lagrange/Newton từ tập điểm và sinh đa thức trực giao Chebyshev $T_n, U_n$, Legendre $P_n$. |
| 111 | Định lí Sturm (đếm chính xác số nghiệm thực phân biệt của đa thức trên $(a, b]$) | ✅ | `computeSturmRootsCount` | Dựng chuỗi Sturm chính xác tuyệt đối trên `BigRat` (đã khử nghiệm bội) để đếm `rootCount = V(a) - V(b)`. |
| 112 | Định lí Gauss–Lucas (vị trí nghiệm đạo hàm trong bao lồi nghiệm đa thức) | ✅ | `verifyGaussLucasTheorem` | Tìm toàn bộ nghiệm phức của $P(z)$ và $P'(z)$, dựng bao lồi và kiểm chứng `allInsideConvexHull`. |
| 113 | Nghiệm bội & Ước chung lớn nhất đa thức $\gcd(P, P')$ | ✅ | `computePolynomialOp`, `computePolynomial` | Tính được `gcd` monic chính xác giữa 2 đa thức và tìm bội nghiệm hữu tỉ. |

### 5. Phương trình vi phân sơ cấp & Định tính (Chuyên đề HSG)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 114 | PTVP cấp 1 dạng chuẩn $y' = f(x, y)$ (giải số IVP: RK4, Euler) | ✅ | `solveOde`, `solveOdeRk4` | Chạy tốt cho bài toán Cauchy $y(x_0) = y_0$ với RK4 và Euler. |
| 115 | Giải nghiệm tổng quát symbolic (tách biến, tuyến tính cấp 1, Bernoulli, đẳng cấp) | ❌ | — | Chỉ giải số IVP; chưa xuất công thức nghiệm giải tích. |
| 116 | PTVP bậc 2 & bậc cao (ví dụ $y'' + py' + qy = f(x)$) | ❌ | — | `solveOde` mới nhận RHS vô hướng $(x, y) \mapsto \mathbb{R}$, **chưa hỗ trợ hệ PTVP vector** $\vec{y}' = F(x, \vec{y})$ nên không giải được bậc $\ge 2$! |
| 117 | Trường hướng (Direction field / Slope field) & Quỹ đạo pha (Phase portrait) | ❌ | — | Chưa có generator tạo lớp vector trường hướng cho `SceneIR`. |
| 118 | Bài toán giá trị biên (BVP: $y(a)=\alpha, y(b)=\beta$) & Phương pháp bắn (Shooting) | ❌ | — | Mới có bài toán giá trị đầu (IVP). |
| 119 | Bất đẳng thức vi phân (Gronwall, định lí so sánh nghiệm) | ❌ | — | Chưa có. |

---

## IV. Giải tích Olympic Toán & Đại học nền tảng (VMO / TST / IMO / Putnam)

### 1. Chuỗi số & Chuỗi hàm

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 120 | Chuỗi số vô hạn $\sum_{n=1}^\infty a_n$ & tổng riêng $S_N$ | ✅ | `computeInfiniteSeries` | Tính dãy tổng riêng $S_N$, bước tăng tốc Aitken và ước lượng tổng vô hạn. |
| 121 | Tiêu chuẩn hội tụ (d'Alembert, Cauchy, Tích phân, Raabe, Leibniz, Abel, Dirichlet) | ✅ | `computeInfiniteSeries` | Đánh giá đồng thời số hạng tổng quát, tỷ số d'Alembert, căn Cauchy, Raabe và dấu đan dấu Leibniz. |
| 122 | Chuỗi lũy thừa $\sum c_n (x - x_0)^n$ & bán kính hội tụ $R$ | ✅ | `computePowerSeries` | Ước lượng bán kính hội tụ $R$, kiểm tra hai đầu mút, xuất `intervalNotation` và `valueAtX`. |
| 123 | Chuỗi Fourier (tính hệ số $a_n, b_n$, tổng riêng $S_N(x)$, hiện tượng Gibbs) | ✅ | `computeFourierSeries` | Tính hệ số $a_0, a_n, b_n$ bằng tích phân số và hàm lượng giá tổng riêng `evaluate(x)`. |
| 124 | Tích vô hạn $\prod_{n=1}^\infty (1 + a_n)$ | ✅ | `computeInfiniteProduct` | Tính dãy tích riêng $P_N$, kiểm tra hội tụ qua chuỗi $\sum \ln(1+a_n)$ và ước lượng giới hạn. |

### 2. Tích phân suy rộng, Tích phân tham số & Hàm đặc biệt

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 125 | Tích phân suy rộng loại 1 ($\int_a^{+\infty}, \int_{-\infty}^{+\infty}$) | ❌ | — | `validateRange` bắt buộc cả 2 cận hữu hạn; `computeIntegral` báo lỗi nếu cận là `±Infinity`. |
| 126 | Tích phân suy rộng loại 2 (hàm có kỳ dị ở cận hoặc trong đoạn, vd $\int_0^1 \frac{dx}{\sqrt{x}}$) | ❌ | — | `simpsonComposite` ném `COMPUTATION_FAILED` ngay khi gặp `!Number.isFinite(y)` (chưa có Gauss-Kronrod, biến đổi DE/tanh-sinh khử kỳ dị đầu mút). |
| 127 | Giá trị chính Cauchy (Cauchy Principal Value) | ❌ | — | Chưa có. |
| 128 | Quy tắc Leibniz (đạo hàm dưới dấu tích phân / Feynman's trick) | ❌ | — | Chưa có. |
| 129 | Tích phân Frullani & Tích phân Euler loại 1, 2 ($\Gamma(x), B(x,y)$) | ❌ | — | Chưa có hàm $\Gamma$, Beta, $\text{erf}$, $\zeta(s)$, hàm Bessel. |

### 3. Giải tích nhiều biến (Multivariable Calculus)

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 130 | Hàm nhiều biến $f(x_1, \dots, x_n)$ & giới hạn đa biến | 🟡 | `compileExpression`, `createImplicit` | Parser hỗ trợ tên biến tùy ý (đánh giá được $(x, y, z, \dots)$), nhưng không có entity `MultivariableFunction` hay phân tích giới hạn theo mọi đường. |
| 131 | Đạo hàm riêng $\frac{\partial f}{\partial x_i}$, Đạo hàm theo hướng $D_{\vec{u}}f$, Gradient $\nabla f$ | ❌ | — | Chưa có. |
| 132 | Ma trận Jacobian & Ma trận Hessian (kiểm tra xác định dương/âm) | ❌ | — | Chưa có. |
| 133 | Cực trị tự do nhiều biến & Cực trị có điều kiện (Nhân tử Lagrange) | ❌ | — | Chưa có. |
| 134 | Tích phân bội hai $\iint_D f(x,y)\,dA$ & bội ba $\iiint_\Omega f\,dV$ | ❌ | — | Chưa có tích phân 2D/3D (Gauss 2D, Monte Carlo, biến đổi tọa độ cực/trụ/cầu). |
| 135 | Tích phân đường loại 1 & loại 2 ($\int_C f\,ds$, $\int_C \vec{F}\cdot d\vec{r}$) | ❌ | — | Chưa có (dù đã có `computeArcLength` cho $\int_C 1\,ds$). |
| 136 | Tích phân mặt loại 1 & 2, Thông lượng trường vectơ | ❌ | — | Chưa có đối tượng bề mặt 3D (`Surface`). |
| 137 | Các định lí Green, Stokes, Gauss–Ostrogradsky | ❌ | — | Chưa có. |

### 4. Giải tích thực nâng cao, Giải tích phức & Biến phân

| STT | Đối tượng / Chủ đề | Trạng thái | API / Thành phần liên quan | Ghi chú & Khoảng trống |
| :-: | :--- | :---: | :--- | :--- |
| 138 | Hội tụ đều (Uniform convergence) & Liên tục đều | ❌ | — | Chưa có kiểm tra $\sup \|f_n(x)-f(x)\|$. |
| 139 | Hàm Lipschitz, Ánh xạ co (Banach Fixed-Point), Hàm biến phân bị chặn | ❌ | — | Chưa có. |
| 140 | Độ đo & Tích phân Riemann–Stieltjes / Lebesgue | ❌ | — | Chưa có. |
| 141 | Hàm biến phức $f(z)$, điều kiện Cauchy–Riemann, hàm chỉnh hình | ❌ | — | Chưa có số phức. |
| 142 | Chuỗi Laurent, Điểm kỳ dị cô lập (cực cấp $m$, cốt yếu) & Thặng dư (Residues) | ❌ | — | Chưa có. |
| 143 | Tích phân đường trong mặt phẳng phức $\oint_\gamma f(z)\,dz$ | ❌ | — | Chưa có. |
| 144 | Ánh xạ bảo giác (Conformal mapping: Möbius, Joukowsky) | ❌ | — | Chưa có. |
| 145 | Phiếm hàm tích phân $J[y] = \int_a^b F(x, y, y')\,dx$ & Phương trình Euler–Lagrange | ❌ | — | Chưa có. |
| 146 | Bài toán đẳng chu (Isoperimetric) & Đường đoản thời (Brachistochrone) | ❌ | — | Chưa có. |
| 147 | Biến đổi tích phân (Laplace Transform, Fourier Transform / FFT) | ❌ | — | Chưa có. |

---

## V. Hạ tầng Kỹ thuật & Trực quan hóa của `fastcalc` v2.0.0

| STT | Hạng mục hạ tầng | Trạng thái | Chi tiết trong mã nguồn | Khoảng trống cần lưu ý |
| :-: | :--- | :---: | :--- | :--- |
| 148 | Bộ phân tích biểu thức (Parser + AST) | 🟡 | `internal/parser/index.ts` (`parseExpression`, `evaluateAst`, `compileExpression`, `extractVariables`) | Hỗ trợ `+ - * / ^`, nhân ngầm (`2x`, `x(x+1)`), hàm 2 tham số (`logBase(a, x)`), `cot, sec, csc, cbrt, log2, round, trunc, frac`, hằng `pi, e`. **Còn thiếu:** hàm hyperbolic, `mod, min, max`, số phức `i`. |
| 149 | Tính tổng bù & thống kê ổn định số | 🟡 | `internal/math/index.ts` (`kahanSum`, `welfordStats`) | Đã cài đặt chuẩn IEEE-754 nhưng đang ẩn trong `internal`, chưa export cho người dùng cuối. |
| 150 | Số học chính xác hữu tỉ (`BigRat`) & Số nguyên lớn | 🟡 | `BigRatMath`, `evaluateExact`, `simplifyRadical`, `types/index.ts` (`BigRat`) | Đã export public `BigRatMath` & rút gọn căn thức; chưa có `BigFloat` / `Decimal` chính xác tùy ý hay **Interval Arithmetic**. |
| 151 | Engine Đại số hình thức (Symbolic CAS) | 🟡 | `simplifyExpression`, `expandExpression`, `formatLatex`, `createPolynomial`, `computeDerivative`, `deriveDerivative`, `computeAntiderivative`, `deriveAntiderivative`, `solveIntegralEquation`, `solveEquation`, `solveInequality`, `solveExpLogEquation`, `solveExpLogInequality`, `solveSystem`, `computeLineParabola`, `computeAlgebraicExtremum`, `verifyInequality`, `solveParametricCalculus` | Đã có chuẩn hóa AST, rút gọn/khai triển, đạo hàm & nguyên hàm bất định symbolic AST, giải PT/BPT/Hệ đại số & mũ–lôgarit chính xác, PTVP & hàm ẩn tích phân, tương giao/biện luận tham số, cực trị SOS/$\Delta_x$, chứng minh BĐT & LaTeX; **chưa có** CAS nhiều biến, biến đổi tích phân (Laplace/Fourier) và thuật toán Risch đầy đủ cho mọi hàm đặc biệt. |
| 152 | Chuẩn bị dữ liệu vẽ đồ thị đường cong 2D | 🟡 | `computeCurvePath`, `buildScene`, `createSceneBuilder` | **Điểm nghẽn UX:** `buildScene(fnEntity)` hiện chỉ gọi `entityPreviewLayer` (vẽ chấm tròn đại diện entity) chứ **không tự lấy mẫu đường cong** từ `FunctionEntity` / `ParametricEntity` / `PolarEntity` / `ImplicitEntity` / `ConicEntity`. Ngoài ra `computeCurvePath` chưa hỗ trợ `ImplicitEntity` (Marching Squares) và `ConicEntity`, và chưa tự tách nét tại điểm gián đoạn/tiệm cận đứng (dẫn đến nối nét chéo qua cực vô cực nếu không cắt nhánh). |
| 153 | Xuất LaTeX & Bảng biến thiên / Bảng xét dấu | 🟡 | `formatLatex`, `getSceneLatexLabels`, `buildVariationModel`, `buildSignTable`, `exportTable`, `exportDelimited` | Đã có `formatLatex`, `buildVariationModel` đầy đủ `-∞`, `+∞`, `||` (hai gạch tiệm cận đứng), `columns`, `markdown` & `latex` chuẩn SGK và xuất bảng; chưa vẽ trực tiếp SVG Bảng biến thiên chuẩn SGK. |
| 154 | Xuất SVG & Canvas 2D + Hệ Theme học thuật | ✅ | `SvgDriver`, `renderSvg`, `CanvasDriver`, `renderCanvas`, 12 themes (`sgk-vietnam`, `exam-universal`, `ams-classic`, ...) | Rất hoàn thiện, SSR-safe, kiểm tra tương phản WCAG (`contrastRatio`), hỗ trợ hit-test (`hitTestScene`). |
| 155 | Hủy tác vụ (`AbortSignalLike`) & Bảo vệ giới hạn tài nguyên | ✅ | `MAX_STEPS = 100_000`, `MAX_AST_DEPTH = 32`, `MAX_EXPRESSION_LENGTH = 512`, `FastCalcError` (12 mã lỗi) | Thiết kế kiến trúc cực kỳ sạch, bất biến (`deepFreeze`), an toàn cho sandbox trình duyệt / Web Worker. |

---

## VI. Đề xuất Lộ trình Mở rộng (Roadmap Gợi ý)

### Ưu tiên P0 — Khắc phục điểm nghẽn & Hoàn thiện Giải tích THPT (lấp nhanh các mục 🟡)
1. **Nâng cấp Parser (`internal/parser`)**: Bổ sung `cot`, `sec`, `csc`, `cbrt`, `log2`, `sinh/cosh/tanh`, `asinh/acosh/atanh`, `round/trunc/frac`, hàm 2 tham số (`logBase(a, x)`, `min`, `max`, `mod`), chế độ góc `deg`/`rad`.
2. **Sửa điểm nghẽn vẽ đồ thị (`computeCurvePath` & `buildScene`)**:
   - Hỗ trợ tự động vẽ đường cong khi truyền `FunctionEntity`, `PiecewiseEntity`, `ParametricEntity`, `PolarEntity` vào `buildScene`.
   - Ngắt polyline tại điểm gián đoạn/tiệm cận đứng (tránh đường nối giả).
   - Bổ sung thuật toán **Marching Squares** trong `computeCurvePath` cho `ImplicitEntity` và `ConicEntity`.
3. **Export public `BigRat` & hàm thống kê (`kahanSum`, `welfordStats`)**, bổ sung `computeDerivative(target, { at, order })`.
4. **Hoàn thiện Tích phân số nâng cao**: Thêm cầu phương thích ứng **Gauss–Kronrod / Tanh–Sinh** cho tích phân suy rộng (cận $\pm\infty$ và điểm kỳ dị đầu mút) và tích phân miền cực $\frac{1}{2}\int r(\theta)^2\,d\theta$.

### Ưu tiên P1 — Bộ Giải tích Đúng & Đầy đủ cho THCS–THPT
1. **Module `Polynomial` & Bộ giải sơ cấp**: Đa thức 1 biến (Horner, chia Euclid, Vi-ét, nghiệm bậc 1–2–3 chính xác, định lí Sturm đếm chính xác mọi nghiệm thực không sót nghiệm!).
2. **Hệ thống Giải & Biện luận Bất phương trình / Tập xác định dạng `IntervalSet`**: Hỗ trợ các phép toán $\cup, \cap, \setminus$ trên khoảng để trả kết quả chuẩn SGK THCS/THPT.
3. **Module `Sequence` (Dãy số & Cấp số)**: CSC, CSN, truy hồi $u_{n+1}=f(u_n)$, khảo sát tăng/giảm/bị chặn, cobweb diagram, tổng hữu hạn $\sum$.
4. **Số phức (`Complex`) & Hình học Giải tích 2D nâng cao**: Phép toán $a+bi$, Moivre, căn bậc $n$, Conic tổng quát ($B \neq 0$, đường chuẩn, tiếp tuyến).

### Ưu tiên P2 — Symbolic CAS nhẹ (Đạo hàm, Rút gọn, LaTeX, BBT chuẩn SGK)
1. **Symbolic AST Engine**: Rút gọn biểu thức đại số, đạo hàm symbolic tự động $f'(x), f''(x)$ (giúp `computeTaylor`, `computeConcavity`, `computeVariationTable`, `computeAsymptotes` đạt độ chính xác tuyệt đối, giải được bài toán tiếp tuyến qua điểm & tham số $m$).
2. **Xuất LaTeX (`toLatex(ast)`)** và trình dựng **SVG Bảng biến thiên chuẩn SGK Việt Nam** (đầy đủ $-\infty, +\infty$, nghiệm, hai gạch `||` tại điểm không xác định).

### Ưu tiên P3 — Chuyên đề HSG & Olympic Toán
1. **Hệ ODE Vector & BVP**: Mở rộng `solveOde` sang hệ $\vec{y}' = F(t, \vec{y})$ (giải được PTVP bậc $n$, quỹ đạo pha, trường hướng).
2. **Giải tích nhiều biến**: Gradient $\nabla f$, Jacobian, Hessian, cực trị tự do/Lagrange, tích phân bội 2D/3D, vẽ đường mức & bề mặt.
3. **Chuỗi & Hàm đặc biệt**: Chuỗi Taylor symbolic, chuỗi Fourier, hàm $\Gamma(x), B(x,y), \text{erf}(x)$, biến đổi Laplace/FFT.
