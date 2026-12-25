# Đánh giá Sự Tuân thủ `design-001` — GĐ 2: `primitives/` (42 tệp)

- **Ngày đánh giá:** 2026-12-17
- **Phạm vi:** Toàn bộ **42 tệp `.tsx`** trong `js-interface-packages/remotion-studio/src/lib/primitives/` (`typography/`: 13, `overlays/`: 7, `surfaces/`: 3, `effects/`: 17, `code/`: 1, `media/`: 1)
- **Tài liệu chuẩn:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) (tiêu chí T1–T7) · [plan-047](../plans/plan-047_2026-12-17_ra-soat-tuan-thu-design-001-tung-component-remotion.md)
- **Tiền nhiệm (Trước đó):** [rev-041](rev-041_2026-12-17_ra-soat-design-001-core-layouts-compute.md) *(GĐ 1: `core/`, `layouts/`, `compute/` — 27 tệp)*
- **Kế nhiệm (Tiếp theo):** [rev-043](rev-043_2026-12-17_ra-soat-design-001-video-va-28-templates.md) *(GĐ 3: `video/` — 45 tệp)*

---

## 1. Tóm tắt Kết quả (42 tệp)

| Nhóm thư mục | Tổng tệp | ✅ Đạt | 🔧 Refine | 🎨 Redesign | Tỷ lệ Đạt |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `primitives/typography/` | 13 | 10 | 3 | 0 | 76.9% |
| `primitives/overlays/` | 7 | 5 | 2 | 0 | 71.4% |
| `primitives/surfaces/` | 3 | 3 | 0 | 0 | 100% |
| `primitives/effects/` | 17 | 16 | 1 | 0 | 94.1% |
| `primitives/code/` | 1 | 1 | 0 | 0 | 100% |
| `primitives/media/` | 1 | 1 | 0 | 0 | 100% |
| **Tổng GĐ 2** | **42** | **36** | **6** | **0** | **85.7%** |

### Điểm nổi bật
- **Không có màu hiển thị hardcode:** Toàn bộ 42 tệp đều dùng `VideoTheme` tokens (`rgba(...)` tại `HighlighterSweep.tsx:121`, `SpotlightMask.tsx:386`, `ContourWaveBackdrop.tsx:51`, `LeaderCallout.tsx:639` chỉ là fallback sau `theme.effects.*` hoặc shadow; `GlassSurface.tsx:48` dùng `scaleColorAlpha` động).
- **Đồng bộ `tabular-nums`:** 3/3 component số động (`AnimatedNumber.tsx`, `ScientificNumber.tsx`, `TimecodeCounter.tsx`) đều áp dụng `tabular-nums`.
- **Tồn đọng chính (6 mục `🔧 Refine`):**
  - 2 component còn hardcode `boxShadow` (`FloatingNotice.tsx:98`, `SpeechBubble.tsx:94`), cần chuyển sang `theme.effects.elevationShadows.*`.
  - 4 component chưa đọc `useRenderCapabilities()` / `reducedMotion` / `quality="fast"` (`HighlighterSweep.tsx`, `KaraokeCaption.tsx`, `RotatingText.tsx`, `TimecodeCounter.tsx`), và `FloatingNotice.tsx` cần đọc thêm `StageContext.safeInsets` cho khung 9:16.

---

## 2. Bảng Đánh giá Chi tiết Theo Từng Tệp (42 tệp)

### 2.1. `primitives/typography/` (13 tệp)

