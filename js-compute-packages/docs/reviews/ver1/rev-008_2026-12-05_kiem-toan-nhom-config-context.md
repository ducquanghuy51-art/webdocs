# Kiểm toán Thực tế Nhóm `1. Cấu hình, Phiên bản & Ngữ cảnh` & Giải pháp Đồng nhất Tuyệt đối (8/8)

**Mã tài liệu:** `rev-008`  
**Ngày lập:** 2026-12-05  
**Mục tiêu:** Đánh giá thẳng thắn lý do Nhóm 1 vẫn lệch số lượng (`17`, `12`, `9`, `19`) và khác lệnh giữa 4 gói, đồng thời đưa ra giải pháp khóa cứng về **đúng 8 biểu tượng chuẩn** trên cả 4 gói.

---

## 1. Kết quả Kiểm toán Thực tế (Không che giấu)

Dù cả 4 gói đã có đủ 8 biểu tượng lifecycle chuẩn, Nhóm 1 trên `JSAtlas` hiện vẫn đang **lộn xộn và chênh lệch số lượng**:

| Gói | Số mục hiện tại | 8 biểu tượng chuẩn | Các mục dư thừa / phân loại sai đang làm nhiễu |
| :--- | :---: | :---: | :--- |
| **`fastgeo`** | **17** | Có đủ 8 | **Dư 9 `ctx.*` methods:** `ctx.beginScope`, `ctx.endScope`, `ctx.scope`, `ctx.pushSetup`, `ctx.popSetup`, `ctx.withSetup`, `ctx.setup`, `ctx.setSeed`, `ctx.isThemesOn`. |
| **`fastcalc`** | **12** | Có đủ 8 | **Dư 4 `ctx.*` methods:** `ctx.configure`, `ctx.derive`, `ctx.setTheme`, `ctx.setVariationTheme`. |
| **`fastgraph`** | **9** | Có đủ 8 | **Dư 1 hằng số:** `RESERVED_KEYWORDS` (hằng số từ khóa parser đồ thị, không phải cấu hình/ngữ cảnh). |
| **`faststat`** | **19** | Có đủ 8 | **Dư 11 mục:** `initEmpty`, `setMeta`, `getMeta`, `hasMeta`, `copyMeta`, `removeMeta`, `DEFAULT_META` (thao tác trên `Dataset`, thuộc Nhóm 2); `BP_PER_INCH`, `PT_PER_INCH`, `PGF_DEFAULT_LINE_WIDTH_PT` (hằng số đơn vị đồ họa, thuộc Nhóm 4); `EPSILON` (hằng số số học lõi, thuộc Nhóm 3). Ngoài ra subpath bị gắn `[faststat/core]` thay vì `[faststat]`. |

---

## 2. Nguyên nhân Gốc rễ

1. **Trong `sync-js-libraries.mjs`, Nhóm 1 đang ôm đồm 3 thứ không thuộc Lifecycle chuẩn:**
   - Ôm cả **method nội tại của từng Context class** (`ctx.setup`, `ctx.configure`, `ctx.beginScope`, `ctx.setSeed`, `ctx.setTheme`, ...), vốn khác nhau tùy kiến trúc từng gói.
   - Ôm cả **hàm thao tác metadata của `Dataset`** (`setMeta`, `getMeta`, `initEmpty`...) và **hằng số đơn vị in ấn/đồ họa** (`PT_PER_INCH`, `BP_PER_INCH`, `PGF_DEFAULT_LINE_WIDTH_PT`).
   - Ôm cả **hằng số miền** (`EPSILON`, `RESERVED_KEYWORDS`).
2. **Thứ tự ưu tiên subpath trong `sync-js-libraries.mjs`:**
   - `./core` đứng trước `.` nên 8 biểu tượng chuẩn của `faststat` bị gắn nhãn `[faststat/core]` thay vì `[faststat]`.

---

## 3. Giải pháp Triệt để (Khóa cứng đúng 8/8 ở cả 4 gói)

### 3.1. Khóa cứng Nhóm 1 (`1. Cấu hình, Phiên bản & Ngữ cảnh`) chỉ gồm đúng 8 biểu tượng chuẩn
Cả 4 gói chỉ hiển thị **đúng 8 mục giống hệt nhau** ở Nhóm 1:
1. `VERSION` (`const`)
2. `VERSION_DATE` (`const`)
3. `requireVersion` (`function`)
4. `configureGlobal` (`function`)
5. `getGlobalSetup` (`function`)
6. `createContext` (`function`)
7. `defaultContext` (`const`)
8. `FastGeoContext` / `FastCalcContext` / `FastGraphContext` / `FastStatContext` (`class`)

*(Kiểu `GlobalSetupOptions` nằm thống nhất ở Nhóm 7 `7. Kiểu dữ liệu & Hợp đồng TypeScript`.)*

### 3.2. Trả các mục lạc chỗ về đúng nhóm chức năng trong `sync-js-libraries.mjs`
- `initEmpty`, `setMeta`, `getMeta`, `hasMeta`, `copyMeta`, `removeMeta`, `DEFAULT_META` → **Nhóm 2 (`data-builders`)**.
- `BP_PER_INCH`, `PT_PER_INCH`, `PGF_DEFAULT_LINE_WIDTH_PT` → **Nhóm 4 (`graphics-drivers`)**.
- `EPSILON`, `RESERVED_KEYWORDS` → **Nhóm 3 (`core-compute`)**.
- Các method `ctx.*` (`ctx.setup`, `ctx.configure`, `ctx.derive`, `ctx.beginScope`...) → xếp về **Nhóm 2 (`data-builders`)** hoặc **Nhóm 3 (`core-compute`)** (tùy hành vi khởi tạo/tính toán), không lẫn vào Nhóm 1.
- Ưu tiên root `.` trước `./core` trong `sync-js-libraries.mjs` để cả 4 gói đều hiển thị subpath gốc (`[fastgeo]`, `[fastcalc]`, `[fastgraph]`, `[faststat]`) cho 8 biểu tượng chuẩn.

### 3.3. Kết quả sau khi thực thi
- Nhóm **1. Cấu hình, Phiên bản & Ngữ cảnh** trên `JSAtlas` đạt **đúng `8 | 8 | 8 | 8`** trên cả 4 gói, trùng khớp **100% tên lệnh và subpath gốc**.
