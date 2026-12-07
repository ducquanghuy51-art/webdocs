# Đánh giá Toàn diện Thực trạng Thiếu Chuẩn hóa Cú pháp & Giải pháp Triệt để

- **Ngày:** 2026-12-05
- **Phạm vi:** Toàn bộ Public API của `fastgeo`, `fastcalc`, `fastgraph`, `faststat`
- **Tính chất:** Kiểm toán trung thực ở tầng thiết kế ngôn ngữ API (API Ergonomics & Design)

---

## 1. Thừa nhận thẳng thắn về thực trạng hiện tại

Các chỉnh sửa P0/P1/P2 trước đó mới chỉ xử lý phần **rìa kỹ thuật** (`renderToString`, `FAST*_ERROR_CODES`, đánh dấu `@deprecated` 2 alias). Ở tầng **cú pháp cốt lõi mà lập trình viên gõ hàng ngày** (đặc biệt là Khởi tạo, Biến đổi, Tính toán, và Render), **4 thư viện hiện KHÔNG có sự chuẩn hóa thực sự nào**:

| Tác vụ | `fastgeo` | `fastcalc` | `fastgraph` | `faststat` | Kết luận |
|---|---|---|---|---|---|
| **1. Khởi tạo Context** | `createContext(opts)` | `new FastCalcContext(opts)` (hoặc `createContext`) | `createContext()` | `createContext()` | **2 kiểu** |
| **2. Tạo đối tượng chính** | `ws.point({ id: 'A', pos: [0,0] })` | `fc.newFunction({ name: 'f', expression: 'x^2' })` | `createGraph('G', { vertices, edges })` | `createRaw([1, 2, 3])` | **4 kiểu hoàn toàn khác nhau** |
| **3. Định danh đối tượng** | `id` (`'A'`) | `name` (`'f'`) | `id` (`'G'`) | *(không có `id`, dùng biến JS)* | **3 kiểu khác nhau** |
| **4. Xóa đối tượng trên Context** | `ws.clear()` (xóa hết) | `fc.deleteFunction('f')` | `ctx.delete('G')` | `ctx.delete(id)` / `ctx.deleteMany(ids)` | **3 kiểu khác nhau** |
| **5. Biến đổi đối tượng** | `ctx.rotate({ ... })` (qua `ctx`) | `fc.derive('f', { name: 'df' })` (qua `ctx`) | `transformGraph(g, { op })` (hàm thuần) | `filterDataset(ds, fn)` (hàm thuần) | **OOP mutating vs Pure functional** |
| **6. Tính toán / Giải thuật** | `ctx.distance(A, B)`, `ctx.area(T)` | `fc.getDomain('f')`, `fc.getOde(...)` | `dijkstra(g, opts)`, `colorGraph(g)` | `statMean(ds)`, `statRegression(ds)` | **4 kiểu tiền tố khác nhau** |
| **7. Render SVG** | `fig.render()` | `renderSvgString({ viewport, layers })` | `renderGraphSvg(g, opts)` | `new SvgDriver().renderToString(scene)` | **4 kiểu gọi khác nhau** |

---

## 2. Nguyên nhân gốc rễ

Mỗi gói được thiết kế theo thói quen riêng của từng lĩnh vực (`tkz-euclide` cho `fastgeo`, `CAS` cho `fastcalc`, `Graph algorithms` cho `fastgraph`, `Stats + IR` cho `faststat`) mà **thiếu một bản "Unified API Design Contract" chung ngay từ đầu**:
1. **Xung đột mô hình OOP (`ctx.*`) vs Functional (`fn(obj, opts)`):** `fastgeo` và `fastcalc` nhét mọi thứ vào method của `Context`, còn `fastgraph` và `faststat` tách thành pure functions ở top-level.
2. **Xung đột quy ước đặt tên tham số:** `id` (`fastgeo`/`fastgraph`) vs `name` (`fastcalc`) vs positional array (`faststat`).
3. **Xung đột quy ước đặt tên động từ:** `ctx.noun` (`point`) vs `ctx.newNoun` (`newFunction`) vs `createNoun` (`createGraph`/`createRaw`); `ctx.get*` (`getOde`) vs `stat*` (`statMean`) vs động từ giải thuật (`dijkstra`, `solveEuler`).

---

## 3. Đề xuất Giải pháp Triệt để (2 Phương án)

### Phương án A — Unified Standard Layer (Không phá vỡ code cũ, nâng cấp dần sang vNext)
Giữ lõi hiện có chạy ổn định (không vỡ test hiện tại), đồng thời xây dựng **một lớp API chuẩn thống nhất 100%** trên cả 4 gói theo 4 quy tắc cứng:

1. **Chuẩn hóa Context Store (`Context` chỉ làm kho lưu trữ & scope):**
   - Mọi gói thống nhất đúng 6 method store: `ctx.get(id)`, `ctx.has(id)`, `ctx.delete(id)`, `ctx.clear()`, `ctx.list()`, `ctx.clone(id, newId)`.
   - Hợp nhất khóa định danh là `id` trên cả 4 gói (hỗ trợ `name` làm alias deprecated ở `fastcalc`).
2. **Chuẩn hóa Khởi tạo (`create*` thuần + Options object):**
   - Mọi thực thể đều có factory thuần chuẩn: `createPoint`, `createFunction`, `createGraph`, `createDataset` (nhận `(id, spec)` hoặc `({ id, ...spec })` thống nhất).
3. **Chuẩn hóa Biến đổi & Tính toán (Pure Functions theo nhóm động từ):**
   - Biến đổi trả về bản sao mới: `transform(target, op, opts)` / động từ thuần (`rotate`, `derive`, `filter`, `sort`).
   - Truy xuất thuộc tính có sẵn dùng `get*`; tính toán/giải thuật dùng động từ rõ ràng (`compute*`, `solve*`, `analyze*`, `eval*`).
4. **Chuẩn hóa Render Pipeline 2 bước (`buildScene → renderSvg / renderCanvas`):**
   - Mọi gói đều cung cấp: `buildScene(target, opts)` → `renderSvg(scene, opts)` / `renderCanvas(ctx2d, scene, opts)` (và `new SvgDriver().render(scene)`).

### Phương án B — Breaking Major Rewrite (`v3.0` / `v2.0`)
- Tái cấu trúc trực tiếp toàn bộ `src/` của cả 4 gói theo đúng 4 quy tắc của Phương án A, loại bỏ hoàn toàn các API lệch chuẩn cũ (`ctx.new*`, `ctx.getOde`, `stat*` rời rạc...), chấp nhận breaking change toàn diện nhưng cho ra một hệ sinh thái sạch 100% như cùng một tác giả viết từ ngày đầu.
