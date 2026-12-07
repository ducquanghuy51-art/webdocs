# Báo cáo Giải thích Chênh lệch Phần Khởi tạo (`2a`) giữa `fastgeo`, `fastcalc`, `fastgraph`, `faststat`

- **Ngày:** 2026-12-05
- **Phạm vi:** Nhóm `2a. Khởi tạo Đối tượng & Dữ liệu` và `2b. Dựng Hình Đặc biệt & Phân phối` trên 4 thư viện
- **Mục tiêu:** Giải thích trung thực nguyên nhân kiến trúc khiến `fastgeo` có cả `create*` lẫn `ctx.*` đầy đủ, trong khi `fastcalc`, `fastgraph`, `faststat` lại khác nhau.

---

## 1. Số liệu thực tế tại Nhóm `2a` & `2b`

| Thư viện | Nhóm `2a` (`data-create`) | Nhóm `2b` (`data-special`) | Mô hình thực tế |
|---|---|---|---|
| **`fastgeo`** | **27** (`createPoint`..`createSector` [10] + `ctx.point`..`ctx.realize` [14] + `ctx.get/has/list` [3]) | **15** (`ctx.midpoint`, `ctx.gergonnePoint`...) | **Song song:** Context OOP gốc (`ctx.*`) + Top-level `create*` mới bọc ở GĐ2 |
| **`fastcalc`** | **16** (`createFunction` [1] + `ctx.newFunction`..`ctx.addBranch` [12] + `ctx.get/has/list` [3]) | **0** | **Chưa bọc hết:** GĐ2 mới bọc `createFunction`, còn 10 `ctx.new*` chưa có `create*` |
| **`fastgraph`** | **4** (`createGraph`, `ctx.get`, `ctx.has`, `ctx.list`) | **0** | **1 thực thể trung tâm (`Graph`):** Pure `createGraph` + `ctx` chỉ làm Store |
| **`faststat`** | **40** (`createRaw`, `createGrouped`, `createFreq`... [36] + `ctx.set/get/has/list` [4]) | **10** (`createBernoulli`..`createRVTable`) | **100% Pure Functional:** 46 hàm `create*` thuần + `ctx` chỉ làm Store |

---

## 2. Giải thích chi tiết từng gói

### 2.1. Tại sao `fastgeo` có cả `create*` lẫn `ctx.*` đầy đủ?
- `fastgeo` được thiết kế ban đầu theo mô hình **Stateful Workspace OOP**: mọi đối tượng (`point`, `line`, `circle`, `triangle`, `conic`, `vector`, `plane`, `sphere`, `arc`, `sector`) đều được tạo và đăng ký trực tiếp vào `FastGeoContext` qua `ctx.point(...)`, `ctx.circle(...)`...
- Khi thực hiện Giai đoạn 2 Phương án B, chúng ta bổ sung lớp factory top-level (`createPoint`, `createCircle`... trong `src/core/factories.js`) ủy quyền cho `defaultContext`. Vì vậy `fastgeo` xuất hiện **cả hai dạng** `create*` và `ctx.*` (chỉ còn 3 conic chuyên biệt `ellipse`, `hyperbola`, `parabola` chưa có wrapper `createEllipse`/`createHyperbola`/`createParabola`).

### 2.2. Tại sao `fastcalc` mới chỉ có `createFunction` mà phần còn lại vẫn là `ctx.new*`?
- `fastcalc` có 11 phương thức khởi tạo dạng `ctx.new*` trên `FastCalcContext` (`newFunction`, `newParametric`, `newPiecewise`, `newImplicit`, `newPolar`, `newConic`, `newSpline`, `newPolyline`, `newComposite`, `newTransform`, `newAccumulation`, cùng `addBranch`).
- Trong Giai đoạn 2 vừa qua, `fastcalc.js/src/core/factories.ts` **mới chỉ tạo wrapper cho `createFunction`**, chưa bọc nốt 10 `ctx.new*` còn lại thành `createParametric`, `createPiecewise`, `createImplicit`, `createPolar`, `createConic`, `createSpline`, `createPolyline`, `createComposite`, `createTransform`, `createAccumulation`.
- **Đây là thiếu sót thật cần bổ sung ngay** để `fastcalc` đồng bộ với `fastgeo` ở tầng `create*` top-level.

### 2.3. Tại sao `fastgraph` chỉ có `createGraph` + `ctx.get/has/list`?
- Khác với `fastgeo` (nhiều loại hình) hay `fastcalc` (nhiều loại hàm), `fastgraph` chỉ có **duy nhất 1 thực thể dữ liệu trung tâm là `Graph`** (các cấu trúc như đồ thị đầy đủ, chu trình, đường đi, có hướng, có trọng số đều đi qua tham số của `createGraph(id, opts)`).
- `FastGraphContext` (`ctx`) được thiết kế đúng chuẩn **Store thuần** (`register`, `get`, `has`, `delete`, `clear`, `list`, `clone`), nên **không cần** `ctx.graph(...)`.

### 2.4. Tại sao `faststat` có 40 `create*` mà `ctx` chỉ có `set/get/has/list`?
- `faststat` được xây dựng theo kiến trúc **100% Pure Functional & Immutable** ngay từ đầu: mọi hàm tạo dữ liệu (`createRaw`, `createGrouped`, `createFreq`, `createCategorical`, `createBivariate`, `createContingency`, `createBernoulli`, `createBinomial`, `createRV`...) đều là pure functions trả về `Dataset` bất biến, không phụ thuộc `ctx`.
- `FastStatContext` (`ctx`) chỉ là **kho lưu trữ tùy chọn theo `id`** (`ctx.set(id, ds)`, `ctx.get(id)`, `ctx.has(id)`, `ctx.list()`), nên không có `ctx.raw(...)` hay `ctx.grouped(...)`.

---

## 3. Khuyến nghị xử lý dứt điểm

1. **Bổ sung ngay cho `fastcalc` (10 factories) và `fastgeo` (3 factories):**
   - `fastcalc`: thêm `createParametric`, `createPiecewise`, `createImplicit`, `createPolar`, `createConic`, `createSpline`, `createPolyline`, `createComposite`, `createTransform`, `createAccumulation` vào `src/core/factories.ts` (kèm hỗ trợ `id` bên cạnh `name`).
   - `fastgeo`: thêm `createEllipse`, `createHyperbola`, `createParabola` vào `src/core/factories.js`.
2. **Giữ nguyên thiết kế `ctx` chỉ làm Store ở `fastgraph` & `faststat`:** Không nên ép `fastgraph`/`faststat` thêm `ctx.graph()` hay `ctx.raw()` vì Pure `create*` mới là kiến trúc chuẩn hiện đại của Phương án B.
