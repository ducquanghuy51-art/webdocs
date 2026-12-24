# Giải thích Nguyên nhân Lỗi Hiển thị trong Video `VariationTablePolyFastCalc`

Tài liệu này phân tích các hiện tượng quan sát được trong frame `0:03 / 0:08` của video `out/VariationTablePolyFastCalc-4k.mp4` (ảnh đính kèm).

---

## 1. Hiện tượng quan sát được trên hình

Trong frame video chụp lại:
1. **Toàn bộ công thức toán học & ký hiệu trong bảng bị nhân đôi ký tự và mất định dạng chỉ số/mũ:**
   - Tiêu đề hàm số trên bảng hiển thị:
     `y = x³ - 3x + 1 (2 cực trị tại x = ±1)y = x3 - 3x + 1 (2 cực trị tại x = ±1)`
   - Nhãn hàng trong `<VariationTable />`: `xx`, `y'y'`, `yy`
   - Các giá trị trục $x$: `-3-3`, `-1-1`, `11`, `33`
   - Các dấu xét dấu: `++`, `00`, `--`
   - Tiêu đề hàm bậc 4 phía dưới:
     `y = x⁴ - 2x² (3 cực trị tại x ∈ {-1, 0, 1})y = x4 - 2x2 (3 cực trị tại x ∈ {-1, 0, 1})`
2. **Tại thời điểm `0:03 / 0:08`:** Hàng `y` của bảng trên đang trống và bảng biến thiên phía dưới chưa hiện các ô.

---

## 2. Nguyên nhân gốc rễ của lỗi nhân đôi & mất format công thức

### Thiếu KaTeX CSS trong entry point của Remotion CLI (`src/index.ts`)

1. **Cách hoạt động của Vite Showcase (`src/main.tsx`)**:
   Ở dòng 2 của `src/main.tsx`, ứng dụng web có import stylesheet của KaTeX:
   ```ts
   import '@lib/core/katex.css';
   ```
   Trong `src/libs/core/katex.css` (tức CSS chuẩn của KaTeX), có quy tắc ẩn phần MathML dành cho trình đọc màn hình (`.katex .katex-mathml { position: absolute; clip: rect(1px, 1px, 1px, 1px); ... }`) và chỉ giữ lại phần hiển thị đồ họa `.katex-html` cùng với các font toán (`KaTeX_Main`, `KaTeX_Math`) và vị trí chỉ số mũ (`sup`/`.msupsub`).

2. **Cách hoạt động của Remotion CLI (`src/index.ts`)**:
   Khi render video qua `remotion render src/index.ts ...`, Remotion chỉ bundle từ `src/index.ts`:
   ```ts
   import {registerRoot} from 'remotion';
   import {RemotionRoot} from './Root';

   registerRoot(RemotionRoot);
   ```
   - `src/index.ts` **không import `@lib/core/katex.css`** (và cũng không có component nào trong `src/Root.tsx` hay `src/libs/core/typography/Latex.tsx` import CSS này trực tiếp).
   - Kết quả là khi `<Latex />` gọi `katex.renderToString(...)` để tạo HTML, trình duyệt headless của Remotion nhận được **cả 2 nhánh DOM của KaTeX**:
     - Nhánh 1: `<span class="katex-mathml">` (văn bản toán học/MathML không bị ẩn nữa → hiện ra thành `y = x³ - 3x + 1 ...`, `x`, `-3`, `+`, `0`, `-`)
     - Nhánh 2: `<span class="katex-html">` (nhánh HTML không có stylesheet KaTeX → hiện ngay bên cạnh thành `y = x3 - 3x + 1 ...`, `x`, `-3`, `+`, `0`, `-`, mất cả định dạng chỉ số mũ `x^3` thành `x3`).
   - Hai nhánh đứng sát nhau tạo ra đúng hiện tượng **lặp đôi mọi ký tự**: `xx`, `y'y'`, `yy`, `-3-3`, `-1-1`, `11`, `33`, `++`, `00`, `--`.

---

## 3. Giải thích thêm: Vì sao ở `0:03 / 0:08` hàng `y` đang trống?

Đây **không phải lỗi**, mà là do timeline animation của `src/examples/FastCalc_04_BangBienThienDaThuc_buildVariationModel.tsx`:
- `TitleCard` chiếm `50` frames đầu (`0` → `50`, tương đương `0:00` → `0:01.67`).
- `VariationPolyScene` bắt đầu từ `<Sequence from={50}>`. Tại mốc `0:03` (`~frame 90` trên tổng `240` frames), scene mới chạy được khoảng `40` frames.
- Bảng trên dùng `revealMode="sequential"` (`delayFrames={6}`, `stepFrames={12}`), nên ở `~40` frames mới reveal xong hàng `x` và `y'`; hàng `y` và mũi tên biến thiên xuất hiện ở các bước tiếp theo.
- Bảng dưới có `<Fade delayFrames={45}>` cho tiêu đề và `delayFrames={50}` cho `<VariationTable />`, nên tại `~frame 40` của scene chỉ mới bắt đầu mờ hiện dòng tiêu đề hàm số, bảng chưa tới lúc reveal.

---

## 4. Cách khắc phục dứt điểm

Để video xuất bằng Remotion CLI hiển thị KaTeX chuẩn xác giống như trên Showcase Web:

1. Thêm dòng import KaTeX CSS vào đầu `src/index.ts`:
   ```ts
   import '@lib/core/katex.css';
   import {registerRoot} from 'remotion';
   import {RemotionRoot} from './Root';

   registerRoot(RemotionRoot);
   ```
   *(Vì `remotion.config.js` đã map sẵn alias `@lib/core/katex.css` sang `src/libs/core/katex.css`, Webpack sẽ bundle đầy đủ CSS và font KaTeX vào video.)*
2. Chạy lại lệnh render:
   ```powershell
   npm exec --yes --package=@remotion/cli@4.0.548 -- remotion render src/index.ts VariationTablePolyFastCalc out/VariationTablePolyFastCalc-4k.mp4
   ```
