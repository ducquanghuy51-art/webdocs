# Cách làm một template theo mẫu vàng

Mẫu vàng: `src/lib/slide/templates/theory/concept-definition/`. Hợp đồng: `docs/design/design-005` (mục 3) và `@webdocs/domain-visuals/contracts`.

## Một template gồm

| Tệp | Nội dung |
| --- | --- |
| `samples.ts` | Ba mẫu `typical`, `shortest`, `longest`: bài thật, tiếng Việt, đúng khoa học |
| `profile.ts` | `TemplateProfile` đủ 9 phần và hai hàm `buildSlide…Mdx/Jsx` |
| `Slide…Template.tsx` | Hàm `Body` và một dòng `defineSlideTemplate(profile, Body)` |
| `index.ts`, `entries.ts`, `meta.ts` | Đăng ký vào danh mục |

`defineSlideTemplate` đã lo: kiểm props (thiếu, sai tên, sai dạng, vượt sức chứa, LaTeX hỏng) và báo lỗi trên slide; nền theo theme; `eyebrow`, `sectionCode`, `title`, `subtitle`, `footer`, `source`, `sectionTag`; thu nội dung khi cao hơn khung. `Body` không viết lại các phần này và không tự thay dữ liệu thiếu bằng mẫu.

## Luật cho `Body`

- Props là `TemplateProps<'slide', '<id>'>`, không khai lại kiểu và không đặt tên riêng.
- Màu, phông, cỡ chữ, khoảng cách chỉ lấy từ `useSlideTheme()`. Khoảng cách theo thang 4–64.
- Một điểm nhấn duy nhất: một khối có vạch `accent`. Phần khác dùng chữ chính, chữ phụ, khoảng trắng.
- Không đóng hộp trong hộp. Ghi chú, điều kiện dùng `SlideCallout` sắc thái `neutral`.
- Trường chữ vẽ bằng `SlideRichMathText`; công thức chính bằng `FitMath`.
- Hiện theo bước bằng `TemplateStep order={n}`; trạng thái đầu phải đọc được. `rules.steps` đếm cả trạng thái đầu.
- Bố cục hai vùng trở lên dùng layout trong `src/lib/layouts` (`primary`/`secondary`, `items`, `left`/`right`, `focus`/`aside`).

## Kiểm trước khi xong

1. `validateTemplateProfile(profile)` trả về rỗng (xem `tests/lib/slide/templates/gold-template.test.tsx`).
2. Chụp ba mẫu ở 4 theme, khung 1280×720 và 960×720: không tràn, không đè, chữ từ 14 px, tương phản từ 4,5.
3. Chụp bước đầu, bước cuối; in `?print=1` và mở lại PDF.
4. Ví dụ MDX biên dịch được, ví dụ JSX dịch được và giữ đúng công thức.
