# Kế hoạch Triển khai Giao diện Mới: Clean Editorial Gallery (Phương án 2)

- **Tham chiếu thiết kế:** [app-interface-concepts.md](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/docs/design/app-interface-concepts.md) · Mockup: [option2-editorial-gallery.png](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/docs/design/images/option2-editorial-gallery.png) · HTML gốc: [option2-editorial-gallery.html](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/designs/app-interface-concepts/option2-editorial-gallery.html)
- **Phạm vi:** [src/App.tsx](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/App.tsx) và các module UI mới trong `src/showcase/components/`, [src/showcase/catalogFilters.ts](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/src/showcase/catalogFilters.ts).
- **Ràng buộc bắt buộc ([AGENTS.md](file:///d:/Course%20Business/JS%20Packages/JS-Interface%20Packages/Remotion-Components/AGENTS.md)):**
  - Không thay đổi cấu trúc `SHOWCASE_ITEMS` (`259` mục) và không làm hỏng `subgroups.test.ts` hay `contracts.test.tsx`.
  - Tailwind CSS chỉ dùng trong `src/App.tsx` và `src/showcase/*` (tuyệt đối không chạm `src/libs/*`).
  - Ở màn hình chi tiết, vẫn phải đảm bảo đầy đủ: nút `Code & Props` cạnh bộ chọn Theme (`Dark`, `Light`, `Paper`, `Contrast`), danh sách component & props đã truyền, bảng `Hàm backend tự đặt ngoài thư viện fast*`, và nút `Copy Usage`.

---

## 1. Hệ thống Thẩm mỹ & Ngôn ngữ Thiết kế (Baoyu Design Standards)

### 1.1. Bảng màu & Độ tương phản (Light Editorial System)
- **Nền tổng thể (Canvas):** `#F8FAFC` (`bg-slate-50`)
- **Bề mặt thẻ & Header (Surface):** `#FFFFFF` (`bg-white`) với viền hairline `1px` `#E2E8F0` (`border-slate-200`)
- **Chữ chính (Ink):** `#0F172A` (`text-slate-900`) — độ tương phản > `15:1`
- **Chữ phụ (Muted):** `#64748B` (`text-slate-500`) — độ tương phản ≥ `4.6:1` trên nền trắng
- **Màu nhấn chính (Primary Accent):** `#4F46E5` (`indigo-600`) / `#EEF2FF` (`indigo-50`) cho trạng thái đang chọn & CTA
- **Màu trạng thái API:**
  - `100% fast*`: `#047857` trên `#ECFDF5` (`emerald-700 / emerald-50`)
  - `Có helper`: `#B45309` trên `#FFFBEB` (`amber-700 / amber-50`)
  - `HUD Overlay`: `#E11D48` (`rose-600`)

### 1.2. Typography (`index.html` đã nạp sẵn)
- **Tiêu đề & UI:** `Plus Jakarta Sans`, `DM Sans` — tracking chặt nhẹ (`tracking-tight`) cho tiêu đề lớn.
- **Thông số kỹ thuật, tỷ lệ, thời lượng, tên prop:** `JetBrains Mono` (`font-mono tabular-nums`).

---

## 2. Kiến trúc 2 Trạng thái Màn hình (Gallery Home ↔ Focus Detail Stage)

Thay vì ép cây thư mục `259` mục vào sidebar bên trái gây chật chội, giao diện mới tách làm **2 trạng thái rõ ràng, chuyển đổi tức thì**:

### 2.1. Trạng thái A — Editorial Gallery Home (Màn hình mặc định)
1. **Sticky Top Navigation (`64px`):**
   - **Trái:** Logo `R` + `Remotion Showcase` + phụ đề `Thư viện Mô phỏng Toán · Khoa học`.
   - **Giữa:** Mode Switcher dạng viên thuốc (`Examples & Bài giảng · 104` | `Components (@lib/*) · 155`).
   - **Phải:** Ô tìm kiếm tức thì hỗ trợ phím tắt `Ctrl+K` / `Cmd+K` và nút xóa nhanh (`X`).
2. **Contextual Filter Ribbon (Dải lọc ngang ngay dưới Header):**
   - **Cụm trái (Lọc theo chuyên đề / thư viện):**
     - Ở chế độ `Examples`: `Tất cả cấp độ`, `FastCalc`, `THCS`, `THPT`, `HSG`, `Olympiad`, `Tổng hợp`.
     - Ở chế độ `Components`: `Tất cả thư viện`, `Core`, `General`, `Math`, `Physics`, `Chemistry`, `Charts`, `Code`.
   - **Cụm phải (Lọc nhanh kỹ thuật):**
     - Tỷ lệ: `Mọi tỷ lệ`, `16:9`, `9:16`, `4:5`, `1:1`, `Multi`.
     - Toggle `100% fast*` (chỉ hiện ở `Examples`).
     - Nút `Xóa bộ lọc` xuất hiện gọn khi có ít nhất 1 bộ lọc đang bật.
3. **Full-Width Visual Card Grid (`max-w-7xl mx-auto`, `1 / 2 / 3` cột):**
   - **Grid Header:** Hiển thị tiêu đề danh mục + số mục khớp (`Hiển thị 104 bài mô phỏng`) + nút chuyển chế độ hiển thị **`Theo nhóm chuyên đề` / `Lưới phẳng`** (mặc định `Lưới phẳng` hoặc `Theo nhóm` gọn gàng).
   - **Cấu trúc mỗi `ShowcaseCard`:**
     - **Phần trên (Visual Thumbnail `h-48`):**
       - Render bản xem trước tĩnh (`StaticFrameProvider` ở frame `120` với `DARK_THEME` hoặc `LIGHT_THEME`, scale bằng CSS `transform` vừa khít khung, `pointer-events-none`).
       - **Tối ưu hiệu năng bắt buộc:** Dùng `IntersectionObserver` (`LazyThumbnail`) để chỉ mount `<StaticFrameProvider>` khi thẻ đi vào viewport (kết hợp phân trang `"Xem thêm 24 mục"` hoặc hiển thị 24 thẻ/trang), tránh lag khi trình duyệt render cùng lúc `100+` SVG/KaTeX.
       - Góc trên phải có badge thời lượng (`10s · 30fps`).
     - **Phần thân:** Tên mục (`15px` bold), tên nhóm con + tóm tắt (`line-clamp-2`).
     - **Footer thẻ:** Badge tỷ lệ (`16:9`, `9:16`, `4:5`), badge `100% fast*` / `Có helper` (cho Examples) hoặc tên gói `@lib/*` (cho Components), và nhãn `Mở Preview →`.

### 2.2. Trạng thái B — Focus Detail Stage (Khi bấm vào 1 thẻ)
1. **Focus Header:**
   - Nút `← Quay lại Gallery` (hỗ trợ phím tắt `Esc`).
   - Breadcrumb gọn (`Examples / Hình học HSG / Định lý Ptolemy`).
   - Nút chuyển nhanh **`← Bài trước` / `Bài sau →`** trong danh sách đang lọc + nút `Copy Usage`.
2. **Sân khấu Tập trung (`max-w-6xl mx-auto`):**
   - Tiêu đề lớn, tóm tắt, metadata (`filePath · 1920×1080 · 30fps · 300 frames`).
   - **Preview Toolbar:** Giữ đầy đủ chức năng đã có:
     - `16:9 | 9:16 | 4:5 | 1:1` (khi `supportsMultiAspect`)
     - `HUD Overlay` (khi ở `9:16`)
     - `Static React` / `Remotion Player` (cho Components)
     - Theme Switcher (`Dark | Light | Paper | Contrast`)
     - `Code & Props` (mở modal mã nguồn thực tế) + `Replay`
   - Khung `@remotion/player` / `StaticFrameProvider` ở giữa + dải `Slides / Scenes` bên dưới.
3. **Tabbed Inspector gọn bên dưới Sân khấu (giảm cuộn trang):**
   - Tab 1: **`Props & Đầu vào`** (bảng Props chuẩn).
   - Tab 2: **`Cú pháp sử dụng`** (Usage snippet có nút copy).
   - Tab 3 (với Examples): **`Hàm backend (fast* / helper)`** (liệt kê `customBackendHelpers` hoặc xác nhận `100% fast*`).

---

## 3. Phân tách Module Code Mới

Để `src/App.tsx` gọn nhẹ, dễ bảo trì (thay cho file `> 1200` dòng hiện tại), tách các thành phần UI Showcase ra `src/showcase/components/`:

1. `src/showcase/catalogFilters.ts` *(cập nhật)*
   - Bổ sung `libraryFilter?: string` (`'all' | 'core' | 'general' | 'math' | 'physics' | 'chemistry' | 'charts' | 'code'`) vào `ShowcaseFilterCriteria` để lọc theo thư viện ở chế độ `Components`.
   - Thêm helper `getLibraryFilterOptions()` lấy danh sách thư viện component từ `LIBRARY_GROUPS`.
2. `src/showcase/components/GalleryHeader.tsx`
   - Top bar (`64px`), Mode Switcher (`Examples` / `Components`), ô Search kèm phím tắt `Ctrl+K`.
3. `src/showcase/components/FilterRibbon.tsx`
   - Dải chip lọc ngang theo ngữ cảnh (`ExampleTrack` hoặc `LibraryGroup` + `AspectFilter` + `BackendFilter`).
4. `src/showcase/components/ShowcaseCard.tsx`
   - Thẻ Editorial có `LazyThumbnail` (`IntersectionObserver`), khung preview tỷ lệ thật (`16:9`, `9:16` frame điện thoại giả lập như Card 3 trong mockup), badge thời lượng, badge tỷ lệ & `100% fast*`.
5. `src/showcase/components/FocusStageView.tsx`
   - Màn hình xem chi tiết tập trung: Back to Gallery, Prev/Next, Live Player / Static Frame, Aspect Switcher (`16:9`, `9:16`, `4:5`, `1:1`), `HUD Overlay`, Theme Switcher, Scenes bar, và Tabbed Inspector.
6. `src/showcase/components/SourceCodeDialog.tsx`
   - Modal `Code & Props` (tách nguyên vẹn từ `App.tsx`, giữ `analyzeComponentUsage` và `SOURCE_MODULES`).
7. `src/App.tsx`
   - Chỉ quản lý state điều hướng (`screen: 'gallery' | 'detail'`), bộ lọc, `selectedId`, phím tắt (`Ctrl+K`, `Esc`) và kết nối các component trên.

---

## 4. Lộ trình Triển khai (4 Giai đoạn)

1. **Giai đoạn 1 — Mở rộng Filter Logic (`catalogFilters.ts` & `catalogFilters.test.ts`):**
   - Thêm `libraryFilter` cho chế độ `Components` và cập nhật unit tests trong `catalogFilters.test.ts`.
   - Kiểm chứng: `npm test`.
2. **Giai đoạn 2 — Xây dựng Editorial Gallery (`GalleryHeader`, `FilterRibbon`, `ShowcaseCard`):**
   - Tạo 3 component trong `src/showcase/components/`.
   - Triển khai `LazyThumbnail` dùng `IntersectionObserver` + phân trang `24` thẻ/lượt để đảm bảo cuộn 60fps ngay cả với `155` components và `104` examples.
   - Kiểm chứng: `npm run lint`.
3. **Giai đoạn 3 — Xây dựng Focus Stage & Source Dialog (`FocusStageView`, `SourceCodeDialog`):**
   - Tách phần Preview + Inspector + Modal `Code & Props` từ `App.tsx` sang hai component mới với giao diện sáng đồng bộ, bổ sung nút `Quay lại Gallery` và điều hướng `Bài trước / Bài sau`.
4. **Giai đoạn 4 — Lắp ráp `src/App.tsx` & Kiểm thử Toàn diện:**
   - Thay thế giao diện sidebar cũ trong `src/App.tsx` bằng kiến trúc 2 màn hình `Gallery Home ↔ Focus Detail Stage`.
   - Chạy `npm run lint`, `npm test`, `npm run build` và kiểm tra trực quan trên trình duyệt (ở cả desktop `1440px` lẫn mobile `390px`, kiểm tra cả `Examples`, `Components`, `9:16 + HUD Overlay`, và `Code & Props`).
