# Kế hoạch: Dọn Sạch Double Shell, Sửa Vỡ Layout Inspector & Đồng bộ 100% Trực quan `Templates` trên 3 Studio (`plan-064`)

- **Ngày lập:** 2026-12-20
- **Trạng thái:** ✅ Hoàn thành (GĐ 1–4)
- **Phạm vi:** `js-interface-packages/studio-shell`, `remotion-studio`, `slidekit-studio`, `mdx-book-studio`, và nghiệm thu bắt buộc bằng **ảnh chụp thực tế `1440×900`**.
- **Tiền nhiệm (Trước đó):** [rev-074](../reviews/rev-074_2026-12-20_tu-danh-gia-anh-chup-thuc-te-templates-ba-studio.md) · [rev-073](../reviews/rev-073_2026-12-20_hau-kiem-thong-nhat-header-va-template-workbench-plan-063.md) · [plan-063](plan-063_2026-12-20_thong-nhat-header-va-template-workbench-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [rev-075](../reviews/rev-075_2026-12-20_hau-kiem-anh-chup-thuc-te-templates-plan-064.md)

---

## 1. Mục tiêu Cốt lõi

Khắc phục triệt để toàn bộ lỗi nhìn thấy tận mắt trong ảnh chụp `1440×900` tại [rev-074](../reviews/rev-074_2026-12-20_tu-danh-gia-anh-chup-thuc-te-templates-ba-studio.md):
1. **1 khung duy nhất (`Zero Double Shell`):** Mỗi trang `Templates` ở cả 3 app chỉ có đúng **1** thanh Header (`StudioTopBar`), **1** thanh Workbench (`Preview / MDX / JSX`), **1** canvas vừa khít màn hình `1440×900`, **1** dòng `stageFooter` đặc thù bên dưới canvas, và **1** `StudioInspectorDrawer` bên phải.
2. **0 gãy dòng, 0 thanh cuộn ngang, 0 cắt chữ** trong `StudioTemplateWorkbench` và `StudioInspectorDrawer` (kể cả khi mở Inspector ở `1440×900`).
3. **0 chữ legacy rò ra ngoài:** Xóa sạch `"Academic Editorial"` trong `StagePreview` (`SlideKit`), sửa lặp tên `VideoLessonIntroScene | editorial | VideoLessonIntroScene` (`Remotion`), sửa `LessonIntro` → `Lesson Intro` (`MDX-Book`).
4. **Nghiệm thu bắt buộc bằng ảnh chụp thực tế `1440×900`**, không chỉ tin vào CI tĩnh.

---

## 2. Lộ trình Triển khai (4 Giai đoạn)

### Giai đoạn 1 — Sửa `StudioTemplateWorkbench` & `StudioInspectorDrawer` (`@webdocs/studio-shell`)
- [x] **1.1. Bỏ lặp tên & chống gãy dòng ở `StudioTemplateWorkbench.tsx` / `studio-shell.css`:**
  - Chỉ hiển thị `title` khi `title !== (componentName ?? purpose)`.
  - Ép `.ws-workbench-toolbar` `flex-wrap: nowrap`, phần trái `min-width: 0; overflow: hidden; text-overflow: ellipsis`, phần phải `flex-shrink: 0; white-space: nowrap`.
- [x] **1.2. Mở rộng & khóa chống tràn ngang cho `StudioInspectorDrawer`:**
  - Sửa `.ws-inspector-tabs` từ `grid-template-columns: 1fr 1fr` (lỗi khiến `Schema` rớt dòng 2!) sang `display: flex; flex-wrap: nowrap;`.
  - Tăng `.ws-inspector` lên `356px` (`min-width: 320px; max-width: 380px; overflow: hidden;`) và thêm `overflow-x: hidden; min-width: 0;` cho `.ws-inspector-body`.
- [x] **1.3. Khóa chiều cao vừa khít `100vh/100dvh` (giữ status bar dưới đáy luôn nhìn thấy):**
  - `.ws-shell` dùng `height: 100vh; height: 100dvh; max-width: 100vw; overflow: hidden;` và `.ws-stage-scroll` dùng `min-height: 0; overflow-x: hidden;`.
- [x] **1.4. Kiểm chứng `@webdocs/studio-shell`:** `npm.cmd run build` (`BUILD_OK`) & `npm.cmd test` (**5/5 PASS**).

### Giai đoạn 2 — Gỡ Bỏ Lớp Vỏ/Toolbar Thứ Hai ở `Remotion Studio` & `SlideKit Studio`
- [x] **2.1. `Remotion Studio` (`FocusStageView.tsx`):**
  - Khi `embedded={true}` trong `Templates`: ẩn khối tài liệu khổng lồ bên trên (`H1`, file path, `Live Preview (@remotion/player)`) và ẩn bảng `Component Inspector` chôn dưới đáy trang.
  - Dùng `max-w-4xl mx-auto space-y-3` để khung Player `16:9` + thanh `Static React | Replay` **1 dòng gọn** vừa khít `1440×900`.
- [x] **2.2. `SlideKit Studio` (`StagePreview.tsx`, `PropsEditor.tsx`, `CatalogApp.tsx`):**
  - Thêm prop `embedded` vào `StagePreview`: khi `embedded={true}`, **ẩn hoàn toàn** toolbar thứ 2 (`LessonIntro / Academic Editorial`, nút `Preview / MDX / JSX` trùng, icon `Inspector` trùng).
  - Sửa `PropsEditor.tsx`: gỡ width cứng `lg:w-[336px]`, đổi 4 nút theme sang `grid-cols-2`, thêm `min-w-0 max-w-full overflow-x-hidden` để hết thanh cuộn ngang và hết cắt chữ.
  - Điều chỉnh chiều cao container (`h-[calc(100vh-176px)] min-h-[420px] max-h-[560px]`) để status bar dưới đáy luôn nhìn thấy.
  - Verify `tsc --noEmit`: `REMOTION_TSC_OK`, `SLIDEKIT_TSC_OK`.

### Giai đoạn 3 — Tinh gọn `MDX-Book Studio` & Đồng bộ Tên Gọi `Lesson Intro`
- [x] **3.1. `mdx-book-studio/src/app/BookStudioApp.tsx`:**
  - Gỡ thanh `filterRibbon` thừa phía trên khi đang xem 1 mẫu (`viewMode === "stage"`), dời nút `"Hiện cả 28 templates"` xuống `stageFooter` gọn gàng.
  - Thêm `formatHumanLabel()` đổi `LessonIntro` → **`Lesson Intro`** đồng bộ ở breadcrumb, sidebar và thanh workbench.
  - Verify `tsc --noEmit` (`MDXBOOK_TSC_OK`) & `vite build` (**built in 3.11s**).

### Giai đoạn 4 — Nghiệm Thu Bằng Ảnh Chụp Thực Tế (`1440×900`) & Hậu Kiểm (`rev-075`)
- [x] **4.1. Build & Verify toàn bộ 3 app + `verify:ecosystem:browser` (`16/16 PASS`, `5m11s`, exit code `0`).**
- [x] **4.2. Chụp ảnh màn hình thực tế cả 3 app ở `1440×900`** (`http://localhost:3100`, `:3101`, `:3102`, mở `Templates → Lesson Intro`) và tự kiểm tra từng pixel:
  - 0 double toolbar, 0 `"Academic Editorial"`
  - 0 tab gãy dòng (`Preview / MDX / JSX / Inspector` và `Props & Đầu vào / Cú pháp / Schema`)
  - 0 thanh cuộn ngang ở Inspector
  - 16:9 canvas + status bar dưới đáy hiển thị đầy đủ trên cả 3 app
- [x] **4.3. Xuất báo cáo hậu kiểm [rev-075](../reviews/rev-075_2026-12-20_hau-kiem-anh-chup-thuc-te-templates-plan-064.md)**, đóng `plan-064` và đồng bộ [docs/plans/README.md](README.md).
