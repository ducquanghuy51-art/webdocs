# Đánh giá & Xử lý Triệt để Khoảng đệm Dọc cho Phân số trong `VariationTable`

- **Ngày lập:** 2026-12-06
- **Đối tượng:** [Latex.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/core/typography/Latex.tsx), [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx)

---

## 1. Vấn đề quan sát trên ảnh chụp
Sau khi bật `mathStyle="display"` (`\displaystyle`), phân số `-\frac{5}{2}`, `\frac{5}{2}`, `\frac{425}{16}` đã có kích thước đồng bộ, nhưng:
1. **Ở hàng $x$ (`h1 = 64px` cố định):** Chiều cao thực của `\displaystyle -\frac{5}{2}` ở `fontSize = 25` là `~56–59px`, nên mỗi phía trên/dưới chỉ còn `~2.5–4px`, làm tử số `5` và mẫu số `2` sát vạch kẻ bảng.
2. **Ở hàng $y$ (`yAnchors.top = r3Top + 38` cố định):** Nửa chiều cao của `\frac{425}{16}` là `~29px`, nên mép trên số `425` chỉ cách vạch phân cách `~9px` (sát mép trên), và nếu nằm ở tầng `bottom` cũng bị sát mép dưới.

---

## 2. Giải pháp Triệt để (Vertical Constraint Solver)
Bổ sung cơ chế ràng buộc chiều cao tự động tương tự bộ giải chiều rộng ngang:
1. **Thêm `measureLatexHeightPx(latex, fontSize, mathStyle)` tại `@lib/core`:**
   - Biểu thức thường: `~1.3 * fontSize`.
   - Biểu thức chứa `\frac`/`\dfrac` ở `mathStyle="display"`: `~2.35 * fontSize` (hoặc `~2.65 * fontSize` nếu có `\sqrt` lồng `\frac`).
2. **Tự động mở rộng `h1`, `topPad`, `bottomPad`, `h3` trong `VariationTable.tsx`:**
   - `h1 = Math.max(h1Prop, Math.ceil(maxRow1Height + 22))` (tạo khoảng thở tối thiểu `11px` trên và dưới mọi phân số ở hàng $x$).
   - `topPad = Math.max(38, Math.ceil(maxTopHalfHeight + 18))` và `bottomPad = Math.max(38, Math.ceil(maxBottomHalfHeight + 18))` cho hàng $y$.
   - `h3 = Math.max(h3Prop, topPad + bottomPad + 72)` bảo đảm độ dốc mũi tên luôn thoáng khi phân số ở tầng `top`/`bottom`.
