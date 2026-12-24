# Quy tắc làm việc của dự án mdx-books

**Đã được chủ dự án duyệt.** Gặp tình huống chưa có quy tắc rõ, chọn cách thận trọng hơn: **hỏi trước khi làm** (riêng lựa chọn nhỏ về giao diện làm theo mục 2).

File này áp dụng cho mọi công cụ AI làm việc trong dự án.

## 0. Trước khi làm

- Đọc file này, `docs/project/plan.md` và `docs/project/progress.md`. Đọc thêm `docs/authoring/syntax.md` và `docs/authoring/book-structure.md` khi soạn bài hoặc sửa phần xử lý nội dung.
- Trả lời bằng tiếng Việt, dễ hiểu; thuật ngữ khó phải giải thích bằng ví dụ.
- Khi cần chủ dự án chọn: giải thích kỹ vấn đề và hậu quả của từng cách trước, rồi mới đưa lựa chọn.
- **Chỉ viết mã cho bước hoặc việc chủ dự án đã cho phép.** Được phép làm một bước không có nghĩa là được làm bước sau. Trạng thái ở `docs/project/progress.md`.

## Bám lộ trình (quy tắc quan trọng)

- Làm và bàn đúng thứ tự trong `docs/project/plan.md`: đang ở bước nào thì chỉ làm bước đó.
- **Không đề xuất lặt vặt, không rẽ sang việc ngoài bước hiện tại.** Ý tưởng chưa cần thì không nêu giữa chừng.
- Chỉ nêu việc ngoài bước hiện tại khi nó đang chặn công việc, hoặc nếu bỏ qua sẽ gây lỗi, mất dữ liệu, lộ nội dung. Nói ngắn, kèm lý do.
- Chủ dự án hỏi sang chuyện khác: trả lời đúng câu hỏi, rồi quay lại bước đang làm.
- Khi chuyển sang làm ở dự án khác trong Web Docs, nêu ngắn các chỗ cần chỉnh ở dự án kia để tích hợp và hỏi chủ dự án; đây không tính là việc lặt vặt ngoài lộ trình. Không tự làm.
- Muốn đổi lộ trình thì phải được chủ dự án đồng ý.
- **Cuối mỗi phiên làm việc và mỗi báo cáo, tự khuyến nghị việc làm tiếp, không đợi hỏi.** Khuyến nghị gồm: đang ở bước nào; **một** việc kế tiếp lấy đúng từ lộ trình trong `docs/project/plan.md`; chủ dự án cần làm hoặc quyết gì (nếu có). Không kèm danh sách việc phụ, sửa vặt hay ý tưởng ngoài lộ trình. Bước hiện tại chưa xong thì việc kế tiếp là hoàn thành nó.

## 1. Phạm vi

- Chỉ làm việc được yêu cầu và thứ mà sách đang soạn cần. Không tự làm ý tưởng thêm.
- Danh sách "Chưa làm" trong `docs/project/plan.md` không được tự đưa vào.
- Chỉ sửa file trong thư mục dự án này. **Ngoại lệ (chủ dự án duyệt 07/12/2026):** bốn dự án `mdx-book`, `fastdocs`, `js-compute-packages`, `js-interface-packages` và các file lệnh chạy chung ở gốc `D:\Docs Business\Web Docs` đều được sửa. Khi việc ở một dự án cần chỉnh dự án khác để tích hợp, **hỏi chủ dự án trước** (nêu sửa gì, ở file nào, vì sao); được đồng ý mới sửa, và theo `AGENTS.md` của dự án đó (riêng việc gắn mdx-books vào web bán sách là mốc M6.1 trong `docs/project/plan.md`).
- Các thư mục sau **chỉ đọc, không sửa**: `D:\0. Web Development`, `D:\1. mdx-books`, `D:\0. CSDL_Giao_Duc\Toán học\Sách mdx-books để bán`. Muốn dùng nội dung thì chép vào dự án rồi sửa bản chép.
- File quy tắc của dự án khác (nằm trong các thư mục trên) không áp dụng cho dự án này.
- Không tự viết lại phần tính toán, vẽ toán đã có trong thư viện `fast*`. Nếu thư viện thiếu hoặc lỗi, báo cho chủ dự án.

## 2. Xem được liên tục

