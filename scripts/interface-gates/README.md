# Bộ đo ba studio

Mở Remotion Studio, SlideKit Studio và MDX-Book Studio trên Chromium thật rồi đo theo [guide-008](../../docs/guide/guide-008_2026-12-25_mo-ta-chuan-hoa-he-interface-ba-studio.md). Không có nhánh dự phòng tĩnh: thiếu Playwright, máy chủ không lên hoặc đo được 0 mục đều là **đỏ**.

```bash
node scripts/interface-gates/run.mjs <cổng> [--studio remotion|slidekit|mdx] [--mode dev|build] [--only <mục>] [--prune]
```

| Cổng | Đo gì | Tiêu chuẩn |
| --- | --- | --- |
| `source` | Import chéo môn, giá trị ngẫu nhiên hay giờ máy trong mã khung hình (cây cú pháp, không cần trình duyệt) | guide-008 mục 6.4 |
| `open` | Mở mọi mục: trang trống, lỗi console, 404, NaN, KaTeX, LaTeX trần, thừa dấu thoát, khung báo lỗi, dấu trên hình khác dữ liệu | APP-5 |
| `shell` | Ảnh và cấu trúc khung của ba app; nhãn, thứ tự, số đếm. Luôn mở cả ba studio | APP-1, APP-2 |
| `a11y` | axe WCAG 2 A và AA, khung sáng và tối, rộng 1440 và 390 px | APP-4 |
| `theme` | Màu theo vai trò, tương phản chữ và công thức trên nền thật, ảnh trùng giữa hai theme | THM-3, 4, 5 |
| `geometry` | Tràn, cắt, đè chữ, cỡ chữ ở kích thước thiết kế | DOM-4, TPL-2, mục 4.4 |
| `mutations` | Cài 9 lỗi của rev-118 F-04, lỗi F-01 và lỗi công thức M5, M6 của rev-121 vào bản sao tạm, mỗi lỗi phải bị đúng cổng bắt đúng lý do | F-01, F-04 |

- `--only` nhận tên mục, có thể dùng dấu `*`, như in trong báo cáo: `template:concept-definition`, `domain:SignTableView`, `primitive:VennOverlapDiagram`, `example:block-samples`, `screen:overview`, `app`, hoặc mã lỗi cài thử như `venn-empty`.
- `--mode build` luôn chạy lại `npm run build` của studio rồi mở bản build đó.
- `--jobs` là số trang mở cùng lúc (mặc định 4). Cổng mạng bắt đầu từ 5710, đổi bằng `INTERFACE_GATES_PORT` hoặc `--port-base`.
- Báo cáo JSON và cache nằm ở `.interface-gates/` (không đưa vào git). Trong đó `findings` là mọi lỗi đang có, `fresh` là lỗi mới.
- Cần Playwright kèm Chromium cài ở dự án, ở `NODE_PATH` hoặc cài chung (`npm i -g playwright`).

## Danh sách lỗi còn mở

`known-issues.json` ghi các lỗi đã biết, mỗi dòng một lỗi: `gate`, `studio`, `check`, `item`, `at` (theme, khổ, chế độ nơi gặp) và `code` (mã F- của rev-118 hoặc mã tiêu chuẩn của guide-008).

- Gặp lỗi chưa ghi: đỏ. Sửa lỗi, không thêm dòng.
- Dòng đã ghi mà đo không còn thấy: cũng đỏ. Chạy lại với `--prune` để bỏ các dòng đã hết lỗi. `--prune` không bao giờ thêm dòng.
- Một dòng phủ mọi chỗ cùng loại lỗi trong mục đó: mục đã ghi `contrast-text` mà thêm một chữ mờ nữa thì chưa thành đỏ. Vì vậy hãy sửa trọn một mục rồi bỏ dòng, đừng để dòng nằm lâu.
- Danh sách chỉ được ngắn đi, và phải rỗng khi đóng plan-087. Thêm dòng chỉ dành cho người điều phối, khi tự tay sửa tệp.
- CI so sổ này và `scripts/verify-interface/exceptions/` với nhánh đích bằng `node scripts/verify-lists-shrink.mjs --base <nhánh>`: thêm dòng là đỏ, kể cả khi sửa tay.

## Khi giao diện đổi

Mọi bộ chọn DOM nằm ở `adapters/`: `shell.mjs` cho phần khung dùng chung, mỗi studio một tệp cho phần riêng. Các cổng không chứa bộ chọn nào của studio. Ngưỡng nằm ở `lib/standards.mjs`, theo guide-008; bảng màu đọc từ `scene-renderer/src/theme`.

Ngoại lệ THM-4 duy nhất (chủ dự án quyết): ở `primitive:VideoSpotlightMask` và `primitive:SlideFocusSpotlightLens`, chữ dưới màn tối và ngoài mọi ô tiêu điểm là phần làm tối trang trí nên không đo tương phản (`DIMMED_EXEMPT` trong `lib/standards.mjs`). Chữ trong tiêu điểm, nhãn chú thích và tiêu đề vẫn đo đủ 4,5.

Khung app của `studio-shell` đã ghi `data-studio-region`, `data-studio-control`, `data-studio-state`, `data-item-id`, `data-count` và `data-ws-varies`; đổi tên các thuộc tính này thì sửa `adapters/shell.mjs`. Các thuộc tính sau chưa có trong app, thêm vào thì bộ đo tự dùng:

| Thuộc tính | Đặt ở | Để làm gì |
| --- | --- | --- |
| `data-ws-content` | Phần tử chứa nội dung của studio, ở kích thước thiết kế, không gồm nút điều khiển | Đo đúng nội dung |
| `data-ws-varies="content"` | Nội dung riêng của studio nằm trong khung chung | Vùng che khi so ảnh |
| `data-theme-role="background\|surface\|textPrimary\|…"` (tên vai trò trong `scene-renderer/src/theme/contract.ts`) | Phần tử mang chữ hoặc màu của vai trò đó | THM-3 đủ mọi vai trò |
| `data-theme-background="codeBackground …"` | Gốc hình tự mang nền riêng (tấm mã) | THM-3: nền hình chuyên ngành so với đúng vai trò đã khai |
| `data-spotlight-scrim`, `data-spotlight-aperture`, `data-spotlight-note` | Màn tối, ô tiêu điểm, nhãn chú thích của khối đèn rọi | Ngoại lệ THM-4 bên dưới |
| `data-ws-offscreen` | Dải chữ cố ý chạy khuất sau khung, như bánh số của AnimatedNumber | Không tính là chữ bị cắt hay đè |
| `data-text-role="body\|caption\|label"` | Khối chữ | Áp đúng ngưỡng cỡ chữ |

## Giới hạn

- Kiểm `fidelity` chỉ khẳng định hình vẽ đúng dữ liệu đưa vào (bảng xét dấu, bảng biến thiên). Đúng khoa học là việc của DOM-2; thêm hình ở `lib/fidelity.mjs`.
- Chưa có `data-text-role` thì chữ trong SVG tính là nhãn, đoạn từ 60 ký tự tính là thân, còn lại là chú thích.
- Nền dưới chữ là màu chiếm nhiều nhất trong ô chữ sau khi giấu chữ. Chữ nằm vắt qua hai nền thì chỉ xét nền rộng hơn.
