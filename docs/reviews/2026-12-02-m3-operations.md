# Vận hành đăng sách trước M3: đăng, sửa sách đã bán, quay lại bản cũ, sao lưu

## 1. Đánh giá

### Yêu cầu
Chủ dự án yêu cầu bàn phần vận hành đăng sách (đăng, sửa lỗi sách đã bán, sao lưu) trước khi viết tiêu chí M3, theo mục 4 và 9 của [plan.md](../project/plan.md). Chưa viết mã, chưa đổi kế hoạch.

Lần này AI **đọc thêm web bán sách FastDocs** (`C:\Projects\fastdocs`, chỉ đọc, bỏ qua mọi file chứa khóa bí mật), vì web đó đã tự đặt ra cách nhận sách. Đây là dự án khác; quy tắc của nó không áp dụng cho dự án này.

### Kết luận
1. **FastDocs đã dựng tới đâu:** cửa hàng, đăng nhập, thanh toán VietQR, trang quản trị, trình đọc có màn hình khóa, và cách nhận sách từ Supabase Storage. Tất cả chạy trên **dữ liệu giả** (`mock-books/`); chưa nối Supabase thật. Hồ sơ của nó ghi sáu mốc M0–M5 đã duyệt và "sẵn sàng triển khai lên hạ tầng thật".
2. **FastDocs đã giả định sẵn cách mdx-books đăng sách**, và cách đó **khác quyết định đã chốt của mdx-books** ở hai chỗ quan trọng: nó ghi đè bài tại chỗ và không giữ bản cũ, trong khi mdx-books đã chốt "giữ các bản cũ để quay lại khi lỗi". Ngoài ra hợp đồng giữa hai bên **chưa thống nhất** (F1, F2).
3. **Việc cần quyết trước khi viết tiêu chí M3** gồm năm điều, nêu ở phần "Các quyết định cần chủ dự án". AI khuyên chọn như ghi ở đó.
4. **Thứ tự làm đề xuất** cho M3 (để thấy kết quả sớm): đăng ra một **thư mục trên máy** cùng dạng với bộ dữ liệu giả của FastDocs, rồi mới tới Supabase thật. Không cần tài khoản đám mây cho các bước đầu.

### Phát hiện và bằng chứng