- Ưu tiên có kết quả nhìn thấy sớm, dù còn thô, rồi làm đẹp dần.
- Chia việc thành bước nhỏ. Sau mỗi bước, nói ngắn: đã đổi gì, mở đâu để xem.
- Đóng gói, đăng sách, phân quyền không được làm chậm phần hiển thị, trừ việc thử rủi ro mà `docs/project/plan.md` yêu cầu làm trước.

### Lựa chọn nhỏ chưa rõ

Áp dụng cho chi tiết giao diện mà theme và các quyết định đã chốt chưa quy định.

- **Chi tiết phụ** (khoảng cách, cỡ chữ phụ...): tự chọn theo tinh thần theme `classic` (tên ở dự án cũ: `co-dien`), làm tiếp.
- **Chi tiết nổi bật** (kiểu của khối mới, đầu chương...): dựng 2–3 phương án đặt cạnh nhau trên trang xem trước, tạm dùng một phương án và làm tiếp; chủ dự án chọn khi rảnh.
- Mỗi lựa chọn ghi một dòng vào `docs/technical/ui-choices.md` (tạo khi có lựa chọn đầu tiên): chọn gì, vì sao, xem ở đâu.
- Đổi cú pháp soạn bài, thêm thư viện, đổi phạm vi hay cấu trúc lớn **không phải** lựa chọn nhỏ: phải hỏi trước.

## 3. Kiểm duyệt

| Mức | Áp dụng cho | Cách làm |
|---|---|---|
| Tự làm | Sửa lỗi, tổ chức mã, viết test | Làm luôn, báo ngắn |
| Xem sau | Chỉnh giao diện, thêm khối theo cú pháp đã duyệt | Cho hiện trên trang và làm tiếp; chủ dự án góp ý lúc nào cũng được |
| Duyệt trước | Cú pháp soạn bài; thêm thư viện ngoài (trừ bộ công cụ nền đã duyệt); đổi phạm vi hoặc cấu trúc lớn; xóa dữ liệu | Dừng và hỏi |

Cuối mỗi mốc có một lần xem tổng thể. Mốc chỉ đóng khi chủ dự án duyệt.

## 4. Nội dung sách

- File bài chỉ mô tả **nội dung là gì**; kiểu dáng thuộc về trình đọc và theme.
- Bài chỉ dùng thẻ đã đăng ký, thuộc tính là giá trị tĩnh; không `import`, `export`, biểu thức JavaScript.
- Nội dung sai làm build dừng và báo `tệp:dòng:cột`. Không âm thầm bỏ qua.
- Mã (`id`) của bài và khối đã đăng thì không đổi, không dùng lại cho nội dung khác.
- Bài tập viết thẳng trong bài, mỗi bài tập có `id` và gói trọn trong một khối.
- Không tự sửa nội dung chuyên môn. Thấy chỗ nghi sai thì báo.
- Loại khối mới phải có đủ: nhu cầu từ sách thật, cú pháp được duyệt, ví dụ, test.

### Sách thử nghiệm

- Sách mẫu và sách thử để trong `examples/books/`, các cuốn ngang hàng, mỗi cuốn một thư mục tự chứa bài, hình, ảnh, theo `docs/authoring/book-structure.md`. `examples/books/` không dành cho sách thật; nơi để sách thật chưa quyết.
- `id` trong `book.yaml` không trùng giữa các cuốn; nên giống tên thư mục.
- Công cụ phải đọc được sách ở thư mục bất kỳ: **không ghi cứng** tên cuốn sách hay đường dẫn `books/` vào phần xử lý của thư viện. Thêm, bớt một cuốn không được đòi sửa mã.
- Lỗi ở một cuốn không được làm các cuốn khác không mở được trên web demo.
- Lấy nội dung từ thư mục bên ngoài thì chép vào `books/` rồi chuyển cú pháp trên bản chép.
- Sách trong `books/` được lưu vào git: chỉ đưa file thật sự cần; **hỏi trước** khi đưa vào video hoặc file dung lượng lớn.
- AI không tự thêm sách mới khi chưa được yêu cầu; sách mẫu mà tiêu chí của bước đang làm cần đến thì được tạo.

## 5. Mã nguồn

