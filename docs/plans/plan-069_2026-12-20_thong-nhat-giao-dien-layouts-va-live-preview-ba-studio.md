# Kế hoạch `plan-069`: Thống nhất 100% Giao diện `Components → Layouts` & Bổ sung Live Preview trên 3 Studio

- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4 · Hậu kiểm [rev-085](../reviews/rev-085_2026-12-20_hau-kiem-anh-chup-thuc-te-layouts-plan-069.md))
- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `slidekit-studio` · `mdx-book-studio` · `remotion-studio`
- **Tiền nhiệm (Trước đó):** [rev-084_2026-12-20_danh-gia-va-de-xuat-giao-dien-layouts-ba-studio.md](../reviews/rev-084_2026-12-20_danh-gia-va-de-xuat-giao-dien-layouts-ba-studio.md) · [plan-068](plan-068_2026-12-20_thong-nhat-giao-dien-primitives-ba-studio.md) · [rev-083](../reviews/rev-083_2026-12-20_hau-kiem-anh-chup-thuc-te-primitives-plan-068.md)
- **Kế nhiệm (Tiếp theo):** [rev-085](../reviews/rev-085_2026-12-20_hau-kiem-anh-chup-thuc-te-layouts-plan-069.md)

## 1. Mục tiêu & Quyết định đã duyệt

Dựa trên đánh giá trực quan [rev-084](../reviews/rev-084_2026-12-20_danh-gia-va-de-xuat-giao-dien-layouts-ba-studio.md) (đủ 6 ảnh `1440×900`) và xác nhận của chủ dự án:
1. **Bổ sung Live Preview trực quan** (dùng chính component Layout thật + vùng Slot mẫu nét đứt) cho đủ **5 Layouts** trên cả **SlideKit** và **MDX-Book** (thay cho thẻ trắng chỉ có text).
2. **Dọn sạch Remotion `Layouts`:** đồng bộ số đếm sidebar khớp đúng **`14`**, thay thanh lọc 3 dòng `<FilterRibbon>` cũ bằng **`StudioFilterRibbon` gọn**, tách chip **`Core Layouts (5)`** / **`Frames & HUD (9)`**, gắn đúng **`Đặc thù Studio`** cho phần HUD/overlays riêng video, và bỏ lặp tiêu đề nhóm `"Khung Bố cục Đa vùng"`.
3. **Sửa lỗi đè chữ trong `<Player>` `VideoStageLayout`** (`broadcast-title · landscape (1920x1080)` đè lên dòng tiêu đề trắng).
4. **Chuẩn hóa tiêu đề & badge tiếng Việt:** đổi `layouts` → **`Layouts`** ở MDX-Book và đặt tiêu đề tiếng Việt riêng cho cả 5 Layout ở SlideKit & MDX-Book (không lặp tên biến).

## 2. Kế hoạch triển khai theo 4 giai đoạn

### Giai đoạn 1 — Live Preview & Chuẩn hóa nhãn trên **SlideKit** (`slidekit-studio`) ✅
- [x] **1.1** Trong [CatalogApp.tsx](../../js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx):
  - Bổ sung nhánh `componentSlot === 'layouts'` trong `renderStage` dựng **Live Preview thật** bằng chính 5 component (`SplitSlideLayout`, `GridSlideLayout`, `FocusSlideLayout`, `ComparisonSlideLayout`, `SlideLayoutShell`) kèm các vùng Slot mẫu (`left 60% / right 40%`, `Ô 1–6`, `primary 70% / secondary 30%`, `Phương án A/B`, `kicker/title/subtitle/children/footer`).
  - Đặt tiêu đề tiếng Việt riêng cho cả 5 mục (`Bố cục chia đôi 2 cột`, `Bố cục lưới đa ô`, `Bố cục trọng tâm & lề ghi chú`, `Bố cục so sánh đối chiếu`, `Vỏ khung Slide chuẩn`).
  - `npx.cmd tsc --noEmit` tại `slidekit-studio`: **0 lỗi (PASS)**.

