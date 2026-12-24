# Đánh giá & Thiết kế Chuẩn hóa `rev-092`: Đồng bộ Tên 3 `Compiler` & Đặc tả Giao diện Chung cho `Studio Lab`

- **Ngày tạo:** 2026-12-20
- **Phạm vi:** `remotion-studio` (`:3100`) · `slidekit-studio` (`:3101`) · `mdx-book-studio` (`:3102`) · `@webdocs/studio-shell`
- **Tiền nhiệm (Trước đó):** [rev-091_2026-12-20_hau-kiem-anh-chup-studio-lab-that-plan-072.md](rev-091_2026-12-20_hau-kiem-anh-chup-studio-lab-that-plan-072.md)
- **Kế nhiệm (Tiếp theo):** [plan-073_2026-12-20_xay-studio-lab-va-compiler-workbench-dung-chung.md](../plans/plan-073_2026-12-20_xay-studio-lab-va-compiler-workbench-dung-chung.md)

---

## 1. Đã Thực hiện: Đồng bộ Tên 3 `Compiler` trong `Studio Lab`

| Studio | Tên cũ (Lộn xộn) | Tên mới (Chuẩn 100%) | Tệp đã cập nhật |
| :--- | :--- | :--- | :--- |
| **`slidekit-studio`** | `MDX Deck Compiler` | **`SlideKit Compiler`** | [CatalogApp.tsx](../../js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx), [MdxCompilerLab.tsx](../../js-interface-packages/slidekit-studio/src/app/components/MdxCompilerLab.tsx) |
| **`remotion-studio`** | `Player & Frame Timeline Lab` / `Player & Live Scene Compiler` | **`Remotion Compiler`** | [App.tsx](../../js-interface-packages/remotion-studio/src/App.tsx), [PlayerTimelineLab.tsx](../../js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx) |
| **`mdx-book-studio`** | `MDX Book TOC & Compiler Lab` / `TOC & Compiler` / `MDX Book Live Compiler` | **`MDX-Book Compiler`** | [BookStudioApp.tsx](../../js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx), [BookTocCompilerLab.tsx](../../js-interface-packages/mdx-book-studio/src/app/lab/BookTocCompilerLab.tsx) |

*(Đã đồng bộ luôn kiểm tra Mục 25 trong [verify-interface-symmetry.mjs](../../scripts/verify-interface-symmetry.mjs).)*

---

## 2. Chẩn đoán Sự Khác biệt & Bất nhất (từ 9/9 Ảnh chụp Thực tế `1440×900`)

Sau khi chụp mới **9/9 ảnh `1440×900`** của cả 3 studio, dù cả 9 tab đều đã chạy thật và không còn thanh HSG rò rỉ, **giao diện giữa 3 app vẫn bộc lộ 8 điểm bất nhất rõ rệt**:

| Tiêu chí | `SlideKit` (`:3101`) | `Remotion` (`:3100`) | `MDX-Book` (`:3102`) |
| :--- | :--- | :--- | :--- |
| **1. Nền Editor trong `Compiler`** | **Light editor** (nền trắng `#fff`, chữ đen) | **Dark editor** (nền `#020617`, chữ sáng) | **Dark editor** (nền `#0f172a`, chữ sáng) |
| **2. Nền vùng Preview / Letterbox** | **Đen đặc (`#000`)** trên/dưới slide (từ `<SlideDeck>` bên trong) | Xám sáng (`#f1f5f9`) có khung trắng + viền `Safe Area` vàng đứt nét | Giấy kem / Xám nhạt (`#cbd5e1` khi bật `A4`) |
| **3. Thanh Toolbar trên cùng** | Prefix `Slide Engine /` + tab `Biên dịch trực tiếp \| Next.js App Router` + `Xuất PDF` + **`Mẫu gốc`** (thiếu `Copy`) | `1920×1080 · 30fps · 16:9` + `Player sống` + `Safe Area` (**thiếu `Mẫu gốc` & `Copy`**) | `6 blocks · LIVE` + tab `Biên dịch trực tiếp \| Sách mẫu (7)` + `Web \| Print A4` + **`Mẫu gốc` + `Copy MDX`** (**đầy đủ nhất**) |
| **4. Tỷ lệ Split-Pane `Compiler`** | Flush **`50% / 50%`** không khe hở ngoài | **`5 / 7` (`42% / 58%`)** dạng 2 card bo tròn cách `16px` | **`1fr / 1.15fr` (`46% / 54%`)** dạng 2 card bo tròn cách `14px` |
| **5. Header `StudioTopBar` góc phải** | **Thiếu** nút bật/tắt Inspector | Có nút bật/tắt Inspector | Có nút bật/tắt Inspector |
| **6. Khung Lab 1 & Lab 2** | **Split-pane**: Stage trái + Inspector 3 tab phải (`Thư viện \| Tinh chỉnh \| Mã nhúng`) | **Split-pane**: Stage trái + Inspector 3 tab phải (`Thư viện \| Tinh chỉnh/Timeline \| Mã nhúng`) | **Stacked dọc** (thanh điều khiển nằm trên preview, không tận dụng chiều ngang) |
| **7. Bộ token màu / border** | `zinc` (`Tailwind`) | `slate` (`Tailwind`) | `var(--ws-*)` (inline CSS) |
| **8. Nút hành động trong Editor** | Báo lỗi compile + reset `Mẫu gốc` | Báo `LIVE COMPILED` / `SYNTAX ERROR` + `FPS / Tổng frames` ở chân | Báo `6 blocks · LIVE` / lỗi cú pháp + `Mẫu gốc` + `Copy MDX` |

