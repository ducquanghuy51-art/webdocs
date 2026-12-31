# Đánh giá: chuẩn hóa lệnh riêng của các gói style, và lệnh tính toán chưa dùng TeX-Compute

- **Trạng thái:** Đánh giá xong. Hướng đã chọn (31/12/2026): làm phần A trước; ở phần B, bỏ hẳn lệnh riêng và dùng thẳng lệnh compute. Chưa sửa mã nào.
- **Phạm vi:** kho `TeX-Packages-v3`, commit `b06e118`: 14 gói style, 10 gói compute.
- **Tiền nhiệm (Trước đó):** `plan-016` (thẻ N-5) và `review-019` của kho `TeX-Packages-v3`. Không nối tiếp chuỗi JSAtlas (rev-111).
- **Kế nhiệm (Tiếp theo):** hai kế hoạch riêng cho phần A và phần B, đặt trong `TeX-Packages-v3/docs/plans/`.
- **Cách làm:** đọc mã, đọc PDF chuẩn trong kho và ảnh do CI dựng ở nhánh `ci-report`. Không biên dịch TeX, theo quy tắc của kho.

Đây là **hai việc độc lập**:

- **A. Chuẩn hóa các lệnh riêng** ngay trong TeX-Style, không liên quan tới compute.
- **B. Một số lệnh thuộc phần tính toán, như `\smbbt`, lại tự vẽ** thay vì dùng TeX-Compute.

# Phần A. Chuẩn hóa lệnh riêng

## A1. Ba mức

| Mức | Khi nào | Cách làm |
| :--- | :--- | :--- |
| 1 | cùng nghĩa ở từ ba gói | gộp thành một lệnh `Book*`; mỗi gói vẽ theo nét riêng qua adapter |
| 2 | cùng nghĩa ở hai gói | giữ lệnh riêng, thống nhất cú pháp |
| 3 | chỉ một gói có | giữ nguyên |

## A2. Mức 1: năm lệnh `Book*` mới

Tên là đề xuất. Mã của 5 nhóm đã được đối chiếu.

| Lệnh đề xuất | Thay cho | Điều phải quyết định khi gộp |
| :--- | :--- | :--- |
| `\BookKey{chữ}` | `\smkey`, `\stkey`, `\cncskey`, `\igccalckey`, `\mcskey` | không vướng: cả năm nhận một đối số. `\smshift`, `\smalpha` vẫn riêng |
| `\BookTerm{chữ}` | `\apmterm`, `\ibkey`, `\igckeyword`, `\calcetterm`, `\igmkeyterm` | không vướng: cả năm chỉ đổi kiểu chữ |
| `\BookSideFigure[width=]{chữ}{hình}` | `\smimmini`, `\vnthptimmini`, `\stimmini`, `\olimmini` | cùng thứ tự đối số. `\stimmini` có thêm `align`, `gap`; `\smimmini` nhận tên cỡ `small`, `medium`, `wide` |
| `\BookExplain{công thức}{lý do}` | `\smexplain`, `\stexplain`, `\cpexstep`, `\apmsolrow` | `\apmsolrow` căn theo `&=` và có nhãn ý; `\stexplain` tự xếp chồng khi công thức dài |
| `\BookBlank[width=]{đáp án}` | `\cnfillblank`, `\igcblank`, `\mcsblank`, `\calcetexblank` | chỉ `\cnfillblank` nhận đáp án và hiện ở bản giáo viên; `\igcblank`, `\mcsblank` là ô vuông, `\calcetexblank` là nét gạch, đều không có đối số. Khó gộp nhất |

`\BookKey` và `\BookTerm` nên làm đầu tiên. Các gói chưa có lệnh tương ứng sẽ dùng bản dự phòng của lõi. Theo `style.md` mục 6, mỗi lệnh mới cần khai ở `contract.toml`, có bản dự phòng, adapter và ví dụ trong văn bản chung.

## A3. Mức 2: thống nhất cú pháp

| Lệch | Hiện nay | Nên theo |
| :--- | :--- | :--- |
| Giá trị đúng, sai | `\smtfitem` nhận `Đ`/`S`; `\vnthpttfitem` nhận `D`/`S` | `true`/`false`, như `correct` của `\BookChoice` |
| Tên khóa | `tieude`, `dapso` (`obsimilarprob`), `linhvuc` (`stmodeling`) là tiếng Việt; các khóa khác là tiếng Anh | tiếng Anh: `title`, `answer`, `field` |
| Khẳng định, chứng minh khẳng định | `obclaim`/`obproofofclaim`; `olclaim`/`olsubproof` | cùng phần đuôi tên |
| Thang điểm | `smrubric`; `obmarkscheme` | cùng phần đuôi tên |
| Mẹo nhanh; sai lầm thường gặp | `smfasttip`/`sttip`; `smtrap`/`stpitfall` | cùng phần đuôi tên |
| Ký hiệu toán | `\obsumcyc`/`\olcyc`, `\obsumsym`/`\olsym`, `\oblcm`/`\ollcm`, `\obord`/`\olord` | cùng phần đuôi tên |

