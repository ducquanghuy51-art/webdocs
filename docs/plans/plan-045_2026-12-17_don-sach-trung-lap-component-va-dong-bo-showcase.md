# Kế hoạch Dọn sạch Trùng lặp Component (Mức 1) & Chuẩn hóa Hiển thị Showcase (Mức 2) (`plan-045`)

- **Ngày:** 2026-12-17
- **Phạm vi:** `js-interface-packages/remotion-studio/src/lib/` (`core/`, `primitives/`, `video/`, `domains/math/`, `domains/charts/`), `src/app/showcase/`, `tests/`
- **Tiền nhiệm (Trước đó):** [rev-039_2026-12-17_tong-ra-soat-trung-lap-component-toan-thu-vien.md](../reviews/rev-039_2026-12-17_tong-ra-soat-trung-lap-component-toan-thu-vien.md)
- **Kế nhiệm (Tiếp theo):** *(Đã hoàn tất toàn bộ GĐ 1–4)*
- **Trạng thái:** ✅ Hoàn thành (Giai đoạn 1–4)

---

## Giai đoạn 1 — Dọn Trùng tên & Bản Hardcode ở `core/`, `primitives/`, `video/` (Cụm 1–5) ✅
- [x] **1.1. Cụm 1 (`VideoThemeProvider` trùng tên):** Đổi `src/lib/video/themes/VideoThemeProvider.tsx` → `CanonicalVideoThemeProvider.tsx` (giữ `VideoThemeProvider` duy nhất tại `@lib/core/runtime/ThemeContext.tsx`).
- [x] **1.2. Cụm 2 (`VideoSurfaceCard` vs `GlassSurface`):** Bổ sung `variant?: 'glass' | 'solid' | 'outline'` vào `GlassSurface.tsx` (dùng `useVideoTheme()`) và xóa `VideoSurfaceCard.tsx`.
- [x] **1.3. Cụm 3 (`CalloutBox` vs `VideoCallout`):** Bổ sung `animate?: boolean` vào `CalloutBox.tsx`, xóa `VideoCallout.tsx` và gỡ `primitives-video-callout` khỏi Showcase (`353` → `352`).
- [x] **1.4. Cụm 4 (`VideoSceneShell` vs `VideoStageLayout`):** Chuyển `VideoSceneShell.tsx` bọc qua `VideoStageLayout` để mọi scene đều có `StageContext`.
- [x] **1.5. Cụm 5 (`CodeSnippet` vs `CodeWindow`):** Thu gọn JSDoc và ranh giới sử dụng `CodeSnippet.tsx` chỉ làm inline snippet nhẹ.

## Giai đoạn 2 — Rút Lõi Dùng Chung & Phân định Rạch ròi ở `domains/` (Cụm 6–9) ✅
- [x] **2.1. Cụm 6 (`CalcAlgebraicTransformBoard` / `AlgStepDerivation` / `StatSymbolicStepsCard`):** Tạo `domains/math/shared/MathStepRow.tsx` làm row step dùng chung.
- [x] **2.2. Cụm 7 (`CalcDistributionCurve` vs `StatContinuousDistExplorer`):** Phân định rõ `[Layer trong CalcCoordinatePlane]` vs `[Widget độc lập FastStats]` trong `registry.tsx` & `classification.ts`.
- [x] **2.3. Cụm 8 (`CalcVector` vs `GeoVector`):** Rút `domains/math/shared/VectorArrowSvg.tsx` làm renderer SVG dùng chung cho cả `CalcVector` và `GeoVector`.
- [x] **2.4. Cụm 9 (`GeoSegment` vs `GeoSegmentMark`):** Rút `domains/math/fastgeo/layers/segmentMarkUtils.ts` (`computeSegmentTickLines`) dùng chung cho cả `GeoSegment` và `GeoSegmentMark`.

## Giai đoạn 3 — Chuẩn hóa Hiển thị Showcase cho Mức 2 (26 Cặp `Video*` vs Native) ✅
- [x] **3.1.** Gắn prefix `[Đa Studio · Canonical]` vào `summary` của 4 mục `Video*` trên Showcase (`VideoVariationTable`, `VideoEnergyLevel`, `VideoBohrAtom`, `VideoBoxPlot`).
- [x] **3.2.** Bổ sung `SELECTION_HINTS` song song cho cả 4 cặp Canonical ↔ Native trong `classification.ts`.

## Giai đoạn 4 — Kiểm chứng Toàn diện ✅
- [x] **4.1.** `npm.cmd run build:libs`: 9/9 gói `@lib/*` PASS.
- [x] **4.2.** `npx.cmd tsc --noEmit` (0 lỗi) và `npm.cmd run build` (`vite build` 3268 modules).
- [x] **4.3.** `npx.cmd vitest run tests/app/showcase/ tests/lib/primitives/ tests/lib/video/`: 6/6 files, **24/24 tests PASS**.
- [x] **4.4.** `node d:\webdocs\scripts\verify-interface-symmetry.mjs`: **13/13 PASS**.
