# Tái Đánh giá Nghiêm khắc về Phân nhóm, Quy ước Đặt tên & Ranh giới Component trong `remotion-studio` (`rev-031`)

- **Ngày:** 2026-12-17
- **Phạm vi:** Hệ thống phân nhóm Showcase (`src/app/showcase/subgroups.ts`, `classification.ts`, `FilterRibbon.tsx`, `registry.tsx`) và tổ chức `src/lib/domains/{math,charts,physics,chemistry}/`
- **Tiền nhiệm (Trước đó):** [rev-030](rev-030_2026-12-17_danh-gia-phan-loai-remotion-component.md) · [plan-039](../plans/plan-039_2026-12-17_phan-loai-va-chuan-hoa-remotion-component-tuan-thu-js-interface.md) · [plan-040](../plans/plan-040_2026-12-17_phat-trien-component-faststats-va-sap-xep-chua-phan-loai.md)
- **Kế nhiệm (Tiếp theo):** [plan-041](../plans/plan-041_2026-12-17_chuan-hoa-triet-de-phan-nhom-lenh-fast-va-tach-bach-charts-faststats.md)

> **Kết luận thẳng thắn:** Sau `plan-039` và `plan-040`, hệ thống đã sạch mục `Chưa phân loại` và có tách chế độ `Người dùng cuối` / `Nhà phát triển`. Tuy nhiên, nếu xét dưới góc độ **khoa học phân loại, tính nhất quán đặt tên và trải nghiệm tra cứu thực tế của tác giả**, cách phân nhóm hiện tại **vẫn chưa đạt chuẩn**: nhãn nhóm còn rườm rà và thiếu chuẩn thống nhất, hoàn toàn **mù thông tin về lệnh `fast*` tương thích**, và đặc biệt là **lẫn lộn ranh giới giữa Biểu đồ UI tổng quát của Remotion với Component Thống kê–Xác suất của `FastStats`**.

---

## 1. Bốn Bất hợp lý Cốt lõi Cần Nhìn thẳng

### Bất hợp lý 1: Nhãn nhóm dùng chữ "Tương thích" rườm rà, không thống nhất & mù thông tin "Tương thích với Lệnh nào?"

1. **Nhãn dài dòng và thiếu nhất quán hoa/thường (`subgroups.ts`):**
   - Trong `LIBRARY_SUBGROUPS`, hiện có tới **16 nhãn** lặp lại cụm từ `"Tương thích ..."`, thậm chí viết hoa/thường không đồng bộ giữa các mục:
     - Nhóm `examples`: `"Tương thích FastCalc"`, `"Tương thích FastGeo"`, `"Tương thích FastStats"` (viết PascalCase).
     - Nhóm `math` & `charts`: `"Hình học Tương thích fastgeo"`, `"Giải tích & Đại số Tương thích fastcalc"`, `"Đồ thị & Thuật toán Tương thích fastgraph"`, `"Xác suất & Tổ hợp Tương thích faststats"`, `"Thống kê & Xác suất Tương thích faststats"` (viết lowercase).
     - Trong khi `physics` (5 nhóm) và `chemistry` (3 nhóm) lại **không hề ghi tên gói `fast*`** nào ở tên nhóm dù `compute/engines/{physics,chemistry}.ts` và `classification.ts` đã ánh xạ 8 gói Vật lý/Hóa học.
2. **Nghiêm trọng nhất — Không nói rõ tương thích với LỆNH (hàm) nào trong gói `fast*`:**
   - Hiện tại `ShowcaseItem` mới chỉ có `compatiblePackages: ['fastcalc']` ở mức **tên gói**, hoàn toàn **không có trường `compatibleCommands`** (hay `inputFromCommands`).
   - Ví dụ: người dùng nhìn thấy `VariationTable` nằm trong nhóm `fastcalc`, nhưng không biết nó nhận đầu ra của `buildVariationModel` hay `computeVariationTable`; nhìn thấy `AsymptoteLine` không biết nó nối từ `computeAsymptotes`; nhìn thấy `OutlierFencePlot` không biết nó nhận từ `statOutliers`; nhìn thấy `JointRVMatrixView` không biết nó nhận từ `statJointRV`.
   - Muốn biết dùng lệnh nào, người dùng vẫn phải mở mã nguồn `src/lib/compute/engines/math/*.ts` để đọc ngược lại. Đây là điểm nghẽn lớn nhất cho việc dùng thư viện đúng mục đích.

