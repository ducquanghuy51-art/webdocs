# Kế hoạch Thiết kế lại Sidebar bên trái của `Slidekit-Studio`

- **Mã kế hoạch:** `plan-003`
- **Ngày lập:** `2026-12-10`
- **Trạng thái:** ✅ **Hoàn thành** toàn bộ 3 bước (2026-12-10) — đã kiểm chứng trực quan trên trình duyệt ở `1280×800` và `1440×900`.
- **Phạm vi:** `js-interface-packages/Slidekit-Studio/src/catalog/components/CatalogSidebar.tsx`, `CatalogApp.tsx`, và `SlideCatalog/catalogFilters.ts`

---

## 1. Chẩn đoán Hiện trạng (từ ảnh chụp & mã nguồn)

Qua kiểm tra [`CatalogSidebar.tsx`](../../js-interface-packages/Slidekit-Studio/src/catalog/components/CatalogSidebar.tsx) và ảnh giao diện đính kèm:

1. **Chiều ngang sidebar quá hẹp (`w-[276px]` ở dòng 442):**
   - Sau khi trừ padding (`px-3` + `px-1`), vùng bộ lọc chỉ còn **~244px**.
   - Với danh sách 26 mục đích × 3 phong cách + tên tiếng Việt dài, độ rộng 276px khiến tên mục, badge chặng và nút lọc dễ bị cắt cụt.
2. **Khối lọc Môn học bị cắt chữ (`"Trình b... 14"`):**
   - Đang dùng `grid-cols-3 gap-1` (chia 3 cột bằng nhau ~78px/nút), nên `"Trình bày"` + số `"14"` không đủ chỗ và bị `truncate` thành `"Trình b... 14"`.
3. **Lệch đơn vị đếm gây rối mắt:**
   - Tiêu đề khối ghi `48/78` (đếm theo số *biến thể phong cách*: `16 × 3`), trong khi 6 nút lọc bên dưới ghi `Tất cả 26`, `Toán 16`, `Lý 20`... (đếm theo số *mục đích*, và các mục đích có thể gắn nhiều môn). Việc trộn hai đơn vị trên cùng một khung không có chú thích khiến người dùng khó đối chiếu.
4. **Bố cục hàng `Chặng` + `Đặt lại` chưa tối ưu:**
   - `<select>` `Chặng: Mọi chặng` và nút `Đặt lại` đặt chung một hàng hẹp; khi chưa lọc gì vẫn để trống khoảng bên phải hoặc khi chọn tên chặng dài bị sát viền.

---

## 2. Đề xuất Thiết kế lại (Khoa học, Rộng rãi, Không cắt chữ)

### 2.1. Mở rộng chiều ngang Sidebar
- **Desktop (`lg:`):** Tăng chiều rộng từ `w-[276px]` lên **`w-[348px]`** (vùng nội dung ~324px — rộng hơn ~72px, đủ hiển thị trọn vẹn nhãn lọc, tên mục đích và 3 phong cách con mà không bóp nghẹt vùng preview `1280×720` ở màn hình ≥ 1280px).
- **Mobile drawer:** Tăng từ `w-[288px]` lên **`w-[336px] max-w-[88vw]`**.
- *(Tùy chọn nâng cao)* Bổ sung nút **Thu gọn/Mở rộng sidebar** trên thanh header hoặc tay kéo resize (`320px–420px`) để người dùng ưu tiên không gian sân khấu khi cần.

### 2.2. Thiết kế lại khối bộ lọc `Slide Catalog` (phần trong ảnh đính kèm)

```text
┌───────────────────────────────────────────────────────────┐
│ SLIDE CATALOG           16 mục đích · 48 mẫu    [Đặt lại] │
├───────────────────────────────────────────────────────────┤
│ [ 🔍 Tìm định lý, lực, phản ứng...                   ✕ ] │
├───────────────────────────────────────────────────────────┤
│ MÔN HỌC                                                   │
│ [Tất cả 26] [Trình bày 14] [Toán 16] [Lý 20] [Hóa 20] [Tin 20] │
├───────────────────────────────────────────────────────────┤
│ CHẶNG BÀI GIẢNG                                           │
│ [ Mọi chặng ▾ ]  (hoặc hàng chip: Mở · Lý thuyết · ...)   │
└───────────────────────────────────────────────────────────┘
```

Cụ thể từng cải tiến:
1. **Thống nhất bộ đếm & đặt nút `Đặt lại` lên header khối:**
   - Hiển thị rõ đơn vị: ví dụ `16 mục đích · 48 mẫu` (khi đang lọc) hoặc `26 mục đích · 78 mẫu` (khi mặc định), giúp khớp 100% với số trên các chip môn học.
   - Nút `Đặt lại` chỉ hiện (hoặc nổi bật) ngay góc phải dòng tiêu đề khi `isFiltering === true`, giải phóng toàn bộ chiều ngang cho ô chọn `Chặng`.
