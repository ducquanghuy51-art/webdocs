# Tự đánh giá Thực tế bằng Ảnh Chụp Màn Hình (`1440×900`): Bất Đồng Bộ Nghiêm Trọng ở Mục `Examples` của 3 Studio (`rev-076`)

- **Ngày đánh giá:** 2026-12-20
- **Phương pháp:** Mở trực tiếp mục **`Examples`** ở độ phân giải **`1440×900`** trên cả 3 ứng dụng (`http://localhost:3100`, `:3101`, `:3102`), chụp ảnh màn hình thực tế và đối chiếu từng pixel.
- **Tiền nhiệm (Trước đó):** [rev-075](rev-075_2026-12-20_hau-kiem-anh-chup-thuc-te-templates-plan-064.md) · [plan-064](../plans/plan-064_2026-12-20_don-sach-double-shell-va-sua-vo-layout-templates-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-065](../plans/plan-065_2026-12-20_thong-nhat-giao-dien-examples-gallery-va-sua-loi-slidekit-mdxbook.md) *(Đã lập kế hoạch — chờ chỉ đạo triển khai GĐ 1)*

> **Kết luận thẳng thắn:** Đúng như chủ dự án nhận xét — **mục `Examples` trên 3 app hiện tại hoàn toàn là 3 giao diện rời rạc khác nhau** (Remotion: lưới 97 thẻ tối + filter ribbon lớn; SlideKit: nhảy thẳng vào split-screen player/code không có trang danh sách; MDX-Book: lưới 7 thẻ sách vẫn rò nhãn cũ **`THEME: CLASSIC`**).

---

## 1. Bảng Đối Chiếu Thực Tế từ 3 Ảnh Chụp (`1440×900`)

| Tiêu chí nhìn thấy | `Remotion Studio` (`:3100`) | `SlideKit Studio` (`:3101/?s=1`) | `MDX-Book Studio` (`:3102/#/`) |
| :--- | :--- | :--- | :--- |
| **Breadcrumb Header** | `Remotion Studio / Examples & Bài giảng` (1 dòng) | **Gãy 2 dòng:** `SlideKit / Studio` do `/ Examples / Tích phân Xác định trên Đường cong Chuẩn ...` quá dài; **mất nút Inspector** bên phải! | `MDX-Book Studio / Examples` (1 dòng) |
| **Kiểu trang `Examples`** | **Lưới thẻ 3 cột** (`Danh mục Examples & Bài giảng`, `97` mục) | **KHÔNG có trang lưới thẻ** — nhảy thẳng vào chế độ **`Chia đôi` (Player + Code Inspector)**! | **Lưới thẻ 3 cột** (`Thư viện Sách mẫu (7)`) |
| **Filter Ribbon** | 2 cụm chip lớn (`Tất cả cấp độ ...` + `Mọi tỷ lệ ...`) + 3 chế độ xem (`Lưới phẳng / Theo nhóm / Danh sách`) | **Không có filter ribbon**; thay bằng thanh Live Deck (`Tích p...`, `1 slide`, `fastcalc faststats lib`, `Chia đôi / Trình chiếu / Toàn bộ Code`, `PDF`, `Directional Slide`) | **Không có** filter ribbon lẫn view switcher |
| **Thiết kế Card** | Header xanh đen đặc + text tên component + thời lượng (`42s · 30fps`) + mô tả + badge (`16:9`, `Có helper` / `100% fast*`) | *(không có card)* | Box màu giấy nhạt + **nhãn legacy `THEME: CLASSIC`** (5/7 card!), `THEME: MODERN`, `THEME: BLUEPRINT` + `Mở đọc →` |
| **Lỗi layout / clipping** | Console còn `ThumbnailErrorBoundary: No video config found` | **Nhiều lỗi nặng:** header gãy 2 dòng, dropdown cắt `Tích p...`, tab Code Inspector gãy 2 dòng (`Đầu ra Runtime` rớt dòng dưới), code bị cắt ngang + thanh cuộn ngang, footer code cắt `faststa...`, **2 thanh status bar chồng nhau ở đáy** | **2 thanh cuộn dọc** lồng nhau ở mép phải ngoài cùng |

