# Kế hoạch Trung hạn: Mở rộng `primitives/`, Phổ cập `diagrams/` & Nâng Lõi `@webdocs/domain-visuals` lên 40 Component (`plan-052`)

- **Ngày lập:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành *(5/5 Giai đoạn · Hậu kiểm tại [rev-055](../reviews/rev-055_2026-12-17_hau-kiem-trung-han-plan-052-40-domain-visuals-va-7-so-do.md))*
- **Phạm vi:** `@webdocs/domain-visuals`, `mdx-book-studio`, `remotion-studio`, `slidekit-studio`, `fastdocs`, `scripts/verify-interface-symmetry.mjs`
- **Tiền nhiệm (Trước đó):** [plan-051](plan-051_2026-12-17_dong-bo-ngan-han-phan-loai-ten-goi-va-chuan-ui-js-interface.md) · [rev-053](../reviews/rev-053_2026-12-17_so-sanh-doi-chieu-component-nguoi-dung-cuoi-js-interface.md)
- **Kế nhiệm (Tiếp theo):** [plan-053](plan-053_2026-12-17_kien-truc-dai-han-mot-nguon-chan-ly-ba-hinh-thai-js-interface.md)

---

## 1. Mục tiêu Trung hạn (P1)
Bù đắp 3 khoảng trống năng lực có giá trị sư phạm cao nhất được phát hiện trong [rev-053](../reviews/rev-053_2026-12-17_so-sanh-doi-chieu-component-nguoi-dung-cuoi-js-interface.md):
1. Đưa `primitives/` của `mdx-book-studio` từ **8 → ~20 component** đủ sức trình bày sách khoa học – kỹ thuật.
2. Phổ cập bộ **7 Sơ đồ Tư duy (`primitives/diagrams/`)** từ `slidekit-studio` sang `remotion-studio` và `mdx-book-studio`.
3. Mở rộng tầng lõi `@webdocs/domain-visuals` từ **26 → 40 Canonical Domain Visuals** (+14 component thống kê `FastStats` & Toán/Lý/Hóa phổ dụng) để cả 3 studio cùng hưởng lợi đồng bộ.

---

## 2. Lộ trình 5 Giai đoạn Triển khai

### Giai đoạn 1 — Nâng cấp `primitives/` cho `mdx-book-studio` (`8` → `17` Component) — ✅ Hoàn thành
- [x] **1.1. Bổ sung `primitives/typography/` công khai cho sách khoa học:**
  - Tạo `BookRichMathText`, `BookScientificNumber`, `BookAnnotatedEquation`, `BookEquationDerivation` dùng KaTeX (`trust: false`), `.normalize('NFC')`, `tabular-nums`, `--book-*` CSS vars & `measureMaxCh`.
- [x] **1.2. Bổ sung `primitives/overlays/` & `primitives/media/`:**
  - Tạo `BookSectionHeader`, `BookFootnoteBar`, `BookQuotePullBlock`, `BookTopicPillBar`, `BookBeforeAfterCompare` + cập nhật barrels (`overlays/index.ts`, `media/index.ts`, `primitives/index.ts`, `src/lib/index.ts`).
- [x] **1.3. Kiểm chứng:**
  - `npx.cmd tsc --noEmit` (PASS), `npm.cmd run build` (PASS), `npx.cmd tsx tests/book-primitives-v2.test.tsx` (9/9 components PASS), `node scripts/verify-interface-symmetry.mjs` (13/13 PASS).

---

### Giai đoạn 2 — Phổ cập Nhóm 7 Sơ đồ Tư duy (`primitives/diagrams/`) cho Cả 3 Studio — ✅ Hoàn thành
- [x] **2.1. Chuẩn hóa đặc tả dữ liệu chung cho 7 sơ đồ từ `slidekit-studio`:**
  - `TimelineRail`, `ProcessChevronFlow`, `CycleRadialDiagram`, `HierarchyTreeGraph`, `MatrixQuadrant2x2`, `VennOverlapDiagram`, `ConnectorAnnotation`.
- [x] **2.2. Triển khai bản Video có biên đạo (`remotion-studio/src/lib/primitives/diagrams/`):**
  - Bọc `useMotionProgress()` với `staggerFrames = 3`, `resolveSvgFontSize()`, `strokeScale` theo `design-001` v2.0.
- [x] **2.3. Triển khai bản Sách đọc/in ấn (`mdx-book-studio/src/lib/primitives/diagrams/`):**
  - Tối ưu tương phản in ấn, `textWrap: 'pretty'`, 4 theme CSS.
- [x] **2.4. Kiểm chứng Giai đoạn 2:** `tsc --noEmit` + `build` + test render 7 sơ đồ trên cả 3 studio.

---

