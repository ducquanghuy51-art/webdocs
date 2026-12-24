# Hậu kiểm Bằng Ảnh Chụp Thực Tế (`1440×900`): Hoàn tất Dọn Sạch Double Shell & Vỡ Layout `Templates` (`plan-064`)

- **Ngày đánh giá:** 2026-12-20
- **Phương pháp:** Mở trực tiếp 3 app ở độ phân giải **`1440×900`** (`http://localhost:3100`, `:3101`, `:3102`), vào `Templates → Lesson Intro` (`Editorial`), tự kiểm tra từng pixel trên ảnh chụp thực tế **và** chạy toàn bộ cổng kiểm định hệ sinh thái `npm.cmd run verify:ecosystem:browser`.
- **Tiền nhiệm (Trước đó):** [plan-064](../plans/plan-064_2026-12-20_don-sach-double-shell-va-sua-vo-layout-templates-ba-studio.md) · [rev-074](rev-074_2026-12-20_tu-danh-gia-anh-chup-thuc-te-templates-ba-studio.md) · [rev-073](rev-073_2026-12-20_hau-kiem-thong-nhat-header-va-template-workbench-plan-063.md)
- **Kế nhiệm (Tiếp theo):** *(Đã nghiệm thu cả CI `16/16` lẫn ảnh thật `1440×900`)*

---

## 1. Bảng Đối Chiếu Trước / Sau trên Ảnh Chụp Thực Tế (`1440×900`)

| Tiêu chí nhìn thấy bằng mắt | Trước `plan-064` (`rev-074`) | Sau `plan-064` (`rev-075`) | Trạng thái |
| :--- | :--- | :--- | :---: |
| **Header (`StudioTopBar`)** | `MDX-Book` viết dính `LessonIntro` | Cả 3 app thống nhất **100%**: `Remotion / SlideKit / MDX-Book Studio / Templates / Lesson Intro` · 4 nút Theme · Media Preset gọn · icon đủ không cắt mép | ✅ PASS |
| **Double Toolbar** | `SlideKit` có 2 thanh `Preview / MDX / JSX` + 2 icon `Inspector` + rò chữ `"Academic Editorial"`; `Remotion` chèn khối tài liệu khổng lồ trước Player | **0 double toolbar** ở cả 3 app; **`"Academic Editorial"` đã biến mất hoàn toàn** | ✅ PASS |
| **Lặp tên trên Workbench** | `Remotion` lặp `VideoLessonIntroScene \| editorial \| VideoLessonIntroScene` | Chỉ hiển thị **1 lần duy nhất** (`VideoLessonIntroScene \| editorial`) | ✅ PASS |
| **Thanh tab `Preview / MDX / JSX / Inspector`** | Gãy 2 dòng trên `SlideKit` | Nằm gọn **1 dòng duy nhất** trên cả 3 app | ✅ PASS |
| **Inspector phải (`Props & Đầu vào \| Cú pháp \| Schema`)** | Tab `Schema` rớt dòng 2 (do CSS cũ `grid-template-columns: 1fr 1fr`); thanh cuộn ngang; cắt chữ `Khôi p...`, `chalkbo...`, `1-Cli...` | **3 tab nằm gọn 1 dòng**; **0 thanh cuộn ngang**; `Khôi phục`, `1-Click`, 4 nút theme **2×2** hiển thị trọn vẹn | ✅ PASS |
| **Thanh thừa ở `MDX-Book`** | 2 nút `Xem theo mục chọn / Hiện cả 28 templates` đẩy lệch vị trí workbench | Dời gọn xuống `stageFooter`; thanh `StudioTemplateWorkbench` thẳng hàng pixel với `Remotion` & `SlideKit` | ✅ PASS |
| **Khung `16:9` & Status Bar dưới đáy** | `Remotion` cắt nửa dưới Player; `SlideKit` & `MDX-Book` mất/cắt status bar | Toàn bộ khung `16:9` / card sách + controls 1 dòng + **status bar dưới đáy hiện trọn vẹn** trong `1440×900` | ✅ PASS |

## 2. Bằng Chứng Kiểm Chứng

- **Ảnh chụp thực tế sau khi sửa (`1440×900`):**
  - `Remotion Studio`: `step_22_shot_1.png`
  - `SlideKit Studio`: `step_24_shot_1.png`
  - `MDX-Book Studio`: `step_26_shot_1.png`
- **Cổng kiểm định toàn hệ sinh thái:** `npm.cmd run verify:ecosystem:browser` → **`✔ TOAN BO 16/16 CONG KIEM DINH HE SINH THAI PASS!`** (`exit code 0`, `5m11s`).
  - `@webdocs/studio-shell` (GĐ 1): `build` PASS, **5/5** tests PASS.
  - `remotion-studio`: `tsc` PASS, **22/22 files (197/197 tests) PASS**.
  - `slidekit-studio`: `tsc` PASS, **127/127 PASS**, `verify:geometry` **PASS** (4 WCAG AA themes + 75 audit items).
  - `mdx-book-studio`: `tsc` PASS, **5/5 files (7/7 tests) PASS**, `verify:geometry` **PASS** (4 WCAG AA themes + 86 audit items read/print), `vite build` **3.11s**.

## 3. Ghi chú Nhỏ Còn Lại (Không Chặn Nghiệm Thu)

- `Remotion Studio` ở `step_22_shot_1.png` được chụp đúng lúc frame `0:00 / 0:03` (animation fade-in đầu video nên nền kem trống); nhấn `Replay` hoặc scrub qua frame đầu sẽ hiển thị nội dung đầy đủ.
- Console `Remotion Studio` vẫn có log `ThumbnailErrorBoundary: No video config found` ở component thumbnail phụ — có thể xử lý riêng nếu chủ dự án muốn làm sạch console ở đợt sau.
