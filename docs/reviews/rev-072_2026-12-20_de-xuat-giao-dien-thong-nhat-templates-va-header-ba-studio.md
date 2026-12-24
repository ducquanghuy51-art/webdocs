# Đánh giá & Đề xuất Thiết kế: Giao diện Thống nhất `Templates` & Chuẩn hóa Header 100% trên 3 Studio (`rev-072`)

- **Ngày đánh giá:** 2026-12-20
- **Phạm vi:** `@webdocs/studio-shell` (`StudioTopBar`, `StudioTemplateWorkbench`, `StudioInspectorDrawer`, `StudioThemeSwatches`), `remotion-studio` (`src/App.tsx`, `FocusStageView.tsx`), `slidekit-studio` (`src/app/CatalogApp.tsx`, `StagePreview`), `mdx-book-studio` (`src/app/BookStudioApp.tsx`).
- **Tiền nhiệm (Trước đó):** [rev-071](rev-071_2026-12-20_hau-kiem-chuan-hoa-ruot-28-templates-plan-062.md) · [plan-062](../plans/plan-062_2026-12-20_chuan-hoa-ruot-28-templates-katex-va-domain-that-ba-studio.md) · [rev-070](rev-070_2026-12-20_danh-gia-bat-dong-nhat-giao-dien-templates-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-063](../plans/plan-063_2026-12-20_thong-nhat-header-va-template-workbench-ba-studio.md) *(Đã duyệt thiết kế — chờ chỉ đạo triển khai GĐ 1)*

> **Trạng thái:** ⏸️ **Bản đánh giá & đề xuất chờ duyệt** — chưa chỉnh sửa mã nguồn cho đến khi chủ dự án xác nhận phương án.

---

## 1. Kiểm toán Bất đồng bộ Hiện tại (từ 3 ảnh chụp màn hình & mã nguồn)

### 1.1. Thanh Header (`StudioTopBar`) bị lệch ở cả 4 vị trí

| Thành phần Header | `Remotion Studio` (`src/App.tsx:396-405`) | `SlideKit Studio` (`CatalogApp.tsx:418`) | `MDX-Book Studio` (`BookStudioApp.tsx:400`) | Vấn đề cốt lõi |
| :--- | :--- | :--- | :--- | :--- |
| **Breadcrumb** | `Remotion Studio / templates / VideoLessonIntroScene` | `SlideKit Studio / Templates (28) / Lesson Intro / Blueprint Studio` | `MDX-Book Studio / Templates (28) / lesson-intro` | **3 kiểu khác nhau**: Remotion dùng chữ thường `templates` + tên component `PascalCase`; SlideKit có tới **4 tầng** và vẫn rò chữ cũ `"Blueprint Studio"` ngay cả khi Topbar đang chọn **`Modern`**; MDX-Book dùng `kebab-case` (`lesson-intro`). |
| **Bộ chọn Theme** | 4 nút (`Editorial · Modern · Blueprint · Chalkboard`) | 4 nút (`Editorial · Modern · Blueprint · Chalkboard`) | **5 nút** (`Theo sách · Editorial · Modern · Blueprint · Chalkboard`) | `StudioThemeSwatches.tsx:17-25` chèn thêm nút `"Theo sách"` riêng cho `mdx-book-studio`, phá vỡ bố cục 4 nút đồng nhất và làm tràn ngang. |
| **Bộ chọn Viewport / Aspect** | `16:9 · 9:16 · 4:5 · 1:1` (trên **cả** Header **và** Toolbar `StudioTemplateWorkbench` — **bị lặp đôi!**) | **Trống không** (không có nút nào) | `Web · Tablet 768 · Mobile 390 · In A4 (794px)` (bị **lặp đôi** ở cả Header lẫn `StudioTemplateWorkbench`) | Nút bị **cắt mất mép phải** ở `mdx-book-studio` do tổng chiều rộng 5 theme + 4 viewport nhãn dài + 2 nút icon vượt khung màn hình. |
| **Trạng thái nút Icon bên phải** | Đầy đủ, khoảng cách thoáng | Nút Inspector nền đen (`ws-active`) nhưng bị sát mép scrollbar | **Bị cắt mép phải** nút Inspector bởi thanh cuộn dọc | Không có `flex-shrink-0` / giới hạn độ rộng nhãn gọn gàng để giữ cố định 2 nút icon cuối. |

