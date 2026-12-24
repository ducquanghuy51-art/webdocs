# Thư mục Web Docs: ba dự án nối nhau thế nào

> Tài liệu này nằm ở `docs/guides/` (không phải `docs/technical/`) vì nói về dự án web bên ngoài; tài liệu kỹ thuật của thư viện giữ độc lập với web nào (test `tests/example-host.test.ts` chặn).

Viết ngày 07/12/2026 (M9 nhóm 1, chỉ khảo sát, không sửa mã). Mô tả đúng thực tế tại thời điểm viết; đổi thì cập nhật file này.

> **Cập nhật 12/12/2026 (Chuẩn hóa Monorepo):** `mdx-book` đã đổi tên thành `mdx-book-studio` và đặt tại `js-interface-packages/mdx-book-studio/`, ngang hàng với `remotion-studio` và `slidekit-studio`. Toàn bộ `webdocs` vận hành theo mô hình **Monorepo 1 kho Git duy nhất tại gốc** (`d:\webdocs\.git`); xem quy tắc hiện hành tại [AGENTS.md](../../../../AGENTS.md) và hướng dẫn hệ thống Git tại [guide-002](../../../../docs/guide/guide-002_2026-12-12_he-thong-git-va-dong-bo-webdocs.md). Bảng 3 kho git rời bên dưới là tư liệu lịch sử trước 07/12/2026.

> **Cập nhật 07/12/2026, gom kho (chủ dự án yêu cầu):** bốn dự án nay nằm chung **một kho git** ở gốc `webdocs`. Những chỗ bên dưới nói mỗi dự án một kho git riêng, hoặc gốc không phải kho git, không còn đúng.

> **Cập nhật 07/12/2026 (chủ dự án yêu cầu):** thư mục `JS Packages` đã bị tách. `JS-Compute Packages` thành `js-compute-packages` và `JS-Interface Packages` thành `js-interface-packages`, cả hai nằm ngang hàng với `mdx-book`, `fastdocs`. Nay Web Docs có **bốn** dự án; kho git cũ (commit `17a5b7e`, remote `JS-Packages`) đi theo `js-compute-packages`, còn `js-interface-packages` có kho git mới. Các phần bên dưới là bản khảo sát lúc đầu, vẫn dùng tên `JS Packages` cũ.

`D:\Docs Business\Web Docs` có ba dự án, **mỗi dự án một kho git riêng**, không có `package.json`, `README.md` hay `AGENTS.md` ở gốc:

| Dự án | Là gì | Kho git (nhánh gốc) | Quy tắc riêng |
|---|---|---|---|
| `js-interface-packages/mdx-book-studio` | Thư viện `mdx-books` (biên dịch sách MDX, trình đọc, theme) và web xem trước `demo/` | có, commit mới nhất ở thời điểm viết: `03b6e7d` | `js-interface-packages/mdx-book-studio/AGENTS.md` |
| `fastdocs` | Web bán sách Next.js (tài khoản, quyền đọc, tủ sách) | có, `06fd675`; remote `ducquanghuy51-art/fastdocs` | `fastdocs/AGENTS.md` |
| `JS Packages` | Bộ thư viện `fast*` (tính toán, vẽ hình): `JS-Compute Packages` (fastgeo, fastcalc, fastgraph, faststats, JSAtlas) và `JS-Interface Packages` (`remotion-studio`, `slidekit-studio`) | có, `17a5b7e`; remote `ducquanghuy51-art/JS-Packages` | `JS-Compute Packages/AGENTS.md` |

## Ai dùng gì của ai

Các dự án nối nhau bằng **file đóng gói `.tgz` chép tay** vào thư mục `vendor/`, không có liên kết trực tiếp.

| Dự án dùng | Lấy gì | Từ đâu | Phiên bản đang gắn |
|---|---|---|---|
| `mdx-book` | `fastgeo` | **đã gỡ ngày 07/12/2026** (trước đó `vendor/fastgeo-2.4.0.tgz`) | không còn |
| `mdx-book` | `fastcalc.js` | **đã gỡ ngày 07/12/2026** (trước đó `vendor/fastcalc.js-1.0.0.tgz`) | không còn |
| `fastdocs` | `mdx-books` | `fastdocs/vendor/mdx-books-0.31.0.tgz` (`dependencies`) | **0.31.0**, trong khi `mdx-book` là 0.32.3 (đã chậm hai bản) |
| `JS Packages` | không dùng dự án nào ở trên | | |

