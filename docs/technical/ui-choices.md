# Các lựa chọn nhỏ AI đã tự quyết

Theo quy tắc ở [AGENTS.md](../../AGENTS.md), mục "Lựa chọn nhỏ chưa rõ". Bạn muốn đổi dòng nào thì nêu ra. Chi tiết nổi bật có nhiều phương án được ghi ở cột "Trạng thái".

| Ngày | Chọn gì | Vì sao | Xem ở đâu | Trạng thái |
|---|---|---|---|---|
| 03/12/2026 | `notebook`, trang sách: phương án 1 "Nhãn vở bên bìa" (bìa trái, thông tin trong nhãn đóng khung) và phương án 2 "Bìa giữa trang" (bìa trên, canh giữa, khung đôi). Tạm dùng 1 | Chi tiết nổi bật. Phương án 1 thấy nút đọc và mục lục sớm hơn | Trang `/notebook-pages` của web xem trước | Chờ bạn chọn |
| 03/12/2026 | `notebook`, thanh đi lại đầu và cuối bài: phương án 1 "Thẻ đóng khung" và phương án 2 "Gạch mực" (chữ trơn, một đường mực đậm). Tạm dùng 1 | Chi tiết nổi bật. Phương án 1 thấy rõ chỗ bấm và tách khỏi giấy kẻ ô | Trang `/notebook-pages` của web xem trước | Chờ bạn chọn |
| 03/12/2026 | `notebook`, màn hình khóa: phương án 1 "Phiếu đóng khung" và phương án 2 "Vạch lề đỏ". Tạm dùng 1 | Chi tiết nổi bật. Phương án 1 nổi rõ, người đọc thấy ngay bài đang khóa | Trang `/notebook-pages` của web xem trước | Chờ bạn chọn |
| 03/12/2026 | `notebook`, khối bổ trợ: phương án 1 "Khung nét đứt" và phương án 2 "Vạch lề" (không khung, vạch đôi bên trái). Cả hai có dấu hình trước nhãn. Tạm dùng 1. "Lưu ý" giữ khung nét liền như nhóm 2 | Chi tiết nổi bật. Phương án 1 giữ chất đóng khung của N-A mà nhẹ hơn khối chính, chữ tách khỏi giấy kẻ ô | Bài "Khối bổ trợ" và "Bài tập" của `block-samples`, chọn "Giao diện: notebook" | **Chủ dự án đã chọn phương án 1** ngày 03/12/2026; trang so `/notebook-blocks` đã gỡ |
| 03/12/2026 | `notebook`, bài tập: phương án 1 "Phiếu bài tập" (khung đậm, nhãn trên dải đầu phiếu) và phương án 2 "Kẻ đôi" (không khung, gợi ý và lời giải là các ô nét đứt). Tạm dùng 1 | Chi tiết nổi bật. Phương án 1 tách bài tập khỏi lý thuyết rõ nhất | Bài "Khối bổ trợ" và "Bài tập" của `block-samples`, chọn "Giao diện: notebook" | **Chủ dự án đã chọn phương án 1** ngày 03/12/2026; trang so `/notebook-blocks` đã gỡ |
| 03/12/2026 | `notebook`, đầu bài đầu chương: phương án 1 "Nhãn vở" (khung đôi, canh giữa) và phương án 2 "Đề mục viết tay" (không khung, canh trái, gạch đôi dưới tên chương, tên bài trong khung). Tạm dùng 1 | Chi tiết nổi bật. Phương án 1 cùng kiểu đóng khung với N-A và gom đầu chương thành một khối | Bài mở đầu mỗi chương của `notebook-sample` | **Chủ dự án đã chọn phương án 1** ngày 03/12/2026; trang so `/notebook-opening` đã gỡ |
| 03/12/2026 | `notebook`: ô kẻ 24px; cột đọc 36em; ghi chú lề như `modern`; hình đóng khung màu đường kẻ đậm, không màu nhấn; thân bài đậm dùng Nunito 700 | Theo tiêu chí nhóm 2 và hướng N-A | Cuốn `notebook-sample` | Đã áp dụng |
| 03/12/2026 | Theme `notebook`, hướng nhìn: ba phương án N-A "Vở ô li", N-B "Sổ ghi chép", N-C "Giấy dán". Tạm dùng N-A. Ở N-B, đường kẻ đi theo từng đoạn chữ, không kẻ đều cả trang | Chi tiết nổi bật, cần chọn bằng mắt. N-A giữ chữ rõ nhất mà vẫn ra chất vở. Kẻ đều cả trang thì đường kẻ cắt ngang chữ | `npm run dev`, trang `/theme-drafts` | **Chủ dự án đã chọn N-A** ngày 03/12/2026 |
| 03/12/2026 | `modern`, trang sách: phương án 1 "Bìa bên trái" (hẹp thì xếp dọc) và phương án 2 "Canh giữa". Tạm dùng 1 | Chi tiết nổi bật. Phương án 1 thấy tên sách và nút đọc ngay | `npm run dev`, một cuốn bất kỳ với "Giao diện: modern"; màn hình khóa ở khu "Sách đã đăng" | **Chủ dự án đã chọn phương án 1** ngày 03/12/2026; trang so `/modern-pages` đã gỡ |
| 03/12/2026 | `modern`, thanh đi lại: phương án 1 "Đường kẻ" và phương án 2 "Ô bấm". Tạm dùng 1 | Chi tiết nổi bật. Phương án 1 đúng M-A "Phẳng" | `npm run dev`, một cuốn bất kỳ với "Giao diện: modern"; màn hình khóa ở khu "Sách đã đăng" | **Chủ dự án đã chọn phương án 1** ngày 03/12/2026; trang so `/modern-pages` đã gỡ |
| 03/12/2026 | `modern`, màn hình khóa: phương án 1 "Vạch bên trái" và phương án 2 "Khung nền giữa trang". Tạm dùng 1 | Chi tiết nổi bật. Phương án 1 giống cách các khối đã chọn | `npm run dev`, một cuốn bất kỳ với "Giao diện: modern"; màn hình khóa ở khu "Sách đã đăng" | **Chủ dự án đã chọn phương án 1** ngày 03/12/2026; trang so `/modern-pages` đã gỡ |
| 03/12/2026 | `modern`, khối bổ trợ: phương án 1 "Dấu hình" (dấu vuông, thoi, tròn, tam giác trước nhãn màu) và phương án 2 "Nền nhạt" (mỗi nhóm một lớp nền). Tạm dùng 1 | Chi tiết nổi bật. Phương án 1 giữ đúng tinh thần M-A "Phẳng" | Bài "Khối bổ trợ" và "Bài tập" của `block-samples`, chọn "Giao diện: modern" | **Chủ dự án đã chọn phương án 1** ngày 03/12/2026; trang so `/modern-blocks` đã gỡ |
| 03/12/2026 | `modern`, bài tập: phương án 1 "Kẻ trên dưới" và phương án 2 "Khung viền" (khung bo góc, nút tròn cho gợi ý, lời giải). Tạm dùng 1 | Chi tiết nổi bật. Phương án 1 không đóng thẻ, đúng M-A | Bài "Khối bổ trợ" và "Bài tập" của `block-samples`, chọn "Giao diện: modern" | **Chủ dự án đã chọn phương án 1** ngày 03/12/2026; trang so `/modern-blocks` đã gỡ |
| 03/12/2026 | `modern`, đầu bài đầu chương: phương án 1 "Dòng chữ" (chữ nhỏ "Chương I", tên chương lớn, kẻ ngang, tên bài) và phương án 2 "Số lớn" (số La Mã rất lớn canh giữa). Tạm dùng 1 | Chi tiết nổi bật. Số "I" bằng chữ không chân trông như một vạch, nên tạm dùng 1 | Bài mở đầu mỗi chương của `modern-sample` | **Chủ dự án đã chọn phương án 1** ngày 03/12/2026; trang so `/modern-opening` đã gỡ |
| 03/12/2026 | `modern`: bốn cỡ chữ 16, 18, 21, 24px; cột đọc 36em; ghi chú lề rộng 218px | Theo tiêu chí nhóm 2 và hướng M-A | Sách `modern-sample` | Đã áp dụng |
| 03/12/2026 | Theme `modern`, hướng nhìn: ba phương án M-A "Phẳng", M-B "Thẻ", M-C "Tạp chí" | Chi tiết nổi bật, cần chọn bằng mắt | `npm run dev`, trang `/theme-drafts` | **Chủ dự án đã chọn M-A** ngày 03/12/2026 |
| 01/12/2026 | Công thức: HTML và phông KaTeX (phương án B) | Đã dựng hai phương án để so; chủ dự án chọn B | Mọi công thức | **Chủ dự án đã chốt B** |
| 01/12/2026 | Cỡ công thức KaTeX 1,08 lần chữ thân bài (mặc định của KaTeX là 1,21) | Mặc định trông to hơn hẳn chữ EB Garamond; chọn bằng mắt | Mọi công thức | Đã áp dụng |
| 01/12/2026 | Chiều cao chữ Việt trong công thức: đo theo nhóm, lấy giá trị lớn nhất mỗi nhóm | Chừa đủ chỗ cho dấu; một số chữ được chừa dư một chút | Bài có chữ Việt trong phân số, căn, khung | Đã áp dụng |
| 01/12/2026 | Đầu trang bài: kiểu A | Đã dựng ba phương án để so; chủ dự án chọn A | Bài đầu chương và bài sau | **Chủ dự án đã chọn A** |
| 01/12/2026 | Dòng "Chương I · tên chương" viết thường, nghiêng, không viết hoa | Tên chương có thể dài; kiểu chữ hoa chỉ dành cho nhãn ngắn | Bài không đứng đầu chương | Đã áp dụng |
| 01/12/2026 | Bài đầu chương: tên chương 2,7 lần chữ thân bài, tên bài 1,7 lần | Để hai tiêu đề phân cấp rõ | Bài đầu chương | Đã áp dụng |
| 01/12/2026 | Số chú thích dùng màu nhấn | Dễ nhận ra chỗ có ghi chú | Bài có chú thích | Đã áp dụng |
| 01/12/2026 | Lề hai bên của khối trang rộng là 16px (bản mẫu 24px) | Lề 24px sẽ tràn ngang ở cửa sổ đúng 960px có thanh cuộn | Cửa sổ 960px | Đã áp dụng |
| 01/12/2026 | Nạp thêm EB Garamond 600 nghiêng | Chữ vừa đậm vừa nghiêng không bị trình duyệt giả lập | Bài có `***chữ***` | Đã áp dụng |
| 01/12/2026 | Tiêu đề `###`: cỡ 1,1 lần chữ thân bài, nghiêng, không đậm | Bản mẫu cũ không quy định; theo cách phân cấp bằng nghiêng và cỡ chữ | Bài có `###` | Đã áp dụng |
| 01/12/2026 | Màn hình hẹp hơn 600px: đoạn thân bài canh trái | Bản mẫu cho phép canh trái nếu canh đều làm giãn chữ xấu; chọn mốc 600px | Khung điện thoại | Đã áp dụng |
| 01/12/2026 | Mã chương trình: cỡ 0,82 lần, nền `--code-bg` | Chữ đơn cách trông to hơn chữ thân bài; bài mẫu chưa có mã nên **chưa xem trên trang** | Bài có mã | Đã áp dụng |
| 01/12/2026 | Tiêu đề cột bảng: nghiêng, không đậm (thay cho đậm 600 chọn tạm ở nhóm 1) | Theo bản mẫu cũ | Sách thử khối | Đã áp dụng |
| 01/12/2026 | Chữ mã 0,67 lần chữ thân bài (14px), như bản mẫu cũ | Giữ đúng bản mẫu; trông khá nhỏ so với thân bài | Sách thử khối, mục mã | Đã áp dụng. AI đã nêu để xem lại; chủ dự án xác nhận nhóm 3 đạt và không yêu cầu đổi |
| 01/12/2026 | Dấu kết thúc chứng minh dùng ký tự ∎; chữ đang dùng hiện nó thành ô vuông đặc | Theo bản mẫu cũ | Cuối chứng minh | Đã áp dụng |
| 01/12/2026 | Chứng minh kết thúc bằng công thức hoặc danh sách: dấu ∎ ở dòng riêng | Không chèn được vào cuối dòng chữ | Chứng minh dạng đó | Đã áp dụng, **chưa xem trên trang** |
| 01/12/2026 | Tên khối đặt trong ngoặc kể cả ở khối chưa tạo kiểu; riêng bảng không ngoặc | Bản mẫu cũ đặt tên khối trong ngoặc | Khối có tên | Đã áp dụng |
| 01/12/2026 | Python: tô cả lời gọi hàm tự viết | Để giống các ngôn ngữ khác | Đoạn mã Python | Đã áp dụng |
| 01/12/2026 | Khối bổ trợ chưa có thiết kế cũ: ba phương án (thuần chữ, dấu đầu nhãn, kẻ ngang) | Chi tiết nổi bật, cần chọn bằng mắt | Sách thử khối, bài "Khối bổ trợ" (ba nút so sánh đã gỡ) | **Chủ dự án chọn phương án 1** (thuần chữ) ngày 01/12/2026 |
| 01/12/2026 | Ký hiệu của phương án 2: ◆ mở đầu và tổng kết, ✻ cách nghĩ, ▲ chỗ cần để ý, ▸ phương pháp, ※ nhận xét | Mỗi nhóm một dấu | Không còn trên trang | Không dùng, vì phương án 2 không được chọn |
| 01/12/2026 | Tab: gạch chân tab đang chọn, không đóng hộp; hẹp thì xuống dòng | Theo tinh thần `classic` | Bài "Khối bổ trợ", mục "Nhiều cách giải" | Đã áp dụng |
| 01/12/2026 | Thuật toán không có nhãn loại; chỉ hiện tên nếu có, không đặt trong ngoặc | Danh sách đánh số đã cho biết là các bước | Cùng bài | Đã áp dụng |
| 01/12/2026 | Hệ quả dùng kiểu của định lý và bổ đề | Cùng loại kết quả | Cùng bài | Đã áp dụng (đã nêu trong đề xuất được duyệt) |
| 01/12/2026 | Mức độ bài tập hiện bằng chữ nhỏ màu phụ sau tên; khung hẹp thì có thể xuống dòng riêng, dấu chấm giữa đứng đầu dòng | Nhận ra bằng chữ, không bằng ký hiệu | Sách thử khối, bài "Bài tập" | Đã áp dụng |
| 01/12/2026 | Một gợi ý thì ghi "Gợi ý", từ hai trở lên mới đánh số | Khỏi có "Gợi ý 1" đứng một mình | Cùng bài | Đã áp dụng |
| 01/12/2026 | Dòng "Gợi ý", "Lời giải" và tab cao ít nhất 44px | Chỗ chạm đủ lớn cho ngón tay | Cùng bài | Đã áp dụng; **chưa thử chạm trên máy thật** |
| 01/12/2026 | Hình: số hình ở dòng riêng dưới hình, kiểu nhãn chữ hoa; chú thích nghiêng, màu phụ, canh giữa | Bản mẫu cũ: chú thích nghiêng canh giữa; nhãn theo các khối đã làm | Sách thử khối, bài "Hình" | Đã áp dụng |
| 01/12/2026 | Hình phóng tối đa 1,5 lần cỡ gốc | Chữ trong hình khoảng 16px trên máy tính; trên điện thoại khoảng 12px | Cùng bài | Đã áp dụng |
| 01/12/2026 | Vai màu trong hình: trục màu phụ, lưới màu đường mảnh, đường chính màu nhấn, đường phụ màu nhấn phụ | Đường cần xem nổi hơn trục và lưới | Cùng bài | Đã áp dụng |
| 01/12/2026 | Hình cát tuyến: cát tuyến nét liền màu nhấn phụ, tiếp tuyến nét đứt màu phụ, nhãn đặt tay; bỏ chấm thư viện tự thêm ở đỉnh parabol | Phân biệt hai đường được cả khi không nhìn màu; giống hình gốc | Chương mẫu "Giải tích" | Đã áp dụng |
| 01/12/2026 | Mục lục: hai phương án (gập ở đầu bài, trang riêng) | Chi tiết nổi bật, cần chọn bằng mắt | Đầu trang bài (hai nút so sánh đã gỡ) | **Chủ dự án chọn phương án 1** (gập ở đầu bài) ngày 01/12/2026 |
| 01/12/2026 | Mục lục ghi "Chương I · tên chương", bài lùi vào, mục của bài đang đọc lùi thêm | Cùng cách ghi chương ở đầu bài | Mọi sách nhiều bài | Đã áp dụng |
| 01/12/2026 | Nút chuyển bài chỉ ghi tên bài, không ghi tên chương khi sang chương khác | Gọn; đề xuất đã duyệt chỉ nêu tên bài | Cuối bài | Đã áp dụng |
| 01/12/2026 | Sách một bài không hiện nút chuyển bài | Không có gì để chuyển | Chương mẫu "Giải tích" | Đã áp dụng |
| 01/12/2026 | Nút chủ đề, cỡ chữ: hai phương án (gập cạnh mục lục, hàng nút luôn hiện) | Chi tiết nổi bật, cần chọn bằng mắt | Đầu trang bài (hai nút so sánh đã gỡ) | **Chủ dự án chọn phương án 1** (gập cạnh mục lục) ngày 01/12/2026 |
| 01/12/2026 | Mở mục lục hoặc tùy chọn thì phần đó chiếm cả hàng | Để nội dung đủ chỗ trên điện thoại | Đầu trang bài | Đã áp dụng |
| 01/12/2026 | Nút đã học ghi "Đánh dấu đã học", sau khi bấm ghi "✓ Đã học" | Một nút bật tắt | Cuối bài | Đã áp dụng |
| 01/12/2026 | Hình không phóng theo cỡ chữ | Danh sách phóng theo được duyệt không gồm hình | Cỡ Lớn, Rất lớn | Đã áp dụng; AI đã nêu để xem lại |
| 01/12/2026 | Tên chủ đề trong mã: `paper`, `sepia`, `night` | Quy tắc tên bằng tiếng Anh | Nút chủ đề | Đã áp dụng |
| 01/12/2026 | Web xem trước nhớ chủ đề đã chọn | Khỏi chọn lại khi chuyển trang | Nút chủ đề | Đã áp dụng |
| 01/12/2026 | Xem nhanh: hai phương án (ô nổi, mở dưới đoạn văn) | Chi tiết nổi bật, cần chọn bằng mắt | Bài có dẫn chiếu (hai nút so sánh đã gỡ) | **Chủ dự án chọn phương án 1** (ô nổi) ngày 01/12/2026 |
| 01/12/2026 | Hai nút "Đi tới …" và "Đóng" đặt ở đầu ô | Luôn thấy, không phải cuộn hết ô | Ô xem nhanh | Đã áp dụng |
| 01/12/2026 | Màn hình hẹp hơn 600px: ô nổi thành tấm ở mép dưới | Ô nổi cạnh dẫn chiếu không đủ chỗ trên điện thoại | Khung điện thoại | Đã áp dụng; **chưa thử trên máy thật** |
| 01/12/2026 | Trang sách: hai phương án (trang tựa, bìa bên cạnh) | Chi tiết nổi bật, cần chọn bằng mắt | Trang sách (hai nút so sánh đã gỡ) | **Chủ dự án chọn phương án 1** (trang tựa) ngày 01/12/2026 |
| 01/12/2026 | Bìa chữ: khung kẻ đôi, tỉ lệ 2:3, tên sách, họa tiết hình thoi, tác giả. Dựng một kiểu | Dùng lại nét của trang mở chương | Trang sách của cuốn "Đạo hàm" | Đã áp dụng; muốn so thêm kiểu thì nêu |
| 01/12/2026 | Bìa chữ vẫn lặp tên sách dù tên đã có ngay bên cạnh | Giống bìa và trang tựa của sách in | Cùng trang | Đã áp dụng |
| 01/12/2026 | Đã học hết thì nút trở lại "Bắt đầu đọc" | Không còn bài chưa học để đọc tiếp | Trang sách | Đã áp dụng |
| 01/12/2026 | Hàng "Tùy chọn đọc" ở trang sách đứng giữa, thẳng với cột trang | Trang sách không có lề ghi chú | Trang sách, màn rộng | Đã áp dụng |
| 01/12/2026 | Danh sách định lý: hai phương án (dòng chữ, bảng) | Chi tiết nổi bật, cần chọn bằng mắt | Trang "Danh sách định lý" của "Giải tích nhập môn" (hai nút so sánh đã gỡ) | **Chủ dự án chọn phương án 1** (dòng chữ) ngày 01/12/2026 |
| 01/12/2026 | Phương án bảng: khung hẹp hơn 30em thì tên xuống dưới số | Hai cột làm tên bị ép còn mỗi dòng một chữ ở điện thoại, chữ Rất lớn | Không còn trên trang | Không dùng, vì phương án bảng không được chọn |
| 01/12/2026 | Nút chuyển trang ở trang phụ vẫn ghi "Bài trước", "Bài sau" | Một cách gọi cho cả sách | Trang phụ | Đã áp dụng; muốn đổi thành chữ khác thì nêu |
| 01/12/2026 | Trong mục lục, trang phụ sát lề, ngăn với chương bằng đường kẻ mảnh, không đặt nhãn "Đầu sách", "Cuối sách" | Tên trang đã đủ rõ | Mục lục, trang sách | Đã áp dụng |
| 01/12/2026 | Đường về trang sách khi đang đọc: hai phương án (đầu trang, trong mục lục) | Chi tiết nổi bật, cần chọn bằng mắt | Trang bài (hai nút so sánh đã gỡ) | **Chủ dự án chọn phương án 1** (đầu trang) ngày 01/12/2026 |
| 01/12/2026 | Liên kết đầu trang cùng cỡ, kiểu chữ hoa màu nhấn như dòng "Mục lục", đứng trước nó | Cùng một hàng điều hướng | Cùng trang | Đã áp dụng |
| 01/12/2026 | Trang cuối cuốn: "Hết sách →", "Về trang sách", cùng kiểu với "Bài sau" | Theo kế hoạch sửa đã duyệt | Trang cuối cuốn | Đã áp dụng |
| 02/12/2026 | Màn hình khóa: hai phương án (1. thẻ giữa trang, 2. khung mờ: vạch xám như dòng văn, thẻ nổi lên đè). Tạm dùng phương án 1 | Chi tiết nổi bật, cần chọn bằng mắt | Khu "Sách đã đăng" của web xem trước: chọn "Khách chưa mua", mở bài khóa; nút chọn phương án ở đầu trang | **Chờ chủ dự án chọn** |
| 02/12/2026 | Nhãn "Khóa" ở mục lục: chữ hoa nhỏ trong khung mảnh, ngay sau tên bài, màu chữ phụ | Là chữ, không chỉ biểu tượng, để trình đọc màn hình đọc được | Mục lục và trang sách, khu "Sách đã đăng" | Đã áp dụng |
| 02/12/2026 | Kết quả tìm kiếm: hai phương án (1. gộp theo bài, 2. danh sách phẳng). Tạm dùng phương án 1 | Chi tiết nổi bật, cần chọn bằng mắt | Web xem trước, khu "Sách đã đăng": trang tìm kiếm, nút "Kết quả tìm kiếm" ở đầu trang | **Chờ chủ dự án chọn** |
| 02/12/2026 | Chữ khớp tô sáng bằng nền --highlight của chủ đề (không đổi màu chữ); nhãn khối ở trên đoạn trích bằng chữ hoa nhỏ màu nhấn | Cùng tinh thần nhãn khối của theme classic; dùng biến màu có sẵn | Trang tìm kiếm | Đã áp dụng |