| # | Tệp | Dòng | Đánh giá | Kỹ năng / Hướng xử lý | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 1 | `typography/AnimatedNumber.tsx` | 289 | ✅ Đạt | — | Tuân thủ `VideoTheme` và `tabular-nums`. |
| 2 | `typography/AnnotatedEquation.tsx` | 175 | ✅ Đạt | — | Tuân thủ tokens và cấu trúc chú thích công thức. |
| 3 | `typography/BulletRevealList.tsx` | 166 | ✅ Đạt | — | Tuân thủ `VideoTheme` và nhịp chuyển động. |
| 4 | `typography/EquationSweep.tsx` | 240 | ✅ Đạt | — | Tuân thủ tokens và hiệu ứng quét. |
| 5 | `typography/InlineEmphasisText.tsx` | 174 | ✅ Đạt | — | Tuân thủ `VideoTheme` cho nhấn mạnh nội tuyến. |
| 6 | `typography/KaraokeCaption.tsx` | 112 | 🔧 Refine | `harden` · `optimize` | Đọc `useRenderCapabilities()` để tắt `scale(1.06)` khi `reducedMotion` và tắt `textShadow` khi `quality="fast"`. |
| 7 | `typography/KineticText.tsx` | 473 | ✅ Đạt | — | Tuân thủ tokens và chuyển động chữ. |
| 8 | `typography/Latex.tsx` | 582 | ✅ Đạt | — | Tuân thủ `VideoTheme` cho hiển thị toán học. |
| 9 | `typography/RichMathText.tsx` | 180 | ✅ Đạt | — | Tuân thủ tokens và kết hợp văn bản–toán. |
| 10 | `typography/RotatingText.tsx` | 109 | 🔧 Refine | `harden` | Đọc `useRenderCapabilities()` để tắt `rotateX(75deg)` ở `preset="flip"` khi `reducedMotion === true`. |
| 11 | `typography/ScientificNumber.tsx` | 147 | ✅ Đạt | — | Tuân thủ `VideoTheme` và `tabular-nums`. |
| 12 | `typography/TimecodeCounter.tsx` | 148 | 🔧 Refine | `harden` | Đã có `tabular-nums`; cần bổ sung `useRenderCapabilities()` (`staticBehavior` / `reducedMotion`). |
| 13 | `typography/VideoTypography.tsx` | 169 | ✅ Đạt | — | Tuân thủ `VideoTheme` typography tokens. |

### 2.2. `primitives/overlays/` (7 tệp)

| # | Tệp | Dòng | Đánh giá | Kỹ năng / Hướng xử lý | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 14 | `overlays/CalloutBox.tsx` | 128 | ✅ Đạt | — | Tuân thủ `VideoTheme` và token khoảng đệm. |
| 15 | `overlays/FloatingNotice.tsx` | 136 | 🔧 Refine | `adapt` · `harden` · `design-system` | Thay `boxShadow` (`rgba(0,0,0,0.22)`) ở dòng 98 bằng `theme.effects.elevationShadows.lg`; đọc `StageContext.safeInsets` cho 9:16 và `reducedMotion`. |
| 16 | `overlays/SectionHeader.tsx` | 148 | ✅ Đạt | — | Tuân thủ `VideoTheme` và phân cấp tiêu đề. |
| 17 | `overlays/SpeechBubble.tsx` | 128 | 🔧 Refine | `design-system` | Thay `boxShadow` (`rgba(0,0,0,0.16)`) ở dòng 94 bằng `theme.effects.elevationShadows.md`. |
| 18 | `overlays/TitleCard.tsx` | 524 | ✅ Đạt | — | Tuân thủ `VideoTheme` và nhịp xuất hiện. |
| 19 | `overlays/TopicPillBar.tsx` | 98 | ✅ Đạt | — | Tuân thủ tokens và bố cục thanh chủ đề. |
| 20 | `overlays/calloutTone.tsx` | 145 | ✅ Đạt | — | Ánh xạ sắc thái từ `VideoTheme`. |

### 2.3. `primitives/surfaces/` (3 tệp)

| # | Tệp | Dòng | Đánh giá | Kỹ năng / Hướng xử lý | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 21 | `surfaces/GlassSurface.tsx` | 199 | ✅ Đạt | — | Dùng `scaleColorAlpha` động theo `VideoTheme`. |
| 22 | `surfaces/ShimmerSheen.tsx` | 190 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |
| 23 | `surfaces/TiltCard3D.tsx` | 228 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |

### 2.4. `primitives/effects/` (17 tệp)

