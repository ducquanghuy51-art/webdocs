# Hậu kiểm Hợp nhất Lõi Vẽ SVG giữa Native `remotion-studio` & Canonical `@webdocs/domain-visuals` (`plan-056` → `rev-061`)

- **Ngày hậu kiểm:** 2026-12-18
- **Phạm vi:** Toàn bộ 4 giai đoạn của [plan-056](../plans/plan-056_2026-12-17_hop-nhat-loi-svg-native-remotion-voi-canonical-domain-visuals.md) trên `@webdocs/domain-visuals` và `remotion-studio/src/lib/domains/`.
- **Tiền nhiệm (Trước đó):** [plan-056](../plans/plan-056_2026-12-17_hop-nhat-loi-svg-native-remotion-voi-canonical-domain-visuals.md) · [rev-060](rev-060_2026-12-18_kiem-toan-doi-chieu-1-1-native-remotion-va-canonical-domain-visuals.md) · [rev-057](rev-057_2026-12-17_tai-danh-gia-doi-chieu-component-sau-plan-051-052-053.md)
- **Kế nhiệm (Tiếp theo):** Hoàn tất trọn bộ 3 kế hoạch xử lý tồn đọng từ `rev-057` (`plan-054`, `plan-055`, `plan-056`).

---

## 1. Tổng kết Kết quả 4 Giai đoạn Triển khai

1. **Giai đoạn 1 — Kiểm toán & Lập Bảng Đối chiếu 1-1 ([rev-060](rev-060_2026-12-18_kiem-toan-doi-chieu-1-1-native-remotion-va-canonical-domain-visuals.md)):**
   - Phủ đủ **40/40** cặp giữa Native `remotion-studio/src/lib/domains/` và Canonical `@webdocs/domain-visuals/renderers` (trong đó **17/17** cặp trọng tâm).
   - Phân loại rõ ràng: **12** Nhóm (A) hợp nhất hoàn toàn lõi SVG, **18** Nhóm (B) ủy quyền lõi + giữ lớp trang trí video/LaTeX, và **10** Nhóm (C) ngoại lệ kiến trúc (Container Context `C1`, Layer `<g>` `C2`, và `ChemReactionKineticsView` `C3`).
2. **Giai đoạn 2 — Nâng cấp 11 Core Renderers (`stateless`, `frame-agnostic`):**
   - Bổ sung các tùy chọn mở rộng (optional, 100% tương thích ngược) cho 11 renderer ưu tiên trong `@webdocs/domain-visuals/src/` (`ConfidenceIntervalPlotRenderer`, `HypothesisTestStageRenderer`, `DiscretePMFChartRenderer`, `SummaryStatsPanelRenderer`, `ContingencyTableRenderer`, `BoxPlotRenderer`, `HistogramRenderer`, `ScatterRegressionRenderer`, `VariationTableRenderer`, `UnitCircleRenderer`, `CollisionTrackRenderer`).
   - Bổ sung unit test tại `tests/core-renderers-extended-options.test.ts`; toàn bộ `domain-visuals` đạt **27/27 PASS**.
3. **Giai đoạn 3 — Ủy quyền Lõi SVG tại `remotion-studio` (0 Breaking Change):**
   - Chuyển ruột vẽ của **7 component ưu tiên** (`StatConfidenceIntervalPlot`, `StatDiscretePMFChart`, `StatSummaryPanel`, `StatContingencyTableView`, `StatHypothesisTestStage`, `CalcUnitCircle`, `MechCollisionTrack`) sang ủy quyền trực tiếp `*Renderer` của `@webdocs/domain-visuals/renderers`, giữ nguyên 100% tên export, interface props và chữ ký `React.FC`.
   - Cập nhật `SELECTION_HINTS` trong `src/app/showcase/classification.ts` cho 7 component đã dùng chung lõi.
4. **Giai đoạn 4 — Kiểm chứng Hồi quy & Hệ sinh thái:**
   - Toàn bộ suite hồi quy, build thư viện, build Vite và 13/13 cổng kiểm định hệ sinh thái đều **PASS**.

---

## 2. Kết quả Kiểm chứng Thực đo

| Cổng kiểm tra | Lệnh chạy | Kết quả thực đo |
| :--- | :--- | :--- |
| **`@webdocs/domain-visuals`** | `npm.cmd run lint && npm.cmd run build && npm.cmd run test` | ✅ **27/27 tests PASS** (`fail 0`) |
| **`remotion-studio` Unit & Contract Tests** | `npx.cmd vitest run` | ✅ **21 files · 196/196 tests PASS** |
| **`remotion-studio` Library & App Build** | `npm.cmd run build:libs && npm.cmd run build` | ✅ **9/9 `@lib/*` built · Vite built in 11.85s** |
| **Toàn Hệ sinh thái & Browser Geometry Gate** | `npm.cmd run verify:ecosystem:browser` | ✅ **13/13 CỔNG KIỂM ĐỊNH PASS** (bao gồm `verify-interface-symmetry`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `verify-slide-geometry`, `verify-book-geometry`, `videoCatalog`/`templates-v2` 8/8 PASS) |

---

## 3. Kết luận

**`plan-056` đạt chuẩn nghiệm thu 4/4 giai đoạn.** Cùng với việc hoàn tất [plan-054](../plans/plan-054_2026-12-17_playwright-visual-craft-bounding-box-gate-slidekit-va-mdx-book.md) (`rev-058`) và [plan-055](../plans/plan-055_2026-12-17_showcase-catalog-component-mien-cho-slidekit-va-mdx-book.md) (`rev-059`), toàn bộ 3 điểm tồn đọng nêu tại [rev-057](rev-057_2026-12-17_tai-danh-gia-doi-chieu-component-sau-plan-051-052-053.md) đã được giải quyết hoàn chỉnh.
