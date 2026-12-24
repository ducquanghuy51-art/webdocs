# Đánh giá Toàn diện Component & Sự Lệch pha Tích hợp `js-compute-packages` trong `js-interface-packages` (`rev-012`)

- **Ngày:** 2026-12-14
- **Phạm vi:** 5 gói `js-interface-packages` (`slidekit-studio`, `remotion-studio`, `mdx-book-studio`, `scene-renderer`, `domain-visuals`) và kết nối tới 12 gói `js-compute-packages`
- **Tiền nhiệm (Trước đó):** [rev-011](rev-011_2026-12-14_tai-danh-gia-cau-truc-src-va-thu-muc-goc-js-interface-packages-sau-plan-021.md) · [rev-006](rev-006_2026-12-14_tai-danh-gia-component-hien-thi-va-tich-hop-js-compute-sau-plan-015-016.md)
- **Kế nhiệm (Tiếp theo):** [plan-022](../plans/plan-022_2026-12-14_chuan-hoa-component-js-compute-va-kiem-soat-danh-muc-compute-visual-contract.md)

> Sau khi cấu trúc thư mục 5/5 gói đã chuẩn hóa hoàn toàn về hình thức (`plan-019`–`plan-021`), bản đánh giá này đi sâu vào **nội dung bên trong các ngăn component**, **mức độ phủ 12 gói `js-compute-packages`**, và **mô hình kiểm soát danh mục component** giữa các Studio.

---

## 1. Bức tranh Tổng thể & So sánh Quy mô 6 Ngăn

Số lượng tệp `.ts`/`.tsx` thực tế bên trong từng ngăn của 3 Studio:

| Ngăn (`src/lib/<slot>/`) | `slidekit-studio` | `remotion-studio` | `mdx-book-studio` | Nhận xét độ dày & thực chất |
| --- | :---: | :---: | :---: | --- |
| `core/` | 36 | 66 | 13 | Tương xứng với độ phức tạp runtime của từng studio. |
| `layouts/` | **1** *(chỉ barrel)* | 17 | 7 | `slidekit-studio` không có component layout riêng, chỉ re-export từ `slide/templates/` & `primitives/`. |
| `primitives/` | 50 *(36 primitives)* | **1** *(chỉ barrel)* | 8 | `remotion-studio` chỉ re-export từ `core/{typography,motion,surfaces,effects}`. |
| `domains/` | 7 *(bọc 26 `@webdocs/domain-visuals`)* | **158** *(native + 26 wrapper)* | 7 *(bọc 26 `@webdocs/domain-visuals`)* | `remotion-studio` vừa giữ ~130+ component miền tự vẽ tay vừa thêm 26 wrapper `Domain*`. |
| `compute/` | 9 *(12/12 gói `fast*`)* | 2 *(11/12 gói `fast*`)* | 2 *(chỉ `FastSceneView`)* | Chênh lệch lớn về vai trò: `slidekit` & `remotion` tính ở client; `mdx-book` tính lúc biên dịch trong `src/compiler/`. |
| `<slide \| video \| book>/` | 217 *(78 templates + MDX)* | **1** *(chỉ barrel)* | 16 *(reader + 3 themes)* | `remotion-studio` chưa có component/template video cấp trung gian trong `video/`, chỉ là barrel re-export từ `core/`. |

*(Hai gói lõi dùng chung: `scene-renderer/src/` có 8 file cung cấp `UnifiedSceneView`; `domain-visuals/src/` có 11 file cung cấp 26 `View` theo miền + 14 hàm `adapt*ToProps` trong `src/adapters/index.ts`).*

---

## 2. Ma trận Chi tiết Tích hợp 12 gói `js-compute-packages`

