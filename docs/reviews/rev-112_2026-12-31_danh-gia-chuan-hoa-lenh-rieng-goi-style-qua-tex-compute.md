# Đánh giá khả năng chuẩn hóa lệnh riêng của các gói style qua TeX-Compute

- **Trạng thái:** Đánh giá xong, chờ chủ dự án quyết định. Chưa sửa mã nào.
- **Phạm vi:** kho `TeX-Packages-v3`, commit `b06e118`: 14 gói style, 10 gói compute.
- **Tiền nhiệm (Trước đó):** `plan-016` (thẻ N-5) và `review-019` của kho `TeX-Packages-v3`. Không nối tiếp chuỗi JSAtlas (rev-111).
- **Kế nhiệm (Tiếp theo):** kế hoạch thực hiện, nếu được duyệt; nên đặt trong `TeX-Packages-v3/docs/plans/`.
- **Cách làm:** đọc mã, đọc PDF chuẩn trong kho và ảnh do CI dựng ở nhánh `ci-report`. Không biên dịch TeX, theo quy tắc của kho. Chỗ nào chỉ suy từ mã được ghi rõ.

## 1. Kết luận

1. **`\smbbt` thay được bằng FuncCompute và giữ được hình thức, nhưng hôm nay thì chưa.** Theme hiện tại chỉ đổi được màu và nét chung. Cần bổ sung ở compute trước (mục 3).
2. **Không chuyển hết 455 lệnh riêng sang compute được.** Khoảng 17 lệnh trùng việc rõ ràng, khoảng 24 lệnh trùng một phần. Khoảng 414 lệnh còn lại (chừng 91%) là trình bày sách: hộp, bước giải, barem, phím máy tính, bìa… Compute không có việc gì ở đó.
3. Phần trình bày vẫn chuẩn hóa được, nhưng bằng `Book*`, vì nhiều gói đang có lệnh cùng nghĩa khác tên (mục 5).
4. Nên làm bảng biến thiên trước: 6 lệnh ở 3 gói cùng làm một việc bằng ba bộ mã riêng.

## 2. Ba bảng biến thiên đang có

| | `\smbbt` (`solution-03`) | `\stbbt…` (`university-01`) | `\cnvariationcard` (`notebook-07`) | `\CalcDrawFunction{view=variation-table}` |
| :--- | :--- | :--- | :--- | :--- |
| Dữ liệu | gõ tay mốc, dấu, giá trị | gõ tay; ba lệnh rút gọn cho bậc 2, 3, 4 | gõ tay | **tính từ công thức** |
| Chỉ cho bảng, không có công thức | được | được | được | **không được** |
| Tiệm cận đứng | `asym=` | không | không | tự nhận |
| Khoảng không xác định, bước nhảy | không | không | không | tự nhận |
| Bản để trống cho học sinh | không | không | có | không |
| Bề rộng | đầy dòng | `colw` | đầy dòng | 2 cm mỗi mốc, chỉ co lại |

Compute mạnh hơn về toán: người viết không thể gõ sai cực trị hay dấu. Ba lệnh của style mạnh hơn ở hình thức và ở dạng đề "cho hàm số có bảng biến thiên như hình", rất hay gặp trong đề THPT.

## 3. Compute còn thiếu gì để ra đúng hình `\smbbt`

| Nét của `\smbbt` | Compute hiện nay | Việc cần thêm |
| :--- | :--- | :--- |
| Mũi tên xanh khi tăng, đỏ khi giảm | mọi mũi tên chung vai trò `vector` | vai trò `table.arrow.up`, `table.arrow.down` |
| Khoanh tròn vàng ở cực trị | mọi chữ chung vai trò `label` | vai trò `table.extremum` |
| Dấu `+`, `−` có màu | như trên | `table.sign.plus`, `table.sign.minus` |
| Nền nhạt ở hàng đầu và cột đầu | không vẽ nền | `table.head`, mặc định trong suốt |
| Khung bo góc, nét ngoài đậm hơn nét trong | khung và nét trong chung vai trò `line` | `table.frame`, `table.rule` |
| Nét chấm dọc tại mốc | không vẽ | `table.guide`, mặc định ẩn |
| Trải hết dòng, chiều cao hàng riêng | bước cột cố định 2 cm | khóa bề rộng; token chiều cao hàng |
| Nhãn `y`, `y'` | luôn là `f(x)`, `f'(x)`, hoặc tên một chữ cái | khóa đặt nhãn |
| Giá trị tại mốc `y' = 0` không đổi dấu | mũi tên chạy thẳng qua, không ghi giá trị | tùy chọn hiện mốc này |
| Mốc, dấu, giá trị gõ tay | không nhận | kiểu nhập mới |

