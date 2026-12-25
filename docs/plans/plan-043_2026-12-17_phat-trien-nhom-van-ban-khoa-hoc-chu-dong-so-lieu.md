# Kế hoạch Phát triển Toàn diện Nhóm Văn bản Khoa học, Chữ Động & Số liệu (`plan-043`)

- **Ngày:** 2026-12-17
- **Phạm vi:** `js-interface-packages/remotion-studio/src/lib/primitives/typography/`, `src/lib/primitives/index.ts`, `src/app/showcase/`, `tests/lib/primitives/`
- **Tiền nhiệm (Trước đó):** [rev-037_2026-12-17_danh-gia-nhom-van-ban-khoa-hoc-chu-dong-so-lieu.md](../reviews/rev-037_2026-12-17_danh-gia-nhom-van-ban-khoa-hoc-chu-dong-so-lieu.md)
- **Kế nhiệm (Tiếp theo):** *(Đã hoàn tất toàn bộ GĐ 1–4)*
- **Trạng thái:** ✅ Hoàn thành (Giai đoạn 1–4)

---

## Giai đoạn 1 — Đợt 1: Nền tảng Thiết yếu ✅
- [x] **1.1.** Nâng cấp `VideoTypography.tsx` (`VideoHeading`, `VideoKicker`, `VideoBody`, `VideoCaption`) đọc màu mặc định từ `useVideoTheme()`, hỗ trợ animation tùy chọn.
- [x] **1.2.** Xây dựng `RichMathText.tsx` (văn bản trộn chữ xuôi + `$...$` inline + `**bold**` + `==highlight==`, đồng bộ baseline & motion).
- [x] **1.3.** Xây dựng `ScientificNumber.tsx` (số khoa học $a \times 10^n$, sai số $\pm$, khoảng $[a,b]$, đơn vị SI).
- [x] **1.4.** Xây dựng `BulletRevealList.tsx` (danh sách ý chính động có stagger + `activeIndex` focus).

## Giai đoạn 2 — Đợt 2: Giảng dạy STEM & Video Ngắn ✅
- [x] **2.1.** Xây dựng `AnnotatedEquation.tsx` (chú thích hạng tử công thức bằng đường gióng & nhãn).
- [x] **2.2.** Xây dựng `KaraokeCaption.tsx` (phụ đề tô sáng từng từ theo nhịp timeline).
- [x] **2.3.** Xây dựng `InlineEmphasisText.tsx` (nhấn từ khóa `[[...]]` trong câu bằng marker/underline/glow/pop).
- [x] **2.4.** Xây dựng `RotatingText.tsx` (thay thế cụm từ tại chỗ theo chu kỳ).
- [x] **2.5.** Xây dựng `DeltaMetric.tsx` (số liệu kèm biến động tăng/giảm có màu ngữ nghĩa).

## Giai đoạn 3 — Đợt 3: Chuyên sâu ✅
- [x] **3.1.** Xây dựng `EquationMorph.tsx` (biến đổi biểu thức mượt giữa các bước).
- [x] **3.2.** Xây dựng `ChemFormula.tsx` (chuyển công thức/phản ứng hóa học sang LaTeX chuẩn IUPAC).
- [x] **3.3.** Xây dựng `TimecodeCounter.tsx` (đồng hồ đếm xuôi/ngược/tiến độ bước).
- [x] **3.4.** Xây dựng `QuoteBlock.tsx` (khung trích dẫn / phát biểu định lý).

## Giai đoạn 4 — Tích hợp Showcase, Unit Tests & Kiểm chứng ✅
- [x] **4.1.** Export đầy đủ qua `primitives/typography/index.ts` và `primitives/index.ts` (0 `export *`, 0 `@deprecated`).
- [x] **4.2.** Đăng ký toàn bộ 13 mục vào `registry.tsx`, `subgroups.ts` (`primitives-typography`) — nâng tổng Showcase lên **352 mục**.
- [x] **4.3.** Viết unit tests trong `tests/lib/primitives/typography.test.tsx` (4/4 test cases PASS).
- [x] **4.4.** Chạy `build:libs` (9/9), `tsc --noEmit` (0 lỗi), `vite build` (3263 modules), `vitest` (4/4 files, 16/16 tests PASS), và `verify-interface-symmetry.mjs` (**13/13 PASS**).
