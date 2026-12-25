# Kế hoạch triển khai: Tái cấu trúc `core/stage` và `general` theo kích cỡ màn hình & nền tảng

- **Tài liệu thiết kế tham chiếu:** [screen-size-and-platform-architecture.md](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/docs/design/screen-size-and-platform-architecture.md)
- **Mục tiêu:** Chuẩn hóa cấu hình đa màn hình (`16:9` YouTube/Facebook Video, `9:16` TikTok/Shorts/Reels, `4:5` & `1:1` Feed) mà **không nhân bản code trong `core/`** và **không làm gãy bất kỳ import `@lib/core`, `@lib/general` hiện tại nào**.

---

## Giai đoạn 1: Chuẩn hóa `platformProfiles.ts` trong `src/libs/core/stage/`

### 1.1. Tạo `src/libs/core/stage/platformProfiles.ts`
Định nghĩa kiểu và bảng cấu hình chuẩn `PLATFORM_PROFILES`:
- `PlatformProfileId`:
  - `'youtube-16x9'` (`1920×1080`, `fps: 30`, `orientation: 'landscape'`, `safeArea: 'broadcast-action'`)
  - `'facebook-video-16x9'` (`1920×1080`, `fps: 30`, `orientation: 'landscape'`, `safeArea: 'broadcast-action'`)
  - `'tiktok-9x16'` (`1080×1920`, `fps: 30`, `orientation: 'portrait'`, `safeArea: 'social-vertical'`)
  - `'youtube-shorts-9x16'` (`1080×1920`, `fps: 30`, `orientation: 'portrait'`, `safeArea: 'social-vertical'`)
  - `'facebook-reels-9x16'` (`1080×1920`, `fps: 30`, `orientation: 'portrait'`, `safeArea: 'social-vertical'`)
  - `'facebook-feed-4x5'` (`1080×1350`, `fps: 30`, `orientation: 'portrait'`, `safeArea: 'broadcast-action'`)
  - `'square-1x1'` (`1080×1080`, `fps: 30`, `orientation: 'square'`, `safeArea: 'broadcast-action'`)
- Mỗi profile chứa:
  - `width`, `height`, `fps`, `aspectLabel` (`'16:9' | '9:16' | '4:5' | '1:1'`)
  - `safeArea`: `StageSafeAreaPreset`
  - `safeInsets`: tính qua `computeStageSafeInsets(width, height, safeArea)`
  - `recommendedMaxStepsPerScene`: gợi ý số bước `StepDerivation` tối đa mỗi cảnh (ví dụ `4–5` cho 16:9, `2–3` cho 9:16).
- Hàm helper `getPlatformProfile(id: PlatformProfileId)` và `resolvePlatformSafeArea(profileId)`.

### 1.2. Cập nhật `StageLayout.tsx` & export
- Cho phép `<StageLayout platform="tiktok-9x16">` (tùy chọn bên cạnh `safeArea`), tự suy ra `safeArea` từ profile nếu không truyền `safeArea` tường minh.
- Export `PLATFORM_PROFILES`, `getPlatformProfile`, `type PlatformProfile`, `type PlatformProfileId` từ `src/libs/core/stage/index.ts` và `src/libs/core/index.ts`.

---

## Giai đoạn 2: Tái cấu trúc `src/libs/general/` thành 3 lớp (`frames/`, `overlays/`, `platforms/`)

### 2.1. Di chuyển & phân nhóm module hiện có (giữ nguyên `layoutMath.ts` ở gốc `general/`)
```text
src/libs/general/
├── frames/
│   ├── BentoGridFrame.tsx
│   ├── ComparisonFrame.tsx
│   ├── FocusInsetFrame.tsx
│   ├── SlideFrame.tsx
│   ├── SplitFrame.tsx
│   └── index.ts
├── overlays/
│   ├── CalloutBox.tsx
│   ├── LowerThird.tsx
│   ├── StepBadge.tsx
│   ├── TitleCard.tsx
│   └── index.ts
├── platforms/
│   ├── YoutubeLandscapeStage.tsx
│   ├── VerticalShortStage.tsx
│   ├── SocialFeedStage.tsx
│   └── index.ts
├── layoutMath.ts
└── index.ts
```
- **Lưu ý đường dẫn:** Cập nhật import `./layoutMath` thành `../layoutMath` trong các file thuộc `frames/` và `overlays/`.
- **Giữ tương thích ngược 100%:** `src/libs/general/index.ts` re-export toàn bộ component từ `./frames`, `./overlays`, `./platforms` và `./layoutMath` nên không có file nào bên ngoài (`src/examples/`, `src/showcase/`) bị gãy import.