| Mã | Phát hiện | Bằng chứng | Đã thấy hay nhận định |
|---|---|---|---|
| F1 | FastDocs đăng sách bằng cách **ghi đè** các file ở chỗ cũ rồi ghi `manifest.json` sau cùng. Không có thư mục phiên bản, không có cách quay lại. Trái với quyết định đã chốt của mdx-books (mục 3.2 và bảng "Cập nhật sách" trong plan.md) | `fastdocs\docs\specs\06-content-and-security.md` mục 1.1; `fastdocs\src\lib\mdx-books\content-source.ts` đọc cố định `<slug>/manifest.json` | Đã thấy |
| F2 | **Hợp đồng định dạng chưa thống nhất, ngay trong FastDocs**: hồ sơ ghi `schemaVersion: 1`, `slug`, `edition`; mã kiểm tra ghi `"1.0.0"`, `bookSlug`, `version`. Khối bài của FastDocs (`LessonBlock`) cũng là loại giả lập, khác định dạng JSON bài của mdx-books | `specs\06` mục 2.1; `src\lib\mdx-books\contracts.ts` | Đã thấy |
| F3 | FastDocs gọi lệnh là `mdx-book publish`, trỏ tới `D:\0. CSDL_Giao_Duc\mdx-book`; đường dẫn đã cũ sau khi chuyển dự án, tên lệnh cũng khác (`mdx-books`). Sau khi đăng, quản trị viên phải **bấm tay** "Đồng bộ manifest" ở web | `README.md`, `specs\07` mục 2 (SOP 1), `api\admin\books\[id]\sync-manifest` | Đã thấy |
| F4 | `manifest.json` của FastDocs cần những thông tin mà sách mdx-books **chưa khai**: môn, lớp, đối tượng, kiến thức cần có, thời lượng từng bài. mdx-books chỉ có tên, phụ đề, tác giả, mô tả, bài đọc thử (`preview`) | `specs\06` mục 2.1; `book.yaml` hiện tại | Đã thấy |
| F5 | **Sao lưu còn hở.** (a) Dự án mdx-books **không có bản trên mạng** (`git remote` trống); (b) theo tài liệu Supabase, bản sao lưu tự động chỉ gồm cơ sở dữ liệu, **không gồm file trong Storage**; (c) gói Free của Supabase không có sao lưu tự động và tạm dừng dự án sau một tuần không dùng | `git remote -v`; [Database Backups](https://supabase.com/docs/guides/platform/backups); [Pricing](https://supabase.com/pricing); [Free project pausing](https://supabase.com/kb/faqs/platform/free-project-pausing) | Đã thấy (a); (b), (c) lấy từ tài liệu Supabase qua tìm kiếm, **chưa tự thử** |
| F6 | Đăng lên Supabase cần **khóa quản trị** (`service_role`, quyền toàn bộ) đặt trên máy của người soạn. Khóa lộ thì kẻ lạ đọc, xóa, sửa mọi sách và dữ liệu khách. Quy tắc dự án: khóa không vào mã, không vào git, không xuống trình duyệt | `plan.md` mục 3.8; `fastdocs\.env.example` (chỉ đọc tên biến) | Đã thấy |
| F7 | Kế hoạch mục 8 hứa "lệnh đăng so với bản trước để không đổi mã của bài đã đăng" nhưng **chưa có mã nào làm việc đó** | `plan.md` mục 8; không có mã so phiên bản trong `src/` | Đã thấy |
| F8 | Phần `server/` của thư viện còn trống. FastDocs **đã tự làm** nguồn sách (đọc Supabase), kiểm quyền đọc, ký đường dẫn ảnh, kho tiến độ. Làm lại ở thư viện là trùng việc | `architecture.md` mục "Chưa xác định"; `src\lib\mdx-books\*` của FastDocs | Đã thấy; kết luận "trùng việc" là nhận định |

### Giải thích ba việc vận hành

**Đăng sách** là chạy một lệnh ở máy bạn, đưa cả cuốn lên chỗ lưu để web đọc. Việc đáng lo duy nhất là **đăng dở dang**: đang tải thì người đọc mở sách, thấy mục lục trỏ tới bài chưa có. Cách tránh đã chốt: tải bài trước, chuyển "con trỏ bản mới" **sau cùng**; chưa chuyển thì người đọc vẫn thấy bản cũ nguyên vẹn.

**Sửa sách đã bán** là đăng một bản mới. Hai điều phải giữ:
- **Mã không đổi:** bài và khối đã đăng giữ nguyên `id`, vì tiến độ đã học của người mua và các dẫn chiếu dựa vào đó. Xóa một bài rồi dùng lại `id` cho bài khác sẽ làm dấu "đã học" của người mua gắn nhầm bài.
- **Quay lại được:** sửa xong mà hóa ra có lỗi thì phải lùi về bản trước trong vài giây, không phải soạn lại.

**Sao lưu** gồm ba thứ khác nhau, mỗi thứ mất theo một cách:

| Thứ cần giữ | Nằm ở đâu | Mất khi nào | Cách giữ |
|---|---|---|---|
| **Sách gốc** (bài, hình, cấu hình) | Máy bạn, trong git | Ổ cứng hỏng, xóa nhầm | Bản sao trên mạng (kho riêng tư), hoặc bản chép định kỳ ra nơi khác |
| **Bản đã đăng** | Supabase Storage | Xóa nhầm, mất project Supabase | Tái tạo được từ sách gốc nếu nhớ **đúng bản mã** đã build; giữ các bản cũ để lùi |
| **Dữ liệu khách** (đơn, quyền đọc, tiến độ) | Cơ sở dữ liệu Supabase | Hỏng, xóa nhầm | Việc của web FastDocs: gói Pro có sao lưu hằng ngày |

Điều mới quan trọng: **sao lưu tự động của Supabase không chứa file trong Storage**. Vì vậy nguồn thật sự của sách phải là sách gốc trong git, và git phải có bản thứ hai ở nơi khác.

### Các quyết định cần chủ dự án

**Q1. Ai định nghĩa hợp đồng giữa thư viện và web?**
- *Thư viện định nghĩa* (khuyên chọn): mdx-books ghi tài liệu `publish-format` mô tả đúng file mà lệnh đăng tạo ra; FastDocs sửa lớp tiếp nhận của nó (một file chính `contracts.ts`, `content-source.ts` và `reader-bridge.tsx`) cho khớp. Hậu quả: phải sửa FastDocs, trong phiên làm việc của chính dự án đó; AI ở dự án này không sửa file ở đó.
- *Web định nghĩa:* mdx-books làm đúng theo hồ sơ FastDocs. Hậu quả: mdx-books chịu các điểm mâu thuẫn ở F1, F2 và phải bỏ quyết định "giữ bản cũ".

**Q2. Chỗ đặt bản đã đăng: thư mục theo phiên bản hay ghi đè?**
- *A. Mỗi lần đăng một thư mục riêng, và một file nhỏ chỉ "bản hiện hành"* (khuyên chọn): quay lại bản cũ là đổi file nhỏ đó, tức thì và không sửa đè gì. Web chỉ phải đọc thêm file nhỏ này (sửa một chỗ trong `content-source.ts`). Tốn dung lượng lưu: mỗi bản một bộ.
- *B. Giữ chỗ cũ của FastDocs, chỉ chép thêm bản lưu:* web không phải sửa, nhưng quay lại là **chép đè** từng bài, không tức thì. Giữa lúc chép, người đọc có thể thấy lẫn bài mới và bài cũ. Dung lượng lưu cũng gấp đôi.

**Q3. Khi người soạn xóa hoặc đổi `id` của bài đã đăng, lệnh đăng xử lý ra sao?**
- *Chặn, trừ khi có cờ cho phép rõ ràng* (khuyên chọn): lệnh liệt kê mã bị mất và hỏi lại. Mã đã bỏ được ghi vào danh sách "đã dùng", không bao giờ cấp lại. Hậu quả: bạn bị cản khi cố tình xóa, đổi lại là không ai bị lệch tiến độ.
- *Chỉ cảnh báo:* nhanh hơn, nhưng sai sót chỉ lộ ra khi khách phàn nàn.

**Q4. Đăng xong có lên ngay không?**
- *Lên ngay, kèm kiểm tra tự động và quay lại tức thì* (khuyên chọn): ít bước. Nếu lỗi lọt qua thì lùi bản.
- *Tải lên rồi chờ lệnh "phát hành" riêng:* cho phép xem trước khi khách thấy, nhưng web phải có trang xem bản chưa phát hành. Đó là phần việc thêm ở FastDocs, có thể làm sau.

**Q5. Sao lưu.** Cần bạn xác nhận ba việc: (a) tạo **kho git riêng tư trên mạng** cho dự án này (việc đẩy mã lên mạng chỉ làm khi bạn bảo); (b) khi bán thật thì dùng **gói trả phí** của Supabase, vì gói Free tạm dừng dự án sau một tuần không dùng; (c) mỗi lần đăng, lệnh ghi lại **mã commit** của sách gốc và **số phiên bản thư viện**, để tái tạo đúng bản đã bán.

### Việc AI không làm, và điều bạn cần làm
- **Khóa Supabase:** AI không bao giờ cần xem khóa. Bạn tự đặt vào biến môi trường của máy (hoặc file `.env` nằm ngoài git); lệnh đăng đọc từ đó. Đừng gửi khóa vào khung chat.
- **Thử trên dự án Supabase tạm**, không dùng dự án bán hàng thật, cho tới khi mọi thứ chạy đúng.
- **Không thêm gói npm:** đăng lên Supabase dùng giao diện web (REST) có sẵn của Storage bằng `fetch`, nên không cần thêm thư viện.

### Đề xuất thứ tự cho M3 (chưa phải tiêu chí)
1. Đăng ra **thư mục trên máy** theo hợp đồng ở Q1–Q2, kèm lệnh quay lại bản cũ; FastDocs chạy ở chế độ `local` đọc được sách mẫu.
2. Kiểm tra ổn định `id`, ghi lại mã commit và phiên bản thư viện (Q3, Q5c).
3. Đăng lên Supabase **tạm**; thử đăng dở dang, ngắt giữa chừng, quay lại.
4. Màn hình khóa, đọc thử, ảnh của bài khóa qua đường có kiểm quyền (đường ảnh đã dựng ở M2.4), thử iframe.
5. Chuyển sang Supabase thật khi bạn sẵn sàng.

Mỗi bước có tiêu chí riêng, viết và duyệt trước khi làm, như các mốc trước.

### Đã kiểm bằng cách nào
Đọc `plan.md` (mục 1, 3, 4, 5, 8, 9) và `architecture.md` của dự án này. Đọc ở FastDocs: `README.md`, `docs\PROGRESS.md`, `docs\specs\06` và `07` (phần đầu, SOP, sao lưu), `supabase\migrations\0001_init.sql` (chỉ tìm từ khóa), `src\lib\mdx-books\contracts.ts`, `content-source.ts`, `access.ts` (phần đầu), `mock-books\...\manifest.json` (phần đầu), tên biến trong `.env.example`. Tra tài liệu Supabase về sao lưu và tạm dừng dự án. Không đọc file nào chứa khóa; không sửa gì ngoài dự án này.

### Chưa kiểm
Chưa chạy FastDocs; chưa thử bất cứ đường nào với Supabase thật; chưa đọc `reader-bridge.tsx`, các file kế hoạch `plan-m4`, `plan-m5` và `specs\03`, `04`, `05` ngoài các dòng khớp từ khóa. Chưa biết bạn đã có tài khoản và dự án Supabase hay chưa, đặt ở khu vực nào. Các điều về Supabase (sao lưu không gồm Storage, gói Free tạm dừng) lấy qua tìm kiếm tài liệu chính thức, **chưa tự thử**.

### Người đánh giá
Claude Code (Claude Sonnet 5.5), 02/12/2026, tại mốc git `f34996a`. Người đánh giá cũng là người viết mã của thư viện.

## 3. Quyết định của chủ dự án

| Ngày | Quyết định: duyệt mã nào, làm lúc nào |
|---|---|
| 02/12/2026 | Chọn **theo khuyến nghị cho cả năm câu**: Q1 thư viện định nghĩa hợp đồng; Q2 mỗi lần đăng một thư mục phiên bản kèm file "bản hiện hành"; Q3 chặn mất hoặc đổi `id` trừ khi có cờ; Q4 đăng xong lên ngay; Q5 kho git riêng tư trên mạng, gói Supabase trả phí khi bán thật, ghi mã commit và phiên bản thư viện mỗi lần đăng. Kết quả ghi ở [operations.md](../technical/operations.md) |
