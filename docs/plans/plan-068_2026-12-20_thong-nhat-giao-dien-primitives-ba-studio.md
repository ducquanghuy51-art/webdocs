# Kế hoạch `plan-068`: Thống nhất 100% Giao diện `Components → Primitives` trên 3 Studio

- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4 · Hậu kiểm [rev-083](../reviews/rev-083_2026-12-20_hau-kiem-anh-chup-thuc-te-primitives-plan-068.md))
- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `@webdocs/studio-shell` · `slidekit-studio` · `mdx-book-studio` · `remotion-studio`
- **Tiền nhiệm (Trước đó):** [rev-082_2026-12-20_danh-gia-va-de-xuat-giao-dien-primitives-ba-studio.md](../reviews/rev-082_2026-12-20_danh-gia-va-de-xuat-giao-dien-primitives-ba-studio.md) · [plan-067](plan-067_2026-12-20_thong-nhat-giao-dien-domains-va-sua-variation-table-ba-studio.md) · [rev-081](../reviews/rev-081_2026-12-20_hau-kiem-anh-chup-thuc-te-domains-plan-067.md)
- **Kế nhiệm (Tiếp theo):** [rev-083](../reviews/rev-083_2026-12-20_hau-kiem-anh-chup-thuc-te-primitives-plan-068.md)

## 1. Mục tiêu & Quyết định đã duyệt

Dựa trên đánh giá trực quan [rev-082](../reviews/rev-082_2026-12-20_danh-gia-va-de-xuat-giao-dien-primitives-ba-studio.md) (ảnh `1440×900`) và xác nhận của chủ dự án:
1. **Chuẩn hóa thanh lọc `Primitives` 2 hàng gọn** trên cả 3 studio (Hàng 1: chip phân nhóm chức năng; Hàng 2: ô tìm kiếm nhanh + `Stage | Grid | List` + pill `Đồng bộ 100%` / `Đặc thù Studio`).
2. **Bỏ lọc ngầm `Dev`** khi bấm `Primitives` trên Remotion để số đếm sidebar khớp 100% với danh sách thực tế.
3. **Bổ sung tiêu đề & mô tả tiếng Việt riêng** cho từng Primitive ở cả Remotion (bỏ lặp `"Văn bản Khoa học, Chữ Động & Số liệu"`) và MDX-Book (bỏ câu chung chung `"Thành phần nguyên tử sách (Typography)."`), đồng thời chuẩn hóa nhãn badge và `syncNote` ở SlideKit.
4. **Đồng bộ breadcrumb viết hoa `Primitives`** (khớp `Domains`) và nới `max-width` đoạn cuối để không cắt sớm tên component (`Latex`, `BookRichMathText`).
5. **Nghiệm thu bằng 6 ảnh thực tế `1440×900`** (bao gồm chụp bù MDX-Book `Primitives` Gallery vì `step_57` trước đó chụp nhầm `Domains`).

## 2. Kế hoạch triển khai theo 4 giai đoạn

### Giai đoạn 1 — Chuẩn hóa `StudioFilterRibbon` / Breadcrumb trong `@webdocs/studio-shell` ✅
- [x] **1.1** Trong [studio-shell.css](../../js-interface-packages/studio-shell/src/styles/studio-shell.css): thu gọn nhẹ khoảng cách breadcrumb (`gap: 4px`, `font-size: 12px`) và `.ws-topbar-controls` (`gap: 6px`) để nới thêm không gian cho đoạn cuối `.ws-bc-current`, giảm cắt sớm tên component.
- [x] **1.2** Thêm `.ws-tier-filter-row:first-child` (`margin-top: 0; padding-top: 0; border-top: none;`) để loại bỏ khoảng trống/đường nét đứt thừa phía trên hàng `Phân loại đồng bộ:` khi không truyền `filterBar`.
- [x] **1.3** Build và chạy unit test `@webdocs/studio-shell` (**8/8 PASS**).

