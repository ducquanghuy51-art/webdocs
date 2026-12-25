# Tái Đánh giá Toàn diện Component & Tích hợp `js-compute-packages` sau `plan-023` (`rev-014`)

- **Ngày:** 2026-12-15
- **Phạm vi:** 5 gói `js-interface-packages` (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `scene-renderer`, `domain-visuals`), `scripts/verify-interface-symmetry.mjs`, `fastdocs`, và kết nối tới 12 gói `js-compute-packages`
- **Tiền nhiệm (Trước đó):** [rev-013](rev-013_2026-12-15_tai-danh-gia-component-va-tich-hop-js-compute-sau-plan-022.md) · [plan-023](../plans/plan-023_2026-12-15_hoan-thien-examples-khai-thac-adapters-va-don-no-ky-thuat-js-interface-packages.md)
- **Kế nhiệm (Tiếp theo):** [rev-015](rev-015_2026-12-15_danh-muc-chi-tiet-va-bang-so-sanh-6-ngan-component-js-interface-packages.md)

> Bản tái đánh giá này tổng kết toàn bộ chuỗi chuẩn hóa `rev-012 → plan-022 → rev-013 → plan-023`, đối chiếu trực tiếp hiện trạng sau khi hoàn thành 3 giai đoạn của [plan-023](../plans/plan-023_2026-12-15_hoan-thien-examples-khai-thac-adapters-va-don-no-ky-thuat-js-compute-sau-plan-023.md) theo đúng 5 đề mục của [rev-012](rev-012_2026-12-14_danh-gia-toan-dien-component-va-lech-pha-js-compute-trong-js-interface-packages.md).

---

## 1. Bức tranh Tổng thể & So sánh Quy mô 6 Ngăn

Số lượng tệp `.ts`/`.tsx` thực tế bên trong từng ngăn của 3 Studio (không tính `dist/` và `.d.ts`):

| Ngăn (`src/lib/<slot>/`) | `slidekit-studio` | `remotion-studio` | `mdx-book-studio` | Biến động dọc `rev-012 → rev-013 → rev-014` |
| --- | :---: | :---: | :---: | --- |
| `core/` | 36 | 66 | 13 | Ổn định, giữ nguyên lõi runtime từng studio. |
| `layouts/` | **4** *(từ 1)* | 17 | 7 | `slidekit-studio` đã bổ sung `SlideLayoutShell`, `SplitSlideLayout`, `GridSlideLayout` (hết barrel 1 file). |
| `primitives/` | 50 *(36 primitives)* | **4** *(từ 1)* | 8 | `remotion-studio` đã bổ sung `VideoTypography`, `VideoSurfaceCard`, `VideoCallout` (hết barrel 1 file). |
| `domains/` | 7 *(bọc 26 `@webdocs/domain-visuals`)* | 158 *(native + 26 wrapper)* | 7 *(bọc 26 `@webdocs/domain-visuals`)* | 3 Studio đều phủ đủ 26/26 component miền; 5 ngăn native ở `remotion-studio` đã gắn chú thích phân định vai trò. |
| `compute/` | 9 *(12/12 `fast*` + `SLIDE_DOMAIN_ADAPTERS`)* | 2 *(12/12 `fast*`)* | 2 *(`FastSceneView` + `FastComputeErrorBox`)* | Cả 3 Studio đồng bộ `FastSceneView`, `FastComputeErrorBox`, và khai thác 15 `adapt*ToProps`. |
| `<slide \| video \| book>/` | 217 *(78 templates + MDX)* | **4** *(từ 1)* | 16 *(reader + 3 themes)* | `remotion-studio/src/lib/video/` đã bổ sung `VideoSceneShell`, `VideoBeatOverlay`, `VideoTransitionTrack` (hết barrel 1 file). |

> **Kết quả nổi bật:** Không còn bất kỳ ngăn nào là "barrel 1 file rỗng" trên cả 3 Studio.

---

