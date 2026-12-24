# Đánh giá Nguyên nhân Khác biệt giữa `primitives/` và `domains/` trên 3 Thư viện `js-interface` (`rev-064`)

- **Ngày đánh giá:** 2026-12-18
- **Phạm vi:** So sánh cấu trúc, số lượng tệp/component và nguyên nhân khác biệt của 2 ngăn `src/lib/primitives/` và `src/lib/domains/` trên 3 studio: `remotion-studio`, `slidekit-studio`, `mdx-book-studio`.
- **Tiền nhiệm (Trước đó):** [rev-057](rev-057_2026-12-17_tai-danh-gia-doi-chieu-component-sau-plan-051-052-053.md) · [rev-060](rev-060_2026-12-18_kiem-toan-doi-chieu-1-1-native-remotion-va-canonical-domain-visuals.md) · [rev-062](rev-062_2026-12-18_danh-gia-va-de-xuat-dong-bo-ui-web-app-ba-studio-js-interface.md)
- **Kế nhiệm (Tiếp theo):** *(Dùng làm cơ sở cân nhắc nếu mở rộng Wave 4 cho `@webdocs/domain-visuals` hoặc bổ sung `typography/` cho `slidekit-studio`)*

---

## 1. Số liệu Thực đo Hiện trạng `primitives/` và `domains/` trên 3 Studio

*(Đếm trực tiếp tệp `.ts`/`.tsx` không tính `index.ts(x)` và `dist/` trong `src/lib/`.)*

| Studio | `primitives/` (tổng số tệp) | Chi tiết tiểu nhóm `primitives/` | `domains/` (tổng số tệp riêng) | Chi tiết tiểu nhóm `domains/` |
| :--- | :---: | :--- | :---: | :--- |
| **`remotion-studio`** | **51** | `code(1)`, `diagrams(7)`, `effects(19)`, `media(1)`, `overlays(7)`, `surfaces(3)`, `typography(13)` | **206** | `charts(39)`, `chemistry(27)`, `code(18)`, `math(83)`, `physics(37)`, `shared(2)` *(gồm 40 file `Video*` + ~164 file Native)* |
| **`slidekit-studio`** | **36** | `animation(5)`, `code(1)`, `diagrams(7)`, `effects(1)`, `media(3)`, `overlays(5)`, `shared(4)`, `signatures(4)`, `surfaces(4)`, `typography(2)` | **11** | `charts(7)`, `code(2)`, `shared(2)` + **40 `Slide*` khai báo trong 5 `index.tsx`** |
| **`mdx-book-studio`** | **25** | `code(1)`, `diagrams(7)`, `media(6)`, `overlays(5)`, `surfaces(1)`, `typography(5)` | **1** | `dispatcher(1)` + **40 `Book*` khai báo trong 5 `index.tsx`** |

---

## 2. Ba Nguyên nhân Cốt lõi tạo ra Sự Khác biệt

### Nguyên nhân 1 — Bản chất Medium *(Khác biệt HỢP LÝ, cần giữ nguyên)*
Ba studio phục vụ 3 môi trường trình diễn khác nhau về thời gian, tương tác và không gian trình bày:
- **Video (`remotion-studio`)** là môi trường chuyển động liên tục theo frame (`30–60fps`): cần riêng `effects/` (`19` tệp: `CameraRig`, `SpotlightMask`, `TemporalEcho`, `Backdrops`...) và các mô phỏng động học/3D theo thời gian (`Space3DCanvas`, `GeoTransformMorph`, `ChemReactionKineticsView`).
- **Slide (`slidekit-studio`)** là môi trường trình chiếu theo bước bấm (click-step): cần `animation/` (`5`) theo step và `signatures/` (`4`) mang dấu ấn thiết kế bài giảng thuyết trình.
- **Sách (`mdx-book-studio`)** là môi trường đọc tĩnh & in ấn A4: hoàn toàn không cần `effects/` hay `animation/`, ngược lại có `media/` (`6`) dày nhất để nhúng ảnh, video, audio, mô phỏng và đối chiếu trước/sau.