---

## 3. Đặc tả Giao diện Chuẩn hóa Chung cho Tất cả `Studio Lab` (Tích hợp Điểm mạnh của cả 3 App)

Đề xuất xây dựng **2 shell component dùng chung trong `@webdocs/studio-shell`**:

### 3.1. `<StudioLabWorkbench />` — Dùng cho **Lab 1 & Lab 2** (6/9 tab)
- **Tích hợp điểm mạnh:**
  - *Từ `SlideKit`:* bố cục **Split-Pane cao toàn khung** (`Stage` trái `min-h-0 flex-1` + `Inspector 3 tab` rộng cố định `360px` bên phải: `Thư viện | Tinh chỉnh/Timeline | Mã nhúng`).
  - *Từ `Remotion`:* thanh **Transport Bar gọn chuẩn dưới Stage** (`Play/Pause` | `Chạy lại` | `Scrubber` | `Frame/Time` | `Speed 0.25x–1.5x`).
  - *Từ `MDX-Book`:* badge trạng thái + tùy chọn `reducedMotion` & đối chiếu trực tiếp (Web/A4 hoặc Scene A/B).
- **Toolbar 1 hàng duy nhất cao `44px`:**
  - Trái: `Tên Lab` + pill số lượng (`32 hiệu ứng` / `20 hiệu ứng` / `21 presets`) + filter chips gọn.
  - Phải: tối đa 2 nút chế độ (`So sánh A/B` / `Chế độ đọc` / `reducedMotion`).

### 3.2. `<StudioCompilerWorkbench />` — Dùng cho **3 `Compiler`** (`SlideKit Compiler`, `Remotion Compiler`, `MDX-Book Compiler`)
- **Bố cục chuẩn 100% trên cả 3 studio:**
  - **Toolbar cao `44px`:**
    - Trái: `<Ten> Compiler` + **status badge xanh/đỏ (`LIVE · N items` / `N lỗi cú pháp`)** *(lấy từ Remotion & MDX-Book)* + segmented tab chuyển chế độ phụ (`Biên dịch trực tiếp` | `Tab phụ: Next.js / Sách mẫu / Export Spec`) *(lấy từ SlideKit & MDX-Book)*.
    - Phải: **nút đặc thù medium** (`Xuất PDF` / `Safe Area + Player sống` / `Web | A4 794px`) + bộ 2 nút chuẩn bắt buộc ở mọi studio: **`Mẫu gốc`** *(lấy từ SlideKit)* + **`Copy`** *(lấy từ MDX-Book)*.
  - **Thân Split-Pane `48% / 52%`, khoảng cách `12px`, dùng chung token `--ws-*`:**
    - **Cột trái (Editor Pane):** Header chuẩn `filename` + `engine tag` (`MDX + KaTeX` / `JSON + Remotion` / `MDX + GFM + KaTeX`); **một tông màu Editor thống nhất** theo `shellDark` (sáng ở light mode hoặc `slate-950` ở dark mode — chấm dứt cảnh 1 app trắng, 2 app đen!); thanh lỗi cú pháp đỏ chuẩn dưới đáy; thanh thông số phụ (frontmatter / `FPS & Tổng frames` / `blocks count`).
    - **Cột phải (Live Preview Pane):** nền chung **`--ws-canvas` (`#f1f5f9`)** thay cho nền đen đặc `#000` của `<SlideDeck>`; thanh chú thích/điều khiển mảnh dưới đáy.

### 3.3. Bảng Chọn Điểm mạnh Từ Mỗi Studio

| Nguồn | Điểm mạnh được giữ làm chuẩn chung |
| :--- | :--- |
| **`SlideKit`** | Split-pane `Inspector 3 tab`, chất lượng thumbnail/scene thật, nút `Mẫu gốc`, tab phụ `Next.js App Router` |
| **`Remotion`** | Transport Bar tất định, status `LIVE COMPILED` / `SYNTAX ERROR`, overlay `Safe Area`, `MotionGlyphSwatch` + `FPS / frames` |
| **`MDX-Book`** | Toolbar đầy đủ nhất (`status pill` + `mode tabs` + `Web/A4` + `Mẫu gốc` + `Copy`), dùng token `var(--ws-*)` gọn sạch, nền preview nhẹ mắt |

---

## 4. Lộ trình Triển khai Đề xuất (`plan-073`)

Nếu chủ dự án đồng ý đặc tả trên, có thể lập **`plan-073`** gồm 3 bước gọn:
1. **GĐ 1 — `@webdocs/studio-shell`:** thêm `<StudioLabWorkbench />` và `<StudioCompilerWorkbench />` dùng chung token `--ws-*` (kèm đồng bộ nút Inspector trên `StudioTopBar` ở `SlideKit`).
2. **GĐ 2 — Áp dụng `<StudioCompilerWorkbench />` cho cả 3 Compiler** (`SlideKit Compiler`, `Remotion Compiler`, `MDX-Book Compiler`): thống nhất tông Editor, thanh `Mẫu gốc` + `Copy`, nền preview sáng `#f1f5f9` (khử nền đen `#000` ở `SlideKit`).
3. **GĐ 3 — Áp dụng `<StudioLabWorkbench />` cho 6 Lab còn lại** (chuyển 2 Lab của `MDX-Book` sang split-pane gọn gàng), bổ sung CI guard + chụp lại 9/9 ảnh `1440×900` nghiệm thu.