### 1.2. Bên trong `Templates` (Stage + Inspector + Controls) bị phân mảnh

| Khu vực | `Remotion Studio` | `SlideKit Studio` | `MDX-Book Studio` | Nhận định |
| :--- | :--- | :--- | :--- | :--- |
| **Thanh Toolbar phụ (`StudioTemplateWorkbench`)** | Hiển thị `purpose` + `themeId` + `title` + **lặp lại** `16:9 / 9:16 / 4:5 / 1:1` + nút `Inspector` | Hiển thị `purpose` + `themeId` + `title` + nút `Inspector` (không có viewport) | Hiển thị `purpose` + `themeId` + `title` + **lặp lại** `Web / Tablet / Mobile / A4` + nút `Inspector` | Lặp controls với Header gây rối mắt, tốn 52px chiều cao dọc. |
| **Vùng Preview / Stage** | `FocusStageView` (Player video + thanh seek/scrub/HUD riêng, **không có** chuyển tab MDX/JSX ngay trên stage) | `StagePreview` (rất sạch, đẹp, có thanh **Preview · MDX · JSX** trực quan, chuyển cảnh, điều hướng slide trước/sau) | Render thẳng `<SectionComponent />` trơn, **không có** khung giấy/header stage, **không có** chuyển Preview / MDX / JSX | `slidekit-studio` đang có trải nghiệm **Preview / MDX / JSX** tốt nhất. |
| **Vùng Inspector (`StudioInspectorDrawer`)** | `FocusStageView` có bảng **Props & Đầu vào** chi tiết (kiểu dữ liệu, mặc định, mô tả, badge nền tảng) + **Cú pháp sử dụng** rất rõ ràng | Form chỉnh props rải rời, thiếu cấu trúc bảng chuẩn | Chưa đồng đều với 2 studio kia | `remotion-studio` đang có trải nghiệm **Props & Đầu vào + Cú pháp sử dụng** tốt nhất. |

---

## 2. Đề xuất Kiến trúc Giao diện Thống nhất ("Pha trộn tinh túy cả 3")

Nguyên tắc: **1 khung `StudioTopBar` chuẩn 100%** + **1 `StudioTemplateWorkbench` hợp nhất** (lấy **Preview / MDX / JSX** của `SlideKit` làm trung tâm sân khấu, lấy **Props & Đầu vào + Cú pháp sử dụng** của `Remotion` làm Inspector chuẩn bên phải, và hỗ trợ **khung trang/in/tỷ lệ** gọn gàng cho `MDX-Book` / `Video` / `Slide`).

```mermaid
flowchart TB
  subgraph TOP["1. StudioTopBar (Chuẩn hóa 100% ở cả 3 app — 1 dòng, không lặp, không cắt mép)"]
    direction LR
    L["Trái: <StudioName> / Templates / <PurposeLabel>  (3 tầng cố định)"]
    C["Giữa (ẩn gọn): KHÔNG để lặp viewport ở 2 nơi"]
    R["Phải: [4 Theme Swatches]  |  [Media Preset ngắn gọn]  |  [☾/☀]  [◫ Inspector]"]
  end

  subgraph MAIN["2. StudioTemplateWorkbench (Thống nhất bên trong Templates)"]
    direction LR
    subgraph STAGE["Vùng Sân khấu — Phong cách SlideKit"]
      ST1["Thanh tab trên Stage:  [ Preview ]  [ MDX ]  [ JSX ]  ·  <Badge groupTag>  ·  [ Sao chép ]"]
      ST2["Canvas hiển thị mẫu (có khung giấy / tỷ lệ khung hình chuẩn + điều khiển đặc thù như Play/Seek cho Video, Print cho Book, Transition cho Slide)"]
    end

    subgraph INS["Vùng Inspector Phải — Phong cách Remotion"]
      IT1["3 Tab chuẩn:  [ Props & Đầu vào ]  [ Cú pháp sử dụng ]  [ Schema ]"]
      IT2["• Tab Props & Đầu vào: bảng chỉnh live props + nhãn kiểu dữ liệu + giá trị mặc định + mô tả tiếng Việt\n• Tab Cú pháp sử dụng: snippet JSX/MDX hoàn chỉnh + nút Copy\n• Tab Schema: hợp đồng TypeScript interface"]
    end
  end

  TOP --> MAIN
```

