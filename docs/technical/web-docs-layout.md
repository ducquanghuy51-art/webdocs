# Thư mục Web Docs: ba dự án nối nhau thế nào

Viết ngày 07/12/2026 (M9 nhóm 1, chỉ khảo sát, không sửa mã). Mô tả đúng thực tế tại thời điểm viết; đổi thì cập nhật file này.

`D:\Docs Business\Web Docs` có ba dự án, **mỗi dự án một kho git riêng**, không có `package.json`, `README.md` hay `AGENTS.md` ở gốc:

| Dự án | Là gì | Kho git (nhánh gốc) | Quy tắc riêng |
|---|---|---|---|
| `mdx-book` | Thư viện mdx-books (biên dịch sách MDX, trình đọc, theme) và web xem trước `demo/` | có, commit mới nhất ở thời điểm viết: `03b6e7d` | `mdx-book/AGENTS.md` |
| `fastdocs` | Web bán sách Next.js (tài khoản, quyền đọc, tủ sách) | có, `06fd675`; remote `ducquanghuy51-art/fastdocs` | `fastdocs/AGENTS.md` |
| `JS Packages` | Bộ thư viện `fast*` (tính toán, vẽ hình): `JS-Compute Packages` (fastgeo, fastcalc, fastgraph, faststats, JSAtlas) và `JS-Interface Packages` (Remotion-Components) | có, `17a5b7e`; remote `ducquanghuy51-art/JS-Packages` | `JS-Compute Packages/AGENTS.md` |

## Ai dùng gì của ai

Các dự án nối nhau bằng **file đóng gói `.tgz` chép tay** vào thư mục `vendor/`, không có liên kết trực tiếp.

| Dự án dùng | Lấy gì | Từ đâu | Phiên bản đang gắn |
|---|---|---|---|
| `mdx-book` | `fastgeo` | `mdx-book/vendor/fastgeo-2.4.0.tgz` (`devDependencies`, chỉ để dựng sách mẫu) | 2.4.0 |
| `mdx-book` | `fastcalc.js` | `mdx-book/vendor/fastcalc.js-1.0.0.tgz` (`devDependencies`) | 1.0.0 |
| `fastdocs` | `mdx-books` | `fastdocs/vendor/mdx-books-0.31.0.tgz` (`dependencies`) | **0.31.0**, trong khi `mdx-book` là 0.32.3 (đã chậm hai bản) |
| `JS Packages` | không dùng dự án nào ở trên | | |

`fastdocs` đọc sách đã đăng ở thư mục `fastdocs/.published` (biến `MDX_PUBLISHED_DIR=.published`). `mdx-book` có thư mục `.published` **riêng** (git bỏ qua cả hai). Hai bản không giống nhau: `fastdocs/.published` có `block-samples`, `calculus-intro`, `calculus-models`, `derivative`, `derivative-showcase`; `mdx-book/.published` có `calculus-models`, `modern-sample`, `notebook-sample`. Muốn FastDocs thấy sách `notebook-sample` thì phải đăng lại và chép sang, hiện làm tay.

## Chưa rõ nguồn của `fastgeo` và `fastcalc.js`

Hai `.tgz` trong `mdx-book/vendor/` **không khớp** với `JS Packages`:

| Gói | `.tgz` ở `mdx-book` | Thư mục trong `JS Packages` |
|---|---|---|
| fastgeo | tên `fastgeo`, **2.4.0** | `fastgeo-ver-2`, tên `fastgeo`, **2.0.0** |
| fastcalc | tên `fastcalc.js`, **1.0.0** | `fastcalc-ver-2`, tên `fastcalc`, **2.0.0** (tên gói cũng khác) |

Kho `JS Packages` chỉ có một commit (`17a5b7e`, "initial commit") nên git không cho biết lịch sử. **Kết luận: chưa chứng minh được hai `.tgz` đó sinh ra từ `JS Packages`**; có thể chúng đến từ bản `fast*` cũ nằm ngoài kho này. Vì vậy chưa thể có lệnh "đóng gói `fastgeo` từ `JS Packages` rồi gắn vào `mdx-book`" mà không làm đổi phiên bản đang dùng. Việc này cần chủ dự án cho biết nguồn đúng (xem mục "Câu hỏi cho chủ dự án").

