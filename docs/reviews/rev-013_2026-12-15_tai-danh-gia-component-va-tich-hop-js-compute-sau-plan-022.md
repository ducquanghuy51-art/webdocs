# Tái Đánh giá Toàn diện Component & Tích hợp `js-compute-packages` sau `plan-022` (`rev-013`)

- **Ngày:** 2026-12-15
- **Phạm vi:** 5 gói `js-interface-packages` (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `scene-renderer`, `domain-visuals`), `scripts/verify-interface-symmetry.mjs`, `fastdocs`, và kết nối tới 12 gói `js-compute-packages`
- **Tiền nhiệm (Trước đó):** [rev-012](rev-012_2026-12-14_danh-gia-toan-dien-component-va-lech-pha-js-compute-trong-js-interface-packages.md) · [plan-022](../plans/plan-022_2026-12-14_chuan-hoa-component-js-compute-va-kiem-soat-danh-muc-compute-visual-contract.md)
- **Kế nhiệm (Tiếp theo):** [plan-023](../plans/plan-023_2026-12-15_hoan-thien-examples-khai-thac-adapters-va-don-no-ky-thuat-js-interface-packages.md)

> Bản tái đánh giá này đối chiếu trực tiếp hiện trạng sau khi hoàn thành 4 giai đoạn của [plan-022](../plans/plan-022_2026-12-14_chuan-hoa-component-js-compute-va-kiem-soat-danh-muc-compute-visual-contract.md) theo đúng 5 đề mục của [rev-012](rev-012_2026-12-14_danh-gia-toan-dien-component-va-lech-pha-js-compute-trong-js-interface-packages.md), đo đạc lại bằng số liệu tệp thực tế và kết quả kiểm chứng tự động.

---

## 1. Bức tranh Tổng thể & So sánh Quy mô 6 Ngăn

Số lượng tệp `.ts`/`.tsx` thực tế bên trong từng ngăn của 3 Studio (không tính `dist/` và `.d.ts`):

| Ngăn (`src/lib/<slot>/`) | `slidekit-studio` | `remotion-studio` | `mdx-book-studio` | Biến động so với `rev-012` & Nhận xét |
| --- | :---: | :---: | :---: | --- |
| `core/` | 36 | 66 | 13 | Giữ nguyên quy mô ổn định theo runtime của từng studio. |
| `layouts/` | **1** *(chỉ barrel)* | 17 | 7 | Không đổi; `slidekit-studio` vẫn chỉ re-export từ `slide/templates/` & `primitives/`. |
| `primitives/` | 50 *(36 primitives)* | **1** *(chỉ barrel)* | 8 | Không đổi; `remotion-studio` vẫn re-export từ `core/`. |
| `domains/` | 7 *(bọc 26 `@webdocs/domain-visuals`)* | **158** *(native + 26 wrapper)* | 7 *(bọc 26 `@webdocs/domain-visuals`)* | Không đổi; 3 Studio đều phủ đủ 26/26 component miền chuẩn. |
| `compute/` | 9 *(12/12 gói `fast*`)* | 2 *(12/12 gói `fast*`)* | 2 *(`FastSceneView` + `FastComputeErrorBox`)* | `remotion-studio` tăng từ 11/12 lên **12/12** gói `fast*`, gỡ rò rỉ `domains`, thêm `FastSceneView` & `FastComputeErrorBox`; `slidekit` & `mdx-book` đồng bộ `FastSceneView`, `FastComputeErrorBox` & 15 `adapt*ToProps`. |
| `<slide \| video \| book>/` | 217 *(78 templates + MDX)* | **1** *(chỉ barrel)* | 16 *(reader + 3 themes)* | Không đổi; `remotion-studio/src/lib/video/` vẫn là barrel trỏ về `core/`. |

