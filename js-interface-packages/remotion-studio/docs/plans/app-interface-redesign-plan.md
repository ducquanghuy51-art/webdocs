# Kế hoạch thiết kế & phân nhóm mới cho App Interface (Showcase UI)

- **Phạm vi:** [src/App.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/App.tsx), [src/showcase/subgroups.ts](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/showcase/subgroups.ts), [src/showcase/registry.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/showcase/registry.tsx).
- **Quy mô hiện tại:** `259` mục Showcase (`8` nhóm thư viện, `40` subgroup), trong đó riêng `Examples` đã tăng lên hơn `90` ví dụ trải từ THCS → THPT → HSG → Olympiad → Giải tích/Xác suất.

---

## 1. Vấn đề của App Interface hiện tại

1. **Sidebar quá tải khi gộp chung Component (`@lib/*`) và Examples (`src/examples/`):**
   - Nhóm `Examples` hiện có `11` subgroup (riêng Hình học THCS 17 mục, THPT 16 mục, HSG 18 mục, Olympiad 24 mục). Việc hiển thị tất cả thành danh sách phẳng ở sidebar bên trái khiến người dùng phải cuộn rất dài để chuyển qua lại giữa các thư viện (`@lib/math`, `@lib/charts`, `@lib/general`).
2. **Chưa có chế độ xem tổng quan (Category Grid Gallery):**
   - Hiện tại muốn biết một nhóm như `General · Nền tảng & Tỷ lệ màn hình` hay `Math · Hình học fastgeo` có những gì, người dùng phải bấm từng mục một trên sidebar thay vì thấy **lưới thẻ (cards)** tóm tắt kèm badge tỷ lệ & API tương thích.
3. **Thiếu công cụ kiểm thử thị giác theo nền tảng (`TikTok / Shorts / Reels` vs `YouTube 16:9`):**
   - Thanh preview đã có chuyển `16:9 / 9:16 / 1:1`, nhưng chưa có nút bật/tắt **HUD Overlay giả lập** (vùng nút Like/Comment/Share 15% bên phải, caption 28% bên dưới, thanh tìm kiếm 12% bên trên của TikTok/Reels/Shorts) hoặc vẽ `Safe Area Guides` ngay trong Showcase.
4. **Chưa có thanh tìm kiếm & bộ lọc đa chiều:**
   - Chưa thể tìm nhanh theo tên định lý (`"Ptolemy"`, `"Morley"`, `"VariationTable"`), lọc theo thư viện tính toán (`fastgeo`, `fastcalc`, `faststats`, `fastgraph`), hoặc lọc riêng các ví dụ thuần `fast*` vs có `customBackendHelpers`.

---

## 2. Kiến trúc phân nhóm & điều hướng mới đề xuất

### 2.1. Tách 2 Không gian chính (Top Mode Switcher trên Header)
Thay vì nhồi mọi thứ vào một sidebar duy nhất, thanh Header trên cùng chia làm **2 chế độ rõ ràng** (cộng thêm thanh Search `Ctrl+K` / ô tìm kiếm tức thì):

1. **Tab `Components (@lib/*)`** — Trình diễn các thư viện component:
   - **Sân khấu & Nền tảng (`Core Stage` + `General Platforms`)**: `StageLayout`, `SafeAreaBox`, `YoutubeLandscapeStage`, `VerticalShortStage`, `SocialFeedStage`.
   - **Bố cục & Chú thích (`General Frames & Overlays`)**: `SplitFrame`, `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`, `SlideFrame`, `TitleCard`, `LowerThird`, `CalloutBox`, `StepBadge`.
   - **Lõi Chuyển động & Hiệu ứng (`Core Motion, Typography, Effects`)**: gom gọn 8 subgroup của `core` theo nhóm công dụng (`Typography`, `Transitions & Motion`, `Attention & Camera`, `Backdrops & Surfaces`).
   - **Chuyên ngành (`Math`, `Physics`, `Chemistry`, `Charts`, `Code`)**: giữ phân nhóm chức năng hiện có (`math-fastgeo`, `math-fastcalc`, v.v.).