### 2.1. Quy chuẩn `StudioTopBar` (đồng bộ 100% ở cả 3 app)

1. **Breadcrumb cố định đúng 3 tầng** (chữ thường/hoa nhất quán, không rò legacy style):
   - `Remotion Studio / Templates / Lesson Intro`
   - `SlideKit Studio / Templates / Lesson Intro` *(bỏ hoàn toàn tầng thứ 4 `"Blueprint Studio"`)*
   - `MDX-Book Studio / Templates / Lesson Intro` *(dùng tên người đọc `Lesson Intro` thay vì `lesson-intro`, đồng thời đưa tên component `VideoLessonIntroScene` / `SlideLessonIntroTemplate` / `BookLessonIntroSection` vào badge gọn trong Stage toolbar)*
2. **Theme Swatches luôn đúng 4 nút** (`Editorial · Modern · Blueprint · Chalkboard`):
   - Loại bỏ nút `"Theo sách"` khỏi `StudioTopBar` của `mdx-book-studio` (nếu cần chế độ `"Theo sách gốc"`, chuyển vào tuỳ chọn nhỏ trong Tab `Props & Đầu vào` hoặc trang `Books / Reader`, **không** để trên thanh Header chung).
3. **Media Preset chuyển thành nhãn cực gọn, chỉ xuất hiện 1 lần (chỉ trên Header, bỏ khỏi toolbar phụ):**
   - `Remotion`: `16:9 · 9:16 · 4:5 · 1:1`
   - `SlideKit`: `16:9 · 4:3` *(thêm mới để Header có đối xứng hình học với 2 app kia)*
   - `MDX-Book`: `Web · Tab · Mob · A4` *(rút gọn từ `Tablet 768 / Mobile 390 / In A4 (794px)` → hết cắt mép phải)*
   - Bổ sung `flex-wrap: nowrap; min-width: 0; overflow: hidden;` cho `ws-topbar-left` và `flex-shrink: 0` cho 2 nút icon cuối (`☾/☀`, `Inspector`) để **không bao giờ bị cắt bởi thanh cuộn dọc**.

### 2.2. Quy chuẩn `StudioTemplateWorkbench` (pha trộn `SlideKit` + `Remotion`)

1. **Bỏ thanh toolbar phụ lặp lại** (`purpose + themeId + title + mediaControls + nút Inspector`). Thay bằng **1 thanh tab mỏng kiểu `SlideKit`** ngay trên đầu sân khấu:
   - Trái: Nhãn `groupTag` (vd `OPENING · 01`) + tên component `PascalCase` (`SlideLessonIntroTemplate` / `VideoLessonIntroScene` / `BookLessonIntroSection`) + badge `themeId` hiện hành.
   - Giữa/Phải: Segmented tabs **`[ Preview ] [ MDX ] [ JSX ]`** (chuẩn hóa từ `SlideKit`) + nút **Sao chép** nhanh khi đang ở tab `MDX` hoặc `JSX`.
2. **Nội dung tab `Preview`:**
   - Giữ khung canvas tinh gọn, canh giữa, đổ bóng nhẹ đồng nhất.
   - Thanh điều khiển đặc thù medium đặt gọn **dưới đáy canvas** (không chen lên Header):
     - `Remotion`: `Play/Pause · Replay · Seek · Player/Static`
     - `SlideKit`: `Prev / Next · Transition`
     - `MDX-Book`: `Chế độ Đọc / In A4`
