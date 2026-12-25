# Báo cáo Hậu kiểm Toàn thư viện `remotion-studio` theo `design-001` v2.0 (`rev-052`)

- **Ngày hậu kiểm:** 2026-12-17
- **Phạm vi:** Toàn bộ **296 tệp `.tsx`** và tầng token/theme/helpers trong `js-interface-packages/remotion-studio/src/lib/` (`core/` 20, `layouts/` 5, `primitives/` 42, `video/` 45 [gồm 28 canonical templates], `domains/` 182, `compute/` 2)
- **Tài liệu chuẩn:** [design-001 v2.0](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md) · [plan-050](../plans/plan-050_2026-12-17_chuan-hoa-toan-bo-thu-vien-remotion-theo-design-001-v2.md)
- **Tiền nhiệm (Trước đó):** [plan-050](../plans/plan-050_2026-12-17_chuan-hoa-toan-bo-thu-vien-remotion-theo-design-001-v2.md) · [rev-051](rev-051_2026-12-17_danh-gia-thieu-sot-nghiem-trong-cua-design-001.md) · [design-001 v2.0](../design/design-001_2026-12-17_nguyen-ly-thiet-ke-ui-component-remotion-studio.md)
- **Kế nhiệm (Tiếp theo):** [rev-053](rev-053_2026-12-17_so-sanh-doi-chieu-component-nguoi-dung-cuoi-js-interface.md)

---

## 1. Tổng hợp Triển khai 6 Giai đoạn (`plan-050`)

1. **Giai đoạn 1 — Tokens, Elevation & Helpers (`core/tokens/`, `video/themes/`, `video/templates/shared/`):**
   - Mở rộng `VideoTheme` với thang spacing 8px (`s1..s8`), 3 mức `density` (`spacious`/`standard`/`dense`), `strokeScale` 4 cấp, `measureMaxCh: 62`, `modularScale` (`1.333` / `1.25`), `scaleFloors` (`24/18/16px`), cặp `lineHeights`/`letterSpacings` tiếng Việt.
   - Tách bậc rõ `L0 → L1 → L2 → L3` ở `DARK_THEME` (sửa lỗi trùng `surfaceElevated === surface`), thu gọn `accentSoft` theo luật `60–30–10`, đồng bộ deep-merge tại `ThemeContext.tsx` & `resolveVideoTheme()`.
   - Bổ sung `resolveSpacing()`, `resolveSvgFontSize()`, `resolveModularFontSize()`, `DEFAULT_STAGGER_FRAMES = 3`, `resolveChoreographyBeat()`.
2. **Giai đoạn 2 — 9:16 Safe Zone, `VideoSceneScaffold` & 5 Khung `layouts/`:**
   - Chuẩn hóa `VERTICAL_SHORT_SAFE_ZONE` (`12%` đỉnh / `28%` đáy / `15%` phải / `5%` trái) và `verticalBudget` (`42/38/20`, tối đa `4` khối dọc) trên `VideoPlatformProfiles` & `VideoVerticalShortStage`.
   - Nâng cấp `VideoSceneScaffold` hỗ trợ 6 `archetype`, 3 `chromeVariant`, `density`, `opticalCenterLift`, `measureMaxCh`, `textWrap: 'balance'/'pretty'` và ngưỡng sàn đọc video.
   - Chuẩn hóa `SplitFrame` (`SPLIT_RATIO_PRESETS`), `BentoGridFrame`, `ComparisonFrame`, `FocusInsetFrame`, `SlideFrame` dùng `resolveSpacing()` và `staggerFrames = 3`.
3. **Giai đoạn 3 — `primitives/` & `video/navigation/` + `video/stage/flow/`:**
   - Chuẩn hóa 6 tệp `primitives/typography/`, 5 tệp `primitives/overlays/` & `surfaces/`, 3 tệp `video/navigation/` & `stage/flow/`.
4. **Giai đoạn 4 — 28 Canonical `Video*Scene` Templates:**
   - Phân bổ đủ **6 Layout Archetypes** (`editorial-hero`, `asymmetric-split`, `full-bleed-visual`, `bento-grid`, `stage-caption-strip`, `timeline-rail`) trên 28/28 templates, đồng bộ `VIDEO_TEMPLATE_REGISTRY` và chuyển `staggerFrames = 3`.
