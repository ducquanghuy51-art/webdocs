# Đánh giá & đề xuất giao diện `Components → Layouts` trên 3 studio

- **Ngày đánh giá:** 2026-12-20
- **Loại:** Đánh giá trực quan từ ảnh chụp thực tế `1440×900` + đề xuất chuẩn hóa giao diện thống nhất
- **Tiền nhiệm (Trước đó):** [rev-083_2026-12-20_hau-kiem-anh-chup-thuc-te-primitives-plan-068.md](file:///d:/webdocs/docs/reviews/rev-083_2026-12-20_hau-kiem-anh-chup-thuc-te-primitives-plan-068.md) · [plan-068](file:///d:/webdocs/docs/plans/plan-068_2026-12-20_thong-nhat-giao-dien-primitives-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** Chờ chủ dự án duyệt để lập `plan-069`

> [!NOTE]
> Toàn bộ nhận định dưới đây được kiểm chứng trực tiếp bằng `read_file` trên đủ **6/6 ảnh chụp thực tế `1440×900`** (`http://localhost:3100`, `:3101`, `:3102`). 3 dev server tạm dùng để chụp đã được tắt ngay sau khi chụp xong.

## 1. Bộ ảnh chụp kiểm chứng (`1440×900`)

| Studio | Màn hình | Ảnh chụp |
| :--- | :--- | :--- |
| Remotion (`:3100`) | Layouts Gallery | [step_16_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/418e0b22-dd17-4186-9907-146899ea8e8e/browser_sandbox/screenshots/step_16_shot_1.png) |
| Remotion (`:3100`) | Detail `VideoStageLayout` | [step_16_shot_2.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/418e0b22-dd17-4186-9907-146899ea8e8e/browser_sandbox/screenshots/step_16_shot_2.png) |
| SlideKit (`:3101`) | Layouts Gallery | [step_20_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/418e0b22-dd17-4186-9907-146899ea8e8e/browser_sandbox/screenshots/step_20_shot_1.png) |
| SlideKit (`:3101`) | Detail `SplitSlideLayout` | [step_22_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/418e0b22-dd17-4186-9907-146899ea8e8e/browser_sandbox/screenshots/step_22_shot_1.png) |
| MDX-Book (`:3102`) | Layouts Gallery | [step_24_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/418e0b22-dd17-4186-9907-146899ea8e8e/browser_sandbox/screenshots/step_24_shot_1.png) |
| MDX-Book (`:3102`) | Detail `SplitBlockLayout` | [step_26_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/418e0b22-dd17-4186-9907-146899ea8e8e/browser_sandbox/screenshots/step_26_shot_1.png) |

## 2. Đánh giá chi tiết từng studio

### 2.1. So sánh Gallery `Components → Layouts`

| Hạng mục | Remotion (`:3100`) | SlideKit (`:3101`) | MDX-Book (`:3102`) |
| :--- | :--- | :--- | :--- |
| Số đếm sidebar vs thực tế | **Lệch nghiêm trọng:** Sidebar ghi **`5`**, nhưng thực tế hiển thị **`14`** mục (bấm vào Detail hiện `← Danh sách (14)`) do vẫn dùng `<FilterRibbon>` lọc nhóm `Layouts & Stages` | Khớp **`5 / 5`**: `SplitSlideLayout`, `GridSlideLayout`, `FocusSlideLayout`, `ComparisonSlideLayout`, `SlideLayoutShell` | Khớp **`5 / 5`**: `SplitBlockLayout`, `GridBlockLayout`, `FocusBlockLayout`, `ComparisonBlockLayout`, `BookSectionShell` |
| Thanh filter | **Vẫn dùng thanh lọc 3 dòng cũ** (`<FilterRibbon>` lặp tab sidebar: `Core / Primitives / Layouts & Stages / Templates / Math...`), **chưa chuyển sang `StudioFilterRibbon`** | Gọn, không có filter thừa (do chỉ 5 thẻ) | Gọn, không có filter thừa (do chỉ 5 thẻ) |
| Tiêu đề & mô tả thẻ | **Lặp tiêu đề nhóm:** `"Sân khấu & Tỷ lệ Màn hình"` (×2), `"Khung Bố cục Đa vùng"` (×5), `"HUD & Nhãn Điều hướng"` (×2); mô tả tiếng Anh | Tiếng Việt rõ ràng, nhưng tiêu đề lặp lại tên `SplitSlideLayout` | Tiếng Việt rõ ràng, nhưng tiêu đề lặp lại tên `SplitBlockLayout` |
| Badge | `Layouts & Stages`, `General Presentation` | `Layouts` (viết hoa đẹp) | `layouts` (viết thường) |
| Đồng bộ `syncTier` | Toàn bộ hiện `Đồng bộ 100%` (kể cả `VideoLowerThird`, `VideoStepBadge` vốn đặc thù video!) | Toàn bộ `Đồng bộ 100%` | Toàn bộ `Đồng bộ 100%` |

### 2.2. So sánh Detail / Stage (`Layouts`)

| Hạng mục | Remotion (`VideoStageLayout`) | SlideKit (`SplitSlideLayout`) | MDX-Book (`SplitBlockLayout`) |
| :--- | :--- | :--- | :--- |
| Breadcrumb | `Remotion Studio / Components / Layouts / VideoSta...` (cắt tên) | `SlideKit Studio / Components / Layouts / SplitSlideLayout` (đủ tên) | `MDX-Book Studio / Components / Layouts / SplitBlock...` (cắt nhẹ) |
| **Live Preview trong Stage** | **Có `<Player>` thật** (vẽ khung nét đứt safe-area trực quan) | **Không có preview!** Chỉ hiện khung trắng lặp lại tên + mô tả text | **Không có preview!** Chỉ hiện khung trắng lặp lại tên + mô tả text |
| Lỗi thị giác cụ thể | **Đè chữ trong `<Player>`:** nhãn xanh nhỏ `broadcast-title · landscape (1920x1080)` **nằm đè thẳng lên dòng tiêu đề trắng** `"VideoStageLayout & Safe-Area Context"` | Không lỗi layout, nhưng stage trống nghèo nàn | Không lỗi layout, nhưng stage trống nghèo nàn |
| Sub-bar | Gọn 1 dòng (`← Danh sách (14)`, `VideoStageLayout`, `Layouts & Stages`, `Đồng bộ 100%`, `Player`, `‹ Prev Next ›`, `Copy Snippet`, `Inspector`) | Gọn 1 dòng sạch | Gọn 1 dòng sạch |

## 3. Điểm mạnh cần giữ lại từ mỗi studio

- **Từ Remotion:** **Live preview trực quan thật** cho từng khung bố cục (có lưới nét đứt / tỷ lệ vùng / safe-area) thay vì chỉ mô tả bằng chữ.
- **Từ SlideKit & MDX-Book:** Danh sách **5 khung bố cục chuẩn gọn gàng** (`Split`, `Grid`, `Focus`, `Comparison`, `Shell`), mô tả tiếng Việt ngắn gọn, rõ mục đích sử dụng.

## 4. Đề xuất chuẩn hóa thống nhất `Components → Layouts` (`plan-069`)

1. **Dựng Live Preview trực quan cho đủ 5 Layouts của SlideKit & MDX-Book** (không còn thẻ chữ rỗng!):
   - `Split*Layout`: chia 2 cột trực quan (ví dụ 60/40 với vùng `Slot Trái (Minh họa)` / `Slot Phải (Nội dung)`).
   - `Grid*Layout`: lưới 2×2 / 3 cột thẻ Bento mẫu.
   - `Focus*Layout`: vùng trọng tâm 70% + cột ghi chú lề (marginalia) 30%.
   - `Comparison*Layout`: 2–3 cột so sánh đối chiếu song song có badge tiêu đề.
   - `*LayoutShell` / `BookSectionShell`: khung trang chuẩn kèm header/body/footer nét đứt.
2. **Dọn sạch Remotion `Layouts`:**
   - Thay thanh lọc 3 dòng `<FilterRibbon>` cũ bằng **`StudioFilterRibbon` gọn 1 dòng** (chip `Tất cả / Core Layouts / Frames / HUD` + `Stage | Grid | List` + ô tìm kiếm), đồng bộ số đếm sidebar với danh sách thực (**`14`** hoặc tách đúng **5** `Core Layouts` + **9** `Video Stages/HUD`).
   - Đổi `title` từng thẻ sang **tên riêng** (bỏ lặp `"Khung Bố cục Đa vùng"`).
   - **Sửa lỗi đè chữ** trong preview `VideoStageLayout` (tách nhãn `broadcast-title · landscape (1920x1080)` ra khỏi tiêu đề `"VideoStageLayout & Safe-Area Context"`).
   - Rà lại `syncTier`: đánh dấu `Đặc thù Studio` cho `VideoLowerThird`, `VideoStepBadge`... thay vì gắn nhầm `Đồng bộ 100%`.
3. **Đồng bộ nhãn & tiêu đề tiếng Việt trên SlideKit & MDX-Book:**
   - Đổi badge `layouts` → **`Layouts`** ở MDX-Book.
   - Đặt tiêu đề tiếng Việt riêng (ví dụ `SplitSlideLayout` → `"Bố cục chia đôi 2 cột"`, thay vì lặp lại tên biến).

## 5. Cần chủ dự án xác nhận trước khi lập `plan-069`

1. Đồng ý bổ sung **Live Preview trực quan (dùng chính component Layout thật + vùng Slot mẫu)** cho cả **5 Layouts** trên **SlideKit** và **MDX-Book**?
2. Trên **Remotion**, đồng ý **cập nhật số đếm sidebar khớp đúng `14`** và tách chip `Core Layouts (5)` / `Frames & HUD (9)` (gắn `Đặc thù Studio` cho phần HUD riêng của video)?
3. Đồng ý gộp luôn việc sửa lỗi **đè chữ trong preview `VideoStageLayout`** vào `plan-069`?
