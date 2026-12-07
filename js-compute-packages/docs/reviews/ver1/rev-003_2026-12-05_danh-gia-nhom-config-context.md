# Đánh giá Nhóm `1. Cấu hình, Phiên bản & Ngữ cảnh` (`config-context`) & Hướng Chuẩn hóa 100%

**Mã tài liệu:** `rev-003`  
**Ngày lập:** 2026-12-05  
**Phạm vi:** 4 gói `fastgeo`, `fastcalc`, `fastgraph`, `faststat`

---

## 1. Hiện trạng Nhóm `config-context` trên 4 Gói

Qua đối chiếu trực tiếp `src/` và dữ liệu đồng bộ trên `JSAtlas`, mức độ chênh lệch ở nhóm `1. Cấu hình, Phiên bản & Ngữ cảnh` giữa 4 gói hiện rất lớn:

| Gói | Số lượng trong `config-context` | Các biểu tượng thực tế đang export | Điểm thiếu so với chuẩn chung |
| :--- | :---: | :--- | :--- |
| **`fastgeo`** | **8** | `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createWorkspace`, `defaultWorkspace`, `GeoWorkspace` | Đầy đủ nhất (làm mẫu chuẩn cho hệ sinh thái), nhưng tên ngữ cảnh là `Workspace` (`GeoWorkspace`) |
| **`fastcalc`** | **1** | `FastCalc` (class) | Thiếu toàn bộ `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext` / `defaultContext`; các lệnh cấu hình (`configure`, `derive`, `clear`) bị ẩn thành method của `FastCalc` |
| **`fastgraph`** | **1** | `RESERVED_KEYWORDS` *(có `GraphStore` nhưng là store tùy chọn)* | Thiếu hoàn toàn `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createWorkspace` / `defaultWorkspace` |
| **`faststat`** | **12** | `FastStatsRegistry`, `DEFAULT_META`, `EPSILON`, `BP_PER_INCH`, `PT_PER_INCH`, `PGF_DEFAULT_LINE_WIDTH_PT`, `initEmpty`, `setMeta`, `getMeta`, `hasMeta`, `copyMeta`, `removeMeta` | Thiếu `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext` / `defaultContext`; dùng tên `Registry` thay vì `Workspace`/`Context` |

*(Ghi chú phụ về hiển thị trên `JSAtlas`: các hằng số/class viết hoa như `EPSILON`, `FastStatsRegistry`, `RESERVED_KEYWORDS` ở `fastgraph` và `faststat` hiện bị gắn nhãn `type` do `sync-js-libraries.mjs` suy đoán `kind` theo chữ cái đầu viết hoa khi đọc `api-surface.json` thay vì đọc trực tiếp từ `.d.ts`.)*

---

## 2. Nguyên nhân Gốc rễ của Sự Khác biệt

1. **Khác biệt mô hình lập trình khi port từ TeX sang JS/TS:**
   - `fastgeo` giữ sát kiến trúc của `GeoCompute` (tách rõ global setup + `GeoWorkspace` + `VERSION`/`requireVersion`).
   - `fastcalc` đóng gói toàn bộ trạng thái vào một class OOP duy nhất (`FastCalc` với `#private` fields), bỏ qua tầng module-level version/setup.
   - `fastgraph` đi theo hướng pure-functional (`createGraph` trả về object bất biến) + `GraphStore` riêng nên không tạo tầng runtime setup/version.
   - `faststat` đi theo hướng pure-functional trên `Dataset` + `Meta` helpers (`initEmpty`, `setMeta`, ...) và chỉ cung cấp `FastStatsRegistry` cho quản lý biến/định danh.

2. **Chưa có Hợp đồng Lõi Chung (Shared Lifecycle Contract):**
   - Trong `PACKAGE-STRUCTURE-RULES.md` trước đây chỉ quy định cấu trúc thư mục (`core/`, `drivers/`, `errors/`, `internal/`) và `package.json`, **chưa quy định hợp đồng API tối thiểu** cho nhóm phiên bản, cấu hình và ngữ cảnh.

---

## 3. Hướng Chuẩn hóa 100% Cho Cả 4 Gói (Zero-Alias — Chỉ dùng Tên Chuẩn)

Để đạt chuẩn đồng nhất **100%** ở nhóm `1. Cấu hình, Phiên bản & Ngữ cảnh`, **loại bỏ hoàn toàn 100% các alias** (không giữ tên cũ song song). Mọi gói trong hệ sinh thái `fast*` chỉ export và sử dụng **duy nhất một bộ Hợp đồng Chuẩn (Canonical Lifecycle Contract)** dưới đây:

