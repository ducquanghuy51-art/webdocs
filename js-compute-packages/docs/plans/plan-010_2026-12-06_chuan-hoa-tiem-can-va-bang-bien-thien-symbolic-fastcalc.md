# Kế hoạch Chuẩn hóa Tiệm cận & Bảng biến thiên Symbolic trong `fastcalc` (`plan-010`)

- **Ngày lập:** 2026-12-06
- **Gói mục tiêu:** `fastcalc-ver-2` (và đồng bộ sang `FastCalc-Atlas`, `JSAtlas`)
- **Cơ sở:** Khi tích hợp `fastcalc` vào `Remotion-Components` (`RationalSurveyFastCalc` với hàm $y = \frac{x^2 + 1}{x - 1}$ trên $[-3, 5]$), phát hiện 2 hạn chế của `fastcalc`:
  1. `computeAsymptotes` trả về **2 tiệm cận xiên trùng nhau** (`slope: 1, intercept: 1.00015` và `slope: 1, intercept: 0.99985`) làm tổng số tiệm cận bị đếm thành 3 thay vì 2.
  2. `computeVariationTable` và `buildVariationModel` trả về chuỗi **số thập phân làm tròn 4 chữ số** (`-0.4142`, `-0.8284`, `2.4142`, `4.8284`) thay vì nghiệm căn thức chính xác ($1 \pm \sqrt{2}$, $2 \pm 2\sqrt{2}$) cho các hàm đa thức/phân thức giải được symbolic.

---

## 1. Mục tiêu Kỹ thuật

1. **`computeAsymptotes` ([src/compute/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastcalc-ver-2/src/compute/index.ts#L935)):**
   - Không bao giờ trả về 2 tiệm cận xiên hoặc ngang trùng nhau do sai số số học ở hai phía $\pm\infty$.
   - Ưu tiên tính **chính xác bằng chia đa thức symbolic** với hàm phân thức hữu tỉ $P(x)/Q(x)$.
2. **`computeVariationTable` & `buildVariationModel` ([src/compute/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastcalc-ver-2/src/compute/index.ts#L2042), [src/serialization/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastcalc-ver-2/src/serialization/index.ts#L220)):**
   - Giải nghiệm $y' = 0$ và điểm gián đoạn bằng tầng symbolic (`deriveDerivative` + `solveEquation`) trước khi fallback sang giải số.
   - Cung cấp chuỗi LaTeX chính xác (`1 - \sqrt{2}`, `2 - 2\sqrt{2}`) trong `VariationModelColumn` (`x`, `y`) với các hàm đa thức/phân thức có nghiệm hữu tỷ hoặc căn thức bậc hai.

---

## 2. Kế hoạch Thực thi Từng Bước

### Bước 1 — Chuẩn hóa Gộp trùng & Tiệm cận Symbolic trong `computeAsymptotes`
1. **Gộp trùng & làm tròn thông minh (cho nhánh số học):**
   - Trong `computeAsymptotes`: gộp các tiệm cận xiên có `Math.abs(a.slope - b.slope) < 1e-3 && Math.abs(a.intercept - b.intercept) < 1e-2` bằng cách lấy trung bình cộng.
   - Với `slope` và `intercept` (cũng như `horizontal`): nếu nằm trong `5e-4` quanh một số nguyên hoặc phân số đơn giản (mẫu $\le 20$), snap về giá trị chính xác (ví dụ `1.00015` và `0.99985` gộp thành `1`).
2. **Nhánh Symbolic cho hàm phân thức hữu tỉ $P(x)/Q(x)$:**
   - Khi `target` là biểu thức phân thức (AST `BinaryOp('/')` của hai đa thức theo biến `x`):
     - Tiệm cận đứng: nghiệm thực của $Q(x) = 0$ không triệt tiêu $P(x)$ (kiểm tra bằng `solveEquation`).
     - Tiệm cận ngang / xiên: thực hiện phép chia đa thức $P(x) = Q(x)\cdot K(x) + R(x)$:
       - $\deg P < \deg Q \implies$ TCN $y = 0$.
       - $\deg P = \deg Q \implies$ TCN $y = \text{lc}(P)/\text{lc}(Q)$.
       - $\deg P = \deg Q + 1 \implies$ TCX $y = ax + b$ chính xác từ thương $K(x)$.

### Bước 2 — Giải Nghiệm & Giá trị Cực trị Symbolic trong `computeVariationTable` & `buildVariationModel`
1. **Tìm điểm tới hạn bằng Symbolic trước khi fallback số:**
   - Với `target` có biểu thức đại số (`FunctionEntity` / `PolynomialEntity`):
     - Tính đạo hàm symbolic $y'$ qua `deriveDerivative`.
     - Nếu $y'$ là đa thức hoặc phân thức $N(x)/D(x)$:
       - Giải $N(x) = 0$ bằng `solveEquation` (hỗ trợ bậc 1, bậc 2 dạng $a \pm b\sqrt{c}$, trùng phương) và $D(x) = 0$ để tìm điểm gián đoạn chính xác.
       - Lưu kèm biểu diễn `xLatex` (ví dụ `1 - \sqrt{2}`) cùng giá trị số `x` ($\approx -0.4142$).
2. **Tính giá trị hàm số tại điểm căn thức bậc hai $x_0 = p + q\sqrt{d}$:**
   - Bổ sung helper nội bộ đánh giá chính xác phân thức hữu tỉ tại số đại số bậc hai $\mathbb{Q}(\sqrt{d})$:
     - Với $(x^2 + 1)/(x - 1)$ tại $x = 1 - \sqrt{2}$: quy đồng và trục căn thức cho kết quả chính xác $2 - 2\sqrt{2}$ (`2 - 2\sqrt{2}`).
   - Nếu biểu thức không thuộc lớp $\mathbb{Q}(\sqrt{d})$ (ví dụ hàm lượng giác, siêu việt), giữ nguyên fallback số học `toFixed(4)`.
3. **Cập nhật `buildVariationModel`:**
   - Ưu tiên dùng `xLatex` và `yLatex` (nếu có) khi tạo `VariationModelColumn.x` và `VariationModelColumn.y`, `xValues`, `yValues`, `latex`.
   - Chuẩn hóa thống nhất ký hiệu vô cực trong `leftLimit` / `rightLimit` (`-\\infty`, `+\\infty` hoặc giữ `-∞` kèm tài liệu rõ ràng).

### Bước 3 — Kiểm thử, Đồng bộ & Nghiệm thu
1. Thêm unit test trong `fastcalc-ver-2/tests/` cho:
   - `computeAsymptotes('(x^2 + 1) / (x - 1)')`: `vertical: [1]`, `horizontal: []`, `oblique: [{ slope: 1, intercept: 1 }]` (chỉ đúng 1 tiệm cận xiên).
   - `buildVariationModel('(x^2 + 1) / (x - 1)', [-3, 5])`: `xValues` chứa `'1 - \\sqrt{2}'`, `'1 + \\sqrt{2}'`; `yValues` chứa `'2 - 2\\sqrt{2}'`, `'2 + 2\\sqrt{2}'`.
2. Biên dịch `fastcalc-ver-2` (`tsc --noEmit` & `tsc -p tsconfig.json`).
3. Đồng bộ sang `FastCalc-Atlas` (`npm run test:fastcalc`) và `JSAtlas` (`npm run sync:libraries`, `npm run verify:examples`, `npm run lint`, `npm run build`).
4. Kiểm tra lại `RationalSurveyFastCalc` trong `Remotion-Components` (`npm test` & `npm run build`).
