# Đánh giá Nguyên nhân `FastGeo` & `FastCalc` Thiếu Nhóm 2 và Nhóm 3 (Bập bõm 1–7) & Giải pháp

**Mã tài liệu:** `rev-006`  
**Ngày lập:** 2026-12-05  
**Phạm vi:** `fastgeo`, `fastcalc`, `fastgraph`, `faststat` trên `JSAtlas`

---

## 1. Hiện tượng Quan sát được

Khi đồng bộ trên `JSAtlas`, phân bố 7 nhóm của 4 gói đang như sau:
- **`FastGraph`:** Đủ **1 → 7** (`[1:9 | 2:2 | 3:31 | 4:40 | 5:16 | 6:6 | 7:89]`)
- **`FastStat`:** Đủ **1 → 7** (`[1:19 | 2:68 | 3:94 | 4:36 | 5:24 | 6:20 | 7:97]`)
- **`FastGeo`:** Chỉ có **1, 4, 5, 6, 7** — **trống hoàn toàn Nhóm 2 và Nhóm 3** (`[1:8 | 4:5 | 5:25 | 6:4 | 7:71]`)
- **`FastCalc`:** Chỉ có **1, 4, 5, 6, 7** — **trống hoàn toàn Nhóm 2 và Nhóm 3** (`[1:8 | 4:34 | 5:13 | 6:11 | 7:92]`)

---

## 2. Nguyên nhân Gốc rễ

Qua kiểm tra thực tế mã nguồn và `.d.ts` của 4 gói:

1. **`FastGraph` và `FastStat` dùng kiến trúc Functional (Top-level Exports):**
   - Toàn bộ hàm khởi tạo (`createGraph`, `createRaw`, `createGrouped`...) và hàm tính toán (`dijkstra`, `colorGraph`, `statMean`, `statMedian`...) đều là **`export function` ở cấp module**.
   - Script `sync-js-libraries.mjs` hiện chỉ quét `export function` / `export { ... }` cấp module nên bắt được đầy đủ Nhóm 2 và Nhóm 3 cho `FastGraph` và `FastStat`.

2. **`FastGeo` và `FastCalc` dùng kiến trúc OOP (Methods trên Context Class):**
   - Trong **`fastcalc`**: toàn bộ **58 public methods** khởi tạo hàm (`newFunction`, `newSpline`, `newPiecewise`, `addBranch`, `newParametric`, `newConic`, `deleteFunction`, `clear`...) và tính toán giải tích (`getDomain`, `getAsymptotes`, `getVariationTable`, `getLimit`, `getArea`, `getSolid`, `getTaylor`, `getODE`, `getTangents`, `getOptimum`...) đều nằm **bên trong `class FastCalcContext`** (`declare class FastCalcContext { ... }`), không phải top-level function.
   - Trong **`fastgeo`**: toàn bộ **123 public methods** dựng hình (`point`, `vector`, `line`, `plane`, `circle`, `sphere`, `triangle`, `conic`, `ellipse`, `parabola`, `arc`, `sector`, `midpoint`, ...) và giải/kiểm chứng (`solve`, `val`, `assertEqualDistances`, `assertTangent`, `setup`, `pushSetup`, `popSetup`, `beginScope`, `endScope`, ...) đều nằm **bên trong `class FastGeoContext`**.
   - Vì `sync-js-libraries.mjs` **chưa trích xuất public methods của `FastGeoContext` và `FastCalcContext`**, toàn bộ API cốt lõi của 2 gói này bị bỏ sót, khiến Nhóm 2 và Nhóm 3 trống hoàn toàn.

---

## 3. Giải pháp Khắc phục

### Giải pháp Chính (Áp dụng ngay trong `JSAtlas/scripts/sync-js-libraries.mjs`)
Mở rộng `sync-js-libraries.mjs` để trích xuất thêm **public methods của lớp ngữ cảnh chính** (`FastGeoContext` cho `fastgeo`, `FastCalcContext` cho `fastcalc`):
1. **Với `fastcalc`:** Quét các method trong `declare class FastCalcContext { ... }` của `dist/index.d.ts` (58 methods).
2. **Với `fastgeo`:** Quét prototype methods của `createContext()` (123 methods, loại trừ private `_...` và `constructor`).
3. **Hiển thị & Phân loại chuẩn:**
   - Ghi nhận dưới dạng `<ctx>.<method>` (hoặc `<method>` với `signature: 'ctx.<method>(...)'`), đồng thời sinh ví dụ mặc định dùng `createContext()` (`const ctx = createContext(); ctx.<method>(...)`).
   - Áp dụng `classifyApiSymbol` cho các method này:
     - `setup`, `pushSetup`, `popSetup`, `withSetup`, `configure`, `derive`, `beginScope`, `endScope`, `scope`, `setSeed` → **Nhóm 1 (`config-context`)**.
     - `point`, `vector`, `line`, `plane`, `circle`, `sphere`, `triangle`, `conic`, `ellipse`, `hyperbola`, `parabola`, `arc`, `sector`, `new*`, `addBranch`, `setParams`, `deleteFunction`, `clear`, `clone` → **Nhóm 2 (`data-builders`)**.
     - `getDomain`, `getAsymptotes`, `getVariationTable`, `getLimit`, `getArea`, `getSolid`, `getTaylor`, `getODE`, `getTangents`, `getOptimum`, `solve`, `val`, `assert*`, `formatNumber`, ... → **Nhóm 3 (`core-compute`)**.
     - `defineTheme`, `setTheme`, `setVariationTheme` → **Nhóm 5 (`themes-styling`)**.

### Kết quả kỳ vọng sau khi áp dụng
- Cả **4/4 gói** (`FastGeo`, `FastCalc`, `FastGraph`, `FastStat`) sẽ hiển thị **đầy đủ 100% từ Nhóm 1 đến Nhóm 7** trên `JSAtlas`, không còn gói nào bị "bập bõm".
