# Hướng dẫn Mở và Sử dụng Ứng dụng JSAtlas

**Mã tài liệu:** `guide-001`  
**Ngày tạo:** 2026-12-05

---

## 1. Mở nhanh ở chế độ Development (Khuyến nghị)

Mở terminal tại thư mục gốc của workspace:

```bash
cd "d:\Course Business\JS Packages\JS-Compute Packages"
npm run atlas:dev
```

Sau khi lệnh khởi động xong, mở trình duyệt và truy cập:

- **URL:** `http://localhost:3001`

*(Hoặc nếu đang chạy `JSAtlas` trực tiếp trong thư mục con: `cd JSAtlas && npm run dev`.)*

---

## 2. Build và Preview bản Production (Static SPA)

Nếu muốn kiểm tra bản build tĩnh tối ưu (tất cả bundle đã được code-split và chạy trong Web Worker):

```bash
cd "d:\Course Business\JS Packages\JS-Compute Packages"
npm run atlas:build
npm --prefix JSAtlas run preview
```

---

## 3. Đồng bộ lại Dữ liệu API & Kiểm chứng Ví dụ

Khi có cập nhật mới ở 4 thư viện (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`), chạy lệnh sau để đồng bộ lại danh sách API vào `JSAtlas` và kiểm tra headless toàn bộ ví dụ MWE:

```bash
cd "d:\Course Business\JS Packages\JS-Compute Packages"
npm run atlas:verify
```

---

## 4. Lưu ý nhanh khi sử dụng giao diện

- **Chuyển thư viện:** Dùng hộp chọn **Thư viện đang mở** ở đầu thanh sidebar bên trái để chuyển giữa `fastgeo`, `fastcalc.js`, `@fastgraph/core` và `faststats-js`.
- **Tìm kiếm API:** Gõ tên hàm, class, type hoặc từ khóa vào ô tìm kiếm ở sidebar; cây nhóm sẽ tự động mở các mục khớp.
- **Chạy thử & Chỉnh sửa trực tiếp:** Ở mục **4. Ví dụ minh họa**, bấm **Chỉnh sửa** để sửa code trực tiếp — mục **5. Kết quả thực thi trực tiếp** sẽ tự động chạy trong Web Worker và hiển thị kết quả ở các tab `SVG`, `Canvas`, `Data / JSON` hoặc `Codegen (TikZ/LaTeX)`.
