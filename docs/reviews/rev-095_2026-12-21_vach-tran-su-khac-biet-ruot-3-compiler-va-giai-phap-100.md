# Kiểm toán Thẳng thắn `rev-095`: Vạch trần Toàn bộ Khác biệt Thực tế trong 3 Ảnh Chụp Trực tiếp `Compiler` & Kiến trúc Chuẩn hóa 100%

- **Ngày tạo:** 2026-12-21
- **Nguồn bằng chứng:** 3 ảnh chụp màn hình trực tiếp do chủ dự án gửi (`MDX-Book Compiler`, `SlideKit Compiler`, `Remotion Compiler`)
- **Tiền nhiệm (Trước đó):** [rev-094_2026-12-21_kiem-toan-ruot-ba-compiler-va-thiet-ke-chuan-100.md](rev-094_2026-12-21_kiem-toan-ruot-ba-compiler-va-thiet-ke-chuan-100.md)
- **Kế nhiệm (Tiếp theo):** [plan-074_2026-12-21_chuan-hoa-ruot-100-ba-compiler-mdx-canonical.md](../plans/plan-074_2026-12-21_chuan-hoa-ruot-100-ba-compiler-mdx-canonical.md)

> **Thừa nhận thẳng thắn:** Trước đó tôi đã **lạm dụng từ "chuẩn hóa 100%"** trong khi thực tế mới chỉ **đồng bộ cái khung vỏ bên ngoài** (`<StudioCompilerWorkbench />`). Khi đặt 3 ảnh chụp trực tiếp của chủ dự án cạnh nhau, ruột bên trong của 3 Compiler **hoàn toàn chưa chuẩn hóa** — cả về định dạng nguồn, nội dung mẫu, chất lượng render lẫn các điều khiển con.

---

## 1. Vạch trần Triệt để Mọi Sự Khác biệt Trên 3 Ảnh Chụp

| # | Hạng mục | `MDX-Book Compiler` | `SlideKit Compiler` | `Remotion Compiler` | Mức độ |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **1** | **Định dạng ngôn ngữ nguồn** | `chapter-01.mdx` (MDX) | `deck-demo.mdx` (MDX) | **`scene-props.json` (JSON)** — không phải MDX, không viết được `$LaTeX$` hay nhiều cảnh | **P0** |
| **2** | **Engine biên dịch** | Parser tự chế regex (`compileBookMdx`) | `@mdx-js/mdx` thật | `JSON.parse()` thô | **P0** |
| **3** | **Nội dung bài mẫu mặc định** | *"Khái niệm Đạo hàm"* | *"Biên dịch Bài giảng MDX với KaTeX & SlideKit"* | *"Nguyên lý Bất biến & Ứng dụng Giải thuật"* | **P0** |
| **4** | **Component & thẩm mỹ Preview `editorial`** | Tự vẽ HTML `<div>` với **viền xanh dương `#1d4ed8` hiện đại** (lạc tông `editorial`, không dùng `BookLessonIntroSection` thật) | **Đẹp chuẩn mực**, nhưng còn gọi tên cũ **`<LessonIntroEditorial />`** thay vì canonical | **Vỡ thẩm mỹ nặng** (`<VideoLessonIntroScene />` tại 1920×1080): tiêu đề bé tí dính sát mép trên, **60% giữa khung trắng xóa trống rỗng**, 3 mục tiêu bé li ti khó đọc, thanh control xám che mờ phần đáy | **P0** |
| **5** | **Nút `Copy` trên Toolbar** | `Copy MDX` | `Copy MDX` | **`Copy JSON`** | **P1** |
| **6** | **Cụm nút riêng bên phải Toolbar** | `Web \| Print A4 (794px)` | `Xuất PDF (?print=1)` | `Player sống` + `Safe Area` | **P1** |
| **7** | **Bản chất Tab thứ 2** | `Sách mẫu (7)` (duyệt thư viện sách) | `Next.js App Router` (tài liệu hướng dẫn) | `Export Spec` (thông số MP4 + CLI) | **P1** |
| **8** | **Chân Editor (`editorFooter`)** | Read-only: `Frontmatter: ... \| theme: editorial` | Read-only: `Frontmatter: ... \| transition="..."` | **Input điều khiển:** `FPS: [30 v] Frames: [180] \| 6.0s` | **P1** |
| **9** | **Chân Preview (`previewFooter`)** | `Live parser + katex.renderToString \| Web Fluid` | `@mdx-js/mdx + ... \| Phím O: Overview...` | `Lề an toàn 5%... \| Aspect: 16:9 · @remotion/player` | **P2** |
| **10** | **Vị trí căn nội dung Preview** | Căn đỉnh (`top-aligned`), cuộn dọc | Căn giữa dọc (`aspect-video`) | Căn giữa dọc (`aspect-video`) | **P2** |

