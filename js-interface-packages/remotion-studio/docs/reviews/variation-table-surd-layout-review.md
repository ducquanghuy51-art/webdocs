# Đánh giá Hiển thị `VariationTable` sau khi có Nghiệm Căn thức Symbolic (`RationalSurveyFastCalc`)

- **Ngày lập:** 2026-12-06
- **Đối tượng:** [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx), [Latex.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/core/typography/Latex.tsx), [FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/examples/FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx)

---

## 1. Đánh giá tiến triển đã đạt được
So với ảnh chụp trước:
- Các mốc $x$ và cực trị $y$ đã hiển thị chính xác dưới dạng căn thức symbolic (`1 - \sqrt{2}`, `1 + \sqrt{2}`, `2 - 2\sqrt{2}`, `2 + 2\sqrt{2}`).
- Giới hạn trái `-\infty` đã nằm đúng ở tầng đáy (`bottom`), giới hạn phải `+\infty` ở tầng đỉnh (`top`).
- Toàn bộ 5 cột (gồm `6.5` và mũi tên cuối) đã xuất hiện đầy đủ.

---

## 2. Lý giải 3 Vấn đề Hiển thị Còn lại trên Ảnh chụp

### 2.1. `2 - 2\sqrt{2}` và `2 + 2\sqrt{2}` bị gãy thành 2 dòng (`2 -` / `2\sqrt{2}`)
- **Nguyên nhân:**
  1. Tại `width = 760` với 5 cột, hai khoảng biên (`-3` $\to$ `1 - \sqrt{2}` và `1 + \sqrt{2}` $\to$ `5`) chỉ rộng khoảng `~98–105px`.
  2. Hàm `getNodeBoxWidth(i)` trong `VariationTable.tsx` lấy `Math.min(leftClr, rightClr) * 0.88`, khiến `boxWidth` của `<foreignObject>` tại hai cột cực trị bị thu nhỏ còn **`~86–92px`**.
  3. Chuỗi KaTeX `2 - 2\sqrt{2}` ở `fontSize = 25` cần bề rộng thực tế **`~108–115px`**. Vì `<SvgLatex>` không đặt `whiteSpace: 'nowrap'` trong `foreignObject`, trình duyệt tự động ngắt dòng ngay sau dấu `-` / `+`.
  4. Khi bị gãy thành 2 dòng trong `boxHeight = 44`, chiều cao khối chữ vượt khỏi `44px`, đẩy sát mép trên/dưới và chiếm thêm không gian theo chiều ngang của đầu mũi tên.

### 2.2. Đầu/đuôi mũi tên vẫn chạm vào `2 - 2\sqrt{2}`, `+\infty`, `-\infty`, `2 + 2\sqrt{2}`
- **Tại hai khoảng biên (`-3` $\to$ `1 - \sqrt{2}` và `1 + \sqrt{2}` $\to$ `5`):**
  - `padR` / `padL` của mũi tên đang bị kẹp bởi `colGap * 0.36` (`~37.8px`), nhỏ hơn nửa chiều rộng thực của nhãn `2 - 2\sqrt{2}` (`~50px`), khiến mũi tên đâm vào ký tự.
- **Tại khoảng có tiệm cận đứng (`1` $\to$ `1 + \sqrt{2}` và `1 - \sqrt{2}` $\to$ `1`):**
  - Nhãn `yRight` (`+\infty`) được neo tại `x = nodeXs[2] + 14` với `anchor="start"`, nên đuôi chữ `+\infty` kéo sang phải tới `nodeXs[2] + ~60px`.
  - Tuy nhiên `padL = Math.min(leftLabelPad, colGap * 0.36)` bị kẹp ở `~55.8px < 60px`, dẫn đến điểm xuất phát của mũi tên nằm lọt ngay bên trong ký tự `\infty`.
  - Tương tự ở phía trái (`yLeft` = `-\infty` neo tại `nodeXs[2] - 14`, `anchor="end"`), `padR` bị kẹp khiến đầu mũi tên chạm vào số `-\infty`.

### 2.3. Lãng phí khoảng trống ở hai biên (`edgePad = 60px`)
- `baseEdgePad = Math.min(60, dataWidth * 0.1)` dành tới `60px` ở mỗi bên trái/phải cho các nhãn biên rất ngắn (`-3`, `5` chỉ có nửa chiều rộng `~16px`), làm mất `~48–56px` không gian quý giá đáng lẽ có thể chia cho 4 khoảng bên trong ở `width = 760`.

---

## 3. Phương án Xử lý Triệt để (Constraint-Based Layout Architecture — Không chắp vá)

### Vì sao các cách chỉnh thông số thủ công chỉ là chắp vá?
Việc đặt cứng `padL`, `colGap * 0.36`, `boxWidth`, hoặc `fontSize` theo từng trường hợp (`if width <= 820`) sẽ luôn vỡ lại khi gặp một hàm mới có 6–7 cột, phân số lồng căn thức (ví dụ `\frac{1 - \sqrt{5}}{2}`), hoặc `width` nhỏ hơn nữa. Nguyên nhân gốc là `VariationTable` đang **chia cột trước rồi mới nhét chữ và mũi tên vào sau**, thay vì **giải bài toán ràng buộc hình học 1D từ kích thước thật của nội dung**.

Giải pháp triệt để gồm **4 trụ cột đồng bộ** (100% pure function, deterministic, không dùng `useEffect` đo DOM, tương thích tuyệt đối với Remotion seek & SSR):