Thư viện mdx-books **không phụ thuộc** vào `fast*` khi chạy; chỉ sách có hình và mô phỏng nạp chúng (`architecture.md`).

## Lệnh chạy và cổng của từng dự án

| Dự án | Lệnh | Việc | Cổng |
|---|---|---|---|
| `mdx-book` | `npm run dev` | Web xem trước `demo/` | 3000 |
| `mdx-book` | `npm run preview:lan` | Dựng rồi mở cho thiết bị cùng mạng | 3200 |
| `mdx-book` | `npm run check` | Kiểm kiểu, test, build | |
| `mdx-book` | `npm run pack:lib` | Đóng gói thư viện ra `.pack/mdx-books-<phiên bản>.tgz` | |
| `mdx-book` | `npm run book:publish` | Đăng sách ra `mdx-book/.published` | |
| `fastdocs` | `npm run dev` | Web bán sách | 3000 (mặc định của Next.js) |
| `fastdocs` | `npm run check`: không có; dùng `npm run typecheck`, `npm test`, `npm run build` | | |
| `fastdocs` | `npm run seed:mock`, `npm run seed:mdx-books` | Dữ liệu giả và 5 sách mẫu | |

**Hai web cùng mặc định cổng 3000**, nên không chạy cùng lúc được nếu không đổi cổng. Bước M9.2 phải xử lý.

## Chỗ hay phải làm tay

1. Sửa mdx-books rồi muốn thấy trong FastDocs: `npm run pack:lib` ở `mdx-book`, chép `.pack/mdx-books-<phiên bản>.tgz` sang `fastdocs/vendor/`, sửa tên file trong `fastdocs/package.json`, `npm install` ở `fastdocs`, khởi động lại. (Chưa chạy thử đủ chuỗi trong lần khảo sát này.)
2. Sách mới hoặc sửa: đăng ở `mdx-book` rồi chép thư mục sách sang `fastdocs/.published`.
3. Hai web phải mở ở hai cửa sổ và đổi cổng bằng tay.

## Lỗi có sẵn ghi nhận

- `JS Packages/JS-Compute Packages/verify-structure.mjs` dòng 6 và 83 còn tên cũ `fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`; thư mục thật là `fastgeo-ver-2`... nên `npm run verify:structure` báo lỗi `ENOENT`. Có từ trước khi chuyển thư mục; chưa sửa (ngoài phạm vi).
- `JS-Compute Packages/node_modules` hầu như trống (không có `.bin`), chưa cài lại sau khi chuyển; chưa kiểm cài lại có chạy được không.

## Quyết định của chủ dự án (07/12/2026)

1. Chuyển sang dùng `fastgeo`, `fastcalc` trong `JS Packages` và luôn dùng bản mới nhất ở đó (yêu cầu thêm 07/12/2026, lệnh `sync:fast-libs`): **đã quyết hướng**, nhưng bản trong `JS Packages` là bản viết lại, không có `FastCalc` và `createWorkspace` mà sách mẫu đang dùng; làm thành nhóm 4 của M9 (đánh giá trước, rồi mới chuyển).
2. FastDocs luôn dùng mdx-books mới nhất: làm trong nhóm 2 (lệnh gốc tự gắn bản mới trước `dev` và `check`).

## Câu hỏi đã hỏi chủ dự án (nay đã trả lời)

1. `fastgeo` 2.4.0 và `fastcalc.js` 1.0.0 trong `mdx-book/vendor/` lấy từ đâu (thư mục nào, hay tải về)? Có muốn sau này chúng sinh ra từ `JS Packages` không? (Nếu có, cần bàn riêng vì đổi phiên bản và có thể đổi hình trong sách.)
2. FastDocs đang chậm hai bản mdx-books (0.31.0 so với 0.32.3). Chấp nhận để lệnh `sync:mdx-books` ở nhóm 2 nâng lên bản mới nhất khi bạn chạy lần đầu?