2. **Tab `Examples & Bài giảng`** — Trung tâm trình diễn ví dụ theo **2 trục lọc**:
   - **Trục 1 — Cấp độ / Chuyên đề:**
     - `Giải tích & Đại số (FastCalc)` — gom `fastcalc`, `VariationTable`, `SignTable`, `TangentLine` thành sub-filter gọn.
     - `Hình học THCS` (17 ví dụ: 1.1, 1.2 & bản dọc 9:16)
     - `Hình học THPT` (16 ví dụ: 2.1, 2.2, 2.3)
     - `Hình học HSG` (18 ví dụ: 3.1, 3.2, 3.3 + `Simson`, `Euler`, `Miquel` ở nhóm kinh điển)
     - `Hình học Olympiad` (24 ví dụ: 4.1, 4.2, 4.3)
     - `Tổng hợp & Khác` (`FastCalc+FastGraph+FastStats`, `Xác suất`, `Tích phân`)
   - **Trục 2 — Filter Chips nhanh:**
     - Tỷ lệ: `Tất cả` | `16:9 YouTube` | `9:16 Shorts/TikTok`
     - Backend: `Tất cả` | `100% fast*` | `Có helper ngoài`

---

## 3. Nâng cấp khu vực trình diễn chính (Stage & Inspector)

### 3.1. Category Overview Grid (Khi chọn nhóm hoặc chưa chọn item cụ thể)
- Hiển thị lưới thẻ (2–3 cột) cho toàn bộ component/example trong nhóm đang chọn:
  - Tên, tóm tắt 1–2 dòng, thời lượng (`8s @ 30fps`), badge nền tảng (`16:9`, `9:16`, `Multi-Aspect`), badge thư viện (`fastgeo`, `fastcalc`, `100% fast*`).
  - Bấm vào thẻ để mở Live Preview chi tiết.

### 3.2. Preview Toolbar nâng cấp (`src/App.tsx`)
Giữ `Static React`, Theme switcher (`Dark / Light / Paper / Contrast`), `Code & Props`, `Replay`, và bổ sung:
- **Platform Preset Quick-Switch:** `16:9 YouTube` | `9:16 TikTok/Reels` | `4:5 Feed` | `1:1 Square`.
- **Toggle `HUD Overlay` (khi ở `9:16`):** phủ lớp bán trong suốt mô phỏng giao diện thật của TikTok/Shorts/Reels (top 12%, right 15% icon stack, bottom 28% caption) để kiểm tra trực quan xem chữ/đồ thị có bị che khuất không.

### 3.3. Ngăn kéo `Code & Props` & Inspector
- Giữ bảng `Hàm backend tự đặt ngoài thư viện fast*` đã triển khai.
- Thêm **Tab `Usage & API` / `Props` / `Scenes`** gọn gàng trong cùng inspector để giảm cuộn trang.

---

## 4. Lộ trình triển khai đề xuất (3 bước, không phá vỡ `subgroups.test.ts`)

1. **Bước 1 — Metadata & Filter Helpers (`src/showcase/catalogFilters.ts`):**
   - Thêm helper thuần (`filterShowcaseItems`, `groupExamplesByTrack`, `getPlatformBadges`) tính từ `SHOWCASE_ITEMS` hiện có mà không làm thay đổi cấu trúc bắt buộc của `subgroups.test.ts`.
   - Thêm `platformTags?: PlatformProfileId[]` (tùy chọn) vào `ShowcaseItem`.
2. **Bước 2 — Top Mode Switcher, Search & Overview Grid (`src/App.tsx`):**
   - Tách `Components` vs `Examples` trên Header, thêm ô tìm kiếm tức thì + chip lọc (`16:9 / 9:16`, `100% fast*`), và chế độ **Grid Overview** cho từng nhóm.
3. **Bước 3 — Platform Preview + Social HUD Overlay (`src/App.tsx`):**
   - Nâng cấp thanh Aspect Switcher hỗ trợ thêm `4:5` và nút bật/tắt `HUD Overlay` mô phỏng TikTok/Reels/Shorts trên khung Player.
4. **Kiểm tra:** `npm run lint`, `npm test`, `npm run build`.
