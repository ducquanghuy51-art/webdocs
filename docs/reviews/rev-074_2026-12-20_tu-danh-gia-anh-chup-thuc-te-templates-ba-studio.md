# Tự đánh giá Thực tế bằng Ảnh Chụp Màn Hình: Vì sao `Templates` trên 3 Studio Vẫn Khác Nhau (`rev-074`)

- **Ngày đánh giá:** 2026-12-20
- **Phương pháp:** Mở trực tiếp cả 3 ứng dụng ở độ phân giải **`1440×900`** (`http://localhost:3100`, `:3101`, `:3102`), vào `Templates → Lesson Intro` (`Editorial`), chụp ảnh màn hình thực tế và kiểm tra từng pixel.
- **Tiền nhiệm (Trước đó):** [rev-073](rev-073_2026-12-20_hau-kiem-thong-nhat-header-va-template-workbench-plan-063.md) · [plan-063](../plans/plan-063_2026-12-20_thong-nhat-header-va-template-workbench-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-064](../plans/plan-064_2026-12-20_don-sach-double-shell-va-sua-vo-layout-templates-ba-studio.md) *(Đã lập kế hoạch — chờ chỉ đạo triển khai GĐ 1)*

> **Kết luận thẳng thắn:** Chỉ có **thanh Header (`StudioTopBar`)** là đạt độ đồng bộ tương đối tốt (4 nút Theme, viewport gọn, không cắt mép icon). **Toàn bộ phần thân bên trong `Templates` vẫn rời rạc, lặp đôi toolbar/nút, tràn ngang và rò chữ cũ** — vì `plan-063` chỉ mới **bọc vỏ `StudioTemplateWorkbench` ở bên ngoài** mà **chưa gỡ bỏ lớp vỏ/toolbar cũ nằm bên trong** `FocusStageView` (`Remotion`) và `StagePreview` (`SlideKit`).

---

## 1. Bảng Đối Chiếu Thực Tế từ 3 Ảnh Chụp (`1440×900`)

| Tiêu chí nhìn thấy bằng mắt | `Remotion Studio` (`:3100`) | `SlideKit Studio` (`:3101`) | `MDX-Book Studio` (`:3102`) |
| :--- | :--- | :--- | :--- |
| **Header (`StudioTopBar`)** | `Remotion Studio / Templates / Lesson Intro` · 4 theme · `16:9 9:16 4:5 1:1` · icon đủ | `SlideKit Studio / Templates / Lesson Intro` · 4 theme · `16:9 4:3` · icon đủ | `MDX-Book Studio / Templates / LessonIntro` *(thiếu dấu cách)* · 4 theme · `Web Tab Mob A4` · icon đủ |
| **Thanh thừa phía trên `Workbench`** | Không có | Không có | **Có 2 nút thừa:** `Xem theo mục chọn` / `Hiện cả 28 templates` |
| **Thanh `StudioTemplateWorkbench`** | **Lặp tên:** `VideoLessonIntroScene \| editorial \| VideoLessonIntroScene` | **Gãy 2 dòng:** `Preview MDX JSX Inspector` rớt xuống dòng 2; còn tên cũ `LessonIntroEditorial` | Sạch, 1 dòng (`BookLessonIntroSection \| editorial \| LessonIntro`) |
| **Thanh toolbar THỨ HAI bên trong (Lỗi nặng nhất)** | **`FocusStageView` render thêm cả 1 khối tài liệu khổng lồ** (`Mở bài & Dẫn nhập`, `H1 VideoLessonIntroScene`, path, `Live Preview (@remotion/player)`, `Static React / Code & Props / Replay`) → **cắt mất nửa dưới khung video!** | **`StagePreview` render thêm 1 toolbar đầy đủ:** vẫn rò chữ cũ **`Academic Editorial`**, lặp nút **`Preview / MDX / JSX`**, lặp icon **`Inspector`**, **gãy 2 dòng** (`Replay`, fullscreen, inspector rớt dòng 2)! | **Không có** (duy nhất 1 toolbar → sạch nhất trong 3 app!) |
| **Inspector bên phải** | Đóng mặc định; bảng **`Props & Đầu vào` / `Cú pháp`** bị chôn **dưới đáy trang** (dưới player) | Mở mặc định nhưng **vỡ layout nghiêm trọng:** tab `Schema` rớt dòng 2, thanh cuộn ngang, cắt cụt chữ (`Khôi p...`, `chalkbo...`, `1-Cli...`, `Tin · Giải thuật & Hệ t...`) | Đóng mặc định (không có lỗi tràn) |
| **Khung đáy (`footer`)** | Đầy đủ | **Bị cắt nhẹ mép dưới** ở `900px` | Phải cuộn mới thấy |
| **Lỗi runtime / console** | Log lỗi `ThumbnailErrorBoundary: No video config found` | Không có lỗi chặn render | Sạch |

