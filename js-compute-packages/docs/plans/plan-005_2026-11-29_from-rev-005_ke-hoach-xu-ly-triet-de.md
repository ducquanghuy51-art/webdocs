# Kế hoạch Xử lý Triệt để Các Điểm Chưa Thống nhất Toàn Hệ sinh thái

Kế hoạch này giải quyết **100% các điểm lệch còn sót lại** đã được chỉ ra trong [rev-005_2026-11-29_ra-soat-vet-can-dong-bo.md](file:///d:/0.%20Web%20Development/rev-005_2026-11-29_ra-soat-vet-can-dong-bo.md), đưa cả 4 dự án con (`fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`) và thư mục gốc workspace (`d:\0. Web Development\`) về trạng thái **đồng bộ tuyệt đối từ gốc đến từng thư mục con**.

---

## 1. Mục tiêu Chuẩn hóa Tuyệt đối

1. **Thư mục gốc workspace gọn sạch:** Chỉ giữ `README.md`, `llms.txt`, `package.json`, `tsconfig.base.json`, `verify-structure.mjs`, `scripts/`, `docs-portal/`, `plans/` (chứa toàn bộ báo cáo/kế hoạch) và 4 dự án con.
2. **Mọi `examples/` có cùng bộ khung 4 thành phần:** `README.md`, `_shared/`, `apps/`, và các ví dụ đánh số từ `01-` trở đi (không còn `00-`, không còn dự án thiếu `apps/` hay `_shared/`).
3. **Mọi `tests/` thống nhất vị trí:** `tests/browser/` ở cấp 1 (không đặt lồng trong `tests/runtime/browser/`).
4. **Không có thư mục lồng trùng tên trong `src/`:** Xử lý triệt để `fastgeo.js/src/drivers/drivers/`.
5. **Mọi dự án đều có `scripts/` và không trùng lặp `.vitepress/` cục bộ:** Thêm `scripts/` cho `fastgraph.js`, bỏ `fastgraph.js/docs/.vitepress/` để dùng chung `docs-portal/`.

---

## 2. Lộ trình Thực thi Chi tiết (6 Nhiệm vụ)

### Nhiệm vụ 1: Xử lý lỗi lồng `src/drivers/drivers/` ở `fastgeo.js`
- **Hiện trạng:** `fastgeo.js/src/drivers/` đang chứa thư mục con `drivers/` (`src/drivers/drivers/`).
- **Hành động:**
  1. Quét toàn bộ import tham chiếu tới `./drivers/` hoặc `src/drivers/drivers/` trong `fastgeo.js/src/` và `fastgeo.js/tests/`.
  2. Đổi tên `fastgeo.js/src/drivers/drivers/` → `fastgeo.js/src/drivers/targets/` (chứa các target xuất SVG/Canvas/TikZ).
  3. Cập nhật toàn bộ đường dẫn import trong `src/drivers/*.js` và `tests/` (bao gồm regex kiểm tra trong `tests/runtime/e2e-olympiad-3d.test.js`).
- **Kiểm chứng:** `npm run lint`, `npm test`, `npm run build:examples`, `npm run verify:pkg` đều **PASS**.

---

### Nhiệm vụ 2: Thống nhất vị trí `tests/browser/` ở `fastcalc.js`
- **Hiện trạng:** `fastcalc.js` đặt Playwright tests tại `tests/runtime/browser/`, trong khi `faststat.js` đặt tại `tests/browser/`.
- **Hành động:**
  1. Di chuyển `fastcalc.js/tests/runtime/browser/` → `fastcalc.js/tests/browser/`.
  2. Cập nhật `testDir` trong `fastcalc.js/playwright.config.ts` từ `./tests/runtime/browser` → `./tests/browser`.
  3. Cập nhật đường dẫn import tương đối bên trong `tests/browser/drivers.spec.ts` (nếu có) và chạy `pnpm run lint` + `pnpm test`.

---

### Nhiệm vụ 3: Đồng bộ 100% cấu trúc `examples/` trên cả 4 dự án
Mọi dự án bắt buộc có đủ: `README.md`, `_shared/`, `apps/`, và `01-..0N-`.

1. **`fastcalc.js/examples/`:**
   - Đổi `00-node-scripts/` → `10-node-scripts/` (loại bỏ tiền tố `00-`, giữ nguyên `01-..09-` không làm gãy thứ tự hiện có).
   - Cập nhật `fastcalc.js/package.json` (`examples:quickstart`, `examples:themes`, `examples:calculus`, `examples:graphics`) và `fastcalc.js/docs/03-tutorials.md`.
2. **`fastgraph.js/examples/`:**
   - Tạo `fastgraph.js/examples/_shared/README.md` (chứa cấu hình/tiện ích dùng chung cho các ví dụ).
3. **`fastgeo.js/examples/`:**
   - Tạo `fastgeo.js/examples/apps/README.md` mô tả cách tích hợp `fastgeo` vào ứng dụng Vite/Next.js để đồng bộ cấu trúc thư mục với 3 dự án còn lại.

---

### Nhiệm vụ 4: Bổ sung `scripts/` cho `fastgraph.js` & Dọn `docs/.vitepress/`
1. **`fastgraph.js/scripts/`:**
   - Tạo `fastgraph.js/scripts/check-exports.mjs` (kiểm tra tính hợp lệ của `exports` trong `package.json` và `dist/`), đảm bảo 4/4 dự án đều có thư mục `scripts/` với tệp `.mjs` chuẩn `kebab-case`.
2. **`fastgraph.js/docs/.vitepress/`:**
   - Xóa `fastgraph.js/docs/.vitepress/` (vì đã có `docs-portal/.vitepress/config.mts` ở gốc quản lý chung cả 4 dự án) và bỏ các dòng `.vitepress/` thừa trong `fastgraph.js/.gitignore`.

---

### Nhiệm vụ 5: Dọn sạch Thư mục gốc Workspace (`d:\0. Web Development\`)
- **Hiện trạng:** Có 9 tệp `.md` báo cáo/kế hoạch nằm phẳng ở thư mục gốc.
- **Hành động:**
  1. Tạo `d:\0. Web Development\plans\` và di chuyển toàn bộ các file báo cáo/đánh giá/kế hoạch (`danh-gia-*.md`, `so-sanh-*.md`, `de-xuat-*.md`, `ke-hoach-*.md`, `plan-*.md`, `ra-soat-*.md`) vào `plans/`.
  2. Tạo `d:\0. Web Development\README.md` tổng quan hệ sinh thái `fast*.js` (liệt kê 4 dự án, lệnh `npm run verify:all`, `docs-portal/`, và `plans/`).

---

### Nhiệm vụ 6: Khóa chuẩn trong `verify-structure.mjs` & Nghiệm thu Toàn hệ thống
1. **Cập nhật [verify-structure.mjs](file:///d:/0.%20Web%20Development/verify-structure.mjs) bổ sung 5 luật mới:**
   - Cấm `src/drivers/drivers/` (không lồng thư mục trùng tên).
   - Bắt buộc `examples/` có đủ `README.md`, `_shared/`, `apps/`, và mọi thư mục đánh số phải từ `01-` trở lên (cấm `00-`).
   - Bắt buộc tồn tại `scripts/` với ít nhất 1 file `.mjs` ở cả 4 dự án.
   - Cấm `tests/runtime/browser/` (bắt buộc `tests/browser/` ở cấp 1 nếu có `playwright.config.ts`).
   - Cấm `docs/.vitepress/` cục bộ bên trong các dự án con.
2. **Nghiệm thu cuối cùng:**
   - Chạy `npm run verify:all` tại `d:\0. Web Development\` → **4/4 dự án PASS 100%**.