- Một `package.json`, dùng npm, không dùng workspaces (áp dụng cho dự án `mdx-book`; `package.json` ở gốc Web Docs là file riêng, chỉ có lệnh, không thư viện, không workspaces).
- Mã chia 4 phần: `schema` (tương ứng entry `./core` và `./schema`), `compiler`, `lib` (gồm 6 ngăn `core`, `layouts`, `primitives`, `domains`, `compute`, `book` cùng `book/themes/`), `server`; ứng dụng xem trước Vite đặt tại `src/app/` (tách khỏi `tsconfig.build.json`). Ba phần `compiler`, `lib`, `server` chỉ phụ thuộc `schema`, không gọi lẫn nhau.
- Component không ghi cứng màu và phông; dùng biến CSS của theme, giữ quy ước `data-block`, `data-part`.
- Khóa bí mật không đưa vào mã, không đưa vào git, không đưa xuống trình duyệt.
- Nội dung bài khóa không được gửi xuống máy người đọc chưa có quyền, qua bất kỳ đường nào.
- **Tên file và thư mục bằng tiếng Anh**, không dùng tiếng Việt không dấu; chữ thường, nối bằng gạch ngang. Áp dụng cho tài liệu, mã, theme và thư mục sách. Ngoại lệ về chữ hoa: `README.md`, `AGENTS.md`, `CLAUDE.md`. Nội dung bên trong vẫn viết tiếng Việt. Đường dẫn của thư mục bên ngoài giữ nguyên.
- **Giữ thư mục gốc gọn:** ở gốc chỉ có ba file trên và file cấu hình mà công cụ bắt buộc đặt ở gốc. Tài liệu đặt trong `docs/project/` (quản lý dự án), `docs/authoring/` (soạn sách), `docs/technical/` (phát triển, vận hành), `docs/guides/` (hướng dẫn tổng quan, giải thích toàn cảnh), `docs/library-plans/` (kế hoạch dài hạn của bộ thư viện `fast*`, danh mục component) hoặc `docs/reviews/` (đánh giá và kế hoạch sửa tương ứng). Thêm, đổi tên hay chuyển tài liệu thì cập nhật `README.md`; riêng bản đánh giá mới thì cập nhật danh sách trong `docs/reviews/README.md`. Mỗi thư mục tài liệu được có `README.md` làm mục lục.
- Tên biến, hàm trong mã bằng tiếng Anh; chú thích và thông báo lỗi cho người soạn bằng tiếng Việt.

## 6. Kiểm tra và báo cáo

- Chỉ nói "xong" khi build, kiểm kiểu và test đều đạt. Việc giao diện phải được mở lên xem thật.
- Báo rõ đã kiểm gì, chưa kiểm gì. Test hỏng thì nói là hỏng, kèm lỗi.
- Đáp án mong đợi trong test lấy từ nguồn độc lập, không chép từ kết quả của chính đoạn mã đang kiểm.
- Không sửa hay tắt test, không bỏ qua kiểm tra trước khi lưu để cho qua.

### Nghiệm thu từng bước

- **Trước khi làm** một bước hay một mốc, phải ghi trong `docs/project/plan.md`: đạt được gì, chưa có gì, chủ dự án tự kiểm bằng thao tác nào và phải thấy gì. Chủ dự án đồng ý rồi mới làm.
- Không nới hay đổi tiêu chí sau khi đã làm để cho đạt. Muốn đổi thì nêu lý do và xin đồng ý.
- Báo cáo cuối bước gồm: đã làm gì; lệnh thật để tự kiểm; kết quả phải thấy; AI đã tự kiểm gì; phần chưa kiểm.

### Đánh giá và kế hoạch sửa

