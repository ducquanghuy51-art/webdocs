# Đánh giá Giao diện `FastDocs` theo Chuẩn `impeccable` & `ui-ux-pro-max` (`rev-027`)

- **Ngày đánh giá:** 2026-12-16
- **Phương pháp:** `⚠️ DEGRADED: single-context (static source review; impeccable detect CLI timed out >30s & no live FastDocs server inspected)` — kết hợp khung đánh giá **Impeccable (`critique.md` + `critique-rubric.md`)** và checklist **UI/UX Pro Max (`SKILL.md` Quick Reference)**.
- **Phạm vi mã nguồn đã kiểm tra:** [globals.css](file:///d:/webdocs/fastdocs/src/app/globals.css), [layout.tsx](file:///d:/webdocs/fastdocs/src/app/layout.tsx), [(store)/page.tsx](file:///d:/webdocs/fastdocs/src/app/(store)/page.tsx), [StoreHeader.tsx](file:///d:/webdocs/fastdocs/src/components/store/StoreHeader.tsx), [BookCard.tsx](file:///d:/webdocs/fastdocs/src/components/store/BookCard.tsx), [MdxReaderShell.tsx](file:///d:/webdocs/fastdocs/src/components/reader/MdxReaderShell.tsx), [VietQrPanel.tsx](file:///d:/webdocs/fastdocs/src/components/checkout/VietQrPanel.tsx), [admin/layout.tsx](file:///d:/webdocs/fastdocs/src/app/admin/layout.tsx).
- **Tiền nhiệm (Trước đó):** [rev-026](rev-026_2026-12-16_ra-soat-hien-thi-svg-fastgeo-trong-jsatlas.md)
- **Kế nhiệm (Tiếp theo):** [fix-rev-027](../../fastdocs/docs/plans/fix-rev-027_2026-12-16_khac-phuc-giao-dien-fastdocs.md)

---

## 1. Nhận định Tổng quan & Tính Đặc trưng Thiết kế (`Design Specificity`)

`FastDocs` sở hữu một bản sắc thị giác **rất rõ nét và có chủ đích (`Editorial Spark`)**, không phải giao diện SaaS đại trà:
1. **Hệ thống Typography & Token chuẩn mực:** Kết hợp `EB Garamond` (hiển thị biên tập), `Be Vietnam Pro` (đọc tiếng Việt rõ dấu), và `JetBrains Mono` (mã/số liệu `tabular-nums`) tại [layout.tsx](file:///d:/webdocs/fastdocs/src/app/layout.tsx), cùng bộ token tách biệt rạch ròi giữa Cửa hàng (`--store-*`) và Phòng đọc (`--book-*` với 3 sắc độ `giay`, `sepia`, `dem`) tại [globals.css](file:///d:/webdocs/fastdocs/src/app/globals.css).
2. **Nhịp điệu Trang chủ (`(store)/page.tsx`) giàu bản sắc Toán học:** 4 nhịp bố cục (`Monumental Hero` → `EulerButterflyLab` tương tác → `OpenBookSpread` → `Dark-Ink Combo Band`) gắn chặt vào sản phẩm chuyên khảo Toán Olympic & STEM.
3. **Phòng đọc & Thanh toán chú trọng trạng thái thực tế:** `VietQrPanel` xử lý đầy đủ 5 trạng thái đơn hàng kèm polling thông minh; `MdxReaderShell` hỗ trợ chống sao chép bài trả phí, watermark động, và thu gọn bảng `"Aa"` trên mobile.

---

## 2. Chấm điểm 10 Heuristics của Nielsen (`impeccable` — thang `0–4`)

| # | Heuristic | Điểm | Vấn đề chính & Điểm cần sửa để lên bậc |
| :--- | :--- | :---: | :--- |
| 1 | Visibility of System Status | **3.5** | Tốt ở `VietQrPanel` & active nav; cần rõ hơn trạng thái focus & kết quả tìm kiếm rỗng (`F2`, `F7`). |
| 2 | Match System / Real World | **4** | Ngôn ngữ biên tập sách giấy (`Giấy`, `Sepia`, `Đêm`, `Lật trang`, `Tủ sách`) tự nhiên, đúng ngữ cảnh Việt Nam. |
| 3 | User Control and Freedom | **3** | Hỗ trợ `Escape` đóng drawer/popover; thiếu focus-trap & trả focus khi đóng mobile drawer (`F6`). |
| 4 | Consistency and Standards | **3** | Hardcode `#FFF9F2` trong `MdxReaderShell` (`F8`), dùng ký tự `☰`/`✕` thay SVG icon (`F3`). |
| 5 | Error Prevention | **3.5** | Xác nhận 2 bước ở VietQR tốt; nên khóa/cảnh báo rõ khi tìm kiếm không khớp (`F7`). |
| 6 | Recognition Rather Than Recall | **3.5** | Breadcrumb/nav rõ, nhưng thanh đọc desktop hiện cùng lúc 9 nút điều khiển (`F6`). |
| 7 | Flexibility and Efficiency | **3** | Thiếu vòng focus bàn phím (`focus-visible`) hệ thống (`F2`) và phím tắt tìm kiếm nhanh (`/`). |
| 8 | Aesthetic and Minimalist Design | **3.5** | Bố cục `Editorial Spark` tinh tế; lưới 2 cột trên mobile nhỏ (`375px`) hơi chật (`F4`). |
| 9 | Help Users with Errors | **3.5** | Trang 403 Admin rõ ràng (`admin/layout.tsx`); một số trạng thái rỗng ở reader cần thân thiện hơn (`F7`). |
| 10 | Help and Documentation | **3.5** | Có chú thích rõ trên các khối; có thể bổ sung gợi ý phím tắt ngay trong modal/popover đọc sách. |

**Đánh giá Tải nhận thức (`Cognitive Load`):** Đạt mức **Thấp–Trung bình** (`1–2` điểm cần tối ưu): trang chủ và header gọn (`<= 4` mục điều hướng chính), riêng thanh công cụ đọc sách trên desktop có **9 nút** hiển thị đồng thời.

---

## 3. Danh sách Phát hiện Chi tiết (`impeccable` + `ui-ux-pro-max`)

### 🔴 Mức `P1` — Quan trọng (Tương phản, Accessibility & Touch Target)

- **`F1` [Contrast / WCAG AA] Nhãn kicker trên `Dark-Ink Combo Band` thiếu tương phản ở Light mode:**
  - **Vị trí:** [src/app/(store)/page.tsx](file:///d:/webdocs/fastdocs/src/app/(store)/page.tsx#L219-L231)
  - **Vấn đề:** Khối nền tối `--ink-band` (`#111520`) dùng chữ kicker `Combo tiết kiệm trọn bộ` với `color: "var(--store-accent)"` (`#9F2B20`). Độ tương phản giữa `#9F2B20` và `#111520` chỉ đạt khoảng **2.55:1** — thấp hơn chuẩn **WCAG AA (>= 4.5:1)** cho chữ nhỏ `text-xs uppercase`.
  - **Cách sửa:** Dùng token sáng dành riêng cho nền tối (ví dụ `#E08B72` — giá trị dark accent đã có ở `[data-store-theme="dark"]`, đạt >6.5:1 trên `#111520`, hoặc `var(--ink-band-accent)`).

- **`F2` [Accessibility / Keyboard] Thiếu `focus-visible` ring đồng bộ trên toàn hệ thống:**
  - **Vị trí:** [globals.css](file:///d:/webdocs/fastdocs/src/app/globals.css), [StoreHeader.tsx](file:///d:/webdocs/fastdocs/src/components/store/StoreHeader.tsx), [BookCard.tsx](file:///d:/webdocs/fastdocs/src/components/store/BookCard.tsx), [(store)/page.tsx](file:///d:/webdocs/fastdocs/src/app/(store)/page.tsx).
  - **Vấn đề:** Kết quả quét cho thấy các link điều hướng chính, thẻ `BookCard`, nút CTA trang chủ đều chưa có lớp `focus-visible:ring-2` hoặc quy tắc `:focus-visible` toàn cục trong `globals.css`. Người dùng điều hướng bằng phím `Tab` khó nhận biết vị trí con trỏ hiện tại.
  - **Cách sửa:** Bổ sung rule toàn cục `:focus-visible { outline: 2px solid var(--store-secondary); outline-offset: 2px; }` vào `globals.css` (và `--book-accent` trong vùng reader).

- **`F3` [UI Craft & Touch Target] Dùng ký tự thô `☰`/`✕` và nút điều khiển `36px` dưới chuẩn `44px`:**
  - **Vị trí:** [StoreHeader.tsx](file:///d:/webdocs/fastdocs/src/components/store/StoreHeader.tsx#L76-L78), [MdxReaderShell.tsx](file:///d:/webdocs/fastdocs/src/components/reader/MdxReaderShell.tsx#L163-L188), [(store)/page.tsx](file:///d:/webdocs/fastdocs/src/app/(store)/page.tsx#L128).
  - **Vấn đề:** Theo chuẩn `ui-ux-pro-max`, không dùng ký tự text/glyph thô (`☰`, `✕`) làm icon điều hướng vì lệch baseline giữa các OS/font; nên dùng SVG icon nhất quán. Đồng thời, các nút `A-`, `A+`, `Giấy`, `Sepia`, `Đêm`, `Lật trang` (`min-h-[36px]`) và chip series trên Hero (`min-h-[36px]`) đều nhỏ hơn ngưỡng chạm tối thiểu `44px` trên tablet/mobile.
  - **Cách sửa:** Thay `☰`/`✕` bằng SVG icon mảnh 1.5–2px đồng nhất; nâng vùng chạm của nút điều khiển reader (đặc biệt trong bảng `"Aa"`) và chip lọc lên `min-h-[44px]` (hoặc mở rộng hit-area).

- **`F4` [Responsive Layout] Lưới sách `grid-cols-2` trên mobile nhỏ (`375px`) làm card chật:**
  - **Vị trí:** [src/app/(store)/page.tsx](file:///d:/webdocs/fastdocs/src/app/(store)/page.tsx#L198) & [BookCard.tsx](file:///d:/webdocs/fastdocs/src/components/store/BookCard.tsx#L47-L52).
  - **Vấn đề:** Ở chiều rộng `375px`, `grid-cols-2 gap-4` khiến mỗi `BookCard` chỉ còn rộng ~`163px`, làm tiêu đề `EB Garamond` `text-lg` (`18px`) xuống nhiều dòng và bị cắt `line-clamp-2`.
  - **Cách sửa:** Chuyển sang `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4` (hoặc giảm kích thước chữ tiêu đề card trên `< 480px` xuống `text-base`).

---

### 🟡 Mức `P2` — Cải thiện Trải nghiệm & Độ hoàn thiện

- **`F5` [Motion & Backdrop] Thiếu `prefers-reduced-motion` và `backdrop-blur-sm` trên nền đặc:**
  - **Vị trí:** [globals.css](file:///d:/webdocs/fastdocs/src/app/globals.css), [StoreHeader.tsx](file:///d:/webdocs/fastdocs/src/components/store/StoreHeader.tsx#L57-L59).
  - **Vấn đề:** `StoreHeader` dùng `backdrop-blur-sm` nhưng `backgroundColor: "var(--store-bg)"` là màu đặc 100%, nên không thấy hiệu ứng kính mờ. `globals.css` cũng chưa khai báo `@media (prefers-reduced-motion: reduce)` theo checklist `ui-ux-pro-max`.
  - **Cách sửa:** Dùng màu bán trong suốt (VD: `color-mix(in srgb, var(--store-bg) 88%, transparent)`) nếu muốn giữ blur, và thêm rule tôn trọng `prefers-reduced-motion: reduce`.

- **`F6` [Cognitive Load & Dialog Focus] Thanh đọc desktop có 9 nút & Drawer chưa bẫy focus:**
  - **Vị trí:** [MdxReaderShell.tsx](file:///d:/webdocs/fastdocs/src/components/reader/MdxReaderShell.tsx#L197-L232), [StoreHeader.tsx](file:///d:/webdocs/fastdocs/src/components/store/StoreHeader.tsx#L152-L256).
  - **Vấn đề:** Thanh đọc desktop hiển thị 9 nút ngang hàng không có vách ngăn nhóm; Mobile Drawer (`role="dialog"`) chưa quản lý focus-trap và trả focus về nút mở menu khi nhấn `Escape`.
  - **Cách sửa:** Thêm vách ngăn/nhóm thị giác giữa nhóm điều hướng (`← Sách`, `Mục lục`, `Tìm`) và nhóm hiển thị (`Aa` / theme), đồng thời thêm focus management cho Mobile Drawer.

- **`F7` [Empty State & Error Clarity] Tìm kiếm trong `MdxReaderShell` chưa rõ thông báo khi 0 kết quả:**
  - **Vị trí:** [MdxReaderShell.tsx](file:///d:/webdocs/fastdocs/src/components/reader/MdxReaderShell.tsx#L234-L255).
  - **Cách sửa:** Hiển thị trạng thái rỗng rõ ràng (*"Không tìm thấy đoạn phù hợp với từ khóa..."*) kèm gợi ý thử từ khóa khác.

- **`F8` [Token Discipline] Hardcode màu `#FFF9F2` trong nút active của Reader:**
  - **Vị trí:** [MdxReaderShell.tsx](file:///d:/webdocs/fastdocs/src/components/reader/MdxReaderShell.tsx#L175).
  - **Cách sửa:** Thay `#FFF9F2` bằng token CSS (`var(--book-on-accent, #FFF9F2)` khai báo trong `globals.css`).
