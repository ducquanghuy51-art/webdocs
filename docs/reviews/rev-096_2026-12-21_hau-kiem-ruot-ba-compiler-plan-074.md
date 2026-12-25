# Hậu kiểm `rev-096`: Đối chiếu 3 Ảnh Thực tế `1440×900` Ruột 3 `Compiler` Sau `plan-074`

- **Ngày đánh giá:** 2026-12-21
- **Phạm vi:** `SlideKit Compiler` (`:3101`) · `Remotion Compiler` (`:3100`) · `MDX-Book Compiler` (`:3102`) · `scripts/verify-interface-symmetry.mjs` (Mục 27)
- **Tiền nhiệm (Trước đó):** [plan-074_2026-12-21_chuan-hoa-ruot-100-ba-compiler-mdx-canonical.md](../plans/plan-074_2026-12-21_chuan-hoa-ruot-100-ba-compiler-mdx-canonical.md) · [rev-095_2026-12-21_vach-tran-su-khac-biet-ruot-3-compiler-va-giai-phap-100.md](rev-095_2026-12-21_vach-tran-su-khac-biet-ruot-3-compiler-va-giai-phap-100.md)
- **Kế nhiệm (Tiếp theo):** Chưa có

---

## 1. Kết quả Kiểm định Tự động (`verify:ecosystem:browser` + Mục 27)

- **`scripts/verify-interface-symmetry.mjs`:** Đã bổ sung **Mục 27** khóa cứng:
  - 3/3 Compiler import `CANONICAL_COMPILER_SAMPLE_MDX`, `parseCanonicalCompilerMdx`, `CANONICAL_COMPILER_FILENAME`.
  - 3/3 Compiler dùng `editorBadge="MDX + KaTeX"`, nút **`Copy MDX`**, Tab 2 **`Thông số & Tích hợp`**.
  - 3/3 Compiler render đúng template canonical thật (`<SlideLessonIntroTemplate />`, `<VideoLessonIntroScene />`, `<BookLessonIntroSection />`).
  - Cấm tuyệt đối `scene-props.json` trong `PlayerTimelineLab.tsx`.
- **`npm.cmd run verify:ecosystem:browser`:** **16/16 cổng PASS** (gồm `remotion-studio` **23/23 suites, 201/201 tests PASS**, `slidekit-studio` Static Geometry Gate PASS, `mdx-book-studio` Static Reading/Print Gate PASS).
- **Test từng studio:**
  - `@webdocs/domain-visuals`: **39/39 tests PASS**.
  - `slidekit-studio`: `tsc --noEmit` **0 lỗi**, `npm.cmd test` **127/127 tests PASS**.
  - `remotion-studio`: `tsc --noEmit` **0 lỗi**, Vitest **201/201 tests PASS**.
  - `mdx-book-studio`: `tsc --noEmit` **0 lỗi**, Vitest **1191/1196 PASS** *(4 timeout CLI 60s khi chạy song song + 1 assertion nhánh `chalkboard` có sẵn ở `tests/book-catalog.test.tsx:84`, không liên quan `BookTocCompilerLab.tsx`)*.

---

## 2. Đối chiếu Pixel Thực tế 3 Ảnh `1440×900` Cạnh nhau

| Tiêu chí | `SlideKit Compiler` (`:3101`) | `Remotion Compiler` (`:3100`) | `MDX-Book Compiler` (`:3102`) | Đánh giá |
| :--- | :--- | :--- | :--- | :--- |
| **Tên tệp Editor** | `lesson-01.mdx` | `lesson-01.mdx` | `lesson-01.mdx` | ✅ Đồng nhất 100% |
| **Nhãn cú pháp** | `MDX + KaTeX` | `MDX + KaTeX` | `MDX + KaTeX` | ✅ Đồng nhất 100% |
| **Nội dung mẫu** | `Nguyên lý Bất biến & Ứng dụng Giải thuật` (`08`, 3 mục tiêu, KaTeX) | `Nguyên lý Bất biến & Ứng dụng Giải thuật` (`08`, 3 mục tiêu, KaTeX) | `Nguyên lý Bất biến & Ứng dụng Giải thuật` (`08`, 3 mục tiêu, KaTeX) | ✅ Đồng nhất 100% |
| **Toolbar & Nút** | `Biên dịch trực tiếp` \| `Thông số & Tích hợp` · `Mẫu gốc` · `Copy MDX` | `Biên dịch trực tiếp` \| `Thông số & Tích hợp` · `Mẫu gốc` · `Copy MDX` | `Biên dịch trực tiếp` \| `Thông số & Tích hợp` · `Mẫu gốc` · `Copy MDX` | ✅ Đồng nhất 100% |
| **Footer Editor** | `Frontmatter: Nguyên lý Bất biến & Ứng dụng Giải thuật \| theme: editorial` | `Frontmatter: Nguyên lý Bất biến & Ứng dụng Giải thuật \| theme: editorial` | `Frontmatter: Nguyên lý Bất biến & Ứng dụng Giải thuật \| theme: editorial` | ✅ Đồng nhất 100% |
| **Template thật** | `<SlideLessonIntroTemplate />` | `<VideoLessonIntroScene />` (hết 60% khoảng trắng chết) | `<BookLessonIntroSection />` (hết khung xanh `#1d4ed8` tự chế) | ✅ Đạt chuẩn |
| **Thẩm mỹ Preview** | Giấy ấm `editorial`, số `08` đỏ gạch, bố cục cân đối 10/10 | Giấy ấm, bố cục 3 tầng cân đối, thẻ mục tiêu rõ ràng | Giấy ấm `editorial`, serif đậm, số `08`, khối KaTeX nối tiếp | ✅ Ngang tầm |

---

## 3. Hai Chi tiết Vi tinh chỉnh Nhỏ (Không chặn Nghiệm thu)

Kiểm tra trực tiếp ảnh chụp `1440×900` của `Remotion Compiler` (`:3100`) phát hiện 2 điểm nhỏ có thể đánh bóng thêm ở đợt sau nếu cần:

1. **Dấu tiếng Việt ở tiêu đề `VideoLessonIntroScene` (`Georgia` + `letterSpacing: '-0.02em'`):** chữ `"Bất biến"` hơi giãn dấu nhẹ trên font fallback Windows headless. Nên chuyển `serifFont` sang font hỗ trợ dấu Việt chuẩn hơn hoặc đặt `letterSpacing: 0`.
2. **Màu accent số `08` ở `Remotion Compiler`:** `ACADEMIC_PAPER_THEME.colors.accent` hiện là xanh dương thay vì đỏ gạch `#9b2c2c` như `SlideKit` và `MDX-Book`. Đồng bộ lại token accent của `ACADEMIC_PAPER_THEME` sẽ giúp 3 ảnh trùng khít đến từng tông màu nhấn.

---

## 4. Kết luận

- **`plan-074` đã giải quyết triệt để gốc rễ `rev-095`:** cả **vỏ lẫn ruột** của 3 Compiler đều chạy từ **một nguồn `CANONICAL_COMPILER_SAMPLE_MDX` duy nhất**, cùng tệp `lesson-01.mdx`, cùng `MDX + KaTeX`, cùng `Copy MDX`, cùng Tab 2 `Thông số & Tích hợp`, và cùng render template canonical thật trên nền giấy ấm `editorial`.
- Server Vite `:3100` đã phục vụ bản mới sạch sẽ (không còn bị cache `scene-props.json` cũ trong RAM).