---

### Bất hợp lý 2: Lẫn lộn giữa "Charts & Tables" (UI tổng quát của Remotion) và "Thống kê & Xác suất `(FastStats)`"

Kiểm tra thực tế tại `subgroups.ts` (dòng 68–73 và 364–411) cho thấy sự phân chia hiện tại bị **xé lẻ và mâu thuẫn nội tại**:

| Thành phần | Vị trí hiện tại (`subgroupId`) | Bản chất thực tế | Bất hợp lý |
| :--- | :--- | :--- | :--- |
| **`BoxPlotChart`** | `charts-comparison` | Biểu đồ hộp (`statSummary`, `statOutliers`) | Bị tách khỏi `VideoBoxPlot` (đang nằm ở `charts-faststats`) — **cùng 1 loại biểu đồ nằm 2 nhóm khác nhau** |
| **`HistogramChart`** | `charts-comparison` | Biểu đồ tần số ghép lớp (`createGrouped`) | Là biểu đồ thống kê cốt lõi của `FastStats` nhưng nằm chung với `BarChart`, `WaterfallChart` |
| **`ScatterRegressionChart`** | `charts-trends` | Hồi quy tuyến tính (`statRegression`) | Là biểu đồ tương quan/hồi quy của `FastStats` nhưng nằm chung với `RadarChart` |
| **`VideoHistogram`**, **`VideoScatterRegression`** | `charts-comparison` / `charts-trends` *(hoặc chưa vào `charts-faststats`)* | Bản chuẩn đa studio của `FastStats` | Không nằm trong nhóm `(FastStats)` cùng `VideoBoxPlot` |
| **`BarChart`, `ComboChart`, `WaterfallChart`, `LineChart`, `RadarChart`, `PieDonutChart`, `FunnelChart`, `HeatmapMatrix`, `KpiStatCard`, `DataTable`, `ComparisonMatrix`, `TraceTruthTable`** | Chia vào `charts-comparison`, `charts-trends`, `charts-composition`, `charts-tables` | **Biểu đồ & Bảng trình diễn tổng quát (Remotion UI thuần)** | Trộn chung thư mục `charts` với hệ thống thống kê chuyên sâu `FastStats` |
| **`ProbabilityTree`, `VennDiagram`, `CombinatorialGrid`** | `math-faststats` (trong thư viện `Math`) | **Xác suất & Tổ hợp của `FastStats`** | Bị xé lẻ sang `Math`, tách rời khỏi 14 component `FastStats` ở `Charts` |

**Hệ quả:** Người dùng muốn tìm "tất cả những gì dùng được với `FastStats`" phải đi tìm ở **3 nơi**: `math-faststats`, `charts-faststats`, và `charts-comparison` / `charts-trends`. Ngược lại, người chỉ muốn vẽ biểu đồ/bảng trình diễn đơn giản (`BarChart`, `KpiStatCard`, `DataTable`) lại bị choáng ngợp bởi các khái niệm thống kê hàn lâm (`JointRVMatrixView`, `HypothesisTestStage`, `EmpiricalConvergenceChart`).

---

### Bất hợp lý 3: Tên Component chưa có quy ước thể hiện tính tương thích và vai trò

1. **Nhìn tên component không nhận ra mức độ gắn kết với `fast*` vs UI thuần:**
   - Trong `domains/charts/`, các component UI thuần (`BarChart`, `FunnelChart`, `WaterfallChart`) và các component thống kê chuyên biệt cho `faststats` (`DiscretePMFChart`, `HypothesisTestStage`, `OutlierFencePlot`, `JointRVMatrixView`, `ContinuousDistExplorer`) đều nằm phẳng cùng 1 cấp thư mục `domains/charts/` và không có quy ước đặt tên hoặc phân lớp thư mục con phân tách.
   - Ở `domains/math/` sau `plan-039`, các file đã được gom vào `fastcalc/`, `fastgeo/`, `fastgraph/`, `space3d/`, `standalone/`, nhưng **tên symbol** và **thư mục `domains/charts/`** chưa áp dụng sự tách bạch tương tự.
