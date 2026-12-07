# Thảo luận kiến trúc: Tổ chức `core` và `general` theo kích cỡ màn hình & nền tảng ứng dụng

Tài liệu này phân tích hiện trạng thiết kế của `@lib/core` và `@lib/general` trong `Remotion-Components`, đánh giá mức độ phù hợp với từng loại màn hình (YouTube/Facebook Video ngang vs TikTok/YouTube Shorts/Facebook Reels dọc vs 1:1/4:5), và đề xuất phương án tái cấu trúc tối ưu.

---

## 1. Hiện trạng: Các thiết kế hiện tại phù hợp với màn hình nào?

### 1.1. Hệ quy chiếu mặc định hiện tại: **Màn hình ngang 16:9 (`1920×1080` — YouTube, Facebook Video, Slide bài giảng)**
- **`@lib/core/stage/StageLayout.tsx`**:
  - Tính `scaleFrom1080p` dựa trên chuẩn `1920×1080`.
  - Định nghĩa `StageOrientation = 'landscape' | 'portrait' | 'square'`.
- **`@lib/general/layoutMath.ts`**:
  - Các hệ số `geoScale`, `widthScale`, `areaScale` đều lấy `1920×1080` làm gốc (`1.0`).
- **Toàn bộ `src/Root.tsx` và `src/examples/`**:
  - Khai báo `width={1920} height={1080}` (16:9).
  - Các ví dụ dùng `SplitFrame` với `ratio={[1.2, 1]}` hoặc `[1.3, 1]` theo chiều ngang (`direction = 'row'`), đặt đồ thị/hình học bên trái và `StepDerivation` / công thức bên phải — đây là bố cục tối ưu cho **YouTube Video, Facebook Video ngang, và bài giảng Desktop**.

### 1.2. Nền tảng cho **Màn hình dọc 9:16 (`1080×1920` — TikTok, YouTube Shorts, Facebook Reels)** đã có sẵn nhưng chưa kích hoạt mặc định
Trong mã nguồn hiện tại đã có các cơ chế responsive khá bài bản cho màn hình dọc:
- **`StageLayout.tsx`** đã cài đặt sẵn preset `safeArea="social-vertical"` với vùng đệm né giao diện phủ của TikTok/Reels/Shorts:
  - `top: 12%` (né thanh tìm kiếm/tab phía trên)
  - `right: 15%` (né cụm nút Like, Comment, Share bên phải)
  - `bottom: 28%` (né mô tả video, tên kênh, nhạc nền phía dưới)
  - `left: 5%`
- **`layoutMath.ts`** đã tách `typeScale` và `uiScale` riêng theo `orientation` để chữ trên màn hình dọc `1080×1920` không bị thu nhỏ quá mức theo chiều ngang `1080px`.
- **`SplitFrame.tsx`** tự động chuyển sang xếp dọc (`direction = 'column'`) khi `orientation === 'portrait'`, hỗ trợ `portraitRatio`, `swapOnPortrait` và `respectSafeArea`.
- **`BentoGridFrame.tsx`** hỗ trợ `portraitColumns?: 1 | 2`.

**Khoảng trống hiện tại:**
1. `StageLayout` mặc định `safeArea = 'none'`, còn `SplitFrame`, `ComparisonFrame` mặc định `respectSafeArea = false`. Khi chuyển tỷ lệ sang `9:16`, nội dung vẫn có nguy cơ bị che bởi UI của TikTok/Reels/Shorts nếu tác giả quên bật `safeArea="social-vertical"` + `respectSafeArea`.
2. Trên màn hình dọc `9:16`, các ví dụ toán học dùng `SplitFrame` xếp dọc cần cân nhắc **diện tích hiển thị của `GeometryCanvas` / `CoordinatePlane`** (thường chỉ còn ~45–50% chiều cao sau khi trừ 40% safe-area trên+dưới và phần `StepDerivation`), nên nhiều bước chứng minh dài cần chia thành **Scene ngắn / Slide tuần tự** thay vì dồn hết lên 1 màn hình như YouTube 16:9.

---

