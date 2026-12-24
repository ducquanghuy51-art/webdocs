# Tái Đánh giá Thực trạng Đặt tên Component `remotion-studio` sau Cải tổ Toàn diện theo `guide-007` (`rev-034`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Toàn bộ `js-interface-packages/remotion-studio/src/lib/` (9 gói `@lib/*`) và `examples/videos/` (105 tệp ví dụ)
- **Tài liệu chuẩn đối chiếu:** [guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md](../guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md) · [guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md](../guide/guide-004_2026-12-14_chuan-cau-truc-va-cu-phap-thu-vien-js-interface.md)
- **Tiền nhiệm (Trước đó):** [rev-033_2026-12-17_danh-gia-dat-ten-component-remotion-theo-guide-007.md](rev-033_2026-12-17_danh-gia-dat-ten-component-remotion-theo-guide-007.md)
- **Kế nhiệm (Tiếp theo):** [rev-035_2026-12-17_kiem-ke-100-phan-tram-dat-ten-va-phan-nhom-remotion.md](rev-035_2026-12-17_kiem-ke-100-phan-tram-dat-ten-va-phan-nhom-remotion.md) *(Bổ sung kiểm kê toàn bộ 100% những mục còn sót ở `math`, `code`, `physics`, `chemistry` và `subgroups.ts`)*

---

## 1. Tóm tắt Kết quả Tổng thể

Đợt cải tổ toàn diện đã hoàn tất 4 lô thay đổi (Batch 1–4) trên `js-interface-packages/remotion-studio`, đưa toàn bộ hệ thống tên gọi, phân thư mục và ví dụ về chuẩn quy định tại `guide-007` và `guide-004`.

| Lô (Batch) | Phạm vi thực hiện | Số lượng tệp xử lý | Trạng thái |
| :--- | :--- | :--- | :---: |
| **Batch 1** | Chuẩn hóa 15 component `FastStats` (`domains/charts/faststats/`) sang tiền tố `Stat*` và `BackdropStage` → `CompositeBackdrop` | Đổi tên 16 tệp `.tsx`, cập nhật 28 tệp tham chiếu | ✅ Hoàn tất |
| **Batch 2** | Chuẩn hóa `domains/math/` (`SpacePolyhedron3D`, `SpaceDihedralAngleMarker`, `GeoTheoremBadge`, nhóm `Graph*View`) | Đổi tên 11 tệp `.tsx`, cập nhật 15 tệp tham chiếu | ✅ Hoàn tất |
| **Batch 3** | Phân tầng thư mục `domains/physics/`, `domains/chemistry/`, `domains/code/` theo `contexts/` và các gói con (`fast*`, `standalone/`), giữ `index.ts`, `videoShared.ts`, `Video*.tsx` ở gốc | Di chuyển 46 tệp, cập nhật 44 `filePath` trong `registry.tsx` | ✅ Hoàn tất |
| **Batch 4** | Chuẩn hóa tên 74 tệp ví dụ `FastGeo_{THCS,THPT,HSG,Oly,Vertical}_*.tsx` bổ sung hậu tố `_<PrimaryCommand>` | Đổi tên 74 tệp trong `examples/videos/`, cập nhật `examples/index.ts` và `registry.tsx` | ✅ Hoàn tất |

---

## 2. Chi tiết Đánh giá lại trên 12 Nhóm của `guide-007`

