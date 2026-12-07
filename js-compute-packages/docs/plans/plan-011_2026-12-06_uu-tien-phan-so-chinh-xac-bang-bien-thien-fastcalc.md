# Kế hoạch Ưu tiên Hiển thị Phân số Chính xác trong Bảng biến thiên `fastcalc` (`plan-011`)

- **Ngày lập:** 2026-12-06
- **Gói mục tiêu:** `fastcalc-ver-2` (đồng bộ sang `FastCalc-Atlas`, `JSAtlas` và kiểm chứng lại trên `Remotion-Components`)
- **Cơ sở:** Tiếp nối [plan-010_2026-12-06_chuan-hoa-tiem-can-va-bang-bien-thien-symbolic-fastcalc.md](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/docs/plans/plan-010_2026-12-06_chuan-hoa-tiem-can-va-bang-bien-thien-symbolic-fastcalc.md). Hiện tại trong `fastcalc-ver-2`:
  - `formatQuadSurdLatex` ([symbolic-helpers.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastcalc-ver-2/src/compute/symbolic-helpers.ts)) vẫn trả về `null` cho mọi mẫu số dạng $2^a 5^b$ (`isTerminatingDecimalDenom`), khiến các phân số như $\frac{425}{16}$ bị hiển thị thành thập phân `26.5625`, $\frac{5}{2}$ thành `2.5`.
  - Các mốc biên hữu tỉ (ví dụ `-2.5`, `2.5`), điểm gián đoạn phân số (ví dụ $x = \frac{1}{2}$), và giới hạn hữu tỉ ở $\pm\infty$ (ví dụ $\frac{2}{3}$) chưa được gắn `xLatex` / `yLatex` / `leftLimitLatex` / `rightLimitLatex` đồng bộ.

---

## 1. Mục tiêu Kỹ thuật

