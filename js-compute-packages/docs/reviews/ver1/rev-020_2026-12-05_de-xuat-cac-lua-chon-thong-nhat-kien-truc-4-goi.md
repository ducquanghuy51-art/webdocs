# Đề xuất Các Lựa chọn Thống nhất Một Kiến trúc & Mô hình Chung cho 4 Thư viện

- **Ngày:** 2026-12-05
- **Phạm vi:** `fastgeo`, `fastcalc`, `fastgraph`, `faststat`
- **Mục tiêu:** Đưa cả 4 thư viện về **cùng một mô hình lập trình (single paradigm)**, loại bỏ hoàn toàn sự pha trộn giữa OOP `ctx.*` và Functional `create*`/`compute*`.

---

## Tổng quan 3 Lựa chọn Kiến trúc

| Tiêu chí | Lựa chọn 1: Pure Functional + Thin Store *(Khuyến nghị)* | Lựa chọn 2: Context-Centric OOP Workspace | Lựa chọn 3: Hybrid Core + Optional Store |
|---|---|---|---|
| **Mô hình đại diện hiện có** | `fastgraph`, `faststat` | `fastgeo`, `fastcalc` | Kết hợp chuẩn hóa từ Lựa chọn 1 |
| **Cách tạo đối tượng** | `createPoint(...)`, `createFunction(...)`, `createGraph(...)`, `createDataset(...)` | `ctx.createPoint(...)`, `ctx.createFunction(...)`, `ctx.createGraph(...)`, `ctx.createDataset(...)` | `create*` top-level duy nhất (trả về immutable entity/handle) |
| **Vai trò của `Context`** | Chỉ làm **Store** (`set/register`, `get`, `has`, `delete`, `clear`, `list`, `clone`) | **Trung tâm mọi lệnh** (tạo, biến đổi, tính toán, render đều nằm trên `ctx`) | **Store + Resolver tham chiếu `id`** (`'A'`, `'f'`, `'G'`) |
| **Biến đổi & Tính toán** | Pure functions: `computeDistance(A, B)`, `computeDomain(f)`, `dijkstra(g)`, `statMean(ds)` | Methods trên `ctx`: `ctx.distance(...)`, `ctx.computeDomain(...)`, `ctx.dijkstra(...)` | Pure functions: `compute*`, `solve*`, `analyze*`, `transform*` |
| **Render Pipeline** | `buildScene(target, opts)` → `renderSvg(scene)` / `renderCanvas(ctx2d, scene)` | `ctx.buildScene(...)` → `ctx.renderSvg(...)` | `buildScene(target, opts)` → `renderSvg(scene)` / `renderCanvas(ctx2d, scene)` |
| **Tree-shaking & Bundle** | **Tối ưu 100%** (chỉ import hàm cần dùng) | Kém (class `Context` ôm toàn bộ thư viện) | **Tốt** |
| **Khối lượng tái cấu trúc** | Trung bình–Lớn (refactor `fastgeo`, `fastcalc`; giữ nguyên ~90% `fastgraph`, `faststat`) | Rất lớn (phải bọc lại toàn bộ 200+ hàm của `fastgraph`, `faststat` vào `Context`) | Trung bình (giữ ~95% `fastgraph`, `faststat`; dọn bỏ `ctx.new*`/`ctx.get*` thừa ở `fastgeo`, `fastcalc`) |

---

## Chi tiết từng Lựa chọn

### Lựa chọn 1 — `Pure Functional + Thin Context Store` (Chuẩn JS/TS hiện đại)
- **Nguyên tắc cứng:**
  1. **Không có logic nghiệp vụ trên `Context`:** `Context` chỉ còn đúng 7 phương thức Store (`set`/`register`, `get`, `has`, `delete`, `clear`, `list`, `clone`).
  2. **100% Tạo đối tượng qua `create*` top-level:** Mọi đối tượng đều là giá trị bất biến (hoặc handle tự chứa tham chiếu tới store nếu cần).
  3. **100% Tính toán & Biến đổi là Pure Functions:** `transform*`, `compute*`, `solve*`, `analyze*`, `is*`.
  4. **100% Render qua `buildScene` → `renderSvg` / `renderCanvas`.**
- **Phù hợp nếu:** Bạn muốn 4 gói nhẹ, tree-shakable, dễ kiểm thử, chuẩn hóa như một bộ thư viện JS/TS hiện đại (kiểu `d3` / `date-fns` / `lodash-es`).

### Lựa chọn 2 — `Context-Centric OOP Workspace` (Chuẩn Workspace DSL)
- **Nguyên tắc cứng:**
  1. Mọi người dùng đều bắt đầu bằng `const ctx = createContext()`.
  2. Mọi lệnh tạo (`ctx.create*`), biến đổi (`ctx.transform*`), tính toán (`ctx.compute*`, `ctx.solve*`), và xuất (`ctx.buildScene`, `ctx.renderSvg`) đều là method trên `ctx`.
  3. Không phân tán hàm ở top-level (trừ `createContext`, `configureGlobal`, `THEMES`, `Fast*Error`).
- **Phù hợp nếu:** Bạn muốn trải nghiệm viết code giống hệt một **ngôn ngữ kịch bản (DSL)** trong workspace (rất giống cách `fastgeo` & `fastcalc` đang làm khi tham chiếu đối tượng bằng chuỗi `'A'`, `'B'`, `'f'`).
- **Rủi ro:** Class `Context` của `faststat` (~150+ hàm) và `fastgraph` (~40+ hàm) sẽ trở nên khổng lồ, không thể tree-shake.

### Lựa chọn 3 — `Hybrid Core (Functional-First) + Store Resolver`
- **Nguyên tắc cứng:**
  1. **Một cách viết duy nhất cho mọi thao tác** ở top-level (`create*`, `transform*`, `compute*`, `solve*`, `buildScene`, `renderSvg`, `renderCanvas`) — **xóa bỏ** các method trùng lặp `ctx.point`, `ctx.newFunction`, `ctx.getOde` trên `Context`.
  2. `Context` giữ vai trò **Store + Id Resolver** (`ctx.get`, `ctx.has`, `ctx.set`, `ctx.delete`, `ctx.clear`, `ctx.list`, `ctx.clone`), cho phép các hàm pure nhận **cả object lẫn `(id, ctx)`** khi cần tham chiếu chéo (ví dụ: `createTriangle({ vertices: [A, B, C] })` hoặc `createTriangle({ vertices: ['A', 'B', 'C'] }, ctx)`).
- **Phù hợp nếu:** Bạn muốn **cả sự gọn nhẹ của Lựa chọn 1 lẫn khả năng tham chiếu bằng chuỗi `id` của Lựa chọn 2**, mà không bị nhân đôi API.