### Giai đoạn 3 — Mở rộng `@webdocs/domain-visuals` từ `26` → `40` Canonical Domain Visuals (+14) — ✅ Hoàn thành
> Quy ước đặt tên lõi: giữ hậu tố `*View` như 26 component hiện hữu (ví dụ `UnitCircleView`); tiền tố `Slide*`/`Video*`/`Book*` áp ở Giai đoạn 4.
- [x] **3.1. Nhóm `charts/` (+5 từ `FastStats`):**
  - `ConfidenceIntervalPlotView`, `HypothesisTestStageView`, `DiscretePMFChartView`, `SummaryStatsPanelView`, `ContingencyTableView` (`charts/stats-visuals.tsx`).
- [x] **3.2. Nhóm `math/` (+4 phổ dụng):**
  - `UnitCircleView`, `RiemannSumView`, `StepDerivationBoardView`, `VectorField2DView` (`math/extra-visuals.tsx`).
- [x] **3.3. Nhóm `physics/` (+3) & `chemistry/` (+2):**
  - Physics: `WaveInterferenceView`, `SpringOscillatorView`, `CollisionTrackView` (`physics/extra-visuals.tsx`).
  - Chemistry: `PhaseDiagramPTView`, `ReactionKineticsPlotView` (`chemistry/extra-visuals.tsx`).
- [x] **3.4. Cập nhật Schemas, Adapters & `COMPUTE_VISUAL_CONTRACT`:**
  - `DOMAIN_VISUAL_SCHEMAS` 26→40 (contract tự suy ra `domainComponents`), +5 adapter (`adaptStatsConfidenceIntervalToProps`, `adaptStatsPmfToProps`, `adaptStatsDescriptiveToPanelProps`, `adaptStatsContingencyToProps`, `adaptKineticsToPlotProps`), khung chung `svg-frame.tsx`.
  - Kiểm chứng: `tsc --noEmit` PASS, `npm run build` PASS, `npm test` 13/13 PASS (test mới `tests/domain-visuals-wave3.test.ts`).

---

### Giai đoạn 4 — Đồng bộ 40/40 `Video*` | `Slide*` | `Book*` trên 3 Studio & `fastdocs` — ✅ Hoàn thành
- [x] **4.1. Tạo/bọc 14 component Canonical mới trên `slidekit-studio` (`Slide*`) & `mdx-book-studio` (`Book*`).**
- [x] **4.2. Gắn/chuẩn hóa 14 component Canonical mới trên `remotion-studio` (`Video*`)** và cập nhật `DomainFigureView` (`mdx-book-studio`: dispatcher + `DomainVisualComponentName`/`DOMAIN_VISUAL_COMPONENTS`). *(Đã bổ sung 5 adapter engine vào `runFastDomainFigure`: `stats-confidence-interval`, `stats-pmf`, `stats-summary`, `stats-contingency`, `applied-kinetics`; `FastSceneView` render SceneIR nên không cần đổi.)*
- [x] **4.3. Cập nhật Showcase & kiểm thử tích hợp:** `remotion-studio` Showcase +14 mục `*-domain-*` (registry/classification/subgroups; 354→368 mục, test đã cập nhật); `slidekit-studio`/`mdx-book-studio` không có Showcase component miền nên không cần đổi. Test tích hợp mới `mdx-book-studio/tests/book-domain-wave3.test.tsx` (14 `Book*`, dispatcher, 5 adapter). `fastdocs` không tham chiếu trực tiếp `@webdocs/domain-visuals` trong `src/` nên chưa chạy `sync:mdx-books`/`localhost:3100`.

---

### Giai đoạn 5 — Kiểm chứng Đối xứng 40/40 & Hậu kiểm (`rev-055`) — ✅ Hoàn thành
- [x] **5.1. Cập nhật `scripts/verify-interface-symmetry.mjs`:** Nâng chuẩn kiểm định từ `26/26` → `40/40` Canonical Domain Visuals và kiểm tra đủ `7/7` sơ đồ `primitives/diagrams/` trên cả 3 studio (Mục 14 mới — 14/14 PASS).
- [x] **5.2. Chạy toàn bộ cổng kiểm chứng 3 studio + `fastdocs`:**
  - `domain-visuals`: `tsc`, `build`, `npm test` (13/13 PASS).
  - `slidekit-studio`: `tsc`, `build`, `npm test` (120/120 PASS).
  - `remotion-studio`: `tsc`, `build:libs`, `build` PASS; `vitest run` **19/19 file, 193/193 test PASS** (đã sửa `jsCompute.test.tsx` sang `data-layer="geometry"` khớp `fastgeo/src/ir/index.ts`).
  - `mdx-book-studio`: `tsc`, `build`, `vitest run` (1186 + 3 file test Wave 3 PASS).
  - `fastdocs`: `sync:mdx-books`, `typecheck`, `test` (62/62 PASS), clean `next build` PASS.
- [x] **5.3. Xuất báo cáo hậu kiểm [rev-055](../reviews/rev-055_2026-12-17_hau-kiem-trung-han-plan-052-40-domain-visuals-va-7-so-do.md)** và đóng `plan-052`.