`fastdocs` đọc sách đã đăng ở thư mục `fastdocs/.published` (biến `MDX_PUBLISHED_DIR=.published`). `mdx-book` có thư mục `.published` **riêng** (git bỏ qua cả hai). Hai bản không giống nhau: `fastdocs/.published` có `block-samples`, `calculus-intro`, `calculus-models`, `derivative`, `derivative-showcase`; `mdx-book/.published` có `calculus-models`, `modern-sample`, `notebook-sample`. Muốn FastDocs thấy sách `notebook-sample` thì phải đăng lại và chép sang, hiện làm tay.

## Chưa rõ nguồn của `fastgeo` và `fastcalc.js` (lịch sử; hai gói đã gỡ khỏi `mdx-book`)

Hai `.tgz` trong `mdx-book/vendor/` **không khớp** với `JS Packages`:

| Gói | `.tgz` ở `mdx-book` | Thư mục trong `JS Packages` |
|---|---|---|
| fastgeo | tên `fastgeo`, **2.4.0** | `fastgeo-ver-2`, tên `fastgeo`, **2.0.0** |
| fastcalc | tên `fastcalc.js`, **1.0.0** | `fastcalc-ver-2`, tên `fastcalc`, **2.0.0** (tên gói cũng khác) |

Kho `JS Packages` chỉ có một commit (`17a5b7e`, "initial commit") nên git không cho biết lịch sử. **Kết luận: chưa chứng minh được hai `.tgz` đó sinh ra từ `JS Packages`**; có thể chúng đến từ bản `fast*` cũ nằm ngoài kho này. Vì vậy chưa thể có lệnh "đóng gói `fastgeo` từ `JS Packages` rồi gắn vào `mdx-book`" mà không làm đổi phiên bản đang dùng. Việc này cần chủ dự án cho biết nguồn đúng (xem mục "Câu hỏi cho chủ dự án").

Thư viện mdx-books **không phụ thuộc** vào `fast*` khi chạy; chỉ sách có hình và mô phỏng nạp chúng (`architecture.md`).

## Lệnh chạy chung ở gốc Web Docs (M9 nhóm 2, 07/12/2026)

Gốc `D:\Docs Business\Web Docs` có `package.json` **chỉ chứa lệnh** (không thư viện, không workspaces) và thư mục `scripts/`. Gốc **không phải kho git**, nên các file này chưa nằm trong git nào; `.sync/` (dấu vân bản đã gắn) bị bỏ qua bằng `.gitignore` ở gốc.

| Lệnh (chạy ở gốc) | Làm gì |
|---|---|
| `npm run dev` | Tự gắn mdx-books mới nhất nếu cần, rồi mở **FastDocs ở `http://localhost:3000`** và **trang xem sách mdx-book ở `http://localhost:3100`**; dòng log có nhãn `[fastdocs]`, `[mdx-book]`. Ctrl+C một lần tắt cả hai. Cổng 3000 phải đang trống (tắt `npm run dev` riêng ở từng dự án trước) |
| `npm run sync:mdx-books` | Đóng gói `mdx-book` (`npm run pack:lib`), chép `.tgz` vào `fastdocs/vendor/` (xóa `.tgz` mdx-books cũ), sửa `fastdocs/package.json`, `npm install` ở `fastdocs`. Luôn làm, kể cả khi không đổi gì |
| `npm run check` | Gắn mdx-books mới nhất nếu cần, rồi `npm run check` ở `mdx-book`, rồi `typecheck`, `test`, `build` ở `fastdocs`; dừng và nói rõ ở bước nào lỗi |
| `npm run status` | Mỗi kho một dòng (nhánh, số file đang sửa, commit mới nhất) và FastDocs đang dùng mdx-books nào so với `mdx-book` |

