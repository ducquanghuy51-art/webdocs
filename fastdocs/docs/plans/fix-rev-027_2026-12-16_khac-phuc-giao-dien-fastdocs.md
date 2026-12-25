# Kế hoạch Sửa lỗi Giao diện `FastDocs` từ `rev-027` (`fix-rev-027`)

- **Ngày lập:** 2026-12-16
- **Trạng thái:** `Đã sửa & Kiểm chứng` *(62/62 test + `test:style` 109 file + `next build` exit code 0)*
- **Biên bản nguồn:** [rev-027](../../../docs/reviews/rev-027_2026-12-16_danh-gia-giao-dien-fastdocs-impeccable-ui-ux-pro-max.md)
- **Phạm vi:** `fastdocs/src/app/globals.css`, `fastdocs/src/app/(store)/page.tsx`, `fastdocs/src/components/store/StoreHeader.tsx`, `fastdocs/src/components/store/BookCard.tsx`, `fastdocs/src/components/reader/MdxReaderShell.tsx`
- **Lưu ý quy chuẩn:** Mọi chỉnh sửa phải tuân thủ tuyệt đối hệ token `Editorial Spark` (`docs/design/03-editorial-spark-governance.md`).

---

## 1. Bảng Ánh xạ 1-1 Phát hiện (`F1`–`F8`) → Tệp sửa → Kiểm chứng

| Mã | Mức độ | Tóm tắt Vấn đề | Tệp cần sửa | Giải pháp Triển khai | Cách Kiểm chứng | Trạng thái |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: |
| **`F1`** | `P1` | Nhãn kicker trên `Dark-Ink Combo Band` dùng `--store-accent` (`#9F2B20`) trên nền `#111520` (~2.55:1 < WCAG AA 4.5:1) | `src/app/globals.css`, `src/app/(store)/page.tsx` | Thêm token `--ink-band-accent: #E08B72` (tương phản > 6.5:1 trên `#111520`/`#07090E`) trong `globals.css` và áp dụng cho nhãn kicker ở `(store)/page.tsx#L228` | Kiểm tra contrast ratio `>= 4.5:1` trên cả Light & Dark mode | `Chưa sửa` |
| **`F2`** | `P1` | Thiếu `:focus-visible` ring đồng bộ cho điều hướng bàn phím | `src/app/globals.css`, `src/components/store/StoreHeader.tsx`, `src/components/store/BookCard.tsx` | Thêm `:focus-visible` rule toàn cục trong `globals.css` (`outline: 2px solid var(--store-secondary); outline-offset: 2px`) và trong `[data-book-theme]` (`--book-accent`) | Nhấn `Tab` duyệt toàn bộ Header, Hero, BookCard, Reader toolbar; mọi phần tử hiển thị vòng focus rõ | `Chưa sửa` |
| **`F3`** | `P1` | Dùng ký tự text thô `☰`/`✕` trong `StoreHeader`; nút `36px` (`A-`/`A+`/theme/chip) dưới chuẩn chạm `44px` | `src/components/store/StoreHeader.tsx`, `src/components/reader/MdxReaderShell.tsx`, `src/app/(store)/page.tsx` | Thay `☰`/`✕` bằng SVG icon nét mảnh (`strokeWidth={1.75}`, `aria-hidden="true"`); nâng `min-h-[36px]` lên `min-h-[44px]` (hoặc `min-w-[44px]`) trên chip series và bảng `"Aa"` mobile | Kiểm tra DOM không còn ký tự thô làm icon; đo bounding box các nút chạm `>= 44px` trên `375x812` | `Chưa sửa` |
| **`F4`** | `P1` | Lưới `grid-cols-2` trên mobile `375px` quá chật (`~163px/card`), cắt sớm tiêu đề serif | `src/app/(store)/page.tsx`, `src/components/store/BookCard.tsx` | Đổi lưới trang chủ sang `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4` và tinh chỉnh padding/font-size card trên `< 640px` | Mở viewport `375x812`, xác nhận tiêu đề sách đọc trọn vẹn, không tràn/cắt gắt | `Chưa sửa` |
| **`F5`** | `P2` | Thiếu `@media (prefers-reduced-motion: reduce)` và `backdrop-blur-sm` vô tác dụng trên nền đặc `StoreHeader` | `src/app/globals.css`, `src/components/store/StoreHeader.tsx` | Thêm block `@media (prefers-reduced-motion: reduce)` tắt transition/animation dài; dùng `color-mix(in srgb, var(--store-bg) 88%, transparent)` cho `StoreHeader` | Kiểm tra CSS compiled và hiệu ứng cuộn sticky header trên trình duyệt | `Chưa sửa` |
| **`F6`** | `P2` | Thanh đọc desktop 9 nút chưa phân nhóm; Mobile Drawer chưa bẫy focus & trả focus khi đóng | `src/components/reader/MdxReaderShell.tsx`, `src/components/store/StoreHeader.tsx` | Thêm vách ngăn nhóm trực quan trên thanh đọc desktop; bổ sung trả focus về nút mở menu khi đóng Mobile Drawer bằng `Escape` hoặc nút `Đóng` | Mở/đóng Mobile Drawer bằng bàn phím, kiểm tra focus quay lại đúng nút trigger | `Chưa sửa` |
| **`F7`** | `P2` | Tìm kiếm trong `MdxReaderShell` chưa rõ trạng thái rỗng khi 0 kết quả & thiếu phím tắt `/` | `src/components/reader/MdxReaderShell.tsx` | Hiển thị thông báo trạng thái rỗng rõ ràng khi `searched && results.length === 0`, kèm phím tắt `/` mở nhanh tìm kiếm (khi không gõ input) | Tìm từ khóa không tồn tại trong bài học, xác nhận hiện thông báo rõ ràng | `Chưa sửa` |
| **`F8`** | `P2` | Hardcode màu `#FFF9F2` ở nút active trong `MdxReaderShell` | `src/app/globals.css`, `src/components/reader/MdxReaderShell.tsx` | Khai báo `--book-on-accent: #FFF9F2` (và biến thể tương ứng cho `dem` nếu cần) trong `globals.css` và dùng `var(--book-on-accent)` | Kiểm tra cả 3 theme `giay`, `sepia`, `dem` không còn hex hardcode trong component | `Chưa sửa` |