## 2. Đánh giá ý tưởng: Có nên cấu trúc lại thư mục `core` và `general` theo kích cỡ màn hình?

### 2.1. Đối với `core/` — **Không nên tách thư mục theo kích cỡ màn hình**
Hiện tại `src/libs/core/` được chia rất sạch theo **chức năng kỹ thuật** (`kernel/`, `runtime/`, `timeline/`, `stage/`, `surfaces/`, `typography/`, `motion/`, `effects/`).
- Khoảng **90% code trong `core/` là bất biến theo kích cỡ màn hình** (theme, màu sắc, `useSafeFrame`, `Latex`, `AnimatedNumber`, `Fade`, `SpringSlide`, `GlassSurface`, `BackdropStage`...).
- Nếu tách `core/` thành `core/tiktok/`, `core/youtube/`, `core/square/`, code sẽ bị nhân bản hàng loạt, rất khó bảo trì và phá vỡ tính nhất quán của design system.
- **Khuyến nghị cho `core/`:** Giữ nguyên cấu trúc 8 module hiện tại, chỉ nâng cấp `core/stage/` bằng cách thêm file **`platformProfiles.ts`** (định nghĩa chuẩn kích thước, fps, safe-area inset và typography scale cho từng nền tảng: `youtube-16x9`, `tiktok-9x16`, `youtube-shorts-9x16`, `facebook-reels-9x16`, `facebook-feed-4x5`, `square-1x1`).

### 2.2. Đối với `general/` — **Nên tái cấu trúc nhẹ theo vai trò + bổ sung lớp `platforms/` (theo ứng dụng)**
Thay vì tách rời hoàn toàn các component hiện có, nên tổ chức `src/libs/general/` thành **3 nhóm rõ ràng**:

```text
src/libs/general/
├── frames/          # Các khung bố cục thích ứng (SplitFrame, BentoGridFrame, ComparisonFrame, FocusInsetFrame, SlideFrame)
├── overlays/        # Các thành phần phủ/nhấn (TitleCard, LowerThird, CalloutBox, StepBadge)
├── platforms/       # (MỚI) Các template/wrapper tối ưu riêng cho từng loại màn hình & ứng dụng
│   ├── YoutubeLandscapeStage.tsx   # 16:9 (1920×1080) · broadcast-action · tối ưu mật độ thông tin & multi-pane
│   ├── VerticalShortStage.tsx      # 9:16 (1080×1920) · social-vertical · tự né HUD TikTok/Reels/Shorts + hook banner
│   └── SocialFeedStage.tsx         # 1:1 (1080×1080) & 4:5 (1080×1350) · tối ưu Facebook/Instagram Feed
├── layoutMath.ts
└── index.ts
```

### 2.3. Tại sao lại có `layoutMath.ts` trong thiết kế tái cấu trúc?
`layoutMath.ts` (hiện đã tồn tại ở `src/libs/general/layoutMath.ts`) là **module toán học bố cục thuần túy (pure TypeScript, không phụ thuộc React/DOM/Remotion)** đóng vai trò "bộ não tính toán kích thước" dùng chung cho cả 3 nhóm `frames/`, `overlays/` và `platforms/`:

1. **Giải quyết bài toán scale chữ & khoảng cách giữa 16:9 và 9:16 (`computeLayoutScale`):**
   - Trên màn hình dọc `1080×1920`, chiều rộng chỉ bằng `56.25%` (`1080 / 1920`) so với `1920×1080`. Nếu scale tuyến tính theo `widthScale`, chữ trên TikTok/Shorts/Reels sẽ bị quá nhỏ. `layoutMath.ts` tách riêng `typeScale` và `uiScale` theo `orientation` để giữ chữ dễ đọc trên di động.
2. **Tính không gian khả dụng sau khi trừ Safe Area (`computeSplitLayoutMetrics`):**
   - Tính toán `usableWidth`, `usableHeight`, `paneWidths`, hướng xếp (`row` trên landscape vs `column` trên portrait) và thứ tự hiển thị (`swapOnPortrait`) cho `SplitFrame` sau khi cộng `safeInsets` của từng nền tảng.
