# Cách làm một template sách theo mẫu vàng

Mẫu vàng là "Định nghĩa khái niệm" (`src/lib/book/templates/theory/book-concept-definition-*`). Hợp đồng (tên trường, sức chứa, hồ sơ 9 phần) ở `docs/design/design-005` của kho Web Docs; khi tài liệu này và mã hợp đồng khác nhau thì mã đúng.

Một template chỉ cần ba thứ. Khung, chú thích lề, phần chân, kiểm dữ liệu, co theo bề rộng và in đã có ở `templates/shared`.

## 1. Hồ sơ và dữ liệu mẫu: `book-<id>-profile.ts`

Không nhập React. Khai `TemplateProfile<"book", "<id>">` tên `book<PascalName>Profile`:

- `fields`: mỗi trường riêng một câu.
- `capacity`: `{ characters: { min, ideal, max } }`, thêm `items` cho danh sách. `overflow.strategy: "error"` thì sức chứa được kiểm cả lúc dựng.
- `focalPoint`, `layout`, `rules.pageBreak`.
- `samples`: `typical`, `shortest`, `longest`; tiếng Việt thật, đúng khoa học. `shortest` nằm trong 20% đầu, `longest` có đủ trường tùy chọn và nằm trong 20% cuối của mỗi khoảng.
- `docs.jsx`: ví dụ chạy được. Không có `docs.mdx`: trình biên dịch sách không nhận thẻ template.

## 2. Component: `book-<id>-section.tsx`

- Kiểu props là `TemplateProps<"book", "<id>">`, không khai thêm, không dùng tên cũ.
- Trả về `<BookTemplateSection profile props eyebrow="<nhãn mặc định>" body={() => ...} />`. `body` chỉ chạy khi dữ liệu đạt, nên không cần `??` và không lấy dữ liệu mẫu để lấp chỗ thiếu.
- Chữ: `<BookText text={...} />`. Công thức đứng riêng: `<BookDisplayFormula latex={...} />`, tối đa một công thức làm điểm nhấn.
- Chia chỗ bằng layout trong `lib/layouts`. Ghi chú: `BookCallout`.

## 3. Đăng ký

Xuất component và hồ sơ ở `theory/index.ts` (hay nhóm tương ứng) và `lib/index.ts`; ghi `profile` vào `registry.ts`; trang demo dùng `profile.samples.typical`.

## Luật trình bày

- Không viết mã màu. Một mảng màu nhấn duy nhất; không đóng hộp bên trong hộp.
- Cỡ chữ tính bằng `em` (theo cỡ người đọc chọn), khoảng cách dùng `--theme-space-*`. Chữ nhỏ nhất 12px.
- Chỉ dùng `data-part` chưa có trong CSS của theme (tránh `title`, `label`, `caption`, `summary`, `statement`), nếu không theme sẽ chồng kiểu lên.
- Công thức dài thì tách dòng bằng `gathered` hoặc `aligned`; tự thu cỡ có sàn 0,75.
- Số định nghĩa do người viết ghi ở `eyebrow` ("Định nghĩa 2.1": chương 2, mục 1).

## Kiểm trước khi xong

1. `validateTemplateProfile(profile)` trả danh sách rỗng; thêm test như `tests/book-gold-template.test.tsx`.
2. Mở bằng Chromium: 4 theme × 4 kiểu đọc × 3 cỡ chữ ở bề rộng 360, 768, 1200; ba mẫu: không tràn, tương phản ≥ 4,5, dòng thân bài không quá 75 ký tự trên màn hình rộng.
3. In PDF A4 và A5 thật, xem từng trang: không cắt giữa công thức hay giữa hộp.
