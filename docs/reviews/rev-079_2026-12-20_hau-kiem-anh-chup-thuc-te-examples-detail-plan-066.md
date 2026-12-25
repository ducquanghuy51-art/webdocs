# Hậu kiểm Bằng Ảnh Chụp Thực Tế (`1440×900`): Hoàn tất Thống nhất Chi tiết Bên Trong Mỗi Ví Dụ (`StudioExampleDetailView`) (`plan-066`)

- **Ngày đánh giá:** 2026-12-20
- **Phương pháp:** Mở thực tế **1 ví dụ cụ thể bên trong** mỗi studio ở **`1440×900`** (`Remotion`: `ProbabilityStatisticsPresentation`; `SlideKit`: `Tích phân Xác định trên Đường cong Chuẩn Gauss`; `MDX-Book`: `Giải tích nhập môn → limit-idea`), tự kiểm tra từng pixel trên ảnh chụp thật **và** chạy toàn bộ cổng kiểm định `npm.cmd run verify:ecosystem:browser`.
- **Tiền nhiệm (Trước đó):** [plan-066](../plans/plan-066_2026-12-20_thong-nhat-giao-dien-chi-tiet-examples-detail-ba-studio.md) · [rev-078](rev-078_2026-12-20_danh-gia-va-de-xuat-giao-dien-chi-tiet-examples-ba-studio.md) · [rev-077](rev-077_2026-12-20_hau-kiem-anh-chup-thuc-te-examples-plan-065.md)
- **Kế nhiệm (Tiếp theo):** *(Đã nghiệm thu cả CI `16/16` lẫn ảnh thật `1440×900` cho cả 3 trụ cột giao diện: `Templates`, `Examples Gallery`, và `Examples Detail`)*

---

## 1. Bảng Đối Chiếu Trước / Sau trên Ảnh Chụp Thực Tế (`1440×900`)

| Tiêu chí nhìn thấy | Trước `plan-066` (`rev-078`) | Sau `plan-066` (`rev-079`) | Trạng thái |
| :--- | :--- | :--- | :---: |
| **Header Breadcrumb** | `Remotion` đè chữ `Exampl/sProbability...`; `SlideKit` cũ thiếu tên deck; `MDX-Book` cắt cụt **`MDX-Book St`** | **Sắc nét 1 dòng ở cả 3 app:** `Remotion Studio / Examples / ProbabilityStatistic...` · `SlideKit Studio / Examples / Tích phân Xác định...` · `MDX-Book Studio / Examples / Giải tích nhập môn (B...` | ✅ PASS |
| **Thanh `sub-bar` dùng chung** | 3 kiểu hoàn toàn khác nhau; `SlideKit` **đè kín nút `Chia đôi`** và nửa nút `Trình chiếu` | **`StudioExampleDetailView` chuẩn 1 dòng ở cả 3 app:** `← Quay lại Gallery` · badges · **`Preview \| Chia đôi \| Code`** · `< / >` · `Sao chép` (**0 chồng đè**) | ✅ PASS |
| **Layout `Chia đôi` (`Preview` + `Code`)** | `Remotion` chôn Inspector dưới đáy; `SlideKit` xếp chồng dọc (chỉ thấy ~7 dòng code); `MDX-Book` không có Inspector | **Chia ngang trái–phải đồng bộ 100%** trên cả 3 app: trái là sân khấu **Preview** trọn vẹn, phải là **Code & Compute Inspector** 4 tab **`js-compute \| js-interface \| MDX \| Runtime`** (ô tìm trong mã + đếm dòng) | ✅ PASS |
| **`Remotion` Player `16:9`** | Hero ~280px đẩy nửa dưới khung video ra khỏi `900px` | Hiện **trọn vẹn khung `16:9` Histogram** + `Replay` + đủ **7 pill slide** (`1. Giới thiệu`..`7. Hồi quy OLS`) | ✅ PASS |
| **`MDX-Book` Bài học (`limit-idea`)** | Màn hình bị **trắng/trống** dưới thanh điều hướng | Hiển thị sắc nét **`CHƯƠNG I · Giới hạn hàm số · Khái niệm tiến tới vô cùng nhỏ`** (`TRANG SÁCH`, `MỤC LỤC +`, `TÙY CHỌN ĐỌC +`, `Khung: WEB · Ruột: editorial · Giấy: paper`, `Theo sách gốc`) | ✅ PASS |
| **Status Bar dưới đáy** | Đều hiển thị | **1 thanh status bar duy nhất hiện đầy đủ trên cả 3 app** | ✅ PASS |

## 2. Bằng Chứng Kiểm Chứng

- **Ảnh chụp thực tế sau khi sửa (`1440×900`):**
  - `Remotion Studio`: `step_84_shot_1.png`
  - `SlideKit Studio`: `step_88_shot_1.png`
  - `MDX-Book Studio`: `step_88_shot_2.png`
- **Cổng kiểm định toàn hệ sinh thái:** `npm.cmd run verify:ecosystem:browser` → **`✔ TOAN BO 16/16 CONG KIEM DINH HE SINH THAI PASS!`** (`exit code 0`, `5m30s`).
  - `@webdocs/studio-shell` (GĐ 1): `build` PASS, **7/7** tests PASS.
  - `remotion-studio` (GĐ 2 & CI): `tsc` PASS, **22/22 files (197/197 tests) PASS**, `vite build` **15.11s**.
  - `slidekit-studio` (GĐ 2 & CI): `tsc` PASS, **127/127 PASS**, `verify:geometry` **PASS** (4 WCAG AA themes + 75 audit items), `vite build` **8.40s**.
  - `mdx-book-studio` (GĐ 3 & CI): `tsc` PASS, **5/5 files (7/7 tests) PASS**, `verify:geometry` **PASS** (4 WCAG AA themes + 86 audit items read/print), `vite build` **6.29s**.

## 3. Ghi chú Nhỏ (Không Chặn Nghiệm Thu)

- `SlideKit` ở `step_88_shot_1.png` có viên thuốc điều hướng nhỏ `< 01 / 01 · bước 0/2 >` nằm ở vùng đen letterbox dưới khung slide hơi tối — có thể chỉnh sáng lên nếu chủ dự án muốn tinh chỉnh thẩm mỹ thêm.
- Ở khung code bên phải (chế độ `Chia đôi`), các dòng code dài vẫn cuộn ngang độc lập bằng thanh scrollbar trong khung code (đúng kỳ vọng cho monospace code block).