2. **Song trùng tên giữa bản `Video*` và bản Native vẫn gây phân mảnh nhận thức:**
   - Ví dụ: `BoxPlotChart` vs `VideoBoxPlot`, `HistogramChart` vs `VideoHistogram`, `ScatterRegressionChart` vs `VideoScatterRegression`, `VariationTable` vs `VideoVariationTable`.

---

### Bất hợp lý 4: Phân chia thư mục/nhóm ở `physics` và `chemistry` chưa nhất quán với `math`/`charts`

- Ở `math` và `charts`, ta phân nhóm theo gói (`FastGeo`, `FastCalc`, `FastGraph`, `FastStats`).
- Nhưng ở `physics` và `chemistry`, các nhóm lại phân theo chuyên đề vật lý/hóa học thuần (`Cơ học & Chuyển động`, `Điện, Từ & Quang học`, `Nguyên tử, Liên kết & Cấu trúc`) mà **không gắn định danh gói** `(FastMechanicDynamics)`, `(FastThermodynamics)`, `(FastElectromagnetics)`, `(FastNuclearQuantum)`, `(FastGeneralChemistry)`, `(FastOrganicChemistry)`, `(FastInorganicChemistry)`, `(FastAppliedChemistry)`.

---

## 2. Đề xuất Chuẩn hóa Chi tiết (Ngắn hạn & Dài hạn)

### 2.1. Chỉnh sửa Ngắn hạn (Làm ngay, an toàn 100% với `guide-004`)

1. **Chuẩn hóa toàn bộ nhãn nhóm bỏ chữ "Tương thích" → dùng hậu tố `(Fast*)`:**
   - `examples`: `FastCalc`, `FastCalc · VariationTable`, `FastCalc · SignTable`, `FastCalc · TangentLine`, `FastGeo`, `FastGeo · Hình học THCS`, ..., `FastStats`, `FastCalc + FastGraph + FastStats`.
   - `math`:
     - `Hình học Phẳng & Tọa độ (FastGeo)`
     - `Giải tích & Lượng giác (FastCalc)`
     - `Đồ thị & Thuật toán (FastGraph)`
     - `Không gian 3D & Oxyz`
     - `Đại số & Chứng minh Từng bước`
   - `physics` & `chemistry`: gắn hậu tố gói tương ứng vào tên nhóm (hoặc trên từng cụm phụ), ví dụ `Cơ học & Dao động (FastMechanicDynamics)`, `Nhiệt học (FastThermodynamics)`, `Điện & Từ (FastElectromagnetics)`, `Nguyên tử & Hạt nhân (FastNuclearQuantum)`.
2. **Tách rạch ròi `Charts & Tables (Remotion UI)` và `Thống kê & Xác suất (FastStats)`:**
   - **Lựa chọn A (Khuyến nghị — Ngắn hạn trong Showcase):**
     - Nhóm **`Charts & Tables (UI)`** chỉ giữ 12 component trình diễn tổng quát: `BarChart`, `ComboChart`, `WaterfallChart`, `LineChart`, `RadarChart`, `PieDonutChart`, `FunnelChart`, `HeatmapMatrix`, `KpiStatCard`, `DataTable`, `ComparisonMatrix`, `TraceTruthTable` (chia 3 nhóm con: *Biểu đồ So sánh & Tỷ trọng*, *Biểu đồ Xu hướng & Ma trận*, *KPI & Bảng dữ liệu*).
     - Nhóm **`Statistics & Probability (FastStats)`** gom đủ **tất cả** component gắn `FastStats`: `HistogramChart`, `BoxPlotChart`, `ScatterRegressionChart`, `VideoBoxPlot`, `VideoHistogram`, `VideoScatterRegression`, `StatSummaryPanel`, `ContingencyTableView`, `DiscretePMFChart`, `HypothesisTestStage`, `ConfidenceIntervalPlot`, `MarkovChainView`, `MonteCarloConvergence`, `GrowthRateChart`, `SymbolicStepsCard`, `JointRVMatrixView`, `ContinuousDistExplorer`, `OutlierFencePlot`, `EmpiricalConvergenceChart` + `ProbabilityTree`, `VennDiagram`, `CombinatorialGrid` (chia 4 nhóm con sư phạm: *Thống kê Mô tả & Phân phối*, *Xác suất & Tổ hợp*, *Suy diễn & Kiểm định*, *Quá trình Ngẫu nhiên & Mô phỏng*).