---

### Trụ cột 1 — Bộ đo Bề rộng LaTeX Đệ quy Thuần hàm (`measureLatexWidthPx` tại `@lib/core`)
Thay vì đếm ký tự thô, xây dựng hàm đệ quy phân tích cấu trúc LaTeX tính bề rộng pixel ước lượng chính xác theo `fontSize`:
- `\frac{A}{B}` $\to \max(W(A), W(B)) + 0.35 \cdot \text{fs}$
- `\sqrt{A}` $\to W(A) + 0.85 \cdot \text{fs}$
- `X^{sup}` / `X_{sub}` $\to W(X) + 0.68 \cdot W(\text{script})$
- Ký hiệu đặc biệt: `\infty` ($\approx 1.05\cdot\text{fs}$), `\pi` ($\approx 0.65\cdot\text{fs}$), toán tử `+`, `-` ($\approx 0.75\cdot\text{fs}$), chữ số/chữ cái ($\approx 0.56\cdot\text{fs}$), cộng lề an toàn KaTeX (`+12px`).

### Trụ cột 2 — Chống gãy dòng tuyệt đối trong `<SvgLatex />` (`nowrap?: boolean`)
- Bổ sung prop `nowrap?: boolean` vào [Latex.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/core/typography/Latex.tsx) (áp dụng `whiteSpace: 'nowrap'` cho container trong `<foreignObject>`).
- Trong `VariationTable`, mọi nhãn `x`, `yValue`, `yLeft`, `yRight` đều bật `nowrap` và dùng `boxWidth = Math.ceil(W_label + 16)`, bảo đảm `<foreignObject>` **không bao giờ cắt hay ngắt dòng** biểu thức toán học (`2 - 2\sqrt{2}` luôn nằm trên 1 dòng).

### Trụ cột 3 — Bộ giải Bố cục Cột & Mũi tên theo Ràng buộc (`solveVariationLayout`)
Thay thế toàn bộ logic chia `nodeXs` + `padL`/`padR` hiện tại bằng thuật toán 3 bước:

1. **Tính phần nhô trái/phải thực tế ($L_i, R_i$) của từng cột $i$:**
   - Cột thường: $L_i = R_i = \frac{1}{2} \max(W(x_i),\; W(y_i))$.
   - Cột tách giới hạn (`yLeft` / `yRight`):
     $$L_i = \max\!\left(\frac{1}{2} W(x_i),\; 14 + W(y_{\text{left}, i})\right), \qquad R_i = \max\!\left(\frac{1}{2} W(x_i),\; 14 + W(y_{\text{right}, i})\right)$$
2. **Tính khoảng cách tối thiểu giữa hai cột liên tiếp ($\Delta x_{\min}(i)$):**
   - Với khoảng có mũi tên: $\Delta x_{\min}(i) = R_i + g + A_{\min} + g + L_{i+1}$ (với khoảng đệm nhãn–mũi tên $g = 12\text{px}$, chiều dài mũi tên tối thiểu $A_{\min} = 36\text{px}$).
   - Với khoảng cấm (`shadeForbidden`): $\Delta x_{\min}(i) = R_i + 16 + L_{i+1}$.
   - Tổng chiều rộng tối thiểu vùng dữ liệu:
     $$W_{\text{req}} = (L_0 + g_{\text{edge}}) + \sum_{i=0}^{n-2} \Delta x_{\min}(i) + (R_{n-1} + g_{\text{edge}})$$
3. **Co giãn thông minh (Adaptive Fit) khi $W_{\text{req}} > W_{\text{avail}}$:**
   - Nếu $W_{\text{req}} \le W_{\text{avail}}$: phân bổ phần dư $(W_{\text{avail}} - W_{\text{req}})$ đều cho các khoảng để mũi tên thoáng hơn.
   - Nếu $W_{\text{req}} > W_{\text{avail}}$:
     - Tính tỷ lệ co chữ $s = \max(0.76,\; W_{\text{avail}} / W_{\text{req}})$ áp dụng đồng bộ lên `fontSize` của toàn bảng (tính lại $L_i, R_i$ theo `fontSize * s`).
     - Nếu ở $s = 0.76$ mà bảng vẫn cần rộng hơn (ví dụ bảng 7–8 cột rất dài), **tự mở rộng `viewBox` width** lên $\text{headerColWidth} + W_{\text{req}}(0.76)$: nhờ `style={{ maxWidth: '100%', height: 'auto' }}`, toàn bộ `<svg>` tự scale mượt theo khung chứa mà vẫn giữ nguyên bất biến hình học.

### Trụ cột 4 — Bất biến Mũi tên Không bao giờ Chồng chữ
Nhờ bước 3 bảo đảm $\Delta x(i) \ge R_i + g + A_{\min} + g + L_{i+1}$, tọa độ mũi tên được suy ra **trực tiếp** từ $R_i$ và $L_{i+1}$:
$$sx_i = x_i + R_i + g, \qquad ex_i = x_{i+1} - L_{i+1} - g$$
- **Chứng minh bất biến:** $ex_i - sx_i = \Delta x(i) - R_i - L_{i+1} - 2g \ge A_{\min} = 36\text{px}$ **với mọi số lượng cột và mọi độ dài biểu thức LaTeX**, đồng thời đầu/đuôi mũi tên luôn cách mép ngoài của chữ (`yValue`, `yLeft`, `yRight`) đúng tối thiểu $g = 12\text{px}$.