5. **Giai đoạn 5 — 182 Component `domains/`:**
   - Chuẩn hóa 30 tệp: bổ sung `tabular-nums` trên toàn bộ `domains/charts/`, nâng CSS/SVG `fontSize < 14px` lên `>= 14px`, và chuyển `staggerFrames = 3`.
6. **Giai đoạn 6 — Cổng Kiểm định Tự động (`Visual Craft & Geometry Gate v2`):**
   - Mở rộng `scripts/verify-template-geometry.mjs` kiểm tra thêm `archetype`, `chrome`, `density` và `scaleFloorOk` trên trình duyệt thật.

---

## 2. Kết quả Thực đo Playwright (`Visual Craft & Geometry Gate v2` — 168/168 PASS)

| Theme | Viewport | Số Templates | Kết quả Pass | Số Archetypes | Lỗi tràn / đè khối / leak tag |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `modern` (Dark) | `1920×1080` | 28 | **28/28** | 6/6 | **0** |
| `modern` (Dark) | `1280×720` | 28 | **28/28** | 6/6 | **0** |
| `modern` (Dark) | `1080×1920` (9:16) | 28 | **28/28** | 6/6 | **0** |
| `editorial` (Light) | `1920×1080` | 28 | **28/28** | 6/6 | **0** |
| `editorial` (Light) | `1280×720` | 28 | **28/28** | 6/6 | **0** |
| `editorial` (Light) | `1080×1920` (9:16) | 28 | **28/28** | 6/6 | **0** |
| **Tổng cộng** | **6 tổ hợp** | **168** | **168/168 PASS** | **6/6** | **0** |

---

## 3. Đánh giá theo Thang điểm Thẩm mỹ `Visual Craft Rubric` (100 điểm)

| Trụ cột đánh giá | Điểm | Cơ sở nghiệm thu thực tế |
| :--- | :---: | :--- |
| 1. Tỷ lệ & Khoảng trắng | `18 / 20` | Thang 8px (`s1..s8`), `density` 3 mức, `SPLIT_RATIO_PRESETS`, `0` tràn khối trên 168 kiểm định |
| 2. Typography & Khả năng đọc | `18 / 20` | Modular scale `1.333`/`1.25`, sàn `24px`/`18px`/`16px`, `measureMaxCh: 62`, `balance`/`pretty`, `tabular-nums` |
| 3. Màu sắc & Tầng bề mặt | `18 / 20` | Phân bậc `L0–L3` trên cả 4 theme, thu gọn `accentSoft`, WCAG ≥ 4.5:1 (`tokens-v2.test.ts` PASS) |
| 4. Cân bằng Quang học & SVG | `18 / 20` | Trục căn trái/giữa tách bạch theo archetype, `opticalCenterLift`, `resolveSvgFontSize()`, `fontSize >= 14px` ở 182 domains |
| 5. Biên đạo & Hoàn thiện | `18 / 20` | `staggerFrames = 3`, `resolveChoreographyBeat()` giữ `holdBeat`, 6/6 archetypes đa dạng, 9:16 Social Safe Zone |
| **Tổng điểm** | **`90 / 100`** | **Đạt chuẩn đẳng cấp (`>= 80/100`, mọi trụ cột `>= 14/20`)** |

---

## 4. Kết quả Kiểm chứng Kỹ thuật & Kiến trúc

- `npm.cmd run build:libs`: **9/9 sub-libs PASS**.
- `npx.cmd tsc --noEmit`: **PASS** (0 lỗi TypeScript).
- `npm.cmd run build` (`vite build`): **PASS** (3278 modules transformed).
- `npx.cmd vitest run` trên 6 suite trọng tâm (`tokens-v2`, `stage-layouts-v2`, `templates-v2`, `domains-v2`, `videoCatalog`, `contracts`): **6/6 files, 143/143 tests PASS**. *(Ghi chú: khi chạy toàn bộ 18 file test có 1 lỗi pre-existing không liên quan ở `tests/lib/compute/jsCompute.test.tsx:132` do `fastgeo` đổi `data-layer="entities"` → `data-layer="geometry"`).*
- `node scripts/verify-interface-symmetry.mjs`: **13/13 PASS**.
