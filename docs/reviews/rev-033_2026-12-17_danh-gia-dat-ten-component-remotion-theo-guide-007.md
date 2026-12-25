# Đánh giá Thực trạng Đặt tên Component `remotion-studio` theo Quy chuẩn `guide-007` (`rev-033`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Toàn bộ các tệp trong `js-interface-packages/remotion-studio/src/lib/` và `examples/videos/` (105 tệp ví dụ)
- **Tài liệu chuẩn đối chiếu:** [guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md](../guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md)
- **Tiền nhiệm (Trước đó):** [guide-007](../guide/guide-007_2026-12-17_quy-tac-dat-ten-nhan-dien-component-remotion-studio.md) · [plan-041](../plans/plan-041_2026-12-17_chuan-hoa-triet-de-phan-nhom-lenh-fast-va-tach-bach-charts-faststats.md) · [plan-042](../plans/plan-042_2026-12-17_khac-phuc-mat-ma-nguon-va-tai-phan-loai-core-primitives-general.md)
- **Kế nhiệm (Tiếp theo):** [rev-034_2026-12-17_tai-danh-gia-dat-ten-component-remotion-sau-cai-to-guide-007.md](rev-034_2026-12-17_tai-danh-gia-dat-ten-component-remotion-sau-cai-to-guide-007.md)

---

## 1. Bảng Tổng hợp Mức độ Tuân thủ theo Từng Nhóm của `guide-007`

| Nhóm / Ngăn | Số lượng kiểm tra | Mức độ tuân thủ | Điểm đạt chuẩn | Ngoại lệ / Tồn đọng thực tế |
| :--- | :---: | :---: | :--- | :--- |
| **1. Dev / Backend (`core/runtime/`, `compute/engines/`)** | 15+ | **~98%** | `*Context`, `*Provider`, `from<FastPkg>*`, `build<FastPkg>*Scene` đúng 100% | `PhysicsContext.tsx` và `CodeContext.tsx` chưa gom vào thư mục con `contexts/` như `domains/math/contexts/` |
| **2. Core Motion (`core/motion/`)** | 15 | **100%** | `Fade`, `SpringSlide`, `StaggerGroup`, `MorphContainer`, `StrokeDraw`... | — |
| **3. Primitives (`primitives/`)** | 25 | **~88%** | `*Backdrop`, `*Overlay`, `*Surface`, `*Mask`, `*Sweep`, `*Rig` | `BackdropStage` (dùng hậu tố `*Stage` dễ nhầm với `layouts/stages`); 3 file mang tiền tố `Video*` (`VideoCallout`, `VideoSurfaceCard`, `VideoTypography`) nằm trong `primitives/` |
| **4. Layouts & Stages (`layouts/`, `video/stage/`, `compute/views/`)** | 14 | **100%** | 5 `*Frame`, `Video*Stage`, `VideoLowerThird`, `VideoStepBadge`, `FastSceneView`, `FastTableView` | — |
| **5. Video Templates (`video/templates/`)** | 26 | **100%** | 26/26 đều theo mẫu `Video<MucDichSuPham>Scene`, chia 5 nhóm sư phạm | — |
| **6. Domains — 26 `Video*` Đa Studio** | 26 | **100%** | Đủ 26/26 `Video*` tại gốc `domains/<subject>/` | — |
| **7. Domains — `charts/general/` (UI)** | 12 | **100%** | 100% dùng `*Chart`, `*Table`, `*Card`, `*Matrix` | — |
| **8. Domains — `charts/faststats/` (`FastStats`)** | 16 | **~35%** | Đã tách vào thư mục `faststats/` và khai báo `compatibleCommands` | Chỉ **1/16** dùng tiền tố `Stat*` (`StatSummaryPanel`); **15/16** còn lại chưa có tiền tố `Stat*`, 4 component dùng `*Chart` trùng hậu tố nhóm UI, `MonteCarloConvergence` thiếu hậu tố vai trò |
| **9. Domains — `math/` (Native & Layers)** | 52+ | **~85%** | `fastgeo/layers/` 100% `Geo*`; `fastcalc/layers/` 100% hậu tố hình học | `space3d/layers/` có 2 ngoại lệ không tiền tố `Space*` (`Polyhedron3D`, `DihedralAngleMarker`); `TheoremAssertionBadge` & `VectorArrow` chưa mang tiền tố `Geo*`; `fastgraph/` dùng lẫn `*View`, `*Player`, `*Visualizer`, `*Board` |
| **10. Domains — `physics/` & `chemistry/`** | 46 | **~50%** | 10 `Video*` chuẩn đa studio đạt 100% | Tên native chưa phân biệt component gắn engine `fast*` (`CircularMotionRig`, `BohrAtom`) với component thuần UI (`PulleySystem`, `BeakerVessel`) |
| **11. Showcase Labels (`subgroups.ts`)** | 46 | **100%** | 0 nhãn chứa `"Tương thích"` hoặc `(26)`; dùng `<Chủ đề> (<FastPackage>)` / `(UI)` | — |
| **12. Examples (`examples/videos/`)** | 105 | **~34%** *(theo mẫu có `_<LenhNoiBat>`)* | 36 tệp (`FastCalc_01..13`, `FastStats_01..03`, `FastGeo_01..06`, Lý/Hóa) đúng chuẩn 4 phần | **69 tệp** (`FastGeo_THCS_*`, `FastGeo_THPT_*`, `FastGeo_HSG_*`, `FastGeo_Oly_*`, `FastGeo_Vertical_01_PythagoreShorts.tsx`) thiếu phần `_<LenhNoiBat>` ở cuối |

