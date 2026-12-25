# Kế hoạch Hoàn thiện `examples/`, Khai thác `adapters` & Dọn nợ Kỹ thuật (`plan-023`)

- **Trạng thái:** ✅ Hoàn thành
- **Ngày tạo:** 2026-12-15
- **Phạm vi:** `js-interface-packages/{slidekit-studio, remotion-studio, mdx-book-studio}`, `fastdocs`, `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [rev-013](../reviews/rev-013_2026-12-15_tai-danh-gia-component-va-tich-hop-js-compute-sau-plan-022.md) · [plan-022](plan-022_2026-12-14_chuan-hoa-component-js-compute-va-kiem-soat-danh-muc-compute-visual-contract.md)
- **Kế nhiệm (Tiếp theo):** [rev-014](../reviews/rev-014_2026-12-15_tai-danh-gia-component-va-tich-hop-js-compute-sau-plan-023.md)

---

## Mục tiêu

Xử lý dứt điểm các phần còn tồn dư được chỉ ra trong [rev-013](../reviews/rev-013_2026-12-15_tai-danh-gia-component-va-tich-hop-js-compute-sau-plan-022.md) sau `plan-022`:
1. **Khép kín `F1`:** Lấp đầy `slidekit-studio/examples/` đủ **12/12 gói `js-compute-packages`** và khóa tự động độ phủ `examples/` trong `scripts/verify-interface-symmetry.mjs`.
2. **Nâng cấp `F2` & `F5`:** Khai thác trực tiếp 15 `adapt*ToProps` trong `mdx-book-studio/src/compiler/` và `slidekit-studio/src/lib/compute/adapters.ts`, đồng thời loại bỏ `dangerouslySetInnerHTML` ở nhánh có `SceneIR` của `FastSceneView` (`mdx-book-studio`).
3. **Dọn nợ `F3` & `F4`:** Làm dày thực chất 3 ngăn barrel 1 file (`slidekit/layouts/`, `remotion/primitives/`, `remotion/video/`) và đánh dấu lộ trình di trú hệ component miền cũ.

---

## Giai đoạn 1: Lấp đầy `slidekit-studio/examples/` (12/12 gói `fast*`) & Khóa độ phủ `examples/` trong CI (`F1`) ✅
- [x] **1.1.** Trong `js-interface-packages/slidekit-studio/examples/`, tạo 6 bộ live-deck mẫu (mỗi bộ gồm `<slug>.compute.ts`, `<slug>.interface.tsx`, `<slug>.mdx`) cho 6 gói Lý/Hóa còn thiếu:
  - `nem-xien-co-hoc` (`fastmechanicdynamics`)
  - `chu-trinh-carnot` (`fastthermodynamics`)
  - `song-dien-tu` (`fastelectromagnetics`)
  - `phuc-chat-bat-dien` (`fastinorganicchemistry`)
  - `este-etyl-axetat` (`fastorganicchemistry`)
  - `chuan-do-va-pin-dien-hoa` (`fastappliedchemistry`)
- [x] **1.2.** Bổ sung test xác thực 6 module `.compute.ts` và biên dịch 11 tệp `.mdx` vào `js-interface-packages/slidekit-studio/tests/app/data/deck-mdx.test.ts`.
- [x] **1.3.** Mở rộng Mục 5 trong `scripts/verify-interface-symmetry.mjs`, bổ sung **Mục 5e — Độ phủ 12/12 gói `fast*` trong `examples/`** của cả 3 Studio (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`).
- [x] **Kiểm chứng GĐ 1:** `slidekit-studio` (`node scripts/verify-lib.mjs`, `node scripts/run-tests.mjs` 16 tệp, `vite build`) và `node scripts/verify-interface-symmetry.mjs` (đủ 5 mục kể cả `12/12 examples`) đạt 100% PASS.

## Giai đoạn 2: Khai thác sâu 15 `adapt*ToProps` & An toàn DOM `FastSceneView` (`F2`, `F5`) ✅
- [x] **2.1.** Trong `js-interface-packages/mdx-book-studio/src/compiler/`:
  - Bổ sung helper `runFastDomainFigure` (trong `run-figure.ts` và xuất tại `src/compiler/index.ts`) gọi trực tiếp 15 hàm `adapt*ToProps` của `@webdocs/domain-visuals/adapters` và kiểm tra schema `validateDomainVisualData` để sinh `DomainFigureBlock` từ dữ liệu `fast*`.
  - Bổ sung unit test cho `runFastDomainFigure` trong `tests/domain-figure.test.tsx`.
