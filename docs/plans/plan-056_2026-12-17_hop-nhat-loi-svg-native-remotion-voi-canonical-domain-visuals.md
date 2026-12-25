# Kế hoạch: Hợp nhất Lõi Vẽ SVG giữa Native `remotion-studio` và Canonical `@webdocs/domain-visuals` (`plan-056`)

- **Ngày lập:** 2026-12-17
- **Trạng thái:** ✅ Hoàn thành *(4/4 Giai đoạn · Kiểm toán tại [rev-060](../reviews/rev-060_2026-12-18_kiem-toan-doi-chieu-1-1-native-remotion-va-canonical-domain-visuals.md) · Hậu kiểm tại [rev-061](../reviews/rev-061_2026-12-18_hau-kiem-hop-nhat-loi-svg-native-remotion-plan-056.md))*
- **Phạm vi:** `@webdocs/domain-visuals`, `remotion-studio/src/lib/domains/`
- **Tiền nhiệm (Trước đó):** [rev-057](../reviews/rev-057_2026-12-17_tai-danh-gia-doi-chieu-component-sau-plan-051-052-053.md) · [plan-052](plan-052_2026-12-17_mo-rong-trung-han-primitives-diagrams-va-40-domain-visuals-js-interface.md) · [plan-053](plan-053_2026-12-17_kien-truc-dai-han-mot-nguon-chan-ly-ba-hinh-thai-js-interface.md) · [rev-055](../reviews/rev-055_2026-12-17_hau-kiem-trung-han-plan-052-40-domain-visuals-va-7-so-do.md)
- **Kế nhiệm (Tiếp theo):** [rev-060](../reviews/rev-060_2026-12-18_kiem-toan-doi-chieu-1-1-native-remotion-va-canonical-domain-visuals.md) *(Kiểm toán GĐ 1)* · [rev-061](../reviews/rev-061_2026-12-18_hau-kiem-hop-nhat-loi-svg-native-remotion-plan-056.md) *(Hậu kiểm GĐ 4)*

---

## 1. Mục tiêu
Loại bỏ trùng lặp mã vẽ SVG giữa các component Native Remotion (nhóm `Stat*`, `Calc*`, `Alg*`, `Mech*`, `Wave*`, `Chem*`) và các bản Canonical `@webdocs/domain-visuals/renderers`, bảo đảm **100% tương thích ngược** cho các composition, `examples/` và Showcase hiện có của `remotion-studio`.

---

## 2. Lộ trình 4 Giai đoạn Triển khai

### Giai đoạn 1 — Kiểm toán & Lập Bảng Đối chiếu 1-1 Các Cặp Trùng Chức năng ✅ *(2026-12-18 · [rev-060](../reviews/rev-060_2026-12-18_kiem-toan-doi-chieu-1-1-native-remotion-va-canonical-domain-visuals.md))*
- [x] **1.1. Lập ma trận đối chiếu đầy đủ các cặp song song tại `remotion-studio/src/lib/domains/`:** phủ đủ **40/40** cặp trên toàn thư viện (trong đó **17/17** cặp trọng tâm tại `charts/faststats/`, `math/`, `physics/`, `chemistry/`).
- [x] **1.2. Phân loại rõ từng cặp thành 3 nhóm:**
  - **(A) Hợp nhất hoàn toàn lõi SVG (`12` cặp; `6` trọng tâm):** ủy quyền trực tiếp `*Renderer` của `@webdocs/domain-visuals/renderers`.
  - **(B) Ủy quyền lõi + giữ lớp trang trí video (`18` cặp; `8` trọng tâm):** giữ thêm overlay/nhãn LaTeX hoặc hiệu ứng frame đặc thù bên trên core renderer.
  - **(C) Ngoại lệ kiến trúc (`10` cặp; `3` trọng tâm):** giữ nguyên lõi Native cho các Container Context (`C1`), Layer `<g>` tiêu thụ Context (`C2`), và `ChemReactionKineticsView` (`C3`, khác bản chất hiển thị).

### Giai đoạn 2 — Bổ sung Tùy chọn Mở rộng vào `@webdocs/domain-visuals/renderers` ✅ *(2026-12-18)*
- [x] **2.1. Nâng cấp 11 core renderers (`stateless`, `frame-agnostic`)** (`ConfidenceIntervalPlotRenderer`, `HypothesisTestStageRenderer`, `DiscretePMFChartRenderer`, `SummaryStatsPanelRenderer`, `ContingencyTableRenderer`, `BoxPlotRenderer`, `HistogramRenderer`, `ScatterRegressionRenderer`, `VariationTableRenderer`, `UnitCircleRenderer`, `CollisionTrackRenderer`) với các tùy chọn optional, giữ nguyên 100% hành vi mặc định và không phụ thuộc Remotion hooks.
- [x] **2.2. Kiểm chứng `domain-visuals` (`lint`, `build`, `test` 27/27 PASS) & parity `tsc --noEmit`** trên `slidekit-studio` và `mdx-book-studio` đạt 100%.

### Giai đoạn 3 — Chuyển Ruột Vẽ SVG ở `remotion-studio` sang Ủy quyền Core Renderer ✅ *(2026-12-18)*
- [x] **3.1. Tái cấu trúc 7 component ưu tiên (6 Nhóm A trọng tâm + `StatHypothesisTestStage` Nhóm B) trong `remotion-studio/src/lib/domains/`:**
  - Giữ nguyên tên export, `<FileName>Props` và chữ ký `React.FC<<FileName>Props>` (0 breaking change).
  - Thay toàn bộ ruột tự vẽ SVG/HTML bằng ủy quyền sang `*Renderer` của `@webdocs/domain-visuals/renderers` (`StatConfidenceIntervalPlot`, `StatDiscretePMFChart`, `StatSummaryPanel`, `StatContingencyTableView`, `StatHypothesisTestStage`, `CalcUnitCircle`, `MechCollisionTrack`), chạy `tsc --noEmit` & `vitest` (`contracts.test.tsx` + `classification.test.ts` **123/123 PASS**).
- [x] **3.2. Cập nhật Showcase `classification.ts`:** bổ sung 7 mục vào `SELECTION_HINTS` ghi rõ đã dùng chung lõi `@webdocs/domain-visuals/renderers` (0 trùng lặp logic vẽ).

### Giai đoạn 4 — Kiểm chứng Hồi quy & Hậu kiểm (`rev-061`) ✅ *(2026-12-18)*
- [x] **4.1. Chạy toàn bộ test hồi quy `remotion-studio`** (`vitest run` **196/196 PASS**, `build:libs` 9/9 gói, `vite build` **11.85s**), và `npm.cmd run verify:ecosystem:browser` (**13/13 cổng kiểm định PASS**, bao gồm `verify-interface-symmetry` và các geometry/catalog gates).
- [x] **4.2. Xuất báo cáo [rev-061](../reviews/rev-061_2026-12-18_hau-kiem-hop-nhat-loi-svg-native-remotion-plan-056.md)** và cập nhật trạng thái vào `docs/plans/README.md`.