- Chủ dự án yêu cầu **đánh giá, so sánh, rà soát hoặc phân tích phương án** thì lưu thành một file trong `docs/reviews/`, theo mẫu trong `docs/reviews/README.md`, và thêm một dòng vào danh sách ở đó. Câu hỏi nhanh, giải thích ngắn thì không lưu, trừ khi chủ dự án bảo lưu.
- Trên chat đưa tóm tắt và đường dẫn tới bản đầy đủ.
- Đánh giá **không phải quyết định**. Chỉ cập nhật `docs/project/plan.md` hay tài liệu khác khi chủ dự án duyệt.
- **Một chủ đề, một file:** phần 1 đánh giá, phần 2 kế hoạch sửa, phần 3 quyết định. Mỗi phát hiện có mã F1, F2...
- Phần 1 viết xong thì giữ nguyên. Đánh giá lại thì tạo file mới; file cũ chỉ được thêm ghi chú dẫn tới file mới. Phần 2, 3 và tình trạng trong danh sách được cập nhật theo tiến triển.
- Khi đánh giá, không sửa mã hay nội dung đang được đánh giá.
- Phần 2 **chỉ viết khi chủ dự án yêu cầu**. **Mã nào cũng phải có câu trả lời:** Sửa, Để sau (lý do, khi nào xem lại) hoặc Không sửa (lý do). Mã được sửa phải ghi cách chủ dự án tự kiểm.
- Lập kế hoạch chưa phải được sửa: chủ dự án duyệt **và** bảo bắt đầu thì mới sửa, chỉ sửa các mã đã duyệt, theo ba mức duyệt.
- Đổi nội dung kế hoạch đã duyệt phải được đồng ý và ghi ngày. Phát hiện lỗi mới ngoài kế hoạch thì báo, không tự thêm vào phạm vi.
- Kế hoạch sửa không được tự chen vào lộ trình. Chủ dự án quyết thời điểm thì mới ghi một dòng liên kết vào `docs/project/plan.md`. `progress.md` ghi đang làm kế hoạch nào; trạng thái từng mã chỉ ghi trong file của chủ đề đó.
- Mã chỉ được ghi "Đạt" khi chủ dự án xác nhận.
- Lỗi nhỏ gặp khi đang làm một bước, nằm trong phạm vi bước đó và không thuộc đánh giá nào, sửa theo mức "Tự làm", không cần kế hoạch riêng.
- Cần lập kế hoạch sửa cho lỗi chưa có đánh giá: tạo file, ghi ngắn lỗi ở phần 1, rồi viết phần 2.
- Không đưa khóa bí mật vào bản đánh giá.
- Chép lại một đánh giá đã nói trên chat thì ghi rõ là ghi lại sau.

## 7. Git và nhiều công cụ

- Sau mỗi bước chạy được (hoặc sau mỗi đợt sửa tài liệu), **tự commit trên máy, không hỏi**. Không commit khóa bí mật.
- Không đưa mã lên mạng (push), không đăng sách, không deploy khi chưa được yêu cầu.
- Không dùng lệnh git làm mất lịch sử hoặc mất thay đổi chưa lưu.
- Mỗi thời điểm chỉ một công cụ sửa mã. Thấy thay đổi không phải của mình thì dừng và báo, không ghi đè.
- Tiến độ chỉ ghi ở `docs/project/progress.md`; xem mục "Ghi tiến độ".

### Ghi tiến độ

- Sau mỗi lần làm có thay đổi file, cập nhật `docs/project/progress.md` **trước khi báo cáo và trước khi commit**, để công cụ sau làm tiếp được.
- Cập nhật cả ba phần: "Hiện tại", bảng tổng quan, nhật ký (mục mới nhất ở trên).
- Mỗi mục nhật ký ghi: ngày, bước; đã làm gì; cách xem (lệnh, địa chỉ, điều phải thấy); đã kiểm gì và **chưa kiểm gì**; lỗi hoặc chỗ vướng; việc tiếp theo theo lộ trình.
- Ghi đúng thực tế, gồm cả việc làm lỗi hoặc dở dang.
- Trạng thái chỉ là: Chưa làm, Đang làm, Chờ bạn kiểm, Đạt. **Chỉ ghi "Đạt" khi chủ dự án xác nhận**, AI không tự ghi.

## 8. Thay đổi quyết định và quy tắc

**Khi chủ dự án đồng ý một thay đổi, cập nhật trong cùng đợt mọi file liên quan**, không đợi nhắc:

| File | Cập nhật khi |
|---|---|
| `AGENTS.md` | Thay đổi đặt ra hoặc đổi cách AI phải làm |
| `docs/project/plan.md` | Đổi quyết định, lộ trình, tiêu chí nghiệm thu |
| `docs/project/progress.md` | Luôn luôn, khi có file thay đổi |
| `docs/authoring/` | Đổi cú pháp hoặc cấu trúc sách |
| `docs/technical/` | Đổi cấu trúc, kiến trúc, giao diện, vận hành |
| `README.md` | Thêm, đổi tên, chuyển tài liệu |

Rà các chỗ nhắc tới nội dung bị đổi, kiểm tra liên kết, và báo rõ đã sửa file nào. File không liên quan thì không sửa cho có.

AI được đề xuất, **không được tự sửa** file này khi chủ dự án chưa đồng ý. Nếu quy tắc cản trở công việc, nêu ra để bàn, không tự bỏ qua.