### 2.2. Xây dựng 3 wrapper nền tảng trong `src/libs/general/platforms/`
1. **`YoutubeLandscapeStage.tsx`** (cho YouTube / Facebook Video 16:9):
   - Bọc `StageLayout` với `platform="youtube-16x9"` (`safeArea="broadcast-action"`).
   - Hỗ trợ optional header/lower-third slot.
2. **`VerticalShortStage.tsx`** (cho TikTok / YouTube Shorts / Facebook Reels 9:16):
   - Bọc `StageLayout` với `platform="tiktok-9x16"` (`safeArea="social-vertical"` — tự né 12% trên, 15% phải, 28% dưới, 5% trái).
   - Cung cấp optional `hookBanner` ở vùng trên (bên dưới top safe-area) cho câu dẫn ngắn 3 giây đầu.
3. **`SocialFeedStage.tsx`** (cho Facebook Feed 4:5 & Square 1:1):
   - Bọc `StageLayout` với `platform="facebook-feed-4x5"` hoặc `"square-1x1"`.

### 2.3. Nâng cấp hành vi `respectSafeArea` mặc định trên `frames/`
- Trong `SplitFrame.tsx`, `ComparisonFrame.tsx`, `BentoGridFrame.tsx`, `FocusInsetFrame.tsx`, `SlideFrame.tsx`:
  - Thay vì mặc định `respectSafeArea = false` cố định, chuyển thành:
    `const effectiveRespectSafeArea = respectSafeArea ?? stage.safeArea !== 'none';`
  - Nhờ vậy, khi nằm trong `VerticalShortStage` (hoặc `StageLayout` có `safeArea="social-vertical"`), mọi frame tự động né HUD của TikTok/Shorts/Reels mà không cần lặp lại prop; còn ở `StageLayout` mặc định `safeArea="none"`, hành vi cũ được bảo toàn 100%.

---

## Giai đoạn 3: Đăng ký Showcase, Ví dụ minh họa & Kiểm thử

### 3.1. Thêm unit test cho `platformProfiles` & `platforms/`
- Tạo `src/libs/__tests__/platformProfiles.test.tsx`:
  - Kiểm tra tọa độ & `safeInsets` của toàn bộ `PLATFORM_PROFILES` (`tiktok-9x16` phải có `bottom >= 0.25 * height` và `right >= 0.12 * width`).
  - Kiểm tra `SplitFrame` bên trong `VerticalShortStage` tự động bật `effectiveRespectSafeArea` và `direction = 'column'`.
  - Kiểm tra `YoutubeLandscapeStage` giữ `direction = 'row'` và `broadcast-action`.

### 3.2. Cập nhật Showcase (`src/showcase/registry.tsx` & `subgroups.ts`)
- Đăng ký `YoutubeLandscapeStage`, `VerticalShortStage`, `SocialFeedStage` vào nhóm `@lib/general` (cập nhật `SHOWCASE_ITEMS.length` trong `src/showcase/subgroups.test.ts`).
- Tạo 1 ví dụ mẫu 9:16 (`VerticalShortStage` + `SplitFrame` dọc) minh họa cách tái sử dụng component toán `fastgeo` cho TikTok/Shorts/Reels.

---

## Giai đoạn 4: Xác minh chất lượng (Verification Gate)
Chạy tuần tự trong `Remotion-Components`:
1. `npm run lint` (`tsc --noEmit`) — đảm bảo 0 lỗi TypeScript sau khi di chuyển file trong `general/`.
2. `npm test` (`vitest run`) — toàn bộ test hiện có + test mới cho `platformProfiles` & `platforms/` pass 100%.
3. `npm run build` (`vite build`) — bundle production thành công.
4. `npm run build:libs` — kiểm tra build các workspace library (`@lib/core`, `@lib/general`) không lỗi.
