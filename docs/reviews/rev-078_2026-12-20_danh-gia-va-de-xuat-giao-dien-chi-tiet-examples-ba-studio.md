# Đánh giá Thực tế & Đề xuất Chuẩn hóa 100%: Giao diện Chi tiết Bên Trong Mỗi Ví Dụ (`Examples Detail`) trên 3 Studio (`rev-078`)

- **Ngày đánh giá:** 2026-12-20
- **Phương pháp:** Mở thực tế **1 ví dụ cụ thể bên trong** mỗi studio ở **`1440×900`** (`Remotion`: `ProbabilityStatisticsPresentation`; `SlideKit`: `Tích phân Xác định trên Đường cong Chuẩn Gauss`; `MDX-Book`: `Giải tích nhập môn → limit-idea`), kiểm tra trực tiếp từng pixel trên 3 ảnh chụp màn hình thật.
- **Tiền nhiệm (Trước đó):** [rev-077](rev-077_2026-12-20_hau-kiem-anh-chup-thuc-te-examples-plan-065.md) · [plan-065](../plans/plan-065_2026-12-20_thong-nhat-giao-dien-examples-gallery-va-sua-loi-slidekit-mdxbook.md)
- **Kế nhiệm (Tiếp theo):** [plan-066](../plans/plan-066_2026-12-20_thong-nhat-giao-dien-chi-tiet-examples-detail-ba-studio.md) *(Đã duyệt thiết kế — chờ chỉ đạo triển khai GĐ 1)*

> **Kết luận thẳng thắn:** Dù **trang lưới `Examples` (`StudioExamplesGallery`)** đã đồng bộ đẹp sau `plan-065`, **khi bấm vào bên trong từng ví dụ cụ thể**, cả 3 studio vẫn là **3 giao diện hoàn toàn khác nhau** và đều có **lỗi nghiêm trọng nhìn thấy bằng mắt**.

---

## 1. Bảng Đối Chiếu Thực Tế từ 3 Ảnh Chụp (`1440×900`)

| Tiêu chí nhìn thấy | `Remotion Studio` (`step_64`) | `SlideKit Studio` (`step_70`) | `MDX-Book Studio` (`step_72`) |
| :--- | :--- | :--- | :--- |
| **Header Breadcrumb** | **Đè chữ & cắt:** `Remotion Studio / Exampl/sProbabilityStatisticsP...` | **Cũ/không cập nhật:** vẫn chỉ hiện `SlideKit Studio / Examples` | **Cắt cụt nghiêm trọng:** chỉ còn **`MDX-Book St`**! |
| **Thanh điều hướng con** | **Tốt nhất:** `← Quay lại Gallery` · breadcrumb · `< / >` · **`Copy Usage`** | Sơ sài: chỉ có 1 nút `← Danh sách Examples` rồi **lồng thêm 1 header bị đè chữ!** | Có `← Thư viện 7 bộ sách` + `← Trang mục lục sách` (thiếu `< / >`, thiếu `Copy Usage`) |
| **Lỗi chồng đè / trắng màn** | Khối title + mô tả quá cao (~280px) → **đẩy nửa dưới khung video ra ngoài `900px`** | **Nặng nhất:** cụm `1 slide fastcalc faststats lib` **đè kín nút `Chia đôi`** và nửa nút `Trình chiếu` (`...h chiếu`)! | **Nghiêm trọng:** ảnh chụp cho thấy vùng nội dung bài học **bị trắng/trống** bên dưới thanh điều hướng (kèm lỗi `404` ảnh bìa sách khi vào `#/books/calculus-intro`)! |
| **Khung Preview + Code** | Chỉ hiện Player; **Inspector/Code bị chôn tít dưới đáy** | **Inspector Code tốt nhất hệ sinh thái** (`js-compute \| js-interface \| MDX \| Runtime`, `Sao chép`, `Mở MDX Compiler`, search, `58 dòng`), nhưng **xếp chồng dọc** nên chỉ thấy ~7 dòng code! | **Không có** tab `js-compute / js-interface / MDX / Runtime` ở màn hình đọc bài |
| **Thanh điều khiển slide/bước** | Nút `</> Code & Props` + `Replay` ở trên player | Viên thuốc đen `< 01 / 01 · bước 0 / 2 >` **trôi đè mờ lên đáy slide** (tương phản kém) | *(Chưa thấy do màn hình trắng ở `step_72`)* |

---

## 2. Điểm Mạnh Cần Giữ & Kết Hợp từ Mỗi Studio

