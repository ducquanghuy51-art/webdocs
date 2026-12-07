# Phân tích Nguyên nhân Lỗi Hiển thị ở Ví dụ `RationalSurveyFastCalc`

- **Ngày lập:** 2026-12-06
- **Đối tượng khảo sát:** `RationalSurveyFastCalc` ([FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/examples/FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx))
- **Thành phần liên quan:** `fastcalc` (`buildVariationModel`, `computeAsymptotes`), [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx), [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx)

---

## 1. Dữ liệu thực tế `fastcalc` trả về cho $y = \frac{x^2 + 1}{x - 1}$ trên $[-3, 5]$

Khi chạy trực tiếp `fastcalc` với `createFunction('(x^2 + 1) / (x - 1)')`:

```json
// computeAsymptotes(f, { range: [-3, 5] })
{
  "vertical": [1],
  "horizontal": [],
  "oblique": [
    { "slope": 1, "intercept": 1.00015 },
    { "slope": 1, "intercept": 0.99985 }
  ]
}
```

```json
// buildVariationModel(f, [-3, 5]) — trích columns[2] (tại x = 1)
{
  "x": "1",
  "kind": "discontinuity",
  "derivativeSign": "||",
  "y": "-∞ || +∞",
  "leftLimit": "-∞",
  "rightLimit": "+∞",
  "doubleBar": true
}
```

---

## 2. Lý giải chi tiết từng hiện tượng trên ảnh chụp

### 2.1. Mũi tên từ `-0.8284` đi ngang sang `∞` và che mất dấu `-` của `-∞`
- **Nguyên nhân:** **Lỗi thuộc về `Remotion-Components`** (tại [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx)).
- **Chi tiết kỹ thuật:**
  - `fastcalc` trả về chuỗi **Unicode** `"-∞"` và `"+∞"` trong `leftLimit` / `rightLimit`.
  - Trong `jsCompute.tsx`, hàm `formatVariationScalar` và `inferPositionFromTrends` lại chỉ kiểm tra `'-inf'`, `'+inf'`, `'-Infinity'`, `'Infinity'` mà **không kiểm tra `'-∞'` và `'+∞'`**.
  - Vì không khớp `'-∞'`, `inferPositionFromTrends` rơi xuống nhánh mặc định nhìn vào `trends` kề cận (`decreasing` ở cả hai bên `x = 1`) và kết luận `yLeftPosition = 'top'` thay vì `'bottom'`.
  - Kết quả: `-∞` bị đặt nhầm lên tầng `top` ngang hàng với cực đại `-0.8284`, tạo ra **mũi tên đi ngang** thay vì đi xuống, đồng thời đầu mũi tên đè trực tiếp lên dấu `-` khiến mắt thường nhìn thành `→ ∞`.

### 2.2. Đuôi mũi tên đè lên chữ `-0.8284`
- **Nguyên nhân:** **Lỗi thuộc về `Remotion-Components`** (tại [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx)).
- **Chi tiết kỹ thuật:**
  - `padL` của mũi tên hiện chỉ tính theo tỷ lệ khoảng cách cột (`Math.min(40, colGap * 0.24)` $\approx 33\text{px}$), **không tính đến độ dài chuỗi nhãn** của `node.yValue`.
  - Chuỗi `-0.8284` dài 7 ký tự (`fontSize = 25`), nửa chiều rộng bên phải tâm cột vươn tới `~45px`, nên điểm xuất phát mũi tên (`x + 33px`) đâm xuyên vào chữ `84`.

### 2.3. Số `4.8284` bị mờ và cột `5` (`6.5`) chưa hiện
- **Nguyên nhân:** **Do thời điểm frame đang xem trong `Remotion-Components`** (`revealMode="sequential"`, `stepFrames = 12`).
- **Chi tiết:** Ở frame giữa animation, cột `x = 2.4142` đang ở pha fade-in (`opacity < 1`) còn cột `x = 5` và mũi tên cuối chưa tới frame bắt đầu xuất hiện (khi tua đến cuối clip `frame >= 180`, cả bảng sẽ hiện đủ).

### 2.4. "Tiệm cận phát hiện: 3" trong khi hàm chỉ có 2 tiệm cận ($x = 1$ và $y = x + 1$)
- **Nguyên nhân:** **Lỗi thuộc về `fastcalc`** (`computeAsymptotes`).
- **Chi tiết:** `fastcalc` ước lượng tiệm cận xiên bằng hai phía $x \to +\infty$ và $x \to -\infty$ độc lập, thu được `y = x + 1.00015` và `y = x + 0.99985` (sai số số học `0.0003`). Do thiếu bước gộp các tiệm cận xiên gần nhau, `asym.oblique` trả về **2 phần tử** cộng với 1 tiệm cận đứng = **3**.

---

## 3. Lý giải các số thập phân (`-0.4142`, `-0.8284`, `2.4142`, `4.8284`) — Do `fastcalc` hay `Remotion-Components`?

**Kết luận: Do xử lý của `fastcalc` chưa hỗ trợ nghiệm symbolic cho hàm phân thức/vô tỷ**, không phải do `Remotion-Components` tự làm tròn.

- Nghiệm đúng của $y' = \frac{x^2 - 2x - 1}{(x - 1)^2} = 0$ là $x = 1 \pm \sqrt{2}$ ($\approx -0.414213\dots$ và $2.414213\dots$), với giá trị cực trị $y = 2 \pm 2\sqrt{2}$ ($\approx -0.828427\dots$ và $4.828427\dots$).
- Hiện tại `computeVariationTable` / `buildVariationModel` trong `fastcalc-ver-2` tìm cực trị bằng **phương pháp số** (quét lưới + chia đôi/Newton) rồi định dạng kết quả thành chuỗi thập phân 4 chữ số (`toFixed(4)`), chứ chưa rút trích tử thức đa thức của $y'$ để giải nghiệm căn thức bậc hai dạng `1 - \sqrt{2}`, `2 - 2\sqrt{2}` và format thành LaTeX.
- Về phía `Remotion-Components`, thư viện chỉ nhận nguyên chuỗi `fastcalc` trả ra rồi đưa vào `<SvgLatex />`; điểm yếu của `Remotion-Components` chỉ là chưa mở rộng `padL`/`padR` theo độ dài nhãn khi gặp chuỗi thập phân dài 7–8 ký tự như `-0.8284`.

---

## 4. Hướng khắc phục đề xuất

1. **Bên `Remotion-Components` (sửa ngay được):**
   - Trong [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx): bổ sung nhận diện `'-∞'` và `'+∞'` trong cả `formatVariationScalar` (`-\\infty`, `+\\infty`) lẫn `inferPositionFromTrends` (`'bottom'`, `'top'`).
   - Trong [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx): ước lượng nửa chiều rộng nhãn theo số ký tự (`labelHalfWidth`) để cộng vào `padL`/`padR` của mũi tên, tránh tuyệt đối việc mũi tên đè vào chữ số dài.
2. **Bên `fastcalc`:**
   - Trong `computeAsymptotes`: gộp các đường tiệm cận xiên trùng nhau (khi $|\Delta \text{slope}| < 10^{-3}$ và $|\Delta \text{intercept}| < 10^{-2}$).
   - Trong `buildVariationModel`: nhận diện phân thức hữu tỉ / đa thức bậc 2 của tử số đạo hàm để xuất nghiệm dạng căn thức LaTeX (`1 - \sqrt{2}`, `2 - 2\sqrt{2}`) thay vì số thập phân `toFixed(4)`.