## 2. Ma trận Chi tiết Tích hợp 12 gói `js-compute-packages` (Sau `plan-023`)

| Nhóm | Gói `js-compute-packages` | `slidekit-studio` (`compute/` · `examples/`) | `remotion-studio` (`compute/` · `examples/`) | `mdx-book-studio` (`compiler/` · `examples/`) | Khai thác `@webdocs/domain-visuals/adapters` |
| --- | --- | :---: | :---: | :---: | --- |
| **Toán** | `fastcalc` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptVariationModelToProps`, `adaptDomainToNumberLineProps` |
| **Toán** | `fastgeo` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptGeoSceneToGeometryProps` |
| **Toán** | `fastgraph` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptGraphTraceToTableProps` |
| **Toán** | `faststats` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptStatsSummaryToBoxGroup`, `adaptStatsRegressionToScatterProps` |
| **Lý** | `fastmechanicdynamics` | ✔ · **✔** *(mới)* | ✔ · ✔ | ✔ · ✔ | `adaptMechanicsForcesToProps` |
| **Lý** | `fastthermodynamics` | ✔ · **✔** *(mới)* | ✔ · ✔ | ✔ · ✔ | `adaptThermoCycleToProps` |
| **Lý** | `fastelectromagnetics` | ✔ · **✔** *(mới)* | ✔ · ✔ | ✔ · ✔ | `adaptEmCircuitToProps` |
| **Lý** | `fastnuclearquantum` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptBohrLevelsToEnergyProps` |
| **Hóa** | `fastgeneralchemistry` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptBohrConfigToProps` |
| **Hóa** | `fastinorganicchemistry` | ✔ · **✔** *(mới)* | ✔ · ✔ | ✔ · ✔ | `adaptInorganicComplexToMoleculeProps` |
| **Hóa** | `fastorganicchemistry` | ✔ · **✔** *(mới)* | ✔ · ✔ | ✔ · ✔ | `adaptOrganicMoleculeToProps` |
| **Hóa** | `fastappliedchemistry` | ✔ · **✔** *(mới)* | ✔ · ✔ | ✔ · ✔ | `adaptAppliedTitrationToProps`, `adaptAppliedCellToProps` |
| **Tổng** | **12 gói** | **12/12** · **12/12** | **12/12** · **12/12** | **12/12** · **12/12** | **15/15 adapters** (`SLIDE_DOMAIN_ADAPTERS` + `runFastDomainFigure` + `jsCompute.tsx`) |

---

## 3. Đánh giá Hiệu quả Cơ chế Kiểm soát Danh mục (`COMPUTE_VISUAL_CONTRACT`)

Sau khi bổ sung **Mục 5e** ở GĐ 1 của `plan-023`, [`scripts/verify-interface-symmetry.mjs`](../../scripts/verify-interface-symmetry.mjs) hiện khóa cứng tự động toàn bộ 5 tiêu chí trên cả 3 Studio:
1. **5a (`12/12 fast*`):** Đủ 12 gói `js-compute-packages` tại `compute/` (hoặc `compiler/`).
2. **5b (`26/26 domain`):** Đủ 26 component miền chuẩn trong `src/lib/domains/`.
3. **5c (`FastSceneView` & `FastComputeErrorBox`):** Xuất chuẩn từ `src/lib/compute/`.
4. **5d (`0 domain re-export`):** Cấm `src/lib/compute/` re-export ngược từ `domains/`.
5. **5e (`12/12 examples`):** Đủ 12/12 gói `fast*` được minh họa thực tế trong `examples/`.