**"Luôn dùng bản mới nhất"** làm thế nào: `dev` và `check` so *dấu vân* (mã trong `mdx-book/src`, `package.json`, `tsconfig.build.json`) và số phiên bản với bản FastDocs đã gắn (ghi ở `.sync/mdx-books.json`). Khác thì tự chạy đồng bộ; giống thì bỏ qua. Lệnh **không đổi số phiên bản** của `mdx-book`, không commit, không push. Sau khi gắn, `fastdocs` có file đang sửa (`package.json`, `package-lock.json`, `vendor/*.tgz`): bạn tự commit ở kho `fastdocs` khi muốn.

Không gắn `fastgeo`, `fastcalc` từ `JS Packages` lúc này: nhóm 4 đã gỡ hẳn tích hợp cũ khỏi `mdx-book` (07/12/2026); gắn lại là mốc riêng khi `plot`/`draw` mới của `JS Packages` dùng được.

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

**Hai web cùng mặc định cổng 3000**, nên không chạy cùng lúc được nếu không đổi cổng. Lệnh gốc `npm run dev` giải quyết bằng cách mở FastDocs ở 3000 và mdx-book ở 3100.

## Chỗ hay phải làm tay

1. Sửa mdx-books rồi muốn thấy trong FastDocs: `npm run pack:lib` ở `mdx-book`, chép `.pack/mdx-books-<phiên bản>.tgz` sang `fastdocs/vendor/`, sửa tên file trong `fastdocs/package.json`, `npm install` ở `fastdocs`, khởi động lại. (Chưa chạy thử đủ chuỗi trong lần khảo sát này.)
2. Sách mới hoặc sửa: đăng ở `mdx-book` rồi chép thư mục sách sang `fastdocs/.published`.
3. Hai web phải mở ở hai cửa sổ và đổi cổng bằng tay.

## Lỗi có sẵn ghi nhận

- `JS Packages/JS-Compute Packages/verify-structure.mjs` dòng 6 và 83 còn tên cũ `fastgeo.js`, `fastcalc.js`, `fastgraph.js`, `faststat.js`; thư mục thật là `fastgeo-ver-2`... nên `npm run verify:structure` báo lỗi `ENOENT`. Có từ trước khi chuyển thư mục; chưa sửa (ngoài phạm vi).
- `JS-Compute Packages/node_modules` hầu như trống (không có `.bin`), chưa cài lại sau khi chuyển; chưa kiểm cài lại có chạy được không.

## Quyết định của chủ dự án (07/12/2026)

1. Chuyển sang dùng `fastgeo`, `fastcalc` trong `JS Packages` và luôn dùng bản mới nhất ở đó (yêu cầu thêm 07/12/2026, lệnh `sync:fast-libs`): **đã quyết hướng**, nhưng bản trong `JS Packages` là bản viết lại, không có `FastCalc` và `createWorkspace` mà sách mẫu đang dùng; làm thành nhóm 4 của M9 (đánh giá trước, rồi mới chuyển).
1b. (Cập nhật 07/12/2026, sau đánh giá) Không gắn `fast*` mới lúc này; gỡ hẳn tích hợp `fast*` cũ khỏi `mdx-book` (nhóm 4 bước 2, chờ duyệt tiêu chí); lệnh `sync:fast-libs` hủy. Chủ dự án sẽ phát triển `plot`/`draw` của `JS Packages` trước.
2. FastDocs luôn dùng mdx-books mới nhất: làm trong nhóm 2 (lệnh gốc tự gắn bản mới trước `dev` và `check`).

## Câu hỏi đã hỏi chủ dự án (nay đã trả lời)

1. `fastgeo` 2.4.0 và `fastcalc.js` 1.0.0 trong `mdx-book/vendor/` lấy từ đâu (thư mục nào, hay tải về)? Có muốn sau này chúng sinh ra từ `JS Packages` không? (Nếu có, cần bàn riêng vì đổi phiên bản và có thể đổi hình trong sách.)
2. FastDocs đang chậm hai bản mdx-books (0.31.0 so với 0.32.3). Chấp nhận để lệnh `sync:mdx-books` ở nhóm 2 nâng lên bản mới nhất khi bạn chạy lần đầu?