### 3.1. Bộ 8 Biểu tượng Chuẩn Bắt buộc ở Mọi Gói (`index.ts` / `core`)

| Nhóm con | Tên chuẩn duy nhất | Kiểu | Mô tả chuẩn |
| :--- | :--- | :--- | :--- |
| **Phiên bản** | `VERSION` | `const string` | Chuỗi semver khớp với `package.json` (ví dụ `'1.0.0'`). |
| **Phiên bản** | `VERSION_DATE` | `const string` | Ngày phát hành chuẩn ISO `YYYY-MM-DD`. |
| **Phiên bản** | `requireVersion(minVersion)` | `function` | Kiểm tra tương thích phiên bản tối thiểu, ném `*Error` chuẩn nếu không đạt. |
| **Cấu hình Global** | `configureGlobal(options)` | `function` | Cập nhật cấu hình mặc định toàn cục (`locale`, `onError`, `theme`, `precision`, ...). |
| **Cấu hình Global** | `getGlobalSetup()` | `function` | Trả về bản sao bất biến của cấu hình toàn cục hiện tại. |
| **Ngữ cảnh (Context)** | `createContext(options?)` | `function` | Factory duy nhất tạo instance ngữ cảnh độc lập, cô lập trạng thái (an toàn cho SSR/Worker). **Bỏ `createWorkspace`.** |
| **Ngữ cảnh (Context)** | `defaultContext` | `const` | Instance ngữ cảnh mặc định duy nhất dùng cho gọi hàm nhanh. **Bỏ `defaultWorkspace`.** |
| **Lớp Ngữ cảnh** | `FastGeoContext` / `FastCalcContext` / `FastGraphContext` / `FastStatContext` *(hoặc lớp ngữ cảnh chính của gói)* | `class` | Lớp ngữ cảnh chính có các method thống nhất: `configure(opts)`, `derive(opts?)`, `clear()`, `dispose()`. |

### 3.2. Chuẩn hóa Tùy chọn `GlobalSetupOptions` (Dùng chung cho cả 4 gói)

```ts
export interface GlobalSetupOptions {
  locale?: 'vi' | 'en';
  onError?: 'throw' | 'warn' | 'silent';
  theme?: string;
  precision?: number;
}
```

### 3.3. Lộ trình Áp dụng (Xóa 100% Alias, Chỉ giữ Tên Chuẩn)

1. **Bước 1 — Áp dụng bộ 8 biểu tượng chuẩn duy nhất cho cả 4 gói:**
   - `fastgeo`: Thay thế hoàn toàn `createWorkspace` → `createContext`, `defaultWorkspace` → `defaultContext`, `GeoWorkspace` → `FastGeoContext` (không giữ alias cũ); cập nhật toàn bộ `tests/`, `examples/`, `docs/` và `JSAtlas`.
   - `fastcalc`: Bổ sung `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`; chuẩn hóa lớp ngữ cảnh về `FastCalcContext` (hoặc giữ `FastCalc` thống nhất method `configure`, `derive`, `clear`, `dispose`, không tạo alias trùng).
   - `fastgraph`: Bổ sung `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`, `FastGraphContext` (thay thế `GraphStore` nếu gộp ngữ cảnh, không giữ alias).
   - `faststat`: Bổ sung `VERSION`, `VERSION_DATE`, `requireVersion`, `configureGlobal`, `getGlobalSetup`, `createContext`, `defaultContext`, `FastStatContext` (thay thế `FastStatsRegistry`, không giữ alias).
2. **Bước 2 — Chuyển `BP_PER_INCH`, `PT_PER_INCH`, `PGF_DEFAULT_LINE_WIDTH_PT`, `EPSILON`, `DEFAULT_META`, `RESERVED_KEYWORDS` về đúng `kind: 'const'`:**
   - Sửa `docs/reference/api-surface.json` và `JSAtlas/scripts/sync-js-libraries.mjs` để đọc chính xác `kind` (`function` / `class` / `const` / `type`) từ `.d.ts` thay vì suy đoán theo chữ hoa.
3. **Bước 3 — Cập nhật `verify-structure.mjs` (hoặc script kiểm toán API):**
   - Kiểm tra cả 4 gói đều export **đúng và đủ** 8 biểu tượng chuẩn của nhóm `config-context`, đồng thời **cấm tồn tại các alias cũ** (`createWorkspace`, `defaultWorkspace`, ...).
