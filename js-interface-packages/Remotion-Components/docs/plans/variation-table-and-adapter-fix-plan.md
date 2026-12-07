# Kế hoạch Khắc phục Lỗi Hiển thị `VariationTable` & Adapter `fastcalc` (`Remotion-Components`)

- **Ngày lập:** 2026-12-06
- **Cơ sở:** [rational-survey-variation-table-review.md](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/docs/reviews/rational-survey-variation-table-review.md)
- **Phạm vi:** [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx), [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx), [FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/examples/FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx)

---

## 1. Mục tiêu

Khắc phục triệt để 3 vấn đề phía `Remotion-Components` đã ghi nhận trên `RationalSurveyFastCalc`:
1. `yLeft = "-∞"` từ `fastcalc` bị xếp nhầm lên tầng `'top'` (tạo mũi tên ngang đè lên dấu `-`).
2. Đuôi/đầu mũi tên biến thiên đè lên chữ số dài (`-0.8284`, `-\frac{3\sqrt{2}}{2}`).
3. Cột cuối (`6.5`) xuất hiện quá muộn trong `RationalSurveyFastCalc` khi `stepFrames` lớn.

---

## 2. Kế hoạch Thực thi Chi tiết

### Bước 1 — Sửa nhận diện Unicode `±∞` trong [jsCompute.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.tsx)
1. Cập nhật `formatVariationScalar(raw: string)`:
   - Chuẩn hóa các dạng `'-inf'`, `'-Infinity'`, `'-∞'` → `'-\\infty'`.
   - Chuẩn hóa các dạng `'+inf'`, `'inf'`, `'Infinity'`, `'+∞'`, `'∞'` → `'+\\infty'`.
2. Cập nhật `inferPositionFromTrends(idx, trends, rawVal)`:
   - Kiểm tra thêm `rawVal === '+∞' || rawVal === '∞'` → trả về `'top'`.
   - Kiểm tra thêm `rawVal === '-∞'` → trả về `'bottom'`.
3. Kiểm tra lại kết quả cho cột tiệm cận đứng `x = 1` của `buildVariationModel`:
   - `yLeft = '-\\infty'`, `yLeftPosition = 'bottom'`.
   - `yRight = '+\\infty'`, `yRightPosition = 'top'`.

### Bước 2 — Tính `padL` / `padR` theo Độ dài Nhãn trong [VariationTable.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/math/VariationTable.tsx)
1. Bổ sung helper thuần `estimateLatexHalfWidth(latex?: string, fontSize = 25): number`:
   - Tính số ký tự hiển thị hiệu dụng (bỏ qua lệnh LaTeX như `\frac`, `\sqrt`, `\infty` đếm tương đương 2 ký tự).
   - Ước lượng nửa chiều rộng nhãn: `Math.max(18, Math.min(64, visibleChars * fontSize * 0.28 + 10))`.
2. Cập nhật tính toán điểm đầu/cuối mũi tên `(sx, ex)`:
   - `padL = leftHasSplit ? Math.max(54, estimateLatexHalfWidth(leftNode.yRight, 23) + 18) : Math.max(36, estimateLatexHalfWidth(leftNode.yValue, 25) + 10)`
   - `padR = rightHasSplit ? Math.max(54, estimateLatexHalfWidth(rightNode.yLeft, 23) + 18) : Math.max(36, estimateLatexHalfWidth(rightNode.yValue, 25) + 10)`
   - Vẫn giữ ngưỡng an toàn khi `colGap` quá hẹp để mũi tên không biến mất (`minArrowLen = Math.min(26, colGap * 0.35)`).
3. Tăng nhẹ trọng số khoảng cách cột trong `nodeXs` khi `yValue` / `yLeft` / `yRight` có nhiều ký tự ($\ge 6$ ký tự) để bảng có đủ khoảng trống cho mũi tên.

### Bước 3 — Tối ưu Timing trong [FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/examples/FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx)
- Giảm `stepFrames` từ `12` xuống `8` và `delayFrames = 12` để toàn bộ bảng biến thiên 5 cột hoàn tất hiển thị trước `frame = 110` (nửa đầu của scene 240 frames), giúp người xem theo dõi đầy đủ cả `4.8284` và `6.5` rõ nét.

### Bước 4 — Kiểm thử & Nghiệm thu
1. Cập nhật [jsCompute.test.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/adapters/jsCompute.test.tsx): khẳng định `fromFastCalcVariation(buildVariationModel(createFunction('(x^2 + 1) / (x - 1)'), [-3, 5]))` cho `yLeftPosition === 'bottom'` và `yRightPosition === 'top'`.
2. Cập nhật [variationTableAudit.test.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/libs/__tests__/variationTableAudit.test.tsx): kiểm tra khoảng cách từ tâm cột đến điểm đầu mũi tên (`sx - nodeX`) đủ lớn để không đâm vào chuỗi `-0.8284`.
3. Chạy đầy đủ: `npm run build:libs`, `npm run lint`, `npm test`, `npm run build`.