Cơ chế theme đã đủ: vai trò có thừa kế, mỗi gói style đã có sẵn tệp `tctheme-<id>`. Vai trò mới thừa kế `line`, `vector`, `label` nên 13 kiểu kia và hình mặc định không đổi. Cần sửa `fastfunc-draw-table.dtx`, phần khai vai trò và `package.toml`; các bài thử `.tlg` ghi vết lệnh vẽ sẽ phải chốt lại.

**Mức giống:** cùng màu, khung, vòng khoanh, bố cục là làm được. Trùng từng điểm ảnh thì không nên hứa: chỗ đặt mũi tên và cỡ hàng tính khác nhau, nên các trang chuẩn có bảng này phải được duyệt lại.

### Lỗi của FuncCompute gặp trên đường

Bảng của `(2x-1)/(x+1)` **thiếu vạch đôi ở hàng `f'(x)`** tại `x = -1`; vạch chỉ có ở hàng `f(x)`. Thấy trên ảnh `CALC-01-K` của Atlas, dù ảnh này được máy chấm "ĐẠT TOÁN". Nguyên nhân: `\@@_tab_sign_join:nnn` bỏ vạch khi giới hạn của đạo hàm ở hai bên bằng nhau, mà ở đây cả hai đều là `+∞`. `\smbbt` vẽ đúng. Phải sửa lỗi này trước khi thay.

## 4. Lệnh nào nên chuyển sang compute

| Nhóm | Lệnh | Thay bằng | Đánh giá |
| :--- | :--- | :--- | :--- |
| Bảng biến thiên (6) | `\smbbt`, `\stbbt`, `\stbbtquad`, `\stbbtcubic`, `\stbbtquartic`, `\cnvariationcard` | FuncCompute | làm trước; cần mục 3 |
| Hình học phẳng (7) | `\olpoint`, `\olright`, `\olangle`, `\olcircumcenter`, `\olorthocenter`, `\olfoot`, `\olcircumcircle` | GeoCompute: `Point`, `Mark`, `Triangle`, `Circle` | phép dựng đã có; phải viết lại hình vì cú pháp khác hẳn |
| Đồ thị (4) | `\smaxes`, `\smplot`, `\oltangent`, `\olcobweb` | `Function`, `Calculus` (`op=tangent`), SeqCompute (`view=cobweb`) | được; tô màu theo tăng, giảm như `\smplot` thì cần thêm vai trò |
| Trùng một phần (24) | bốn dáng đồ thị `\cncs…curve`; `\smhl`, `\smnote`; `stgraph`, `olplot`; sáu lệnh `igcgraph`; ba lệnh `\olngon…`; `\olgrid`, `\olgridmod`, `\olbrick`; `\apmrightangle`; `\igcnumberline`, `\mcsnumberline`, `\mcsjump` | tùy lệnh | giữ lại: chúng là khung vẽ tự do hoặc hình minh họa, không phải kết quả tính |
| Còn lại (414) | bước giải, hộp, barem, phím, bìa, chỉ mục… | — | không thuộc compute |

Số 17 và 24 do tôi phân loại theo nghĩa ghi trong `api-reference.md`, ranh giới có thể xê dịch vài lệnh. Tổng 455 đếm từ `api-map.json` và khớp số ghi ở `plan-016`.

## 5. Phần trình bày: gộp vào `Book*`

Các lệnh dưới đây cùng nghĩa ở nhiều gói. Đưa vào hợp đồng `Book*` thì mỗi gói vẫn vẽ theo nét riêng qua adapter, giống các lệnh `Book*` đang có.