3. **Bổ sung trường `compatibleCommands: readonly string[]` vào `ShowcaseItem` (`registry.tsx` & `classification.ts`):**
   - Mỗi component trong nhóm `(Fast*)` **bắt buộc** khai báo danh sách lệnh tạo đầu vào từ gói tương ứng:
     - Ví dụ `VariationTable`: `compatibleCommands: ['buildVariationModel', 'computeVariationTable']`
     - Ví dụ `AsymptoteLine`: `compatibleCommands: ['computeAsymptotes']`
     - Ví dụ `BoxPlotChart`: `compatibleCommands: ['statSummary', 'statOutliers']`
     - Ví dụ `OutlierFencePlot`: `compatibleCommands: ['statOutliers', 'statSummary']`
     - Ví dụ `ContinuousDistExplorer`: `compatibleCommands: ['statContinuousDist']`
     - Ví dụ `GeometryCanvas`: `compatibleCommands: ['createPoint', 'createLine', 'createCircle', 'intersectLines']`
   - Hiển thị trực tiếp các chip lệnh (`buildVariationModel()`, `statOutliers()`...) trên `ShowcaseCard` và trang chi tiết `FocusStageView`, kèm bộ lọc theo lệnh hoặc gói.

---

### 2.2. Chỉnh sửa Dài hạn (Kiến trúc mã nguồn & Đồng bộ hệ sinh thái)

1. **Tổ chức lại thư mục nội bộ `src/lib/domains/charts/` theo mô hình `domains/math/` (`plan-039`):**
   - Chia thành 2 thư mục con rõ ràng bên trong `domains/charts/`:
     - `general/` (12 component UI tổng quát của Remotion: `BarChart`, `PieDonutChart`, `KpiStatCard`, `DataTable`...).
     - `faststats/` (14+ component Thống kê – Xác suất tương thích `FastStats`, kèm `Video*` canonical ở gốc `domains/charts/` theo `guide-004`).
2. **Quy ước tiền tố / hậu tố thống nhất cho Component mới:**
   - **UI tổng quát (`Remotion UI`):** `*Chart` (`BarChart`), `*Table` (`DataTable`), `*Card` (`KpiStatCard`).
   - **Component gắn chặt gói `fast*`:**
     - Hoặc dùng tiền tố/ngữ cảnh rõ miền khoa học (`Stat*` cho thống kê: `StatSummaryPanel`, `StatOutlierFencePlot`, `StatJointRVMatrix`, `StatHypothesisStage`, `StatContinuousDist`; `Geo*` cho hình học `FastGeo`),
     - Hoặc bắt buộc export kèm **Schema/Adapter contract** (`fromFastStats*`) ngay trong JSDoc `@compatibleCommand`.
3. **Liên kết 2 chiều `remotion-studio` ↔ `JSAtlas`:**
   - Chuẩn hóa `compatibleCommands` thành dữ liệu có thể kiểm chứng tự động (test đối chiếu tên hàm thực sự tồn tại trong `fastcalc`, `fastgeo`, `fastgraph`, `faststats`...), tránh ghi sai tên lệnh hoặc để lệch giữa `JSAtlas` và `remotion-studio`.

---

## 3. Đề xuất Bước Tiếp theo

Lập **`plan-041`** để triển khai ngay các hạng mục **Ngắn hạn** (bỏ chữ `"Tương thích"` dùng `(Fast*)`, bổ sung `compatibleCommands` cho toàn bộ component `Fast*` + hiển thị trên Showcase, tách rạch ròi cụm `Charts & Tables (UI)` vs `Thống kê & Xác suất (FastStats)`), sau đó triển khai **Dài hạn** (tách `domains/charts/{general,faststats}/`, chuẩn hóa tiền tố `Stat*` / `Geo*` và test đối chiếu API thực tế với `js-compute-packages`).
