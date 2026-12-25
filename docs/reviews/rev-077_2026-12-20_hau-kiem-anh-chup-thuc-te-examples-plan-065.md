# Hậu kiểm Bằng Ảnh Chụp Thực Tế (`1440×900`): Hoàn tất Thống nhất `Examples` (`StudioExamplesGallery`) trên 3 Studio (`plan-065`)

- **Ngày đánh giá:** 2026-12-20
- **Phương pháp:** Mở trực tiếp mục **`Examples`** ở độ phân giải **`1440×900`** trên cả 3 ứng dụng (`http://localhost:3100`, `:3101`, `:3102`), tự kiểm tra từng pixel trên 3 ảnh chụp thực tế **và** chạy toàn bộ cổng kiểm định hệ sinh thái `npm.cmd run verify:ecosystem:browser`.
- **Tiền nhiệm (Trước đó):** [plan-065](../plans/plan-065_2026-12-20_thong-nhat-giao-dien-examples-gallery-va-sua-loi-slidekit-mdxbook.md) · [rev-076](rev-076_2026-12-20_tu-danh-gia-anh-chup-thuc-te-examples-ba-studio.md) · [rev-075](rev-075_2026-12-20_hau-kiem-anh-chup-thuc-te-templates-plan-064.md)
- **Kế nhiệm (Tiếp theo):** *(Đã nghiệm thu cả CI `16/16` lẫn ảnh thật `1440×900`)*

---

## 1. Bảng Đối Chiếu Trước / Sau trên Ảnh Chụp Thực Tế (`1440×900`)

| Tiêu chí nhìn thấy | Trước `plan-065` (`rev-076`) | Sau `plan-065` (`rev-077`) | Trạng thái |
| :--- | :--- | :--- | :---: |
| **Mô hình điều hướng `Examples`** | Remotion & MDX-Book dạng lưới thẻ; **SlideKit nhảy thẳng vào split-screen player/code** | **Cả 3 app dùng chung 1 lưới 3 cột `StudioExamplesGallery`** (`Examples 97` / `Examples 5` / `Examples 7`) | ✅ PASS |
| **Header Breadcrumb** | **`SlideKit / Studio`** gãy 2 dòng; Remotion dài `& Bài giảng` | **1 dòng sắc nét ở cả 3 app:** `Remotion Studio / Examples` · `SlideKit Studio / Examples` · `MDX-Book Studio / Examples` | ✅ PASS |
| **Thanh lọc & Tìm kiếm** | Remotion 2 cụm chip lớn; SlideKit không có; MDX-Book không có | **Cùng 1 thanh đầu gọn:** ô `Tìm trong Examples...` + hàng chip lọc danh mục | ✅ PASS |
| **Nhãn legacy `THEME: CLASSIC`** | `MDX-Book` còn 5/7 thẻ in **`THEME: CLASSIC`** | **Đã xóa sạch hoàn toàn** → hiển thị chuẩn **`EDITORIAL`** (`5` sách), **`MODERN`** (`1`), **`BLUEPRINT`** (`1`) | ✅ PASS |
| **Layout `SlideKit` Chi tiết (Chia đôi)** | 4 tab Code Inspector gãy 2 dòng (`Đầu ra Runtime`); **2 thanh status bar chồng nhau** | 4 tab gọn 1 dòng (**`js-compute \| js-interface \| MDX \| Runtime`**); **1 thanh status bar duy nhất** | ✅ PASS |
| **Status bar dưới đáy (cả 3 app)** | SlideKit chồng đôi | **1 thanh status bar duy nhất, hiện trọn vẹn ở cả 3 app** | ✅ PASS |

## 2. Bằng Chứng Kiểm Chứng

- **Ảnh chụp thực tế sau khi sửa (`1440×900`):**
  - `Remotion Studio`: `step_42_shot_1.png`
  - `SlideKit Studio`: `step_46_shot_1.png`
  - `MDX-Book Studio`: `step_51_shot_1.png`
- **Cổng kiểm định toàn hệ sinh thái:** `npm.cmd run verify:ecosystem:browser` → **`✔ TOAN BO 16/16 CONG KIEM DINH HE SINH THAI PASS!`** (`exit code 0`, `4m14s`).
  - `@webdocs/studio-shell` (GĐ 1): `build` PASS, **6/6** tests PASS.
  - `slidekit-studio` (GĐ 2 & CI): `tsc` PASS, **127/127 PASS**, `verify:geometry` **PASS** (4 WCAG AA themes + 75 audit items), `vite build` **8.62s**.
  - `mdx-book-studio` (GĐ 3 & CI): `tsc` PASS, **5/5 files (7/7 tests) PASS**, `verify:geometry` **PASS** (4 WCAG AA themes + 86 audit items read/print), `vite build` **3.79s**.
  - `remotion-studio` (GĐ 3 & CI): `tsc` PASS, **22/22 files (197/197 tests) PASS**, `vite build` **10.66s**.

## 3. Ghi chú Tinh chỉnh Trong Quá Trình Nghiệm Thu

- Cập nhật 1 assertion cũ trong `remotion-studio/tests/app/studio-shell-integration.test.tsx` từ `'Danh mục Examples &amp; Bài giảng'` sang `data-studio-examples-gallery`.
