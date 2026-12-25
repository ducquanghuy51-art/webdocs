# Hướng dẫn Khởi động các Ứng dụng Interface và Trang chủ Web Docs

**Trạng thái:** ✅ Hoàn thành (Cập nhật ngày 2026-12-16: quy hoạch lại dải cổng `30xx` cho `js-compute`, `31xx` cho `js-interface`, `32xx` cho web thương mại, `3300` cho Portal)  
**Ngày lập:** 2026-12-11  
**Phạm vi:** Toàn hệ thống `d:\webdocs` (`JSAtlas`, `remotion-studio`, `slidekit-studio`, `mdx-book-studio`, `fastdocs` và Trang chủ `scripts/portal.mjs`)

---

## 1. Bảng Tổng hợp Cổng & Lệnh Khởi động

Hệ thống cổng được quy hoạch theo từng tầng kiến trúc để cả 5 ứng dụng và Trang chủ chạy đồng thời mà **không xung đột, không cần ghi đè cổng (override)**:

- **Dải `30xx` (`js-compute`):** bắt đầu từ `3000` và tăng dần.
- **Dải `31xx` (`js-interface`):** bắt đầu từ `3100` và tăng dần.
- **Dải `32xx` (Ứng dụng web thương mại / commercialize):** bắt đầu từ `3200` và tăng dần.
- **Cổng `3300`:** Trang chủ điều hướng Portal (`scripts/portal.mjs`).

| Nhóm | Ứng dụng | Thư mục | Công nghệ | Cổng cố định | URL truy cập |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **`js-compute` (`30xx`)** | **JSAtlas** | `js-compute-packages/JSAtlas/` | Vite + React | `3000` | `http://localhost:3000` |
| **`js-interface` (`31xx`)** | **remotion-studio** | `js-interface-packages/remotion-studio/` | Vite + Remotion | `3100` | `http://localhost:3100` |
| **`js-interface` (`31xx`)** | **slidekit-studio** | `js-interface-packages/slidekit-studio/` | Vite + React | `3101` | `http://localhost:3101` |
| **`js-interface` (`31xx`)** | **mdx-book-studio** | `js-interface-packages/mdx-book-studio/` | Vite + React | `3102` | `http://localhost:3102` |
| **Web thương mại (`32xx`)** | **FastDocs** | `fastdocs/` | Next.js | `3200` | `http://localhost:3200` |
| **Trang chủ Portal** | **Web Docs Portal** | `scripts/portal.mjs` | Node HTTP | `3300` | `http://localhost:3300` |

---

## 2. Cách Khởi động Từng Ứng dụng Riêng lẻ

> [!IMPORTANT]
> **Lưu ý PowerShell trên Windows (`npm` vs `npm.cmd`):** Mặc định PowerShell (`ExecutionPolicy = Restricted`) chặn file `npm.ps1` (`PSSecurityException: running scripts is disabled on this system`). Do đó mọi lệnh dưới đây dùng **`npm.cmd`** để chạy được ngay lập tức trên mọi máy Windows. Nếu bạn muốn gõ ngắn `npm` thay vì `npm.cmd`, hãy chạy 1 lần lệnh:
> ```powershell
> Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
> ```

Chạy các lệnh sau từ thư mục gốc `d:\webdocs` trong **PowerShell**:

### 2.1. JSAtlas (`http://localhost:3000`)
```powershell
npm.cmd run dev --prefix js-compute-packages/JSAtlas
```
- Trình diễn tài liệu & playground trực quan cho 12 gói Toán, Vật lý & Hóa học (`fastcalc`, `fastgeo`, `fastgraph`, `faststats`, `fastmechanicdynamics`, `fastthermodynamics`, `fastelectromagnetics`, `fastnuclearquantum`, `fastgeneralchemistry`, `fastinorganicchemistry`, `fastorganicchemistry`, `fastappliedchemistry`).

### 2.2. remotion-studio (`http://localhost:3100`)
```powershell
npm.cmd run dev --prefix js-interface-packages/remotion-studio
```
- Showcase thư viện component video/animation Remotion (`src/lib/core`, `src/lib/layouts`, `src/lib/primitives`, `src/lib/domains`, `src/lib/compute`, `src/lib/video`) và `examples/videos/`.

### 2.3. slidekit-studio (`http://localhost:3101`)
```powershell
npm.cmd run dev --prefix js-interface-packages/slidekit-studio
```
- Studio trình chiếu `1280×720`, Slide Catalog (`26 Slide*Template`), Live Deck Demo (tách lớp `js-compute`, `js-interface`, `Mã MDX`, `Đầu ra Runtime`) và MDX Compiler Lab.

### 2.4. mdx-book-studio (`http://localhost:3102`)
```powershell
npm.cmd run dev --prefix js-interface-packages/mdx-book-studio
```
- Trình xem trước sách MDX (`src/app/`), trang preview `26 Book*Section` Templates (`#/templates`) và thư viện sách mẫu tại `js-interface-packages/mdx-book-studio/examples/books/`.

### 2.5. FastDocs (`http://localhost:3200`)
```powershell
# Nếu vừa sửa mã mdx-book-studio, đồng bộ trước:
npm.cmd run sync:mdx-books

# Khởi động FastDocs:
npm.cmd run dev --prefix fastdocs
```
- Web bán sách, tủ sách và trình đọc trực tuyến.

---

## 3. Trang chủ Khởi động Đồng thời (`npm.cmd run portal`)

### 3.1. Kiến trúc `scripts/portal.mjs`
- [x] Đồng bộ gói `mdx-books` vào `fastdocs` bằng `syncMdxBooks()` (tương tự `scripts/dev.mjs`).
- [x] Mở HTTP server Trang chủ tại **`http://localhost:3300`**.
- [x] Khởi động đồng thời cả 5 tiến trình con theo đúng dải cổng cố định (`JSAtlas` `3000`, `remotion-studio` `3100`, `slidekit-studio` `3101`, `mdx-book-studio` `3102`, `FastDocs` `3200`) và gắn tiền tố log `[tên-app]`.
- [x] Cung cấp endpoint `/api/status` kiểm tra kết nối TCP tới từng cổng (`3000`, `3100`, `3101`, `3102`, `3200`) để giao diện Trang chủ tự động cập nhật trạng thái `Đang khởi động...` → `Sẵn sàng` và hiển thị nút mở trực tiếp sang từng ứng dụng.
- [x] Bấm **`Ctrl+C`** một lần để tắt sạch cả Trang chủ lẫn toàn bộ 5 máy chủ con (`taskkill /T /F` trên Windows).

### 3.2. Cách sử dụng
```powershell
# Tại thư mục gốc d:\webdocs
npm.cmd run portal
```
Sau khi chạy, mở trình duyệt tới **`http://localhost:3300`** để truy cập Trang chủ và mở nhanh vào bất kỳ ứng dụng nào trong 5 ứng dụng interface.
