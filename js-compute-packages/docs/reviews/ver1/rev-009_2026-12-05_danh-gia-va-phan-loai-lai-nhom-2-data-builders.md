# Đánh giá Thực tế Nhóm `2. Khởi tạo & Biến đổi Dữ liệu / Đối tượng` & Đề xuất Phân loại Lại cho Dễ hiểu, Dễ dùng

**Mã tài liệu:** `rev-009`  
**Ngày lập:** 2026-12-05  
**Phạm vi:** `fastgeo`, `fastcalc`, `fastgraph`, `faststat` trên `JSAtlas`

---

## 1. Đánh giá Thẳng thắn Hiện trạng Nhóm 2

Hiện tại, Nhóm 2 (`2. Khởi tạo & Biến đổi Dữ liệu / Đối tượng`) đang mắc **4 vấn đề lớn về trải nghiệm tra cứu (UX)**:

1. **Quá tải ở `faststat` (76 mục) và `fastgeo` (40 mục):**
   - Trong `faststat`, 76 hàm bị dồn vào một danh sách phẳng từ A–Z: từ hàm tạo dữ liệu thô (`createRaw`), bảng tần số/tần suất (`createFreq`, `createGrouped`), phân phối xác suất (`createBernoulli`, `createBinomial`, `createRV`), đến biến đổi (`standardize`, `rebin`, `trimOutliers`), quản lý metadata (`setMeta`, `getMeta`) — người dùng mới rất khó tìm đúng thứ mình cần.
   - Trong `fastgeo`, 40 mục gộp chung từ hình cơ bản (`ctx.point`, `ctx.circle`), tâm đặc biệt tam giác (`ctx.gergonnePoint`, `ctx.miquelPoint`), phép biến hình (`ctx.pointReflect`), đến quản lý scope/seed (`ctx.beginScope`, `ctx.pushSetup`, `ctx.setSeed`).
2. **Xếp nhầm mục không phải Data Builder:**
   - `parseCssColor` (hàm parse màu CSS) đang nằm lạc trong Nhóm 2 của `faststat`.
   - `BigRatMath` (bộ số học hữu tỷ chính xác) đang nằm lạc trong Nhóm 2 của `fastgraph` thay vì Nhóm `Tính toán lõi`.
3. **Lẫn lộn giữa "Tạo đối tượng/dữ liệu" với "Điều khiển trạng thái Context":**
   - `ctx.setup`, `ctx.pushSetup`, `ctx.beginScope`, `ctx.configure`, `ctx.derive`, `ctx.setTheme` là các lệnh điều khiển trạng thái của Context instance, không phải hàm khởi tạo/biến đổi dữ liệu.
4. **Thiếu độ sâu cho `fastgraph` (chỉ có `createGraph`):**
   - Nếu trích xuất thêm các method chính của `FastGraphContext` (`ctx.set`, `ctx.get`, `ctx.has`, `ctx.delete`, `ctx.clear`, `ctx.keys`...), người dùng mới thấy đầy đủ cách quản lý đồ thị trong Context.

---

## 2. Đề xuất Phân loại Lại Nhóm 2 Thành 3 Nhóm Con Rõ ràng (2a, 2b, 2c)

Thay vì 1 nhóm `2.` khổng lồ, tách thành **3 nhóm nhỏ đánh số rõ ràng** ngay trên sidebar của `JSAtlas` để người dùng chỉ cần nhìn tiêu đề là biết tìm ở đâu:

| Nhóm mới | Tên hiển thị đề xuất | Mục đích & Nội dung chính |
| :--- | :--- | :--- |
| **`2a`** | `2a. Khởi tạo Đối tượng & Dữ liệu` | **Tạo thực thể ban đầu:**<br>• `fastgeo`: `ctx.point`, `ctx.vector`, `ctx.line`, `ctx.plane`, `ctx.circle`, `ctx.sphere`, `ctx.triangle`, `ctx.conic`, `ctx.ellipse`, `ctx.hyperbola`, `ctx.parabola`, `ctx.arc`, `ctx.sector`, `ctx.realize`<br>• `fastcalc`: `ctx.newFunction`, `ctx.newPiecewise`, `ctx.addBranch`, `ctx.newParametric`, `ctx.newPolar`, `ctx.newImplicit`, `ctx.newConic`, `ctx.newSpline`, `ctx.newPolyline`, `ctx.newComposite`, `ctx.newTransform`, `ctx.newAccumulation`<br>• `fastgraph`: `createGraph`, `ctx.set`, `ctx.get`, `ctx.has`, `ctx.delete`, `ctx.clear`<br>• `faststat`: `createRaw*`, `createSeries*`, `createBivariate*`, `createCategorical*`, `createContingency`, `createMultiSeries`, `createFreq*`, `createGrouped*`, `createRelFreq*`, `createCum*` |
| **`2b`** | `2b. Dựng Hình Đặc biệt & Phân phối` | **Đối tượng dẫn xuất chuyên sâu theo miền:**<br>• `fastgeo`: `ctx.midpoint`, `ctx.circumcenterFromPoints`, `ctx.perpendicularLineFromPoints`, `ctx.gergonnePoint`, `ctx.nagelPoint`, `ctx.schifflerPoint`, `ctx.terquem*`, `ctx.miquelPoint`, `ctx.polePoint`, `ctx.harmonicPoint`, `ctx.pointBarycentric`, `ctx.pointTrilinear`, `ctx.pointReflect*`<br>• `faststat`: `createBernoulli`, `createBinomial`, `createDiscreteUniform`, `createGeometricTruncated`, `createHypergeometric`, `createRV*` |
| **`2c`** | `2c. Biến đổi, Lọc & Trạng thái` | **Biến đổi dữ liệu, Metadata & Điều khiển Context:**<br>• `faststat`: `filterDataset`, `sortDataset`, `sliceDataset`, `mergeDatasets`, `concatSeries`, `appendItems`, `cloneDataset`, `map*`, `zipBivariate`, `rebin`, `discretize`, `expandToRaw`, `groupRaw`, `groupQuantiles`, `standardize`, `scaleMinMax`, `normalizeWeights`, `trimOutliers`, `trimPercent`, và `initEmpty`/`*Meta`/`DEFAULT_META`<br>• `fastcalc`: `ctx.setParams`, `ctx.deleteFunction`, `ctx.clear`, `ctx.configure`, `ctx.derive`, `ctx.setTheme`, `ctx.setVariationTheme`<br>• `fastgeo`: `ctx.clear`, `ctx.clone`, `ctx.setup`, `ctx.pushSetup`, `ctx.popSetup`, `ctx.withSetup`, `ctx.beginScope`, `ctx.endScope`, `ctx.scope`, `ctx.setSeed` |

### Các điều chỉnh đi kèm để sạch 100%
- Chuyển `parseCssColor` (`faststat`) → **`4. Đồ họa, SceneIR & Driver`**.
- Chuyển `BigRatMath` (`fastgraph`) → **`3. Tính toán, Giải thuật & Phân tích Lõi`**.
- Bổ sung trích xuất public methods của `FastGraphContext` và `FastStatContext` (như `ctx.set`, `ctx.get`, `ctx.has`, `ctx.delete`, `ctx.clear`) vào `sync-js-libraries.mjs`.