2. **Thay `grid-cols-3` bằng `flex flex-wrap gap-1.5` cho chip Môn học:**
   - Mỗi chip dùng `whitespace-nowrap px-2.5 h-7 rounded-full` (hoặc `rounded-md`) tự co giãn theo độ dài chữ + badge số lượng tách biệt nhẹ (`bg-black/10` hoặc `text-zinc-400`).
   - Kết hợp với chiều ngang `348px`, toàn bộ 6 chip (`Tất cả 26`, `Trình bày 14`, `Toán 16`, `Lý 20`, `Hóa 20`, `Tin 20`) hiển thị đầy đủ 100%, **tuyệt đối không còn `"Trình b..."`**.
3. **Tách rõ nhãn phân cấp (`MÔN HỌC`, `CHẶNG BÀI GIẢNG`):**
   - Thêm nhãn nhỏ `10.5px` uppercase giúp người dùng quét mắt nhanh theo cấu trúc 2 chiều: *Môn học* × *Chặng sư phạm*.
   - Ô chọn `Chặng` chiếm trọn 100% chiều ngang (`w-full h-8`) hoặc dạng pill-bar gọn.
4. **Cải thiện danh sách mục đích bên dưới:**
   - Thêm nút nhỏ `Thu gọn / Mở tất cả` khi có nhiều mục khớp bộ lọc.
   - Giữ trạng thái ghim/cuộn mượt (`overflow-y-auto`), đảm bảo tên mục đích và 3 biến thể phong cách bên dưới đọc rõ ràng ở độ rộng `348px`.

---

## 3. Lộ trình Thực thi Đề xuất (3 Bước)

- [x] **Bước 1 — Mở rộng kích thước & kiểm tra bố cục tổng thể:** *(✅ Hoàn thành — 2026-12-10)*
  - Đã cập nhật chiều rộng sidebar trong [`CatalogSidebar.tsx`](../../js-interface-packages/Slidekit-Studio/src/catalog/components/CatalogSidebar.tsx) (`w-[348px]` trên desktop, `w-[336px] max-w-[88vw]` trên mobile drawer).
  - Đã kiểm tra [`CatalogApp.tsx`](../../js-interface-packages/Slidekit-Studio/src/catalog/CatalogApp.tsx): vùng chính dùng `flex-1 min-w-0 overflow-hidden` nên `StagePreview` và `PropsEditor` co giãn sạch, không tràn.
- [x] **Bước 2 — Tái cấu trúc khối Search, Subject Chips & Flow Stage:** *(✅ Hoàn thành — 2026-12-10)*
  - Đã thay `grid-cols-3` bằng `flex flex-wrap gap-1.5` (`whitespace-nowrap`) cho 6 chip môn học trong [`CatalogSidebar.tsx`](../../js-interface-packages/Slidekit-Studio/src/catalog/components/CatalogSidebar.tsx), kèm nhãn phân cấp `Môn học` / `Chặng bài giảng`.
  - Đã chuẩn hóa bộ đếm `{filteredPurposes.length} mục đích · {totalVisibleSlides} mẫu` và đưa nút `Đặt lại` lên góc phải tiêu đề `Slide Catalog` khi đang lọc.
  - Đã bổ sung nút `Thu gọn tất cả` ở đầu danh sách mục đích; `catalogFilters.test.ts` (3/3), `tsc --noEmit` và `vite build` đều pass.
- [x] **Bước 3 — Kiểm thử & Nghiệm thu trực quan:** *(✅ Hoàn thành — 2026-12-10)*
  - Đã chạy `catalogFilters.test.ts` (`3/3` pass), `npm run lint` (`tsc --noEmit`), và `npm run build` (`vite build` pass sau chỉnh sửa cuối).
  - Đã kiểm tra thực tế trên trình duyệt tại `http://localhost:3002/` ở `1280×800` và `1440×900`:
    - Sidebar rộng `348px`, toàn bộ 6 chip môn học (`Tất cả 26`, `Trình bày 14`, `Toán 16`, `Lý 20`, `Hóa 20`, `Tin 20`) hiển thị đầy đủ, không còn cắt chữ `"..."`.
    - Bấm `Toán 16` cập nhật bộ đếm thành `16 mục đích · 48 mẫu` và hiện nút `Đặt lại` gọn trên header; bấm `Đặt lại` khôi phục `26 mục đích · 78 mẫu`.
    - Đã bổ sung `flex-wrap` cho thanh toolbar trong [`StagePreview.tsx`](../../js-interface-packages/Slidekit-Studio/src/catalog/components/StagePreview.tsx) để không bị tràn sau `Props Inspector` ở màn hình `1280×800` (`0` lỗi console, `0` lỗi HTTP).