3. **Co giãn lưới đa nền tảng (`resolveBentoGridLayout`):**
   - Chuyển đổi bố cục nhiều cột (`columns` trên 16:9) sang `portraitColumns` (`1 | 2` trên 9:16) cho `BentoGridFrame`.
4. **Cân chỉnh thị giác cho tiêu đề (`computeTitleMeasurePx`, `computeOpticalCenterOffsetPx`):**
   - Tính bề rộng dòng tiêu đề tối ưu và độ lệch tâm quang học cho `TitleCard` ở mọi tỷ lệ khung hình.
5. **Lý do giữ `layoutMath.ts` ở gốc `general/` (không đẩy vào `core/` hay chia nhỏ vào `platforms/`):**
   - **Không đưa vào `core/`:** Vì các hàm này gắn với cấu trúc của `SplitFrame`, `BentoGridFrame`, `TitleCard` thuộc tầng `general`, không phải primitive lõi.
   - **Không chia nhỏ vào `platforms/`:** Vì mọi nền tảng (`YoutubeLandscapeStage`, `VerticalShortStage`, `SocialFeedStage`) và `frames/` đều dùng chung một công thức nhất quán, đồng thời tách logic thuần giúp **unit test trực tiếp bằng Vitest** mà không cần render cây React.

---

## 3. Bảng đối chiếu thiết kế phù hợp theo từng nền tảng

| Nền tảng / Ứng dụng | Tỷ lệ & Kích thước | Đặc điểm UX & Safe Area | Component / Bố cục phù hợp nhất |
| :--- | :--- | :--- | :--- |
| **YouTube Video, Facebook Video ngang, Bài giảng Desktop** | `16:9` (`1920×1080`) | Không bị che HUD nhiều (`broadcast-action` 3.5%); người xem đọc được nhiều chữ và biểu đồ song song. | `SplitFrame` (ngang), `BentoGridFrame` (3–4 cột), `ComparisonFrame` (2–3 cột), `SlideFrame`, `LowerThird`. |
| **TikTok, YouTube Shorts, Facebook Reels** | `9:16` (`1080×1920`) | Bị che nặng ở dưới (28%), phải (15%), trên (12%). Thời lượng ngắn, chữ phải to (`fontSize` lớn), tập trung 1 ý chính mỗi cảnh. | `StageLayout` với `safeArea="social-vertical"` + `respectSafeArea`; `SplitFrame` (`direction="column"`, `swapOnPortrait`), `TitleCard` (`centered` / `glass-card`), `StepDerivation` rút gọn tối đa 2–3 bước/scene. |
| **Facebook Feed, Instagram Post** | `4:5` (`1080×1350`) hoặc `1:1` (`1080×1080`) | Ít bị che HUD hơn 9:16; tỷ lệ gần vuông nên chia 2 hàng hoặc 1 thẻ lớn trung tâm là đẹp nhất. | `FocusInsetFrame`, `ComparisonFrame` (2 cột gọn), `BentoGridFrame` (2 cột), `TitleCard`. |

---

## 4. Kết luận & Đề xuất bước đi thực tế
1. **Không chia nhỏ `core/` theo từng nền tảng** — giữ `core` làm lõi dùng chung, chỉ bổ sung `platformProfiles.ts` trong `core/stage/`.
2. **Tổ chức lại `general/` theo 3 lớp (`frames/`, `overlays/`, `platforms/`)** để vừa tái sử dụng toàn bộ `SplitFrame`, `ComparisonFrame`, `BentoGridFrame`..., vừa có điểm vào riêng (`YoutubeLandscapeStage`, `VerticalShortStage`, `SocialFeedStage`) tự động khóa đúng kích thước, `safeArea` và mật độ chữ cho từng ứng dụng (TikTok/Shorts/Reels vs YouTube/Facebook).
3. Nếu đồng ý với hướng này, ta có thể triển khai từng bước mà **không làm gãy import `@lib/general` hiện tại** (re-export đầy đủ từ `general/index.ts`).