| Ý nghĩa | Đang có |
| :--- | :--- |
| Chữ cạnh hình | `\smimmini`, `\vnthptimmini`, `\stimmini`, `\olimmini`, `obprobfigure`, `ibfigureside` |
| Phím máy tính | `\smkey`, `\stkey`, `\cncskey`, `\igccalckey`, `\mcskey` |
| Thuật ngữ đậm | `\apmterm`, `\ibkey`, `\igckeyword`, `\calcetterm`, `\igmkeyterm` |
| Công thức kèm lý do | `\smexplain`, `\stexplain`, `\cpexstep`, `\apmsolrow` |
| Chỗ trống để điền | `\cnfillblank`, `\igcblank`, `\mcsblank`, `\calcetexblank` |
| Khẳng định và chứng minh | `obclaim`/`obproofofclaim`, `olclaim`/`olsubproof` |
| Giải từng ý đúng sai | `smtfsolution`, `vnthpttfsol` |
| Thang điểm | `smrubric`, `obmarkscheme` |
| Mẹo nhanh; sai lầm thường gặp | `smfasttip`/`sttip`; `smtrap`/`stpitfall` |
| Ký hiệu toán | `\obsumcyc`/`\olcyc`, `\obsumsym`/`\olsym`, `\oblcm`/`\ollcm`, `\obord`/`\olord` |

Chỉ nên thêm lệnh nào có từ ba gói dùng, đúng tinh thần "nhiều loại sách cần" của `style.md`. Bốn nhóm đầu và nhóm "chỗ trống" đạt mức đó. Phần còn lại giữ riêng.

## 6. Cách làm đề xuất

**Không** để `\smbbt` gọi ngầm lệnh `\Calc…`: `style.md` mục 8 cấm kiểu sách gọi compute. Người viết dùng thẳng lệnh compute; style chỉ góp theme. Khi đủ chức năng thì xóa hẳn `\smbbt`, không giữ bí danh.

1. **Sửa lỗi vạch đôi** ở hàng `f'(x)`.
2. **Thêm vai trò, bề rộng, nhãn** cho bảng ở FuncCompute; hình mặc định không đổi.
3. **Thêm đối tượng bảng gõ tay**, ví dụ (tên minh họa, chưa có thật):

   ```latex
   \CalcDrawVariation{places={-inf, 0, 2, +inf}, signs={-, +, -}, values={+inf, -1, 3, -inf}}
   ```

   Nên là đối tượng riêng thay vì thêm kiểu nhập cho `Function`: không có công thức thì `roots`, `derivative`… không tính được, trái luật "mỗi trường phải được tính thật". Đối tượng này kiểm thêm được điều `\smbbt` không kiểm: giá trị có tăng, giảm đúng theo dấu hay không.
4. **Khai nét của ba gói** trong `tctheme-solution-03-thpt`, `tctheme-university-01-stewart`, `tctheme-notebook-07-cornell`.
5. **Dựng bản thử trên CI**, đặt ảnh cũ và mới cạnh nhau để chủ dự án duyệt.
6. **Được duyệt thì cắt chuyển:** đổi mẫu, tài liệu, web, `HUONG-DAN-AI`; xóa 6 lệnh; chốt lại trang chuẩn. Sau đó mới xét hình học `ol…` và nhóm `Book*`.

## 7. Trạng thái đích và rủi ro

| Vấn đề | Đích | Bằng chứng |
| :--- | :--- | :--- |
| 3 bộ mã cho một bảng | 1 bộ ở FuncCompute | tìm trong `src/` của style không còn 6 lệnh |
| Hình thức riêng | giữ qua theme | ảnh cũ và mới được duyệt |
| Bảng không có công thức | nhập tay được, có kiểm | bài thử và oracle |
| Vạch đôi ở `f'(x)` | có | `CALC-01-K` dựng lại |

- **Thời gian dịch tăng** khi nạp `fastfunc` cho sách chỉ cần một bảng: chưa đo, nên đo ở bước 5.
- **Bản để trống cho học sinh** của `\cnvariationcard` phụ thuộc `mode`, mà compute không biết gì về sách. Cần một khóa ẩn ở compute và người viết tự đặt, hoặc để `tsbook` đặt mặc định. Đây là điểm thiết kế còn mở.
- **Tài liệu cũ** dùng 6 lệnh này sẽ không dịch được sau khi cắt chuyển.