---

## 2. Phân tích Chi tiết 4 Điểm Lệch Chuẩn Cần Lưu ý

### 2.1. `domains/charts/faststats/` (15/16 component thiếu tiền tố `Stat*`)
- Trong cùng thư mục `faststats/`, tên gọi hiện tại vẫn mang nhiều kiểu khác nhau:
  - Dùng tiền tố `Stat*`: `StatSummaryPanel` (**1/16**).
  - Dùng hậu tố `*Chart` (dễ nhầm với `charts/general/`): `BoxPlotChart`, `HistogramChart`, `ScatterRegressionChart`, `GrowthRateChart`, `DiscretePMFChart`, `EmpiricalConvergenceChart` (**6/16**).
  - Dùng hậu tố `*Plot` / `*Stage` / `*View` / `*Card` / `*Explorer`: `ConfidenceIntervalPlot`, `OutlierFencePlot`, `HypothesisTestStage`, `ContingencyTableView`, `MarkovChainView`, `JointRVMatrixView`, `SymbolicStepsCard`, `ContinuousDistExplorer` (**8/16**).
  - Không có hậu tố vai trò: `MonteCarloConvergence` (**1/16**).
- **Đánh giá:** Về mặt chức năng đã tách được vào thư mục `faststats/` và có `compatibleCommands`, nhưng nếu đọc mỗi tên symbol bên ngoài (khi import từ `@lib/charts`), người dùng khó nhận ra ngay `DiscretePMFChart` hay `GrowthRateChart` là của `FastStats` trong khi `BarChart` là UI thuần.

### 2.2. `domains/math/` (Ngoại lệ nhỏ ở `space3d/`, `fastgeo/`, `fastgraph/`)
- `Polyhedron3D` và `DihedralAngleMarker` nằm trong `space3d/layers/` nhưng không có tiền tố `Space*` như 6 component anh em (`SpaceSegment`, `SpacePlane`, `SpacePlaneSlice`, `SpaceSphere`, `SpaceVector3D`, `OxyzAxes`).
- `TheoremAssertionBadge` (trong `fastgeo/`) và `VectorArrow` (gắn `FastGeo`) chưa mang tiền tố `Geo*`.
- `fastgraph/` có 8 component với 4 hậu tố khác nhau (`*View`, `*Player`, `*Visualizer`, `*Board`).

### 2.3. `domains/physics/` & `domains/chemistry/`
- Toàn bộ component native (23 file ở `physics/`, 17 file ở `chemistry/`) vẫn nằm phẳng ở 1 cấp thư mục (chưa tách `contexts/` cho `PhysicsContext.tsx` và chưa tách nhóm gắn `fast*` như `domains/math/` hay `domains/charts/`).

### 2.4. `examples/videos/` (69 tệp Hình học THCS / THPT / HSG / Olympiad)
- 69 tệp hình học cấp độ (`FastGeo_THCS_*`, `FastGeo_THPT_*`, `FastGeo_HSG_*`, `FastGeo_Oly_*`, `FastGeo_Vertical_01_PythagoreShorts.tsx`) mới có `<FastPkg>_<CapDo>_<STT>_<ChuDe>.tsx`, chưa bổ sung `_<LenhNoiBat>` ở cuối tên tệp.

---

## 3. Khuyến nghị Thực tế (Tránh Refactor Quá Đà)

1. **Không bắt buộc đổi tên hàng loạt các symbol đã ổn định trong `examples/` và `tests/`** (vì `guide-007` ưu tiên giữ tương thích và không phá `contracts.test.tsx`). Có thể giữ nguyên các tên hiện có như danh sách ngoại lệ lịch sử đã được phân nhóm đúng thư mục (`faststats/`, `fastgeo/`, `space3d/`).
2. **Áp dụng nghiêm ngặt `guide-007` cho mọi component & ví dụ tạo mới từ hôm nay:**
   - Component mới của `FastStats` bắt buộc dùng tiền tố **`Stat*`** (ví dụ `StatQQPlot`, `StatAnovaTable`).
   - Component mới của `Space3D` bắt buộc dùng tiền tố **`Space*`**.
   - Ví dụ mới bắt buộc theo mẫu **`<FastPkg>_<STT>_<ChuDePascal>_<LenhNoiBat>.tsx`**.
3. **Nếu muốn chuẩn hóa nhẹ (không đổi tên symbol public):** Chỉ cần tách `PhysicsContext.tsx` và `CodeContext.tsx` vào thư mục con `contexts/` để đồng bộ 100% với `domains/math/contexts/`.
