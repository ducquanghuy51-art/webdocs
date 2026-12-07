# Rà soát Hiển thị `SignTable` & Kế hoạch Xử lý Triệt để

- **Ngày lập:** 2026-12-06
- **Đối tượng:** [SignTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/SignTable.tsx) và adapter `fromFastCalcSignTable` trong [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx)
- **Cơ sở:** Đối chiếu toàn bộ các bài học từ quá trình chuẩn hóa [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx).

---

## 1. Các Vấn đề Tương tự `VariationTable` Phát hiện trong `SignTable.tsx`

Qua rà soát trực tiếp mã nguồn [SignTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/SignTable.tsx), `SignTable` đang mắc **đầy đủ 5 nhóm lỗi bố cục** từng xuất hiện trên `VariationTable`:

1. **Phân số & căn thức bị thu nhỏ (`\tfrac`) và mất đồng bộ kích thước:**
   - Cả `xValues` (dòng 143) lẫn `row.label` (dòng 211) đều gọi `<SvgLatex>` không có `mathStyle="display"`, nên các phân số như `-\frac{5}{2}` hay `f(x)=\frac{x^2-1}{x+2}` bị KaTeX thu nhỏ còn `~70%`.
2. **Không bật `nowrap` & `boxWidth` cố định (`100px` cho `xValues`, `headerColWidth - 20` cho `row.label`):**
   - Biểu thức dài như `2 - 2\sqrt{2}` hoặc `\frac{1 - \sqrt{5}}{2}` vượt `100px` sẽ bị trình duyệt tự **gãy dòng** ngay tại toán tử `+`/`-`.
3. **Chiều cao hàng `rowHeight = 64px` cố định gây sát mép trên/dưới khi có phân số:**
   - Khi bật `mathStyle="display"`, `\displaystyle -\frac{5}{2}` cao `~56–59px`, nằm trong `rowHeight = 64px` sẽ **sát vạch kẻ bảng** hệt như lỗi vừa ghi nhận ở `VariationTable`.
   - Tương tự với các hàng nhị thức/tam thức/phân thức có `row.label` chứa `\frac` (ví dụ `y = \frac{2x+1}{x-1}`).
4. **Chia đều cột `nodeXs` cứng & `edgePad` cố định (`Math.min(56, dataWidth * 0.1)`):**
   - Không tính bề rộng thực tế của `xValues[i]` và khoảng tối thiểu cho dấu `+`/`-` ở giữa hai cột, dẫn đến chồng lấn nhãn khi bảng có $\ge 5$ cột hoặc nhãn dài.
   - `headerColWidth = 170` cố định cũng dễ tràn/gãy dòng nếu `row.label` dài (ví dụ biểu thức tích/thương nhiều nhân tử).
5. **Adapter `fromFastCalcSignTable` (`jsCompute.tsx`):**
   - Chưa phát hiện điểm không xác định (`double-bar` / `forbidden`) để gán `SignMark = 'double-bar'` thay vì gán `'0'` cho mọi mốc bên trong.

---

## 2. Kế hoạch Xử lý Triệt để (2D Constraint-Based Layout Solver)

Áp dụng cùng kiến trúc thuần hàm, deterministic, zero-DOM-measurement đã chứng minh hiệu quả trên `VariationTable`:

### Bước 1 — Bộ giải Bố cục 2D (`solveSignTableLayout`) trong `SignTable.tsx`
1. **Chiều rộng cột tiêu đề trái (`effectiveHeaderColWidth`):**
   - Đo bề rộng tất cả `row.label` và `variableLabel` bằng `measureLatexWidthPx(label, fsLabel)` (cùng `mathStyle="display"`):
     $$\text{effectiveHeaderColWidth} = \max(\text{headerColWidth},\; \max_r W(\text{row.label}_r) + 28)$$
2. **Ràng buộc ngang cho từng cột $x_i$ và khoảng dấu $[i, i+1]$:**
   - Mỗi mốc $x_i$ có nửa bề rộng $H_i = \max(W(x_i) / 2,\; 14)$.
   - Khoảng giữa $i$ và $i+1$ cần khoảng trống tối thiểu cho dấu `+`/`-` ($W_{\text{sign}} \approx 22\text{px}$ + đệm $g = 12\text{px}$ mỗi bên):
     $$\Delta x_{\min}(i) = H_i + g + W_{\text{sign}} + g + H_{i+1}$$
   - Hai biên: $\text{leftEdge} = H_0 + 16$, $\text{rightEdge} = H_{n-1} + 16$.
   - Nếu $W_{\text{req}} > W_{\text{avail}}$: co tỷ lệ chữ đồng bộ xuống tối thiểu `0.76x`, và nếu vẫn thiếu thì tự mở rộng `viewBox` width (`effectiveWidth`) để CSS `maxWidth: 100%; height: auto` scale mượt toàn bảng.
3. **Ràng buộc dọc cho từng hàng (`rowHeights[r]`):**
   - Hàng $x$ (`r = 0`): `h_0 = Math.max(rowHeight, Math.ceil(max_i measureLatexHeightPx(xValues[i], fsMain, 'display') + 22))`.
   - Từng hàng nhân tử `r >= 1`: `h_r = Math.max(rowHeight, Math.ceil(measureLatexHeightPx(row.label, fsLabel, 'display') + 22))`.
   - Tính vị trí `rowTop[r]` tích lũy theo từng hàng thực tế (hàng có phân số cao hơn, hàng nhị thức thường giữ `64px` gọn gàng).
4. **Đồng bộ hiển thị `<SvgLatex />`:**
   - Bật `nowrap` và `mathStyle="display"` cho `variableLabel`, `xValues[i]` và `row.label`, với `boxWidth` và `boxHeight` tính trực tiếp từ `measureLatexWidthPx` / `measureLatexHeightPx`.

### Bước 2 — Nâng cấp `fromFastCalcSignTable` (`jsCompute.tsx`)
- Kiểm tra thêm dấu hiệu `undef` / `forbidden` trong `Table` của `fastcalc` để gán chính xác `marks = 'double-bar'` và `signs = 'forbidden'` khi biểu thức có mẫu số triệt tiêu hoặc miền cấm.

### Bước 3 — Viết Suite Test Audit (`signTableAudit.test.tsx`) & Nghiệm thu
1. Tạo `src/libs/__tests__/signTableAudit.test.tsx` kiểm tra `SignTable` trên 6 trường hợp đại diện:
   - Nhị thức bậc 1, tam thức bậc 2 (2 nghiệm vô tỷ `1 ± \sqrt{2}`), tích nhiều nhân tử (5–6 cột), phân thức có `double-bar` và `row.label` chứa `\frac`, bất phương trình chứa căn có `forbidden`, và nghiệm phân số `-\frac{5}{2}`, `\frac{425}{16}`.
2. Kiểm tra đầy đủ bất biến: `white-space:nowrap`, không chồng lấn `foreignObject` ở hàng $x$, chiều cao hàng tự mở rộng khi có phân số, không tràn biên `viewBox`.
3. Chạy `npm run build:libs`, `npm run lint`, `npm test`, `npm run build`.
