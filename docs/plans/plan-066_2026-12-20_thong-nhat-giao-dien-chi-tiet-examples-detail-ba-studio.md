# Kế hoạch: Thống nhất 100% Giao diện Chi tiết Bên Trong Mỗi Ví Dụ (`StudioExampleDetailView`) & Sửa Lỗi `MDX-Book` / `SlideKit` (`plan-066`)

- **Ngày lập:** 2026-12-20
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4)
- **Phạm vi:** `js-interface-packages/studio-shell`, `remotion-studio`, `slidekit-studio`, `mdx-book-studio`, và nghiệm thu bắt buộc bằng **ảnh chụp thực tế `1440×900`**.
- **Tiền nhiệm (Trước đó):** [rev-078](../reviews/rev-078_2026-12-20_danh-gia-va-de-xuat-giao-dien-chi-tiet-examples-ba-studio.md) · [rev-077](../reviews/rev-077_2026-12-20_hau-kiem-anh-chup-thuc-te-examples-plan-065.md) · [plan-065](plan-065_2026-12-20_thong-nhat-giao-dien-examples-gallery-va-sua-loi-slidekit-mdxbook.md)
- **Kế nhiệm (Tiếp theo):** [rev-079](../reviews/rev-079_2026-12-20_hau-kiem-anh-chup-thuc-te-examples-detail-plan-066.md)

---

## 1. Mục tiêu Cốt lõi

Thống nhất 100% giao diện **khi bấm vào bên trong từng ví dụ cụ thể** trên cả 3 studio (kết hợp tinh túy thanh điều hướng của **`Remotion`** + Code & Compute Inspector của **`SlideKit`** + khung đọc học thuật của **`MDX-Book`**):
1. **Header `StudioTopBar` chuẩn 1 dòng, 0 cắt cụt, 0 đè chữ:** `<Studio Name> / Examples / <Tên ngắn ellipsis>` (sửa dứt điểm `Exampl/sProbability...` ở `Remotion`, `MDX-Book St` ở `MDX-Book`, và breadcrumb cũ ở `SlideKit`).
2. **Dùng chung 1 component `StudioExampleDetailView` trong `@webdocs/studio-shell`:**
   - Thanh `sub-bar` 1 dòng: `[← Quay lại Gallery] | <Badge fast* / Specs> | [Preview] [Chia đôi] [Code] | [< >] [Sao chép]`.
   - Chế độ **`Chia đôi`** mặc định **chia ngang trái–phải (`grid-template-columns: minmax(0, 1.35fr) minmax(320px, 1fr)`)** để đọc được nhiều dòng code hơn, không bị cắt cụt.
   - Code & Compute Inspector 4 tab gọn 1 dòng: **`js-compute | js-interface | MDX | Runtime`** + ô tìm kiếm + đếm dòng + `Sao chép`.
3. **Sửa sạch toàn bộ lỗi nhìn thấy trên ảnh thật `1440×900`:**
   - `Remotion`: bỏ khối hero/mô tả ~280px trước Player để khung `16:9` hiện **trọn vẹn** trong `900px`.
   - `SlideKit`: bỏ header lồng thứ 2 gây lỗi `1 slide fastcalc...` **đè kín nút `Chia đôi`**; đổi bố cục `Chia đôi` sang **trái–phải**; đưa viên thuốc `< 01 / 01 · bước 0 / 2 >` ra **ngoài đáy khung slide**.
   - `MDX-Book`: sửa ngay nguyên nhân màn hình bài học **`limit-idea` bị trắng** ở `step_72` và lỗi **`HTTP 404`** ảnh bìa sách; đưa bài đọc vào chung **`StudioExampleDetailView`**.

---

## 2. Lộ trình Triển khai (4 Giai đoạn)

### Giai đoạn 1 — Xây dựng `StudioExampleDetailView` & Gia cố `StudioTopBar` (`@webdocs/studio-shell`)
- [x] **1.1. Định nghĩa `StudioExampleDetailViewProps`, `StudioExampleCodeTab`, `StudioExampleCodeSources` & `StudioExampleViewMode` trong `studio-shell/src/types.ts`.**
- [x] **1.2. Tạo `StudioExampleDetailView.tsx`, export từ `src/index.ts` & styles `.ws-exd-*` trong `studio-shell.css`:**
  - Thanh `sub-bar` 1 dòng không wrap (`← Quay lại Gallery`, badges `fast*`/specs, `[Preview] [Chia đôi] [Code]`, `< / >`, `Sao chép`).
  - Layout `Chia đôi` chia ngang **trái–phải** (`minmax(0, 1.32fr) minmax(320px, 1fr)`).
  - Code & Compute Inspector nền tối 4 tab **`js-compute | js-interface | MDX | Runtime`** 1 dòng, ô tìm kiếm trong mã, đếm dòng.
