# 04. Thư viện Đa mục đích — `@lib/general`

Thư viện phục vụ các thành phần trình bày, kể chuyện, giải thích khái niệm tổng quát (không gắn với toán học), ưu tiên **inline style thuần**, tích hợp `StageContext` đa tỷ lệ (`16:9` / `1:1` / `9:16`) và chủ đề động qua `useVideoTheme()`.

## Danh sách file trong `src/libs/general/`

```text
src/libs/general/
├── layoutMath.ts       # [L1] Nhân toán thuần (0 React): aspect-aware typeScale, optical center lift, Split/Bento layout metrics
├── TitleCard.tsx       # [L1 v2] Màn hình mở đầu / chuyển chương (5 variants, eyebrow/chapterNumber/meta, BackdropStage, ReactNode/LaTeX)
├── SplitFrame.tsx      # [L1 v2] Bố cục chia ngăn 2 cột (header/footer, divider, paneSurface, portraitRatio, swapOnPortrait, animatePanes)
├── SlideFrame.tsx      # [L2] Khung slide thuyết trình chuẩn studio (header/step/kicker/counter, BackdropStage, SafeAreaBox, progressBar)
├── BentoGridFrame.tsx  # [L2] Lưới mô-đun Bento bất đối xứng (colSpan/rowSpan, card/glass/muted/outline, auto portrait reflow)
├── ComparisonFrame.tsx # [L3] Khung đối chiếu 2–3 cột song song (semantic badges, cầu nối VS/→/≠ tự đổi hướng 9:16)
├── FocusInsetFrame.tsx # [L3] Khung tiêu điểm chính–phụ (marginalia 70/30 hoặc Picture-in-Picture nổi góc tôn trọng safeInsets)
├── CalloutBox.tsx      # Khung nhấn mạnh ý chính / định nghĩa
├── LowerThird.tsx      # Nhãn tiêu đề phụ góc dưới màn hình
└── StepBadge.tsx       # Nhãn đánh số bước (1, 2, 3...) với spring
```

## Đặc tả Thành phần

### 0. `layoutMath.ts` (Pure Math Kernel — L1)
- `computeLayoutScale({ width, height, orientation? })`: Tách biệt `geoScale`, `widthScale`, `areaScale`, `typeScale` và `uiScale`; trên khung dọc `9:16` (`1080×1920`), `typeScale = 0.78` giúp cỡ chữ tiêu đề đạt `~75px` (`>= 60px`) thay vì bị thu nhỏ `47px`.
- `computeTitleMeasurePx(usableWidth, orientation)` & `computeOpticalCenterOffsetPx(usableHeight)`: Khóa độ rộng dòng văn bản (`44–66ch`) và nâng tâm quang học nhẹ `~2.5%` chiều cao khả dụng.
- `computeSplitLayoutMetrics(...)`: Tính toán hướng `row`/`column`, `verticalSizing` (`'intrinsic'` vs `'weighted'`), `paneOrder` (`swapOnPortrait`), và `paneWidths`.
- `resolveBentoGridLayout(...)`: Tính toán lưới mô-đun đa tỷ lệ (`landscape` → `square` → `portrait`).

### 1. `TitleCard` (v2 — L1)
- **Props chính**: `title: ReactNode`, `subtitle?: ReactNode`, `eyebrow?: ReactNode`, `chapterNumber?: string | number`, `meta?: ReactNode`, `variant?: 'centered' | 'editorial' | 'chapter' | 'split-hero' | 'glass-card'`, `align?: 'center' | 'left'`, `motionPreset?: 'spring-slide' | 'masked-rise' | 'kinetic'`, `showAccentRule?: boolean`, `backdropPreset?: BackdropStagePreset`, `backdropQuietCenter?: BackdropQuietLevel`, `fadeInFrames?: number`, `outFrames?: number`, `fadeOutEndFrames?: number`, `totalFrames?: number`, `delayFrames?: number`, `delaySec?: number`, `accentColor?: string`, `respectSafeArea?: boolean`.
- **Cơ chế**: Dùng `computeLayoutScale` + `computeOpticalCenterOffsetPx` + `BackdropStage`/`GlassSurface` từ `@lib/core`, bảo toàn tương thích ngược 100% với các lời gọi cũ (`title: string`, `fadeOutEndFrames`).

### 2. `SplitFrame` (v2 — L1)
- **Props chính**: `left: ReactNode`, `right: ReactNode`, `header?: ReactNode`, `footer?: ReactNode`, `ratio?: [number, number]` (`[1.3, 1]`), `portraitRatio?: [number, number]`, `gap?: number`, `padding?: number`, `direction?: 'row' | 'column'`, `swapOnPortrait?: boolean`, `divider?: 'none' | 'hairline' | 'gradient'`, `paneSurface?: 'none' | 'subtle' | 'card' | 'glass'`, `verticalAlign?: 'center' | 'start' | 'stretch'`, `leftAlign`, `rightAlign`, `animatePanes?: boolean`, `staggerFrames?: number`, `respectSafeArea?: boolean`, `accentColor?: string`.
- **Cơ chế**: Đọc `useStageContext()` qua `computeSplitLayoutMetrics`; khi chuyển sang xếp dọc `9:16` mà không truyền `portraitRatio`, dùng `flex: '0 0 auto'` (`intrinsic`) để đồ thị SVG và text không bị ép hoặc giãn khoảng trắng thừa.