*(Hai gói lõi dùng chung sau `plan-022`: [`scene-renderer/src/`](../../js-interface-packages/scene-renderer/src) tăng từ 8 lên **9 file** do bổ sung [`src/error-box.tsx`](../../js-interface-packages/scene-renderer/src/error-box.tsx); [`domain-visuals/src/`](../../js-interface-packages/domain-visuals/src) có **10 file**, công bố `COMPUTE_VISUAL_CONTRACT` trong [`src/schemas/index.ts`](../../js-interface-packages/domain-visuals/src/schemas/index.ts) và **15** hàm `adapt*ToProps` trong [`src/adapters/index.ts`](../../js-interface-packages/domain-visuals/src/adapters/index.ts).)*

---

## 2. Ma trận Chi tiết Tích hợp 12 gói `js-compute-packages` (Trước vs Sau `plan-022`)

| Nhóm | Gói `js-compute-packages` | `slidekit-studio` (`compute/` · `examples/`) | `remotion-studio` (`compute/` · `examples/`) | `mdx-book-studio` (`compiler/` · `examples/`) | `@webdocs/domain-visuals/adapters` |
| --- | --- | :---: | :---: | :---: | :---: |
| **Toán** | `fastcalc` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptVariationModelToProps`, `adaptDomainToNumberLineProps` |
| **Toán** | `fastgeo` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptGeoSceneToGeometryProps` |
| **Toán** | `fastgraph` | ✔ · ✔ | **✔** *(mới)* · ✔ | ✔ · ✔ | `adaptGraphTraceToTableProps` |
| **Toán** | `faststats` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptStatsSummaryToBoxGroup`, `adaptStatsRegressionToScatterProps` |
| **Lý** | `fastmechanicdynamics` | ✔ · **✖** | ✔ · **✔** *(mới)* | ✔ · ✔ | `adaptMechanicsForcesToProps` |
| **Lý** | `fastthermodynamics` | ✔ · **✖** | ✔ · **✔** *(mới)* | ✔ · ✔ | `adaptThermoCycleToProps` |
| **Lý** | `fastelectromagnetics` | ✔ · **✖** | ✔ · **✔** *(mới)* | ✔ · ✔ | `adaptEmCircuitToProps` |
| **Lý** | `fastnuclearquantum` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptBohrLevelsToEnergyProps` |
| **Hóa** | `fastgeneralchemistry` | ✔ · ✔ | ✔ · ✔ | ✔ · ✔ | `adaptBohrConfigToProps` |
| **Hóa** | `fastinorganicchemistry` | ✔ · **✖** | ✔ · **✔** *(mới)* | ✔ · ✔ | `adaptInorganicComplexToMoleculeProps` |
| **Hóa** | `fastorganicchemistry` | ✔ · **✖** | ✔ · **✔** *(mới)* | ✔ · ✔ | `adaptOrganicMoleculeToProps` |
| **Hóa** | `fastappliedchemistry` | ✔ · **✖** | ✔ · **✔** *(mới)* | ✔ · ✔ | `adaptAppliedTitrationToProps`, `adaptAppliedCellToProps` |
| **Tổng (`rev-012` → `rev-013`)** | **12 gói** | **12/12** · **6/12** *(+1 so với 5/12)* | **12/12** *(từ 11/12)* · **12/12** *(từ 6/12)* | **12/12** · **12/12** | **15 adapters** *(re-export ở cả 3 Studio)* |

