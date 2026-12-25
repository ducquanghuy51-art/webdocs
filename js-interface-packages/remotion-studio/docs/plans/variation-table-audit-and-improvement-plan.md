# Kế hoạch Thử nghiệm Toàn diện & Cải thiện Hiển thị `VariationTable`

- **Ngày lập:** 2026-12-06
- **Đối tượng:** [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx) và adapter `fromFastCalcVariation` trong [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx)
- **Mục tiêu:** Kiểm thử `VariationTable` trên đầy đủ các họ hàm số toán học (THPT & Đại học), tự động phát hiện các lỗi bố cục/hiển thị SVG và triển khai các cải tiến triệt để.

---

## 1. Các Vấn đề Tiềm ẩn Đã Nhận diện qua Phân tích Mã nguồn

Qua kiểm tra trực tiếp [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx):

1. **Mất mũi tên biến thiên khi bảng có nhiều cột ($\ge 5$ cột):**
   - `padL` và `padR` đang cố định (`42px` cho điểm thường, `74px` cho điểm có `yLeft`/`yRight`), kèm điều kiện `if (ex <= sx + 10) return null`.
   - Khi bảng có 5–7 cột (hàm trùng phương, hàm nhiều tiệm cận đứng, hàm lượng giác) với `width = 760–980`, khoảng cách hai cột chỉ còn `~110–140px`. Lúc này `sx + 74` và `ex - 74` triệt tiêu nhau làm **mũi tên biến thiên biến mất hoàn toàn**.
2. **Chia đều cột cứng (`nodeXs`) gây đụng nhãn tại tiệm cận đứng:**
   - Cột tiệm cận đứng có cả `yLeft` (`anchor="end"`, `x - 14`) và `yRight` (`anchor="start"`, `x + 14`) chiếm bề rộng gấp đôi cột thường, nhưng `nodeXs` đang chia đều tuyệt đối nên dễ va chạm với nhãn cột kế bên.
3. **Tràn khung bảng ở cột biên (`i = 0` hoặc `i = n - 1`):**
   - `edgePad = Math.min(60, dataWidth * 0.1)` quá nhỏ khi cột đầu có nhãn dài hoặc có `yLeft`, khiến nội dung SVG tràn qua vạch ngăn `headerColWidth` hoặc mép phải `width`.
4. **Cắt chữ ở `SvgLatex` do `boxWidth` cố định (`110px` / `90px`):**
   - Nhãn phân số/căn thức LaTeX (ví dụ `\frac{3\sqrt{3}}{2}`, `-\frac{1+\sqrt{5}}{2}`) dễ bị cắt ngang trong `<foreignObject>`.
5. **Tách biệt gạch đôi (`||`) ở $y'$ và $y$ & xử lý miền cấm (`shadeForbidden`):**
   - Với hàm căn thức tại biên miền xác định ($y = \sqrt{x^2 - 4}$ tại $x = \pm 2$), $y'$ không xác định (`derivativeMark: 'double-bar'`) nhưng $y$ vẫn xác định (`yDoubleBar: false`). Cần đảm bảo render chuẩn cả trường hợp `||` chỉ ở $y'$ và trường hợp `||` xuyên cả $y', y$, cũng như `shadeForbidden` không đè mũi tên/dấu.
6. **Chiều rộng `highlightColumn` cố định (`76px`) & khoảng mũi tên `flat`:**
   - `highlightColumn` không co giãn theo độ rộng cột thực tế.

---

## 2. Bộ Test Ma trận 10 Nhóm Hàm số Toàn diện

Xây dựng test suite `src/libs/__tests__/variationTableAudit.test.tsx` (kết hợp `fastcalc` `buildVariationModel` + `fromFastCalcVariation` và cấu hình `VariationTableProps` trực tiếp) phủ 10 nhóm hàm:

| STT | Nhóm hàm số | Ví dụ đại diện | Đặc điểm cần kiểm chứng trên `VariationTable` |
| :-: | :--- | :--- | :--- |
| 1 | **Hàm bậc 1 & Hằng số** | $y = 2x - 1$, $y = 3$ | 2 cột biên (`-\infty`, `+\infty`), không cực trị, mũi tên `up` / `flat` nằm ngang không đè giá trị. |
| 2 | **Hàm bậc 2** | $y = x^2 - 4x + 3$ | 3 cột, 1 cực tiểu, dấu `-\to +`, mũi tên chữ V đối xứng. |
| 3 | **Hàm bậc 3 (2 cực trị & điểm uốn)** | $y = x^3 - 3x + 1$; $y = x^3$ | Trường hợp 2 cực trị (4 cột) và trường hợp $y'(0) = 0$ nhưng không đổi dấu (`+ \| +`, hai mũi tên `up` liên tiếp). |
| 4 | **Hàm bậc 4 trùng phương** | $y = x^4 - 2x^2$ | 5 cột (3 cực trị), khoảng cách cột hẹp; kiểm tra mũi tên không bị ẩn, không đè chữ ở `width = 760` và `width = 980`. |
| 5 | **Phân thức bậc 1 / bậc 1** | $y = \frac{2x + 1}{x - 1}$ | 3 cột, tiệm cận đứng $x = 1$ có `||` xuyên cả $y'$ và $y$, `yLeft = -\infty`, `yRight = +\infty`, 2 khoảng cùng dấu. |
| 6 | **Phân thức bậc 2 / bậc 1** | $y = \frac{x^2 + 1}{x - 1}$ | 5 cột: biên `-\infty`, cực đại $x=0$, tiệm cận đứng $x=1$ (`||` + `yLeft`/`yRight`), cực tiểu $x=2$, biên `+\infty`. |
| 7 | **Phân thức nhiều tiệm cận đứng** | $y = \frac{x}{x^2 - 1}$ | 2 tiệm cận đứng liên tiếp ($x = -1$, $x = 1$); kiểm tra `yRight` tại $-1$ và `yLeft` tại $1$ không chồng lấn và vẫn có mũi tên ở giữa. |
| 8 | **Hàm chứa căn thức & miền cấm** | $y = \sqrt{x^2 - 4}$; $y = x + \sqrt{4 - x^2}$ | Khoảng `shadeForbidden: true` được gạch chéo (hatch), không vẽ dấu/mũi tên trong miền cấm; biên $x = \pm 2$ có `double-bar` ở $y'$ nhưng $y$ có giá trị thực (`yDoubleBar: false`). |
| 9 | **Hàm mũ & Lôgarit** | $y = x e^{-x}$; $y = x \ln x$ | Tập xác định $(0, +\infty)$ với cột đầu là $0$ (`double-bar` ở $y', y$ hoặc `yRight = 0`), cực trị tại $x = 1$ và $x = 1/e$. |
| 10 | **Hàm lượng giác & Nhãn LaTeX dài** | $y = \sin x + \cos x$ trên $[0, 2\pi]$ | 5–6 cột với nhãn LaTeX dài (`\frac{\pi}{4}`, `\frac{5\pi}{4}`, `-\frac{3\sqrt{2}}{2}`), kiểm tra `boxWidth` và `edgePad` không cắt chữ. |

---

## 3. Tiêu chí Kiểm tra Tự động (Visual & Geometry Assertions)

Với mỗi hàm trong 10 nhóm trên, chạy `renderToStaticMarkup` tại frame hoàn tất animation (và một số frame trung gian khi `revealMode="sequential"`) với cả `DARK_THEME` và `LIGHT_THEME`, kiểm tra các bất biến SVG sau:

1. **Đủ số lượng mũi tên:** Số `<polygon>` (đầu mũi tên) phải bằng đúng số khoảng không có `shadeForbidden`.
2. **Mũi tên có độ dài tối thiểu hợp lệ:** Mọi `<line>` mũi tên có độ dài $\ge 24\text{px}$ và không cắt vào vùng bounding box nhãn `yValue` / `yLeft` / `yRight`.
3. **Không tràn khung bảng (Out-of-bounds):** Tọa độ `x` của mọi `<foreignObject>` và `<rect>` dữ liệu phải nằm trong `[headerColWidth, width]`.
4. **Không chồng lấn nhãn (Overlap):** Hai `<foreignObject>` kề nhau trên cùng một hàng (`x`, `y`) không được giao nhau theo trục hoành.
5. **Đúng quy ước `||` và miền cấm:** Số cặp gạch đôi (`||`) khớp số node có `derivativeMark === 'double-bar'` / `yDoubleBar === true`; khoảng `shadeForbidden` có `<rect fill="url(#...)" />` và không chứa dấu `+`/`-` hay mũi tên.
6. **Chế độ tĩnh (`StaticFrameProvider`):** Không ẩn nội dung khi `frame = 120` mặc định.

---

## 4. Phương án Cải thiện Kỹ thuật

### Giai đoạn 1 — Chạy Audit & Ghi nhận Lỗi thực tế
1. Tạo `src/libs/__tests__/variationTableAudit.test.tsx` với bộ 10 nhóm hàm và các assertion hình học SVG ở Mục 3.
2. Chạy `npm test` để xác nhận chính xác các test case bị rớt (mất mũi tên, chồng nhãn, tràn biên, thiếu `yLeft`/`yRight` từ adapter).

### Giai đoạn 2 — Nâng cấp `VariationTable.tsx` & `jsCompute.tsx`
1. **Cấp phát tọa độ cột theo trọng số (`nodeXs`):**
   - Mỗi cột tính trọng số dựa trên: có split `yLeft`/`yRight` hay không, độ dài ước lượng của `node.x` và `node.yValue`.
   - Cân chỉnh `edgePad` động theo bề rộng ước lượng của cột đầu và cột cuối để không bao giờ tràn qua `headerColWidth` hay mép phải `width`.
2. **Co giãn `padL` / `padR` mũi tên theo khoảng cách cột:**
   - Thay `42 / 74` cố định bằng `Math.min(basePad, colGap * 0.28)` và đảm bảo chiều dài mũi tên tối thiểu khi `colGap` hẹp, tránh triệt tiêu mũi tên ở bảng 5–7 cột.
3. **Mở rộng `boxWidth` linh hoạt cho `SvgLatex`:**
   - Tính `boxWidth` theo `colGap` (ví dụ `clamp(72, colGap * 0.82, 160)`) để nhãn phân số/căn thức không bị cắt.
4. **`highlightColumn` responsive:**
   - Tính chiều rộng highlight theo khoảng cách cột lân cận thay vì `76px` cứng.
5. **Hoàn thiện `fromFastCalcVariation` trong `src/adapters/jsCompute.tsx`:**
   - Khi gặp khoảng vô định hoặc tiệm cận đứng trên `VariationModel`, tự gán `yLeftPosition` / `yRightPosition` chính xác theo giới hạn `±Infinity` hoặc chiều biến thiên kề cận.

### Giai đoạn 3 — Nghiệm thu & Cập nhật Showcase
1. Chạy lại toàn bộ `variationTableAudit.test.tsx` (10/10 nhóm hàm pass 100% ở cả `width = 760` và `width = 980`).
2. Chạy đầy đủ `npm run build:libs`, `npm run lint`, `npm test`, `npm run build`.