Kết hợp với `ALL_TSC_PASS` trên cả 6 dự án (`scene-renderer`, `domain-visuals`, `slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `fastdocs`), mọi lệch pha về độ phủ gói tính toán hay rò rỉ ranh giới giữa các ngăn đều bị chặn ngay ở bước kiểm tra tự động.

---

## 4. Tổng kết Xử lý 6 Sự Bất hợp lý (`F1`–`F6`) từ `rev-012` đến `rev-014`

| Mã | Vấn đề gốc trong `rev-012` | Trạng thái (`rev-014`) | Kết quả đạt được sau `plan-022` & `plan-023` |
| :---: | --- | :---: | --- |
| **F1** | Lệch pha độ phủ 12 gói `fast*` ở `compute/` và `examples/` | **✅ Đã xử lý** | Cả 3 Studio đạt **12/12** ở `compute/`/`compiler/` và **12/12** ở `examples/`, được khóa bởi Mục 5a & 5e. |
| **F2** | Tên & cơ chế hiển thị `SceneIR` gây hiểu nhầm / `dangerouslySetInnerHTML` | **✅ Đã xử lý** | Cả 3 Studio xuất `FastSceneView` thống nhất; bản in của `mdx-book-studio/src/lib/compute/fast-scene-view.tsx` khi có `SceneIR` chuyển sang `<UnifiedSceneView playback={{ progress: 1 }} interactive={false} />` (chỉ fallback SVG tĩnh khi thiếu `scene`). |
| **F4** | Độ dày thực chất của 6 ngăn mất cân đối (ngăn barrel 1 file) | **✅ Đã xử lý** | Đã bổ sung component thực chất cho `slidekit/layouts/` (4 file), `remotion/primitives/` (4 file), `remotion/video/` (4 file). |
| **F5** | Thiếu đồng bộ Error Boundary & tái sử dụng 15 `adapt*ToProps` | **✅ Đã xử lý** | `FastComputeErrorBox` dùng chung từ `@webdocs/scene-renderer`; `mdx-book-studio` có `runFastDomainFigure` và `slidekit-studio` có `SLIDE_DOMAIN_ADAPTERS` + `buildSlideDomainProps` định tuyến trực tiếp qua 15 `adapt*ToProps`. |
| **F6** | Rò rỉ ranh giới Ngăn 4 (`domains`) ↔ Ngăn 5 (`compute`) ở `remotion-studio` | **✅ Đã xử lý** | Đã gỡ `export * from '../domains/domainVisuals'` và khóa cứng bằng Mục 5d. |
| **F3** | Song song nhiều hệ component miền cũ/mới | **🟡 Đã khoanh vùng có kiểm soát** | Đã gắn `STEM_GEOMETRY_MIGRATION_MAP` + `@deprecated` trên `stem-geometry.ts` (`slidekit-studio`), gắn `@deprecated` chỉ dẫn thay thế trên 5 adapter legacy trong `jsCompute.tsx`, và phân định rõ ngăn mở rộng native ở `remotion-studio/src/lib/domains/*`. Giữ nguyên mã cũ để bảo toàn tương thích ngược cho các template/video hiện hành. |

---

## 5. Kết luận & Khuyến nghị Bảo trì Dài hạn

Kiến trúc `js-interface-packages` sau `plan-022` và `plan-023` đã đạt trạng thái **đồng bộ cả hình thức lẫn nội dung**, có hàng rào tự động (`verify-interface-symmetry.mjs` + `COMPUTE_VISUAL_CONTRACT`) bảo vệ:
- **Không cần kế hoạch đại tu mới (`plan-024`) ở thời điểm này.**
- **Nhịp bảo trì định kỳ:**
  1. Khi thêm gói `js-compute-packages` thứ 13 trở đi, cập nhật `COMPUTE_VISUAL_CONTRACT` trước, sau đó chạy `node scripts/verify-interface-symmetry.mjs` để dẫn đường cập nhật đồng loạt cả 3 Studio + `examples/`.
  2. Khi có dịp chỉnh sửa các template thuộc 5 nhóm trong `STEM_GEOMETRY_MIGRATION_MAP` (`slidekit-studio`) hoặc các video dùng 5 hàm `@deprecated` trong `jsCompute.tsx` (`remotion-studio`), chuyển dần sang `Slide*` / `@webdocs/domain-visuals/adapters` rồi xóa mã legacy khi không còn caller.