> **Ghi chú đo đạc:** Trong `slidekit-studio/examples/`, 6 gói hiện đã có live-deck/tài liệu mẫu là `fastcalc`, `fastgeo`, `fastgraph`, `faststats`, `fastnuclearquantum`, `fastgeneralchemistry`; còn thiếu 6 gói Lý/Hóa (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`).

---

## 3. Đánh giá Hiệu quả Cơ chế Kiểm soát Danh mục (`COMPUTE_VISUAL_CONTRACT`)

### 3.1. Mô hình 3 tầng sau khi triển khai
Hợp đồng [`COMPUTE_VISUAL_CONTRACT`](../../js-interface-packages/domain-visuals/src/schemas/index.ts#L149-L167) và **Mục 5** trong [`scripts/verify-interface-symmetry.mjs`](../../scripts/verify-interface-symmetry.mjs) đã hiện thực hóa thành công mô hình **siết đúng chỗ, thả đúng nơi**:

| Tầng | Phạm vi thực tế sau `plan-022` | Cơ chế kiểm soát hiện có | Đánh giá hiệu quả |
| --- | --- | --- | --- |
| **Tầng 1 — Dữ liệu & Adapter** | `UnifiedSceneView` + `FastComputeErrorBox` ở `@webdocs/scene-renderer`; 26 schemas + 15 `adapt*ToProps` ở `@webdocs/domain-visuals` | Build `dist/` + unit test độc lập tại 2 gói lõi; cả 3 Studio đều re-export 15 `adapt*ToProps` | **Đạt chuẩn hợp đồng chung.** Mọi Studio dùng chung một chuẩn dữ liệu, error box và bộ adapter. |
| **Tầng 2 — Danh mục Năng lực** | 12/12 gói `fast*`, 26/26 domain views, `FastSceneView`, `FastComputeErrorBox`, cấm `compute/` re-export `domains` | **Tự động khóa cứng** bởi `verify-interface-symmetry.mjs` (Mục 5a–5d) + `tsc --noEmit` toàn 6 dự án (`ALL_TSC_PASS`) | **Rất hiệu quả.** Ngăn chặn ngay tình trạng thiếu gói `fast*`, thiếu component miền hoặc rò rỉ ranh giới Ngăn 4 ↔ Ngăn 5. |
| **Tầng 3 — Vỏ Trình diễn Đặc thù** | `slide/` (Step, 1280×720), `video/` (frame motion), `book/` (static print + 3 themes) | Tự do thiết kế theo phương tiện | **Giữ được bản sắc riêng** mà không phá vỡ tính tương đương dữ liệu. |

### 3.2. Khoảng trống kiểm soát còn lại
1. **Chưa kiểm soát độ phủ `examples/` trong `verify-interface-symmetry.mjs`:** Vì vậy `remotion-studio` và `mdx-book-studio` đã đạt `12/12` ví dụ, nhưng `slidekit-studio/examples/` vẫn đang dừng ở `6/12` mà script kiểm tra chưa bắt lỗi.
2. **Kiểm tra ở mức export/tìm chuỗi hơn là kiểm tra sử dụng thực tế:** Trong `slidekit-studio/src/lib/compute/index.ts` và `mdx-book-studio/src/compiler/index.ts`, 15 hàm `adapt*ToProps` đã được re-export đầy đủ, nhưng pipeline nội bộ (`slidekit-studio/src/lib/compute/adapters.ts` và `mdx-book-studio/src/compiler/run-figure.ts`) vẫn chưa chuyển hẳn sang gọi trực tiếp 15 hàm này cho mọi trường hợp.

---

## 4. Đối chiếu Tiến độ Xử lý 6 Sự Bất hợp lý (`F1`–`F6`) của `rev-012`

| Mã | Vấn đề trong `rev-012` | Trạng thái sau `plan-022` | Chi tiết tiến độ & phần còn tồn dư |
| :---: | --- | :---: | --- |
| **F6** | Rò rỉ ranh giới Ngăn 4 (`domains`) ↔ Ngăn 5 (`compute`) ở `remotion-studio` | **✅ Đã xử lý triệt để** | Đã gỡ `export * from '../domains/domainVisuals'` khỏi `jsCompute.tsx`, đồng thời khóa cứng bằng Mục 5d trong `verify-interface-symmetry.mjs` (`0 domain re-export`). |
| **F5** | Thiếu đồng bộ Error Boundary & tái sử dụng `@webdocs/domain-visuals/adapters` | **✅ Đã xử lý cơ bản** | `FastComputeErrorBox`, `isAnyFastError`, `formatFastErrorMessage` đã tập trung tại `@webdocs/scene-renderer` và xuất chuẩn ở cả 3 Studio; 15 `adapt*ToProps` đã được re-export ở cả 3 Studio. *(Phần gọi trực tiếp sâu hơn trong `run-figure.ts` & `adapters.ts` có thể tối ưu tiếp).* |
| **F1** | Lệch pha độ phủ 12 gói `fast*` ở `compute/` và `examples/` | **🟡 Đã cải thiện rõ rệt** | `compute/`/`compiler/` đạt **12/12** ở cả 3 Studio (`remotion-studio` đã bổ sung `fastgraph` + 6 ví dụ Lý/Hóa đạt `12/12`). **Còn tồn dư:** `slidekit-studio/examples/` mới đạt **6/12** (thiếu 6 live-deck Lý/Hóa). |
| **F2** | Tên & cơ chế hiển thị `SceneIR` gây hiểu nhầm / thiếu đồng bộ | **🟡 Đã cải thiện** | Cả 3 Studio đều đã xuất `FastSceneView` thống nhất (`SceneIRCanvas` chuyển thành `@deprecated` alias ở `remotion-studio`, `FastSceneInteractive as FastSceneView` ở `slidekit-studio`). **Còn tồn dư:** `mdx-book-studio/src/lib/compute/fast-scene-view.tsx` vẫn còn **2 chỗ `dangerouslySetInnerHTML`** (fallback & bản in), và `slidekit-studio` vẫn giữ 3 tên song song (`FastSceneInteractive`, `FastSceneSvg`, `FastSceneCanvas`). |
| **F3** | Song song nhiều hệ component miền gây trùng lặp logic | **🟡 Mới đánh dấu chuyển tiếp** | Đã gắn JSDoc `@deprecated` cho [`stem-geometry.ts`](../../js-interface-packages/slidekit-studio/src/lib/slide/templates/stem-geometry.ts). **Còn tồn dư:** `remotion-studio/src/lib/domains/` vẫn duy trì ~130+ component native song song với 26 wrapper `Domain*` và 2 bộ adapter `fromFast*` / `fromFast*ToDomain`. |
| **F4** | Độ dày thực chất của 6 ngăn mất cân đối (ngăn barrel 1 file) | **🔴 Chưa xử lý** | Nằm ngoài phạm vi `plan-022`: `slidekit-studio/src/lib/layouts/`, `remotion-studio/src/lib/primitives/`, và `remotion-studio/src/lib/video/` vẫn chỉ có 1 file barrel `index.ts`. |

---

## 5. Lộ trình Cải thiện Tiếp theo (Khuyến nghị cho `plan-023`)

Nếu tiếp tục nâng chuẩn sâu hơn sau `plan-022`, thứ tự ưu tiên hợp lý nhất là:

1. **Đợt 1 — Lấp đầy `slidekit-studio/examples/` (12/12) & Khóa `examples/` trong CI:**
   - Bổ sung 6 live-deck mẫu cho `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry` trong `slidekit-studio/examples/`.
   - Mở rộng Mục 5 của `verify-interface-symmetry.mjs` để kiểm tra thêm độ phủ `12/12` gói `fast*` tại `examples/` của cả 3 Studio.
2. **Đợt 2 — Khai thác sâu 15 `adapt*ToProps` & An toàn DOM ở `mdx-book-studio`:**
   - Nối trực tiếp các hàm `adapt*ToProps` vào luồng biên dịch `<DomainFigure>` từ dữ liệu `fast*` trong `mdx-book-studio/src/compiler/` (và rút gọn phần map trùng trong `slidekit-studio/src/lib/compute/adapters.ts`).
   - Xem xét loại bỏ dần 2 chỗ `dangerouslySetInnerHTML` trong `mdx-book-studio/src/lib/compute/fast-scene-view.tsx` khi có `UnifiedSceneView` bản tĩnh/print an toàn.
3. **Đợt 3 — Dọn nợ kỹ thuật dài hạn (`F3` & `F4`):**
   - Lên kế hoạch di trú dần các template dùng `stem-geometry.ts` (`slidekit-studio`) và các component vẽ tay trùng lặp trong `remotion-studio/src/lib/domains/` sang `@webdocs/domain-visuals`.
   - Làm dày thực chất 3 ngăn barrel 1 file (`slidekit/layouts/`, `remotion/primitives/`, `remotion/video/`).