---

## 2. Nguyên Nhân Gốc (Tại sao CI xanh `16/16` mà mắt thường vẫn thấy hỏng?)

1. **Bọc chồng 2 lớp vỏ (`Double Shell`):**
   - `StudioTemplateWorkbench` (lớp ngoài mới) được đặt **bọc lên trên** `FocusStageView` (`Remotion`) và `StagePreview` (`SlideKit`) mà **không cắt bỏ** header/toolbar/inspector nội bộ của 2 component cũ đó → sinh ra **2 thanh `Preview/MDX/JSX`**, **2 nút `Inspector`**, **2 tiêu đề**, và đẩy canvas tụt khỏi màn hình.
2. **Inspector `StudioInspectorDrawer` quá hẹp cho form cũ của `SlideKit`:**
   - Nhãn tab `Props & Đầu vào | Cú pháp | Schema` dài hơn chiều rộng mặc định của drawer → `Schema` rớt dòng 2.
   - Bên trong drawer, `SlideKit` vẫn nhúng component form cũ không có `min-width: 0` / wrap flex → tràn ngang và cắt cụt nút `Khôi phục`, `chalkboard`, `1-Click`.
3. **Nguồn kiểm thử mù giao diện thật:**
   - Do môi trường chưa chạy Playwright Browser Gate thực tế, `verify:ecosystem:browser` chỉ kiểm tra **chuỗi mã nguồn + HTML SSR (`renderToStaticMarkup`)** → không bao giờ phát hiện được gãy dòng, tràn ngang, lặp toolbar bằng mắt, hay canvas bị đẩy dưới fold `900px`.

---

## 3. Đề Xuất Sửa Triệt Để (Nếu Chủ Dự án Duyệt `plan-064`)

**Nguyên tắc "1 Khung Duy Nhất — Cắt Hết Lớp Vỏ Lồng":**

1. **Cấm 100% lớp vỏ/toolbar thứ 2 bên trong `StudioTemplateWorkbench`:**
   - **`Remotion Studio`:** khi `embedded` trong `Templates`, `FocusStageView` **chỉ render duy nhất khung Player 16:9** (gọn vừa khít 1 màn hình `1440×900`), bỏ hẳn khối `H1 VideoLessonIntroScene` + file path + `Component Inspector` bên dưới; chuyển `Static React / Code & Props / Replay` xuống `stageFooter` **1 dòng**, chuyển `Props & Đầu vào / Cú pháp` vào đúng `StudioInspectorDrawer` bên phải.
   - **`SlideKit Studio`:** khi nằm trong `StudioTemplateWorkbench`, `StagePreview` **chỉ render duy nhất khung Slide 16:9**, **gỡ bỏ hoàn toàn** header `LessonIntro / Academic Editorial`, nút `Preview / MDX / JSX` trùng, và icon `Inspector` trùng; chuyển `3-Theme / Grid / Transition / Replay / Fullscreen` xuống `stageFooter` gọn 1 dòng.
   - **`MDX-Book Studio`:** dời 2 nút `Xem theo mục chọn / Hiện cả 28 templates` xuống thanh gọn hoặc bỏ khỏi đầu trang template, đổi `LessonIntro` → `Lesson Intro` (có dấu cách đồng bộ với 2 app kia).
2. **Sửa triệt để `StudioTemplateWorkbench` & `StudioInspectorDrawer`:**
   - Bỏ lặp tên component bên trái `StudioTemplateWorkbench` (`componentName` chỉ hiện 1 lần; chỉ hiện `title` khi `title !== componentName`).
   - Mở rộng nhẹ `ws-inspector` (vd `340px–360px`), ép `ws-inspector-tabs` không wrap (`font-size: 11.5px; white-space: nowrap; flex: 1`), và thêm `min-width: 0; overflow-x: hidden;` cho form Props của `SlideKit` để **0 thanh cuộn ngang, 0 chữ bị cắt cụt**.
   - Khóa chiều cao tổng vừa khít `100vh` (không mất status bar dưới đáy ở `1440×900`).
3. **Chuẩn hóa luôn tên gọi ở 3 app:**
   - Breadcrumb đồng bộ 100%: `Remotion Studio / Templates / Lesson Intro` · `SlideKit Studio / Templates / Lesson Intro` · `MDX-Book Studio / Templates / Lesson Intro`.
   - Sửa lỗi `useVideoConfig()` trong `ThumbnailErrorBoundary` của `Remotion Studio`.
4. **Kiểm chứng bắt buộc bằng ảnh chụp thực tế ở cả 3 app sau khi sửa** (không chỉ dựa vào CI tĩnh!).