| # | Tệp | Dòng | Đánh giá | Kỹ năng / Hướng xử lý | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 24 | `effects/atmosphere/AtmosphericVignette.tsx` | 102 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |
| 25 | `effects/atmosphere/FilmGrainOverlay.tsx` | 182 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |
| 26 | `effects/attention/HighlighterSweep.tsx` | 385 | 🔧 Refine | `harden` | Dòng 121 dùng `theme.effects?.highlightMarker` (hợp lệ); cần bổ sung `useRenderCapabilities()` cho `reducedMotion` / `quality="fast"`. |
| 27 | `effects/attention/LeaderCallout.tsx` | 831 | ✅ Đạt | — | `rgba(...)` tại dòng 639 là fallback sau `theme.effects.*` / shadow. |
| 28 | `effects/attention/PulseWave.tsx` | 313 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |
| 29 | `effects/attention/SpotlightMask.tsx` | 601 | ✅ Đạt | — | `rgba(...)` tại dòng 386 là fallback sau `theme.effects?.spotlightBackdrop`. |
| 30 | `effects/backdrops/AuroraMeshBackdrop.tsx` | 239 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |
| 31 | `effects/backdrops/BlueprintGridBackdrop.tsx` | 498 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |
| 32 | `effects/backdrops/CompositeBackdrop.tsx` | 377 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |
| 33 | `effects/backdrops/ConstellationBackdrop.tsx` | 330 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |
| 34 | `effects/backdrops/ContourWaveBackdrop.tsx` | 352 | ✅ Đạt | — | `'rgb(56, 189, 248)'` tại dòng 51 chỉ là fallback khi palette rỗng. |
| 35 | `effects/backdrops/DotGridBackdrop.tsx` | 476 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |
| 36 | `effects/backdrops/ParticleField.tsx` | 411 | ✅ Đạt | — | Tuân thủ `VideoTheme` tokens. |
| 37 | `effects/camera/CameraContext.tsx` | 37 | ✅ Đạt | — | Context chuẩn cho camera rig. |
| 38 | `effects/camera/CameraRig.tsx` | 317 | ✅ Đạt | — | Tuân thủ kiến trúc camera và timing. |
| 39 | `effects/camera/DepthParallaxStack.tsx` | 263 | ✅ Đạt | — | Tuân thủ parallax tokens. |
| 40 | `effects/temporal/MotionBlurTrail.tsx` | 192 | ✅ Đạt | — | Tuân thủ hiệu ứng thời gian. |

### 2.5. `primitives/code/` (1 tệp) & `primitives/media/` (1 tệp)

| # | Tệp | Dòng | Đánh giá | Kỹ năng / Hướng xử lý | Ghi chú kiểm tra T1–T7 |
| :-: | :--- | :-: | :---: | :--- | :--- |
| 41 | `code/CodeSnippet.tsx` | 93 | ✅ Đạt | — | Tuân thủ `VideoTheme` cho khối mã cơ bản. |
| 42 | `media/MediaFrame.tsx` | 70 | ✅ Đạt | — | Tuân thủ khung media và token viền/nền. |

---

## 3. Danh sách Việc Cần làm (`🔧 Refine` — 6 mục)

1. **`primitives/effects/attention/HighlighterSweep.tsx`** (`harden`): Bổ sung `useRenderCapabilities()` để xử lý `reducedMotion` và `quality="fast"`.
2. **`primitives/overlays/FloatingNotice.tsx`** (`adapt` + `harden` + `design-system`): Thay `boxShadow` hardcode (`rgba(0,0,0,0.22)` ở dòng 98) bằng `theme.effects.elevationShadows.lg`; đọc `StageContext.safeInsets` cho 9:16 và `reducedMotion`.
3. **`primitives/overlays/SpeechBubble.tsx`** (`design-system`): Thay `boxShadow` hardcode (`rgba(0,0,0,0.16)` ở dòng 94) bằng `theme.effects.elevationShadows.md`.
4. **`primitives/typography/KaraokeCaption.tsx`** (`harden` + `optimize`): Đọc `useRenderCapabilities()` để tắt `scale(1.06)` khi `reducedMotion` và tắt `textShadow` khi `quality="fast"`.
5. **`primitives/typography/RotatingText.tsx`** (`harden`): Đọc `useRenderCapabilities()` để tắt `rotateX(75deg)` ở `preset="flip"` khi `reducedMotion === true`.
6. **`primitives/typography/TimecodeCounter.tsx`** (`harden`): Bổ sung `useRenderCapabilities()` (`staticBehavior` / `reducedMotion`).