### Giai đoạn 2 — Chuẩn hóa `Primitives` trên **SlideKit** (`slidekit-studio`) ✅
- [x] **2.1** Trong [CatalogApp.tsx](../../js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx):
  - Bổ sung `StudioFilterRibbon` cho `componentSlot === 'primitives'` với chip phân nhóm động từ `PRIMITIVE_REGISTRY` (`Tất cả`, `Core`, `Data`, `Typography`, `Diagrams`, ...), ô tìm kiếm nhanh `Tìm tên Primitive...` và `Stage | Grid | List`.
  - Viết hoa đẹp nhãn `categoryLabel` (`core` → `Core`, `data` → `Data`, ...).
  - Rà lại `syncNote` (chỉ các mục `step|magic|signature|motion|transition` mới ghi `Step / Magic Move / Signature`, các mục còn lại ghi `"Thành phần nguyên tử mở rộng đặc thù của SlideKit."`).
  - Đổi breadcrumb từ `'primitives'` → `'Primitives'` (cùng các slot khác viết hoa đồng nhất).
  - `npx.cmd tsc --noEmit` tại `slidekit-studio`: **0 lỗi (PASS)**.

### Giai đoạn 3 — Chuẩn hóa `Primitives` trên **MDX-Book** (`mdx-book-studio`) & **Remotion** (`remotion-studio`) ✅
- [x] **3.1** **MDX-Book** ([BookStudioApp.tsx](../../js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx)):
  - Bổ sung tiêu đề & mô tả tiếng Việt riêng cho toàn bộ **18 Primitives** (thay cho lặp `BookRichMathText` + `"Thành phần nguyên tử sách (Typography)."`).
  - Bổ sung `StudioFilterRibbon` 2 hàng gọn cho `componentSlot === 'primitives'` (chip phân nhóm + ô tìm kiếm `Tìm tên Primitive...` + `Stage | Grid | List`).
  - Đồng bộ breadcrumb viết hoa tất cả slot (`Domains`, `Primitives`, `Layouts`, `Compute`, `Core`).
  - `npx.cmd tsc --noEmit` tại `mdx-book-studio`: **0 lỗi (PASS)**.
- [x] **3.2** **Remotion** ([App.tsx](../../js-interface-packages/remotion-studio/src/App.tsx)):
  - Bỏ lọc ngầm `Dev` khi hiển thị `Primitives` (`allPrims = SHOWCASE_ITEMS.filter(it => it.libraryId === 'primitives')`) để khớp 100% số đếm với nút quay lại `← Danh sách`.
  - Thay thanh lọc 3 dòng lặp sidebar bằng `StudioFilterRibbon` 2 hàng gọn (chip nhóm ngắn `Typography`, `Motion`, `Choreography`, `Diagrams`, `Code`, `Overlays`, `Surfaces` + ô tìm kiếm + `Stage | Grid | List`).
  - Đổi `title` từng thẻ sang `it.name` (hết lặp `"Văn bản Khoa học, Chữ Động & Số liệu"`) và rút gọn badge dài.
  - Đồng bộ breadcrumb viết hoa tất cả slot (`Domains`, `Primitives`, `Layouts`, `Compute`, `Core`).
  - `npx.cmd tsc --noEmit` tại `remotion-studio`: **0 lỗi (PASS)**.

### Giai đoạn 4 — Build, Kiểm định & Hậu kiểm 6 ảnh `1440×900` ✅
- [x] **4.1** Chạy `npm.cmd run verify:ecosystem:browser`: **16/16 PASS** (đủ 22 mục đối xứng tĩnh, 197/197 Remotion, 7/7 MDX-Book, 3 geometry/contrast gates).
- [x] **4.2** Chụp mới **6 ảnh thực tế** và mở trực tiếp bằng `read_file`: xác nhận `StudioFilterRibbon` 2 hàng gọn + tên thẻ riêng ở Remotion, badge `Core` + `syncNote` chuẩn ở SlideKit, tiêu đề & mô tả tiếng Việt riêng ở MDX-Book; ghi nhận trung thực 2 ảnh Gallery bị chụp lệch trang (`step_75`, `step_79`) và số đếm tĩnh `56`/`38` trên sidebar Remotion.
- [x] **4.3** Lưu báo cáo hậu kiểm [rev-083](../reviews/rev-083_2026-12-20_hau-kiem-anh-chup-thuc-te-primitives-plan-068.md), đánh dấu hoàn thành trong `plan-068` và đồng bộ [docs/plans/README.md](README.md).

## 3. Rủi ro & lưu ý

- Không tự ý thay đổi cấu trúc thư mục `src/lib/primitives/` hay hợp đồng `COMPUTE_VISUAL_CONTRACT v3` (đang được khóa bởi CI Mục 8 & Mục 18).
- Không commit / push.
- Luôn mở trực tiếp từng ảnh bằng `read_file` khi hậu kiểm, không tin thuần vào mô tả text.