### Nguyên nhân 2 — Cách đóng gói mã nguồn trong `domains/` *(Khác biệt HÌNH THỨC, không phải thiếu lõi)*
- Về mặt **năng lực chuẩn hệ sinh thái**, cả 3 studio đều đã đạt đối xứng **100%** ở:
  - **40/40 Canonical Domain Visuals** (`Video*` | `Slide*` | `Book*`) dùng chung lõi `@webdocs/domain-visuals/renderers`.
  - **7/7 Sơ đồ tư duy** trong `primitives/diagrams/`.
- Sự chênh lệch số file nhìn thấy (`206` vs `11` vs `1`) chủ yếu đến từ **cách tổ chức file**:
  - `remotion-studio` tách 40 wrapper `Video*` thành **40 tệp `.tsx` riêng biệt** ở gốc `domains/<subject>/`.
  - `slidekit-studio` và `mdx-book-studio` khai báo gọn toàn bộ 40 wrapper `Slide*` / `Book*` ngay trong **5 tệp `domains/<subject>/index.tsx`**.

### Nguyên nhân 3 — Lịch sử phát triển không đồng đều *(Chênh lệch THỰC SỰ cần lưu ý)*
1. **`primitives/typography/` lệch ở `slidekit-studio`:**
   - `remotion-studio` (`13`) và `mdx-book-studio` (`5`) đều đã có bộ typography khoa học (`ScientificNumber`, `AnnotatedEquation`, `RichMathText`), trong khi **`slidekit-studio` mới chỉ có `2` tệp** (`EquationDerivation`, `MathBlock`).
2. **Kho Native STEM khổng lồ (`~164` tệp) chỉ tồn tại ở `remotion-studio`:**
   - `remotion-studio` được xây dựng sớm nhất như một thư viện mô phỏng STEM đầy đủ (kiến trúc Container Context + Layer `<g>` như `GeometryCanvas` + 16 `Geo*`, `CalcCoordinatePlane` + 9 `Calc*`, `Space3DCanvas` + 8 `Space*`, `PhysicsStage` + `Mech*`).
   - Trong số này có một nhóm biểu đồ/sơ đồ **tĩnh hoặc bán tĩnh rất hữu ích cho cả Slide và Sách** nhưng chưa được đưa lên `@webdocs/domain-visuals`, tiêu biểu: `StatVennDiagram`, `StatProbabilityTree`, `ChemHessCycleDiagram`, `EmRlcPhasor`, `HeatmapMatrix`, `RadarChart`.
3. **Lớp biểu đồ cũ của `slidekit-studio` (`domains/charts/` `7` tệp):**
   - Được dời từ `primitives/data/` sang `domains/charts/` ở `plan-051`, tồn tại song song nhẹ với 10 `Slide*` charts Canonical.

---

## 3. Phân loại Rạch ròi: Giữ Khác biệt vs Nên Đồng bộ Thêm

| Nhóm | Thành phần cụ thể | Khuyến nghị xử lý |
| :--- | :--- | :--- |
| **Giữ nguyên khác biệt** *(Bản chất medium)* | `effects/` (`19` ở Remotion), `animation/` + `signatures/` (SlideKit), `media/` (`6` ở MDX-Book), các mô phỏng 3D/động học & hệ Context-Layer (`GeometryCanvas`, `CalcCoordinatePlane`, `Space3DCanvas`) của Remotion | **Không ép đồng bộ** vì mỗi medium có nhịp điệu và nhu cầu sư phạm riêng. |
| **Nên thu hẹp khoảng cách** *(Nếu mở rộng tiếp)* | 1. **`slidekit-studio/primitives/typography/`** mới có `2` tệp.<br>2. **Một số sơ đồ STEM tĩnh đang bị "giam" ở Remotion Native** (`StatProbabilityTree`, `StatVennDiagram`, `ChemHessCycleDiagram`, `EmRlcPhasor`, `HeatmapMatrix`, `RadarChart`).<br>3. **Số đếm hiển thị trên Sidebar `@webdocs/studio-shell`** giữa Remotion (`180+`) và SlideKit/MDX-Book (`40`). | 1. Bổ sung `SlideScientificNumber`, `SlideAnnotatedEquation`, `SlideRichMathText` cho `slidekit-studio`.<br>2. Cân nhắc mở rộng **Wave 4** đưa 6–8 sơ đồ STEM tĩnh phổ biến lên `@webdocs/domain-visuals`.<br>3. Thống nhất đếm theo **số component xuất khẩu** (hoặc tách rõ `40 Canonical + N Native`). |