### Giai đoạn 2 — Live Preview & Chuẩn hóa nhãn trên **MDX-Book** (`mdx-book-studio`) ✅
- [x] **2.1** Trong [BookStudioApp.tsx](../../js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx):
  - Bổ sung nhánh `componentSlot === 'layouts'` trong `renderStage` dựng **Live Preview thật** bằng chính 5 component (`SplitBlockLayout`, `GridBlockLayout`, `FocusBlockLayout`, `ComparisonBlockLayout`, `BookSectionShell`) kèm vùng Slot mẫu trực quan.
  - Đổi badge `categoryLabel` từ `'layouts'` → **`'Layouts'`** (cùng `'Compute'`, `'Core'`).
  - Đặt tiêu đề tiếng Việt riêng cho cả 5 mục (`Bố cục chia đôi 2 cột`, `Bố cục lưới đa ô`, `Bố cục trọng tâm & lề ghi chú`, `Bố cục so sánh đối chiếu`, `Vỏ khung Section sách chuẩn`).
  - Sửa lỗi thừa thuộc tính `devOnly` trên `componentSlots`; `npx.cmd tsc --noEmit` tại `mdx-book-studio`: **0 lỗi (PASS)**.

### Giai đoạn 3 — Chuẩn hóa `Layouts` & Sửa lỗi đè chữ `VideoStageLayout` trên **Remotion** (`remotion-studio`) ✅
- [x] **3.1** Trong [App.tsx](../../js-interface-packages/remotion-studio/src/App.tsx):
  - Đồng bộ số đếm động `Layouts (Khung bố cục)` trên sidebar từ `5` → `SHOWCASE_ITEMS.filter(it => it.libraryId === 'general').length` (**`14`**).
  - Thay thanh lọc 3 dòng `<FilterRibbon>` cũ bằng **`StudioFilterRibbon` 2 hàng gọn** (chip `Tất cả`, `Core Layouts`, `Frames & HUD` + `Stage | Grid | List` + ô tìm kiếm `Tìm tên Layout...`).
  - Đổi `title` từng thẻ sang `it.name` (bỏ lặp `"Khung Bố cục Đa vùng"` / `"Sân khấu & Tỷ lệ Màn hình"`).
  - Phân loại `syncTier` chính xác: `synced-100` cho `Core Layouts` (`VideoStageLayout`, `SplitFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`, `VideoFrame`), `studio-native` cho nhóm `Frames & HUD` → tự động hiện hàng `Phân loại đồng bộ:` giống SlideKit & MDX-Book.
- [x] **3.2** Trong [registry.tsx](../../js-interface-packages/remotion-studio/src/app/showcase/registry.tsx#L990-L995): bổ sung `paddingTop: 52, paddingLeft: 12` cho `StageInfoBadge` để badge xanh `broadcast-title · landscape (1920x1080)` không còn nằm đè lên tiêu đề `"VideoStageLayout & Safe-Area Context"`.
- [x] `npx.cmd tsc --noEmit` tại `remotion-studio`: **0 lỗi (PASS)**.

### Giai đoạn 4 — Build, Kiểm định & Hậu kiểm 6 ảnh `1440×900` ✅
- [x] **4.1** Chạy `tsc --noEmit` 3/3 studio (0 lỗi) và `npm.cmd run verify:ecosystem:browser` (**16/16 PASS**).
- [x] **4.2** Chụp mới **6/6 ảnh thực tế `1440×900`**, mở trực tiếp bằng `read_file` xác nhận cả 6/6 đạt **10/10** (Live Preview thật trên SlideKit/MDX-Book, `StudioFilterRibbon` + `14` + `Phân loại đồng bộ:` trên Remotion, hết hoàn toàn đè chữ `VideoStageLayout`), và tắt sạch 3 dev server tạm.
- [x] **4.3** Lưu báo cáo hậu kiểm [rev-085](../reviews/rev-085_2026-12-20_hau-kiem-anh-chup-thuc-te-layouts-plan-069.md), đánh dấu hoàn thành trong `plan-069` và đồng bộ [docs/plans/README.md](README.md).

## 3. Rủi ro & lưu ý

- Không tự ý thay đổi cấu trúc thư mục `src/lib/layouts/` (khóa bởi CI Mục 7).
- Nhớ tắt sạch dev server tạm nếu khởi động để chụp ảnh, tránh gây `vite:command-lock` cho `npm.cmd run portal`.
- Không commit / push.
