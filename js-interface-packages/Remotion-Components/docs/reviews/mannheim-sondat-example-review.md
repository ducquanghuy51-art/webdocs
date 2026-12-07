# Báo cáo nguyên nhân lỗi: `FastGeo_Oly_03k_MannheimSondat.tsx`

- **File đối tượng:** [FastGeo_Oly_03k_MannheimSondat.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/examples/FastGeo_Oly_03k_MannheimSondat.tsx)
- **Trạng thái:** Lỗi nội dung toán học, kiểm chứng hình học và trình bày trực quan.

---

## 1. Các nguyên nhân gốc rễ

### 1.1. Sai lệch bản chất toán học của Định lý Sondat / Mannheim
- **Phát biểu đúng của Định lý Sondat:**
  Cho hai tam giác $\triangle ABC$ và $\triangle A'B'C'$ vừa **trực giao** (orthologic) vừa **thấu xạ** (perspective, có tâm thấu xạ $P = AA'\cap BB'\cap CC'$ và trục thấu xạ $\Delta$ đi qua $BC\cap B'C', CA\cap C'A', AB\cap A'B'$). Khi đó đường thẳng nối hai tâm trực giao (trong trường hợp các cạnh tương ứng vuông góc $AB\perp A'B', BC\perp B'C', CA\perp C'A'$, hai tâm trực giao chính là hai trực tâm $H_1, H_2$) **vuông góc với trục thấu xạ $\Delta$** ($H_1H_2 \perp \Delta$).
- **Lỗi trong code hiện tại (dòng 38–44 & 66–73):**
  1. Code chỉ lấy $\triangle ABC$ quay $90^\circ$ quanh $O$ rồi tịnh tiến theo vector $\vec{s} = (2.4, 0.2)$. Phép biến hình này tạo ra hai tam giác có cạnh tương ứng vuông góc, nhưng **$AA', BB', CC'$ không đồng quy** (hai tam giác **không thấu xạ**), nên không tồn tại tâm thấu xạ $P$ hay trục thấu xạ $\Delta$ để minh họa Định lý Sondat.
  2. `StepDerivation` bước 2 (dòng 67–69) ghi sai hoàn toàn về mặt toán học:
     - `left: '\\text{Đường nối hai trực tâm } H_1H_2'`
     - `right: '\\text{là trục đối xứng/thấu xạ (Sondat)'`
     Trên thực tế $H_1H_2$ **không phải trục đối xứng** và **không phải trục thấu xạ**; theo Định lý Sondat, $H_1H_2$ **vuông góc** với trục thấu xạ $\Delta$.

### 1.2. Kiểm chứng hình học vô nghĩa (`isCollinear(H1, H2, H2)`)
- Ở dòng 49:
  ```ts
  const lineHCheck = isCollinear(H1, H2, H2);
  ```
  Việc truyền `H2` hai lần vào `isCollinear` luôn trả về `true` với mọi cặp điểm bất kỳ, hoàn toàn không kiểm chứng được tính chất vuông góc $H_1H_2 \perp \Delta$ hay tính thấu xạ $AA'\cap BB'\cap CC' = \{P\}$.

### 1.3. Thiếu nhãn đỉnh, yếu tố trực quan và tràn chữ trong `StepDerivation`
- Trên `GeometryCanvas` (dòng 81–88), không hiển thị các đỉnh $A, B, C, A', B', C'$, không hiển thị tâm thấu xạ $P$ và trục thấu xạ $\Delta$, chỉ vẽ 2 tam giác trơn và 2 điểm $H_1, H_2$. Người xem không thể đối chiếu cạnh nào vuông góc với cạnh nào ($AB \perp A'B'$).
- Bước 2 của `StepDerivation` đặt hai chuỗi `\text{...}` dài trên cùng một hàng (`left` + `right`), dễ bị tràn/hẹp trong cột phải của `SplitFrame` (`ratio={[1.2, 1]}`).

### 1.4. Trùng `id` điểm sau `translate(rotate(...))`
- Ở dòng 41–43:
  `translate(rotate(A, Math.PI / 2, O), shift)` giữ nguyên `id: 'A'` của điểm gốc `A` (tương tự `B1.id === 'B'`, `C1.id === 'C'`). Nếu render `GeoPoint` cho cả 6 đỉnh sẽ bị trùng `id` trong SVG/React key.

---

## 2. Hướng khắc phục chuẩn
1. **Dựng cấu hình hai tam giác vừa thấu xạ vừa có cạnh tương ứng vuông góc (hoặc vừa trực giao vừa thấu xạ):**
   - Lấy $\triangle ABC$ vuông hoặc dựng trực tiếp $\triangle A'B'C'$ thấu xạ với $\triangle ABC$ qua tâm $P$ (sao cho $A'\in PA, B'\in PB, C'\in PC$) đồng thời thỏa mãn $AB\perp A'B', BC\perp B'C', CA\perp C'A'$ (ví dụ dựng $A'B' \perp AB$, $B'C' \perp BC$, $C'A' \perp CA$ bằng cách lấy 3 đường thẳng vuông góc với 3 cạnh của $\triangle ABC$ đi qua các điểm chia thích hợp để chúng tạo thành $\triangle A'B'C'$ thấu xạ với $\triangle ABC$, hoặc dùng trường hợp tam giác trực giao + thấu xạ tổng quát từ tâm $P$: chọn $P$, lấy $A'\in PA$, dựng $B'\in PB$ sao cho $A'B' \perp AB$, và dựng $C'\in PC$ sao cho $B'C' \perp BC$ — khi hai tam giác đã có 2 cặp cạnh tương ứng vuông góc và thấu xạ tại $P$, ta kiểm chứng tâm trực giao $O_1, O_2$ và trục thấu xạ $\Delta = (BC\cap B'C')(CA\cap C'A')$!).
   - Tính trực tiếp:
     - Tâm thấu xạ $P$ (`isCollinear(P, A, A1)`, `isCollinear(P, B, B1)`, `isCollinear(P, C, C1)`),
     - Trục thấu xạ $\Delta$ đi qua $X = BC\cap B'C'$, $Y = CA\cap C'A'$, $Z = AB\cap A'B'$ (`isCollinear(X, Y, Z)`),
     - Hai tâm trực giao $O_1, O_2$ (hoặc trực tâm $H_1, H_2$), và kiểm chứng `isPerpendicular(createLine('O1O2', O1, O2), delta)` $= \text{true}$!
2. Gán `id` riêng biệt (`A'`, `B'`, `C'`) cho các đỉnh của tam giác thứ hai, vẽ đầy đủ `GeoPoint` cho $A, B, C, A', B', C', P, O_1, O_2$ và vẽ trục thấu xạ $\Delta$.
3. Rút gọn công thức trong `StepDerivation` thành ký hiệu ngắn gọn (`H_1H_2 \perp \Delta`) để hiển thị sắc nét, không tràn khung.