---

## 2. Lộ trình Thực hiện Đề xuất (2 Đợt)

### Đợt 1 — Khắc phục Toàn bộ `P1` (`F1`–`F4`) ✅
- [x] **1.1.** Cập nhật token `--ink-band-accent`, `--book-on-accent` (đang chuẩn bị ở Đợt 2), và `:focus-visible` toàn cục trong [globals.css](file:///d:/webdocs/fastdocs/src/app/globals.css).
- [x] **1.2.** Cập nhật [(store)/page.tsx](file:///d:/webdocs/fastdocs/src/app/(store)/page.tsx) (`F1` màu kicker `--ink-band-accent` trên Dark-Ink Combo Band, `F3` chip series `min-h-[44px]`, `F4` lưới `grid-cols-1 sm:grid-cols-2 ...`).
- [x] **1.3.** Thay `☰`/`✕` bằng SVG icon trong [StoreHeader.tsx](file:///d:/webdocs/fastdocs/src/components/store/StoreHeader.tsx).
- [x] **1.4.** Nâng kích thước vùng chạm `min-h-[44px]` cho các nút điều khiển trong [MdxReaderShell.tsx](file:///d:/webdocs/fastdocs/src/components/reader/MdxReaderShell.tsx).
- [x] **1.5.** Kiểm chứng `npm.cmd run typecheck` (`tsc --noEmit`) và `npm.cmd run test` (`vitest run`: **11/11 test files, 62/62 tests PASS**).

### Đợt 2 — Hoàn thiện `P2` (`F5`–`F8`) & Nghiệm thu ✅
- [x] **2.1.** Bổ sung `@media (prefers-reduced-motion: reduce)` vào [globals.css](file:///d:/webdocs/fastdocs/src/app/globals.css) và nền bán trong suốt `color-mix(in srgb, var(--store-bg) 88%, transparent)` cho `backdrop-blur-sm` ở [StoreHeader.tsx](file:///d:/webdocs/fastdocs/src/components/store/StoreHeader.tsx).
- [x] **2.2.** Bổ sung trả focus về nút mở menu cho Mobile Drawer (`StoreHeader.tsx`), vách ngăn phân nhóm thanh đọc, phím tắt `/`, trạng thái rỗng tìm kiếm và thay `#FFF9F2` bằng token `--book-on-accent` trong [MdxReaderShell.tsx](file:///d:/webdocs/fastdocs/src/components/reader/MdxReaderShell.tsx).
- [x] **2.3.** Chạy kiểm chứng tự động:
  - `npm.cmd run typecheck` (`tsc --noEmit`): đạt (`exit code 0`).
  - `npm.cmd run test` (`vitest run`): **11/11 test files, 62/62 tests PASS**.
  - `npm.cmd run test:style`: **`[PASS] Editorial Spark Style Gate: 109 file sạch chuẩn, 19/19 token khớp`**.
  - `npm.cmd run build`: đã khắc phục xong lỗi `createContext` (theo `rev-028`) và đạt **`exit code 0`** (toàn bộ 46 route, `/read/[bookSlug]/[lessonSlug]` `82.7 kB` / `396 kB`).