| # | Nhóm / Hạng mục theo `guide-007` | Trạng thái trước cải tổ (`rev-033`) | Trạng thái sau cải tổ (`rev-034`) |
| :---: | :--- | :--- | :--- |
| 1 | `core/` (`tokens/`, `runtime/`, `motion/`, `canvas/`, `composition/`, `math/`) | Đạt chuẩn | ✅ Đạt chuẩn |
| 2 | `primitives/` (`text/`, `layout/`, `geometry/`, `data/`, `media/`, `fx/`) | Đạt chuẩn | ✅ Đạt chuẩn |
| 3 | `layouts/` (General Presentation) | Đạt chuẩn | ✅ Đạt chuẩn |
| 4 | `video/` (`Video*`, `Video*Scene`, 26/26 templates, 4 themes) | Đạt chuẩn | ✅ Đạt chuẩn |
| 5 | `compute/` (`Compute*`, `compute*` adapter, 0 `@deprecated`) | Đạt chuẩn | ✅ Đạt chuẩn |
| 6 | `domains/charts/` — Remotion Charts & `FastStats` (`Stat*`) | 15 component trong `faststats/` dùng tên chung (`BoxPlotChart`, `HistogramChart`, ...) | ✅ Đã đổi toàn bộ 15 component sang tiền tố `Stat*` (`StatBoxPlot`, `StatHistogram`, `StatScatterRegression`, `StatGrowthRatePlot`, `StatDiscretePMFChart`, `StatEmpiricalConvergencePlot`, `StatConfidenceIntervalPlot`, `StatOutlierFencePlot`, `StatHypothesisTestStage`, `StatContingencyTableView`, `StatMarkovChainView`, `StatJointRVMatrixView`, `StatSymbolicStepsCard`, `StatContinuousDistExplorer`, `StatMonteCarloPlot`) và `BackdropStage` → `CompositeBackdrop` |
| 7 | `domains/math/` (`Space*`, `Geo*`, `Graph*View`, `Calc*`, `Algebra*`, `Matrix*`) | Còn `Polyhedron3D`, `DihedralAngleMarker`, `TheoremAssertionBadge` và các tên `Graph*` chưa đồng nhất `Graph*View` | ✅ Đã chuẩn hóa sang `SpacePolyhedron3D`, `SpaceDihedralAngleMarker`, `GeoTheoremBadge`, `GraphAlgorithmView`, `GraphFlowNetworkView`, `GraphBipartiteView`, `GraphTreeHierarchyView`, `GraphMinHeapView`, `GraphDisjointSetView`, `GraphTwoSatView`, `GraphGridTilingView` |
| 8 | `domains/physics/` | Để phẳng ở gốc, chưa tách `contexts/` và gói con `fast*` | ✅ Đã phân nhóm vào `contexts/` và `fastmechanicdynamics/`, `fastthermodynamics/`, `fastelectromagnetics/`, `fastnuclearquantum/`, `standalone/` (giữ `index.ts`, `videoShared.ts`, `Video*.tsx` ở gốc) |
| 9 | `domains/chemistry/` | Để phẳng ở gốc, chưa tách `contexts/` và gói con `fast*` | ✅ Đã phân nhóm vào `contexts/` và `fastgeneralchemistry/`, `fastorganicchemistry/`, `fastinorganicchemistry/`, `fastappliedchemistry/`, `standalone/` |
| 10 | `domains/code/` | Để phẳng ở gốc, chưa tách `contexts/` và `standalone/` | ✅ Đã phân nhóm vào `contexts/` và `standalone/` (cùng `Video*.tsx` ở gốc) |
| 11 | `examples/videos/` (105 tệp ví dụ) | 74 tệp `FastGeo_*` thiếu hậu tố `_<PrimaryCommand>` | ✅ Đã chuẩn hóa toàn bộ 74 tệp `FastGeo_{THCS,THPT,HSG,Oly,Vertical}_*_<PrimaryCommand>.tsx` và đồng bộ `examples/index.ts` + `registry.tsx` |
| 12 | Showcase `registry.tsx` & đường dẫn `filePath` | Cần cập nhật tương ứng khi đổi tên/di chuyển tệp | ✅ 100% `filePath` khớp tệp thực tế trên đĩa (được kiểm chứng tự động bởi `tests/app/showcase/classification.test.ts`) |

---

## 3. Kết quả Kiểm chứng Thực tế (Batch 5)

Toàn bộ lệnh kiểm tra được chạy trực tiếp sau khi hoàn tất Batch 4:

1. **TypeScript (`npx.cmd tsc --noEmit`):** `exit 0` (0 lỗi kiểu).
2. **Build thư viện (`npm.cmd run build:libs`):** `exit 0`, build thành công 9/9 gói `@lib/*` (`@lib/core`, `@lib/video`, `@lib/primitives`, `@lib/general`, `@lib/math`, `@lib/physics`, `@lib/chemistry`, `@lib/charts`, `@lib/code`).
3. **Production Vite build (`npm.cmd run build`):** `exit 0`, `3227 modules transformed`, hoàn tất trong `19.85s`.
4. **Showcase Contract Tests (`npx.cmd vitest run tests/app/showcase/`):**
   - `tests/app/showcase/subgroups.test.ts`: 2 passed
   - `tests/app/showcase/catalogFilters.test.ts`: 5 passed
   - `tests/app/showcase/classification.test.ts`: 5 passed (bao gồm kiểm tra mọi `ShowcaseItem.filePath` tồn tại trên đĩa và khớp glob `.ts`/`.tsx`)
   - Tổng: **3/3 test files passed (12/12 tests passed)**.
5. **Đối xứng Kiến trúc 3 Studio (`node d:\webdocs\scripts\verify-interface-symmetry.mjs`):** `exit 0`, đạt **13/13 kiểm tra PASS** (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `0 export *`, `0 @deprecated`, `26/26 Video*` & `26/26 VIDEO_TEMPLATE_REGISTRY`, `4/4 CanonicalThemeId`).
