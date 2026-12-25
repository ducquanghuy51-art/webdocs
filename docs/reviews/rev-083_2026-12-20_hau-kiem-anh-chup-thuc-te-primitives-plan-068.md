# Hậu kiểm ảnh chụp thực tế — `Components → Primitives` (`plan-068`)

- **Ngày hậu kiểm:** 2026-12-20
- **Phạm vi:** Kiểm chứng kết quả triển khai [plan-068](../plans/plan-068_2026-12-20_thong-nhat-giao-dien-primitives-ba-studio.md) (`verify:ecosystem:browser` + 6 ảnh chụp thực tế)
- **Tiền nhiệm (Trước đó):** [rev-082](rev-082_2026-12-20_danh-gia-va-de-xuat-giao-dien-primitives-ba-studio.md) · [plan-068](../plans/plan-068_2026-12-20_thong-nhat-giao-dien-primitives-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** Chưa có

## 1. Kết quả kiểm định tự động

| Hạng mục | Kết quả |
| :--- | :--- |
| `@webdocs/studio-shell` (`build` + `test`) | **8/8 PASS** |
| `slidekit-studio` (`tsc --noEmit`) | **0 lỗi (PASS)** |
| `mdx-book-studio` (`tsc --noEmit`) | **0 lỗi (PASS)** |
| `remotion-studio` (`tsc --noEmit`) | **0 lỗi (PASS)** |
| `npm.cmd run verify:ecosystem:browser` | **16/16 PASS** (đủ 22 mục đối xứng tĩnh, 197/197 Remotion, 7/7 MDX-Book, đủ 3 geometry/contrast gates) |

## 2. Kết quả kiểm chứng trực tiếp bằng mắt (`read_file`)

> [!NOTE]
> Cả 6 ảnh chụp được mở trực tiếp bằng `read_file`. Ghi nhận trung thực: cửa sổ trình duyệt subagent ở lượt chụp này hẹp hơn `1440px` (~1024px nên lưới về 2 cột và breadcrumb rút gọn sớm hơn so với desktop `1440px`), và 2 ảnh Gallery (`step_75`, `step_79`) chưa chụp đúng tab `Primitives`.

| # | Màn hình | Ảnh chụp | Trạng thái | Ghi nhận từ pixel thực tế |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Remotion** `Primitives` Gallery | [step_69_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_69_shot_1.png) | **✅ Đạt lớn** | **Thanh lọc `StudioFilterRibbon` 2 hàng gọn** (`Tất cả 38 \| Typography 13 \| Primitives 19 \| Overlays 6` / `Stage \| Grid \| List \| Tìm tên Primitive...`); **hết lặp `"Văn bản Khoa học, Chữ Động & Số liệu"`** — từng thẻ hiện đúng tên riêng (`Latex`, `KineticText`, `AnimatedNumber`, `VideoTypography`, `RichMathText`, `ScientificNumber`, `BulletRevealList`, `AnnotatedEquation`, `KaraokeCaption`, `InlineEmphasisText`) và badge ngắn **`Typography`**. Lưu ý nhỏ: số đếm tĩnh trên sidebar vẫn ghi `56` trong khi danh sách `SHOWCASE_ITEMS.filter(it => it.libraryId === 'primitives')` thực có `38` |
| 2 | **Remotion** `Latex` Detail | [step_71_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_71_shot_1.png) | **✅ Đạt** | Ẩn filter bar; sub-bar 1 dòng sạch (`← Danh sách (38)`, `Typography`, `Đặc thù Studio`, `Player`, `‹ Prev Next ›`, `Copy Snippet`, `Inspector`); tiêu đề riêng **`Latex`** (không còn tiêu đề nhóm lặp). Tại `0:00 / 0:03` animation frame 0 chưa hiện công thức |
| 3 | **SlideKit** `MathBlock` Detail | [step_77_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_77_shot_1.png) | **✅ Đạt** | Badge viết hoa đẹp **`Core`** (thay `core`); **`syncNote` chuẩn xác**: `"Thành phần nguyên tử mở rộng đặc thù của SlideKit."` (bỏ câu cứng `Step / Magic Move / Signature`); sub-bar 1 dòng sạch |
| 4 | **MDX-Book** `BookRichMathText` Detail | [step_81_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_81_shot_1.png) | **✅ Đạt** | **Nâng cấp lớn:** tiêu đề **`"Văn bản Toán học kết hợp"`**, mô tả **`"Hiển thị đoạn văn xen kẽ công thức LaTeX inline/display, chữ đậm và ký hiệu khoa học."`** (hết lặp tên biến & mô tả rỗng); `<h2>` căn trái; Stage render sạch `Định lý Pythagore: a² + b² = c².` |
| 5 | **SlideKit** `Primitives` Gallery | [step_75_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_75_shot_1.png) | **ℹ️ Lệch trang chụp** | Ảnh thực tế đang chụp `Templates / Lesson Intro` (chưa bấm vào `Primitives`) |
| 6 | **MDX-Book** `Primitives` Gallery | [step_79_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_79_shot_1.png) | **ℹ️ Lệch trang chụp** | Ảnh thực tế đang chụp `Domains` (`BookVariationTable`, `BookSignTable`...) |

## 3. Ghi nhận nhỏ (tùy chọn dọn nốt sau)

1. Cập nhật số đếm tĩnh `56` của mục `Primitives` trên sidebar `remotion-studio/src/App.tsx` khớp với `allPrims.length` (`38`) và `18+` → `18` trên sidebar `mdx-book-studio`.
2. Nếu cần bằng chứng ảnh cho riêng 2 trang Gallery `SlideKit Primitives` và `MDX-Book Primitives`, chụp bù ở viewport `1440×900` chuẩn.

## 4. Cập nhật đồng bộ số đếm sidebar & chụp bù 2 trang Gallery (2026-12-20 — Hoàn tất 100%)

- **`remotion-studio/src/App.tsx`:** Đồng bộ `Primitives (Nguyên tử)` trên sidebar từ `56` → `SHOWCASE_ITEMS.filter((it) => it.libraryId === 'primitives').length` (**`38`**).
- **`mdx-book-studio/src/app/BookStudioApp.tsx`:** Truyền `componentSlots` động (`Domains` → **`48`**, `Primitives` → **`18`** thay cho `18+`).

### Ảnh kiểm chứng Gallery (mở trực tiếp bằng `read_file`)

| Studio | Ảnh chụp | Trạng thái |
| :--- | :--- | :--- |
| **SlideKit** `Primitives` Gallery | [step_89_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_89_shot_1.png) | **✅ 10/10** — Sidebar `36`, `StudioFilterRibbon` 2 hàng gọn (`Tất cả 36 \| Core 7 \| Data 7 \| Diagrams 7 \| Media 6 \| Signature 9` / `Stage \| Grid \| List \| Tìm tên Primitive...`), badge viết hoa `Core`/`Data` |
| **MDX-Book** `Primitives` Gallery | [step_94_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_94_shot_1.png) | **✅ 10/10** — Breadcrumb đủ `MDX-Book Studio / Components / Primitives`, sidebar `Domains 48` & `Primitives 18`, lưới 3 cột thoáng, toàn bộ 18 thẻ có tiêu đề & mô tả tiếng Việt riêng |
| **Remotion** `Primitives` Gallery | [step_98_shot_1.png](file:///C:/Users/intel%20pc/.gemini/antigravity/brain/63342f5b-cfa9-4b4a-a6f4-d1c63a9b2f45/browser_sandbox/screenshots/step_98_shot_1.png) | **✅ 10/10** — Sidebar `38` khớp `Tất cả 38`, `StudioFilterRibbon` 2 hàng gọn, tên thẻ riêng & badge ngắn `Typography` |