- [x] **2.2.** Trong `js-interface-packages/mdx-book-studio/src/lib/compute/fast-scene-view.tsx`:
  - Chuyển bản in (`data-part="fast-scene-print-fallback"`) khi có `fastScene.scene` sang render trực tiếp bằng `<UnifiedSceneView playback={{ progress: 1 }} interactive={false} ... />`, loại bỏ `dangerouslySetInnerHTML` ở nhánh có `SceneIR`.
- [x] **2.3.** Trong `js-interface-packages/slidekit-studio/src/lib/compute/adapters.ts`:
  - Bổ sung `SLIDE_DOMAIN_ADAPTERS` và `buildSlideDomainProps` định tuyến trực tiếp qua 15 hàm `adapt*ToProps` dùng chung, kèm test trong `tests/lib/compute/compute-adapters.test.ts`.
- [x] **Kiểm chứng GĐ 2:** `mdx-book-studio` (`build-lib.mjs`, `tsc --noEmit`, `vite build`, 4/4 Vitest suite 25/25 test), `slidekit-studio` (`verify-lib.mjs`, `run-tests.mjs` 117/117 test), và `fastdocs` (`tsc --noEmit`, `vitest run` 11/11 tệp 62/62 test) đạt 100% PASS.

## Giai đoạn 3: Dọn nợ kỹ thuật dài hạn — Làm dày 3 ngăn barrel & Lộ trình di trú hệ component miền cũ (`F3`, `F4`) ✅
- [x] **3.1.** Làm dày thực chất 3 ngăn barrel 1 file (`F4`) mà không phá vỡ import hiện có:
  - `slidekit-studio/src/lib/layouts/`: bổ sung `SlideLayoutShell.tsx`, `SplitSlideLayout.tsx`, `GridSlideLayout.tsx` và xuất từ `layouts/index.ts`.
  - `remotion-studio/src/lib/primitives/`: bổ sung `VideoTypography.tsx`, `VideoSurfaceCard.tsx`, `VideoCallout.tsx` và xuất từ `primitives/index.ts`.
  - `remotion-studio/src/lib/video/`: bổ sung `VideoSceneShell.tsx`, `VideoBeatOverlay.tsx`, `VideoTransitionTrack.tsx` và xuất từ `video/index.ts`.
- [x] **3.2.** Khoanh vùng & đánh dấu lộ trình di trú hệ component miền cũ (`F3`):
  - Bổ sung bảng ánh xạ di trú & hằng số `STEM_GEOMETRY_MIGRATION_MAP` trong `slidekit-studio/src/lib/slide/templates/stem-geometry.ts`.
  - Gắn JSDoc `@deprecated` chỉ dẫn hàm thay thế cho 5 adapter legacy trùng lặp (`fromFastCalcVariation`, `fromFastCalcDomain`, `fromFastStatsBoxGroup`, `fromFastStatsRegression`, `fromFastGraphTrace`) trong `remotion-studio/src/lib/compute/jsCompute.tsx`.
  - Gắn ghi chú phân định ngăn mở rộng native vs `../domainVisuals.tsx` tại `remotion-studio/src/lib/domains/{math,physics,chemistry,charts,code}/index.ts`.
- [x] **3.3.** Kiểm chứng GĐ 3 & Tổng nghiệm thu:
  - `node scripts/verify-interface-symmetry.mjs` đạt 100% đủ 5 mục kể cả Mục 5e (`12/12 examples`).
  - `tsc --noEmit` trên 6 dự án (`scene-renderer`, `domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`) đạt `ALL_TSC_PASS`.
  - `slidekit-studio` (`verify-lib.mjs`, `run-tests.mjs` 117/117 test) và `remotion-studio` (`build-libs.mjs`, `vitest run` 10/10 tệp 155/155 test) đạt 100% PASS.
  - Cập nhật trạng thái hoàn thành vào `plan-023` và `docs/plans/README.md`.
