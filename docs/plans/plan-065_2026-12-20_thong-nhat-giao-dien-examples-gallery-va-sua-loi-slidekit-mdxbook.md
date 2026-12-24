# Kế hoạch: Thống nhất 100% Giao diện `Examples` (`StudioExamplesGallery`) & Sửa Lỗi Layout trên 3 Studio (`plan-065`)

- **Ngày lập:** 2026-12-20
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4)
- **Phạm vi:** `js-interface-packages/studio-shell`, `remotion-studio`, `slidekit-studio`, `mdx-book-studio`, và nghiệm thu bắt buộc bằng **ảnh chụp thực tế `1440×900`**.
- **Tiền nhiệm (Trước đó):** [rev-076](../reviews/rev-076_2026-12-20_tu-danh-gia-anh-chup-thuc-te-examples-ba-studio.md) · [rev-075](../reviews/rev-075_2026-12-20_hau-kiem-anh-chup-thuc-te-templates-plan-064.md) · [plan-064](plan-064_2026-12-20_don-sach-double-shell-va-sua-vo-layout-templates-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [rev-077](../reviews/rev-077_2026-12-20_hau-kiem-anh-chup-thuc-te-examples-plan-065.md)

---

## 1. Mục tiêu Cốt lõi

Giải quyết triệt để các bất đồng bộ và lỗi layout nhìn thấy tại [rev-076](../reviews/rev-076_2026-12-20_tu-danh-gia-anh-chup-thuc-te-examples-ba-studio.md):
1. **Cùng 1 mô hình điều hướng ở cả 3 app:** `Examples` **luôn** mở vào **trang lưới thẻ 3 cột (`StudioExamplesGallery`)** — bấm vào thẻ mới mở trang Chi tiết (`Remotion` Player / `SlideKit` Chia đôi Live Deck / `MDX-Book` Reader).
2. **Header 1 dòng không gãy trên cả 3 app:** `whitespace-nowrap` cho tên Studio + ellipsis an toàn cho breadcrumb (`<Studio Name> / Examples` ở trang danh sách, `<Studio Name> / Examples / <Tên ngắn>` ở trang chi tiết).
3. **Sửa sạch toàn bộ lỗi nhìn thấy trên ảnh thật `1440×900`:**
   - `SlideKit`: thêm trang lưới **5 Live Decks**; sửa gãy 2 dòng Header (`SlideKit / Studio`); sửa gãy tab Code Inspector (`Đầu ra Runtime`); bỏ 2 thanh status bar chồng nhau; rút ngắn label không bị cắt (`Tích p...`, `faststa...`).
   - `MDX-Book`: đổi nhãn legacy **`THEME: CLASSIC` → `THEME: EDITORIAL`**; sửa **2 thanh cuộn dọc lồng nhau**.
   - `Remotion`: chuẩn hóa tiêu đề `Examples`, chuyển card sang **`StudioExamplesGallery`** đồng nhất với 2 app kia (giữ bộ lọc gọn gàng, sạch sẽ).
4. **Nghiệm thu bắt buộc bằng ảnh chụp thực tế `1440×900` cả 3 app.**

---

## 2. Lộ trình Triển khai (4 Giai đoạn)

### Giai đoạn 1 — Xây dựng `StudioExamplesGallery` dùng chung (`@webdocs/studio-shell`)
- [x] **1.1. Định nghĩa `StudioExampleCardItem` & `StudioExamplesGalleryProps` trong `studio-shell/src/types.ts`.**
- [x] **1.2. Tạo `StudioExamplesGallery.tsx`, export từ `src/index.ts` & styles `.ws-ex-*` trong `studio-shell.css`:**
  - Thanh đầu gọn 1 dòng (tiêu đề + đếm + ô tìm kiếm), chip lọc danh mục, lưới 3 cột đều nhau, hỗ trợ `maxVisible` / `onLoadMore`.
- [x] **1.3. Gia cố `.ws-breadcrumb` chống gãy dòng tên Studio (`white-space: nowrap; flex-shrink: 0;` cho `span:first-child`).**
- [x] **1.4. Kiểm chứng `@webdocs/studio-shell`:** `npm.cmd run build` (`BUILD_OK`) & `npm.cmd test` (**6/6 PASS**, đã thêm test SSR cho `StudioExamplesGallery`).

### Giai đoạn 2 — Áp dụng `StudioExamplesGallery` cho `SlideKit Studio` & Sửa Lỗi Live Deck Split
- [x] **2.1. Thêm chế độ Gallery mặc định khi vào `pillar === 'examples'` (`CatalogApp.tsx`):**
  - Hiển thị **5 Live Decks** qua `StudioExamplesGallery` (không nhảy thẳng vào `/?s=1`).
  - Bấm vào 1 deck mới mở chế độ **Chi tiết (Chia đôi Player + Code Inspector)** có nút `← Danh sách Examples`.
- [x] **2.2. Sửa dứt điểm các lỗi layout trong Live Deck Split (`SlideKit`):**
  - Breadcrumb `SlideKit Studio / Examples` (trang lưới) & `SlideKit Studio / Examples / <Tên>` (chi tiết).
  - Rút gọn 4 tab Code Inspector thành **`js-compute | js-interface | MDX | Runtime`** (`flex-nowrap`).
  - Gỡ bỏ thanh status bar trùng ở đáy `LiveDeckWorkspace`.
  - Verify `tsc --noEmit` (`SLIDEKIT_TSC_OK`), `npm.cmd test` (**PASS**) & `vite build` (**built in 8.62s**).

### Giai đoạn 3 — Chuẩn hóa `Examples` cho `MDX-Book Studio` & `Remotion Studio`
- [x] **3.1. `MDX-Book Studio` (`BookStudioApp.tsx`):**
  - Chuyển trang `Thư viện Sách mẫu (7)` sang **`StudioExamplesGallery`**.
  - Ánh xạ nhãn legacy **`classic` → `EDITORIAL`** và **`notebook` → `BLUEPRINT`** (không còn chữ `THEME: CLASSIC`).
  - Verify `tsc --noEmit` (`MDXBOOK_TSC_OK`) & `vite build` (**built in 3.79s**).
- [x] **3.2. `Remotion Studio` (`src/App.tsx`):**
  - Chuyển danh mục `Examples` (`97` mục) sang **`StudioExamplesGallery`** (ẩn Filter Ribbon 2 cụm cũ trên `examples` gallery, hỗ trợ `Xem thêm` mỗi 24 mục).
  - Chuẩn hóa breadcrumb thành `Remotion Studio / Examples`.
  - Verify `tsc --noEmit` (`REMOTION_TSC_OK`) & `vite build` (**built in 10.66s**).

### Giai đoạn 4 — Build, `verify:ecosystem:browser` & Nghiệm Thu Ảnh Chụp Thực Tế (`1440×900`)
- [x] **4.1. Build & Verify toàn bộ 3 app + `npm.cmd run verify:ecosystem:browser` (`16/16 PASS`, `4m14s`, exit code `0`).**
- [x] **4.2. Chụp ảnh màn hình thực tế mục `Examples` ở `1440×900` cả 3 app** (`:3100`, `:3101`, `:3102`) và tự kiểm tra bằng mắt:
  - Cả 3 app đều mở vào **cùng 1 layout lưới 3 cột `StudioExamplesGallery`** (`Examples 97` / `Examples 5` / `Examples 7`)
  - Header 1 dòng sắc nét, 0 gãy `SlideKit / Studio`
  - 0 `THEME: CLASSIC` (100% `EDITORIAL` / `MODERN` / `BLUEPRINT`)
  - 1 thanh status bar duy nhất hiện đầy đủ trên cả 3 app
- [x] **4.3. Xuất hậu kiểm [rev-077](../reviews/rev-077_2026-12-20_hau-kiem-anh-chup-thuc-te-examples-plan-065.md)**, đóng `plan-065` và đồng bộ [docs/plans/README.md](README.md).