---

## 2. Nguyên nhân Gốc (Vì sao các vòng trước vẫn lệch?)

1. **Chưa có 1 nguồn chân lý chung cho Compiler** (3 app tự nghĩ ra 3 format đầu vào và 3 bài mẫu khác nhau).
2. **`MDX-Book Compiler` tự chế HTML giả** thay vì gọi component `BookLessonIntroSection` thật từ thư viện.
3. **`Remotion Compiler` dùng `<VideoLessonIntroScene />` đang có lỗi bố cục nghiêm trọng** ở canvas `1920×1080` (tiêu đề không scale theo viewport, 2 cột bị đẩy lệch và khoảng trắng chết quá lớn).
4. **Nghiệm thu bằng checklist CI đếm tên component** (`includes("StudioCompilerWorkbench")`) thay vì so sánh trực quan 3 ảnh đặt cạnh nhau.

---

## 3. Giải pháp Để Chuẩn hóa 100% Thật (Từ Ruột Ra Vỏ)

### Nguyên tắc 1 — MỘT định dạng MDX duy nhất + MỘT bài mẫu duy nhất
Tạo **`CANONICAL_COMPILER_SAMPLE_MDX`** trong `@webdocs/domain-visuals` (dùng chung cho cả 3 studio):
- Cùng frontmatter (`title`, `theme: editorial`, `author`, `course`).
- Cùng 1 nội dung học thuật duy nhất (*"08 · Nguyên lý Bất biến & Ứng dụng Giải thuật"*, 3 mục tiêu, 1 công thức KaTeX chuẩn).
- **Bỏ `scene-props.json` ở Remotion**: `Remotion Compiler` parse chính tệp MDX đó (YAML frontmatter + heading/props + `$LaTeX$`) rồi truyền trực tiếp vào `<Player>`!

### Nguyên tắc 2 — Render đúng Template Canonical `editorial` thật & đồng bộ thẩm mỹ 100%
- **`SlideKit Compiler`:** đổi tên thẻ mẫu từ `<LessonIntroEditorial />` sang canonical `<SlideLessonIntroTemplate />`, giữ chuẩn thẩm mỹ đẹp hiện có.
- **`MDX-Book Compiler`:** bỏ khối `<div>` viền xanh tự chế; render bằng **`<BookLessonIntroSection />`** thật (đúng tông giấy ấm `editorial`, serif đậm, chữ `08` đỏ gạch giống `SlideKit`).
- **`Remotion Compiler`:** **sửa tận gốc bố cục `<VideoLessonIntroScene />`** ở `1920×1080`:
  - Khôi phục số thứ tự `08` + eyebrow `editorial` + đường kẻ footer mảnh.
  - Phóng lớn typography tỷ lệ chuẩn 16:9 (`title` ~68–76px, 3 mục tiêu rõ ràng dễ đọc).
  - Loại bỏ 60% khoảng trắng chết giữa tiêu đề và 2 cột.

### Nguyên tắc 3 — Chuẩn hóa 100% Toolbar, Tab 2 & Footer
- **Tên file Editor:** `lesson-01.mdx` trên cả 3 studio (`MDX + KaTeX`).
- **Bộ nút chuẩn bắt buộc:** `Mẫu gốc` | **`Copy MDX`** trên cả 3 studio.
- **Chân Editor (`editorFooter`):** thống nhất 1 dòng `Frontmatter: <title> | theme: <theme>`.
- **Tab 2 thống nhất:** đặt tên/chức năng tương đương (`Thông số & Tích hợp` — chứa cấu hình medium đặc thù như `A4/Print` cho Book, `Next.js/PDF` cho Slide, `MP4/FPS/CLI` cho Video).
- **Nghiệm thu cuối:** bắt buộc đặt **3 ảnh `1440×900` cạnh nhau** để chấm từng pixel: cùng input MDX, cùng bài mẫu, cùng tông `editorial`, cùng chất lượng thị giác ngang nhau.