### 3. `SlideFrame` (L2)
- **Props chính**: `kicker?: ReactNode`, `title?: ReactNode`, `subtitle?: ReactNode`, `step?: string | number`, `slideNumber?: number`, `totalSlides?: number`, `showProgressBar?: boolean`, `headerRight?: ReactNode`, `footerLeft?: ReactNode`, `footerRight?: ReactNode`, `backdropPreset?: BackdropStagePreset`, `backdropQuietCenter?: BackdropQuietLevel`, `contentAlign?: 'center' | 'start' | 'stretch'`, `gap?: number`, `padding?: number`, `accentColor?: string`, `respectSafeArea?: boolean`, `animateHeader?: boolean`, `children: ReactNode`.
- **Cơ chế**: Khung slide thuyết trình hoàn chỉnh gồm tầng nền `BackdropStage`, vùng an toàn `SafeAreaBox`, header có số bước + bộ đếm `slideNumber / totalSlides`, vùng thân `flex: 1, minHeight: 0` và thanh tiến độ đáy.

### 4. `BentoGridFrame` (L2)
- **Props chính**: `items: BentoItem[]` (`id`, `title`, `eyebrow`, `badge`, `content`, `footer`, `colSpan`, `rowSpan`, `accentColor`, `surface`), `header?: ReactNode`, `columns?: number` (`3`), `portraitColumns?: 1 | 2` (`1`), `gap?: number`, `padding?: number`, `defaultSurface?: 'card' | 'glass' | 'muted' | 'outline'`, `animateItems?: boolean`, `staggerFrames?: number`, `maxStaggerWindowFrames?: number`, `respectSafeArea?: boolean`.
- **Cơ chế**: Dùng CSS Grid kết hợp `resolveBentoGridLayout()` tự thu gọn từ `3–4` cột trên `16:9` xuống tối đa `2` cột trên `1:1` và `1` cột (`repeat(1, minmax(0, 1fr))`) trên `9:16`, xuất hiện nối tiếp bằng `ScalePop`.

### 5. `ComparisonFrame` (L3)
- **Props chính**: `columns: ComparisonColumn[]` (`id`, `title`, `badge`, `tone`, `accentColor`, `content`, `summary`), `header?: ReactNode`, `footer?: ReactNode`, `connector?: 'vs' | 'arrow' | 'neq' | 'line' | 'none'`, `surface?: 'card' | 'glass' | 'subtle'`, `gap?: number`, `padding?: number`, `animateColumns?: boolean`, `staggerFrames?: number`, `respectSafeArea?: boolean`.
- **Cơ chế**: Đối chiếu 2–3 phương pháp, công thức hoặc trước/sau với tông màu ngữ nghĩa đọc từ `theme.colors`, tự chuyển từ xếp ngang (`→`) sang xếp dọc (`↓`) trên `9:16`.

### 6. `FocusInsetFrame` (L3)
- **Props chính**: `primary: ReactNode`, `inset: ReactNode`, `mode?: 'marginalia' | 'pip'`, `marginaliaSide?: 'left' | 'right'`, `marginaliaRatio?: number` (`0.30`), `pipCorner?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'`, `pipWidthPct?: number`, `pipMarginPx?: number` (`28`), `insetSurface?: 'glass' | 'card' | 'subtle'`, `insetTitle?: ReactNode`, `header?: ReactNode`, `respectSafeArea?: boolean` (`true`).
- **Cơ chế**: Chế độ `'marginalia'` chia vùng chính–lề `70/30` (trượt xuống dưới ở `9:16`); chế độ `'pip'` giữ sân khấu chính 100% kèm thẻ nổi `GlassSurface` cộng chính xác `stage.safeInsets` (né thanh mô tả TikTok/Shorts ở `social-vertical`).

### 7. `CalloutBox`
- **Props**: `label?: string`, `children: React.ReactNode`, `accentColor?: string`, `delayFrames?: number`, `delaySec?: number`.
- **Cơ chế**: Đọc `theme.layout` (`radiusMd`, `strokeBold`, `panelPadding`) và xuất hiện bằng `ClipWipe` + `Fade`.

### 8. `LowerThird`
- **Props**: `heading: string`, `subheading?: string`, `position?: 'bottom-left' | 'bottom-right'`, `delaySec?: number`.
- **Cơ chế**: Neo ở lớp `stage.zLayers.hud`, tôn trọng `stage.safeInsets` và dùng `theme.layout.radiusMd`.
