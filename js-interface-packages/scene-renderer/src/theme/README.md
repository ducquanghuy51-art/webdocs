# Theme của hệ interface

Bốn theme chỉ được khai báo ở `sources/`. Nơi khác đọc qua `@webdocs/scene-renderer/theme`, không chép mã màu.

| Tệp | Nội dung |
| --- | --- |
| `contract.ts` | Kiểu, tên vai trò, giới hạn, phép kiểm |
| `sources/<theme>.ts` | Màu, phông, góc, nét của một theme |
| `tone-icons.ts` | Nét vẽ biểu tượng của năm sắc thái, chung cho hộp ghi chú ở ba studio |
| `tuning.ts` | Phần ba studio được chỉnh, mỗi mục kèm lý do |
| `resolve.ts` | Lấy theme đã chọn bản và áp tinh chỉnh |

## Dùng trong studio

```ts
import { resolveTheme, resolveSyntaxColor, themeCssRule, themeCssVars, withAlpha } from '@webdocs/scene-renderer/theme';

const theme = resolveTheme('blueprint', 'screen', 'slide');
theme.colors.accent;                            // màu theo vai trò
theme.stroke.primary;                           // nét đã nhân hệ số của slide
resolveSyntaxColor(theme.colors, 'keyword');    // màu cú pháp mã
withAlpha(theme.colors.scrim, 0.3);             // bóng, màn tối

<div style={{ ...themeCssVars(theme), colorScheme: theme.mode }} />
themeCssRule('.reader', resolveTheme('blueprint', 'paper', 'book'));  // chuỗi CSS, dùng được ở máy chủ
```

- Bản `screen` và `paper` có ở mọi studio. `sepia` và `night` chỉ có ở sách.
- Mã theme lạ hoặc bản không hợp với phương tiện là lỗi.
- Biến CSS: màu `--theme-<vai-trò>`, `--theme-series-1..6`, `--theme-tone-<sắc-thái>-ink|soft|border`; còn lại `--theme-font-*`, `--theme-size-*`, `--theme-line-height-*`, `--theme-letter-spacing-*`, `--theme-space-4..64`, `--theme-radius-*`, `--theme-stroke-*`, `--theme-border-style`, `--theme-measure`.
- Màu mang nghĩa phải lấy theo vai trò. Không dùng `currentColor` cho chúng, vì màu sẽ đổi theo chữ bao quanh.
- `highlight` dành cho nét và chữ lớn. Sắc thái luôn đi kèm biểu tượng hoặc chữ.

## Nạp phông

`theme.fonts.faces` liệt kê mọi kiểu chữ theme cần. Studio import đúng các tệp `css` đó từ gói `@fontsource`, không tải từ mạng, và chỉ dùng độ đậm có trong danh sách. Bộ gộp mã cần import tĩnh, vì vậy nên có test so các dòng import với `faces`. Trước khi xuất video, chờ từng kiểu chữ:

```ts
await Promise.all(theme.fonts.faces.map((f) => document.fonts.load(`${f.style} ${f.weight} 1em "${f.family}"`, 'Đạo hàm ở mỗi điểm')));
```

`fonts.load` không báo lỗi khi chưa có `@font-face`; nó trả về danh sách rỗng. Phải kiểm danh sách đó.

Nunito và Patrick Hand không có chữ Hy Lạp. Ký hiệu như α, Δ trong Chalkboard cần viết bằng KaTeX.

## Thêm theme thứ năm

1. Thêm mã vào `CANONICAL_THEME_IDS` trong `src/types.ts`. TypeScript sẽ chỉ ra các bảng còn thiếu.
2. Tạo `sources/<mã>.ts` với đủ hai bản, sepia và đêm, rồi thêm vào `sources/index.ts`.
3. Thêm dòng cho theme mới vào bảng 4.3 trong `tests/theme-sources.test.ts`, sửa số theme (4) trong các test, rồi chạy `npm test`. Bộ kiểm tự quét theme mới về tương phản, màu chuỗi, người mù màu đỏ–lục và phông.
4. Xem ở cả bốn bản trước khi dùng; test không chấm được vẻ đẹp.