Theo quy tắc của kho, đổi tên thì bỏ hẳn tên cũ, không giữ bí danh, nên tài liệu cũ phải sửa theo. Ảnh chuẩn của mẫu cũ phải giữ nguyên, vì phần này chỉ đổi tên và cú pháp.

# Phần B. Lệnh tính toán chưa dùng TeX-Compute

## B1. Hiện trạng

`\smbbt` tự vẽ bằng TikZ, không gọi FuncCompute, dù FuncCompute đã có bảng biến thiên. Cùng tình trạng (17 lệnh, phân loại theo nghĩa trong `api-reference.md`):

| Nhóm | Lệnh | Compute đã có |
| :--- | :--- | :--- |
| Bảng biến thiên (6) | `\smbbt`, `\stbbt`, `\stbbtquad`, `\stbbtcubic`, `\stbbtquartic`, `\cnvariationcard` | `\CalcDrawFunction{view=variation-table}` |
| Đồ thị (4) | `\smaxes`, `\smplot`, `\oltangent`, `\olcobweb` | `Function`, `Calculus` (`op=tangent`), SeqCompute (`view=cobweb`) |
| Hình học (7) | `\olpoint`, `\olright`, `\olangle`, `\olcircumcenter`, `\olorthocenter`, `\olfoot`, `\olcircumcircle` | GeoCompute: `Point`, `Mark`, `Triangle`, `Circle` |

**Vì sao còn tách riêng:** `style.md` mục 8 không cho kiểu sách gọi lệnh compute, chỉ cho cung cấp theme; và bảng của compute chưa đủ nét, chưa nhận bảng gõ tay (B3).

Khung vẽ tự do như `igcgraph`, `stgraph`, `olplot` không thuộc nhóm này: chúng không tính gì.

## B2. Bốn cách vẽ bảng biến thiên đang có

| | `\smbbt` (`solution-03`) | `\stbbt…` (`university-01`) | `\cnvariationcard` (`notebook-07`) | `\CalcDrawFunction{view=variation-table}` |
| :--- | :--- | :--- | :--- | :--- |
| Dữ liệu | gõ tay mốc, dấu, giá trị | gõ tay; ba lệnh rút gọn cho bậc 2, 3, 4 | gõ tay | **tính từ công thức** |
| Chỉ cho bảng, không có công thức | được | được | được | **không được** |
| Tiệm cận đứng | `asym=` | không | không | tự nhận |
| Khoảng không xác định, bước nhảy | không | không | không | tự nhận |
| Bản để trống cho học sinh | không | không | có | không |
| Bề rộng | đầy dòng | `colw` | đầy dòng | 2 cm mỗi mốc, chỉ co lại |

Compute mạnh hơn về toán: người viết không thể gõ sai cực trị hay dấu. Ba lệnh của style mạnh hơn ở hình thức và ở dạng đề "cho hàm số có bảng biến thiên như hình", rất hay gặp trong đề THPT.

## B3. Compute còn thiếu gì để ra đúng hình `\smbbt`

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

## B4. Cách làm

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
6. **Được duyệt thì cắt chuyển:** đổi mẫu, tài liệu, web, `HUONG-DAN-AI`; xóa 6 lệnh; chốt lại trang chuẩn. Sau đó mới xét nhóm đồ thị và hình học.

## B5. Trạng thái đích và rủi ro

| Vấn đề | Đích | Bằng chứng |
| :--- | :--- | :--- |
| 3 bộ mã cho một bảng | 1 bộ ở FuncCompute | tìm trong `src/` của style không còn 6 lệnh |
| Hình thức riêng | giữ qua theme | ảnh cũ và mới được duyệt |
| Bảng không có công thức | nhập tay được, có kiểm | bài thử và oracle |
| Vạch đôi ở `f'(x)` | có | `CALC-01-K` dựng lại |

- **Thời gian dịch tăng** khi nạp `fastfunc` cho sách chỉ cần một bảng: chưa đo, nên đo ở bước 5.
- **Bản để trống cho học sinh** của `\cnvariationcard` phụ thuộc `mode`, mà compute không biết gì về sách. Cần một khóa ẩn ở compute và người viết tự đặt, hoặc để `tsbook` đặt mặc định. Đây là điểm thiết kế còn mở.
- **Tài liệu cũ** dùng 6 lệnh này sẽ không dịch được sau khi cắt chuyển.