---

## 2. Nguyên Nhân Gốc

1. **Chưa có component `StudioExamplesGallery` dùng chung trong `@webdocs/studio-shell`:** `plan-057`..`plan-064` tập trung đồng bộ `Components` và `Templates`, nhưng **bỏ ngỏ hoàn toàn `Examples`** nên mỗi studio giữ nguyên trang cũ của riêng mình.
2. **Sai lệch mô hình điều hướng (Gallery vs Detail):** `Remotion` & `MDX-Book` dùng `Examples → Gallery (lưới thẻ) → bấm thẻ mới vào Chi tiết/Reader`, còn `SlideKit` bỏ luôn trang Gallery và mở thẳng `/?s=1`.
3. **Dữ liệu cũ chưa quét sạch:** `MDX-Book` vẫn in `THEME: CLASSIC` trên 5/7 thẻ sách dù `classic` đã bị thay bằng `editorial`.

---

## 3. Đề Xuất Giao Diện `Examples` Thống Nhất 100% (Chờ Duyệt để Lập `plan-065`)

**Nguyên tắc: "Cùng 1 Trang Lưới Thẻ (`StudioExamplesGallery`) + Cùng 1 Màn Hình Chi Tiết"**

1. **Header (`StudioTopBar`) chuẩn 100% trên cả 3 app:**
   - Ở trang danh sách: `<Studio Name> / Examples` (cố định **2 tầng**, **1 dòng**, `whitespace-nowrap` cho tên studio → chấm dứt lỗi gãy `SlideKit / Studio`).
   - Ở trang chi tiết: `<Studio Name> / Examples / <Tên bài ngắn>` (ellipsis an toàn, **không** gãy 2 dòng).
2. **Trang danh sách `Examples` dùng chung 1 layout lưới 3 cột ở cả 3 app:**
   - **Cùng 1 thanh lọc gọn 1 dòng:** `[ Tìm kiếm ]` · chip lọc `Tất cả | fast* | ...` · đếm tổng số mục (`97` / `5` / `7`).
   - **Cùng 1 mẫu thẻ (`StudioExampleCard`):**
     - Phần đầu thẻ: badge medium (`Video` / `Deck` / `Book`) + nhãn theme **chuẩn hóa** (`EDITORIAL` thay vì `CLASSIC`!) + thông số ngắn (`42s · 30fps` / `1 slide` / `2 chương · 3 bài`).
     - Tiêu đề + mô tả ngắn 2 dòng + tags gói `fast*` (`fastcalc`, `faststats`, ...) + nút/hành động **`Mở xem →`**.
   - **`SlideKit Studio`:** thêm trang lưới **5 Live Decks** làm màn hình mặc định của `Examples` (bấm vào 1 deck mới mở `Chia đôi` player/code); **cấm** nhảy thẳng vào `/?s=1`.
3. **Sửa sạch các lỗi layout đang thấy:**
   - **`SlideKit`:** gộp/thu gọn thanh trạng thái deck để không bị **2 thanh status bar chồng nhau**, sửa 4 tab Code Inspector (`js-compute | js-interface | MDX | Runtime`) nằm gọn **1 dòng**, bỏ cắt `Tích p...` / `faststa...`.
   - **`MDX-Book`:** sửa **2 thanh cuộn dọc lồng nhau**, đổi nhãn **`THEME: CLASSIC` → `THEME: EDITORIAL`**.
   - **`Remotion`:** thu gọn Filter Ribbon xuống 1 dòng sạch hơn và thống nhất tiêu đề `Examples` (bỏ `& Bài giảng` dài dòng).
4. **Nghiệm thu bằng ảnh chụp thực tế `1440×900` cả 3 app** (cả trang Gallery lẫn trang Chi tiết).
