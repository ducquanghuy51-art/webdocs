# Rà soát Tuân thủ `design-001` — Giai đoạn 1: `core/`, `layouts/` & `compute/` (`rev-041`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Toàn bộ **27 tệp `.tsx`** thuộc `core/` (20), `layouts/` (5), và `compute/` (2) trong `js-interface-packages/remotion-studio/src/lib/`
- **Tài liệu chuẩn đối chiếu:** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [plan-047](../plans/plan-047_2026-12-17_ra-soat-tuan-thu-design-001-tung-component-remotion.md)
- **Tiền nhiệm (Trước đó):** [design-001](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [plan-047](../plans/plan-047_2026-12-17_ra-soat-tuan-thu-design-001-tung-component-remotion.md)
- **Kế nhiệm (Tiếp theo):** [rev-042](rev-042_2026-12-17_ra-soat-design-001-primitives.md) *(GĐ 2: `primitives/` — 42 tệp)*

---

## 1. Tóm tắt Kết quả Quét Tĩnh & Đánh giá Tổng quan (27/27 Tệp)

| Chỉ số kiểm tra (`design-001`) | Kết quả thực tế |
| :--- | :--- |
| **Tổng số tệp `.tsx` đã rà soát** | **27 / 27** (`core/`: 20, `layouts/`: 5, `compute/`: 2) |
| **Đạt chuẩn toàn diện (`✅ Đạt`)** | **23 / 27 (85.2%)** |
| **Cần tinh chỉnh (`🔧 Refine`)** | **4 / 27 (14.8%)** — `ClipWipe.tsx`, `StrokeDraw.tsx`, `SplitFrame.tsx`, `fast-scene-view.tsx` |
| **Cần tái thiết kế (`🎨 Redesign`)** | **0 / 27 (0%)** |
| **Hardcode màu hiển thị (`#hex` / `rgb`)** | **0** *(giá trị `#000` ở `ClipWipe.tsx:119` là alpha mask gradient, không phải màu hiển thị)* |
| **Hardcode bo góc (`borderRadius`)** | **1** (`fast-scene-view.tsx:46` dùng `borderRadius: 12` thay vì `theme.layout.radiusMd`) |
| **Thiếu `useRenderCapabilities()` / `reducedMotion`** | **4** (`ClipWipe.tsx`, `StrokeDraw.tsx`, `SplitFrame.tsx`, `fast-scene-view.tsx`) |
| **Cắt chuỗi / dữ liệu cứng (`slice(0, ...)`)** | **0** |

---

## 2. Bảng Đánh giá Chi tiết Từng Thành phần (T1–T7)

> Quy ước: **T1** Tokens & Theme · **T2** Typography/NFC/KaTeX · **T3** Surface Mode & Chống AI-Template · **T4** Đa tỷ lệ 16:9/9:16 & Safe-Area · **T5** Hiệu năng & Phòng thủ (`reducedMotion`, `fast`, `NaN`) · **T6** Phân tầng & Không trùng lặp · **T7** Kết luận.

### 2.1. `core/runtime/` & `core/timeline/` (5 tệp)

| Tệp `.tsx` | Dòng | T1 | T2 | T3 | T4 | T5 | T6 | T7 / Bằng chứng & Khuyến nghị |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `core/runtime/MathBackendContext.tsx` | 73 | N/A | Đạt | N/A | N/A | Đạt | Đạt | ✅ **Đạt** — Cung cấp `MathRenderBackend` & font guard sạch sẽ. |
| `core/runtime/RenderCapabilitiesContext.tsx` | 74 | N/A | N/A | N/A | N/A | Đạt | Đạt | ✅ **Đạt** — Quản lý tập trung `quality`, `reducedMotion`, `staticBehavior`. |
| `core/runtime/SeedContext.tsx` | 45 | N/A | N/A | N/A | N/A | Đạt | Đạt | ✅ **Đạt** — PRNG deterministic theo subtree, không trùng lặp. |
| `core/runtime/ThemeContext.tsx` | 86 | Đạt | N/A | N/A | N/A | Đạt | Đạt | ✅ **Đạt** — Nguồn chân lý duy nhất cho `VideoThemeProvider` & 4 theme. |
| `core/timeline/TimelineContext.tsx` | 325 | N/A | N/A | N/A | N/A | Đạt | Đạt | ✅ **Đạt** — `StaticFrameProvider` trừu tượng hóa timeline nhất quán. |

### 2.2. `core/motion/` — Điều phối, SVG & Transitions (15 tệp)

| Tệp `.tsx` | Dòng | T1 | T2 | T3 | T4 | T5 | T6 | T7 / Bằng chứng & Khuyến nghị |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `core/motion/EmphasisImpulse.tsx` | 219 | Đạt | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — Đọc `theme`, tôn trọng `useRenderCapabilities()`, seek-safe. |
| `core/motion/orchestration/MorphContainer.tsx` | 306 | Đạt | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — FLIP geometry/color theo `theme`, hỗ trợ `reducedMotion`. |
| `core/motion/orchestration/MotionChoreography.tsx` | 279 | N/A | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — Điều phối beat không trùng delay thủ công, tôn trọng `caps`. |
| `core/motion/orchestration/StaggerGroup.tsx` | 415 | N/A | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — Cascade 1D/2D giới hạn thời lượng, tôn trọng `caps`. |
| `core/motion/svg/StrokeDraw.tsx` | 181 | N/A | N/A | Đạt | N/A | Lỗi | Đạt | 🔧 **Refine (`harden`)** — Thiếu `useRenderCapabilities()` trực tiếp; cần đảm bảo hiển thị ngay nét hoàn chỉnh khi `reducedMotion === true`. |
| `core/motion/svg/SvgMotionGroup.tsx` | 178 | N/A | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — Transform SVG thuần user-space, tôn trọng `caps`. |
| `core/motion/transitions/ArcMotion.tsx` | 216 | Đạt | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — Bezier arc dùng `theme` và `useRenderCapabilities()`. |
| `core/motion/transitions/BlurFocusReveal.tsx` | 125 | N/A | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — Tự hạ cấp blur khi `quality="fast"` hoặc `reducedMotion`. |
| `core/motion/transitions/ClipWipe.tsx` | 135 | N/A | N/A | Đạt | N/A | Lỗi | Đạt | 🔧 **Refine (`harden` / `optimize`)** — Thiếu `useRenderCapabilities()`: cần tắt `maskImage` feather (`L119`) khi `quality="fast"` và hiện ngay khi `reducedMotion`. |
| `core/motion/transitions/Fade.tsx` | 95 | N/A | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — GPU opacity + exit đối xứng, tôn trọng `caps`. |
| `core/motion/transitions/FlipCard3D.tsx` | 224 | N/A | N/A | Đạt | Đạt | Đạt | Đạt | ✅ **Đạt** — Cross-fade an toàn khi `reducedMotion`, hỗ trợ `stage`. |
| `core/motion/transitions/MaskedRise.tsx` | 164 | N/A | Đạt | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — Có `overflowPadding` bảo vệ dấu tiếng Việt, tôn trọng `caps`. |
| `core/motion/transitions/PrismSplitReveal.tsx` | 152 | Đạt | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — Dùng `theme.effects.prismColors`, tắt phân tán khi settles/`fast`. |
| `core/motion/transitions/ScalePop.tsx` | 125 | N/A | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — Spring pop + squashStretch, tôn trọng `caps`. |
| `core/motion/transitions/SpringSlide.tsx` | 153 | N/A | N/A | Đạt | N/A | Đạt | Đạt | ✅ **Đạt** — Translate3d spring thuần GPU, tôn trọng `caps`. |

### 2.3. `layouts/` — 5 Khung Bố cục Cốt lõi (5 tệp)

| Tệp `.tsx` | Dòng | T1 | T2 | T3 | T4 | T5 | T6 | T7 / Bằng chứng & Khuyến nghị |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `layouts/comparison/ComparisonFrame.tsx` | 469 | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt | ✅ **Đạt** — Dùng `theme`, `StageContext` (tự xếp dọc 9:16), `caps`. |
| `layouts/focus/FocusInsetFrame.tsx` | 460 | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt | ✅ **Đạt** — Tufte 70/30 + PiP safe-inset, tôn trọng `caps` và 9:16. |
| `layouts/grid/BentoGridFrame.tsx` | 374 | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt | ✅ **Đạt** — Tự co `3→2→1` ở portrait, dùng `theme` và `caps`. |
| `layouts/shell/SlideFrame.tsx` | 444 | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt | ✅ **Đạt** — Đồng bộ `theme`, `StageContext`, `caps`. |
| `layouts/split/SplitFrame.tsx` | 387 | Đạt | Đạt | Đạt | Đạt | Lỗi | Đạt | 🔧 **Refine (`harden` / `optimize`)** — Đã dùng `theme` và `StageContext`, nhưng thiếu `useRenderCapabilities()` cho surface `glass` khi `quality="fast"` (khác với 4 `*Frame` còn lại). |

### 2.4. `compute/` — Hiển thị Dữ liệu `js-compute` (2 tệp)

| Tệp `.tsx` | Dòng | T1 | T2 | T3 | T4 | T5 | T6 | T7 / Bằng chứng & Khuyến nghị |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `compute/views/fast-scene-view.tsx` | 62 | Lỗi | Đạt | Đạt | Đạt | Lỗi | Đạt | 🔧 **Refine (`harden` + `design-system`)** — Hardcode `borderRadius: 12` (`L46`) thay vì `theme.layout.radiusMd`; chưa đọc `reducedMotion` từ `useRenderCapabilities()` để nhảy thẳng `progress = 1` và nên có guard khi `scene` rỗng. |
| `compute/views/fast-table-view.tsx` | 38 | Đạt | Đạt | Đạt | Đạt | Đạt | Đạt | ✅ **Đạt** — Bọc sạch `UnifiedFastTableView` với `resolveVideoUnifiedTheme(theme.mode)`. |

---

## 3. Tổng hợp Khuyến nghị Hành động cho Giai đoạn 1 (`🔧 Refine`)

Nhóm `core/`, `layouts/`, `compute/` có nền tảng kiến trúc rất tốt (**85.2% đạt chuẩn**, **0 redesign**). Chỉ cần **4 tinh chỉnh nhỏ** để đạt 100% `design-001`:
1. **`core/motion/transitions/ClipWipe.tsx` (`impeccable: harden / optimize`):** Đọc `useRenderCapabilities()`; tắt `maskImage` feather khi `quality === 'fast'` và bỏ qua animation clip-path khi `reducedMotion === true`.
2. **`core/motion/svg/StrokeDraw.tsx` (`impeccable: harden`):** Đọc `useRenderCapabilities()`; khi `reducedMotion === true` hiển thị đầy đủ nét (`strokeDashoffset = 0`, `fillOpacity = baseFillOpacity`).
3. **`layouts/split/SplitFrame.tsx` (`impeccable: harden / optimize`):** Bổ sung `useRenderCapabilities()` để tắt hiệu ứng blur trên `paneSurface="glass"` khi `quality === 'fast'`, đồng bộ hành vi với `ComparisonFrame` / `BentoGridFrame`.
4. **`compute/views/fast-scene-view.tsx` (`impeccable: harden` + `design-system`):** Thay `borderRadius: 12` bằng `theme.layout.radiusMd`, đọc `reducedMotion` (`progress = 1` khi bật), và thêm guard bảo vệ nếu `scene` không hợp lệ.