3. **Inspector bên phải — chuẩn hóa theo `Remotion`:**
   - Đổi nhãn 3 tab từ `Props / Usage / Schema` → **`Props & Đầu vào` | `Cú pháp sử dụng` | `Schema`** (hoặc giữ ngắn gọn `Props | Cú pháp | Schema` nếu màn hình hẹp `< 1280px`).
   - Tab **`Props & Đầu vào`**: hiển thị thống nhất dạng thẻ từng prop (tên prop monospace, kiểu dữ liệu, mặc định, ô nhập liệu chỉnh live ngay nếu template hỗ trợ, mô tả tiếng Việt ngắn gọn).
   - Tab **`Cú pháp sử dụng`**: hiển thị song song đoạn code `<Prefix* />` (JSX) + cú pháp MDX và nút **Copy** 1 chạm.
   - Tab **`Schema`**: bảng hợp đồng `interface <ComponentName>Props`.

### 2.3. Quy ước Đặt tên & Ngăn chặn Lỗi Cũ Tái Diễn

- Mọi `Templates` ở 3 app hiển thị **đúng 1 bộ `purposeLabel`** lấy từ `@webdocs/domain-visuals/templates` (không studio nào tự bịa chuỗi khác).
- Không cho phép bất kỳ chữ legacy nào (`Blueprint Studio`, `Obsidian Kinetic`, `Academic Editorial`, `Theo sách`) xuất hiện trên `StudioTopBar` hoặc breadcrumb.
- Thêm ràng buộc kiểm tra tự động trong `scripts/verify-interface-symmetry.mjs` (dự kiến **Mục 22**) sau khi triển khai.

---

## 3. Lộ trình Đề xuất (chỉ thực hiện sau khi chủ dự án duyệt)

| Giai đoạn | Hạng mục | Tệp chính |
| :--- | :--- | :--- |
| **GĐ 1** | Nâng cấp `@webdocs/studio-shell` (`StudioTopBar` chống cắt mép + `StudioTemplateWorkbench` thanh tab `Preview / MDX / JSX` + `StudioInspectorDrawer` chuẩn Remotion) | `studio-shell/src/components/{StudioTopBar,StudioThemeSwatches,StudioTemplateWorkbench,StudioInspectorDrawer}.tsx`, `studio-shell.css` |
| **GĐ 2** | Đồng bộ Header 3 tầng + Media Preset ngắn gọn + **bỏ lặp controls** trên 3 app (`Remotion`, `SlideKit`, `MDX-Book`) | `remotion-studio/src/App.tsx`, `slidekit-studio/src/app/CatalogApp.tsx`, `mdx-book-studio/src/app/BookStudioApp.tsx` |
| **GĐ 3** | Nối tab `Preview / MDX / JSX` & `Props & Đầu vào + Cú pháp sử dụng` đầy đủ cho cả 3 app | `FocusStageView.tsx`, `StagePreview`, `BookStudioApp.tsx` |
| **GĐ 4** | Khóa CI Mục 22 + chạy `verify:ecosystem:browser` (16/16 PASS) | `scripts/verify-interface-symmetry.mjs` |

---

## 4. Điểm cần Chủ dự án xác nhận trước khi lập `plan-063`

1. **Nhãn tab ở Inspector phải:** bạn thích **`Props & Đầu vào | Cú pháp | Schema`** (nhấn mạnh tiếng Việt rõ như Remotion) hay **`Props | Usage | Schema`** ngắn gọn?
2. **Nút `"Theo sách"` của `MDX-Book Studio`:** đồng ý gỡ khỏi Header chung để cả 3 app có đúng **4 nút Theme** (`Editorial · Modern · Blueprint · Chalkboard`), chuyển `"Theo sách gốc"` vào bên trong tab `Props & Đầu vào` (hoặc trang đọc sách)?
3. **Media Preset trên Header:** đồng ý rút gọn nhãn của `MDX-Book` thành `Web · Tab · Mob · A4` và bổ sung `16:9 · 4:3` cho `SlideKit` để Header 3 app đối xứng 100% và không bị cắt mép?
