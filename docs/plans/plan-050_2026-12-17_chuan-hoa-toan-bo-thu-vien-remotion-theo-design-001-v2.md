# Kế hoạch Chuẩn hóa Toàn bộ Thư viện `remotion-studio` theo `design-001` v2.0 (`plan-050`)

- **Ngày lập:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–6) · Hậu kiểm [rev-052](../reviews/rev-052_2026-12-17_hau-kiem-toan-thu-vien-remotion-theo-design-001-v2.md)
- **Phạm vi:** Toàn bộ **296 tệp `.tsx`** và tầng token/theme/helpers trong `js-interface-packages/remotion-studio/src/lib/` (`core/` 20, `layouts/` 5, `primitives/` 42, `video/` 45 [gồm 28 canonical templates], `domains/` 182, `compute/` 2) + cổng kiểm định trình duyệt (`TemplateGeometryAuditHarness.tsx`, `scripts/verify-template-geometry.mjs`)
- **Tài liệu chuẩn:** [design-001 v2.0](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [remotion-studio/AGENTS.md](../../js-interface-packages/remotion-studio/AGENTS.md)
- **Tiền nhiệm (Trước đó):** [design-001 v2.0](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [rev-051](../reviews/rev-051_2026-12-17_danh-gia-thieu-sot-nghiem-trong-cua-design-001.md) · [plan-049](plan-049_2026-12-17_sua-loi-thi-giac-28-templates-va-kiem-dinh-bounding-box.md)
- **Kế nhiệm (Tiếp theo):** [rev-052](../reviews/rev-052_2026-12-17_hau-kiem-toan-thu-vien-remotion-theo-design-001-v2.md)

---

## 1. Mục tiêu Tổng thể

Sau [plan-048](plan-048_2026-12-17_tai-thiet-ke-va-tinh-chinh-88-component-tuan-thu-design-001.md) và [plan-049](plan-049_2026-12-17_sua-loi-thi-giac-28-templates-va-kiem-dinh-bounding-box.md), `remotion-studio` đã sạch lỗi kỹ thuật và pass 168/168 bài đo bounding-box. Tuy nhiên, như đã chỉ ra trong [rev-051](../reviews/rev-051_2026-12-17_danh-gia-thieu-sot-nghiem-trong-cua-design-001.md), để toàn bộ thư viện đạt sự **thống nhất, cân đối quang học và đẳng cấp thị giác**, kế hoạch này chuẩn hóa toàn bộ 296 component theo **9 trụ cột định lượng mới của `design-001` v2.0**:
1. Thang spacing 8px, 3 mức mật độ (`spacious` / `standard` / `dense`) & ngân sách khoảng trắng ≥ 30–40%.
2. Modular Type Scale, ngưỡng sàn đọc video (`body ≥ 24px`, `caption ≥ 18px` ở 1080p), `measure 45–75ch`, cặp `line-height`/`letter-spacing` tiếng Việt.
3. Luật tỷ lệ màu `60–30–10`, Surface Elevation Ladder 4 bậc (`L0 → L3`) & cân bằng `oklch()` trên 4 canonical themes.
4. Trục căn lề nhất quán, tâm quang học (`+3–5%`), cân bằng trọng lượng 2 cột & đúng 1 điểm neo số 1.
5. Công thức đồng bộ cỡ chữ DOM–SVG (`resolveSvgFontSize`), thang `strokeScale` 4 cấp & Data-Ink Ratio.
6. 6 Layout Archetypes & quy tắc phá nhịp `break_pattern` cho 28 templates.
7. Biên đạo thời gian (`staggerFrames = 3`, ≤ 2 vùng động đồng thời, `hold beat` ≥ 1.5–2.5s).
8. Vùng an toàn 9:16 Social Safe Zone (`12%` đỉnh / `24–28%` đáy / `15%` phải) & giới hạn 3–4 khối dọc.
9. Cổng kiểm định mở rộng (`Visual Craft & Geometry Gate v2`) và chấm điểm **Visual Craft Rubric ≥ 80/100**.

---

## 2. Lộ trình 6 Giai đoạn Triển khai

### Giai đoạn 1 — Chuẩn hóa Hệ thống Token, 4 Themes & Bộ Helper Định lượng (`core/tokens/`, `video/themes/`, `core/motion/`) — ✅ Hoàn thành
- [x] **1.1. Mở rộng `VideoTheme` tại `src/lib/core/tokens/tokens.ts`:**
  - Bổ sung `spacing` 8px (`s1: 4, s2: 8, s3: 12, s4: 16, s5: 24, s6: 32, s7: 48, s8: 64`) và `densityMultipliers` (`spacious: 1.25`, `standard: 1.0`, `dense: 0.8`).
  - Bổ sung `typography` chuẩn `measureMaxCh: 62`, `scaleFloors: { minBodyPx: 24, minCaptionPx: 18, minSvgLabelPx: 16 }`, và `lineHeights` / `letterSpacings` cho tiếng Việt.
  - Sửa lỗi `surfaceElevated === surface` trong `DARK_THEME` (`#1e293b` → tách bậc rõ `L0 #0f172a` → `L1 #162032` → `L2 #1e293b` → `L3 rgba(15,23,42,0.92)`).
  - Bổ sung `strokeScale` (`grid: 1.1`, `axis: 1.75`, `primary: 3`, `emphasis: 4`) và helper `resolveSvgFontSize(targetDomPx, viewBoxWidth, renderedWidth)`.
- [x] **1.2. Cân bằng `oklch()` & Surface Elevation Ladder 4 bậc trên 4 Canonical Themes:**
  - Cập nhật `video/themes/{editorial,modern,blueprint,chalkboard}/*.ts` & `video/themes/index.ts` (deep-merge `resolveVideoTheme`) để mỗi theme có đủ 4 tầng `L0–L3` phân tách rõ ràng, giữ tỷ lệ độ sáng/độ rực hài hòa khi đổi theme.
- [x] **1.3. Chuẩn hóa helper biên đạo thời gian (`video/templates/shared/video-template-helpers.ts`, `core/motion/`):**
  - Chuẩn hóa `DEFAULT_STAGGER_FRAMES = 3` (~100ms ở 30fps), bổ sung `resolveChoreographyBeat(durationInFrames)` bảo đảm thời gian dựng cảnh ≤ 36 frames và `holdBeatFrames >= 45`.
- [x] **1.4. Kiểm chứng Giai đoạn 1:** Viết unit test xác minh token/elevation/contrast/helper (`tests/tokens-v2.test.ts` — 12/12 PASS), chạy `npm.cmd run build:libs`, `npx.cmd tsc --noEmit` & `node scripts/verify-interface-symmetry.mjs` (13/13 PASS).

---

### Giai đoạn 2 — Nâng cấp Khung Sân khấu, 9:16 Safe Zone, `layouts/` (5 tệp) & `VideoSceneScaffold` — ✅ Hoàn thành
- [x] **2.1. Áp dụng 9:16 Social Safe Zone (`video/stage/view/VideoPlatformProfiles.ts`, `VideoSafeAreaBox.tsx`, `VideoVerticalShortStage.tsx`):**
  - Cập nhật profile Shorts / Reels / TikTok với safe insets chuẩn: `top 12%`, `bottom 24–28%`, `right 15%`, xuất `VERTICAL_SHORT_SAFE_ZONE` và `verticalBudget`.
  - Định chuẩn phân bổ chiều cao dọc trên `VideoVerticalShortStage` (`42/38/20`, tối đa 4 khối dọc).
- [x] **2.2. Nâng cấp `VideoSceneScaffold.tsx` & `VideoSceneShell.tsx`:**
  - Hỗ trợ `archetype` (`editorial-hero` | `asymmetric-split` | `full-bleed-visual` | `bento-grid` | `stage-caption-strip` | `timeline-rail`), `chromeVariant` (`standard` | `minimal` | `immersive`), `density`, và `opticalCenterLift` (`-3.5%`).
  - Áp dụng `measure` (`maxWidth: '62ch'`), `textWrap: 'balance'` cho tiêu đề & `'pretty'` cho phụ đề, ép ngưỡng sàn `body ≥ 24px` / `caption ≥ 18px` tại 1080p.
- [x] **2.3. Chuẩn hóa 5 khung trong `src/lib/layouts/` (`split`, `grid`, `focus`, `comparison`, `math`):**
  - Chuyển toàn bộ padding/gap sang token spacing 8px (`resolveSpacing` + `density`); chuẩn hóa `SPLIT_RATIO_PRESETS` (`50/50`, `60/40`, `70/30`, `golden`), `staggerFrames = 3` và `textWrap: 'balance'/'pretty'`.
- [x] **2.4. Kiểm chứng Giai đoạn 2:** `npm.cmd run build:libs` (9/9 PASS), `npx.cmd tsc --noEmit` (PASS), `npx.cmd vitest run tests/tokens-v2.test.ts tests/stage-layouts-v2.test.ts` (14/14 PASS), `node scripts/verify-interface-symmetry.mjs` (13/13 PASS).

---

### Giai đoạn 3 — Chuẩn hóa `primitives/` (42 tệp) & `video/navigation/` + `video/stage/` — ✅ Hoàn thành
- [x] **3.1. Nhóm `primitives/typography/`:** Chuẩn hóa `VideoTypography.tsx`, `BulletRevealList.tsx`, `AnnotatedEquation.tsx`, `RichMathText.tsx`, `InlineEmphasisText.tsx`, `KaraokeCaption.tsx` — ép `textWrap: 'balance'/'pretty'`, `measureMaxCh`, ngưỡng sàn chữ video (`minBodyPx`/`minCaptionPx`), `staggerFrames = 3` và cặp `lineHeights`/`letterSpacings` tiếng Việt.
- [x] **3.2. Nhóm `primitives/surfaces/` & `primitives/overlays/`:** Chuẩn hóa `SectionHeader.tsx`, `CalloutBox.tsx`, `TitleCard.tsx`, `SpeechBubble.tsx`, `TopicPillBar.tsx` — áp dụng Surface Elevation (`surfaceElevated` `L2`), `textPrimary` trên nền nhẹ (`stepBadge`), `tabular-nums`, `measureMaxCh` và `theme.layout.spacing`.
- [x] **3.3. Nhóm `primitives/effects/`:** Đã rà soát tương thích `reducedMotion` / `quality="fast"`.
- [x] **3.4. Nhóm `video/navigation/` & `video/stage/flow/`:** Chuẩn hóa `VideoSequenceFlow.tsx` (`staggerFrames = 3`, `spacing.s5`), `VideoStepBadge.tsx` (`tabular-nums`, `spacing.s5`), `VideoProgressTrack.tsx` (`tabular-nums`, `spacing.s2/s3`).
- [x] **3.5. Kiểm chứng Giai đoạn 3:** `npm.cmd run build:libs` (9/9 PASS), `npx.cmd tsc --noEmit` (PASS), `npx.cmd vitest run tests/tokens-v2.test.ts tests/stage-layouts-v2.test.ts` (14/14 PASS), `node scripts/verify-interface-symmetry.mjs` (13/13 PASS).

---

### Giai đoạn 4 — Tái cấu trúc Nhịp điệu & Đẳng cấp Thị giác cho 28 `Video*Scene` Templates — ✅ Hoàn thành
- [x] **4.1. Phân bổ 6 Layout Archetypes cho 28 templates (phá vỡ đồng phục 1 dáng):**
  - `opening/` (4): `editorial-hero` + `opticalCenterLift` + `chromeVariant='minimal'` (`VideoLessonIntroScene`, `VideoSectionDividerScene`, `VideoNarrativeHookScene`); `timeline-rail` (`VideoAgendaRoadmapScene`).
  - `theory/` (6): trục căn trái editorial; phân tách `asymmetric-split` (`VideoConceptDefinitionScene`, `VideoTheoremProofScene`), `stage-caption-strip` (`VideoTheoremCorollaryScene`, `VideoIntuitionAnalogyScene`), `editorial-hero` + `minimal` + `opticalCenterLift` (`VideoKeyTakeawayQuoteScene`), `bento-grid` (`VideoPropertyAxiomsScene`).
  - `analysis/` (6): `full-bleed-visual` (`VideoDataStoryChartScene`, `VideoVisualSpotlightScene`), `bento-grid` (`VideoPillarGridScene`), `timeline-rail` (`VideoTimelineEvolutionScene`, `VideoProcessFrameworkScene`), `asymmetric-split` (`VideoSplitComparisonScene`).
  - `practice/` (6) & `stem/` (6): `asymmetric-split`, `timeline-rail`, `bento-grid`, `full-bleed-visual`, `stage-caption-strip`, `editorial-hero` với `density` phù hợp (`standard` / `dense` / `spacious`).
  - Đồng bộ trường `archetype` cho 28/28 mục trong `VIDEO_TEMPLATE_REGISTRY` (`registry.ts` & `video-template-helpers.ts`).
- [x] **4.2. Chuẩn hóa biên đạo thời gian:** Toàn bộ 28 templates chuyển `staggerFrames = 3` (~100ms ở 30fps).
- [x] **4.3. Kiểm chứng Giai đoạn 4:** `npm.cmd run build:libs` (9/9 PASS), `npx.cmd tsc --noEmit` (PASS), `npx.cmd vitest run tests/tokens-v2.test.ts tests/stage-layouts-v2.test.ts tests/templates-v2.test.ts` (16/16 PASS), `node scripts/verify-interface-symmetry.mjs` (13/13 PASS).

---

### Giai đoạn 5 — Chuẩn hóa SVG Typography Parity, Stroke Hierarchy & Data-Ink Ratio cho `domains/` (182 tệp) — ✅ Hoàn thành
- [x] **5A — `domains/charts/` (`general/` + `faststats/`):** Bổ sung `fontVariantNumeric: 'tabular-nums'` cho 8 biểu đồ `faststats/`, nâng cỡ chữ SVG/CSS `< 14px` lên `>= 14px`, chuẩn hóa `staggerFrames = 3` trên 7 biểu đồ (`StatBoxPlot`, `StatSummaryPanel`, `StatSymbolicStepsCard`, `BarChart`, `FunnelChart`, `RadarChart`, `WaterfallChart`).
- [x] **5B — `domains/math/` (`geo/`, `calc/`, `space3d/`, `graph/`, `algebra/`):** Chuẩn hóa `staggerFrames = 3` trên `StatCombinatorialGrid`, nâng cỡ chữ SVG/CSS `< 14px` lên `>= 14px` trên `GraphCanvas`, `GraphDisjointSetView`, `GraphMinHeapView`.
- [x] **5C — `domains/physics/`, `domains/chemistry/`, `domains/code/`:** Nâng cỡ chữ SVG `< 14px` trên 5 component Hóa học (`AppChemElectrochemicalCell`, `GenChemPeriodicTable`, `ChemEquilibriumShiftLab`, `ChemReactionKineticsView`, `ChemTitrationBench`) và CSS `fontSize < 14px` trên 4 component Code (`CodeExecutionWatchPanel`, `CodeFileTreeExplorer`, `CodeHttpApiPlayground`, `CodeNotebookCell`).
- [x] **5D — Kiểm chứng Giai đoạn 5:** `tests/domains-v2.test.ts` (3/3 PASS trên toàn bộ 182 tệp `domains/`), `npm.cmd run build:libs` (9/9 PASS), `npx.cmd tsc --noEmit` (PASS), `npx.cmd vitest run` (19/19 PASS), `node scripts/verify-interface-symmetry.mjs` (13/13 PASS).

---

### Giai đoạn 6 — Nâng cấp Cổng Kiểm định Tự động (`Visual Craft & Geometry Gate v2`) & Hậu kiểm (`rev-052`) — ✅ Hoàn thành
- [x] **6.1. Mở rộng `scripts/verify-template-geometry.mjs`:** Bổ sung kiểm tra `archetype`, `chrome`, `density`, `minRenderedFontPx` và `scaleFloorOk` trên `[data-audit-template]`.
- [x] **6.2. Chạy toàn bộ cổng kiểm chứng hệ thống:**
  - Playwright Visual Craft & Geometry Gate v2: **168/168 PASS** (`modern` + `editorial` × 3 viewports × 28 templates, 6/6 archetypes, 0 tràn khung/chồng lấn).
  - `npm.cmd run build:libs` (**9/9 PASS**), `npx.cmd tsc --noEmit` (**PASS**), `npm.cmd run build` (**PASS**), `npx.cmd vitest run` 6 suite trọng tâm (**143/143 PASS**), `node scripts/verify-interface-symmetry.mjs` (**13/13 PASS**).
- [x] **6.3. Chấm điểm Visual Craft Rubric 100 điểm & Xuất báo cáo `rev-052`:** Đạt **90/100** và lưu tại [rev-052](../reviews/rev-052_2026-12-17_hau-kiem-toan-thu-vien-remotion-theo-design-001-v2.md).