- [x] **1.3. Gia cố `StudioTopBar.tsx` / `.ws-breadcrumb` chống đè `Exampl/s...` và cắt `MDX-Book St`.**
- [x] **1.4. Kiểm chứng `@webdocs/studio-shell`:** `npm.cmd run build` (`BUILD_OK`) & `npm.cmd test` (**7/7 PASS**, đã thêm test SSR cho `StudioExampleDetailView`).

### Giai đoạn 2 — Tích hợp `StudioExampleDetailView` vào `Remotion Studio` & `SlideKit Studio`
- [x] **2.1. `Remotion Studio` (`src/App.tsx`):**
  - Bọc `FocusStageView` (`embedded`) bên trong **`StudioExampleDetailView`** khi `pillar === 'examples' && screen === 'detail'`.
  - Nối `codeSources` (`compute`, `interface`, `mdx`, `runtime`), `< / >`, `badges`, `metaText`, xóa bỏ khối hero ~280px trước Player.
  - Verify `tsc --noEmit` (`REMOTION_TSC_OK`) & `vite build` (**built in 15.11s**).
- [x] **2.2. `SlideKit Studio` (`CatalogApp.tsx`):**
  - Gỡ bỏ header lồng thứ 2 gây lỗi `1 slide fastcalc...` đè nút `Chia đôi`, bọc `<SlideDeck>` trực tiếp trong **`StudioExampleDetailView`** chia ngang **trái–phải**.
  - Nối `activeDeck.sources.computeTs`, `activeDeck.sources.interfaceTsx`, `activeDeckMdx.fullDocument`, `runtimeJson`, `< / >`, và nút `In / Xuất PDF` ở `stageFooter`.
  - Verify `tsc --noEmit` (`SLIDEKIT_TSC_OK`) & `vite build` (**built in 8.40s**).

### Giai đoạn 3 — Sửa Lỗi Màn Hình Trắng + `404` & Tích hợp `StudioExampleDetailView` vào `MDX-Book Studio`
- [x] **3.1. Khắc phục màn hình trắng khi nạp bài học (`limit-idea`) trong `BookStudioApp.tsx`:** bổ sung container flex cố định chiều cao cuộn độc lập (`height: calc(100vh - 114px)`) + hiển thị trạng thái loading rõ ràng khi `!activeBook` / `!activeLesson`.
- [x] **3.2. Bọc trình đọc sách/bài học (`BookPage` & `BookLessonView`) vào `StudioExampleDetailView`:**
  - Có đủ thanh `← Quay lại Gallery`, `← Mục lục sách`, chế độ **`[Preview] [Chia đôi] [Code]`** chia ngang **trái–phải** với Inspector 4 tab **`js-compute | js-interface | MDX | Runtime`**.
  - Verify `tsc --noEmit` (`MDXBOOK_TSC_OK`) & `vite build` (**built in 6.29s**).

### Giai đoạn 4 — `verify:ecosystem:browser` & Nghiệm Thu Bằng Ảnh Chụp Thực Tế (`1440×900`)
- [x] **4.1. Chạy `npm.cmd run verify:ecosystem:browser` (`16/16 PASS`, `5m30s`, exit code `0`).**
- [x] **4.2. Mở lại 1 ví dụ cụ thể bên trong cả 3 app ở `1440×900` và chụp ảnh thực tế:**
  - 0 đè/cắt chữ header (`Exampl/s...`, `MDX-Book St`), 0 đè nút `Chia đôi` ở `SlideKit`.
  - `Remotion` hiện trọn vẹn khung `16:9` + 7 pill slide; `SlideKit` chia ngang trái–phải đọc được nhiều dòng code; `MDX-Book` hiển thị đầy đủ bài học `CHƯƠNG I · Giới hạn hàm số`.
- [x] **4.3. Xuất hậu kiểm [rev-079](../reviews/rev-079_2026-12-20_hau-kiem-anh-chup-thuc-te-examples-detail-plan-066.md)**, đóng `plan-066` và đồng bộ [docs/plans/README.md](README.md).