| Studio | Điểm mạnh xuất sắc nhất nên đưa vào chuẩn chung |
| :--- | :--- |
| **`Remotion Studio`** | Thanh điều hướng con **`← Quay lại Gallery` · `< / >` · `Copy Usage`**, metadata rõ nguồn file & gói `fast*`. |
| **`SlideKit Studio`** | **Code & Compute Inspector** chuyên nghiệp: 4 tab **`js-compute \| js-interface \| MDX \| Runtime`**, tìm kiếm trong mã, đếm dòng, `Sao chép`, tags gói `fast*`. |
| **`MDX-Book Studio`** | Cấu trúc điều hướng **2 cấp rõ ràng** (`← Thư viện` / `← Mục lục sách`) + thanh tùy chọn đọc/in A4 và khung chữ sách học thuật. |

---

## 3. Đề Xuất Kiến Trúc Chung: **`StudioExampleDetailView`** (Chuẩn hóa 100% ở Cả 3 Studio)

```mermaid
flowchart TB
  TOP["1. StudioTopBar (Chuẩn 1 dòng, KHÔNG cắt/đè chữ)\n<Studio Name> / Examples / <Tên ngắn ellipsis>"]
  SUB["2. Thanh điều khiển con dùng chung (Lấy tinh túy Remotion)\n[← Quay lại Gallery]  |  <Badge fast* / Specs>  |  [Preview] [Chia đôi] [Code]  |  [< >]  [Sao chép]"]
  subgraph BODY["3. Vùng Nội Dung Chính — Vừa khít 100% màn hình 1440×900"]
    direction LR
    STAGE["Trái / Chính: Sân khấu Preview\n• Remotion: Video Player 16:9\n• SlideKit: Slide Deck 16:9\n• MDX-Book: Trang Sách Học Thuật\n(Thanh Replay / Bước / Bài trước-sau đặt NGOÀI đáy khung, KHÔNG trôi đè!)"]
    CODE["Phải (khi ở Chia đôi / Code): Code & Compute Inspector\n(Lấy tinh túy SlideKit)\nTabs 1 dòng: [js-compute] [js-interface] [MDX] [Runtime]\n+ Tìm trong mã · Đếm dòng · Sao chép"]
  end
  FOOT["4. 1 Status Bar duy nhất ở đáy"]
  TOP --> SUB --> BODY --> FOOT
```

### Quy chuẩn bắt buộc để khóa dứt điểm mọi lỗi đã thấy
1. **Header `StudioTopBar` chống cắt & chống đè chữ:**
   - Rút gọn tên studio (`flex-shrink: 0; white-space: nowrap;`) và đặt `max-width` + `text-overflow: ellipsis` cho phần tử cuối của breadcrumb → chấm dứt vĩnh viễn lỗi `MDX-Book St` và `Exampl/sProbability...`.
   - `SlideKit`: cập nhật breadcrumb động thành `SlideKit Studio / Examples / <Tên deck ngắn>`.
2. **Dùng chung 1 thanh `sub-bar` duy nhất (`StudioExampleDetailView`):**
   - **Bỏ hoàn toàn** khối hero/title khổng lồ ~280px phía trên Player của `Remotion` → khung `16:9` hiện **trọn vẹn 100%** trong `1440×900`!
   - **Bỏ hoàn toàn** header lồng thứ 2 của `SlideKit` → chấm dứt lỗi `1 slide fastcalc...` **đè kín nút `Chia đôi`**.
   - **Chuyển viên thuốc điều khiển** `< 01 / 01 · bước 0 / 2 >` ra **dưới đáy ngoài khung slide** (nền sáng, tương phản rõ).
3. **Sửa dứt điểm lỗi ở `MDX-Book Studio`:**
   - Kiểm tra & sửa ngay nguyên nhân màn hình bài học **`limit-idea` bị trắng** ở `step_72` và lỗi `HTTP 404` ảnh bìa `d8d5b870881b94c8299478a39c575699.png`.
   - Đưa bài đọc sách vào chung **`StudioExampleDetailView`** để có đủ thanh `← Quay lại Gallery` + **`[Preview] [Chia đôi] [Code]`** + Inspector `js-compute / js-interface / MDX / Runtime` giống hệt 2 studio kia.
4. **Kiểm chứng bắt buộc bằng ảnh chụp thực tế `1440×900` cả 3 app** (và đảm bảo **cả 3 đều có nội dung thật hiển thị đầy đủ**, không blank frame!).

---

## 4. Điểm cần Chủ dự án xác nhận trước khi lập `plan-066`

1. Chế độ mở mặc định khi bấm vào 1 ví dụ: **`Preview`** (rộng thoáng cho video/slide/sách) hay **`Chia đôi`** (trái Preview, phải Code Inspector)?
2. Bố cục `Chia đôi` ở `SlideKit`: đồng ý đổi từ **xếp chồng dọc** sang **chia ngang trái–phải** (để đọc được nhiều dòng code hơn, không bị cắt)?
