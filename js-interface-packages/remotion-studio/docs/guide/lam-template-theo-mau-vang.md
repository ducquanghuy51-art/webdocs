# Cách làm một template theo mẫu vàng

Mẫu vàng: `src/lib/video/templates/theory/concept-definition/`. Hợp đồng: `docs/design/design-005` ở gốc kho và `@webdocs/domain-visuals/contracts`.

## Một template gồm

Mỗi template có một thư mục trong nhóm của nó, tên thư mục là mã mục đích.

| Tệp | Nội dung |
| --- | --- |
| `profile.ts` | `TemplateProfile` đủ 9 phần, có ba mẫu `typical`, `shortest`, `longest`: tiếng Việt thật, đúng khoa học |
| `Video…Scene.tsx` | Hàm `Body` và lời gọi `defineVideoTemplate({profile, Body, stagger, enterFrames})` |

Sau đó xuất cả hai từ `index.ts` của nhóm, bọc component trong `registry.ts` bằng `withSample(Component, profile)`, và khai báo trang demo bằng `createTemplateItem({..., contract})`.

`defineVideoTemplate` đã lo: kiểm dữ liệu (thiếu, sai dạng, vượt sức chứa, LaTeX hỏng) và báo lỗi ngay trong cảnh; nền, vùng an toàn, lề; mọi prop gốc như `eyebrow`, `title`, `footer`, `highlights`; thanh tiến độ; nhịp dựng cảnh và giữ hình cuối; thu nội dung khi cao hơn khung. `Body` không viết lại các phần này và không tự thay dữ liệu thiếu.

## Luật cho `Body`

- `Body` nhận `data`, `scene`, `stagger`. Màu và phông lấy từ `scene.theme`, cỡ chữ từ `scene.type`, khoảng cách từ `scene.space(bậc)`.
- Mọi chuyển động đi qua `scene.progress(start, frames)`. Cảnh ngắn thì nhịp tự nhanh lên để vẫn giữ hình cuối. Khối tự nhận `delayFrames` thì lấy giá trị từ `scene.timing(...)`.
- `enterFrames` trả về khung hình mà mọi thứ đã hiện xong. `rules.enterFrames` trong hồ sơ là giá trị đó của mẫu điển hình.
- Chuyển động theo thứ tự dạy học: nêu ý, đưa công thức, giải thích từng phần, rồi nêu điều kiện. Không thêm chuyển động chỉ để trang trí.
- Một điểm nhấn duy nhất mang màu `accent`. Phần khác dùng chữ chính, chữ phụ và khoảng trắng; không đóng hộp trong hộp.
- Chữ vẽ bằng `TemplateText`, công thức chính bằng `FitFormula`, ghi chú bằng `VideoCallout`.
- Khung hẹp hơn 4:3 xếp dọc: điểm nhấn chiếm trọn bề ngang, phần giải thích xuống dưới.
- Import thẳng tệp của layout và primitive, không import `@lib/primitives` hay `@lib/general`, để không tạo vòng import.

## Kiểm trước khi xong

1. Thêm template vào `tests/lib/video/templateContract.test.tsx`: `validateTemplateProfile(profile)` rỗng, ba mẫu không báo lỗi, 45 khung cuối đứng yên, giảm chuyển động cho ra khung cuối.
2. Chụp ba mẫu ở 4 theme và 4 khổ 1920×1080, 1080×1080, 1080×1350, 1080×1920, ở một khung giữa chừng và khung cuối. Yêu cầu: không tràn, không đè, chữ thân từ 24 px, chú thích từ 18 px, tương phản từ 4,5.
3. Xem lần lượt các khung giữa chừng: mỗi lúc chỉ có một thứ mới để nhìn.
4. Xuất thử video và so một khung với xem trước.
5. Chạy `npm run interface:check -- --prune` ở gốc kho.