| Nhóm | Gói `js-compute-packages` | `slidekit-studio` (`compute/` · `examples/`) | `remotion-studio` (`compute/` · `examples/`) | `mdx-book-studio` (`compiler/` · `examples/`) | `@webdocs/domain-visuals/adapters` |
| --- | --- | :---: | :---: | :---: | :---: |
| **Toán** | `fastcalc` | ✔ (5) · ✔ (1) | ✔ (1) · ✔ (13) | ✔ · ✔ (2) | `adaptVariationModelToProps`, `adaptDomainToNumberLineProps` |
| **Toán** | `fastgeo` | ✔ (2) · ✔ (1) | ✔ (1) · ✔ (80) | ✔ · ✔ (2) | `adaptGeoSceneToGeometryProps` |
| **Toán** | `fastgraph` | ✔ (2) · ✔ (1) | **✖ (0)** · ✔ (1) | ✔ · ✔ (2) | `adaptGraphTraceToTableProps` |
| **Toán** | `faststats` | ✔ (4) · ✔ (1) | ✔ (1) · ✔ (1) | ✔ · ✔ (2) | `adaptStatsSummaryToBoxGroup`, `adaptStatsRegressionToScatterProps` |
| **Lý** | `fastmechanicdynamics` | ✔ (1) · **✖ (0)** | ✔ (1) · **✖ (0)** | ✔ · ✔ (2) | `adaptMechanicsForcesToProps` |
| **Lý** | `fastthermodynamics` | ✔ (1) · **✖ (0)** | ✔ (1) · **✖ (0)** | ✔ · ✔ (2) | `adaptThermoCycleToProps` |
| **Lý** | `fastelectromagnetics` | ✔ (1) · **✖ (0)** | ✔ (1) · **✖ (0)** | ✔ · ✔ (2) | `adaptEmCircuitToProps` |
| **Lý** | `fastnuclearquantum` | ✔ (1) · ✔ (1) | ✔ (1) · ✔ (1) | ✔ · ✔ (2) | `adaptBohrLevelsToEnergyProps` |
| **Hóa** | `fastgeneralchemistry` | ✔ (1) · ✔ (1) | ✔ (1) · ✔ (1) | ✔ · ✔ (3) | `adaptBohrConfigToProps` |
| **Hóa** | `fastinorganicchemistry` | ✔ (1) · **✖ (0)** | ✔ (1) · **✖ (0)** | ✔ · ✔ (2) | `adaptInorganicComplexToMoleculeProps` |
| **Hóa** | `fastorganicchemistry` | ✔ (1) · **✖ (0)** | ✔ (1) · **✖ (0)** | ✔ · ✔ (2) | `adaptOrganicMoleculeToProps` |
| **Hóa** | `fastappliedchemistry` | ✔ (1) · **✖ (0)** | ✔ (1) · **✖ (0)** | ✔ · ✔ (2) | `adaptAppliedTitrationToProps`, `adaptAppliedCellToProps` |
| **Tổng** | **12 gói** | **12/12** · **5/12** | **11/12** · **6/12** | **12/12** (`compiler`) · **12/12** | **14 adapters** |

---

## 3. Phân tích Kiến trúc: Có nên kiểm soát danh mục Component dùng `js-compute` giống nhau giữa các Studio?

### 3.1. Kết luận ngắn gọn
**CÓ — nhưng kiểm soát ở tầng Hợp đồng Đối tượng & Danh mục Năng lực Cốt lõi, KHÔNG ép cứng ở tầng Trình diễn Đặc thù phương tiện.**

Vì mọi Studio đều phải biểu diễn **cùng một tập đối tượng khoa học** từ 12 gói `js-compute-packages` (bảng biến thiên, đồ thị hàm số, hình học phẳng/không gian, đường đi đồ thị, biểu đồ thống kê, cơ học, nhiệt động, điện từ, hạt nhân–lượng tử, phân tử/phản ứng/pin điện hóa...), việc kiểm soát tính tương đương giúp **một bài toán/kiến thức từ `fast*` có thể chuyển đổi mượt mà sang cả Slide, Video lẫn Sách** mà không bị thiếu hụt năng lực ở một kênh nào.

### 3.2. Mô hình phân tách 3 tầng (Siết đúng chỗ, thả đúng nơi)

| Tầng | Phạm vi | Mức độ kiểm soát | Lý do |
| --- | --- | --- | --- |
| **Tầng 1 — Dữ liệu & Adapter** (`SceneIR`, `schemas`, 14 `adapt*ToProps`) | `@webdocs/scene-renderer`, `@webdocs/domain-visuals/adapters` | **Giống nhau 100% (Bắt buộc)** | Đầu ra của `js-compute-packages` là bất biến; mọi Studio đều phải đọc đúng một hợp đồng dữ liệu và cùng bộ adapter. |
| **Tầng 2 — Danh mục Năng lực Hiển thị** (`FastSceneView`, `26 Domain Views`, `FastComputeErrorBox`, `12 gói fast*`) | `src/lib/compute/` & `src/lib/domains/` | **Đủ độ phủ & quy ước tên (Bắt buộc)** | 26 đối tượng miền + `FastSceneView` + `FastComputeErrorBox` + 12/12 gói `fast*` phải hiện diện đủ ở cả 3 Studio với tên chuẩn theo tiền tố (`Slide*`, `Domain*`, `DomainFigureView` / `FastScene*`). |
| **Tầng 3 — Vỏ Trình diễn Đặc thù** (Animation theo frame, Step nhấn phím, In/lật trang) | `src/lib/<slide \| video \| book>/` | **Tự do sáng tạo (Không ép giống)** | Slide cần `Step` & sân khấu `1280×720`; Video cần `useMotionProgress(frame)` theo timeline; Sách cần đọc tĩnh, in ấn SVG sắc nét & theme đọc. |

