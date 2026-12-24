# Hướng dẫn Mở Ứng dụng FastDocs (Chế độ Mock) & Tài khoản Mẫu

Tài liệu này hướng dẫn cách cấu hình chế độ `mock`, khởi tạo dữ liệu mẫu để hiển thị đầy đủ sách/tài khoản, và thông tin đăng nhập (email & mật khẩu) cho từng tài khoản mẫu.

---

## 1. Yêu cầu môi trường & Cài đặt

- **Node.js** `22.18` trở lên (xem [README.md](../../../README.md)).
- Cài đặt dependencies cho `fastdocs`:
  ```powershell
  npm ci --prefix fastdocs
  ```
  *(Hoặc `npm install --prefix fastdocs` nếu cài mới.)*

---

## 2. Cấu hình chạy Mock & Khởi tạo dữ liệu mẫu

### Bước 1: Đảm bảo chế độ `mock`
- Mặc định, khi chưa có file `fastdocs/.env.local`, ứng dụng tự động dùng `DATA_BACKEND=mock` (xem [`fastdocs/src/lib/auth/config.ts`](../../src/lib/auth/config.ts)).
- Nếu bạn có file `fastdocs/.env.local`, hãy đảm bảo có cấu hình như trong [`fastdocs/.env.example`](../../.env.example):
  ```env
  DATA_BACKEND=mock
  CONTENT_SOURCE=local
  ```

### Bước 2: Khởi tạo dữ liệu mẫu (Bắt buộc nếu chưa có `.local-data/db.json`)
- Khi mới tải repo về, thư mục `fastdocs/.local-data/db.json` chưa tồn tại nên danh mục sách và tài khoản mẫu sẽ trống.
- Chạy lệnh sau từ thư mục gốc `d:\webdocs` để tạo dữ liệu mẫu:
  ```powershell
  npm run seed:mock --prefix fastdocs
  ```
  Lệnh này tạo file `fastdocs/.local-data/db.json` gồm:
  - 4 series chuyên khảo
  - 4 đầu sách (`book-01` *Lý thuyết Đồ thị ứng dụng trong Olympic* ở trạng thái `published`, và 3 sách `coming_soon`)
  - 2 combo, 4 gói giá, 1 đơn hàng mẫu (`FD7A9M2K`), 1 quyền đọc mẫu
  - 3 tài khoản mẫu (bên dưới)
- *(Tuỳ chọn)* Nếu muốn nạp thêm sách đã publish từ `mdx-book`:
  ```powershell
  npm run seed:mdx-books --prefix fastdocs
  ```

### Bước 3: Mở ứng dụng
- **Chỉ mở FastDocs** (từ `d:\webdocs`):
  ```powershell
  npm run dev --prefix fastdocs
  ```
  Truy cập: `http://localhost:3000/`
- **Mở cả FastDocs và trang xem trước `mdx-book`** (từ `d:\webdocs`):
  ```powershell
  npm run dev
  ```
  - FastDocs: `http://localhost:3000/`
  - MDX-Book Preview: `http://localhost:3100/`

---

## 3. Tài khoản mẫu & Mật khẩu (Chế độ `mock`)

Dữ liệu mẫu trong [`fastdocs/scripts/seed-mock.ts`](../../scripts/seed-mock.ts) gồm 3 tài khoản:

| ID | Email | Mật khẩu (Mock) | Họ tên | Vai trò (`role`) | Quyền / Dữ liệu có sẵn |
|---|---|---|---|---|---|
| `user-guest-000` | `guest@fastdocs.vn` | **Không yêu cầu** *(để trống hoặc nhập bất kỳ)* | Khách đọc thử | `user` | Tài khoản đọc thử mặc định trong seed data |
| `user-student-001` | `hocvien@fastdocs.vn` | **Không yêu cầu** *(để trống hoặc nhập bất kỳ)* | Nguyễn Minh Anh | `user` | Có sẵn đơn `FD7A9M2K` (đã xác nhận) và quyền đọc sách `book-01` (*Lý thuyết Đồ thị ứng dụng trong Olympic*) |
| `user-admin-001` | `admin@fastdocs.vn` | **Không yêu cầu** *(để trống hoặc nhập bất kỳ)* | Quản trị viên FastDocs | `admin` | Quyền quản trị, truy cập được `/admin` |

> [!NOTE]
> **Vì sao không có mật khẩu cố định ở chế độ `mock`?**
> Trong mã nguồn hiện tại ([`src/lib/auth/config.ts`](../../src/lib/auth/config.ts), [`src/app/api/auth/session-sync/route.ts`](../../src/app/api/auth/session-sync/route.ts) và [`src/components/auth/AuthForm.tsx`](../../src/components/auth/AuthForm.tsx)):
> - Đăng nhập giả ở chế độ `mock` (`DATA_BACKEND=mock` và `NODE_ENV !== "production"`) **không lưu và không kiểm tra mật khẩu**.
> - Trên form `/login`, trường mật khẩu đặt `required={!isMockMode}` nên bạn có thể **bỏ trống ô mật khẩu** (hoặc nhập bất kỳ chuỗi nào) — backend chỉ đối chiếu theo `email`.
> - Khi chuyển sang Supabase thật (`DATA_BACKEND=supabase`), mật khẩu sẽ do Supabase Auth quản lý theo tài khoản bạn tự đăng ký.

---

## 4. Hai cách đăng nhập nhanh khi kiểm thử

1. **Thanh `MOCK` nổi ở góc dưới bên phải màn hình (`MockRoleSwitcher`):**
   - **Khách:** Đăng xuất, xóa phiên hiện tại.
   - **Học viên:** Tự động đăng nhập ngay vào `hocvien@fastdocs.vn` (`user-student-001`).
   - **Admin:** Tự động đăng nhập ngay vào `admin@fastdocs.vn` (`user-admin-001`).
2. **Trang đăng nhập `/login` (`http://localhost:3000/login`):**
   - Nhập một trong các email mẫu ở bảng trên, **bỏ trống mật khẩu** (hoặc nhập bất kỳ) rồi bấm đăng nhập.
   - Bạn cũng có thể chuyển sang tab **Đăng ký** để tạo nhanh tài khoản `user` mới trong `.local-data/db.json` chỉ bằng email.