1. **Ưu tiên phân số LaTeX chính xác cho mọi số hữu tỉ không nguyên** (`q.a.d > 1n` $\to$ `\frac{p}{q}` hoặc `-\frac{p}{q}`) trong `computeVariationTable` và `buildVariationModel`, thay vì rơi về thập phân `26.5625`, `2.5`, `0.6667`.
2. **Phủ đầy đủ 4 vị trí có thể phát sinh số thập phân trên bảng biến thiên:**
   - Giá trị $x$ tại điểm cực trị ($y' = 0$): nghiệm hữu tỉ $\frac{p}{q}$ và căn thức bậc hai $a \pm b\sqrt{d}$.
   - Giá trị $x$ tại biên đoạn khảo sát $[a, b]$ và điểm gián đoạn ($Q(x) = 0$): ví dụ $\pm 2.5 \to \pm\frac{5}{2}$, $2x - 1 = 0 \to \frac{1}{2}$.
   - Giá trị $y = f(x)$ tại mọi điểm trong miền xác định (cực trị, biên, điểm dừng): tính chính xác trong $\mathbb{Q}(\sqrt{d})$, kể cả khi kết quả là phân số có mẫu $2^a 5^b$ (như $\frac{425}{16}$, $-\frac{5}{2}$, $\frac{13}{2}$).
   - Giới hạn tại $\pm\infty$ hoặc tại điểm gián đoạn bỏ được của phân thức hữu tỉ $P(x)/Q(x)$: tính tỷ số hệ số bậc cao nhất hoặc giá trị rút gọn bằng `BigRat` / `QuadSurd`.
3. **Giữ tương thích ngược 100%:** Các trường số học (`VariationPoint.x`, `VariationPoint.y`, `leftLimit`, `rightLimit`) vẫn giữ nguyên kiểu `number` cho caller tính toán số; chỉ lớp trình diễn `xLatex`, `yLatex`, `leftLimitLatex`, `rightLimitLatex` và `buildVariationModel` xuất phân số LaTeX.

---

## 2. Kế hoạch Thực thi Từng Bước

### Bước 1 — Cập nhật `formatQuadSurdLatex` & Helper Phân số trong [symbolic-helpers.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastcalc-ver-2/src/compute/symbolic-helpers.ts)
1. Bỏ điều kiện `isTerminatingDecimalDenom(q.a.d)` trong `formatQuadSurdLatex`:
   - Khi `q.d === 0n || q.b.n === 0n`:
     - Nếu `q.a.d === 1n` (số nguyên): trả về `null` (hiển thị số nguyên bình thường như `-3`, `0`, `19`).
     - Nếu `q.a.d > 1n` (mọi phân số thực sự): trả về `-\frac{-n}{d}` hoặc `\frac{n}{d}` (ví dụ `\frac{425}{16}`, `-\frac{5}{2}`).
2. Bổ sung `rationalFromFloatExpr(val: number): BigFrac | null` + `formatExactRationalLatex(num: bigint, den: bigint)`:
   - Hỗ trợ chuyển các số thập phân hữu hạn đầu vào (tối đa 6 chữ số sau dấu phẩy như `-2.5`, `1.25`, `0.125`) sang phân số tối giản `-\frac{5}{2}`, `\frac{5}{4}`, `\frac{1}{8}`.
3. Bổ sung `computeRationalLimitAtInfExact(num, den): string | null`:
   - Khi $\deg P = \deg Q$ trên phân thức hữu tỉ $P(x)/Q(x)$ với hệ số hữu tỉ, tính chính xác tỷ số $\text{lc}(P)/\text{lc}(Q)$ bằng `BigFrac` và trả về LaTeX (ví dụ `\frac{2}{3}`).

### Bước 2 — Mở rộng `VariationPoint` & `computeVariationTable` trong [src/compute/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastcalc-ver-2/src/compute/index.ts)
1. Bổ sung optional fields trên `VariationPoint`:
   - `readonly leftLimitLatex?: string | undefined;`
   - `readonly rightLimitLatex?: string | undefined;`
2. Trong `computeVariationTable`:
   - **Cho `xLatex`:**
     - Nếu khớp `matchedCrit` (nghiệm symbolic của $y'=0$) hoặc `exactExcludedPoints` (điểm gián đoạn có `latex`): dùng `latex` chính xác.
     - Nếu `x` là số hữu hạn không nguyên nhưng biểu diễn được dưới dạng phân số trong `xSurd` (`xSurd.d === 0n && xSurd.a.d > 1n`), gán `xLatex = formatQuadSurdLatex(xSurd)` (ví dụ `-2.5` $\to$ `-\frac{5}{2}`).
   - **Cho `yLatex`:**
     - Đã tự động dùng `formatQuadSurdLatex(ySurd)` $\to$ mọi phân số không nguyên (như $\frac{425}{16}$, $-\frac{5}{2}$, $\frac{13}{2}$) đều được xuất dạng `\frac{p}{q}`!
   - **Cho `leftLimitLatex` / `rightLimitLatex`:**
     - Khi điểm là `±Infinity` và `resolved.ast` là phân thức hữu tỉ, tính giới hạn hữu tỉ chính xác từ `computeRationalLimitAtInfExact`.

### Bước 3 — Cập nhật `buildVariationModel` trong [src/serialization/index.ts](file:///d:/Course%20Business/JS%20Packages/JS-Compute%20Packages/fastcalc-ver-2/src/serialization/index.ts)
1. Trong `formatPointYStr` / `columns`:
   - Khi điểm là `discontinuity` (`doubleBar`), ưu tiên `p.leftLimitLatex` / `p.rightLimitLatex` nếu có trước khi rơi về `formatVariationScalar`.
   - Khi điểm là `boundary` tại `±Infinity` có `p.yLatex` (hoặc `leftLimitLatex`/`rightLimitLatex`), ưu tiên hiển thị phân số LaTeX (ví dụ `\frac{2}{3}`).

### Bước 4 — Kiểm thử, Đồng bộ & Nghiệm thu
1. Cập nhật / bổ sung unit test trong `fastcalc-ver-2/tests/wave23-symbolic-variation.test.ts`:
   - `buildVariationModel('x^4 - 2*x^2', [-2.5, 2.5])`:
     - `xValues` = `['-\\frac{5}{2}', '-1', '0', '1', '\\frac{5}{2}']`
     - `yValues` = `['\\frac{425}{16}', '-1', '0', '-1', '\\frac{425}{16}']`
   - `buildVariationModel('(x^2 + 1) / (x - 1)', [-3, 5])`:
     - `yValues` = `['-\\frac{5}{2}', '2 - 2\\sqrt{2}', '-∞ || +∞', '2 + 2\\sqrt{2}', '\\frac{13}{2}']`
   - `buildVariationModel('(2*x + 1) / (3*x - 1)', [-Infinity, Infinity])`:
     - Biên `±Infinity` cho `yValues` = `'\\frac{2}{3}'`, cực trị/gián đoạn tại `x = '\\frac{1}{3}'`.
2. Biên dịch `fastcalc-ver-2` (`tsc --noEmit` & `tsc -p tsconfig.json`).
3. Đồng bộ sang `FastCalc-Atlas` (`npm run test:fastcalc`) và `JSAtlas` (`npm run sync:libraries`, `npm run verify:examples`, `npm run lint`, `npm run build`).
4. Kiểm tra lại toàn bộ `Remotion-Components` (`npm test`, `npm run lint`, `npm run build`) để bảo đảm `VariationTable` render mượt mọi phân số mới.

---

## 3. Bổ sung: Xử lý Triệt để Vấn đề Mất Đồng bộ Kích thước Phân số & Căn thức

### 3.1. Nguyên nhân gốc rễ (quan sát từ ảnh thực tế)
1. **KaTeX Inline Mode (`\tfrac`) thu nhỏ tử/mẫu phân số:**
   - Khi `fastcalc` xuất chuỗi `\frac{a}{b}` và `Remotion-Components` render qua `<Latex>` hoặc `<SvgLatex>` với `displayMode = false` (mặc định), KaTeX tự động chuyển `\frac` sang dạng inline (`\tfrac`), làm tử số và mẫu số bị co nhỏ còn `~70%` kích thước chữ thường (ví dụ tiêu đề `y = \frac{x}{x^2 - 1}` hay `-\frac{5}{2}`, `\frac{425}{16}` trông bé hơn hẳn `-1`, `0`, `1`).
2. **Chênh lệch `inlineScale` mặc định (`0.85` ở `<Latex>` vs `1.0` ở `<SvgLatex>`):**
   - Trong cùng một slide, tiêu đề dùng `<Latex fontSize={26}>` bị nhân thêm `inlineScale = 0.85` (`~22.1px`), kết hợp với `\tfrac` khiến phân số bị thu nhỏ 2 lần liên tiếp.

### 3.2. Phương án xử lý đồng bộ (Phối hợp `fastcalc` + `Remotion-Components`)
1. **Bên `fastcalc` (`symbolic-helpers.ts` & `buildVariationModel`):**
   - Bổ sung tùy chọn định dạng phân số (`fractionCommand?: 'frac' | 'dfrac'`) hoặc chuẩn hóa helper `toDisplayFractions(latex)` chuyển `\frac` cấp ngoài cùng sang `\dfrac` cho các giá trị hiển thị độc lập trong bảng biến thiên (`VariationModel`) khi caller yêu cầu chế độ kích thước đồng bộ (`displayFractions: true`), giữ mặc định `\frac` cho tương thích ngược với test & parser.
   - Đảm bảo mọi căn thức (`\sqrt{...}`) và phân số (`\dfrac{...}{...}`) trong `VariationModel` có cùng cấp kích thước thị giác (`\displaystyle`).
2. **Bên `Remotion-Components` (`Latex.tsx`, `VariationTable.tsx`, `FastCalc_04..06`):**
   - Trong [Latex.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/core/typography/Latex.tsx):
     - Thêm prop `mathStyle?: 'display' | 'inline'` (hoặc `displaystyle?: boolean`) vào `Latex` và `SvgLatex`: khi bật `mathStyle="display"` (nhưng vẫn giữ bố cục `inline-block` không xuống dòng như `displayMode`), tự động bọc `\displaystyle ` trước biểu thức để **phân số và căn thức giữ nguyên 100% kích thước chữ chuẩn**, không bị co thành `\tfrac`!
     - Hỗ trợ tùy chọn `inlineScale={1}` đồng nhất cho công thức độc lập.
   - Trong [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx):
     - Bật `mathStyle="display"` cho các nhãn `x`, `yValue`, `yLeft`, `yRight` và tăng nhẹ `boxHeight` (`52px` cho hàng `x`, `52px` cho `y`) + tính cả chiều cao phân số `\dfrac` vào `yAnchors` (`top`/`bottom`) để phân số lớn như `\frac{425}{16}` hiển thị to, rõ, đồng bộ tuyệt đối với `-1`, `0`, `1`.
   - Trong `FastCalc_02`, `FastCalc_04`, `FastCalc_05`, `FastCalc_06`:
     - Bật `mathStyle="display"` và `inlineScale={1}` cho các công thức tiêu đề (`y = \frac{2x+1}{x-1}`, `y = \frac{x}{x^2-1}`, ...).