### 3.3. Đánh đổi thiết kế & Cơ chế kiểm soát (`COMPUTE_VISUAL_CONTRACT`)
- **Nếu thả lỏng hoàn toàn:** Sẽ lặp lại tình trạng hiện tại (`remotion-studio` thiếu `fastgraph`, `slidekit-studio` giữ `stem-geometry.ts` song song, `mdx-book-studio` chưa nối 14 `adapt*`).
- **Nếu ép cứng giống nhau 100% cả giao diện/props đặc thù:** Sẽ triệt tiêu thế mạnh riêng của từng phương tiện.
- **Giải pháp cân bằng:** Khai báo một **`COMPUTE_VISUAL_CONTRACT`** tại `@webdocs/domain-visuals/schemas` (liệt kê đủ 12 gói `fast*`, 26 `DomainVisual` IDs, `FastSceneView`, `FastComputeErrorBox`) và kiểm tra tự động trong `scripts/verify-interface-symmetry.mjs`.

---

## 4. Sáu Sự Bất hợp lý & Lệch pha Cốt lõi (F1–F6)

### F1. Lệch pha độ phủ 12 gói `fast*` ở `compute/` và `examples/`
- **`mdx-book-studio`** đã phủ đủ **12/12** gói ở cả `src/compiler/` lẫn `examples/books/fast-compute-showcase`.
- **`remotion-studio`** thiếu **`fastgraph`** trong `src/lib/compute/jsCompute.tsx` (chỉ mới có 11/12 gói ở `compute/`), và thiếu hoàn toàn ví dụ mẫu cho **6 gói Lý/Hóa** (`fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`).
- **`slidekit-studio`** có adapter cho 12/12 gói nhưng `examples/` mới có deck mẫu cho **5/12** gói (còn 7 gói chưa có live-deck minh họa).

### F2. Tên & cơ chế hiển thị `SceneIR` còn gây hiểu nhầm và thiếu đồng bộ
- Trong `slidekit-studio/src/lib/compute/`, tồn tại tới **3 component**: `FastSceneInteractive` (dùng `UnifiedSceneView`), `FastSceneSvg` (dùng `UnifiedSceneView`), và `FastSceneCanvas` (dùng `fast*/canvas` driver).
- Trong `remotion-studio/src/lib/compute/jsCompute.tsx`, component bọc `UnifiedSceneView` lại mang tên **`SceneIRCanvas`** — cái tên chứa chữ `Canvas` dễ gây hiểu nhầm là render bằng `<canvas>` trong khi thực tế bên trong dùng `UnifiedSceneView` (SVG + DOM LaTeX overlay).
- Trong `mdx-book-studio/src/lib/compute/fast-scene-view.tsx`, `FastSceneView` dùng `UnifiedSceneView` cho bản tương tác nhưng vẫn giữ **2 chỗ `dangerouslySetInnerHTML`** (fallback & bản in), trong khi `remotion-studio` đã bỏ hẳn `dangerouslySetInnerHTML`.

### F3. Song song nhiều hệ component miền gây trùng lặp logic & tốn công bảo trì
- **`slidekit-studio`:** Vừa có 26 `Slide*` wrapper từ `@webdocs/domain-visuals` và 12 adapter `fast*`, lại vừa giữ nguyên tệp [`stem-geometry.ts`](../../js-interface-packages/slidekit-studio/src/lib/slide/templates/stem-geometry.ts) (**478 dòng** tự tính tọa độ hàm số, vector lực, năng lượng phản ứng, liên kết phân tử bằng tay) cho các template slide cũ.
- **`remotion-studio`:** Ngăn `domains/` chứa **song song 2 hệ**: ~130+ component vẽ tay (`VariationTable`, `BohrAtom`, `ForceVector`, `MoleculeDiagram`...) **cùng với** 26 wrapper `Domain*` từ `@webdocs/domain-visuals`. Kéo theo `jsCompute.tsx` cũng phải duy trì **2 bộ adapter song song**: `fromFast*` và `fromFast*ToDomain`.
- **`mdx-book-studio`:** Đã có đủ 26 `DomainFigureView` nhưng `src/compiler/` chưa khai thác 14 hàm `adapt*` từ `@webdocs/domain-visuals/adapters`.

### F4. Độ dày thực chất của 6 ngăn bị mất cân đối
- `slidekit-studio/src/lib/layouts/` chỉ có **1 file `index.ts`** re-export ngược từ `slide/templates/` và `primitives/`.
- `remotion-studio/src/lib/primitives/` và `remotion-studio/src/lib/video/` mỗi ngăn chỉ có **1 file `index.ts`** re-export từ `core/`.

### F5. Thiếu đồng bộ về Error Boundary & Tái sử dụng `@webdocs/domain-visuals/adapters`
- Chỉ `slidekit-studio` có [`FastComputeErrorBox`](../../js-interface-packages/slidekit-studio/src/lib/compute/error-boundary.tsx) (`isAnyFastError`, `formatFastErrorMessage`); `remotion-studio` và `mdx-book-studio` chưa có error boundary thống nhất cho `compute/`.
- `slidekit-studio/src/lib/compute/adapters.ts` vẫn tự map tay nhiều kiểu từ `fast*` sang props thay vì tái sử dụng toàn bộ 14 hàm `adapt*ToProps` có sẵn ở `@webdocs/domain-visuals/adapters`.

### F6. Rò rỉ ranh giới Ngăn 4 (`domains`) ↔ Ngăn 5 (`compute`) ở `remotion-studio`
- Dòng cuối của [`jsCompute.tsx`](../../js-interface-packages/remotion-studio/src/lib/compute/jsCompute.tsx#L1064) chứa `export * from '../domains/domainVisuals';`, làm Ngăn 5 (`compute`) xuất lại toàn bộ 26 component hiển thị của Ngăn 4 (`domains`).

---

## 5. Lộ trình Chuẩn hóa Ưu tiên (`plan-022`)

1. **Đợt 1 — Chuẩn hóa Hợp đồng Dùng chung (`scene-renderer` + `domain-visuals`):** Đưa `FastComputeErrorBox` (`isAnyFastError`, `formatFastErrorMessage`) vào `@webdocs/scene-renderer` và công bố `COMPUTE_VISUAL_CONTRACT` (12 gói `fast*`, 26 `DomainVisual` IDs, `FastSceneView`, `FastComputeErrorBox`) tại `@webdocs/domain-visuals/schemas`.
2. **Đợt 2 — Vá `remotion-studio` (`F1`, `F2`, `F6`):** Gỡ `export * from '../domains/domainVisuals'` khỏi `jsCompute.tsx`, xuất `FastSceneView` (giữ `SceneIRCanvas` làm alias `@deprecated`) & `FastComputeErrorBox`, nối `fastgraph` trực tiếp trong `src/lib/compute/` (đủ 12/12), và bổ sung ví dụ cho 6 gói Lý/Hóa còn thiếu trong `examples/`.
3. **Đợt 3 — Chuẩn hóa `slidekit-studio` & `mdx-book-studio` (`F1`, `F2`, `F3`, `F5`):** Xuất `FastSceneView` & dùng chung `FastComputeErrorBox` tại `slidekit-studio`; nối 14 `adapt*ToProps` của `@webdocs/domain-visuals/adapters` vào `slidekit-studio/src/lib/compute/adapters.ts` và `mdx-book-studio/src/compiler/`; bổ sung live-deck mẫu Lý/Hóa trong `slidekit-studio/examples/`; đánh dấu `@deprecated` các hàm vẽ tay cũ trong `stem-geometry.ts`.
4. **Đợt 4 — Tự động hóa Kiểm soát Danh mục (`verify-interface-symmetry.mjs`):** Bổ sung Mục 5 kiểm tra tuân thủ `COMPUTE_VISUAL_CONTRACT` (12/12 gói `fast*`, 26/26 domain views, `FastSceneView`, `FastComputeErrorBox`, cấm rò rỉ `domains` trong `compute/`).
