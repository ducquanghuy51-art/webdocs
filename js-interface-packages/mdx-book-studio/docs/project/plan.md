# Kế hoạch phát triển thư viện mdx-books

Cập nhật ngày 01/12/2026, bản 4. Mục 1 là các quyết định đã chốt. Các mục sau là đề xuất triển khai, **chờ duyệt**.

**Tiến độ và trạng thái hiện tại:** xem [progress.md](progress.md).

## 1. Quyết định đã chốt

### Nền tảng

| Chủ đề | Quyết định |
|---|---|
| Sử dụng | Cá nhân, không công bố. Thư viện **độc lập**: web nào dùng nó (kể cả web bán sách) là bên dùng, không phải điều kiện của lộ trình |
| Web dùng thư viện | **Dự án riêng** (ví dụ web bán sách bằng Next.js trên Vercel), dùng thư viện qua gói `.tgz`. **Quyết định 02/12/2026: mdx-books phát triển độc lập, không phụ thuộc, không đọc và không chờ dự án nào, kể cả FastDocs.** Tích hợp đi qua tài liệu hợp đồng (`publish-format.md`, `reader-gate.md`, `host-guide.md`) và dự án mẫu trong repo (M3b) |
| Loại sách | Giáo dục, khoa học kỹ thuật: Toán, Lý, Hóa, Sinh, Tin học |
| Ngôn ngữ | Chỉ tiếng Việt (nội dung có thể kèm thuật ngữ tiếng Anh) |
| Người soạn | Một người, biết code |
| Dự án cũ `D:\1. mdx-books` | Viết lại mã mới; chỉ lấy theme và sách mẫu |
| Sách Olympic | Chỉ để tham khảo; thư viện không giới hạn ở các tài liệu đó |
| 4 thư viện `fast*` | Đưa vào bằng gói `.tgz`; mã gốc phát triển riêng |
| Công cụ AI | Đang cân nhắc: dùng Claude nếu làm tốt; nếu không thì Gemini hoặc Codex. Quy tắc không phụ thuộc một công cụ |

### Nội dung và cách soạn

| Chủ đề | Quyết định |
|---|---|
| Cấu trúc sách | Chương → Bài; mỗi bài là một trang |
| Cú pháp khối | Thẻ thành phần, ví dụ `<Theorem>` |
| Biên dịch | MDX thành dữ liệu JSON |
| Đánh số | Tự động theo chương. Định nghĩa, định lý, bổ đề, hệ quả, ví dụ, phương pháp **đếm chung** một dãy; bài tập, hình, công thức, bảng (bọc trong `Table`) đếm riêng |
| Nhiều lời giải | Bài tập viết nhiều `Solution`, hiển thị dạng tab |
| Tên trong bài | Thẻ, thuộc tính, `id`, giá trị bằng **tiếng Anh** |
| Mức độ bài tập | Mỗi sách tự khai trong `book.yaml`; mặc định `basic`, `applied`, `advanced` |
| Bài tập | Viết thẳng trong bài; sau này có thể xây cơ sở dữ liệu bài tập riêng |
| Gợi ý, lời giải | **Mở lần lượt**; không chấm điểm |
| Nội dung dùng chung giữa các sách | Hiện chưa có; chưa làm; tránh cơ sở dữ liệu phức tạp |
| Khối bổ trợ ngay bản đầu | Cả 4 nhóm ở mục 4 |
| Hình `fast*` | Mỗi hình một file mã cạnh bài; bài gọi tên |
| Công cụ soạn | Xem trước tức thì (lỗi kèm số dòng), lệnh tạo mẫu |
| Nơi để sách thật | Chưa cần quyết định; hiện chỉ phát triển |
| Sách thử nghiệm | Nhiều cuốn trong `books/`, mỗi cuốn một thư mục; web demo có trang chọn sách (M0 bước 3) |

### Trải nghiệm đọc

| Chủ đề | Quyết định |
|---|---|
| Kiểu đọc | Cuộn trước; thiết kế sẵn để thêm lật trang |
| Giao diện | Hệ thống theme; làm `classic` (tên cũ `co-dien`) trước, **giữ nguyên** giao diện như dự án cũ |
| Thiết bị | Điện thoại, máy tính bảng, máy tính |
| Tiện ích | Mục lục, chuyển bài, cỡ chữ, sáng/tối, tìm kiếm, tiến độ |
| Tiến độ | Người đọc tự đánh dấu bài đã học xong |
| Dẫn chiếu | Ô xem nhanh tại chỗ, có nút đi tới; không lộ nội dung bài khóa |
| Công thức | KaTeX dàn thành HTML lúc build, phông KaTeX; chữ trong `\text` dùng phông của bài. Khác bản mẫu cũ (MathML, STIX Two Math) |
| Phần của sách | Trang đọc; bìa và trang sách; màn hình khóa; phụ lục tra cứu |
| Nội dung động | Video, âm thanh, đồ thị, hình học, mô phỏng, 3D |
| Mô phỏng | Component dùng chung trong thư viện; mô phỏng riêng chạy trong iframe |

### Xuất bản, quyền đọc và cách làm việc

| Chủ đề | Quyết định |
|---|---|
| Xuất bản | Dùng CLI, tách khỏi việc deploy web |
| Cập nhật sách | Người mua luôn thấy bản mới nhất; giữ các bản cũ để quay lại khi lỗi. **Chốt chi tiết 02/12/2026:** mỗi lần đăng một thư mục phiên bản, một file ghi bản hiện hành, `id` đã đăng không mất; xem [operations.md](../technical/operations.md) |
| Quyền đọc | Đọc thử theo chương/bài; chặn nội dung khóa ở server |
| Lưu trữ | Supabase Storage |
| Bản đầu tiên | Ưu tiên hiển thị đẹp, có chương mẫu Toán THPT chạy trên máy |
| Theo dõi | **Nhìn thấy hiển thị liên tục** trong quá trình phát triển; tránh phải chờ lâu mới có kết quả |
| Kiểm duyệt | **Ba mức**: Tự làm, Xem sau, Duyệt trước (xem `AGENTS.md` mục 3); xem tổng thể cuối mỗi mốc. Thay cho việc dừng duyệt sau từng nhóm nhỏ |
| Tên file, thư mục | Bằng tiếng Anh; nội dung vẫn tiếng Việt |
| Nơi xem | Trên máy tính, trang xem trước phải có chế độ xem kiểu điện thoại và máy tính bảng |
| Git | AI tự commit trên máy sau mỗi bước chạy được, không hỏi lại |
| Lựa chọn nhỏ | AI tự chọn, ghi lại, làm tiếp; chi tiết nổi bật thì dựng 2–3 phương án cạnh nhau để chọn sau |
| Lộ trình | **Bám lộ trình**, không đề xuất lặt vặt làm đi lạc |
| Trước khi viết mã | Thảo luận đủ về cấu trúc, vận hành, quy tắc |

**Chưa làm:** lật trang, ghi chú và tô sáng, chấm điểm, in, đọc offline, trình soạn trên web, công cụ chuyển đổi sách cũ, snippet VS Code, tiếng Anh.

## 2. Nguyên tắc

Điều chưa hài lòng ở dự án cũ: quá lớn, phức tạp; lỗi, khó tin cậy. Quy tắc làm việc cụ thể nằm trong [AGENTS.md](../../AGENTS.md), không chép lại ở đây.

- **Giữ nhỏ:** chỉ làm thứ mà sách đang soạn cần.
- **Thấy sớm:** có trang để xem càng sớm càng tốt, dù còn thô; mỗi bước nhỏ đều nhìn thấy được.
- **Tin cậy:** chỉ gọi là xong khi đã kiểm tra được; việc chưa kiểm thì ghi là chưa kiểm.

## 3. Kiến trúc

### 3.1. Luồng dữ liệu

```
Máy của bạn                      Supabase                 Web Next.js (Vercel)
MDX + hình + mô phỏng            Storage (riêng tư)       1. Kiểm tra quyền đọc
   └─ mdx-books build   ──publish──>  các bản xuất bản ──>  2. Tải đúng bài được phép
      (kiểm tra, biên dịch)           + con trỏ bản mới     3. Vẽ bằng component của thư viện
```

Khi phát triển, web demo đọc sách ngay từ thư mục trên máy, chưa cần Supabase.

### 3.2. Biên dịch và xuất bản

- Mỗi bài thành một cây JSON. Công thức, tô màu mã và hình tĩnh được xử lý lúc build.
- Bài chỉ dùng component đã đăng ký, thuộc tính là giá trị tĩnh; không dùng `import`, `export`, biểu thức JavaScript.
- Dữ liệu có số phiên bản định dạng. Thêm loại component mới phải cập nhật thư viện và deploy web.
- Mỗi lần xuất bản ghi vào một thư mục phiên bản không sửa đè; con trỏ chỉ chuyển sang bản mới khi tải lên xong. Quay lại bản cũ là chuyển con trỏ. Chi tiết vận hành: [operations.md](../technical/operations.md).
- Mã của bài và khối phải ổn định qua các lần xuất bản, để tiến độ và dẫn chiếu không lệch.

### 3.3. Cấu trúc mã nguồn

Ổ D là exFAT, không tạo được liên kết: **dùng npm, một `package.json`, không dùng workspaces**. (Từ 02/12/2026 dự án nằm ở `C:\Projects\mdx-book`, ổ NTFS; quy tắc giữ nguyên, không bàn lại.)

Cây thư mục đến mức file, quy tắc phụ thuộc giữa 4 phần mã và những chỗ chưa xác định: xem [architecture.md](../technical/architecture.md) (**đã duyệt**). Tóm tắt: `src/` là mã thư viện (`core`, `compiler`, `reader`, `server`), `demo/` là web xem trước, `books/` là sách mẫu.

- Các lệnh dự kiến: `new`, `dev`, `check`, `build`, `publish`, `rollback`.

Vì web là dự án riêng, M0 phải thử cài `mdx-books.tgz` vào một dự án trống. Một gói `.tgz` không mang theo được các `.tgz` khác qua đường dẫn tương đối. Phương án dự kiến: khai `fast*` là `peerDependencies`, web chép và cài các file này. M0 bước 4 đã thử cài hai gói riêng vào một dự án ngoài; **việc khai `peerDependencies` cho `fast*` chưa làm, chưa kiểm chứng.** (Ngày 01/12/2026, M1 nhóm 6: đã quyết không khai, xem tiêu chí nhóm 6.)

### 3.4. Cách đặt một cuốn sách

Công cụ phải đọc được sách ở thư mục bất kỳ. Trong dự án chỉ để sách mẫu và sách thử, ở `books/`.

```
books/derivative/
  book.yaml              tên sách, thứ tự chương, bài được đọc thử
  chapter-01/
    chapter.yaml         tên chương, thứ tự bài
    01-tangent-line/
      lesson.mdx         nội dung bài
      secant.fig.ts      mã vẽ một hình
      images/            ảnh của bài
```

### 3.5. Thư viện `fast*`

| Thư viện | Tên gói | Lĩnh vực |
|---|---|---|
| fastgeo.js | `fastgeo` 2.4.0 | Hình học giải tích 2D/3D |
| fastcalc.js | `fastcalc.js` 1.0.0 | Giải tích một biến, đồ họa toán |
| fastgraph.js | `@fastgraph/core` 2.1.0 | Lý thuyết đồ thị, hình học rời rạc |
| faststat.js | `faststats-js` 1.0.0 | Thống kê |

Mã gốc ở `D:\0. Web Development`. Theo tài liệu và `package.json`: ESM, không khai phụ thuộc ngoài, chạy trên Node và trình duyệt, xuất được SVG. Mới chạy thử `fastcalc.js` với một đồ thị (M0 bước 4); ba thư viện còn lại **chưa chạy thử**.

| Đường | Dùng cho | Cách làm | Cần deploy web |
|---|---|---|---|
| A | Hình tĩnh | CLI chạy file hình, nhúng SVG đã lọc vào JSON | Không |
| B | Hình tương tác dùng nhiều lần | Component trong trình đọc, nhận dữ liệu tĩnh | Có |
| C | Mô phỏng riêng | Iframe, đăng cùng sách | Không |

File hình chỉ chạy trên máy bạn. Cần một lớp nối để hình đổi màu theo chủ đề.

### 3.6. Theme `classic`

Theo quy tắc đặt tên, trong dự án mới: `co-dien` thành `classic`, `hien-dai` thành `modern`, `so-tay` thành `notebook`. Đường dẫn dưới đây là của dự án cũ.

- Lấy từ dự án cũ: `docs/phong-cach/`, CSS `packages/ui-book/styles/` (`chung`, `co-dien`), bảng màu, phông, và bản xem thử để đối chiếu.
- **Chuẩn so sánh:** trang dựng bằng bản mới đặt cạnh bản cũ, đủ 3 chủ đề `giay`, `sepia`, `dem`.
- CSS bám vào `data-block`, `data-part`; bản mới giữ đúng quy ước này.
- Khối nào bản cũ chưa có thiết kế thì thiết kế theo tinh thần `classic`.
- Thay cho quy tắc của dự án cũ, đợt đầu không buộc làm cho `modern` và `notebook`. Component không ghi cứng màu, phông để thêm sau.

### 3.7. Ranh giới với web dùng thư viện

Thư viện không quản lý đăng nhập, giỏ hàng, thanh toán, tủ sách: đó là việc của web dùng nó (ví dụ web bán sách). Web cung cấp:

- `canRead(user, book, lesson)`: quyết định quyền đọc.
- Nơi lưu tiến độ: demo dùng `localStorage`, web dùng database.
- Nguồn sách: thư mục trên máy khi phát triển, Supabase khi chạy thật.
- Nút mua và nội dung giá cho màn hình khóa.

### 3.8. Bảo vệ nội dung

- Bucket riêng tư; khóa quản trị Supabase chỉ nằm ở server và máy xuất bản.
- Trang, API, tìm kiếm, media, ô xem nhanh và phụ lục đều kiểm tra quyền. Phụ lục chỉ được hiện tên của mục thuộc bài khóa, không kèm nội dung.
- Media bài khóa: **đã quyết 02/12/2026** cho ảnh đi qua máy chủ web (cổng đọc kiểm quyền rồi trả byte), đủ để người chưa mua không lấy được; đường dẫn ký có thời hạn của Supabase để sau, khi đo thấy cần. Nội dung trả phí không vào cache công khai hay trang tĩnh.
- Video nhúng từ dịch vụ ngoài không được cơ chế này bảo vệ.
- Iframe dùng `sandbox="allow-scripts"`, không kèm `allow-same-origin`.
- Gợi ý và lời giải mở lần lượt chỉ là cách hiển thị, không phải lớp bảo vệ: người đã mua tải được cả bài.

## 4. Thành phần nội dung

| Nhóm | Thành phần |
|---|---|
| Cơ bản | Tiêu đề, danh sách, bảng, hình có chú thích, chú thích, công thức, phương trình hóa học, mã |
| Nền sư phạm | Định nghĩa, định lý, chứng minh, ví dụ |
| Trực giác, ý tưởng | Trực giác cốt lõi, ý tưởng chìa khóa, phân tích tìm hướng giải |
| Lưu ý, sai lầm | Lưu ý, cạm bẫy, trường hợp biên, phản ví dụ |
| Phương pháp, tóm tắt | Mục tiêu bài học, dạng toán và phương pháp, bảng tổng kết |
| Bổ trợ | Bổ đề, hệ quả, nhận xét, nhiều cách giải trong tab, thuật toán từng bước |
| Bài tập | Mức độ, nhiều gợi ý, lời giải; mở lần lượt |
| Phần đầu, cuối sách | Lời nói đầu, bảng ký hiệu, thuật ngữ, danh sách định lý, tài liệu tham khảo |

Tên thẻ và thuộc tính ở [syntax.md](../authoring/syntax.md); cấu trúc sách ở [book-structure.md](../authoring/book-structure.md). Cả hai đã được duyệt.

### Bộ tài liệu (đã đồng ý)

| File | Nội dung | Viết khi nào |
|---|---|---|
| `docs/authoring/syntax.md` | Cú pháp soạn bài | Trước M0 (đã viết) |
| `docs/authoring/book-structure.md` | Thư mục sách và các file cấu hình | Trước M0 (đã viết) |
| `docs/technical/architecture.md` | Cấu trúc dự án, 4 phần mã, định dạng JSON, cách thêm loại khối | Phần cấu trúc đã viết; phần còn lại trong M0 |
| `docs/technical/theme.md` | Quy tắc theme `classic` | M1 |
| `docs/technical/ui-choices.md` | Lựa chọn nhỏ AI đã tự quyết | Khi có lựa chọn đầu tiên |
| `docs/technical/operations.md` | Đăng sách, quay lại bản cũ, sao lưu | Trước M3 (đã viết 02/12/2026) |

## 5. Lộ trình

Thứ tự M0 và M1 đã đổi để có trang xem sớm. Đóng gói, đăng sách và phân quyền không được làm chậm phần hiển thị.

| Mốc | Nội dung, theo thứ tự làm | Hoàn thành khi |
|---|---|---|
| **M0. Thấy được trang** | (1) Thử Next.js trên exFAT; git. (2) Đưa một bài mẫu lên màn hình, còn thô. (3) Xem trước tự cập nhật, lỗi kèm số dòng, có nút chuyển khung điện thoại, máy tính bảng, máy tính; trang chọn sách đơn giản cho nhiều cuốn trong `books/`. (4) Thử đóng gói và cài `.tgz` (thư viện và một `fast*`) | Sửa bài và lưu thì trang trên máy đổi theo |
| **M1. Hiển thị đẹp** | Các nhóm bên dưới | Chương mẫu được duyệt trên 3 cỡ màn hình, 3 chủ đề |
| **M2. Trình đọc và sách** | Mục lục, chuyển bài, cỡ chữ, đánh dấu đã học, dẫn chiếu có xem nhanh, bìa và trang sách, phụ lục, lệnh tạo mẫu, hình là ảnh có sẵn trong `Figure` (chuyển từ M1 nhóm 6, duyệt ngày 01/12/2026) | Đọc trọn một sách mẫu nhiều chương |
| **M3. Xuất bản và quyền đọc** (**đã đóng 02/12/2026**) | `publish` theo phiên bản, quay lại bản cũ, Supabase, đọc thử, màn hình khóa, thử iframe | Sửa sách không cần deploy; người chưa mua không lấy được bài khóa bằng bất kỳ đường nào |
| **M3b. Thư viện độc lập** | Quy ước phiên bản và ghi thay đổi; dự án mẫu `examples/host-next` chỉ dùng gói đã đóng; lệnh `npm run test:host` dựng và dò dự án mẫu thật; hướng dẫn tích hợp `host-guide.md`; gỡ phụ thuộc vào dự án cụ thể khỏi tài liệu đang dùng (chủ dự án cho phép làm ngay, 02/12/2026) | Một dự án Next.js tách biệt cài gói `.tgz`, đọc sách có khóa theo quyền, và `npm run test:host` đạt |
| **M4. Tìm kiếm** (**đã đóng 02/12/2026**) | Tìm tiếng Việt có dấu và không dấu | Kết quả đúng đoạn, không lộ nội dung khóa |
| **M5. Tương tác** (**đã đóng 02/12/2026**) | Video, âm thanh, component `fast*` tương tác, 3D, cấu tạo phân tử, mô phỏng (gồm thử iframe `sandbox` với bài đăng lên Supabase, chuyển từ M3 ngày 02/12/2026) | Mỗi loại có ví dụ trong sách mẫu |
| **Sách kiểm thử đầy đủ** (chen ngang, **đạt 02/12/2026**) | Một cuốn hoàn chỉnh `calculus-models` dùng mọi tính năng hiện có, kèm Sổ kiểm tính năng | Chủ dự án đi hết sổ kiểm; test phủ mọi khối |
| **M6. Web bán sách** (**đã đóng 03/12/2026**, ở mức dữ liệu giả trên máy; làm với web FastDocs có sẵn, M6.1 đến M6.4) | Gắn thư viện vào web bán sách: khung và đọc qua cổng, tài khoản, quyền đọc và tủ sách, trang giới thiệu; **chưa có thanh toán** | Đăng nhập, mua (cấp quyền bằng tay), đọc, không lộ bài khóa |
| **M7** (**đã đóng 03/12/2026**) | Theme `modern`, xem mục "M7: theme `modern`" | Nhóm 1 đến 5 đạt |
| **M8** (**đã đóng 07/12/2026**) | Theme `notebook`, xem mục "M8: theme `notebook`" | Nhóm 1 đến 5 đạt |
| **M9** (**đã đóng 07/12/2026**) | Web Docs chạy chung: lệnh chạy chung ở gốc, cập nhật FastDocs bằng một lệnh, gỡ tích hợp `fast*` cũ khỏi mdx-book, xem mục "M9: Web Docs chạy chung" | Nhóm 1 đến 3 đạt |
| **M10** (**đã đóng** 07/12/2026) | Lật trang, xem mục "M10: lật trang" | Nhóm 1 đến 3 đạt |
| **Về sau** | Ghi chú, thanh toán tự động cho web bán sách | |

**Bản dùng được đầu tiên gồm M0, M1, M2.**

### Nghiệm thu M0

Tiêu chí bước 1 đã được duyệt. Tiêu chí bước 2 đến 4 được duyệt khi chủ dự án cho phép làm từng bước.

**Trong M0, AI dừng sau mỗi bước.** Chỉ làm bước kế tiếp khi chủ dự án đã tự kiểm và báo đạt. Một mục không đạt thì bước đó chưa xong. Lệnh và đường dẫn dưới đây là dự kiến; báo cáo mỗi bước ghi lệnh thật.

#### Bước 1: Next.js chạy trên ổ D

**Đạt được:** một trang tối giản chạy trên máy; lệnh `npm run check` đầu tiên (kiểm kiểu và build). Trang trong `demo/` hiện một dòng chữ lấy từ file thử `src/core/probe.ts`, để biết `demo/` dùng được mã trong `src/`. Chưa có gì về sách.

| Chủ dự án tự làm | Phải thấy |
|---|---|
| Chạy `npm run dev`, mở `http://localhost:3000` | Trang hiện ra, có chữ tiếng Việt đúng dấu |
| Sửa dòng chữ trong file được chỉ ra, lưu | Trang đổi theo, không phải chạy lại lệnh |
| Sửa dòng chữ trong `src/core/probe.ts`, lưu | Dòng chữ tương ứng trên trang đổi theo |
| Tắt `npm run dev`, chạy `npm run check` | Kết thúc không lỗi |
| Cố ý gõ sai một dòng mã được chỉ ra, chạy lại `npm run check` | Báo lỗi. Hoàn tác thì hết lỗi |

#### Bước 2: bài mẫu hiện trên trang (còn thô)

**Đạt được:** bài mẫu ở `docs/authoring/syntax.md` mục 10 được biên dịch thành JSON và hiện trên trang. Hỗ trợ: phần đầu bài, tiêu đề, đoạn văn, công thức, `Objectives`, `Definition`, `Theorem`, `Proof`, `Ref`, `Exercise`, `Solution`. **Chưa** có theme, chưa mở lần lượt, chưa xem nhanh.

Kết quả mong đợi đã ghi trong tài liệu **trước khi viết mã**.

| Chủ dự án tự làm | Phải thấy |
|---|---|
| Đặt trang cạnh bài mẫu | Đủ nội dung, đúng thứ tự, không còn lộ thẻ hay ký hiệu `$` |
| Xem số khối | Định nghĩa 1.1, Định lý 1.2, Bài tập 1.1 |
| Xem chỗ dẫn chiếu | Hiện chữ "Định nghĩa 1.1" |
| Chép khối `Definition` thành khối thứ hai (đổi `id`), đặt trước `Theorem`; chạy lại lệnh được chỉ ra | Định nghĩa mới là 1.2, định lý thành 1.3 |
| Tự gõ thêm một đoạn có công thức của mình | Hiện đúng |
| Mở file JSON được chỉ ra | Thấy nội dung vừa sửa |

##### Công cụ và file của bước 2 (đã duyệt ngày 01/12/2026, cùng tiêu chí bước 2)

**Công cụ thêm từ npm** (phiên bản tra ngày 01/12/2026, chưa cài, chưa thử):

| Gói | Phiên bản | Giấy phép | Dùng để |
|---|---|---|---|
| `unified`, `remark-parse` | 11.0.5, 11.0.0 | MIT | Đọc Markdown thành cây dữ liệu |
| `remark-mdx` | 3.1.1 | MIT | Nhận ra các thẻ như `<Theorem>` |
| `remark-math` | 6.0.0 | MIT | Nhận ra công thức `$...$` |
| `remark-frontmatter` | 5.0.0 | MIT | Nhận ra phần đầu bài |
| `yaml` | 2.9.1 | ISC | Đọc phần đầu bài, `book.yaml`, `chapter.yaml` |
| `katex` (có sẵn khai báo kiểu và phần hóa học) | 0.19.1 | MIT | Dựng công thức lúc build |
| `vitest` (chỉ khi phát triển) | 5.1.2 | MIT | Chạy test; đưa vào `npm run check` |
| `tsx` (chỉ khi phát triển) | 4.23.15 | MIT | Chạy lệnh viết bằng TypeScript |

Bảng và chú thích cuối trang (cần thêm một gói) chưa thuộc bước này.

**File dự kiến:**

| File | Việc |
|---|---|
| `src/core/blocks.ts` | Danh sách thẻ được hỗ trợ: thuộc tính, dãy số |
| `src/core/document.ts` | Dạng dữ liệu JSON của một bài, có số phiên bản định dạng |
| `src/compiler/read-book.ts` | Đọc `book.yaml`, `chapter.yaml`, các bài |
| `src/compiler/parse-lesson.ts` | Đọc một bài MDX, kiểm thẻ và thuộc tính |
| `src/compiler/number-book.ts` | Đánh số và điền chữ cho `Ref` |
| `src/compiler/render-math.ts` | Dựng công thức |
| `src/compiler/cli.ts` | Lệnh `build` |
| `src/reader/lesson-view.tsx` | Hiện một bài từ JSON |
| `src/reader/block-view.tsx` | Hiện các khối |
| `books/derivative/` | Sách mẫu: 1 chương, 1 bài |
| `tests/compiler.test.ts` | Kiểm số khối, dẫn chiếu, thẻ lạ; đáp án lấy từ tài liệu |
| `demo/app/page.tsx` | Sửa để hiện bài mẫu |
| `src/core/probe.ts` | Xóa |

Tên file có thể thay đổi nhỏ khi làm; mọi khác biệt phải ghi trong báo cáo và `docs/technical/architecture.md`.

**Lệnh và nơi xem JSON:** `npm run book:build -- books/derivative`; kết quả ở `.mdx-books/derivative/` (không đưa vào git).

**Khi gặp thẻ chưa hỗ trợ:** lệnh dừng và nói rõ, không âm thầm bỏ qua. Báo lỗi đầy đủ theo dòng, cột là việc của bước 3.

**Bổ sung cho bài mẫu:** tiêu chí liệt kê `Proof` nhưng bài mẫu ở `syntax.md` mục 10 chưa có khối này. Đề xuất thêm `Proof` của định lý (lấy từ mục 6.1) vào ngay sau `Theorem`, ở cả `syntax.md` và sách mẫu, **trước khi viết mã**. Số khối mong đợi không đổi.

#### Bước 3: xem trước tự cập nhật và báo lỗi

**Đạt được:** lưu file bài thì trang tự đổi; viết sai thì có thông báo tiếng Việt; có nút xem khung điện thoại (rộng 375), máy tính bảng (768), máy tính; **trang chọn sách** tự liệt kê các cuốn trong `books/`, bấm vào một cuốn thấy danh sách bài theo thứ tự trong `book.yaml` và `chapter.yaml`, bấm vào bài thì mở bài đó.

**Chưa có:** trang bìa, mục lục đẹp, nút chuyển bài (M2). Trang chọn sách còn thô. Bài chỉ dùng được các thẻ đã hỗ trợ ở bước 2.

| Chủ dự án tự làm | Phải thấy |
|---|---|
| Sửa `lesson.mdx`, lưu | Trang đổi trong khoảng 3 giây, không chạy lại lệnh |
| Đổi `<Theorem>` thành `<Theorm>` (cả thẻ đóng) | Báo thẻ không tồn tại |
| Xóa `</Proof>` | Báo thiếu thẻ đóng |
| Xóa `id` của `Exercise` | Báo thiếu thuộc tính bắt buộc |
| Cho hai khối cùng `id` | Báo `id` trùng |
| Cho `Ref` trỏ tới `id` không có | Báo dẫn chiếu hỏng |
| Viết sai một công thức | Báo lỗi công thức |
| Với mỗi lỗi trên | Có tên file, số dòng, số cột; số dòng khớp trình soạn thảo (lỗi thiếu thẻ đóng có thể chỉ vào thẻ mở, thông báo phải nói rõ) |
| Sửa lại cho đúng, lưu | Trang hiện lại, không phải chạy lại lệnh |
| Bấm ba nút khung | Bề rộng đổi; trang không bị cuộn ngang |
| Tự gõ sai theo kiểu của mình | Không được âm thầm hiện trang như đúng |
| Chép một cuốn trong `books/` thành thư mục tên mới, đổi `id` và `title` trong `book.yaml`, tải lại trang chọn sách | Thấy cuốn mới; không sửa mã, không chạy lại lệnh |
| Mở cuốn mới, bấm từng bài | Danh sách đúng thứ tự trong file YAML; mở đúng bài |
| Trong `chapter.yaml`, thêm tên một thư mục bài không tồn tại | Cuốn đó báo lỗi, chỉ rõ file; **các cuốn khác vẫn mở được**. Sửa lại thì hết lỗi |
| Cho hai cuốn cùng `id` | Báo trùng `id` sách, nêu cả hai thư mục |
| Xóa thư mục cuốn vừa chép, tải lại trang | Cuốn đó không còn trong danh sách |

##### Cách làm và file của bước 3 (đã duyệt ngày 01/12/2026, cùng tiêu chí bước 3)

**Không thêm gói npm nào.** Nếu khi làm thấy cần, AI dừng lại hỏi.

**Cách làm:**

- **Xem trước đọc thẳng file nguồn:** web demo tự biên dịch sách mỗi lần tải trang. Xem trước không cần chạy `book:build` nữa; lệnh đó vẫn giữ để tạo JSON.
- **Tự cập nhật:** trang đang mở hỏi máy chủ khoảng mỗi giây xem file trong `books/` có đổi không, đổi thì tải lại nội dung. Chọn cách này thay vì nhờ hệ điều hành báo file thay đổi, vì cách kia chưa được kiểm chứng trên exFAT. Đổi lại, trang hỏi liên tục khi đang mở; với sách rất nhiều file có thể phải xem lại.
- **Khung thiết bị:** bài hiện trong một khung nhúng có bề rộng 375, 768 hoặc hết cỡ, để trang bên trong dàn theo đúng bề rộng đó. Công thức quá rộng được cuộn ngang trong chỗ của nó.
- **Báo lỗi:** có lỗi thì hiện thông báo tại chỗ bài, không hiện bản cũ như thể đúng. Lỗi của bộ đọc MDX được chuyển sang tiếng Việt cho các trường hợp trong bảng; chi tiết kỹ thuật (kể cả của KaTeX) có thể còn tiếng Anh. Mỗi lần chỉ báo **lỗi đầu tiên** của một cuốn.

**File dự kiến:**

| File | Việc |
|---|---|
| `src/compiler/read-library.ts` | Quét một thư mục chứa nhiều sách, biên dịch riêng từng cuốn, phát hiện trùng `id` sách |
| `src/compiler/mdx-errors.ts` | Chuyển lỗi của bộ đọc MDX sang tiếng Việt, kèm dòng, cột |
| `demo/app/page.tsx` | Trang chọn sách |
| `demo/app/books/[book]/page.tsx` | Danh sách bài của một cuốn |
| `demo/app/books/[book]/[lesson]/page.tsx` | Trang xem bài, có ba nút khung |
| `demo/app/frame/[book]/[lesson]/page.tsx` | Nội dung bài bên trong khung |
| `demo/app/api/version/route.ts` | Cho biết file sách có thay đổi không |
| `demo/components/auto-refresh.tsx` | Tự cập nhật trang |
| `demo/components/device-frame.tsx` | Ba nút và khung thiết bị |
| `demo/app/preview.css` | Kiểu tạm cho các phần trên |
| `tests/library.test.ts` | Test nhiều sách, trùng `id`, một cuốn lỗi, lỗi kèm dòng cột |

`[book]` trên địa chỉ là tên thư mục sách; chỉ nhận tên có trong danh sách quét được. Khác biệt so với danh sách này được ghi trong báo cáo và `docs/technical/architecture.md`.

#### Bước 4: đóng gói và cài thử

**Đạt được:** file `mdx-books-<phiên bản>.tgz`, cài được vào một dự án trống nằm **ngoài** thư mục `mdx-book` (đề xuất `D:\mdx-books-test`; việc tạo thư mục này cần được đồng ý, và là ngoại lệ của quy tắc chỉ sửa trong dự án). Dự án đó dùng thêm một thư viện `fast*`.

| Chủ dự án tự làm | Phải thấy |
|---|---|
| Mở thư mục thử, chạy lệnh được chỉ ra | Trang hiện bài mẫu bằng thư viện đã cài |
| Xem `package.json` của dự án thử | Thư viện trỏ tới file `.tgz`, không trỏ vào thư mục mã nguồn |
| Xem trang | Có một hình do `fast*` vẽ |
| Chạy `npm run build` ở dự án thử | Không lỗi |

Bước này chỉ thử cài và gọi `fast*`, chưa định cách viết file `*.fig.ts`.

##### Cách làm và file của bước 4 (đã duyệt ngày 01/12/2026, cùng tiêu chí bước 4)

**Hiện trạng:** `package.json` chưa đóng gói được: mã còn là TypeScript, chưa khai lối vào, và đang xếp `next` (chỉ web demo cần) vào phần người cài thư viện cũng phải tải.

**Cách làm:**

1. **Dựng thư viện** từ `src/` ra `dist/` (JavaScript và khai báo kiểu) bằng `typescript` đã có, không thêm công cụ đóng gói. Để chạy được, các dòng `import` giữa file trong `src/` phải ghi thêm đuôi `.ts`, `.tsx`; khi dựng, TypeScript đổi thành `.js`. **Chưa kiểm chứng** cách này với web demo và test; nếu không ổn, AI dừng lại hỏi trước khi chọn cách khác.
2. **Sắp lại `package.json`:** lối vào `mdx-books/core`, `mdx-books/compiler`, `mdx-books/reader`; lệnh `mdx-books build`; chỉ đóng gói `dist/`; `react`, `react-dom` để dự án dùng thư viện tự cài; `next` chỉ dùng khi phát triển. Giữ `"private": true` để không lỡ đăng công khai.
3. **Đóng gói** bằng `npm run pack:lib`, ra file `.tgz` trong `.pack/` (không đưa vào git).
4. **Thư viện `fast*` dùng thử: `fastcalc.js` 1.0.0** (giải tích, xuất được SVG; hợp với bài đạo hàm). Đóng gói từ thư mục gốc của nó, ghi kết quả vào `vendor/`, **không sửa, không build lại** thư mục gốc, không chạy lệnh đi kèm của nó (`--ignore-scripts`). Thử ngày 01/12/2026 chỉ ở chế độ xem trước: gói gồm 42 file, khoảng 260 KB. Gói lấy từ `dist/` có sẵn; **chưa kiểm** `dist/` có khớp mã nguồn mới nhất không. File `.tgz` này được đưa vào git.
5. **Dự án thử `D:\mdx-books-test`** (ngoài thư mục dự án; chỉ tạo mới, nếu đã tồn tại thì dừng lại hỏi): dự án Next.js nhỏ, cài hai file `.tgz`, chép sách mẫu vào, biên dịch bằng lệnh của thư viện đã cài, hiện bài bằng trình đọc đã cài. Một đoạn mã trong dự án thử gọi `fastcalc.js` vẽ đồ thị `y = x²` thành SVG và hiện dưới bài. Dự án thử không lưu vào git; tải lại từ npm `next`, `react`, `react-dom`, `typescript` và các gói thư viện cần.

**File dự kiến** trong dự án: sửa `package.json`, `.gitignore`, `demo/tsconfig.json`, các dòng `import` trong `src/`; thêm `tsconfig.build.json`, `vendor/fastcalc.js-1.0.0.tgz`; thêm `tests/package.test.ts` để kiểm nội dung gói.

**Chưa thuộc bước này:** cách viết file `*.fig.ts`, chèn hình `fast*` bằng thẻ `Figure`, phần `server`, đăng sách, theme.

### Các nhóm trong M1

Mỗi nhóm hiện trên trang xem trước. Duyệt theo ba mức; cả M1 chỉ đóng khi chủ dự án duyệt.

| Nhóm | Đạt được | Chủ dự án tự kiểm |
|---|---|---|
| 1. Chữ và màu | Phông tiếng Việt, 3 chủ đề | Đặt cạnh bản cũ ở cả 3 chủ đề; xem chữ có dấu chồng như "Ễ", "Ữ" |
| 2. Bố cục | Đầu chương, cột đọc, lề | Xem 3 cỡ khung; công thức và bảng rộng không làm vỡ trang |
| 3. Khối nền | Định nghĩa, định lý, chứng minh, ví dụ, công thức, bảng, mã | So với bản cũ; đúng nhãn, số |
| 4. Khối bổ trợ | 4 nhóm ở mục 4 | Trang mẫu có đủ từng thẻ trong `docs/authoring/syntax.md`; đếm đối chiếu |
| 5. Bài tập | Mức độ, mở lần lượt, nhiều lời giải | Gợi ý mở đúng thứ tự, lời giải sau cùng, chuyển tab được; thử bằng chuột, chạm và bàn phím |
| 6. Hình | Một hình `fast*` | Đổi 3 chủ đề, chữ và nét trong hình vẫn đọc rõ |

Tiêu chí chi tiết của M2 đến M5 được viết và duyệt **trước khi bắt đầu từng mốc**.

### Các nhóm trong M3 (đã duyệt ngày 02/12/2026, theo đúng đề xuất)

Chia dòng M3 ở bảng lộ trình thành 5 nhóm, làm lần lượt, theo thiết kế vận hành đã chốt ở [operations.md](../technical/operations.md). Mỗi nhóm có tiêu chí riêng, viết và duyệt trước khi làm. Cuối M3 có lần xem tổng thể.

| Nhóm | Đạt được | Lý do đặt ở vị trí này |
|---|---|---|
| 1. Đăng ra thư mục trên máy | Lệnh `publish` ghi thư mục phiên bản, file "bản hiện hành" và danh mục; lệnh `versions` và `rollback`; tài liệu `publish-format` mô tả đúng các file đó; web xem trước đọc được sách đã đăng | Là nền của các nhóm sau. Không cần tài khoản đám mây. Web bán sách (FastDocs) sửa lớp tiếp nhận dựa vào tài liệu này |
| 2. Giữ mã ổn định, ghi nguồn gốc | So với bản trước, chặn khi mất hoặc đổi `id` (trừ khi có cờ), danh sách mã đã bỏ; ghi mã commit và phiên bản thư viện; `--dry-run`; `check` | Cần nhóm 1 để có "bản trước" |
| 3. Đăng lên Supabase tạm | Cùng lệnh nhưng đích là Storage của Supabase qua giao diện web (REST), không thêm gói npm; khóa đọc từ biến môi trường; thử đăng dở dang và quay lại | Cần nhóm 1 và 2, và một dự án Supabase **tạm** do chủ dự án tạo |
| 4. Đọc thử và màn hình khóa | `preview` thành quyền đọc `free` hoặc `paid` trong danh mục; bài, ảnh, ô xem nhanh, phụ lục chỉ trả khi có quyền (kiểm bằng `canRead` giả lập); cổng đọc, màn hình khóa, người dò thử mọi lối ra. *(Việc "thử mô phỏng trong iframe" đã chuyển sang M5, duyệt 02/12/2026.)* | Dựa vào nhóm 1 và 3 |
| 5. Supabase thật và đóng mốc | Đăng cuốn mẫu lên Supabase thật khi chủ dự án sẵn sàng; xem tổng thể M3 | Cuối mốc |

**Hoàn thành M3 khi:** sửa sách không cần deploy lại web; người chưa mua không lấy được bài khóa bằng bất kỳ đường nào (như bảng lộ trình).

**Đóng M3 (chủ dự án quyết 02/12/2026):** chủ dự án chưa có dự án Supabase thật, nên **đóng M3 và để làm sau** các dòng của bảng nhóm 5 cần nó: **dòng 7, 8, 9, 10** (đăng, đọc, sửa, dọn trên Supabase thật) **và dòng 12** (kho git riêng tư trên mạng). Đây là **đổi điều kiện đóng mốc, đã được chủ dự án đồng ý**; các dòng đó thành **việc theo dõi** (ghi ở `progress.md`), làm khi có Supabase thật. Dòng 1 đến 6 và 13 do AI tự chạy giúp, đúng tiêu chí; dòng 11 (đọc đánh giá) chủ dự án đã nhận bản tóm tắt. Các nhóm 1 đến 4 và M3b đã được chủ dự án xác nhận Đạt trước đó.

**Việc ngoài dự án này** (do phiên làm việc của dự án FastDocs làm, không thuộc phạm vi AI ở đây): sửa lớp tiếp nhận của web cho khớp `publish-format` (danh sách ở operations.md mục 6). Nhóm 1 chỉ giao tài liệu cho việc đó. *(Cập nhật 02/12/2026: theo quyết định độc lập ở mục 1, từ nay mọi nhắc tới FastDocs trong các nhóm M3 là **ghi chép lịch sử**; không còn việc nào của lộ trình phụ thuộc hay chờ dự án đó. Xem M3b.)*

**Chưa gồm** (xem operations.md mục 7): bước "tải lên rồi mới phát hành"; tự động đồng bộ danh mục sau khi đăng; chỉ mục tìm kiếm (M4); mô phỏng tương tác (M5).
### M3 nhóm 1: đăng ra thư mục trên máy (đã duyệt ngày 02/12/2026, theo đúng đề xuất)

Bảng này cụ thể hóa dòng "1. Đăng ra thư mục trên máy" của M3, theo [operations.md](../technical/operations.md).

**Đạt được:**

1. Lệnh `mdx-books publish <thư mục sách> <nơi lưu> [nhãn]`: biên dịch cuốn sách (lỗi thì dừng như `build`, không ghi gì), rồi ghi bản mới vào `<nơi lưu>/<id sách>/versions/rN/` và **sau cùng** ghi `<nơi lưu>/<id sách>/current.json` trỏ về `rN`. `N` tự tăng từ 1. `nhãn` (ví dụ `1.1.0`) không bắt buộc, chỉ để hiện cho khách. **Không có tùy chọn dạng `--tên`** ở nhóm này.
2. Lệnh `mdx-books versions <nơi lưu>/<id sách>`: liệt kê các bản (số, ngày giờ, nhãn, số bài), đánh dấu bản hiện hành, và **kiểm file của từng bản** theo danh sách mã băm; bản thiếu hoặc hỏng file thì báo "hỏng".
3. Lệnh `mdx-books rollback <nơi lưu>/<id sách> rN`: đổi `current.json` về `rN`. Không xóa, không sửa file nào của các bản. Báo lỗi nếu `rN` không có hoặc đang hỏng.
4. Tài liệu `docs/technical/publish-format.md` mô tả đúng các file trên, để web bán sách làm theo.
5. Web xem trước có khu **"Sách đã đăng"** đọc từ thư mục `.published/` ở gốc dự án (đổi được bằng biến môi trường `MDX_PUBLISHED_DIR`): mở được trang sách, từng bài và ảnh của **bản hiện hành**. Đây là bản đọc mẫu để thử hợp đồng; web bán sách có bản riêng của nó.

**Nội dung một thư mục phiên bản:** `book.json`, `lessons/<id bài>.json`, `assets/...` giống hệt thư mục `.mdx-books/<id sách>/` do `build` ghi, **cộng thêm** `manifest.json` gồm:

| Trường | Nội dung |
|---|---|
| `publishFormat` | `1`, số phiên bản của định dạng đăng |
| `formatVersion` | Phiên bản dữ liệu bài (hiện là 9) |
| `bookId`, `revision`, `label`, `publishedAt` | Mã sách, `rN`, nhãn (nếu có), ngày giờ đăng |
| `title`, `subtitle`, `authors`, `description`, `cover` | Lấy từ `book.yaml` (có thì có) |
| `front`, `chapters`, `back` | Danh mục theo thứ tự đọc: mỗi bài có `id`, `title` và **`access`** |
| `stats` | Số chương, số bài, số trang phụ, số bài tập, số hình |
| `files` | Mọi file khác trong thư mục: đường dẫn, số byte, mã băm SHA-256 |

**`access` của từng bài** là `free` nếu `id` bài, hoặc `id` chương chứa nó, có trong `preview` của `book.yaml`; ngược lại là `paid`. Không có `preview` thì mọi bài là `paid`. Ảnh bìa luôn công khai. *(Việc tính `access` được đưa từ nhóm 4 lên nhóm 1 vì danh mục cần ngay; nhóm 4 chỉ còn phần kiểm quyền khi trả nội dung.)*

**Quy tắc ghi:**

- Thư mục `rN` được ghi vào tên tạm rồi **đổi tên** thành `rN` khi đủ file; **không bao giờ ghi đè** một `rN` đã có.
- `current.json` ghi vào file tạm rồi đổi tên, sau khi thư mục phiên bản đã đủ file. Ngắt giữa chừng thì `current.json` vẫn trỏ bản cũ.
- Thư mục `<nơi lưu>/<id sách>` có sẵn nhưng không phải do lệnh này tạo (không có `current.json` hay `versions/`) thì dừng, không ghi.
- Hai cuốn khác nhau dùng chung một nơi lưu được; mỗi cuốn một thư mục theo `id`.

**Cấu trúc mã (đổi quy tắc nhỏ, cần duyệt):** mã ghi và đọc thư mục đã đăng nằm ở phần `server/` (chỉ nhập từ `core`; kiểu dữ liệu của manifest nằm ở `core`). Lệnh `publish` nối `compileBook` với phần đó, nên file `cli.ts` là **điểm ghép duy nhất** được nhập cả `compiler` lẫn `server`; các phần mã khác vẫn không gọi lẫn nhau. Gói thêm lối vào `mdx-books/server` (chỉ chạy trên Node).

**Chưa có (và không làm ở nhóm này):**

- Chặn khi mất `id`, ghi mã commit và phiên bản thư viện, `--dry-run`, `check` (nhóm 2).
- `prune` (dọn bản cũ); đăng lên Supabase (nhóm 3); kiểm quyền khi trả nội dung (nhóm 4).
- Thông tin danh mục của web như môn, lớp, đối tượng, kiến thức cần có: **không đưa vào manifest**. Cơ sở dữ liệu của FastDocs không có cột nào cho chúng (đã xem `0001_init.sql`), nên chưa có người dùng. Cần thì thêm trường tùy chọn vào `book.yaml` ở một đề xuất riêng.
- Sửa web bán sách cho khớp: việc của dự án đó.

**Không thêm gói npm.** Dữ liệu JSON của bài không đổi (`preview` chỉ đi vào kết quả biên dịch và manifest, không vào `book.json`). Gói tăng lên 0.19.0. File mới `.gitignore` thêm dòng `.published/`.

**Sách mẫu:** "Giải tích nhập môn" khai thêm `preview` (chương 1 và trang "Lời nói đầu"), để thấy cả `free` lẫn `paid`.

**File dự kiến:** `src/core/` (kiểu manifest), `src/server/` (ghi, liệt kê, quay lại, kiểm), `src/compiler/` (đưa `preview` ra kết quả biên dịch; `cli.ts`), `demo/` (khu "Sách đã đăng"), `package.json`, `.gitignore`, `books/calculus-intro/book.yaml`, test, tài liệu.

### M3 nhóm 2: giữ mã ổn định, ghi nguồn gốc (đã duyệt ngày 02/12/2026, theo đúng đề xuất)

Cụ thể hóa dòng "2." của M3, theo quyết định Q3 và Q5 trong [operations.md](../technical/operations.md). Nhóm 1 đã **Đạt** ngày 02/12/2026.

**Vì sao cần:** dấu "đã học" và dẫn chiếu của người mua gắn với `id` của bài và khối. Nếu sửa sách làm mất hoặc đổi một `id`, người đã mua bị lệch tiến độ mà không ai hay. Nhóm này làm cho lệnh đăng **chặn** việc đó, và ghi lại mỗi bản được dựng từ đâu để dựng lại được.

**Đạt được:**

1. **Chặn mất `id`.** Khi đã có bản hiện hành, `publish` so các `id` của bản mới với bản hiện hành. Các `id` được so là: chương (`chapter:<id>`), bài và trang phụ (`page:<id>`), khối có `id` trong bài, gồm bài tập (`block:<id bài>#<id khối>`). Có `id` bị mất (xóa, hoặc đổi tên: lệnh không phân biệt được hai việc này) thì **dừng, không ghi gì**, liệt kê từng mã bị mất kèm các mã mới xuất hiện để người soạn dễ nhận ra "đổi tên".
2. **Cờ cho phép, nêu rõ từng mã.** `--allow-remove <mã>` (viết lại cho từng mã, mã đúng như lệnh đã in ở mục 1). Mã không có trong danh sách bị mất thì cờ báo lỗi, không bỏ qua im lặng. Không có cờ "cho phép tất cả".
3. **Danh sách mã đã bỏ.** Mã được cho phép bỏ thì ghi vào danh sách `retired` của bản mới; bản sau kế thừa danh sách của bản hiện hành. **Mã đã nằm trong `retired` không được xuất hiện lại**: lệnh dừng, cờ nào cũng không mở được (muốn dùng nội dung đó thì đặt `id` mới).
4. **Bản ghi nguồn gốc `provenance.json`** trong mỗi thư mục bản (tên file này nằm trong `files` của manifest, có mã băm như file khác): `id` của chương, trang, khối của bản; danh sách `retired`; mã commit git của thư mục sách (hoặc báo "không có git"); `dirty` (có thay đổi chưa commit **trong thư mục sách** hay không); phiên bản thư viện mdx-books đã dựng (số trong `package.json`). Có thay đổi chưa commit thì lệnh **cảnh báo nhưng vẫn đăng** (bản ghi ghi `dirty: true`).
5. **`mdx-books publish ... --dry-run`:** làm đủ các bước kiểm (biên dịch, so `id`), rồi in những gì **sẽ** làm: số hiệu bản mới, trang thêm, trang sửa (so mã băm với bản hiện hành), trang bỏ, mã bị chặn nếu có. **Không ghi gì** vào nơi lưu.
6. **`mdx-books check <thư mục sách> <nơi lưu>`:** chỉ kiểm biên dịch và ổn định `id` so với bản hiện hành; thoát mã 0 nếu đăng được, 1 nếu bị chặn. Không ghi gì. Chưa có bản nào thì thoát 0 ("lần đăng đầu, không có gì để so").
7. **`versions`** thêm mã commit rút gọn và dấu "chưa commit" cho từng bản (bản cũ của nhóm 1 không có `provenance.json` thì ghi "không rõ nguồn", vẫn là bản hợp lệ).
8. Bản hiện hành **hỏng** (file thiếu hoặc đổi, đã có cách kiểm ở nhóm 1) thì `publish` và `check` dừng và báo: không có chỗ dựa để so. Bản của nhóm 1 chưa có `provenance.json` vẫn so được, vì `id` được lấy thẳng từ `book.json` và các bài của bản đó.

**Quy tắc cũ giữ nguyên:** thứ tự ghi, tên tạm rồi đổi tên, không ghi đè `rN`, `current.json` sau cùng. Lệnh `build`, `versions`, `rollback` vẫn chỉ nhận đối số vị trí; chỉ `publish` nhận thêm `--dry-run` và `--allow-remove`; cờ lạ thì báo lỗi.

**Chưa có (và không làm ở nhóm này):** `prune`; đẩy dấu mốc git; chặn đăng khi chưa commit (chỉ cảnh báo); đăng lên Supabase (nhóm 3); kiểm quyền khi trả nội dung (nhóm 4). Không thêm gói npm. Dữ liệu JSON của bài không đổi. Gói tăng lên 0.20.0.

**Chủ dự án tự kiểm** (dùng một bản sao của sách mẫu ở thư mục tạm và một nơi lưu tạm; lệnh cụ thể do AI ghi trong báo cáo cuối bước):

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Đăng sách mẫu lần đầu; mở `provenance.json` của `r1` | Có mã commit khớp `git rev-parse HEAD`, `dirty` đúng thực tế, phiên bản thư viện 0.20.0, danh sách `id` đủ chương, trang, khối |
| 2 | `check` trên sách không đổi | Báo đăng được, mã thoát 0 |
| 3 | Trong bản sao, đổi `id` của một bài, rồi `check` và `publish` | Bị chặn, liệt kê mã mất (và mã mới); nơi lưu không có bản mới |
| 4 | `publish` kèm `--allow-remove` với đúng mã vừa bị mất | Đăng được bản mới; `retired` của bản mới có mã đó |
| 5 | Đổi `id` bài về tên cũ đã bỏ, rồi `publish` | Bị chặn, nói rõ "đã bỏ, không dùng lại" dù có cờ |
| 6 | `--allow-remove` với mã không bị mất | Báo lỗi, không đăng |
| 7 | `publish --dry-run` sau khi sửa chữ trong một bài | In số hiệu bản mới, đúng một trang "sửa"; thư mục nơi lưu không đổi (so danh sách file trước và sau) |
| 8 | Sửa một file sách mà chưa commit, rồi đăng | Có cảnh báo; `provenance.json` ghi `dirty: true` |
| 9 | `versions` | Mỗi bản có mã commit rút gọn; bản `dirty` có dấu |
| 10 | Làm hỏng một file của bản hiện hành rồi `check` | Báo bản hiện hành hỏng, không so |
| 11 | `npm run check` | Kiểm kiểu, test, build đều đạt |

### M3 nhóm 3: đăng lên Supabase tạm (đã duyệt ngày 02/12/2026, theo đúng đề xuất)

Cụ thể hóa dòng "3." của M3, theo [operations.md](../technical/operations.md) mục 2 và 5. Nhóm 2 đã **Đạt** ngày 02/12/2026.

**Việc bạn phải chuẩn bị (AI không làm thay, và không được xem khóa):**

1. Tạo một **dự án Supabase tạm** (gói miễn phí được), **không phải** dự án bán hàng thật của FastDocs. Gói miễn phí tự tạm dừng nếu một tuần không dùng.
2. Trong dự án đó, tạo một **bucket riêng tư** (Private) tên tùy bạn, ví dụ `books-test`.
3. Đặt hai biến môi trường trên máy bạn (hoặc trong file `.env` ở thư mục gốc dự án, file này đã nằm ngoài git): `MDX_BOOKS_SUPABASE_URL` (địa chỉ dự án) và `MDX_BOOKS_SUPABASE_KEY` (khóa quản trị: `service_role` kiểu cũ hoặc "secret key" kiểu mới). Tên biến riêng, để không lẫn với file `.env` của FastDocs.

**Đạt được:**

1. **Đích mới cho cả bốn lệnh.** Chỗ `<nơi lưu>` nhận thêm dạng `supabase://<tên bucket>`; với `versions` và `rollback` là `supabase://<tên bucket>/<id sách>`. Dạng thư mục trên máy của nhóm 1 và 2 **giữ nguyên, chạy như cũ**. Cách bố trí trong bucket y hệt thư mục trên máy: `<id sách>/current.json`, `<id sách>/versions/rN/...`.
2. **Chỉ dùng giao diện web (REST) của Storage**, bằng `fetch` có sẵn của Node: không thêm gói npm. Mọi yêu cầu có thời hạn chờ (30 giây).
3. **Thứ tự ghi trên mạng:** tải mọi file của `rN` (ảnh, bài, `book.json`, `provenance.json`), **tải `manifest.json` sau cùng**, rồi mới ghi `current.json`. Mọi lần tải file đều **không cho ghi đè** file có sẵn (chỉ `current.json` được ghi đè). Thư mục `rN` chưa có `manifest.json` được coi là **dở dang**, không bao giờ là bản hiện hành.
4. **Đăng dở dang** (mất mạng, tắt máy giữa chừng): `current.json` vẫn trỏ bản cũ nên người đọc không bị ảnh hưởng. Lệnh cố xóa những file của chính lần đăng đó đã tải lên (chỉ file của `rN` đang đăng, không đụng bản khác); xóa không được thì báo rõ còn sót thư mục nào. Lần đăng sau lấy số lớn nhất đang có **kể cả thư mục dở dang** cộng 1, nên không ghi đè gì. `versions` liệt kê thư mục dở dang là "dở dang".
5. **`versions`, `rollback`, `check`, `--dry-run`, so mã ổn định** hoạt động như ở máy: `versions` tải từng file về kiểm kích thước và mã băm ("toàn vẹn" hay "hỏng: ..."); `rollback` từ chối bản hỏng, chỉ ghi lại `current.json`; `check` và `--dry-run` không ghi và không xóa gì trên mạng.
6. **Từ chối đăng vào bucket công khai.** Lệnh hỏi Supabase bucket có công khai không; nếu có thì dừng và nói rõ (nội dung bài khóa không được để công khai).
7. **Khóa bí mật:** chỉ đọc từ biến môi trường, hoặc từ file `.env` ở thư mục đang chạy lệnh nếu biến chưa đặt; **không bao giờ in khóa ra**, kể cả trong thông báo lỗi; không ghi vào file nào khác; không đưa xuống trình duyệt. Thiếu biến thì báo tên biến còn thiếu. Khóa sai thì báo "khóa bị từ chối" và không đoán thêm.
8. **Thông báo lỗi dễ hiểu bằng tiếng Việt** cho các tình huống thường gặp: không có mạng, bucket không tồn tại, khóa sai, hết dung lượng hoặc file quá lớn, thời hạn chờ.
9. Tài liệu `publish-format.md` thêm mục về đích Supabase và cách đặt khóa.

**Cấu trúc mã (đổi cấu trúc, cần duyệt):** để một đoạn mã chạy được trên cả thư mục máy lẫn Supabase, phần `server/` thêm một **giao diện nơi lưu** (đọc, ghi, liệt kê, xóa file) với hai bản: thư mục trên máy (giữ cách ghi tên tạm rồi đổi tên như nhóm 1) và Supabase. Vì gọi mạng là bất đồng bộ, các hàm của `server/` (`publishBook`, `planPublish`, `listVersions`, `rollback`, `verifyVersion`, `readCurrent`, `readManifest`) **đổi thành bất đồng bộ** (`async`); cách dùng ở `cli.ts`, web xem trước và test sửa theo (thêm `await`). **Không đổi hành vi** của đích thư mục máy: mọi test nhóm 1 và 2 giữ nguyên ý nghĩa, chỉ thêm `await`. Không thêm gói npm; JSON bài và `publishFormat` không đổi; gói tăng lên 0.21.0.

**Cách AI tự thử, không cần khóa của bạn:** test dựng một **máy chủ giả** cục bộ làm đúng các việc của Storage (xác thực khóa, từ chối ghi đè, liệt kê, xóa, báo bucket công khai) và có thể được ép lỗi ở yêu cầu thứ N để thử đăng dở dang. Máy chủ giả dựng theo tài liệu Supabase, **không thay được lần thử thật**: vì vậy bảng dưới có lần thử thật của bạn.

**Chưa có (và không làm ở nhóm này):** `prune` (dọn thư mục dở dang cũ); web xem trước đọc từ Supabase, kiểm quyền khi trả bài, màn hình khóa (nhóm 4); Supabase của dự án bán hàng thật (nhóm 5); tự gọi "Đồng bộ manifest" của FastDocs; tải lên song song và tải tiếp tục từ chỗ dừng (sách lớn đăng chậm; tối ưu sau nếu cần); tự thử lại khi mạng chập chờn (lệnh dừng và báo, bạn chạy lại).

**Chủ dự án tự kiểm** (sau khi chuẩn bị xong ba việc ở trên; lệnh cụ thể do AI ghi trong báo cáo cuối bước):

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Đăng sách mẫu lên `supabase://<bucket>` | In "bản r1"; trong trang Storage của Supabase có `calculus-intro/versions/r1/...` (có `manifest.json`, `provenance.json`) và `calculus-intro/current.json` ghi `r1` |
| 2 | `versions` trên Supabase | `r1` hiện hành, "toàn vẹn", có mã commit |
| 3 | Sửa một chữ trong sách mẫu (bản sao), đăng lại | `r2`; các file của `r1` trên Supabase không đổi (giờ cập nhật trong trang Storage vẫn cũ) |
| 4 | `rollback` về `r1`, rồi `versions` | `current.json` ghi `r1`; `r2` vẫn còn |
| 5 | Đang đăng, ngắt mạng hoặc nhấn Ctrl+C giữa chừng | `current.json` không đổi; `versions` không coi bản đó là bản hiện hành (hoặc thư mục dở dang được báo "dở dang"); đăng lại ra bản mới, không ghi đè |
| 6 | Xóa tay một file của một bản trong trang Supabase, rồi `versions` và `rollback` về bản đó | Báo "hỏng" nêu tên file; `rollback` từ chối |
| 7 | Đổi bucket sang công khai (Public), rồi đăng | Lệnh dừng, nói bucket đang công khai; đổi lại riêng tư thì đăng được |
| 8 | Đặt khóa sai, rồi đăng; rồi bỏ biến `MDX_BOOKS_SUPABASE_URL`, đăng | "Khóa bị từ chối" / "thiếu biến ..."; **không** có chuỗi khóa nào trong thông báo; chưa ghi gì lên Supabase |
| 9 | `check` và `--dry-run` nhắm vào Supabase | Chạy được; danh sách file trong Storage không đổi |
| 10 | `git status` ở thư mục dự án sau mọi thử nghiệm | Không có file khóa nào chưa theo dõi (`.env` bị bỏ qua) |
| 11 | Đăng lên thư mục máy như nhóm 1, 2 | Vẫn chạy như cũ |
| 12 | `npm run check` | Kiểm kiểu, test, build đều đạt |

### M3 nhóm 4: đọc thử và màn hình khóa (đã duyệt ngày 02/12/2026, theo đúng đề xuất, gồm hai điểm đổi lộ trình)

Cụ thể hóa dòng "4." của M3, theo [kế hoạch mục 3.7 và 3.8](#37-ranh-giới-với-web-bán-sách). Nhóm 3 đã **Đạt** ngày 02/12/2026.

**Ranh giới cần nhớ:** thư viện **không** biết ai đã mua gì. Web bán sách (FastDocs) quyết định "người này đọc được bài này không" bằng hàm `canRead` của nó. Thư viện làm hai việc: (a) một **cổng đọc** chạy trên máy chủ, ép buộc quyền đọc mọi lối ra của sách bằng `canRead` mà web đưa vào; (b) các thành phần **hiển thị**: màn hình khóa, dấu "khóa" ở mục lục. Web bán sách tự lắp hai thứ này (việc của dự án FastDocs).

**Đạt được:**

1. **Cổng đọc** `createReaderGate({ store, canRead })` trong `mdx-books/server`, chạy được với cả thư mục máy lẫn Supabase (cùng "nơi lưu" của nhóm 3). Cổng có bốn việc, **mỗi việc nhận "người đọc" (kiểu tùy web) và tự kiểm quyền**:
   - `catalog(sách)`: danh mục lấy từ manifest: tên sách, chương, **tên** từng bài kèm `access` (`free` hoặc `paid`). Tên bài khóa được phép lộ (mục lục cần), nội dung thì không.
   - `lesson(sách, bài)`: trả một trong: **nội dung bài**; **đã khóa** (chỉ gồm id, tên bài, tên chương, `access`; không một chữ nào của nội dung); **không có**; hoặc **lỗi**.
   - `asset(sách, bài hoặc bìa, file)`: ảnh bìa **luôn công khai**; ảnh trong bài đi theo quyền đọc của **bài chứa ảnh**. Chỉ trả file có trong manifest, kiểm tên và kiểu file như đường trả ảnh hiện nay.
   - `preview(sách, bài, id đích)`: ô xem nhanh của nhóm 3 của M2: máy chủ kiểm quyền **bài chứa đích** rồi mới cắt đúng phần đích; trả nội dung, **đã khóa**, hoặc lỗi.
2. **Quy tắc quyền:** bài `free` ai cũng đọc được (kể cả chưa đăng nhập). Bài `paid` thì hỏi `canRead`. **Không đưa `canRead` thì mọi bài `paid` đều khóa.** `canRead` ném lỗi hoặc trả giá trị lạ thì cổng trả **lỗi, không bao giờ trả nội dung** (từ chối khi nghi ngờ). Quyền được kiểm **mỗi lần gọi**, không nhớ kết quả giữa các lần.
3. **Bộ nhớ đệm chỉ cho thứ không đổi:** nội dung một bản `rN` bất biến nên được nhớ theo `(sách, rN)`; còn `current.json` được đọc **mỗi lần** để người đọc thấy bản mới ở lần mở bài kế tiếp. Cổng không đặt tiêu đề cache công khai cho bài khóa; kết quả mang thêm gợi ý `cache: "public" | "private"` (`public` chỉ cho bài `free` và ảnh bìa) để web làm theo.
4. **Màn hình khóa** `LockedLesson` trong `mdx-books/reader`: hiện tên chương, tên bài, lời giải thích "bài này thuộc phần trả phí", chỗ để web chèn **nút mua và giá** của nó (thư viện không biết giá), và đường về mục lục. **Không có một chữ nào của nội dung bài** (khung chữ mờ chỉ là hình vẽ bằng CSS, không phải chữ thật). Theo tinh thần `classic`, đủ 3 chủ đề.
5. **Dấu khóa ở mục lục:** `BookToc`, `ChapterList`, và trang sách nhận thêm danh sách bài **người này không đọc được**; bài đó có nhãn "Khóa" (chữ, không chỉ biểu tượng). Không đưa danh sách thì không đổi gì so với hiện nay.
6. **Web xem trước, khu "Sách đã đăng":** đọc qua cổng, không còn đọc thẳng file. Có công tắc **"Xem như: Khách chưa mua / Người đã mua / Lỗi kiểm quyền"** (giả lập `canRead`, nhớ bằng cookie, chỉ có ở web xem trước): mục lục có dấu khóa; bài khóa hiện màn hình khóa; ảnh và ô xem nhanh theo quyền. Nguồn đọc là `MDX_PUBLISHED_DIR`, nhận cả `supabase://<bucket>` (khóa vẫn chỉ ở máy chủ, đọc từ biến môi trường như nhóm 3, không xuống trình duyệt). Vì tới đây mới có ô xem nhanh trong khu này, thêm luôn đường `/api/published-preview`.
7. **Hai phương án màn hình khóa** (chi tiết nổi bật, tạm dùng phương án 1, bạn chọn khi rảnh; ghi vào `docs/technical/ui-choices.md`): **1. Tấm giữa trang**: thẻ cân giữa, ngay dưới tên bài. **2. Khung mờ**: tên bài và vài vạch xám mờ như đoạn văn, thẻ nổi đè lên. Có công tắc đổi phương án ở web xem trước.
8. **Tài liệu `docs/technical/reader-gate.md`:** hợp đồng cho web bán sách (hàm `canRead` nhận gì, trả gì; bốn việc của cổng; điều web **phải** làm: dùng cổng cho mọi đường ra, không đặt bài khóa vào trang tĩnh hay cache công khai, không bỏ ảnh vào thư mục công khai).

**Chứng minh "không lấy được bài khóa bằng bất kỳ đường nào"** (tiêu chí hoàn thành M3): test dựng một "người dò" gọi **mọi** lối ra của cổng với tư cách khách chưa mua: danh mục, từng bài, từng ảnh của từng bài, ô xem nhanh với **mọi id đích** của mọi bài, các tên file ngoài danh sách, tên có `..`; rồi kiểm **không một đoạn văn đặc trưng nào** của bài khóa xuất hiện trong bất kỳ kết quả nào, và không lộ gì ngoài tên bài, tên chương, `access`. Chạy với cả thư mục máy và máy chủ Supabase giả. Ngoài ra AI chạy thật web xem trước và dò các trang, đường API, dữ liệu trang (RSC) với tư cách khách.

**Đổi lộ trình, cần bạn đồng ý:**

- Dòng nhóm 4 trong bảng M3 có "thử mô phỏng trong iframe qua Supabase". Hiện chưa có khối nào chèn mô phỏng vào bài, và `operations.md` đã xếp mô phỏng vào **M5**. Đề xuất **chuyển việc này sang M5** (giữ nguyên quy tắc `sandbox="allow-scripts"` ở mục 3.8).
- Mục 3.8 nói ảnh bài khóa dùng "đường dẫn ký có thời hạn" của Supabase. Ở nhóm này ảnh đi **qua máy chủ web** (kiểm quyền rồi trả byte), cũng đạt mục tiêu "người chưa mua không lấy được". Đường dẫn ký chỉ là cách giảm tải khi sách có nhiều ảnh lớn; đề xuất **để sau**, làm khi đo thấy cần.

**Chưa có (và không làm ở nhóm này):** sửa FastDocs cho dùng cổng (việc của dự án đó); nút mua, giá, đăng nhập thật; tìm kiếm (M4: cổng sẽ có thêm việc `search` khi đó); mô phỏng tương tác (M5); đường dẫn ký; Supabase của dự án bán hàng thật (nhóm 5); tiến độ đọc lưu ở máy chủ.

**Kết cấu mã (đổi nhỏ, cần duyệt):** cổng nằm ở `src/server/` (chỉ nhập từ `core` và module Node; hàm cắt phần đích đã có ở `core/preview.ts`); màn hình khóa ở `src/reader/`; `demo/` đọc qua cổng. Không thêm gói npm; dữ liệu JSON của bài không đổi; gói tăng lên 0.22.0.

**Chủ dự án tự kiểm** (lệnh và địa chỉ cụ thể do AI ghi trong báo cáo cuối bước):

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Đăng sách mẫu vào `.published/`, mở khu "Sách đã đăng", chọn "Khách chưa mua" | Mục lục: Chương I và "Lời nói đầu" đọc bình thường; các bài còn lại có nhãn "Khóa" |
| 2 | Mở một bài `free` | Đọc đủ, ảnh và hình hiện |
| 3 | Mở một bài khóa (ví dụ "Từ cát tuyến đến tiếp tuyến") | Màn hình khóa: có tên bài, tên chương, chỗ nút mua; **không có đoạn văn nào của bài**. Xem mã nguồn trang (view-source) và tìm một câu trong bài đó (AI sẽ nêu câu): không thấy |
| 4 | Chuyển "Người đã mua", mở lại bài đó | Đọc đủ; ảnh hiện |
| 5 | Khách: bấm một dẫn chiếu trong bài `free` trỏ tới nội dung bài khóa | Ô xem nhanh ghi "Nội dung thuộc bài chưa mở khóa", có "Đi tới". Mở thẻ Network của trình duyệt: không có chữ nào của nội dung khóa |
| 6 | Khách: mở thẳng địa chỉ ảnh của một bài khóa (AI nêu địa chỉ) và ảnh bìa | Ảnh bài khóa bị từ chối; ảnh bìa vẫn xem được |
| 7 | Khách: thử các đường dò (AI nêu danh sách): bài không có, tên ảnh lạ, tên có `..` | Đều báo không có, không lộ gì |
| 8 | Chọn "Lỗi kiểm quyền", mở bài khóa | Báo lỗi (không phải nội dung, không phải "đã khóa" nhầm là xong); không có chữ nào của bài |
| 9 | Hai phương án màn hình khóa × 3 chủ đề × 3 cỡ khung × cỡ chữ Rất lớn | Chữ đọc rõ, không tràn ngang, nút mua có chỗ; chọn phương án khi rảnh |
| 10 | Tắt JavaScript, mở bài khóa | Vẫn thấy màn hình khóa (do máy chủ dựng), không có nội dung |
| 11 | Đặt `MDX_PUBLISHED_DIR=supabase://<bucket>` (bucket đã đăng ở nhóm 3), chạy lại dòng 1 đến 8 | Kết quả giống hệt (cần dự án Supabase tạm của nhóm 3) |
| 12 | `npm run check` | Kiểm kiểu, test, build đều đạt |

**Không kiểm được trong nhóm này:** FastDocs dùng được cổng (web đó chưa sửa); đăng nhập và mua thật; Firefox, Safari, trình đọc màn hình, bản in; điện thoại thật chỉ khi bạn tự thử.

### M3 nhóm 5: dọn bản cũ, đăng lên Supabase thật, xem tổng thể M3 (đã duyệt ngày 02/12/2026, theo đề xuất; chủ dự án chọn **cách A**)

Cụ thể hóa dòng "5." của M3. Nhóm 4 đã **Đạt** ngày 02/12/2026. Đây là nhóm **đóng mốc**: sau khi bạn tự kiểm, M3 chỉ đóng khi bạn duyệt.

**Vì sao thêm `prune` ở đây:** thiết kế vận hành đã duyệt ([operations.md](../technical/operations.md) mục 3) có lệnh dọn bản cũ nhưng chưa làm; nhóm cuối là lúc làm cho đủ bộ trước khi đăng sách thật.

**Quyết định bạn cần chọn: sách thật nằm ở đâu trên Supabase.** Khóa quản trị của một dự án Supabase **mở được mọi thứ trong dự án đó** (cả bảng khách hàng, đơn hàng nếu có), không chỉ Storage. Khóa này phải nằm trên máy người soạn để lệnh đăng chạy. Hai cách:

| | A. Cùng dự án với FastDocs, bucket **mới** riêng tư | B. Dự án Supabase **riêng chỉ để chứa sách**, bucket riêng tư |
|---|---|---|
| Rủi ro nếu khóa trên máy soạn bị lộ | Lộ cả dữ liệu khách hàng của web bán sách | Chỉ lộ file sách (vốn dựng lại được từ git) |
| Việc cho FastDocs | Đọc cùng dự án, chỉ đổi tên bucket và cách đọc | Thêm một khóa và một kết nối thứ hai để đọc sách |
| Chi phí | Dùng chung gói của FastDocs | Thêm một dự án; gói miễn phí tự tạm dừng sau một tuần không dùng, nên khi bán thật cần gói trả phí cho dự án này (sao lưu hằng ngày của Supabase **không** gồm file Storage, xem operations.md mục 4) |

**Đề xuất ban đầu: B** (cách ly khóa quản trị khỏi dữ liệu khách). **Chủ dự án chọn A ngày 02/12/2026**, hiểu rủi ro ở bảng trên (khóa quản trị trên máy soạn mở được cả dữ liệu khách). Với A, bucket **phải là bucket mới** (không ghi vào bucket `books` đang có của FastDocs, vì cách bố trí khác nhau và dễ ghi đè nhầm). Bạn ghi lựa chọn lúc duyệt; phần còn lại của nhóm này làm giống nhau cho cả hai cách.

**Đạt được:**

1. **Lệnh `mdx-books prune <nơi lưu>/<id sách> [--keep N] [--yes]`.** Mặc định giữ **10 bản gần nhất** và **luôn giữ bản hiện hành**. Lệnh **chỉ in** những gì sẽ xóa, trừ khi có `--yes`. Xóa được hai loại: (a) bản **hoàn chỉnh** cũ hơn `N` bản gần nhất (trừ bản hiện hành); (b) thư mục **dở dang** (chưa có `manifest.json`) có số **nhỏ hơn** bản hoàn chỉnh mới nhất (thư mục dở dang số lớn hơn có thể là một lần đăng đang chạy, không đụng). Không bao giờ sửa `current.json`, không đụng bản khác. Chạy với cả thư mục máy và `supabase://`. `--keep` phải là số nguyên từ 1 trở lên; tùy chọn lạ bị từ chối. Nơi lưu có phần "bản hỏng" (thiếu file) vẫn xóa được như bản thường nếu thuộc diện cũ, nhưng **không bao giờ là bản hiện hành**.
2. **Danh sách mã đã bỏ không bị mất khi dọn:** vì mỗi bản kế thừa `retired` của bản trước, xóa bản cũ không làm mã đã bỏ được dùng lại (có test).
3. **Thử nghiệm nghiệm thu tự động** `tests/m3-acceptance.test.ts`: một kịch bản liền mạch với máy chủ Supabase giả, mỗi bước ứng với một tiêu chí "Hoàn thành M3": đăng `r1` → khách đọc bài `free`, bài khóa không lộ → người đã mua đọc đủ → sửa một lỗi, `check` và `--dry-run`, đăng `r2` → **người đọc thấy bản mới ở lần gọi kế tiếp, không khởi động lại gì** → `rollback` về `r1` có hiệu lực ngay → làm hỏng một file thì `versions` báo, `rollback` từ chối → đổi mã bị chặn, có cờ thì qua → `prune` dọn đúng và chỉ đúng → người dò khách vẫn không lấy được bài khóa.
4. **Sổ tay đăng thật** (viết lại `docs/technical/operations.md` thành sổ tay có lệnh thật, thay cho "thiết kế"): chuẩn bị (bucket riêng tư, khóa, `.env`), từng bước đăng, kiểm sau đăng, quay lại, dọn, sao lưu và khôi phục (git trên mạng, giữ file `.tgz` của thư viện), việc phải làm tay ở FastDocs ("Đồng bộ manifest"), xử lý sự cố thường gặp. Có bảng "việc của FastDocs" cập nhật theo cổng đọc.
5. **Bản đánh giá tổng thể M3** lưu ở `docs/reviews/` (theo mẫu ở đó; mã F1, F2...): so từng điều trong "Hoàn thành M3 khi" với bằng chứng; liệt kê việc chưa kiểm, rủi ro còn lại và việc để sau. **Đánh giá chưa phải quyết định**: chỉ cập nhật kế hoạch khi bạn duyệt.
6. **Việc chỉ bạn làm được (AI không có khóa, không vào Supabase của bạn):** (a) theo lựa chọn A hoặc B ở trên, tạo bucket riêng tư và đặt `MDX_BOOKS_SUPABASE_URL`, `MDX_BOOKS_SUPABASE_KEY` (không dán khóa vào chat); (b) chạy các lệnh trong sổ tay để **đăng cuốn mẫu "Giải tích nhập môn" lên Supabase thật**; (c) tạo **kho git riêng tư trên mạng** cho dự án và nói AI đẩy lên (AI chỉ đẩy khi bạn bảo, theo AGENTS.md mục 7).

**Chưa có (và không làm ở nhóm này):** sửa FastDocs (việc của dự án đó; M3 đóng bằng bằng chứng ở web xem trước chạy trên cùng cổng đọc, xem dòng "Không kiểm được"); đường dẫn ký ảnh; tải lên song song và tải tiếp tục từ chỗ dừng; dấu mốc git tự động (`publish/<id>/rN`); bước "tải lên rồi mới phát hành"; tự "Đồng bộ manifest"; tìm kiếm (M4); mô phỏng (M5).

**Cấu trúc mã (nhỏ, cần duyệt):** thêm `deleteVersion` vào giao diện nơi lưu (`store.ts`, bản thư mục máy và bản Supabase) và `prune` vào `src/server/`; `cli.ts` thêm lệnh. Không thêm gói npm; dữ liệu JSON và `publishFormat` không đổi; gói tăng lên 0.23.0.

**Chủ dự án tự kiểm** (lệnh cụ thể do AI ghi trong báo cáo cuối bước):

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Trên thư mục máy tạm: đăng sách mẫu 4 lần, rồi `prune ... --keep 2` | Chỉ **in** kế hoạch: sẽ xóa `r1`, `r2`; giữ `r3`, `r4`; thư mục chưa đổi |
| 2 | Thêm `--yes` | `r1`, `r2` bị xóa; `r3`, `r4` còn; `versions` vẫn đúng; `current.json` không đổi |
| 3 | `rollback` về `r3`, rồi `prune --keep 1 --yes` | Bản hiện hành `r3` được giữ dù không phải bản mới nhất |
| 4 | Tạo một thư mục dở dang (tắt giữa chừng, hoặc xóa `manifest.json` của một bản cũ) rồi `prune` | Dở dang cũ hơn bản hoàn chỉnh mới nhất bị dọn; dở dang số lớn nhất không đụng |
| 5 | `prune --keep 0`, `prune --foo` | Từ chối, nói rõ |
| 6 | Đổi một mã đã bỏ, dọn bản cũ, rồi đăng lại mã đó | Vẫn bị chặn "đã bỏ" |
| 7 | **Theo sổ tay**: tạo bucket (cách A hoặc B), đăng cuốn mẫu lên Supabase thật | `versions` báo `r1` toàn vẹn; đủ file trong trang Storage |
| 8 | Web xem trước với `MDX_PUBLISHED_DIR=supabase://<bucket thật>`: khách, người đã mua, lỗi kiểm quyền | Giống kết quả nhóm 4 (bài khóa không lộ) |
| 9 | Sửa một chữ ở sách, `publish`, tải lại trang đang mở ở web xem trước (không khởi động lại) | Thấy chữ mới; `rollback` thì chữ cũ trở lại ngay |
| 10 | `prune` trên Supabase thật (không `--yes`, rồi có) | Xóa đúng và chỉ đúng các bản đã in |
| 11 | Đọc bản đánh giá tổng thể M3 | Từng điều "Hoàn thành M3 khi" có bằng chứng hoặc ghi rõ chưa kiểm; bạn quyết việc cần sửa |
| 12 | `git remote -v` và `git log origin/master` sau khi bạn tạo kho và bảo AI đẩy | Có kho riêng tư trên mạng; commit mới nhất có ở đó |
| 13 | `npm run check` | Kiểm kiểu, test, build đều đạt |

**Không kiểm được trong nhóm này:** FastDocs dùng cổng đọc, đăng nhập và mua thật (web đó chưa sửa); Firefox, Safari, trình đọc màn hình, bản in; sao lưu và khôi phục thật từ kho git (chỉ được mô tả trong sổ tay, bạn thử riêng nếu muốn).
| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| `npm run book:publish -- books/calculus-intro .published`, rồi xem thư mục `.published/calculus-intro/` | In `r1`. Có `current.json` ghi `r1` và thư mục `versions/r1/` có `manifest.json`, `book.json`, `lessons/`, `assets/` |
| Mở `manifest.json` | Đủ các trường ở bảng trên; "Lời nói đầu" và bài ở chương 1 là `free`, bài ở chương 2 là `paid`; mọi file khác đều có trong `files` |
| Sửa một chữ trong một bài rồi chạy lại lệnh đăng | In `r2`. `current.json` ghi `r2`. Thư mục `r1` không đổi (mã băm và ngày sửa của các file trong đó như cũ) |
| `npm run book:versions -- .published/calculus-intro` | Liệt kê `r1`, `r2`; `r2` đánh dấu hiện hành; cả hai "toàn vẹn" |
| Mở web xem trước, khu "Sách đã đăng", mở cuốn và các bài | Hiện nội dung bản `r2`, ảnh bìa và ảnh trong bài hiện được |
| `npm run book:rollback -- .published/calculus-intro r1`, tải lại web | Hiện lại nội dung `r1`. `r2` vẫn còn trong `versions/` |
| Xóa tay một file bất kỳ trong `versions/r1/lessons/`, chạy `book:versions` | `r1` báo "hỏng", nói rõ thiếu file nào. Lệnh `rollback` về `r1` bị từ chối |
| Cố ý làm sách lỗi (ví dụ thẻ không tồn tại) rồi đăng | Báo lỗi đúng `tệp:dòng:cột` như `build`; không có `r3`, `current.json` không đổi |
| Chạy lệnh đăng cho một thư mục có sẵn nhưng không phải nơi lưu | Dừng, báo lý do, không ghi gì |

### M4: tìm kiếm (đã duyệt ngày 02/12/2026, theo đúng đề xuất: tiêu chí chung và nhóm 1)

Cụ thể hóa dòng M4 của lộ trình: **tìm tiếng Việt có dấu và không dấu; kết quả đúng đoạn, không lộ nội dung khóa.** Thư viện độc lập (mục 1): tìm kiếm là một việc nữa của **cổng đọc**, dự án mẫu `examples/host-next` dùng thử. M4 chia hai nhóm; tiêu chí nhóm 2 viết sau khi nhóm 1 đạt.

| Nhóm | Đạt được |
|---|---|
| 1. Lõi tìm kiếm | Chỉ mục dựng lúc đăng; hàm tìm thuần; `gate.search` kiểm quyền; kiểm thử "người dò" |
| 2. Giao diện | Ô tìm kiếm và danh sách kết quả ở trình đọc; đường tìm kiếm ở web xem trước và dự án mẫu; `test:host` dò thêm tìm kiếm |

#### Quyết định thiết kế (cần duyệt)

**A. Bài khóa bị loại khỏi kết quả, kể cả dạng "có kết quả nhưng khóa".** Nếu hiện "có 3 kết quả trong bài chưa mở khóa", người ta có thể gõ từng từ để đoán nội dung bài trả phí (như chơi đoán chữ). Vì vậy với người chưa có quyền: **chỉ tìm trong tên chương và tên bài** (thông tin vốn công khai, đã hiện ở mục lục); nội dung bài khóa **không bao giờ** xuất hiện trong kết quả, **cũng không có con số tổng** cho phần bị ẩn. Người có quyền thấy kết quả trong nội dung như thường.

**B. Chuẩn hóa tiếng Việt.** Mọi chữ được đưa về dạng NFC rồi so khớp theo hai chế độ:
- Truy vấn **không có dấu nào** (hoặc chỉ có ký tự thường): so **không phân biệt dấu**, `đ` coi như `d`. "dao ham" tìm được "đạo hàm", "đảo hàm", "đào hàm".
- Truy vấn **có ít nhất một dấu thanh hoặc dấu mũ** (hoặc chữ `đ`): so **đúng dấu**, vì người gõ đã cố ý. "đạo hàm" **không** khớp "đảo hàm".
- Không phân biệt hoa thường. Các từ trong truy vấn phải **cùng xuất hiện trong một đoạn** (và), không cần liền kề; ưu tiên cụm liền kề.

**C. Phạm vi chữ được lập chỉ mục:** đoạn văn, tiêu đề `##` `###`, tên khối (ví dụ "Định lý 1.2: ..."), mục danh sách, ô bảng, chú thích, đề bài tập, chữ trong dòng mã. **Không lập chỉ mục:** gợi ý và lời giải (đang mở lần lượt, không để tìm kiếm tiết lộ trước), công thức (chưa tìm theo ký hiệu), mô tả ảnh không tính (chỉ `alt` của hình được tính).

**D. Chỉ mục nằm trong bản đăng** như một file `search-index.json` (có trong `manifest.files` với mã băm). **Chỉ mục không bao giờ gửi xuống trình duyệt**: tìm chạy ở máy chủ (cổng đọc). `publishFormat` không đổi (thêm file tùy chọn); bản đăng cũ không có chỉ mục thì `gate.search` trả "chưa có chỉ mục" (không phải lỗi, không lộ gì).

#### Nhóm 1: lõi tìm kiếm

**Đạt được:**

1. **`src/core/search.ts` (thuần, không đụng file hay mạng):** `normalizeText` (NFC, hoa thường, bỏ dấu `đ`/dấu thanh theo chế độ), `buildSearchIndex(book, lessons)` (mỗi bài một danh sách **đoạn**: chữ, id khối hoặc số thứ tự mục `##` gần nhất để dẫn tới đúng chỗ, loại đoạn), `searchIndex(index, truy vấn, tùy chọn)` trả danh sách kết quả đã xếp hạng.
2. **Kết quả một dòng gồm:** id bài, tên bài, tên chương, **đích dẫn** (`block` + id, hoặc `section` + số thứ tự mục, hoặc cả bài), nhãn khối (ví dụ "Định lý 1.2") nếu có, và **đoạn trích** kèm các khoảng cần tô sáng (vị trí trong đoạn trích, không phải HTML). Đoạn trích dài tối đa 200 ký tự, cắt ở ranh giới từ, quanh chỗ khớp đầu tiên.
3. **Xếp hạng (đơn giản, ghi rõ):** khớp trong tên bài > tên mục, tên khối > đoạn văn; cụm liền kề > từ rời; nhiều lần khớp hơn thì cao hơn; hòa thì theo thứ tự đọc. Tối đa 20 kết quả (có thể xin tới 50); mỗi bài tối đa 3 đoạn.
4. **Dựng chỉ mục lúc `publish`:** file `search-index.json` nằm trong bản đăng và trong `manifest.files`; lệnh in số đoạn đã lập chỉ mục. `--dry-run` và `check` không ghi gì như cũ.
5. **`gate.search(sách, truy vấn, người, tùy chọn)`** trong `mdx-books/server`: kiểm truy vấn (bỏ khoảng trắng thừa; từ 2 đến 100 ký tự sau chuẩn hóa; tối đa 8 từ; quá thì trả lỗi rõ ràng); tải chỉ mục của **bản hiện hành** (đọc `current.json` mỗi lần, chỉ mục bản `rN` được nhớ như nội dung bất biến); với **mỗi bài có kết quả** hỏi quyền (bài `free` không cần hỏi); bài khóa **chỉ giữ kết quả khớp tên bài hoặc tên chương** (không đoạn trích), mọi kết quả trong nội dung bài khóa bị bỏ **trước khi** tính tổng và xếp hạng; trả `ok` (danh sách, không có số tổng của phần ẩn), `noindex`, `invalid`, `notfound` hoặc `error` (từ chối khi nghi ngờ: `canRead` lỗi thì bỏ bài đó, không trả nội dung).
6. **Bài viết tài liệu `docs/technical/search.md`:** quy tắc chuẩn hóa, phạm vi lập chỉ mục, xếp hạng, hợp đồng của `gate.search` (kèm lý do quyết định A); cập nhật `reader-gate.md`, `publish-format.md` (file mới), `changelog.md`, `architecture.md`.

**Chưa có (và không làm ở nhóm này):** ô tìm kiếm ở giao diện (nhóm 2); tìm trong công thức; tìm gần đúng (sai chính tả), gợi ý từ; tìm trong nhiều sách cùng lúc; tìm không cần chỉ mục cho sách chưa đăng. Không thêm gói npm. Gói tăng lên 0.25.0.

**Kiểm bằng cách nào (đáp án lấy độc lập, không chép từ mã đang kiểm):**

- Các cặp truy vấn và kết quả mong đợi **viết tay** từ nội dung sách mẫu: ví dụ "dao ham" khớp "đạo hàm", "đạo hàm" không khớp "đảo hàm" (dựng một đoạn thử), hoa thường, "khai niem" khớp "Khái niệm", truy vấn sai (rỗng, 1 ký tự, 9 từ, 101 ký tự).
- **Người dò khách chưa mua:** gọi `gate.search` với từ khóa lấy từ **mọi đoạn của mọi bài khóa** (độc lập với chỉ mục) và kiểm kết quả không chứa đoạn trích nào của bài khóa, chỉ chứa khớp theo tên; và kết quả của hai truy vấn "có trong bài khóa" và "không có ở đâu" **giống hệt nhau** (không có kênh phụ qua số lượng).
- Bài có quyền thì thấy kết quả đúng đoạn; gợi ý và lời giải không tìm ra; bản đăng cũ không có chỉ mục trả `noindex`; chạy với cả thư mục máy và máy chủ Supabase giả.

**Chủ dự án tự kiểm** (lệnh cụ thể do AI ghi trong báo cáo cuối nhóm):

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Đăng sách mẫu, mở `search-index.json` của bản mới và `manifest.json` | Có file, có trong `files`; có đoạn của mọi bài; **không** có gợi ý, lời giải |
| 2 | Tìm "dao ham" và "đạo hàm" bằng lệnh thử AI nêu, với người đã mua | Cả hai ra kết quả đúng đoạn; "đạo hàm" xếp theo đúng dấu |
| 3 | Cùng truy vấn với khách chưa mua | Không đoạn trích nào của bài khóa; chỉ có thể khớp theo tên bài, tên chương |
| 4 | Tìm một câu chỉ có trong bài khóa, với khách | Danh sách rỗng, **giống hệt** khi tìm một từ vô nghĩa |
| 5 | Tìm một đoạn nằm trong lời giải | Không ra |
| 6 | Truy vấn lỗi (rỗng, 1 chữ, quá dài) | Báo truy vấn không hợp lệ, không lỗi nội bộ |
| 7 | `npm run check` | Kiểm kiểu, test, build đều đạt |

**Không kiểm được trong nhóm này:** giao diện (nhóm 2); sách rất lớn (hiệu năng chưa đo); Supabase thật.
#### Nhóm 2: giao diện tìm kiếm (đã duyệt ngày 02/12/2026, theo đúng đề xuất)

Nhóm 1 đã **Đạt** ngày 02/12/2026. Nhóm này đưa tìm kiếm ra trình đọc, theo quyết định đã chốt (quyền ở máy chủ, chỉ mục không xuống trình duyệt).

**Quyết định thiết kế (cần duyệt): trang tìm kiếm do máy chủ dựng, dùng biểu mẫu thường.** Ô tìm kiếm là một `<form method="get">` gửi `?q=...` tới trang tìm kiếm của web; máy chủ gọi `gate.search` rồi dựng kết quả thành HTML. Hậu quả:
- **Chạy được cả khi tắt JavaScript**, kết quả có địa chỉ riêng để chép, gửi, quay lại.
- Không có đường API tìm kiếm riêng và không có mã tìm kiếm chạy ở trình duyệt, nên **không thêm bề mặt rò rỉ nào**; dữ liệu duy nhất xuống trình duyệt là danh sách kết quả đã lọc theo quyền.
- Không có "gõ tới đâu hiện tới đó". Muốn có, làm ở một bước sau (cần thêm đường API; sẽ bàn riêng).

**Đạt được:**

1. **Hai thành phần trong `mdx-books/reader`** (dùng được trong Server Component, không cần `"use client"`):
   - `SearchForm`: biểu mẫu `role="search"` có nhãn, ô `type="search"` (`name="q"`, giữ lại từ khóa vừa nhập), nút "Tìm". Nhận `action` (địa chỉ trang tìm kiếm của web) và `query`.
   - `SearchResults`: nhận kết quả của `gate.search` (`ok`, `invalid`, `noindex`, `notfound`, `error`) và hàm tạo địa chỉ. Hiện: dòng "N kết quả" (**chỉ đếm số hiện ra**, không bao giờ nhắc tới phần bị ẩn; đủ số tối đa thì ghi "Hiển thị tối đa N kết quả"); từng kết quả gồm tên bài, tên chương, nhãn khối ("Định lý 1.2") hoặc loại ("Tên bài", "Tên chương", "Bảng", "Mã", "Hình", "Mục"), đoạn trích có **chữ khớp được tô sáng bằng thẻ `<mark>`** (dựng bằng React từ các khoảng `ranges`, **không dùng `dangerouslySetInnerHTML`**, nên chữ trong sách không thể chèn mã); thông báo riêng cho: không có kết quả, truy vấn không hợp lệ (câu tiếng Việt của `gate.search`), sách chưa có chỉ mục, lỗi chung. Lỗi không kèm chi tiết.
2. **Địa chỉ đúng chỗ:** hàm `searchResultHref(dòng, lessonHref)` trong `mdx-books/reader` trả `lessonHref(bài)` kèm `#<id khối>` (khối có `id`), `#mdx-section-N` (mục `##` thứ N), hoặc không có phần `#` (đầu bài). Bấm kết quả tới đúng khối hoặc mục; khối nằm trong phần gập được thì mở ra như dẫn chiếu hiện nay.
3. **Hai phương án trình bày kết quả** (chi tiết nổi bật, tạm dùng phương án 1, bạn chọn khi rảnh, ghi `docs/technical/ui-choices.md`): **1. Gộp theo bài** (tên bài làm đầu mục, mỗi bài tối đa 3 đoạn bên dưới); **2. Danh sách phẳng** (mỗi dòng một đoạn, tên bài nhỏ phía trên). Chọn bằng thuộc tính `variant`; web xem trước có công tắc.
4. **Giao diện `classic`** cho cả hai, đủ 3 chủ đề: chữ tô sáng dùng biến `--highlight`; khung hẹp không cuộn ngang; mỗi liên kết đủ cao cho ngón tay; tiêu điểm bàn phím nhìn thấy.
5. **Web xem trước, khu "Sách đã đăng":** có trang `/published/<sách>/search`, ô tìm kiếm ở trang sách và trang bài; công tắc "Xem như" và công tắc phương án trình bày vẫn dùng được; người đọc nào thấy kết quả của người đó.
6. **Dự án mẫu `examples/host-next`:** thêm trang `app/[book]/search/page.jsx` và ô tìm kiếm ở trang sách; vẫn chỉ nhập từ tên gói.
7. **`npm run test:host` dò thêm tìm kiếm** (trên dự án tách biệt thật): khách tìm câu chỉ có ở bài khóa → trang kết quả **không chứa câu đó** (cả HTML lẫn dữ liệu trang RSC) và danh sách rỗng giống hệt khi tìm từ vô nghĩa; người đã mua thấy kết quả đúng đoạn; tìm không dấu ra cả kết quả có dấu; truy vấn sai hiện câu báo; theo liên kết của một kết quả tới trang bài (mã 200, có `#` đúng); tìm trong sách không tồn tại không lộ gì.
8. **Tài liệu:** cập nhật `search.md` (mục giao diện), `host-guide.md` (cách thêm trang tìm kiếm, dùng `SearchForm`, `SearchResults`, `searchResultHref`), `reader-gate.md`, `ui-choices.md`, `changelog.md`, `architecture.md`.

**Chưa có (và không làm ở nhóm này):** tìm trong lúc gõ (cần đường API); tô sáng chữ khớp **trong trang bài** sau khi bấm kết quả; tìm trong công thức; phân trang ("xem thêm"); lưu lịch sử tìm; tìm nhiều sách cùng lúc. Không thêm gói npm. Gói tăng lên 0.26.0.

**Kỹ thuật (nhỏ):** kiểu kết quả tìm (`SearchOutcome`) chuyển về `core` để `reader` dùng được mà không phụ thuộc `server` (`server` vẫn xuất lại tên `SearchResult`: không đổi cho bên dùng).

**Chủ dự án tự kiểm** (lệnh và địa chỉ do AI ghi trong báo cáo):

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Web xem trước, "Người đã mua", gõ "dao ham" vào ô tìm kiếm | Trang kết quả có số kết quả, từng kết quả gồm tên bài, nhãn khối, đoạn trích **tô sáng đúng chữ khớp** |
| 2 | Bấm một kết quả là khối có `id` (ví dụ "Định nghĩa 2.1") | Tới đúng khối ở trang bài |
| 3 | Đổi "Khách chưa mua", tìm lại | Ít kết quả hơn; **không đoạn trích nào của bài khóa** (xem mã nguồn trang và tìm một câu của bài khóa: không thấy) |
| 4 | Khách tìm một câu chỉ có ở bài khóa, rồi tìm "qqqq zzzz" | Hai trang kết quả **giống hệt** nhau ("không có kết quả") |
| 5 | Tìm "đạo hàm" (có dấu) và "dao ham" | Có dấu: chỉ chữ đúng dấu; không dấu: ra nhiều hơn |
| 6 | Tìm chữ rỗng, 1 ký tự, 9 từ | Câu báo tiếng Việt, không lỗi trắng trang |
| 7 | Tắt JavaScript trong trình duyệt, tìm | Vẫn tìm được |
| 8 | Hai phương án × 3 chủ đề × 3 cỡ khung × cỡ chữ Rất lớn | Chữ đọc rõ, không tràn ngang; chọn phương án khi rảnh |
| 9 | `npm run test:host` | Có thêm các bước tìm kiếm, cuối cùng ĐẠT |
| 10 | `npm run check` | Kiểm kiểu, test, build đều đạt |

**Không kiểm được trong nhóm này:** web dùng thư viện thật của bạn; hiệu năng sách lớn; Supabase thật; Firefox, Safari, trình đọc màn hình, bản in.
### M5: tương tác (đã duyệt ngày 02/12/2026, theo đúng đề xuất: D1 đến D3 và nhóm 1)

Cụ thể hóa dòng M5 của lộ trình: video, âm thanh, component `fast*` tương tác, 3D, cấu tạo phân tử, mô phỏng; **"mỗi loại có ví dụ trong sách mẫu"**. Đây là mốc lớn, nên chia nhóm; tiêu chí chi tiết của từng nhóm được viết và duyệt **trước khi làm nhóm đó**. Dưới đây là tiêu chí chung, các quyết định cần bạn duyệt ngay, và tiêu chí chi tiết nhóm 1.

#### Quyết định thiết kế chung (cần duyệt)

**D1. Một cơ chế chung cho nội dung chạy mã: "mô phỏng trong khung cách ly".** Mọi thứ tương tác phức tạp (mô phỏng, hình tương tác dùng `fast*`, 3D, cấu tạo phân tử) là **một file HTML tự đủ** chạy trong `<iframe sandbox="allow-scripts">` (không kèm `allow-same-origin`, đúng mục 3.8). Hậu quả:

| | Một cơ chế chung (đề xuất) | Mỗi loại một thành phần riêng trong trình đọc |
|---|---|---|
| Web dùng thư viện phải cài thêm gì | **Không gì** (không cần `fast*`, không cần thư viện 3D) | Cài các thư viện đó (và đóng gói `.tgz` của `fast*` chưa giải quyết được, xem M1 nhóm 6) |
| An toàn | Mã tương tác không chạm được cookie, bộ nhớ, trang cha; bị chặn mạng | Mã chạy cùng trang với trình đọc |
| Bảo vệ bài khóa | Mô phỏng đi qua cổng đọc như ảnh | Cần thêm đường riêng |
| Nhược điểm | Mỗi mô phỏng tự mang thư viện nó dùng (file lớn hơn); mô phỏng không đổi màu theo chủ đề trừ khi được báo (xem nhóm 1) | Nhẹ hơn, hòa vào giao diện hơn |

**D2. Video: nhúng từ dịch vụ ngoài trước, tự lưu để sau.** Nhúng (YouTube không cookie, Vimeo) đơn giản, nhưng **không được cổng đọc bảo vệ** (đã nêu ở mục 3.8) và nhà cung cấp theo dõi người xem. Tự lưu video cần trả về từng đoạn (Range) và vượt giới hạn dung lượng file của Supabase (gói miễn phí: 50 MB mỗi file), nên để sau khi có nhu cầu thật. **Âm thanh** (file nhỏ) tự lưu, đi qua cổng đọc như ảnh.

**D3. Thư viện ngoài:** thêm thư viện (ví dụ công cụ gom file để đóng `*.sim.ts` thành một HTML ở nhóm 3) là việc **duyệt trước**; sẽ nêu ở tiêu chí nhóm 3. Không thêm gì ở nhóm 1 và nhóm 2.

#### Các nhóm

| Nhóm | Đạt được | Phụ thuộc |
|---|---|---|
| 1. Mô phỏng trong khung cách ly | Thẻ `Simulation`; file HTML tự đủ; khung `sandbox`; cổng đọc trả mô phỏng có kiểm quyền và tiêu đề bảo mật; ví dụ "con lắc" và một ví dụ **thử tấn công** để thấy sandbox chặn | Không |
| 2. Âm thanh và video | `Audio` (tự lưu, qua cổng đọc), `Video` (nhúng ngoài, danh sách nơi được phép); ví dụ cả hai | Nhóm 1 (khung cách ly cho video nhúng) |
| 3. Mô phỏng viết bằng TypeScript với `fast*` | File `*.sim.ts` gom thành một HTML lúc build (như `*.fig.ts` chạy lúc build); ví dụ hình tương tác `fastcalc.js` có thanh trượt | Nhóm 1; **cần duyệt thư viện gom file** |
| 4. 3D và cấu tạo phân tử | Hai ví dụ trong sách mẫu viết theo nhóm 3 | Nhóm 3; **cần kiểm `fastgeo` (3D) và tìm thư viện cho phân tử**: nếu `fast*` không có, AI báo, không tự viết lại phần vẽ toán (AGENTS.md mục 1) |
| 5. Xem tổng thể M5 | Đánh giá tổng thể, đóng mốc | Cuối mốc |

**Rủi ro đã biết:** mới chạy thử một thư viện `fast*` (`fastcalc.js`); `fastgeo`, `@fastgraph/core`, `faststats-js` chưa chạy thử; cấu tạo phân tử chưa có thư viện nào trong bốn `fast*`. Nhóm 4 có thể phải dừng để hỏi bạn.

#### Nhóm 1: mô phỏng trong khung cách ly

**Đạt được:**

1. **Thẻ `Simulation`** (cú pháp cần duyệt, thêm vào `docs/authoring/syntax.md`):
   `<Simulation id="pendulum" src="./pendulum.html" title="Con lắc đơn" description="Con lắc dao động quanh vị trí thấp nhất; kéo thanh trượt để đổi chiều dài dây." height="420" />`
   - Bắt buộc: `src` (file `.html` nằm trong thư mục bài, đường dẫn tương đối như `Figure`), `title`, `description` (mô tả bằng chữ cho người không chạy được mã và cho trình đọc màn hình). Tùy chọn: `id`, `height` (từ 200 đến 900 điểm ảnh, mặc định 400).
   - Phần bên trong thẻ là chú thích, có thể để trống. Không đánh số.
2. **File mô phỏng phải tự đủ:** một file HTML, **không tải gì từ nơi khác**. Lúc build, compiler kiểm và **báo lỗi kèm `tệp:dòng:cột`** nếu: file thiếu; không phải `.html`; lớn hơn **2 MB**; có thuộc tính `src`, `href`, `action`... hoặc `url(...)` trỏ ra ngoài file (chỉ nhận `data:`, `blob:` và `#`). Kiểm này **chỉ là hỗ trợ người soạn**; chốt chặn thật là tiêu đề bảo mật ở mục 4.
3. **Hiển thị trong trình đọc:** `<iframe sandbox="allow-scripts">` (đúng chuỗi này, **không** `allow-same-origin`, không token nào khác), `title`, `loading="lazy"`, `referrerpolicy="no-referrer"`, `allow=""` (cấm camera, định vị...), chiều cao theo `height`; chú thích bên dưới; **mô tả bằng chữ luôn hiện** (cả khi tắt JavaScript, hoặc khi web chưa cấu hình địa chỉ mô phỏng thì chỗ khung hiện mô tả kèm câu "Mô phỏng chưa khả dụng"). Web đưa vào hàm tạo địa chỉ mô phỏng (như `assetUrl` của ảnh).
4. **Cổng đọc `gate.simulation(sách, bài, file, người)`:** kiểm quyền **bài chứa mô phỏng** (cùng quy tắc như ảnh: bài `free` ai cũng xem, bài khóa hỏi `canRead`, lỗi thì từ chối); chỉ trả file có trong manifest (`simulations/<id bài>/<mã băm>.html`), tên file kiểm dạng trước khi dùng. Kết quả kèm **bộ tiêu đề bảo mật bắt buộc** mà web phải đặt khi trả file:
   - `Content-Security-Policy: sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'` (chỉ thị `sandbox` giữ cách ly **ngay cả khi ai đó mở thẳng địa chỉ mô phỏng**, không qua khung; `connect-src 'none'` cấm gửi dữ liệu ra ngoài);
   - `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, `Content-Type: text/html; charset=utf-8`, và `Cache-Control` theo gợi ý của cổng (bài khóa: `private, no-store`).
   Thư viện xuất hằng số `SIMULATION_HEADERS` để web dùng nguyên văn.
5. **Đăng và giữ kín:** file mô phỏng đi vào bản đăng (manifest, mã băm) như ảnh; chỉ mục tìm kiếm lập cho `title` và `description` (như mô tả ảnh); mã `id` của khối nằm trong danh sách giữ ổn định. `FORMAT_VERSION` tăng lên **10** (thêm loại khối): bản đăng cũ (9) vẫn đọc được bằng bản thư viện mới; chỉ bản thư viện cũ gặp sách có `Simulation` thì không hiểu khối này. Quy ước ở `versioning.md` được cập nhật.
6. **Web xem trước, dự án mẫu, `test:host`:** đường trả mô phỏng ở web xem trước (đọc từ nguồn khi soạn, và khu "Sách đã đăng" qua cổng) và ở `examples/host-next`; `npm run test:host` dò thêm.
7. **Ví dụ trong "Sách thử khối":** (a) bài **"Mô phỏng"** có mô phỏng **con lắc đơn** tự viết bằng JavaScript thường trên canvas (có thanh trượt chiều dài dây) và một chú thích; (b) mô phỏng **"thử tấn công"**: trang tự thử làm các việc một mã xấu muốn làm (đọc `document.cookie` và `localStorage` của trang cha, `window.parent.document`, gửi yêu cầu mạng, đổi địa chỉ trang cha, mở cửa sổ mới) và **hiện từng kết quả "BỊ CHẶN" hay "THÀNH CÔNG"** trên màn hình. Đây là file thử, **vô hại**, để bạn thấy sandbox hoạt động.
8. **Tài liệu:** `syntax.md` (thẻ `Simulation`, cách viết file tự đủ, giới hạn), `book-structure.md` (vị trí file mô phỏng), `publish-format.md` (đường `simulations/`), `reader-gate.md` (`gate.simulation`, bộ tiêu đề bắt buộc), `host-guide.md`, `search.md`, `versioning.md`, `changelog.md`, `architecture.md`, `ui-choices.md` nếu có lựa chọn nhỏ.

**Chưa có (và không làm ở nhóm này):** mô phỏng đổi màu theo chủ đề sáng/tối (mô phỏng tự quyết màu; gửi chủ đề vào mô phỏng bằng `postMessage` cần thêm tiêu chí riêng); lưu trạng thái mô phỏng; mô phỏng gọi mạng; nhiều file trong một mô phỏng; mô phỏng viết bằng TypeScript (nhóm 3); âm thanh, video (nhóm 2). Không thêm gói npm. Gói tăng lên 0.27.0.

**Kiểm bằng cách nào (đáp án độc lập):**
- Test chuỗi `sandbox` đúng từng ký tự; test các lỗi biên dịch (thiếu file, sai đuôi, quá lớn, tham chiếu ngoài) với `tệp:dòng:cột` đúng; test cổng (quyền như ảnh, tên file lạ, `canRead` lỗi); test tiêu đề bắt buộc đủ chỉ thị.
- **Chạy mô phỏng "thử tấn công" trong trình duyệt thật** (Chromium của ứng dụng) và đọc kết quả trên màn hình: mọi hành vi phải "BỊ CHẶN". AI ghi lại kết quả từng dòng.
- `test:host` trên dự án tách biệt: khách không lấy được mô phỏng của bài khóa (403, không có nội dung), người mua lấy được kèm đủ tiêu đề bảo mật; trang bài có `iframe` đúng `sandbox`.

**Chủ dự án tự kiểm** (lệnh và địa chỉ do AI ghi trong báo cáo):

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Web xem trước, "Sách thử khối", bài "Mô phỏng" | Con lắc chạy; kéo thanh trượt đổi chiều dài dây; chú thích và mô tả hiện bên dưới |
| 2 | Xem mã nguồn trang, tìm `iframe` | `sandbox="allow-scripts"`, **không** có `allow-same-origin` |
| 3 | Mở mô phỏng "thử tấn công" | Từng dòng thử đều ghi **BỊ CHẶN** (không dòng nào THÀNH CÔNG) |
| 4 | Mở thẳng địa chỉ file mô phỏng trong thanh địa chỉ (AI nêu địa chỉ), và xem tiêu đề trả về bằng lệnh AI nêu | Vẫn chạy cách ly (trang "thử tấn công" vẫn BỊ CHẶN); tiêu đề có `Content-Security-Policy: sandbox ...` |
| 5 | Trong một bản sao sách, thêm mô phỏng có `<script src="https://...">`, rồi file quá lớn, rồi file không tồn tại | Mỗi trường hợp build dừng, báo `tệp:dòng:cột` bằng tiếng Việt |
| 6 | Đăng lên thư mục tạm, mở khu "Sách đã đăng", "Khách chưa mua", bài khóa có mô phỏng; rồi "Người đã mua" | Khách: màn hình khóa, địa chỉ mô phỏng trả 403; người mua: chạy |
| 7 | Tắt JavaScript, mở bài có mô phỏng | Vẫn thấy mô tả bằng chữ và chú thích |
| 8 | `npm run test:host` | Có thêm các bước dò mô phỏng, cuối cùng ĐẠT |
| 9 | `npm run check` | Kiểm kiểu, test, build đều đạt |

**Không kiểm được trong nhóm này:** mô phỏng đổi theo chủ đề; trình duyệt Firefox, Safari (chỉ thử Chromium); điện thoại thật; web dùng thư viện thật của bạn; Supabase thật.
#### Nhóm 2: âm thanh và video (đã duyệt ngày 02/12/2026, theo đúng đề xuất)

Nhóm 1 đã **Đạt** ngày 02/12/2026. Theo quyết định D2 đã duyệt: **âm thanh tự lưu** (đi qua cổng đọc như ảnh); **video nhúng từ dịch vụ ngoài** (tự lưu video để sau).

**Quyết định thiết kế (cần duyệt):**

- **V1. Video chỉ nhận hai nơi: YouTube và Vimeo, và web dựng địa chỉ từ `provider` + `video`**, không nhận địa chỉ tự do. Hậu quả: không thể chèn một trang lạ vào bài; không nhúng được nơi khác (muốn thêm nơi nào, thêm vào danh sách trong thư viện và duyệt). YouTube dùng tên miền `youtube-nocookie.com`.
- **V2. Video chỉ tải từ nhà cung cấp khi người đọc bấm xem** (dùng thẻ `<details>`, không cần JavaScript). Hậu quả: mở trang không gửi gì cho YouTube hay Vimeo (không bị theo dõi khi chỉ đọc); đổi lại phải bấm thêm một lần.
- **V3. Âm thanh tối đa 10 MB mỗi file**, định dạng `.mp3`, `.m4a`, `.ogg`, `.wav` (kiểm cả nội dung file, không chỉ đuôi). Cổng trả cả file; web trả từng đoạn (Range) bằng hàm có sẵn của thư viện để tua được.
- **V4. Video không được cổng đọc bảo vệ** (đã nêu ở mục 3.8): mã video nằm trong bài nên khách không thấy (cổng chặn), nhưng ai biết mã đều xem được trên YouTube hay Vimeo. Tác giả nên dùng chế độ **không công khai** hoặc **giới hạn tên miền** của nhà cung cấp. Thư viện chỉ nói rõ điều này, không chặn được.

**Đạt được:**

1. **Hai thẻ mới** (cú pháp cần duyệt, thêm vào `docs/authoring/syntax.md`):
   - `<Audio id="audio-tone" src="./tone.wav" title="Âm 440 Hz" description="Một âm thuần 440 Hz kéo dài một giây." />`. Bắt buộc `src`, `title`, `description`; tùy chọn `id`. **Phần bên trong thẻ là bản ghi lời** (hiện trong mục gập "Bản ghi lời"), có thể để trống.
   - `<Video id="video-essence" provider="youtube" video="WUvTyaaNkzM" title="..." description="..." start="75" />`. Bắt buộc `provider` (`youtube` hoặc `vimeo`), `video` (mã video: YouTube 11 ký tự chữ, số, `-`, `_`; Vimeo 6 đến 12 chữ số), `title`, `description`; tùy chọn `id`, `start` (giây bắt đầu, số nguyên từ 0 đến 86399). Phần bên trong thẻ là chú thích, có thể để trống.
   - Không đánh số. Mã sai dạng, `provider` lạ, `start` sai: build dừng, báo `tệp:dòng:cột` bằng tiếng Việt.
2. **File âm thanh:** compiler kiểm đuôi **và nội dung** (mp3: `ID3` hoặc khung đồng bộ; m4a: `ftyp`; ogg: `OggS`; wav: `RIFF...WAVE`), cỡ tối đa 10 MB (cảnh báo trên 3 MB), đặt tên theo mã băm, ghi thành tài sản `media/<id bài>/<mã>.<đuôi>`. Lỗi báo `tệp:dòng:cột`.
3. **Hiển thị:**
   - `Audio`: `<audio controls preload="none">` (không tải gì trước khi bấm phát), tiêu đề, mô tả luôn hiện, bản ghi lời trong mục gập; web chưa đưa địa chỉ thì hiện câu báo và mô tả.
   - `Video`: `<details>` có tiêu đề "Xem video: ..."; bên trong là `<iframe>` tải chậm với `src` do thư viện dựng (`https://www.youtube-nocookie.com/embed/<mã>?rel=0&start=...` hoặc `https://player.vimeo.com/video/<mã>#t=...s`), `sandbox="allow-scripts allow-same-origin allow-presentation"` (**không** `allow-top-navigation`, `allow-popups`, `allow-forms`; `allow-same-origin` ở đây chỉ cho **trình phát** dùng nguồn gốc riêng của nó, không phải của web), `allowfullscreen`, `referrerpolicy="strict-origin-when-cross-origin"`, `title`. Mô tả luôn hiện, kèm **liên kết thường** tới trang xem của nhà cung cấp cho người không chạy được khung.
4. **Cổng đọc `gate.media(sách, bài, file, người)`:** quyền theo **bài chứa âm thanh** (như ảnh); chỉ trả file có trong manifest; kết quả có byte, kiểu nội dung theo đuôi, `cache`. Thư viện xuất `parseByteRange(tiêu đề Range, cỡ file)` và `mediaHeaders(...)` (kiểu nội dung, `Accept-Ranges: bytes`, `nosniff`, `Cache-Control` theo gợi ý; bài khóa `private, no-store`) để web trả **206/416** đúng cách (có test các trường hợp Range hợp lệ, một đầu, sai).
5. **Đăng và giữ kín:** tài sản `media/...` đi vào bản đăng (manifest, mã băm) như ảnh; chỉ mục tìm kiếm lập cho `title` và `description` (và bản ghi lời); mã `id` của khối nằm trong danh sách giữ ổn định. `FORMAT_VERSION` tăng lên **11** (thêm hai loại khối); quy tắc phiên bản như `versioning.md`.
6. **Web xem trước, dự án mẫu, `test:host`:** đường trả âm thanh (có Range) ở web xem trước (nguồn soạn và khu "Sách đã đăng") và ở `examples/host-next`; `test:host` dò thêm.
7. **Ví dụ trong "Sách thử khối"**, bài **"Âm thanh và video"**: một đoạn âm thanh nhỏ (âm thuần 440 Hz, khoảng 1 giây, vài chục KB, **do AI tạo bằng mã**, không lấy từ nơi nào) kèm bản ghi lời; một video YouTube công khai về giải tích (AI **kiểm mã video có thật** trước khi dùng; nếu không xác nhận được thì dùng mã giữ chỗ và nói rõ trong báo cáo).
8. **Tài liệu:** `syntax.md` (hai thẻ, giới hạn, lời khuyên V4), `book-structure.md`, `publish-format.md` (`media/`), `reader-gate.md` (`gate.media`, Range, **web cần cho phép `frame-src https://www.youtube-nocookie.com https://player.vimeo.com` và `media-src 'self'` nếu có Content-Security-Policy riêng**), `host-guide.md`, `search.md`, `versioning.md`, `changelog.md`, `architecture.md`.

**Chưa có (và không làm ở nhóm này):** video tự lưu; phụ đề; nhiều nguồn cho một âm thanh; danh sách phát; tự phát khi mở trang; nhà cung cấp video khác YouTube và Vimeo; ghi nhớ vị trí đã nghe. Không thêm gói npm. Gói tăng lên 0.28.0.

**Kiểm bằng cách nào (đáp án độc lập):**
- File âm thanh thử **dựng đúng theo đặc tả định dạng** (tiêu đề WAV, `ID3`, `ftyp`, `OggS` viết tay) để thử kiểm nội dung; file sai nội dung (đổi đuôi) phải bị từ chối.
- Test địa chỉ video dựng đúng từng ký tự; mã sai dạng bị từ chối; `provider` lạ bị từ chối; không có cách chèn địa chỉ tự do.
- Test `parseByteRange` với các trường hợp: `bytes=0-99`, `bytes=100-`, `bytes=-50`, vượt cỡ, đảo ngược, nhiều khoảng, sai dạng.
- `test:host` trên dự án tách biệt: khách không lấy được âm thanh của bài khóa (403) và **không thấy mã video** trong trang lẫn dữ liệu RSC; người mua lấy được, yêu cầu `Range: bytes=0-99` trả 206 đúng 100 byte kèm `Content-Range`, yêu cầu sai trả 416; trang có `<audio controls preload="none">` và `<details>` có iframe đúng `sandbox`.

**Chủ dự án tự kiểm** (lệnh và địa chỉ do AI ghi trong báo cáo):

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Web xem trước, "Sách thử khối", bài "Âm thanh và video" | Có trình phát âm thanh: bấm phát nghe được âm, kéo thanh tua được; bản ghi lời mở được |
| 2 | Mục "Xem video" | Đóng sẵn; bấm mở thì khung YouTube hiện (cần mạng); mở trang mà chưa bấm thì **không có yêu cầu nào tới youtube** (xem thẻ Network của trình duyệt) |
| 3 | Xem mã nguồn trang | `audio` có `controls` và `preload="none"`; `iframe` có đúng `sandbox` đã nêu, không `allow-top-navigation` |
| 4 | Tắt JavaScript | Mô tả, bản ghi lời, mục "Xem video" (mở được) và liên kết tới trang xem vẫn dùng được |
| 5 | Trong bản sao sách: âm thanh đổi đuôi (nội dung không phải âm thanh), file quá 10 MB, `provider="dailymotion"`, `video` sai dạng, `start="abc"` | Mỗi trường hợp build dừng, báo `tệp:dòng:cột` bằng tiếng Việt |
| 6 | Đăng lên thư mục tạm, "Khách chưa mua" mở bài khóa có âm thanh và video; rồi "Người đã mua" | Khách: màn hình khóa, địa chỉ âm thanh trả 403, **không có mã video** trong mã nguồn trang; người mua: dùng được |
| 7 | Lệnh AI nêu để xin một đoạn âm thanh (`Range`) | 206 đúng cỡ và `Content-Range`; xin sai thì 416 |
| 8 | `npm run test:host` | Có thêm các bước dò âm thanh và video, cuối cùng ĐẠT |
| 9 | `npm run check` | Kiểm kiểu, test, build đều đạt |

**Không kiểm được trong nhóm này:** phát video thật phụ thuộc mạng và nhà cung cấp (AI không xem được khung YouTube trong trình duyệt của ứng dụng, như ở nhóm 1); Firefox, Safari; điện thoại thật; web dùng thư viện thật của bạn; Supabase thật.

#### Nhóm 3: mô phỏng viết bằng TypeScript với `fast*` (đã duyệt ngày 02/12/2026, theo đúng đề xuất: S1 cách B)

Nhóm 2 đã **Đạt** ngày 02/12/2026. Nhóm này cho phép người soạn viết mô phỏng bằng **TypeScript** và dùng thư viện `fast*` (hiện chạy thử được `fastcalc.js`), thay vì tự viết một file HTML dài. Compiler **gom** file đó thành đúng một file HTML tự đủ, rồi đi tiếp đường của nhóm 1 (khung `sandbox`, cổng đọc, tiêu đề bảo mật): **phần hiển thị, cổng đọc, đăng và tìm kiếm không đổi**.

**Quyết định thiết kế (cần duyệt):**

- **S1. Thêm công cụ gom file `esbuild` (theo D3, cần bạn duyệt).** Nó đã nằm sẵn trong cây gói (do công cụ chạy test dùng), nên không phải thứ lạ; đề xuất ghi nó thành thư viện **chính thức, khóa đúng phiên bản 0.28.2**. Hai cách:

  | | A. Thư viện thường (mọi bản cài đều có) | B. Thư viện **tùy chọn** (đề xuất): chỉ máy người soạn sách cài |
  |---|---|---|
  | Web đọc sách cài thư viện | Kéo theo `esbuild` (file chạy riêng cho từng hệ điều hành, khoảng vài chục MB) dù web không bao giờ gom file | Không kéo theo gì |
  | Người soạn sách | Không phải làm gì thêm | Chạy `npm install esbuild` một lần; chưa cài mà dùng `.sim.ts` thì build dừng, báo bằng tiếng Việt cần cài gì |
  | Nhược điểm | Cài nặng và chậm hơn cho mọi người | Thêm một bước cho người soạn |

  Phần còn lại của thư viện **vẫn chạy không cần `esbuild`**; chỉ file `.sim.ts` mới cần.
- **S2. Cú pháp: dùng lại thẻ `Simulation`**, chỉ cho phép `src` trỏ tới file `.sim.ts` (ngoài `.html` như nhóm 1). Mọi thuộc tính khác giữ nguyên. Hậu quả: không có thẻ mới; bài cũ không đổi; `FORMAT_VERSION` **giữ 11** (sản phẩm vẫn là một mô phỏng HTML).
- **S3. Hợp đồng của file `.sim.ts`:** file có `export default function (root: HTMLElement, context)`. Khung HTML cố định do thư viện cung cấp (trang trắng, một phần tử `root` chiếm hết khung, kiểu chữ và màu nền theo theme `classic`); thư viện gọi hàm của người soạn khi trang tải xong. `context` là dữ liệu tĩnh: bảng màu `colors` (cùng bảng của `*.fig.ts`) và `width`, `height` của khung. **Mô phỏng không đổi màu theo chủ đề sáng/tối** (như nhóm 1).
- **S4. Gom lúc build, mã người soạn KHÔNG chạy lúc build.** Khác `*.fig.ts` (chạy trên máy người soạn), `.sim.ts` chỉ được **đọc và gom**; nó chỉ chạy trong khung `sandbox` trên máy người đọc. Hậu quả: an toàn hơn `*.fig.ts`; đổi lại **mọi thư viện phải gom vào file** (tăng cỡ file).
- **S5. Cỡ file:** vẫn tối đa **2 MB** (như nhóm 1). Gom bằng `minify` và loại phần không dùng (tree-shaking). AI **đo cỡ thật** của ví dụ `fastcalc.js` và báo; nếu gom ra quá 2 MB thì **dừng và hỏi bạn** (không tự nâng giới hạn).
- **S6. Không kiểm kiểu lúc build.** `esbuild` chỉ bỏ phần kiểu rồi gom, không kiểm kiểu như `tsc`. Lỗi cú pháp, import thiếu thì build dừng; lỗi kiểu thì không. Người soạn muốn kiểm kiểu thì tự chạy `tsc` (ghi vào tài liệu).

**Đạt được:**

1. **`src` nhận `*.sim.ts`:** cú pháp thêm vào `docs/authoring/syntax.md`: `<Simulation id="parabola" src="./parabola.sim.ts" title="Parabol y = ax² + bx + c" description="Kéo ba thanh trượt a, b, c để xem parabol đổi dạng." height="460" />`. Quy tắc `src` như `Figure`: bắt đầu bằng `./`, nằm trong thư mục bài.
2. **Gom bằng `esbuild`** trong một **tiến trình riêng** có giới hạn thời gian 20 giây (như `*.fig.ts`): một file vào, một khối mã chạy trực tiếp ra, nhắm trình duyệt hiện đại (`es2020`), **không** cho phép nạp địa chỉ mạng, thư viện được tìm từ thư mục sách (như `*.fig.ts`). Mã được nhúng vào khung HTML cố định; chuỗi `</script` trong mã được thoát để không phá trang.
3. **Kết quả đi qua đúng các kiểm của nhóm 1:** file HTML ra phải qua kiểm tự đủ và giới hạn 2 MB, tên theo mã băm, ghi thành `simulations/<id bài>/<mã>.html`. **Gom hai lần cho ra đúng cùng một file** (cùng mã băm), để đăng lại không tạo bản mới vô cớ.
4. **Lỗi báo bằng tiếng Việt kèm `tệp:dòng:cột`** (vị trí trong file `.sim.ts`, không phải trong khối mã đã gom): cú pháp sai; `import` không tìm thấy (kèm gợi ý "thư mục sách phải nằm trong dự án đã cài gói này" hoặc, nếu thiếu `esbuild`, lệnh cài); `import` địa chỉ mạng; thiếu `export default function`; file thiếu; gom quá 20 giây; ra quá 2 MB (nêu cỡ thật).
5. **Web xem trước:** sửa file `.sim.ts` thì tải lại thấy mô phỏng mới (như các file nguồn khác); lỗi gom hiện ở màn hình lỗi như các lỗi biên dịch khác.
6. **Ví dụ trong "Sách thử khối":** thêm vào bài "Mô phỏng" một mô phỏng **parabol `y = ax² + bx + c` với ba thanh trượt**, dùng `fastcalc.js` để tính và vẽ (thư viện `fast*` làm việc tính và vẽ, AI **không tự viết lại**, AGENTS.md mục 1), file `parabola.sim.ts`. Kèm một chú thích.
7. **Gói tăng lên 0.29.0** (`esbuild` thêm theo S1; chức năng thêm, không phá vỡ).
8. **Tài liệu:** `syntax.md` (thẻ `Simulation` với `.sim.ts`, hợp đồng S3, lời khuyên kiểm kiểu S6, giới hạn), `book-structure.md`, `architecture.md` (compiler gom bằng `esbuild` trong tiến trình riêng), `operations.md` (thêm `esbuild` cho máy người soạn), `host-guide.md` (web không cần `esbuild`, nếu chọn cách B), `changelog.md`; `versioning.md` ghi rõ `FORMAT_VERSION` không đổi.

**Chưa có (và không làm ở nhóm này):** mô phỏng đổi màu theo chủ đề; kiểm kiểu lúc build; gom nhiều mô phỏng dùng chung một thư viện (mỗi mô phỏng tự mang thư viện của nó); React hay thư viện giao diện bên trong mô phỏng; xem trước nóng không tải lại trang; viết thêm tiện ích `esbuild` (plugin); `fastgeo`, `@fastgraph/core`, `faststats-js` (chưa chạy thử; để nhóm 4); 3D, phân tử (nhóm 4).

**Kiểm bằng cách nào (đáp án độc lập):**
- Test gom: kết quả là **một file HTML duy nhất qua kiểm tự đủ**, không có `import` còn sót; gom hai lần cho cùng mã băm (mã băm tính lại bằng `node:crypto`); chuỗi `</script` trong mã nguồn không phá trang.
- Test **mã chạy đúng**: mở file kết quả trong trình duyệt thật (Chromium của ứng dụng), đặt giá trị thanh trượt rồi đọc kết quả. **Đáp án độc lập:** đỉnh parabol `y = x² - 2x - 1` ở `x = 1`, `y = -2` (tính tay); với `a = 1, b = 0, c = 0` đồ thị đi qua `(2, 4)`.
- Test lỗi: mỗi trường hợp ở mục 4 báo đúng `tệp:dòng:cột` (đối chiếu số dòng viết tay trong file thử).
- Test thiếu `esbuild` (mô phỏng bằng cách bắt việc tải thất bại): báo đúng câu tiếng Việt.
- `test:host` trên dự án tách biệt: người mua lấy được mô phỏng đã gom (200, đủ tiêu đề bảo mật), khách bị chặn (403); trang có `iframe` đúng `sandbox`.

**Chủ dự án tự kiểm** (lệnh và địa chỉ do AI ghi trong báo cáo):

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Web xem trước, "Sách thử khối", bài "Mô phỏng", mô phỏng parabol | Có đồ thị parabol; kéo từng thanh trượt a, b, c thì đồ thị đổi dạng; chú thích và mô tả hiện bên dưới |
| 2 | Đặt a = 1, b = 0, c = 0 (hoặc theo AI nêu) | Parabol đi qua điểm (2, 4); số hiển thị khớp |
| 3 | Xem mã nguồn trang, tìm `iframe` | Vẫn `sandbox="allow-scripts"`, không `allow-same-origin` |
| 4 | Mở thẳng địa chỉ file mô phỏng đã gom (AI nêu địa chỉ) và xem tiêu đề bằng lệnh AI nêu | Chạy được; có `Content-Security-Policy: sandbox ...`; file là **một file duy nhất**, không tải gì từ ngoài (thẻ Network chỉ có chính nó) |
| 5 | Trong bản sao sách: gõ sai cú pháp `.sim.ts`; `import` một gói không có; `import` một địa chỉ `https://...`; bỏ `export default` | Mỗi trường hợp build dừng, báo `tệp:dòng:cột` đúng chỗ bạn làm sai, bằng tiếng Việt |
| 6 | Sửa một số trong `parabola.sim.ts` (ví dụ giá trị ban đầu của a) khi web xem trước đang chạy, rồi tải lại | Mô phỏng đổi theo |
| 7 | Đăng hai lần liên tiếp lên thư mục tạm, so tên file trong `simulations/sample-simulations/` của hai bản | **Cùng tên file (cùng mã băm)** ở cả hai bản. *(Sửa 02/12/2026, chờ bạn đồng ý: tiêu chí đề xuất viết "lần hai báo không có gì đổi", nhưng lệnh đăng từ M3 luôn tạo bản mới; điều đáng kiểm là gom ổn định.)* |
| 8 | Đăng lên thư mục tạm; "Khách chưa mua", rồi "Người đã mua" mở bài có mô phỏng | Khách: màn hình khóa, địa chỉ mô phỏng 403; người mua: chạy |
| 9 | Tắt JavaScript, mở bài | Vẫn thấy mô tả bằng chữ và chú thích |
| 10 | `npm run test:host` | Có thêm các bước dò, cuối cùng ĐẠT |
| 11 | `npm run check` | Kiểm kiểu, test, build đều đạt |

**Không kiểm được trong nhóm này:** mô phỏng đổi theo chủ đề; Firefox, Safari; điện thoại thật; `fastgeo`, `@fastgraph/core`, `faststats-js` (nhóm 4); web dùng thư viện thật của bạn; Supabase thật; khung nhúng nạp từ địa chỉ có tiêu đề trong trình duyệt của ứng dụng (đã biết bị chặn ở nhóm 1: mô phỏng kiểm khi mở thẳng).

#### Nhóm 4: 3D và cấu tạo phân tử (đã duyệt ngày 02/12/2026: P1 cách A `fastgeo`, P2 cách A `3dmol`, P3 theo đề xuất)

Nhóm 3 đã **Đạt** ngày 02/12/2026 (gồm cả chỉnh dòng 7 của bảng nhóm 3). Nhóm này thêm **hai ví dụ trong sách mẫu**: một hình **3D xoay được** và một **phân tử xoay được**, đều viết thành `*.sim.ts` (không thêm thẻ mới, không đổi cú pháp soạn bài; chạy trong khung cách ly như các mô phỏng khác).

**Khảo sát trước khi đề xuất (02/12/2026):**
- **`fastgeo` 2.4.0 (3D) AI không chạy thử được.** Gói không có trên npm (báo 404), không nằm trong `vendor/`, và thư mục mã gốc `D:\0. Web Development` không truy cập được từ máy này lúc khảo sát. Muốn dùng, bạn đóng gói thành file `.tgz` như đã làm với `fastcalc.js` (lệnh ghi ở `docs/technical/architecture.md`: `npm pack <thư mục gốc> --pack-destination vendor --ignore-scripts`) và đặt vào `vendor/`. AI **không tự viết lại** phần toán 3D (AGENTS.md mục 1).
- **Phân tử: bốn thư viện `fast*` không có phần này.** Các thư viện ngoài phổ biến, AI chỉ xem thông tin trên npm, **chưa tải về, chưa thử**: `3dmol` 3.0.0 (BSD-3, vẽ phân tử 3D, đọc file chuẩn `.pdb`, `.sdf`, `.xyz`), `smiles-drawer` 2.4.2 (MIT, vẽ công thức cấu tạo 2D từ mã SMILES), `three` 0.187.0 (MIT, 3D tổng quát), `ngl` 2.5.0 (MIT, phân tử lớn). Cỡ sau khi gom **chưa đo**; giới hạn 2 MB của mô phỏng vẫn áp dụng.

**Ba câu cần bạn trả lời:**

- **P1. Ví dụ 3D dùng gì?**

  | | A. `fastgeo` (đề xuất) | B. `three` (thư viện ngoài) | C. Để ví dụ 3D lại sau |
  |---|---|---|---|
  | Hợp ý định của dự án (dùng bộ `fast*` của bạn) | Có | Không | |
  | Việc cần bạn làm | Đóng gói `fastgeo` thành `.tgz` đặt vào `vendor/` (một lần) | Duyệt thêm một thư viện ngoài | Không |
  | Rủi ro | Chưa biết gì về `fastgeo`: nếu thư viện thiếu hoặc lỗi, AI **dừng và báo**, không tự viết lại | Gom lớn hơn; WebGL có thể không chạy được trong trình duyệt của ứng dụng (AI không xem được, bạn tự xem) | Mốc M5 thiếu một mục "3D có ví dụ" |

  Nếu chọn A mà chưa có `.tgz`, AI làm phần phân tử trước và để 3D chờ file của bạn.
- **P2. Phân tử dùng gì?**

  | | A. `3dmol` (đề xuất) | B. `smiles-drawer` | C. Tự viết một bộ vẽ nhỏ trong file ví dụ |
  |---|---|---|---|
  | Cho ra | Phân tử **3D xoay được** (quả cầu và que), đọc file chuẩn | Công thức cấu tạo **2D** từ mã SMILES (như sách giáo khoa) | Quả cầu và que từ danh sách nguyên tử viết tay |
  | Thêm thư viện ngoài | Có (cần bạn duyệt) | Có (cần bạn duyệt) | Không |
  | Nhược điểm | Có thể dùng web worker hay `eval`, mà tiêu đề bảo mật **cấm** (AI không nới tiêu đề: gặp thì dừng và hỏi) | Chỉ 2D | Chỉ là ví dụ, không đọc được file chuẩn; mã vẽ tự viết phải bảo trì |

  Đề xuất A cho 3D. Sách giáo khoa còn cần công thức 2D, nên B là nhu cầu có thật nhưng **để nhóm sau**, khi sách thật đòi.
- **P3. Cách thêm thư viện ngoài:** chỉ vào **`devDependencies` của dự án này, khóa đúng phiên bản**, như `fastcalc.js` (dự án thư viện `mdx-books` **không** phụ thuộc vào chúng; mô phỏng tự mang thư viện, nhóm 3 đã làm vậy). Người soạn sách thật tự cài thư viện họ dùng. Đề xuất: đúng như vậy.

**Đạt được (nếu chọn theo đề xuất):**
1. **Hai file `*.sim.ts` mới** trong "Sách thử khối", bài mới **"3D và phân tử"** (thư mục `chapter-01/08-3d-molecules/`): (a) phân tử **nước** (H₂O) 3D, kéo chuột để xoay, nguyên tử tô màu theo quy ước (O đỏ, H trắng); (b) hình 3D **mặt phẳng hoặc mặt cong** dựng bằng `fastgeo`, kéo chuột để xoay (theo P1). Mỗi cái có `title`, `description`, chú thích.
2. **Dữ liệu phân tử viết thẳng trong file** (danh sách nguyên tử `.xyz`), không tải từ ngoài, không thêm loại file mới cho sách.
3. **Không đổi mã thư viện** nếu không cần: toàn bộ chạy trên cơ chế nhóm 3. Nếu có sửa mã thư viện thì tăng số gói và ghi `changelog.md`; nếu không thì giữ 0.29.0. `FORMAT_VERSION` giữ 11.
4. **Giới hạn bảo mật giữ nguyên:** khung `sandbox="allow-scripts"` và tiêu đề `Content-Security-Policy` không đổi. Ví dụ nào cần nới chúng thì **không làm**, AI báo bạn.
5. **Tài liệu:** `syntax.md` (mục `*.sim.ts`: ví dụ 3D và phân tử, lưu ý WebGL và giới hạn bảo mật, cách cài thư viện), `book-structure.md` nếu có thư mục mới, `changelog.md` nếu có đổi mã.

**Chưa có (và không làm ở nhóm này):** công thức cấu tạo 2D (SMILES); đọc file `.pdb`, `.sdf` từ thư mục sách (dữ liệu viết thẳng trong file); phân tử lớn (protein); 3D đổi màu theo chủ đề; thẻ riêng cho 3D hoặc phân tử; đưa thư viện ngoài vào `dependencies` của `mdx-books`.

**Kiểm bằng cách nào (đáp án độc lập):**
- Test gom: hai ví dụ gom được, mỗi file HTML qua kiểm tự đủ và dưới 2 MB (AI ghi cỡ thật).
- Test dữ liệu: từ danh sách nguyên tử của nước, **tính góc H–O–H và độ dài O–H bằng mã độc lập** rồi so với số trong sách tham khảo: **O–H ≈ 0,957 Å, góc ≈ 104,5°** (sai số 0,5% và 0,5°). Dữ liệu nước dùng đúng các số này.
- Test 3D: điểm trên mặt dựng bằng `fastgeo` thỏa phương trình viết tay (ví dụ mặt `z = x + y`).
- Mở từng mô phỏng bằng trình duyệt của ứng dụng; nếu WebGL không chạy trong đó thì AI **ghi rõ chưa xem được hình** và bạn tự xem; không ghi "đã thấy" khi chưa thấy.
- `test:host` dò thêm mô phỏng mới (khách 403, người mua 200 kèm tiêu đề bảo mật).

**Chủ dự án tự kiểm** (lệnh và địa chỉ do AI ghi trong báo cáo):

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Web xem trước, "Sách thử khối", bài "3D và phân tử", phân tử nước | Một nguyên tử đỏ (O) nối hai nguyên tử trắng (H) thành hình chữ V; kéo chuột thì xoay |
| 2 | Hình 3D dựng bằng `fastgeo` (nếu chọn A của P1) | Mặt 3D; kéo chuột thì xoay |
| 3 | Xem mã nguồn trang, tìm `iframe` | Vẫn `sandbox="allow-scripts"`, không `allow-same-origin` |
| 4 | Mở thẳng địa chỉ từng mô phỏng (AI nêu), mở bảng điều khiển trình duyệt | Chạy được; **không có dòng lỗi vi phạm bảo mật nào** ngoài việc đã dự kiến (AI nêu) |
| 5 | Đăng lên thư mục tạm; "Khách chưa mua", rồi "Người đã mua" mở bài có hai mô phỏng | Khách: màn hình khóa, địa chỉ mô phỏng 403; người mua: chạy |
| 6 | Tắt JavaScript, mở bài | Vẫn thấy mô tả bằng chữ và chú thích |
| 7 | Xem cỡ file hai mô phỏng (AI nêu lệnh) | Mỗi file dưới 2 MB |
| 8 | `npm run test:host` | Có thêm các bước dò, cuối cùng ĐẠT |
| 9 | `npm run check` | Kiểm kiểu, test, build đều đạt |

**Không kiểm được trong nhóm này:** hình 3D có thể không hiện trong trình duyệt của ứng dụng Claude (WebGL); Firefox, Safari; điện thoại thật; `@fastgraph/core`, `faststats-js` (chưa có ví dụ cần chúng); web dùng thư viện thật của bạn; Supabase thật.

### M6.1: gắn mdx-books vào web bán sách FastDocs (chủ dự án duyệt ngày 02/12/2026; **Đạt ngày 02/12/2026**; thay đề xuất "M6: web bán sách dự án mới" cũ)

Chủ dự án đổi hướng (02/12/2026): **không làm web mới**; dùng web bán sách đã có ở `D:\Docs Business\Web Docs\fastdocs` (Next.js 15, giao diện "Editorial Spark", dữ liệu giả `.local-data/db.json`, thanh chuyển vai khách/người mua/quản trị), **chưa dùng Supabase**, tạm dùng **sách mẫu của dự án này**. Chủ dự án đã duyệt hướng "cách A": gắn **thư viện mdx-books thật** vào FastDocs, nơi lưu sách là **thư mục trên máy**.

**Ngoại lệ phạm vi (chủ dự án duyệt 02/12/2026):** AI được sửa file trong `D:\Docs Business\Web Docs\fastdocs`, **chỉ** cho việc gắn mdx-books này. Trong thư mục đó áp dụng thêm `AGENTS.md` và quy trình của FastDocs (kế hoạch, tiến độ của họ). Dự án mdx-book vẫn chỉ sửa khi thư viện thiếu hoặc lỗi.

#### Quyết định (cần duyệt)

- **V1. Cách nối:** FastDocs cài `mdx-books` từ file `.tgz` (`npm run pack:lib`), gọi `createReaderGate({ store: localStore(...), canRead })`. Các lớp tự viết của FastDocs về nội dung (`content-source`, `search`, `MockLessonRenderer`, manifest 3 tầng) **được thay** ở những trang đọc; phần mua bán, giỏ hàng, thiết bị, quản trị của FastDocs **giữ nguyên**.
- **V2. Sách:** 5 sách mẫu (`derivative`, `derivative-showcase`, `calculus-intro`, `block-samples`, `calculus-models`) được **đăng** bằng `npm run book:publish` vào thư mục `.published/` của FastDocs (nằm ngoài git của FastDocs). Mỗi cuốn thêm vào `db.json` với `slug` = mã sách để cửa hàng hiện được. Sách cũ `ly-thuyet-do-thi-olympic` giữ để so sánh, chưa xóa.
- **V3. Quyền đọc:** hàm `canRead` đọc quyền sở hữu sách có sẵn của FastDocs (người mua, quản trị, thiết bị hợp lệ). Bài `free` ai cũng đọc. **Một chỗ duy nhất** quyết quyền.
- **V4. Giao diện:** trình đọc dùng thành phần của mdx-books và theme `classic`, đặt trong khung trang đọc của FastDocs (thanh trên, chế độ giấy/sepia/đêm nếu ghép được). Nếu theme `classic` và "Editorial Spark" đụng nhau, **ưu tiên không làm hỏng giao diện cửa hàng**; chỗ chưa khớp ghi lại, không sửa dở.

#### Đạt được

1. FastDocs cài `mdx-books` 0.29.0 từ `.tgz` (`vendor/`), `npm run build` của FastDocs chạy được.
2. Cấu hình bằng biến môi trường (`BOOKS_STORE=./.published`), có ví dụ trong `.env.example`; không khóa bí mật nào vào git.
3. 5 sách mẫu hiện ở cửa hàng và mở được ở trang đọc `/read/<sách>/<bài>`: nội dung, công thức, hình, mô phỏng, âm thanh của mdx-books.
4. Mọi đường lấy nội dung (bài, ảnh, mô phỏng, âm thanh, tìm kiếm) đi qua `createReaderGate`; không đường nào đọc thẳng thư mục.
5. Chuyển vai bằng `MockRoleSwitcher`: **khách** chỉ đọc bài `free`, bài khóa ra màn hình khóa; **người mua** đọc cả cuốn đã mua; **quản trị** đọc tất cả.
6. Tài liệu: hướng dẫn chạy ghi trong `docs` của FastDocs và `docs/technical/host-guide.md` ghi thêm trường hợp này.

#### Chưa có (không làm ở M6.1)

Supabase thật, thanh toán thật, đưa lên mạng (Vercel), đổi giao diện cửa hàng, xóa sách cũ, thêm sách mới, thiết lập tài khoản thật.

#### Kiểm bằng cách nào

- Test của FastDocs: khách gọi bài khóa nhận khóa; HTML và dữ liệu trang không chứa chữ nào của bài khóa; ảnh, mô phỏng, âm thanh của bài khóa trả 403; tìm kiếm của khách không lộ bài khóa; người mua đọc được; thư mục sách lạ báo không có.
- `npm run typecheck`, `npm test`, `npm run build` của FastDocs và `npm run check` của mdx-book đều đạt.
- AI chạy web thật và dò bằng HTTP, rồi mở bằng trình duyệt để xem.

#### Chủ dự án tự kiểm (lệnh do AI ghi ở báo cáo cuối bước)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Chạy FastDocs (`npm run dev` ở thư mục fastdocs), mở địa chỉ AI nêu | Cửa hàng hiện 5 sách mẫu cùng sách cũ |
| 2 | Chọn vai **khách**, mở một bài `free` | Đọc được, có công thức, hình |
| 3 | Vai khách, mở bài khóa | Màn hình khóa, xem mã nguồn trang không thấy nội dung bài |
| 4 | Vai **người mua** sách đã mua, mở bài khóa | Đọc được, mô phỏng chạy |
| 5 | Vai khách, mở trực tiếp địa chỉ ảnh hoặc mô phỏng của bài khóa | Báo không được phép (403) |
| 6 | Tìm từ chỉ có trong bài khóa (vai khách) | Không lộ nội dung bài khóa |
| 7 | `npm run typecheck`, `npm test`, `npm run build` ở fastdocs | Đều đạt |

#### Không kiểm được

Supabase thật, thanh toán thật, điện thoại thật, Firefox/Safari, đưa lên mạng.

#### Rủi ro đã biết

Hai bộ giao diện (FastDocs và `classic`) có thể đụng kiểu chữ hoặc biến màu; FastDocs dùng Next 15, mdx-books đã thử với Next 16 (ghép được hay không sẽ biết ở bước 1); FastDocs có luồng thiết bị riêng, `canRead` phải khớp luồng này mà không làm hỏng nó.

### M6.2: nối tiến độ đọc cho sách đã đăng ở FastDocs (chủ dự án duyệt 02/12/2026, cả P4; **Đạt ngày 02/12/2026**)

Mốc nhỏ sau M6.1 (ngoại lệ sửa `fastdocs` ở `AGENTS.md` mục 1 vẫn áp dụng). Hiện bài đọc của sách đã đăng **không lưu tiến độ**: thư viện đã có nút "Đánh dấu đã học" (`LessonDone`) và cho web thay nơi lưu bằng `ProgressProvider`, FastDocs đã có bảng `readingProgress` (có sẵn danh sách `completedLessons`), nhưng hai bên chưa nối.

#### Quyết định (cần duyệt)

- **P1. Cách đánh dấu: người đọc tự bấm "Đánh dấu đã học" ở cuối bài** (cách của thư viện), **không** đoán theo việc cuộn trang. Hậu quả: chính xác, nhưng người đọc phải bấm. Sách cũ `ly-thuyet-do-thi-olympic` **giữ nguyên** cách cũ (theo phần trăm cuộn).
- **P2. Nơi lưu:** người **đã đăng nhập** (có thiết bị hợp lệ): lưu ở máy chủ vào `readingProgress` của FastDocs, nên đổi máy vẫn còn. **Khách:** lưu trong trình duyệt (cách mặc định của thư viện), đổi máy hoặc xóa dữ liệu trình duyệt thì mất; đây là hành vi đã ghi rõ của thư viện.
- **P3. Thêm một hàm vào `AppRepository` của FastDocs** (`setLessonCompleted`: ghi hoặc **bỏ** dấu đã học cho một bài). Lý do: hàm `saveReadingProgress` hiện có chỉ **thêm** bài vào danh sách, không bỏ được, mà nút của thư viện cho bấm lại để bỏ dấu. Hàm mới viết cho bản máy (`LocalJsonRepository`) và bản Supabase (`SupabaseRepository`, **chưa kiểm được với Supabase thật**).
- **P4. Hiện dấu ✓ cạnh bài đã học trong mục lục của phòng đọc và dòng "Đã học x/y bài".** Muốn vậy thư viện cần **xuất thêm hai thành phần có sẵn** (`DoneMark`, `DoneCount`) ra `mdx-books/reader`: thay đổi nhỏ ở API công khai, nên tăng bản lên **0.30.0**, ghi `changelog.md`, đóng gói lại `.tgz` cho FastDocs. **Nếu bạn không muốn đổi thư viện**, bỏ P4: chỉ có nút ở cuối bài, chưa có dấu ✓ trong mục lục. (Đề xuất: làm P4.)

#### Đạt được

1. Cuối mỗi bài **chính** của sách đã đăng (không phải trang phụ đầu, cuối sách) có nút "Đánh dấu đã học"; bấm thì hiện "✓ Đã học", bấm lại thì bỏ dấu.
2. Đã đăng nhập: dấu được lưu ở máy chủ; tải lại trang, đổi trình duyệt hay đổi thiết bị (đăng nhập cùng tài khoản) vẫn thấy. Khách: dấu lưu trong trình duyệt.
3. Đường lưu mới (`/api/mdx/progress`) bắt buộc đăng nhập và thiết bị hợp lệ; **chỉ nhận bài có trong sách và người đó đọc được** (bài khóa chưa mua thì từ chối, không ghi); không nhận mã sách hay bài lạ.
4. (Nếu duyệt P4) Mục lục trong phòng đọc có ✓ cạnh bài đã học và "Đã học x/y bài".
5. Sách cũ không đổi hành vi; mọi test cũ vẫn đạt.

#### Chưa có (không làm ở M6.2)

Gộp dấu của khách vào tài khoản khi đăng nhập; "Đọc tiếp" ở trang sách và tab "Đang đọc" của `/library`; thống kê tiến độ cho admin; Supabase thật; điểm bài tập.

#### Kiểm bằng cách nào

- Test của FastDocs: `setLessonCompleted` ghi và bỏ dấu đúng, không đè dấu của sách khác hay người khác, ghi hai lần không trùng; đường `/api/mdx/progress`: khách 401, bài khóa chưa mua 403, bài không có trong sách 404, hợp lệ 200.
- `typecheck`, `test`, `test:style`, `build` của FastDocs đạt; nếu làm P4, `npm run check` của mdx-book và test xuất đúng hai thành phần cũng đạt.
- AI chạy web thật, dò HTTP theo vai, mở trình duyệt xem nút và dấu ✓.

#### Chủ dự án tự kiểm (lệnh ghi ở báo cáo cuối bước; chạy FastDocs ở cổng 3100 như lần trước)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Vai **Học viên**, mở `/read/calculus-intro/limit-idea`, kéo xuống cuối bài | Nút "Đánh dấu đã học" |
| 2 | Bấm nút, rồi tải lại trang (F5) | Vẫn "✓ Đã học" |
| 3 | Bấm lại nút | Về "Đánh dấu đã học"; F5 vẫn thế |
| 4 | Đánh dấu một bài, mở **Mục lục** (nếu duyệt P4) | ✓ cạnh bài đó và "Đã học 1/n bài" |
| 5 | Chuyển Admin rồi lại Học viên | Dấu của Học viên vẫn còn, Admin không thấy dấu của Học viên |
| 6 | Vai **Khách**, mở bài miễn phí `/read/calculus-models/limit-idea`, đánh dấu, F5 | Vẫn đánh dấu (lưu trong trình duyệt) |
| 7 | `npm run typecheck`, `npm test`, `npm run build` ở fastdocs | Đều đạt |

#### Không kiểm được

Supabase thật (hàm mới ở `SupabaseRepository` chưa chạy thử), điện thoại thật, Firefox/Safari.

### M6.3: "Đọc tiếp" ở trang sách FastDocs (chủ dự án duyệt 02/12/2026, cả R1; **Đạt ngày 03/12/2026**)

Mốc nhỏ sau M6.2 (ngoại lệ sửa `fastdocs` ở `AGENTS.md` mục 1 vẫn áp dụng). Hiện trang sách `/books/<sách>` chỉ có nút "Đọc thử Chương 1 miễn phí", không biết bạn đã học đến đâu. Thư viện đã có sẵn thành phần `StartReading` (hiện "Bắt đầu đọc" hoặc "Đọc tiếp" theo dấu đã học của M6.2) nhưng chưa xuất ra cho web dùng.

#### Quyết định (cần duyệt)

- **R1. Thư viện xuất thêm `StartReading` ra `mdx-books/reader`, gói lên 0.31.0** (thay đổi nhỏ, không phá vỡ; cùng kiểu với bản 0.30.0 ở M6.2; ghi `changelog.md`, đóng gói lại `.tgz`). Lợi: dùng đúng quy tắc của thư viện (bài chưa học đầu tiên theo thứ tự đọc), không viết lại ở FastDocs. **Nếu không muốn đổi thư viện nữa**, FastDocs tự viết một hàm ngắn tương đương (sao chép logic, dễ lệch về sau). Đề xuất: R1.
- **R2. "Đọc tiếp" chỉ tính các bài chính (trong chương) mà người xem đọc được**, theo thứ tự sách. Bài khóa người đó chưa mua không đưa vào, nên nút không bao giờ dẫn tới màn hình khóa. Trang phụ (lời nói đầu, phụ lục) không tính, giống nút "Đã học" của M6.2.
- **R3. Chữ trên nút:** chưa học bài nào (hoặc đã học hết): "Bắt đầu đọc" nếu người xem có quyền cả cuốn, "Đọc thử miễn phí" nếu chỉ đọc được bài miễn phí. Đã học một phần: "Đọc tiếp: <tên bài chưa học đầu tiên>". Nút **thay** nút "Đọc thử Chương 1 miễn phí" cho sách đã đăng bằng mdx-books; sách cũ giữ nút cũ.
- **R4. Dấu đã học lấy từ M6.2:** người đã đăng nhập từ máy chủ, khách từ trình duyệt (khách đổi máy thì mất, như đã ghi).

#### Đạt được

1. Trang `/books/<sách đã đăng>` có nút đọc theo R2 và R3.
2. Học viên đã đánh dấu bài 1: nút ghi "Đọc tiếp: <bài 2>" và bấm vào đúng bài 2.
3. Chưa đánh dấu gì: "Bắt đầu đọc" (có quyền cả cuốn) hoặc "Đọc thử miễn phí" (khách, hoặc chưa mua), dẫn tới bài đọc được đầu tiên.
4. Người chưa mua không bao giờ được dẫn tới bài khóa; mã máy chủ không gửi nội dung bài khóa xuống trang sách (chỉ tên bài, vốn đã công khai).
5. Sách cũ giữ nguyên; mọi test cũ vẫn đạt.

#### Chưa có (không làm ở M6.3)

"Đọc tiếp" ở tab "Đang đọc" của `/library` và trang chủ; nhớ vị trí cuộn trong bài; gộp dấu của khách khi đăng nhập.

#### Kiểm bằng cách nào

- Test của FastDocs: hàm chọn danh sách bài đọc được (khách, chưa mua, đã mua, bài khóa bị loại, trang phụ bị loại, thứ tự theo sách); test của mdx-book cho phần xuất `StartReading`.
- `typecheck`, `test`, `test:style`, `build` của FastDocs và `npm run check` của mdx-book đạt.
- AI chạy web thật, dò HTML trang sách theo vai, mở trình duyệt xem nút.

#### Chủ dự án tự kiểm (FastDocs ở cổng 3100 như trước)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Vai **Học viên**, mở `/books/calculus-intro` (chưa đánh dấu bài nào) | Nút "Bắt đầu đọc" |
| 2 | Bấm nút, đánh dấu bài đầu "Đã học", quay lại `/books/calculus-intro` | Nút "Đọc tiếp: <tên bài 2>"; bấm vào đúng bài 2 |
| 3 | Đánh dấu nốt bài 2, quay lại trang sách | "Bắt đầu đọc" (đã học hết các bài chính) |
| 4 | Vai **Khách**, mở `/books/calculus-models` | "Đọc thử miễn phí", bấm vào một bài miễn phí |
| 5 | Vai Khách, đánh dấu hết bài miễn phí của chương 1, quay lại trang sách | Nút "Đọc tiếp" **không** dẫn tới bài khóa (nếu còn bài miễn phí thì tới bài đó, hết thì "Đọc thử miễn phí") |
| 6 | Mở `/books/ly-thuyet-do-thi-olympic` (sách cũ) | Vẫn nút cũ "Đọc thử Chương 1 miễn phí →" |
| 7 | `npm run typecheck`, `npm test`, `npm run build` ở fastdocs | Đều đạt |

#### Không kiểm được

Điện thoại thật, Firefox/Safari, Supabase thật.

### M6.4: gộp dấu "đã học" của khách vào tài khoản khi đăng nhập (chủ dự án yêu cầu và duyệt 03/12/2026, G1 chọn **cách A, gộp tự động**; **Đạt ngày 03/12/2026**)

Mốc nhỏ sau M6.3 (ngoại lệ sửa `fastdocs` ở `AGENTS.md` mục 1 vẫn áp dụng). Hiện khách đánh dấu "đã học" thì dấu nằm trong trình duyệt; đăng nhập xong, tài khoản không thấy dấu đó. Chỉ sửa FastDocs: **không đổi thư viện**, không đổi cú pháp, không thêm thư viện ngoài, không thêm hàm vào `AppRepository`.

#### Quyết định (duyệt 03/12/2026, G1 chọn A)

- **G1. Gộp khi nào:**
  - **A (đề xuất): tự động, không hỏi.** Người đã đăng nhập mở trang sách hoặc một bài của một cuốn thì dấu khách của **cuốn đó** trong trình duyệt được chuyển vào tài khoản, thấy ngay không cần F5. Hậu quả: không phải bấm gì; nhưng trên **máy dùng chung**, ai đăng nhập đầu tiên sẽ nhận các dấu mà khách trước đó để lại (chỉ là dấu "đã học", không phải quyền đọc hay thông tin cá nhân).
  - **B: hỏi trước.** Hiện một dòng "Có N bài đã đánh dấu khi chưa đăng nhập. Đưa vào tài khoản?" với nút Đồng ý và Bỏ qua. Hậu quả: tránh nhận nhầm trên máy dùng chung; thêm giao diện, người đọc phải bấm, phải nhớ lựa chọn "Bỏ qua".
- **G2. Chỉ cộng thêm:** dấu của khách được **gộp vào** dấu sẵn có của tài khoản, không bao giờ xóa dấu của tài khoản.
- **G3. Sau khi gộp thành công thì xóa dấu đó khỏi trình duyệt**, để không chảy sang tài khoản đăng nhập sau. Hậu quả: đăng xuất xong, khách trên máy đó không còn thấy các dấu đã chuyển (chúng nằm trong tài khoản). Gộp **thất bại** (mất mạng, lỗi máy chủ) thì giữ nguyên trong trình duyệt, lần sau thử lại.
- **G4. Máy chủ kiểm từng bài như khi bấm nút:** bắt buộc đăng nhập và thiết bị hợp lệ; chỉ nhận bài có trong sách và tài khoản đó đọc được. Bài lạ hoặc bài khóa bị bỏ qua, **không ghi**, và vẫn nằm trong trình duyệt.

#### Đạt được

1. Khách đánh dấu bài miễn phí, đăng nhập Học viên, mở lại bài hoặc trang sách: dấu có trong tài khoản (✓ ở mục lục, "Đã học x/y", nút "Đọc tiếp").
2. Dấu sẵn có của tài khoản còn nguyên; gộp lại không tạo bài trùng.
3. Dấu đã gộp không còn trong trình duyệt; tài khoản đăng nhập sau không nhận được.
4. Sách cũ không đổi hành vi; mọi test cũ vẫn đạt.

#### Chưa có (không làm ở M6.4)

Gộp ngay lúc bấm đăng nhập cho mọi cuốn (cuốn chưa mở lại thì dấu chờ trong trình duyệt đến khi mở); gộp tiến độ theo phần trăm cuộn của sách cũ (`fd_trial_...`); tab "Đang đọc"; thống kê cho admin.

#### Kiểm bằng cách nào

- Test của FastDocs: gộp đúng phần chung, giữ dấu cũ, không trùng; bài lạ và bài khóa bị bỏ qua; gộp lỗi thì dấu trong trình duyệt còn nguyên; khách gọi đường gộp nhận 401.
- `typecheck`, `test`, `test:style`, `build` của FastDocs đạt.
- AI chạy web thật, dò HTTP theo vai, mở trình duyệt làm đúng chuỗi khách → đăng nhập.

#### Chủ dự án tự kiểm (FastDocs ở cổng 3100; bảng viết theo cách A)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Vai **Khách**, mở `/read/calculus-intro/limit-idea`, bấm "Đánh dấu đã học" (nếu Học viên đã có dấu bài này thì bỏ dấu trước) | "✓ Đã học" |
| 2 | Chuyển vai **Học viên**, mở `/books/calculus-intro` | Nút "Đọc tiếp: <tên bài 2>", không cần F5 |
| 3 | Mở bài 1, mở **Mục lục** | ✓ cạnh bài 1, "Đã học 1/2 bài" |
| 4 | Chuyển vai **Khách**, mở lại bài 1 | "Đánh dấu đã học" (dấu đã chuyển vào tài khoản) |
| 5 | Chuyển vai **Admin**, mở bài 1 | Không có dấu của khách hay của Học viên |
| 6 | Vai Học viên, bỏ dấu bài 1, F5 | Vẫn bỏ (dấu cũ trong trình duyệt không "sống lại") |
| 7 | `npm run typecheck`, `npm test`, `npm run build` ở fastdocs | Đều đạt |

#### Không kiểm được

Điện thoại thật, Firefox/Safari, Supabase thật, đăng nhập thật (chỉ vai giả lập).

### M6: xem tổng thể (chủ dự án duyệt 03/12/2026, N1 chọn **cách A**; đã làm; kết quả ở [bản đánh giá](../reviews/2026-12-03-m6-overall.md))

**Kết quả: mốc M6 đóng ngày 03/12/2026** theo cách A, sau khi F1, F2 đạt; F3 đến F6 để sau. Chủ dự án không báo riêng kết quả từng dòng trong bảng tự kiểm của bước xem tổng thể. **Chưa được chứng minh:** đăng nhập thật, Supabase thật, thanh toán thật, điện thoại thật, Firefox, Safari; **F5 phải xử lý trước khi mở thanh toán thật.**

M6.1 đến M6.4 đã Đạt. Bước này **rà lại cả mốc** theo điều kiện ở bảng lộ trình: **đăng nhập, mua (cấp quyền bằng tay), đọc, không lộ bài khóa**. Chỉ kiểm và ghi nhận, **không thêm tính năng, không sửa mã**.

#### Quyết định (duyệt 03/12/2026, N1 chọn A)

- **N1. Đóng M6 ở mức nào:** FastDocs đang chạy dữ liệu giả trên máy, "đăng nhập" là thanh chuyển vai, sách lấy từ thư mục `.published/`.
  - **A (đề xuất): xem và đóng M6 ở mức này.** Được: chốt phần đã làm được ngay. Mất: đăng nhập thật và Supabase thật **chưa được chứng minh**; chúng được ghi thành việc theo dõi, phải kiểm trước khi bán thật.
  - **B: giữ M6 mở đến khi có Supabase thật.** Được: đóng mốc là chắc hơn. Mất: mốc treo vô thời hạn, và cần bạn tạo tài khoản, dự án Supabase.

#### Việc AI làm

1. **Đi trọn luồng mua** với một cuốn Học viên chưa có (`calculus-models`): Học viên mở bài khóa (bị khóa), đặt mua, báo đã chuyển khoản (**chỉ giả, không có tiền thật**), Admin duyệt, Học viên đọc được bài khóa và thấy sách trong "Tủ sách", Admin thu hồi quyền, bài khóa lại. Luồng này **chưa được thử** với sách đăng bằng mdx-books.
2. **Dò lộ bài khóa** với vai khách và người chưa mua, qua mọi đường: trang bài (cả HTML và dữ liệu trang), ảnh, mô phỏng, âm thanh, tìm kiếm, tiến độ đọc, trang sách, tủ sách, và các đường cũ của FastDocs. Câu chữ bí mật dùng để dò lấy **từ file nguồn trong `books/`**, không lấy từ kết quả của web.
3. **Mở các trang chính** (trang chủ, danh sách sách, trang sách, phòng đọc, tủ sách, thanh toán, trang quản trị đơn và quyền) ở khung điện thoại, máy tính bảng, máy tính.
4. **Chạy kiểm tra** `typecheck`, `test`, `test:style`, `build` của FastDocs và `npm run check` của mdx-book; thử thêm bản build (`next start`), phần nào vai giả lập không dùng được ở bản build thì ghi lại.
5. **Gộp các mục "chưa kiểm"** của M6.1 đến M6.4 thành một danh sách, gồm việc xem khung mô phỏng trong trang bài.
6. Lưu kết quả thành bản đánh giá `docs/reviews/2026-12-03-m6-overall.md`, mỗi chỗ chưa đạt có mã F1, F2...

**Chỗ lỗi hoặc chưa đẹp thì ghi và báo, chưa sửa**; bạn quyết sửa gì trước khi đóng mốc. Nếu thấy **lộ bài khóa** thì báo ngay, không đợi hết bước.

**An toàn dữ liệu:** AI sao lưu `.local-data/db.json` trước khi thử và trả lại như cũ sau khi thử. Nếu thấy FastDocs có cấu hình khóa dịch vụ thật (Telegram, Supabase) thì dừng và hỏi, để không gửi gì ra ngoài.

#### Đạt được

Một bản đánh giá trả lời cho từng điều kiện của M6: đạt hay chưa, bằng chứng là gì, còn gì chưa kiểm; kèm khuyến nghị đóng mốc hay sửa trước.

#### Chưa có (không làm ở bước này)

Sửa mã, tính năng mới, thanh toán thật, Supabase thật, đăng nhập thật, đưa lên mạng.

#### Chủ dự án tự kiểm (FastDocs ở cổng 3100; không chuyển tiền thật)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Vai **Học viên**, mở `/books/calculus-models`, mở một bài khóa | Màn hình khóa |
| 2 | Ở trang sách bấm "Mua ngay", ở trang thanh toán bấm "Tôi đã chuyển khoản" rồi xác nhận | Đơn ghi nhận đã báo chuyển khoản |
| 3 | Vai **Admin**, vào `/admin/orders`, bấm "Duyệt & Mở sách" rồi xác nhận | Đơn chuyển sang đã duyệt |
| 4 | Vai **Học viên**, mở lại bài khóa và `/library` | Đọc được bài; sách có trong tủ sách |
| 5 | Vai **Admin**, vào `/admin/entitlements`, bấm "Thu hồi quyền" của cuốn vừa mua; vai Học viên mở lại bài | Màn hình khóa trở lại |
| 6 | Vai **Học viên**, mở một bài có mô phỏng của cuốn đang có quyền, bằng Chrome hoặc Edge của bạn | Khung mô phỏng hiện và thao tác được |
| 7 | Đọc bản đánh giá | Chọn mã nào sửa trước khi đóng mốc, mã nào để sau |

Nếu bước nào trong bảng không làm được vì web lỗi, đó là một phát hiện, ghi vào bản đánh giá.

#### Không kiểm được

Điện thoại thật, Firefox/Safari, Supabase thật, đăng nhập thật, thanh toán thật, tải nhiều người cùng lúc.

**Trước khi đóng mốc (chủ dự án duyệt 03/12/2026):** sửa F1, F2 theo [kế hoạch ở bản đánh giá](../reviews/2026-12-03-m6-overall.md); **đã đạt ngày 03/12/2026**.

**Đóng mốc M6** chỉ khi chủ dự án xác nhận: **đã xác nhận 03/12/2026.**

### M7: theme `modern` (viết tiêu chí và **duyệt theo đề xuất** ngày 03/12/2026: T1-B, T2-A, T3 đồng ý)

Việc đầu tiên lấy từ dòng "Về sau". `modern` là bộ giao diện thứ hai cho nội dung sách, bên cạnh `classic`. `classic` không đổi.

**Một điều đã thấy khi viết tiêu chí:** mục 3.6 nói mẫu cũ nằm ở dự án cũ; trên máy này AI **không thấy** các thư mục cũ ghi trong `AGENTS.md` (`D:\0. Web Development`, `D:\1. mdx-books`). Vì vậy chưa có mẫu `hien-dai` để chép.

#### Quyết định (đã chốt: T1-B, T2-A, T3 đồng ý thêm hai phông)

- **T1. Mẫu thiết kế lấy từ đâu:**
  - **A: bạn đưa bản cũ `hien-dai`** (thư mục hoặc file CSS, AI chỉ đọc rồi chép vào dự án). Được: giữ đúng giao diện bạn đã quen. Mất: cần bạn tìm lại file.
  - **B (đề xuất nếu bạn không còn bản cũ): AI thiết kế mới,** dựng 3 phương án đặt cạnh nhau để bạn chọn. Được: bắt đầu ngay, thấy sớm. Mất: không giống bản cũ.
- **T2. Ai chọn giao diện:**
  - **A (đề xuất): sách chọn,** bằng dòng `theme: modern` trong `book.yaml` (trường này đã có, hiện chỉ nhận `classic`). Được: người soạn quyết một lần. Mất: dữ liệu sách đã đăng hiện **không ghi theme**, nên phải thêm trường và tăng phiên bản định dạng; sách muốn dùng `modern` phải đăng lại.
  - **B: người đọc chọn,** như chọn Giấy, Sepia, Đêm. Được: không đổi định dạng. Mất: người soạn không quyết được; mọi cuốn phải đẹp ở cả hai giao diện.
- **T3. Thêm phông (thư viện ngoài, cần duyệt):** `@fontsource/be-vietnam-pro` và `@fontsource/inter` (giấy phép OFL, có tiếng Việt, đi kèm gói, không tải từ dịch vụ ngoài). Ở nhóm 1 chỉ là công cụ phát triển; nhóm 2 mới đưa phông được chọn vào gói. Không đồng ý thì dùng phông có sẵn của máy: không thêm gì, nhưng mỗi máy hiện một khác.

#### Chia nhóm

| Nhóm | Nội dung | Đạt khi |
|---|---|---|
| 1. Chọn hướng nhìn | Trang xem trước đặt 3 phương án cạnh nhau trên một bài thật | Bạn chọn một phương án |
| 2. Nền | `theme: modern` dùng được (theo T2); phông, ba chế độ màu, bố cục, đầu bài | Một bài mở bằng `modern` |
| 3. Khối | Mọi loại khối, bài tập, lời giải | Mọi khối của `calculus-models` có kiểu |
| 4. Đi lại và trang sách | Thanh đi lại, mục lục, tìm kiếm, tùy chọn đọc, trang sách, trang phụ, khối tương tác | Đọc trọn một cuốn bằng `modern` |
| 5. Xem tổng thể | Đánh giá, sửa nếu bạn duyệt, đóng mốc | Bạn duyệt |

Mỗi nhóm từ 2 trở đi có tiêu chí riêng, duyệt trước khi làm. Gắn `modern` vào FastDocs **không** nằm trong mốc này.

#### Nhóm 1: chọn hướng nhìn (viết theo T1-B)

**Việc AI làm:** một trang trong web xem trước hiện **cùng một bài** của `calculus-models` theo 3 phương án, đổi qua lại được, có nút ba chế độ màu và khung điện thoại, máy tính bảng, máy tính:

| Phương án | Tinh thần |
|---|---|
| M-A "Phẳng" | Chữ không chân, nền trơn, khối phân biệt bằng vạch màu và khoảng trắng |
| M-B "Thẻ" | Chữ không chân, mỗi khối là một thẻ bo góc, nền nhạt |
| M-C "Tạp chí" | Tiêu đề lớn đậm, thân bài thoáng, màu nhấn mạnh |

Chỉ dựng kiểu cho phần đủ để so sánh: đầu bài, đoạn văn, tiêu đề mục, định nghĩa, định lý, ví dụ, công thức, hình. Khối còn lại hiện chưa có kiểu.

**Đạt được:** bạn mở một trang, so được 3 phương án và chọn một (hoặc ghép: "chữ của A, khối của B"). Lựa chọn ghi vào `docs/technical/ui-choices.md`.

**Chưa có:** `theme: modern` trong sách; thay đổi nào ở thư viện, cú pháp, định dạng dữ liệu; giao diện hoàn chỉnh.

**Kiểm bằng cách nào:** test độ tương phản chữ và nền của cả 3 phương án, cả 3 chế độ màu, tính theo công thức WCAG viết trong test (chữ thường từ 4,5:1); test chữ ký giao diện `classic` hiện có vẫn đạt; `npm run check` đạt; AI mở trang bằng trình duyệt ở 3 cỡ.

#### Chủ dự án tự kiểm (nhóm 1)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run dev` ở mdx-book, mở địa chỉ AI nêu | Một bài thật, ba nút chọn phương án M-A, M-B, M-C |
| 2 | Bấm lần lượt ba phương án | Cùng nội dung, giao diện khác rõ; chữ tiếng Việt đủ dấu |
| 3 | Ở mỗi phương án bấm ba chế độ màu | Chữ đọc rõ trên mọi nền |
| 4 | Đổi khung điện thoại, máy tính bảng, máy tính | Không cuộn ngang cả trang, không chữ đè nhau |
| 5 | Mở cùng bài bằng đường đọc thường | `classic` y như trước |
| 6 | `npm run check` | Đạt |

**Không kiểm được:** điện thoại thật, Firefox, Safari, bản in.

#### Nhóm 1: kết quả

**Chủ dự án chọn M-A "Phẳng"** ngày 03/12/2026. Theo bảng chia nhóm ("Đạt khi: bạn chọn một phương án"), nhóm 1 **đạt**.

#### Nhóm 2: nền, `theme: modern` dùng được (viết 03/12/2026; **duyệt theo đề xuất ngày 03/12/2026: T4-A, T5-A**)

**Việc AI làm:**

1. `book.yaml` nhận `theme: modern` bên cạnh `classic`; giá trị khác thì báo lỗi.
2. Thư viện có thêm `mdx-books/themes/modern.css`; trình đọc tự áp đúng theme mà cuốn sách khai.
3. Theme `modern` theo M-A: phông Inter (mã dùng Source Code Pro như `classic`), ba chế độ Giấy, Sepia, Đêm, bốn cỡ chữ (16, 18, 21, 24; "Vừa" là 18), cột đọc, ghi chú ra lề khi vùng đọc rộng (như `classic`), đầu bài, đoạn văn, tiêu đề, công thức, và bốn kiểu đã chọn (định nghĩa, định lý, ví dụ, hình).
4. Đầu bài **đầu chương** là chi tiết nổi bật chưa xem ở nhóm 1: AI dựng 2 phương án đặt cạnh nhau, tạm dùng một, bạn chọn sau.
5. `@fontsource/inter` chuyển thành thư viện đi kèm gói. Gỡ `@fontsource/be-vietnam-pro`, trang nháp `/theme-drafts` và test của nó (vẫn còn trong lịch sử git).
6. Web xem trước có nút "Giao diện: theo sách, classic, modern" để thử một cuốn bất kỳ mà không sửa sách.

##### Quyết định (đã chốt: T4-A, T5-A)

- **T4. Ghi theme vào dữ liệu sách đã đăng thế nào.** Khi viết T2, tôi ghi "phải tăng phiên bản định dạng". Xem lại [quy ước phiên bản](../technical/versioning.md): thêm một trường tùy chọn thì không phải tăng.
  - **A (đề xuất): thêm trường tùy chọn `theme`,** chỉ ghi khi sách khai `modern`; giữ định dạng 11. Được: dữ liệu sách `classic` không đổi; web đang dùng gói cũ vẫn đọc được. Mất: web dùng gói cũ sẽ hiện sách `modern` bằng `classic` mà không báo gì.
  - **B: tăng định dạng lên 12.** Được: web dùng gói cũ từ chối thẳng, không hiện sai giao diện. Mất: mọi sách đăng bằng gói mới đều bị gói cũ từ chối, kể cả sách `classic`; FastDocs phải nâng gói trước khi đăng lại bất cứ cuốn nào.
- **T5. Cuốn nào dùng `theme: modern` để kiểm.**
  - **A (đề xuất): tạo cuốn mẫu nhỏ `books/modern-sample`** (hai chương ngắn, có ghi chú, bốn khối đã có kiểu). Được: các cuốn `classic` không đổi; có sách thật cho test. Mất: thêm một cuốn trong `books/`.
  - **B: chuyển `calculus-models` sang `modern`.** Được: xem ngay trên cuốn đầy đủ. Mất: đến hết nhóm 4 cuốn này trông dở dang; không còn nó để so ở `classic`.

**Đạt được:** một cuốn khai `theme: modern` mở ra bằng giao diện M-A, đổi được màu và cỡ chữ; sách `classic` y như trước.

**Chưa có:** kiểu cho các khối còn lại, bài tập, lời giải (nhóm 3); thanh đi lại, mục lục, tìm kiếm, bảng tùy chọn đọc, trang sách, trang phụ, khối tương tác (nhóm 4; trong lúc đó chúng hiện dạng thô của trình duyệt nhưng bấm được); gắn vào FastDocs.

**Kiểm bằng cách nào:** test: trình biên dịch nhận `modern`, từ chối giá trị khác; dữ liệu sách `classic` không có trường mới; bản đăng và cổng đọc cho web biết theme của cuốn; độ tương phản của `modern.css` ở ba chế độ từ 4,5:1; không tải phông từ dịch vụ ngoài; gói đóng có đủ CSS và phông. `npm run check` và `npm run test:host` đạt. AI mở trang ở ba cỡ.

##### Chủ dự án tự kiểm (nhóm 2)

**Dòng 4 đã xong:** chủ dự án chọn đầu chương **phương án 1** "Dòng chữ" ngày 03/12/2026; trang so `/modern-opening` đã gỡ (còn trong lịch sử git).

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run dev`, mở cuốn mẫu `modern`, vào một bài | Giao diện M-A: chữ Inter, định nghĩa, định lý, ví dụ, hình như bản đã chọn |
| 2 | "Tùy chọn đọc": đổi ba màu, bốn cỡ chữ, rồi tải lại trang | Đổi ngay; tải lại vẫn giữ |
| 3 | Đổi khung điện thoại, máy tính bảng, máy tính, máy tính rộng | Không cuộn ngang cả trang; ở khung rộng ghi chú nằm ở lề |
| 4 | Mở trang so đầu chương `/modern-opening` | Hai phương án; bạn chọn một |
| 5 | Mở một cuốn `classic` | Y như trước |
| 6 | Dùng nút "Giao diện" đổi một cuốn bất kỳ sang `modern` rồi về "theo sách" | Giao diện đổi theo; file sách không bị sửa |
| 7 | `npm run check` | Đạt |

**Không kiểm được:** điện thoại thật, Firefox, Safari, bản in, FastDocs.

##### Nhóm 2: kết quả

Chủ dự án xác nhận **Đạt** ngày 03/12/2026.

#### Nhóm 3: khối, bài tập, lời giải (viết 03/12/2026; **duyệt theo đề xuất ngày 03/12/2026**)

**Việc AI làm:** tạo kiểu `modern` theo hướng M-A "Phẳng" (vạch màu, khoảng trắng, không đóng thẻ) cho mọi khối nội dung còn thiếu:

| Cụm | Khối |
|---|---|
| Kết quả toán | Bổ đề, hệ quả, chứng minh (đóng mở, dấu kết thúc) |
| Mở bài và tổng kết | Lời đề từ, đoạn dẫn nhập (rà lại), mục tiêu, tổng kết |
| Khối bổ trợ | Trực giác, ý tưởng chìa khóa, phân tích, lưu ý, nhận xét, cạm bẫy, trường hợp biên, phản ví dụ, dạng toán và phương pháp |
| Trình bày | Thuật toán từng bước, nhiều cách giải (tab) |
| Bài tập | Bài tập, gợi ý, lời giải, mở lần lượt |
| Chữ thường và dẫn chiếu | Danh sách, bảng, đoạn mã (gồm tô màu), chú thích, liên kết, dẫn chiếu và ô xem nhanh, tài liệu tham khảo |

**Hai chi tiết nổi bật chưa xem ở nhóm 1:** (1) cách phân biệt các khối bổ trợ; (2) khung của bài tập. Mỗi cái AI dựng 2 phương án đặt cạnh nhau trên một trang so, tạm dùng một, bạn chọn sau.

**Không đổi:** cú pháp soạn bài, định dạng dữ liệu (vẫn 11), giao diện `classic`, cách đóng mở gợi ý và lời giải. Không thêm thư viện. Gói tăng lên 0.31.2.

**Đạt được:** trong `calculus-models` và `block-samples` xem bằng `modern`, mọi khối nội dung, bài tập, lời giải đều có kiểu, đọc được ở ba màu và các cỡ khung.

**Chưa có:** thanh đi lại, mục lục, tìm kiếm, bảng tùy chọn đọc, trang sách, bố cục trang phụ, danh sách định lý, mô phỏng, âm thanh, video (nhóm 4); bản in; gắn vào FastDocs.

**Kiểm bằng cách nào:** test: danh sách khối chép từ [cú pháp](../authoring/syntax.md), khối nào cũng phải có kiểu trong CSS của `modern`; mọi cặp màu chữ và nền mới đạt tương phản từ 4,5:1 ở ba chế độ; CSS không gọi dịch vụ ngoài; test chữ ký giao diện `classic` vẫn đạt. `npm run check` và `npm run test:host` đạt. AI mở các bài của hai cuốn bằng trình duyệt ở cỡ điện thoại, máy tính bảng, máy tính, với cỡ chữ "Vừa" và "Rất lớn", và thử mở bài tập bằng bàn phím.

##### Chủ dự án tự kiểm (nhóm 3)

**Dòng 6 đã xong:** chủ dự án chọn **phương án 1** cho cả khối bổ trợ ("Dấu hình") và bài tập ("Kẻ trên dưới") ngày 03/12/2026; trang so `/modern-blocks` đã gỡ (còn trong lịch sử git).

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run dev`, mở `calculus-models`, chọn "Giao diện: modern", lật qua các bài | Khối nội dung nào cũng có kiểu M-A; không còn khối trông như chữ trơn chưa dàn |
| 2 | Làm như trên với `block-samples` | Mỗi loại khối nhận ra được bằng nhãn chữ |
| 3 | Ở một bài tập: mở lần lượt gợi ý, lời giải; đổi tab cách giải | Đúng thứ tự như ở `classic`; tab đang chọn thấy rõ |
| 4 | Đổi ba màu; đổi khung điện thoại đến máy tính rộng; chọn cỡ "Rất lớn" | Chữ đọc rõ; không cuộn ngang cả trang (bảng, mã dài cuộn trong khung riêng) |
| 5 | Bấm một dẫn chiếu | Ô xem nhanh theo kiểu `modern`, đóng được |
| 6 | Mở trang so `/modern-blocks` | Hai phương án cho khối bổ trợ, hai cho bài tập; bạn chọn |
| 7 | Chọn lại "Giao diện: classic" | Y như trước |
| 8 | `npm run check` | Đạt |

**Không kiểm được:** điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, FastDocs.

##### Nhóm 3: kết quả

Chủ dự án chọn phương án 1 cho khối bổ trợ và bài tập, và xác nhận **Đạt** ngày 03/12/2026.

#### Nhóm 4: đi lại, trang sách, khối tương tác (viết 03/12/2026; **duyệt theo đề xuất ngày 03/12/2026**)

**Việc AI làm:** tạo kiểu `modern` cho mọi phần còn lại mà trình đọc vẽ ra:

| Cụm | Phần |
|---|---|
| Đi lại | Đường về trang sách, hàng "Mục lục" và "Tùy chọn đọc", chuyển bài cuối trang, đánh dấu đã học, dấu ✓ và số bài đã học |
| Trang sách | Bìa (có ảnh và không có ảnh), tên, tác giả, mô tả, nút "Bắt đầu đọc / Đọc tiếp", mục lục mở sẵn, nhãn "Khóa" |
| Trang phụ | Đầu và cuối sách, danh sách định lý, ảnh trong bài và chỗ báo thiếu ảnh |
| Tìm kiếm | Ô tìm, kết quả, đoạn trích |
| Màn hình khóa | Bài trả phí khi người đọc chưa có quyền |
| Khối tương tác | Khung mô phỏng, âm thanh, video và lời thoại (hình bên trong mô phỏng giữ nguyên như mô phỏng tự vẽ) |

**Ba chi tiết nổi bật:** (1) trang sách; (2) thanh đi lại đầu và cuối bài; (3) màn hình khóa. Mỗi cái AI dựng 2 phương án đặt cạnh nhau trên một trang so, tạm dùng một, bạn chọn sau.

**Làm theo hai đợt, mỗi đợt xem được ngay:** đợt a (đi lại, tùy chọn đọc, tìm kiếm), đợt b (trang sách, trang phụ, màn hình khóa, khối tương tác). Bạn kiểm một lần sau cả hai đợt.

**Không đổi:** cú pháp soạn bài, định dạng dữ liệu (vẫn 11), giao diện `classic`, cách hoạt động và quyền đọc. Không thêm thư viện. Gói tăng lên 0.31.3.

**Đạt được:** đọc trọn `calculus-models` bằng `modern`, từ trang sách đến trang cuối, không còn phần nào ở dạng thô; sách `modern` đã đăng có tìm kiếm và màn hình khóa cùng giao diện.

**Chưa có:** mô phỏng đổi màu theo chế độ sáng, tối; bản in; gắn `modern` vào FastDocs; đánh giá tổng thể (nhóm 5).

**Kiểm bằng cách nào:** test: danh sách phần mà trình đọc vẽ ra (viết tay trong test), phần nào cũng phải có kiểu trong CSS của `modern`; màu mới đạt tương phản từ 4,5:1 ở ba chế độ; nút và dòng bấm cao từ 44px; test chữ ký `classic` vẫn đạt; gói đóng có đủ file CSS mới. `npm run check` và `npm run test:host` đạt. AI mở mọi trang của `calculus-models` ở cỡ điện thoại, máy tính bảng, máy tính, và thử bằng bàn phím mục lục, tùy chọn đọc, tìm kiếm.

##### Chủ dự án tự kiểm (nhóm 4)

**Dòng 8 đã xong:** chủ dự án chọn **phương án 1** cho cả trang sách ("Bìa bên trái"), thanh đi lại ("Đường kẻ") và màn hình khóa ("Vạch bên trái") ngày 03/12/2026; trang so `/modern-pages` đã gỡ (còn trong lịch sử git).

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run dev`, mở trang sách `calculus-models`, chọn "Giao diện: modern" | Bìa, mô tả, nút đọc, mục lục theo kiểu `modern` |
| 2 | Bấm "Bắt đầu đọc", đi vài bài bằng nút chuyển bài và mục lục; đánh dấu đã học | Đi đúng bài; dấu ✓ và số bài đã học hiện ra, tải lại vẫn còn |
| 3 | Mở "Tùy chọn đọc", đổi màu và cỡ chữ | Bảng tùy chọn rõ, đóng mở được, lựa chọn được giữ |
| 4 | Mở bài có mô phỏng, âm thanh, video và trang danh sách định lý, tài liệu tham khảo | Khung và nút theo kiểu `modern`, dùng được |
| 5 | Chạy `npm run book:publish -- books/modern-sample .published`, mở khu "Sách đã đăng", chọn "Khách chưa mua" | Bài đọc thử mở được; bài khóa hiện màn hình khóa, không lộ nội dung |
| 6 | Tìm một từ có dấu rồi không dấu trong sách đó | Kết quả theo kiểu `modern` |
| 7 | Đổi khung điện thoại đến máy tính rộng | Không cuộn ngang cả trang, nút bấm được |
| 8 | Mở trang so `/modern-pages` | Hai phương án cho mỗi chi tiết nổi bật; bạn chọn |
| 9 | Chọn lại "Giao diện: classic" | Y như trước |
| 10 | `npm run check` | Đạt |

**Không kiểm được:** điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, Supabase thật, FastDocs.

##### Nhóm 4: kết quả

Chủ dự án chọn phương án 1 cho trang sách, thanh đi lại, màn hình khóa, và xác nhận **Đạt** ngày 03/12/2026.

#### Nhóm 5: xem tổng thể M7, đóng mốc (viết và được duyệt 03/12/2026; **đạt, M7 đóng ngày 03/12/2026**: [bản đánh giá](../reviews/2026-12-03-m7-overall.md))

**Việc AI làm:** viết bản đánh giá `docs/reviews/2026-12-03-m7-overall.md` (phần 1: phát hiện F1, F2... kèm bằng chứng). Khi đánh giá **không sửa mã hay nội dung**. Muốn sửa phát hiện nào thì bạn bảo lập kế hoạch sửa, duyệt rồi mới sửa.

| Xem gì | Bằng cách nào |
|---|---|
| `classic` có bị đổi trong M7 không | So mã của `classic` với mốc git trước M7 (`f0a8c0f`) |
| Mọi cuốn trong `books/` đọc được bằng `modern` | AI mở từng trang bằng trình duyệt ở cỡ điện thoại, máy tính bảng, máy tính; ba chế độ màu |
| Chữ đọc rõ trên trang thật | Đo màu chữ và nền ngay trên trang đã hiện (không chỉ đo bảng màu) |
| Dùng bằng bàn phím | Đi trọn một đường đọc: trang sách, mục lục, bài, bài tập, tìm kiếm, bài khóa |
| Không lộ bài khóa, gói cài được | `npm run check`, `npm run test:host`; dò câu của bài khóa ở trang sách `modern` đã đăng khi là khách |
| `modern` còn thiếu gì so với `classic` | Liệt kê phần có kiểu ở `classic` mà `modern` không có |
| Tài liệu khớp thực tế | Rà `theme.md`, `host-guide.md`, `book-structure.md`, `changelog.md`, `README.md` |

**Đạt được:** một bản đánh giá nói rõ `modern` dùng được đến đâu, còn hạn chế gì, cái nào nên sửa trước khi đóng.

**Chưa có:** sửa lỗi (cần kế hoạch được duyệt); gắn `modern` vào FastDocs; bản in.

Kế hoạch sửa F1 đến F3 trước khi đóng mốc (duyệt 03/12/2026, đã sửa, đạt): [xem tổng thể M7, phần 2](../reviews/2026-12-03-m7-overall.md#2-kế-hoạch-sửa).

##### Chủ dự án tự kiểm (nhóm 5, cũng là điều kiện đóng M7)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Đọc bản đánh giá AI nêu | Mỗi phát hiện có bằng chứng; có mục "Chưa kiểm" |
| 2 | `npm run dev`, đọc một cuốn bằng `modern` từ trang sách đến trang cuối | Bạn chấp nhận được giao diện |
| 3 | (Nếu có điều kiện) mở trên điện thoại thật cùng mạng Wi-Fi | Đọc được, bấm được; nếu không thử thì ghi là chưa kiểm |
| 4 | Quyết: sửa phát hiện nào, hoặc đóng M7 | Quyết định được ghi vào bản đánh giá |

**Không kiểm được:** Firefox, Safari (trừ khi điện thoại thử dùng Safari), bản in, trình đọc màn hình, Supabase thật, FastDocs.

### M8: theme `notebook` (duyệt 03/12/2026: N1-B, N2 đồng ý; nhóm 1 đến 5 đạt; **đã đóng 07/12/2026**)

Việc lấy từ dòng "Về sau", chủ dự án yêu cầu viết tiêu chí ngày 03/12/2026. `notebook` là giao diện thứ ba cho nội dung sách, theo tinh thần **sổ tay, vở ghi** (tên ở dự án cũ: `so-tay`). `classic`, `modern` không đổi.

**Hai điều đã thấy khi viết tiêu chí:** (1) AI vẫn **không thấy** các thư mục cũ (`D:\0. Web Development`, `D:\1. mdx-books`) nên chưa có mẫu `so-tay` để chép. (2) Hiện **chưa cuốn sách nào cần** giao diện này; mốc này không đưa dự án gần hơn tới việc bán sách.

**Giữ như đã quyết ở M7:** sách chọn bằng `theme: notebook` trong `book.yaml`; dữ liệu đăng ghi vào trường tùy chọn `theme` đã có, giữ định dạng 11. Hệ quả: web dùng gói cũ sẽ hiện sách `notebook` bằng `classic` mà không báo. Ba chế độ màu vẫn là Giấy, Sepia, Đêm.

#### Quyết định đã duyệt (03/12/2026: AI thiết kế mới, thêm ba phông)

- **N1. Mẫu thiết kế lấy từ đâu:**
  - **A: bạn đưa bản cũ `so-tay`** (thư mục hoặc file CSS; AI chỉ đọc rồi chép vào dự án). Được: giữ đúng giao diện bạn đã quen. Mất: bạn phải tìm lại file.
  - **B (đề xuất nếu không còn bản cũ): AI thiết kế mới,** dựng 3 phương án để bạn chọn. Được: làm được ngay. Mất: không giống bản cũ.
- **N2. Thêm phông (thư viện ngoài):** `@fontsource/patrick-hand`, `@fontsource/itim` (chữ kiểu viết tay, cho tiêu đề và nhãn) và `@fontsource/nunito` (chữ tròn, cho thân bài); cả ba bản 5.3.0, giấy phép OFL-1.1, đi kèm gói, không tải từ dịch vụ ngoài. Ở nhóm 1 chỉ là công cụ phát triển; nhóm 2 mới đưa phông được chọn vào gói. **Đã kiểm sau khi cài (03/12/2026): cả ba có đủ 134 chữ cái tiếng Việt có dấu** (Patrick Hand 400, Itim 400, Nunito 400, 400 nghiêng, 600, 700). Được: có đúng chất sổ tay. Mất: gói nặng thêm; chữ viết tay khó đọc nếu dùng cho đoạn dài, nên không dùng cho thân bài. Không đồng ý thì chỉ dùng Inter, EB Garamond đã có: không thêm gì, nhưng ít chất sổ tay.

#### Chia nhóm

| Nhóm | Nội dung | Đạt khi |
|---|---|---|
| 1. Chọn hướng nhìn | Trang xem trước đặt 3 phương án trên một bài thật | Bạn chọn một phương án |
| 2. Nền | `theme: notebook` dùng được; phông, ba chế độ màu, bố cục, đầu bài; cuốn mẫu `books/notebook-sample` | Cuốn mẫu mở bằng `notebook` |
| 3. Khối | Mọi loại khối, bài tập, lời giải | Mọi khối của `calculus-models` có kiểu |
| 4. Đi lại và trang sách | Thanh đi lại, mục lục, tìm kiếm, tùy chọn đọc, trang sách, trang phụ, màn hình khóa, khối tương tác | Đọc trọn một cuốn bằng `notebook` |
| 5. Xem tổng thể | Đánh giá, sửa nếu bạn duyệt, đóng mốc | Bạn duyệt |

Mỗi nhóm từ 2 trở đi có tiêu chí riêng, duyệt trước khi làm. Gắn vào FastDocs **không** nằm trong mốc này.

**Rút từ M7, sẽ ghi vào tiêu chí các nhóm sau:** cuốn mẫu có sẵn bài tập và chữ Việt trong công thức; nút "Giao diện" của web xem trước có thêm `notebook`; khi kiểm phải xem cả lúc trang **đang nạp**, không chỉ sau khi hiện xong.

#### Nhóm 1: chọn hướng nhìn (viết theo N1-B)

**Việc AI làm:** một trang trong web xem trước hiện **cùng một bài** của `calculus-models` theo 3 phương án, đổi qua lại được, có nút ba chế độ màu và khung điện thoại, máy tính bảng, máy tính:

| Phương án | Tinh thần |
|---|---|
| N-A "Vở ô li" | Nền kẻ ô mờ, tiêu đề chữ viết tay, khối đóng khung nét mảnh |
| N-B "Sổ ghi chép" | Nền kẻ dòng, vạch lề dọc, nhãn khối tô kiểu bút dạ quang |
| N-C "Giấy dán" | Nền trơn, khối bổ trợ như mẩu giấy ghi chú dán vào trang |

Chỉ dựng kiểu cho phần đủ để so sánh: đầu bài, đoạn văn, tiêu đề mục, định nghĩa, định lý, ví dụ, lưu ý, công thức, hình.

**Đạt được:** bạn so được 3 phương án và chọn một (hoặc ghép: "nền của A, khối của B"). Lựa chọn ghi vào `docs/technical/ui-choices.md`.

**Chưa có:** `theme: notebook` trong sách; thay đổi nào ở thư viện, cú pháp, định dạng dữ liệu; giao diện hoàn chỉnh.

**Kiểm bằng cách nào:** test độ tương phản chữ trên nền, **gồm cả trên đường kẻ và nền tô**, cả 3 phương án, 3 chế độ màu, tính theo công thức WCAG viết trong test (chữ thường từ 4,5:1); test của `classic`, `modern` vẫn đạt; `npm run check` đạt; AI mở trang bằng trình duyệt ở 3 cỡ và xem chữ Việt có đủ dấu.

##### Chủ dự án tự kiểm (nhóm 1)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run dev` ở mdx-book, mở địa chỉ AI nêu | Một bài thật, ba nút chọn N-A, N-B, N-C |
| 2 | Bấm lần lượt ba phương án | Cùng nội dung, giao diện khác rõ; tiêu đề, nhãn, thân bài đủ dấu tiếng Việt |
| 3 | Ở mỗi phương án bấm ba chế độ màu | Chữ đọc rõ, đường kẻ không làm rối chữ |
| 4 | Đổi khung điện thoại, máy tính bảng, máy tính | Không cuộn ngang cả trang, không chữ đè nhau |
| 5 | Mở cùng bài bằng đường đọc thường, và một bài `modern` | `classic`, `modern` y như trước |
| 6 | `npm run check` | Đạt |

**Không kiểm được:** điện thoại thật, Firefox, Safari, bản in.

#### Nhóm 1: kết quả

**Chủ dự án chọn N-A "Vở ô li"** ngày 03/12/2026. Theo bảng chia nhóm ("Đạt khi: bạn chọn một phương án"), nhóm 1 **đạt**.

#### Nhóm 2: nền, `theme: notebook` dùng được (viết và **duyệt ngày 03/12/2026**)

**Việc AI làm:**

1. `book.yaml` nhận `theme: notebook` bên cạnh `classic`, `modern`; giá trị khác vẫn báo lỗi. Giữ định dạng dữ liệu 11, gói lên 0.32.0.
2. Thư viện có thêm `mdx-books/themes/notebook.css`; trình đọc tự áp đúng theme mà cuốn sách khai.
3. Theme `notebook` theo N-A: nền kẻ ô mờ; tiêu đề và nhãn khối bằng Patrick Hand, thân bài Nunito, mã Source Code Pro; ba chế độ Giấy, Sepia, Đêm; bốn cỡ chữ (16, 18, 21, 24; "Vừa" là 18); cột đọc, ghi chú ra lề khi vùng đọc rộng; đầu bài, đoạn văn, tiêu đề mục, công thức; năm khối đã xem ở nhóm 1 (định nghĩa, định lý, ví dụ, lưu ý, hình) trong khung nét mảnh.
4. Đầu bài **đầu chương** là chi tiết nổi bật chưa xem ở nhóm 1: AI dựng 2 phương án đặt cạnh nhau trên trang `/notebook-opening`, tạm dùng một, bạn chọn sau.
5. Tạo cuốn mẫu nhỏ `books/notebook-sample` (hai chương ngắn, chỉ chữ và hình vẽ bằng mã): có ghi chú, năm khối trên, **một bài tập có lời giải** và **công thức có chữ tiếng Việt**. Nội dung do AI soạn chỉ để thử hiển thị, ghi rõ trong mô tả sách.
6. `@fontsource/patrick-hand` và `@fontsource/nunito` chuyển thành thư viện đi kèm gói (đã duyệt ở N2). Gỡ `@fontsource/itim` (chỉ N-B dùng), trang nháp `/theme-drafts` và test của nó (vẫn còn trong lịch sử git).
7. Nút "Giao diện" của web xem trước thêm `notebook`.

**Đạt được:** một cuốn khai `theme: notebook` mở ra bằng giao diện N-A, đổi được màu và cỡ chữ; sách `classic`, `modern` y như trước.

**Chưa có:** kiểu cho các khối còn lại, bài tập, lời giải (nhóm 3); thanh đi lại, mục lục, tìm kiếm, bảng tùy chọn đọc, trang sách, trang phụ, màn hình khóa, khối tương tác (nhóm 4; trong lúc đó chúng hiện dạng thô của trình duyệt nhưng bấm được); gắn vào FastDocs.

**Kiểm bằng cách nào:** test: trình biên dịch nhận `notebook`, từ chối giá trị lạ; dữ liệu sách `classic` không đổi; bản đăng và cổng đọc cho web biết theme của cuốn; máy chủ web xem trước dựng đúng `notebook` ngay từ đầu; độ tương phản của `notebook.css` ở ba chế độ từ 4,5:1, gồm cả trên đường kẻ ô; phông đủ chữ tiếng Việt ở mọi độ đậm được dùng; không tải phông từ dịch vụ ngoài; gói đóng có đủ CSS và phông. `npm run check` và `npm run test:host` đạt. AI mở trang ở ba cỡ, xem cả **lúc trang đang nạp**.

##### Chủ dự án tự kiểm (nhóm 2)

**Dòng 4 đã xong:** chủ dự án chọn đầu chương **phương án 1** "Nhãn vở" ngày 03/12/2026; trang so `/notebook-opening` đã gỡ (còn trong lịch sử git).

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run dev`, mở cuốn mẫu `notebook`, vào một bài | Giao diện N-A: nền kẻ ô, tiêu đề chữ viết tay, năm khối đóng khung |
| 2 | "Tùy chọn đọc": đổi ba màu, bốn cỡ chữ, rồi tải lại trang | Đổi ngay; tải lại vẫn giữ, không chớp giao diện khác |
| 3 | Đổi khung điện thoại, máy tính bảng, máy tính, máy tính rộng | Không cuộn ngang cả trang; ở khung rộng ghi chú nằm ở lề |
| 4 | Mở trang `/notebook-opening` | Hai phương án đầu chương; bạn chọn một |
| 5 | Mở một cuốn `classic` và cuốn `modern-sample` | Y như trước |
| 6 | Dùng nút "Giao diện" đổi một cuốn bất kỳ sang `notebook`, tải lại, rồi về "theo sách" | Giao diện đổi theo, không chớp; file sách không bị sửa |
| 7 | `npm run check` | Đạt |

**Không kiểm được:** điện thoại thật, Firefox, Safari, bản in, FastDocs.

##### Nhóm 2: kết quả

Chủ dự án chọn đầu chương phương án 1 và xác nhận **Đạt** ngày 03/12/2026.

#### Nhóm 3: khối, bài tập, lời giải (viết và **duyệt ngày 03/12/2026**)

**Việc AI làm:** tạo kiểu `notebook` theo hướng N-A "Vở ô li" cho mọi khối nội dung còn thiếu:

| Cụm | Khối |
|---|---|
| Kết quả toán | Bổ đề, hệ quả, chứng minh (đóng mở, dấu kết thúc) |
| Mở bài và tổng kết | Lời đề từ, đoạn dẫn nhập (rà lại), mục tiêu, tổng kết |
| Khối bổ trợ | Trực giác, ý tưởng chìa khóa, phân tích, lưu ý (rà lại), nhận xét, cạm bẫy, trường hợp biên, phản ví dụ, dạng toán và phương pháp |
| Trình bày | Thuật toán từng bước, nhiều cách giải (tab) |
| Bài tập | Bài tập, gợi ý, lời giải, mở lần lượt |
| Chữ thường và dẫn chiếu | Danh sách, bảng, đoạn mã (gồm tô màu), chú thích, liên kết, dẫn chiếu và ô xem nhanh, tài liệu tham khảo |

**Hai chi tiết nổi bật chưa xem ở nhóm 1:** (1) cách phân biệt các khối bổ trợ (nhiều loại; nếu đóng khung hết thì trang rất nặng); (2) kiểu của bài tập. Mỗi cái AI dựng 2 phương án đặt cạnh nhau trên trang `/notebook-blocks`, tạm dùng một, bạn chọn sau.

**Không đổi:** cú pháp soạn bài, định dạng dữ liệu (vẫn 11), giao diện `classic`, `modern`, cách đóng mở gợi ý và lời giải. Không thêm thư viện. Gói tăng lên 0.32.1.

**Đạt được:** trong `calculus-models` và `block-samples` xem bằng `notebook`, mọi khối nội dung, bài tập, lời giải đều có kiểu, đọc được ở ba màu và các cỡ khung.

**Chưa có:** thanh đi lại, mục lục, tìm kiếm, bảng tùy chọn đọc, trang sách, bố cục trang phụ, danh sách định lý, màn hình khóa, mô phỏng, âm thanh, video (nhóm 4); bản in; gắn vào FastDocs.

**Kiểm bằng cách nào:** test: danh sách khối chép từ [cú pháp](../authoring/syntax.md), khối nào cũng phải có kiểu trong CSS của `notebook`; mọi cặp màu chữ và nền mới đạt tương phản từ 4,5:1 ở ba chế độ, gồm cả trên đường kẻ ô; CSS không gọi dịch vụ ngoài; test của `classic`, `modern` vẫn đạt. `npm run check` và `npm run test:host` đạt. AI mở các bài của hai cuốn ở cỡ điện thoại, máy tính bảng, máy tính, với cỡ chữ "Vừa" và "Rất lớn", thử mở bài tập bằng bàn phím, và **xem riêng công thức có chữ tiếng Việt** (phân số, căn, gạch trên) có đè dấu không.

##### Chủ dự án tự kiểm (nhóm 3)

**Dòng 6 đã xong:** chủ dự án chọn **phương án 1** cho cả khối bổ trợ ("Khung nét đứt") và bài tập ("Phiếu bài tập") ngày 03/12/2026; trang so `/notebook-blocks` đã gỡ (còn trong lịch sử git).

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run dev`, mở `calculus-models`, chọn "Giao diện: notebook", lật qua các bài | Khối nội dung nào cũng có kiểu vở ô li; không còn khối trông như chữ trơn chưa dàn |
| 2 | Làm như trên với `block-samples` | Mỗi loại khối nhận ra được bằng nhãn chữ |
| 3 | Ở một bài tập: mở lần lượt gợi ý, lời giải; đổi tab cách giải | Đúng thứ tự như ở `classic`; tab đang chọn thấy rõ |
| 4 | Đổi ba màu; đổi khung điện thoại đến máy tính rộng; chọn cỡ "Rất lớn" | Chữ đọc rõ; không cuộn ngang cả trang (bảng, mã dài cuộn trong khung riêng) |
| 5 | Bấm một dẫn chiếu | Ô xem nhanh theo kiểu `notebook`, đóng được |
| 6 | Mở trang so `/notebook-blocks` | Hai phương án cho khối bổ trợ, hai cho bài tập; bạn chọn |
| 7 | Chọn "Giao diện: classic", rồi "modern" | Y như trước |
| 8 | `npm run check` | Đạt |

**Không kiểm được:** điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, FastDocs.

##### Nhóm 3: kết quả

Chủ dự án chọn phương án 1 cho khối bổ trợ và bài tập, và xác nhận **Đạt** ngày 03/12/2026.

#### Nhóm 4: đi lại, trang sách, khối tương tác (viết và **duyệt ngày 03/12/2026**)

**Việc AI làm:** tạo kiểu `notebook` theo hướng N-A "Vở ô li" cho mọi phần còn lại mà trình đọc vẽ ra:

| Cụm | Phần |
|---|---|
| Đi lại | Đường về trang sách, hàng "Mục lục" và "Tùy chọn đọc", bảng tùy chọn đọc, chuyển bài cuối trang, đánh dấu đã học, dấu ✓ và số bài đã học |
| Trang sách | Bìa (có ảnh và không có ảnh), tên, tác giả, mô tả, nút "Bắt đầu đọc / Đọc tiếp", mục lục mở sẵn, nhãn "Khóa" |
| Trang phụ | Đầu và cuối sách, danh sách định lý, ảnh trong bài và chỗ báo thiếu ảnh |
| Tìm kiếm | Ô tìm, kết quả, đoạn trích |
| Màn hình khóa | Bài trả phí khi người đọc chưa có quyền |
| Khối tương tác | Khung mô phỏng, âm thanh, video và lời thoại (hình bên trong mô phỏng giữ nguyên như mô phỏng tự vẽ) |

**Ba chi tiết nổi bật:** (1) trang sách; (2) thanh đi lại đầu và cuối bài; (3) màn hình khóa. Mỗi cái AI dựng 2 phương án đặt cạnh nhau trên trang `/notebook-pages`, tạm dùng một, bạn chọn sau.

**Sửa kèm, thuộc đúng phần này:**

- Trang sách `calculus-models` bằng `notebook` hiện **cuộn ngang trên điện thoại** vì ảnh bìa (thấy ở nhóm 3); nhóm này phải hết.
- Mục lục dùng riêng (web đặt `BookToc` không bọc trong thanh công cụ) có khoảng đệm trên 18px như `classic`, `modern`, để không lặp lỗi F3 của M7.
- Các tài liệu đang ghi `notebook` chưa có kiểu cho trang sách, đi lại, khối tương tác phải sửa cho đúng.

**Làm theo hai đợt, mỗi đợt xem được ngay:** đợt a (đi lại, tùy chọn đọc, tìm kiếm), đợt b (trang sách, trang phụ, màn hình khóa, khối tương tác). Bạn kiểm một lần sau cả hai đợt.

**Không đổi:** cú pháp soạn bài, định dạng dữ liệu (vẫn 11), giao diện `classic`, `modern`, cách hoạt động và quyền đọc. Không thêm thư viện. Gói tăng lên 0.32.2.

**Đạt được:** đọc trọn `calculus-models` bằng `notebook`, từ trang sách đến trang cuối, không còn phần nào ở dạng thô; sách `notebook-sample` đã đăng có tìm kiếm và màn hình khóa cùng giao diện.

**Chưa có:** mô phỏng đổi màu theo chế độ sáng, tối; bản in; gắn `notebook` vào FastDocs; đánh giá tổng thể (nhóm 5).

**Kiểm bằng cách nào:** test: danh sách phần mà trình đọc vẽ ra (viết tay trong test), phần nào cũng phải có kiểu trong CSS của `notebook`; màu mới đạt tương phản từ 4,5:1 ở ba chế độ, gồm cả trên đường kẻ ô; nút và dòng bấm cao từ 44px; test của `classic`, `modern` vẫn đạt; gói đóng có đủ file CSS mới. `npm run check` và `npm run test:host` đạt. AI mở mọi trang của `calculus-models` ở cỡ điện thoại, máy tính bảng, máy tính, xem cả **lúc trang đang nạp**, và thử bằng bàn phím mục lục, tùy chọn đọc, tìm kiếm.

##### Chủ dự án tự kiểm (nhóm 4)

**Dòng 8 đã xong:** chủ dự án chọn **phương án 1** cho cả trang sách ("Nhãn vở bên bìa"), thanh đi lại ("Thẻ đóng khung") và màn hình khóa ("Phiếu đóng khung") ngày 03/12/2026; trang so `/notebook-pages` đã gỡ (còn trong lịch sử git).

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run dev`, mở trang sách `calculus-models`, chọn "Giao diện: notebook" | Bìa, mô tả, nút đọc, mục lục theo kiểu vở ô li |
| 2 | Bấm "Bắt đầu đọc", đi vài bài bằng nút chuyển bài và mục lục; đánh dấu đã học | Đi đúng bài; dấu ✓ và số bài đã học hiện ra, tải lại vẫn còn |
| 3 | Mở "Tùy chọn đọc", đổi màu và cỡ chữ | Bảng tùy chọn rõ, đóng mở được, lựa chọn được giữ |
| 4 | Mở bài có mô phỏng, âm thanh, video và trang danh sách định lý, tài liệu tham khảo | Khung và nút theo kiểu `notebook`, dùng được |
| 5 | Chạy `npm run book:publish -- books/notebook-sample .published`, mở khu "Sách đã đăng", chọn "Khách chưa mua" | Bài đọc thử mở được; bài khóa hiện màn hình khóa, không lộ nội dung |
| 6 | Ở sách đã đăng đó, tìm "tỉ lệ" rồi "ti le" | Kết quả theo kiểu `notebook` |
| 7 | Đổi khung điện thoại đến máy tính rộng, gồm trang sách `calculus-models` | Không cuộn ngang cả trang, nút bấm được |
| 8 | Mở trang so `/notebook-pages` | Hai phương án cho mỗi chi tiết nổi bật; bạn chọn |
| 9 | Chọn "Giao diện: classic", rồi "modern" | Y như trước |
| 10 | `npm run check` | Đạt |

**Không kiểm được:** điện thoại thật, Firefox, Safari, bản in, trình đọc màn hình, Supabase thật, FastDocs.

##### Nhóm 4: kết quả

Chủ dự án chọn phương án 1 cho trang sách, thanh đi lại, màn hình khóa, và xác nhận **Đạt** ngày 03/12/2026.

#### Nhóm 5: xem tổng thể M8, đóng mốc (viết và **duyệt ngày 03/12/2026**; **đạt, đóng M8 ngày 07/12/2026**; [bản đánh giá](../reviews/2026-12-03-m8-overall.md): F1, F2 đạt, F3 đến F6 để sau)

**Việc AI làm:** viết bản đánh giá `docs/reviews/2026-12-03-m8-overall.md` (phần 1: phát hiện F1, F2... kèm bằng chứng). Khi đánh giá **không sửa mã hay nội dung**. Muốn sửa phát hiện nào thì bạn bảo lập kế hoạch sửa, duyệt rồi mới sửa.

| Xem gì | Bằng cách nào |
|---|---|
| `classic`, `modern` có bị đổi trong M8 không | So mã hai theme với mốc git trước M8 (`459f44f`) |
| Mọi cuốn trong `books/` đọc được bằng `notebook` | AI mở từng trang bằng trình duyệt ở cỡ điện thoại, máy tính bảng, máy tính; ba chế độ màu; thêm cỡ chữ "Rất lớn" ở cỡ điện thoại |
| Chữ đọc rõ trên trang thật | Đo màu chữ và nền ngay trên trang đã hiện, gồm chữ nằm đè lên đường kẻ ô (không chỉ đo bảng màu) |
| Chữ Việt đủ dấu, không đè nhau | Xem tiêu đề, nhãn chữ viết tay và công thức có chữ tiếng Việt ở cuốn mẫu |
| Dùng bằng bàn phím | Đi trọn một đường đọc: trang sách, mục lục, bài, bài tập, tìm kiếm (đi hết bằng phím Tab), bài khóa |
| Lúc trang đang nạp | Trang máy chủ gửi đã đúng `notebook`, không hiện giao diện khác rồi mới đổi |
| Không lộ bài khóa, gói cài được | `npm run check`, `npm run test:host`; dò câu của bài khóa ở sách `notebook-sample` đã đăng khi là khách |
| `notebook` còn thiếu gì so với `classic`, `modern` | Liệt kê phần có kiểu ở hai theme kia mà `notebook` không có |
| Chỗ đã thấy khi làm nhóm 4 | Dấu huyền lệch ở chữ "Chiều" trong mô phỏng "Con lắc đơn": tìm nguyên nhân, ghi thành phát hiện nếu đúng là lỗi |
| Tài liệu khớp thực tế | Rà `theme.md`, `host-guide.md`, `book-structure.md`, `book-lifecycle.md`, `architecture.md`, `changelog.md`, `README.md` |

**Đạt được:** một bản đánh giá nói rõ `notebook` dùng được đến đâu, còn hạn chế gì, cái nào nên sửa trước khi đóng.

**Chưa có:** sửa lỗi (cần kế hoạch được duyệt); gắn `notebook` vào FastDocs; mô phỏng đổi màu theo chế độ; bản in.

##### Chủ dự án tự kiểm (nhóm 5, cũng là điều kiện đóng M8)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Đọc bản đánh giá AI nêu | Mỗi phát hiện có bằng chứng; có mục "Chưa kiểm" |
| 2 | `npm run dev`, đọc một cuốn bằng `notebook` từ trang sách đến trang cuối | Bạn chấp nhận được giao diện |
| 3 | (Nếu có điều kiện) mở trên điện thoại thật cùng mạng Wi-Fi | Đọc được, bấm được; nếu không thử thì ghi là chưa kiểm |
| 4 | Quyết: sửa phát hiện nào, hoặc đóng M8 | Quyết định được ghi vào bản đánh giá |

**Không kiểm được:** Firefox, Safari (trừ khi điện thoại thử dùng Safari), bản in, trình đọc màn hình, Supabase thật, FastDocs.

### M9: Web Docs chạy chung (chủ dự án yêu cầu 07/12/2026; nhóm 1 đến 4 đạt; **đã đóng 07/12/2026**)

**Bối cảnh.** Ngày 07/12/2026 thư mục `JS Packages` (thư viện `fast*`) được chuyển vào `D:\Docs Business\Web Docs`, nên thư mục này có ba dự án, mỗi dự án một kho git riêng: `mdx-book`, `fastdocs`, `JS Packages`. Chúng nối nhau bằng file đóng gói `.tgz` chép tay: `mdx-book/vendor/` giữ `fastgeo-2.4.0.tgz` và `fastcalc.js-1.0.0.tgz`; `fastdocs/vendor/` giữ `mdx-books-0.31.0.tgz` (trong khi `mdx-book` hiện là 0.32.3, tức FastDocs đang dùng bản cũ hơn). Mỗi lần sửa ở một dự án phải tự đóng gói, chép, cài lại ở dự án kia, rồi mở từng cửa sổ để chạy. Mốc này giảm công đó.

**Đã chốt với chủ dự án (07/12/2026):** chuyển thư mục nguyên trạng, giữ ba kho git riêng; tích hợp mức **"lệnh chạy chung, ít đụng"**: ba dự án vẫn độc lập, không dùng npm workspaces, không gộp git.

**Chủ dự án cần duyệt thêm (đổi phạm vi, theo `AGENTS.md` mục 3 "Duyệt trước"):**
1. Cho phép AI làm việc trong cả `D:\Docs Business\Web Docs` (mở phiên làm việc ở thư mục này), sửa `AGENTS.md` mục 1 và mục 5 cho khớp (xem nhóm 3).
2. Thêm ở gốc Web Docs một file `package.json` **chỉ có lệnh**, không có thư viện, không workspaces. Đây là file cấu hình công cụ bắt buộc đặt ở gốc.

#### Nhóm 1: khảo sát, chưa sửa gì

**Việc AI làm:** đọc và ghi thành `docs/guides/web-docs-layout.md` (kèm dòng vào `README.md` và `docs/technical/README.md`): ba dự án nối nhau thế nào; mỗi `.tgz` đến từ đâu, phiên bản nào; cổng và lệnh chạy của từng dự án; chỗ nào hay phải làm tay. Đặc biệt trả lời: `fastgeo` và `fastcalc.js` trong `mdx-book/vendor/` (2.4.0 và 1.0.0) có sinh ra được từ `JS Packages` không (thư mục `fastgeo-ver-2` và `fastcalc-ver-2` hiện ghi 2.0.0). Không sửa mã. Cũng ghi nhận lỗi có sẵn: `JS Packages/JS-Compute Packages/verify-structure.mjs` còn tìm tên thư mục cũ `fastgeo.js`.

**Đạt được:** một bản mô tả đúng thực tế, làm căn cứ cho nhóm 2. **Chưa có:** lệnh mới.

##### Chủ dự án tự kiểm (nhóm 1)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Mở `docs/guides/web-docs-layout.md` | Có bảng "ai dùng gì của ai", phiên bản từng `.tgz`, cổng, lệnh chạy; có mục "Chưa rõ" nếu AI không tra được nguồn |
| 2 | Đối chiếu một dòng bất kỳ với thực tế (ví dụ mở `fastdocs/package.json`) | Khớp |
| 3 | `git status` ở cả ba dự án | Không dự án nào có file sửa ngoài tài liệu mới |

#### Nhóm 2: lệnh chạy chung ở gốc Web Docs

**Việc AI làm:** tạo `D:\Docs Business\Web Docs\package.json` (chỉ lệnh) và script kèm theo. Các lệnh (tên có thể đổi khi làm, đổi phải báo):

| Lệnh (chạy ở gốc Web Docs) | Làm gì |
|---|---|
| `npm run dev` | Mở cùng lúc web bán sách FastDocs (cổng 3000) và trang xem sách của mdx-book (cổng khác, không đụng cổng 3000), ghi rõ địa chỉ từng bên; một Ctrl+C tắt cả hai |
| `npm run sync:mdx-books` | Đóng gói mdx-books từ `mdx-book`, chép vào `fastdocs/vendor/` (xóa bản `.tgz` cũ), cập nhật tham chiếu trong `fastdocs/package.json` và cài lại; thay cho việc làm tay. In ra phiên bản đã gắn. **Tự chạy trước `dev` và `check`** khi mã của `mdx-book` mới hơn bản đã gắn (so dấu vân của `src/` và `package.json`), nên FastDocs **luôn dùng bản mới nhất** mỗi khi bạn chạy từ gốc; không có thay đổi thì bỏ qua, không đóng gói lại |
| `npm run check` | Chạy kiểm tra (kiểm kiểu, test, build) của `mdx-book` rồi `fastdocs`, dừng và báo rõ ở dự án nào lỗi |
| `npm run status` | Tóm tắt: nhánh và số file đang sửa của từng kho git; phiên bản mdx-books mà FastDocs đang dùng so với bản mới nhất ở `mdx-book` |

Quy tắc: `sync:mdx-books` không đổi số phiên bản của `mdx-book` (đó là việc của bạn và AI theo `versioning.md`), chỉ gắn bản hiện có; lệnh gốc chỉ **gọi** lệnh có sẵn của từng dự án, không sao chép logic; không `git add`, không commit, không push, không đăng sách; `sync:mdx-books` chỉ sửa `fastdocs/vendor/` và `fastdocs/package.json`, `package-lock.json` (áp dụng ngoại lệ của `AGENTS.md` mục 1 cho `fastdocs`). Nếu nhóm 1 cho thấy `fastgeo`/`fastcalc.js` đóng gói được từ `JS Packages`, **hỏi bạn** trước khi thêm lệnh tương ứng; không sửa mã trong `JS Packages`.

**Đạt được:** chỉ một thư mục để làm việc, một lệnh mở cả hai trang, một lệnh cập nhật FastDocs lên bản mdx-books mới nhất. **Chưa có:** workspaces, gộp git, đổi cách đăng FastDocs lên Vercel, lệnh cho `JS Packages`.

##### Chủ dự án tự kiểm (nhóm 2)

| # | Thao tác (ở `D:\Docs Business\Web Docs`) | Phải thấy |
|---|---|---|
| 1 | `npm run status` | Ba dòng, mỗi kho một dòng; FastDocs đang dùng 0.31.0, mdx-book là 0.32.3 |
| 2 | `npm run sync:mdx-books` | Báo đã gắn mdx-books 0.32.3 vào FastDocs; `fastdocs/vendor/` chỉ còn một `.tgz` (bản 0.32.3); `npm run status` hiện hai bên cùng bản |
| 2b | Sửa một dòng chữ vô hại trong `mdx-book/src` (ví dụ chú thích), rồi `npm run dev` ở gốc | Lệnh tự đóng gói và gắn lại trước khi mở (báo rõ); lần mở kế tiếp không sửa gì thì bỏ qua bước đó. Hoàn lại dòng đã sửa |
| 3 | `npm run dev`, mở hai địa chỉ AI in ra | Web bán sách mở được; trang xem sách mở được; đăng nhập thử bằng tài khoản mẫu và đọc một cuốn đã có quyền |
| 4 | Bấm Ctrl+C một lần | Cả hai máy chủ tắt, không còn cổng nào bị giữ |
| 5 | `npm run check` | Cả hai dự án đạt; nếu cố ý làm hỏng một test thì lệnh dừng và nói đúng dự án |

#### Nhóm 3: hồ sơ làm việc ở gốc Web Docs

**Việc AI làm (sửa `AGENTS.md` chỉ sau khi bạn duyệt riêng từng dòng thay đổi):** thêm `README.md` và `AGENTS.md` ở gốc Web Docs, ngắn, chỉ nói: ba dự án là gì, lệnh chạy chung, dự án nào đọc `AGENTS.md` riêng của mình (quy tắc của từng dự án vẫn giữ, khi sửa trong dự án nào thì theo quy tắc dự án đó); cả ba dự án đều được sửa; khi chuyển dự án thì hỏi chủ dự án có cần chỉnh phần tích hợp ở dự án kia không (đổi ngày 07/12/2026 theo yêu cầu; trước đó ghi `JS Packages` chỉ đọc). Cập nhật `AGENTS.md` của `mdx-book` mục 1 (phạm vi) cho khớp việc làm từ gốc Web Docs; sửa `docs/guides/web-docs-layout.md`, `README.md`, `progress.md`.

**Đạt được:** mở phiên ở `Web Docs`, AI biết ngay ba dự án và lệnh chung. **Chưa có:** tích hợp sâu hơn (workspaces, một kho git); việc đó chỉ bàn lại khi bạn yêu cầu.

##### Chủ dự án tự kiểm (nhóm 3)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Đọc `Web Docs/README.md` và `Web Docs/AGENTS.md` | Dưới một trang mỗi file; không mâu thuẫn với `AGENTS.md` của từng dự án |
| 2 | Xem `git diff` của `mdx-book/AGENTS.md` | Chỉ các dòng bạn đã duyệt |
| 3 | Mở phiên mới ở thư mục `Web Docs` và hỏi "chạy cả hai web thế nào" | Trả lời đúng lệnh `npm run dev` ở gốc |

#### Nhóm 4: gỡ tích hợp `fast*` cũ khỏi mdx-book (chủ dự án yêu cầu 07/12/2026; bước 1 đánh giá xong; bước 2 đổi từ "chuyển" thành "gỡ", **chờ bạn duyệt**, chưa làm)

**Vì sao chưa làm thẳng được (AI đã tra, 07/12/2026):** bản trong `JS Packages` (`fastgeo-ver-2` 2.0.0, `fastcalc-ver-2` 2.0.0) là **bản viết lại, không dùng thay trực tiếp** được cho hai bản `mdx-book` đang dùng (`fastgeo` 2.4.0, `fastcalc.js` 1.0.0):
- Tên gói `fastcalc` (không còn `.js`).
- Các sách mẫu viết `import { FastCalc } from "fastcalc.js"` và `import { createFigure, createWorkspace } from "fastgeo"`. Bản mới **không có** `FastCalc` (có `FastCalcContext`, `createContext`) và **không có** `createWorkspace`. Mười file hình và mô phỏng trong `books/` (`*.fig.ts`, `*.sim.ts`, `cube-figure.ts`) dùng chúng.
- Thư viện gắn sẵn "bảng 9 vai màu của fastcalc.js" (`figure-palette.ts`, `figure-context.ts`) cho hình.

Hậu quả nếu chuyển: phải viết lại mười file nội dung sách mẫu và có thể đổi hình trên trang (đụng nội dung sách, phải được duyệt), và kiểm lại toàn bộ hình, mô phỏng, hình 3D trong ba giao diện.

**Cách làm đề xuất, chia hai bước, mỗi bước chờ bạn xác nhận:**
1. **Đánh giá, không sửa mã:** AI so từng chỗ sách mẫu dùng thư viện cũ với bản mới trong `JS Packages` (hàm nào có, thiếu, đổi cách gọi), thử dựng lại vài hình trong thư mục tạm, rồi viết bản đánh giá vào `docs/reviews/` kèm kế hoạch. Bạn quyết chuyển hay chưa.
2. **Gỡ tích hợp `fast*` cũ (chủ dự án quyết 07/12/2026, thay cho "chuyển"; chờ bạn duyệt tiêu chí dưới đây).** Chưa tích hợp `fast*` mới: bạn sẽ phát triển phần vẽ đồ thị hàm số và hình khối (`plot`/`draw`) của `JS Packages` sau, rồi mới có mốc riêng gắn lại. Hủy kế hoạch lệnh `sync:fast-libs` và việc "luôn dùng bản mới nhất của `fast*`" (làm lại khi có bản dùng được). `JS Packages` không sửa.

**Gỡ gồm:**
- `package.json`: bỏ `fastcalc.js`, `fastgeo` khỏi `devDependencies`; xóa `vendor/fastcalc.js-1.0.0.tgz`, `vendor/fastgeo-2.4.0.tgz` (thư mục `vendor/` rỗng thì xóa); `package-lock.json` cập nhật. `3dmol` giữ (không thuộc `fast*`).
- Hợp đồng hình: bỏ `fastcalcTheme` khỏi `FigureContext` (`src/core/figure-context.ts`), bỏ `FASTCALC_THEME` (`src/compiler/figure-palette.ts`) và chỗ truyền nó (`run-figure.ts`), sửa lời gợi ý trong `check-svg.ts`. Cơ chế `.fig.ts`, `.sim.ts` giữ nguyên: vẫn nhận bảng màu `colors`, `idPrefix` và dùng được với bất kỳ mã tự viết.
- Sách mẫu, **bỏ các khối dùng `fast*` và xóa file của chúng** (10 file): `block-samples`: `04-figures/terms.fig.ts`, `parabola.fig.ts`, `06-simulations/parabola.sim.ts`, `08-3d-molecules/cube.sim.ts` và `cube-figure.ts`; `calculus-models`: `01-limit-idea/hole.fig.ts`, `03-continuity/bisect.fig.ts`, `01-tangent-line/tangent.fig.ts` và `parabola.sim.ts`, `03-molecules-solids/cube.sim.ts` và `cube-figure.ts`; `derivative-showcase`: `secant.fig.ts`. Khối `Figure`/`Simulation` tương ứng trong các `lesson.mdx` bị gỡ, **và chỉ sửa đúng những câu nhắc "xem hình"/"kéo thanh" tới khối đó** (không đổi nội dung chuyên môn; chỗ nào nghi cần xem lại thì báo bạn). Bài `block-samples/04-figures` mất cả hai hình: để lại **một** khối `Figure` làm ví dụ cơ chế, dùng SVG viết tay tối thiểu (như `modern-sample/.../line.fig.ts`), không vẽ toán.
- Giữ nguyên các ví dụ không dùng `fast*`: `calculus-intro/.../hole.fig.ts`, `modern-sample` `line.fig.ts`, `notebook-sample` `proportion.fig.ts`, các mô phỏng `water.sim.ts` (3Dmol), `pendulum.html`, `attack.html`.
- Test: bỏ hoặc sửa các test **chỉ** kiểm phần đã gỡ, nêu rõ từng test (`tests/figures.test.ts`: hai test nhắc `fastcalcTheme`/"9 vai màu" và khối "sách thử dùng fastcalc.js thật" chuyển sang kiểm các hình viết tay còn lại; `tests/simulation-ts.test.ts` 1 test fastcalc; `tests/solid.test.ts` xóa; `tests/simulation-font.test.ts` đổi file mẫu sang `water.sim.ts`). Các test còn lại không đổi; số test giảm là bình thường, báo con số trước và sau. Không tắt hay nới test nào để cho qua.
- Tài liệu: `docs/authoring/syntax.md` (12 chỗ), `docs/technical/theme.md`, `architecture.md`, `docs/guides/book-lifecycle.md`, `web-docs-layout.md`, `changelog.md`; gói lên **0.33.0** (bỏ `fastcalcTheme` là đổi hợp đồng công khai, theo `versioning.md`; `FORMAT_VERSION` giữ 11 nếu không đổi dữ liệu); cập nhật `tests/support/compile-baseline.json` cho các cuốn có đổi.
- Không đụng: `JS Packages`, FastDocs (sau khi gỡ, chạy `npm run sync:mdx-books` ở gốc để FastDocs nhận 0.33.0 là việc riêng, hỏi bạn); sách đã đăng ở `.published` (muốn có bản mới phải đăng lại, hỏi bạn).

**Hậu quả bạn cần biết:** `calculus-models` và `block-samples` (cuốn thử đủ tính năng) mất 8 ví dụ hình và mô phỏng toán; Sổ kiểm tính năng của `calculus-models` phải bỏ các dòng tương ứng. Cho tới khi có `fast*` mới, sách mẫu không có ví dụ đồ thị hàm số hay khối đa diện 3D; người soạn sách vẫn tự viết được hình `.fig.ts`.

**Chưa có:** tích hợp `fast*` mới; lệnh `sync:fast-libs`. Nhóm 4 làm **sau nhóm 3**.

##### Chủ dự án tự kiểm (nhóm 4, bước 1)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Mở bản đánh giá trong `docs/reviews/` | Bảng từng hàm cũ và hàm mới tương ứng (có, thiếu, đổi); danh sách file sách phải sửa; rủi ro và công sức |
| 2 | `git status` ở `mdx-book` | Chỉ thấy file tài liệu mới; không đổi `books/`, `src/`, `package.json` |
| 3 | Sau bước 2 (khi được duyệt): `git grep -nE "fastcalc|fastgeo" -- package.json src tests books` ở `mdx-book` | Không in dòng nào (tài liệu lịch sử và bản đánh giá còn nhắc là bình thường) |
| 4 | `npm run check` rồi `npm run test:host` ở `mdx-book` | Đạt; báo số test trước (1135) và sau, kèm danh sách test bị bỏ hoặc sửa |
| 5 | `npm run dev` ở `mdx-book`, mở "Giải tích qua mô hình" từ trang sách đến cuối, và "Sách thử khối" | Mọi bài mở được, không báo lỗi; không còn hình đồ thị, tiếp tuyến, hình lập phương; còn hình `calculus-intro`, mô phỏng con lắc, thử tấn công, phân tử nước 3Dmol |
| 6 | Mở `books/block-samples/chapter-01/04-figures` | Còn đúng một khối `Figure` làm ví dụ, hiện được ở cả ba giao diện |
| 7 | `git status` ở `JS Packages` và `fastdocs` | Không đổi gì do bước này |

**Không kiểm được ở mốc này:** Vercel và Supabase thật, điện thoại thật, thanh toán. **Thứ tự:** nhóm 1, rồi 2, rồi 3, rồi 4; mỗi nhóm xong chờ bạn xác nhận mới sang nhóm sau. Mốc đóng khi cả bốn nhóm đạt.

### Sách kiểm thử đầy đủ (chủ dự án yêu cầu 02/12/2026; tạm dừng M6; **đã duyệt ngày 02/12/2026, theo đúng đề xuất**)

Chủ dự án yêu cầu: **tạm dừng web bán sách (M6)**, tạo **một cuốn sách hoàn chỉnh** để tự kiểm tra chi tiết **mọi tính năng hiện có**. Đây là việc chen ngang lộ trình do chủ dự án quyết; M6 giữ nguyên trạng thái "chờ duyệt" và được làm tiếp khi chủ dự án bảo.

**Vì sao cần cuốn mới:** "Sách thử khối" (`books/block-samples`) chứa đủ loại khối nhưng là **mẫu rời rạc**, một bài mỗi loại, không có chương, bìa, phần mở đầu, phần cuối, bài khóa lẫn bài đọc thử như một cuốn thật. Cuốn mới dùng mọi tính năng **trong ngữ cảnh một cuốn thật**, và có một trang **"Sổ kiểm tính năng"** chỉ cho bạn từng tính năng nằm ở đâu và phải thấy gì.

#### Quyết định cần bạn duyệt

- **K1. Chủ đề: "Giải tích qua mô hình"** (đề xuất): giới hạn, đạo hàm, tích phân (nội dung toán kiểm chứng được bằng tính toán độc lập), thêm một chương **mô hình trong khoa học** (con lắc, sóng âm, phân tử nước, hình khối 3D) để dùng tự nhiên mô phỏng, âm thanh, video, 3D, phân tử. Hậu quả: bám lĩnh vực của sách mẫu cũ ("Giải tích nhập môn", "Đạo hàm"); chương khoa học mượn vật lý, hóa học ở mức rất nhẹ. Bạn có thể chọn chủ đề khác.
- **K2. Nội dung do AI soạn chỉ để kiểm tính năng, không dùng để bán.** AGENTS.md cấm AI tự sửa nội dung chuyên môn của sách thật; cuốn này là sách thử, nội dung do AI viết. Toán ở mức nhập môn, **mọi số liệu trong ví dụ được AI tính lại bằng chương trình độc lập** trước khi đưa vào. Nếu muốn bán, cần chuyên gia duyệt toàn bộ.
- **K3. Vị trí:** `books/calculus-models/` (id `calculus-models`), lưu trong git cùng các sách mẫu. Ảnh bìa và ảnh minh họa **do AI tạo bằng mã** (không lấy từ nơi nào khác), tổng thêm dưới 1 MB; âm thanh dùng lại file `tone.wav` 16 KB và các mô phỏng của "Sách thử khối" (chép sang, không dùng chung file). Không thêm video hay file lớn (video là mã YouTube, không có file).
- **K4. Làm một lượt, báo một lần.** Cuốn dài (khoảng 14 bài, 8.000 đến 10.000 từ); AI làm theo bước nhỏ và **commit sau mỗi bước**, nhưng chỉ báo bạn kiểm ở **cuối** (không dừng giữa chừng), trừ khi gặp chỗ cần hỏi.

#### Cấu trúc đề xuất

| Phần | Bài (mã `id` ghi trong file) |
|---|---|
| **Đầu sách** (trang phụ) | Lời nói đầu; **Hướng dẫn kiểm thử** (cách mở web xem trước, các lệnh); Bảng ký hiệu |
| **Chương 1. Giới hạn** (đọc thử) | Ý tưởng giới hạn · Giới hạn của dãy số · Hàm liên tục |
| **Chương 2. Đạo hàm** | Tiếp tuyến và đạo hàm · Quy tắc tính đạo hàm · Cực trị và tối ưu |
| **Chương 3. Tích phân** | Diện tích dưới đường cong · Định lý cơ bản · Tính gần đúng |
| **Chương 4. Mô hình trong khoa học** | Con lắc đơn · Sóng âm · Phân tử và hình khối |
| **Chương 5. Luyện tập tổng hợp** | Bài tập các mức độ (cơ bản, vận dụng, nâng cao, riêng của sách) |
| **Cuối sách** (trang phụ) | Bảng thuật ngữ; Tài liệu tham khảo; **Sổ kiểm tính năng** |

Chương 1 khai `preview` (đọc thử), các chương 2 đến 5 là **bài khóa**: để bạn thử cổng đọc ở web xem trước (khách và người mua).

#### Đạt được

1. **Cuốn sách chạy được:** `npm run book:build -- books/calculus-models` không lỗi; hiện trên web xem trước; đăng được lên thư mục tạm bằng `publish`; mở được ở khu "Sách đã đăng" với "Khách chưa mua" và "Người đã mua".
2. **Dùng đủ mọi loại khối của thư viện:** cả 33 loại khối hiện có (`Epigraph`, `Lead`, `Objectives`, `Definition`, `Theorem`, `Proof`, `Example`, `Lemma`, `Corollary`, `Method`, `Remark`, `Intuition`, `KeyIdea`, `Analysis`, `Note`, `Pitfall`, `EdgeCase`, `Counterexample`, `Summary`, `Solutions`, `Way`, `Steps`, `Step`, `Equation`, `Table`, `Figure`, `Simulation`, `Audio`, `Video`, `Reference`, `Exercise`, `Hint`, `Solution`), cùng thẻ dẫn chiếu `Ref`, mỗi thẻ **ít nhất một lần trong ngữ cảnh hợp lý**.
3. **Dùng đủ các tính năng soạn bài khác:** công thức trong dòng và công thức riêng dòng; công thức đánh số và dẫn chiếu; bảng Markdown (có căn cột) và bảng đánh số; chú thích ở lề; đoạn mã nhiều ngôn ngữ (`python`, `cpp`, `javascript`, `typescript`, `text`); liên kết ngoài; danh sách; hình dựng bằng `*.fig.ts` (`fastcalc.js`) **và** hình là ảnh có sẵn (`alt` đầy đủ); mô phỏng HTML, mô phỏng TypeScript (`fastcalc.js`), phân tử 3D (`3dmol`), hình 3D (`fastgeo`), mô phỏng **thử tấn công** (để thấy sandbox); âm thanh; video; dẫn chiếu tới định lý, công thức, bảng, hình, bài, tài liệu tham khảo.
4. **Dùng đủ các tính năng của sách:** `book.yaml` có `subtitle`, `authors`, `description` (hai đoạn), `cover` (ảnh bìa), `preview`, bộ `levels` **riêng** (khác bộ mặc định, để thử), `theorem-list: true` (danh sách định lý tự lập); trang phụ đầu và cuối; tài liệu tham khảo đánh số; có chương đọc thử và chương khóa.
5. **Sổ kiểm tính năng** (trang cuối sách): bảng từng tính năng, **ở đâu** (bài nào, phần nào), **phải thấy gì**, và ô để bạn đánh dấu; chia nhóm: soạn bài, hiển thị (3 chủ đề, 3 cỡ khung, cỡ chữ), đi lại (mục lục, bài trước và sau, đánh dấu đã học, xem nhanh dẫn chiếu), tìm kiếm, cổng đọc, mô phỏng và âm thanh, đăng sách.
6. **Hướng dẫn kiểm thử** (trang đầu sách): các lệnh thật để mở web xem trước, đăng thử, dò quyền đọc, dò tìm kiếm.
7. **Test kèm theo** (`tests/calculus-models.test.ts`): sách build được; **mọi thẻ trong danh sách khối của thư viện đều được dùng** (so với `BLOCKS` của mã, tự cập nhật khi thư viện thêm thẻ: thiếu thì test hỏng); `id` không trùng; số liệu toán trong ví dụ khớp tính toán độc lập; tìm kiếm có dấu và không dấu ra đúng bài; khách không lấy được nội dung bài khóa; đăng và đọc lại đúng.
8. **Tài liệu:** `docs/authoring/` ghi cuốn này là sách thử đầy đủ (liên kết từ `book-structure.md` hoặc README); `README.md` cập nhật nếu thêm tài liệu.

**Chưa có (và không làm):** tính năng mới của thư viện (nếu khi soạn **phát hiện lỗi hay thiếu** thì AI ghi lại và báo, không sửa ngoài phạm vi); trang web bán sách (M6, tạm dừng); chuyên gia duyệt nội dung; dịch tiếng Anh; video tự lưu; công thức cấu tạo 2D (SMILES).

**Kiểm bằng cách nào (đáp án độc lập):**
- Số liệu toán: chương trình riêng (viết tách khỏi nội dung sách, đặt trong test) tính giới hạn, đạo hàm, tích phân, nghiệm gần đúng **bằng phương pháp khác** với phương pháp trình bày trong bài (ví dụ đạo hàm kiểm bằng sai phân, tích phân kiểm bằng tổng với nhiều điểm hơn) rồi so với số ghi trong sách.
- Test phủ tính năng theo `BLOCKS` như mục 7; kiểm danh sách tính năng soạn bài bằng đếm trong cây nội dung đã build.
- Chạy thật: web xem trước và bản build, mở từng bài bằng trình duyệt của ứng dụng, đọc bảng điều khiển; AI tự đi qua **toàn bộ Sổ kiểm tính năng** và ghi kết quả từng dòng (đã thấy, chưa thấy được, lỗi).
- `npm run check` và `npm run test:host` (thêm cuốn này vào sách mà `test:host` đăng và dò).

**Chủ dự án tự kiểm:** **chính cuốn sách** là bảng kiểm. Cụ thể:

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run dev`, mở trang sách "Giải tích qua mô hình" | Có bìa, tên, tác giả, mô tả, mục lục 5 chương, nhãn Khóa ở chương 2 đến 5 |
| 2 | Mở trang cuối "Sổ kiểm tính năng" và đi từng dòng | Mỗi dòng chỉ đúng chỗ, bạn thấy đúng điều ghi; **chỗ nào không đúng thì đánh dấu để báo** |
| 3 | Đổi chủ đề (giấy, nâu vàng, đêm), cỡ chữ, 3 cỡ khung | Mọi khối đọc được, không vỡ; mô phỏng **trắng** ở chủ đề đêm là điều đã biết (F2 của đánh giá M5) |
| 4 | Tìm "đạo hàm" và "dao ham", "tich phan" | Ra đúng bài, chữ khớp tô sáng, có và không dấu như nhau |
| 5 | Đăng lên thư mục tạm, khu "Sách đã đăng": "Khách chưa mua" rồi "Người đã mua" | Khách chỉ đọc chương 1, chương khác màn hình khóa; người mua đọc hết |
| 6 | Mở thẳng địa chỉ một mô phỏng của bài khóa khi là khách | Báo không được phép |
| 7 | `npm run test:host` | Có bước dò cuốn mới, cuối cùng ĐẠT |
| 8 | `npm run check` | Kiểm kiểu, test, build đều đạt |

**Không kiểm được trong nhóm này:** nội dung được chuyên gia duyệt; khung nhúng mô phỏng trong trang bài bằng trình duyệt thật (F1 của đánh giá M5, bạn tự xem trong chính cuốn này); Firefox, Safari; điện thoại thật; trình đọc màn hình; bản in; Supabase thật; nghe âm thanh và phát video thật (bạn tự thử).

### Tốc độ trình đọc (kế hoạch ở [đánh giá tốc độ](../reviews/2026-12-02-reading-speed.md), mục 2; **chủ dự án duyệt 02/12/2026 và bảo làm S0**)

Chen vào giữa lúc chờ kiểm sách `calculus-models`, theo yêu cầu của chủ dự án; M6 vẫn tạm dừng. Mỗi mã của kế hoạch làm riêng một bước, ghi tiêu chí ở đây **trước khi làm** mã đó. Chỉ S0 được duyệt làm lúc này.

**S0: thước đo và test chặn lùi.**
- **Đạt được gì:** (1) lệnh `npm run perf` in thời gian biên dịch từng cuốn trong `books/` (lần nguội, lần ấm) và kích thước bài; với `--url` đo thêm thời gian mở bài ở web xem trước đang chạy; (2) test `tests/compile-baseline.test.ts` giữ cho kết quả biên dịch của **cả 5 cuốn** không đổi so với bản ghi `tests/support/compile-baseline.json`, và biên dịch hai lần cho kết quả giống hệt; (3) ghi lệnh vào `docs/technical/architecture.md`.
- **Chưa có:** mọi cách sửa tốc độ (F1 đến F5, G2, G4); ngân sách mục 2.2 của bản đánh giá vẫn chỉ là mục tiêu.
- **Chủ dự án tự kiểm:** chạy `npm run perf`: thấy bảng 5 cuốn với thời gian lần 1 và lần 2, dòng "Cộng" (khoảng 3 đến 6 giây lần 1 và 2 giây lần 2); chạy `npm test`: đạt, trong đó có "kết quả biên dịch không đổi khi tối ưu tốc độ" (6 test); thử sửa một chữ trong một bài rồi chạy lại `npm test` thì test này hỏng, trả file về thì đạt.
- **Giới hạn đã biết (lỗi có sẵn, chưa sửa, ngoài kế hoạch):** lần tô màu mã C++ đầu tiên của một tiến trình bỏ sót một số trong vài ký tự; bản ghi và test vì vậy lấy ở trạng thái "ấm". Xem nhật ký tiến độ 02/12/2026.

**F1: nhớ kết quả biên dịch riêng từng cuốn ở web xem trước (chủ dự án bảo làm 02/12/2026).**
- **Đạt được gì:** web xem trước (`npm run dev`) chỉ biên dịch lại cuốn nào có file thay đổi; cuốn không đổi dùng lại kết quả đã nhớ (kể cả trang bài, xem nhanh dẫn chiếu và trả ảnh). Kết quả biên dịch **không đổi** so với trước (test chặn lùi S0 vẫn đạt). Cuốn lỗi **không được nhớ** (sửa xong là dựng lại ngay), lỗi ở một cuốn vẫn không ảnh hưởng cuốn khác, trùng `id` giữa các cuốn vẫn được báo như cũ. Không đổi cú pháp soạn bài, không thêm thư viện, các lệnh `book:*` giữ nguyên.
- **Chưa có:** nhớ hình và mô phỏng trên đĩa (F2); nạp ngôn ngữ tô màu theo nhu cầu (F3); ngừng dò khi tab ẩn (F5). Sửa một file vẫn dựng lại **cả cuốn** chứa nó (vài trăm ms đến 1,5 giây tùy cuốn) cho tới khi làm F2.
- **Chủ dự án tự kiểm:** chạy `npm run dev`, mở một bài, rồi mở lại: lần mở lại dưới 0,3 giây (dòng `GET /frame/... in` ở cửa sổ lệnh; trước đây 2 đến 4 giây). Chạy `npm run perf -- --url http://localhost:3000`: cột 2 và 3 dưới 0,3 giây. Sửa một chữ trong bài của cuốn A và lưu: khung xem trước tự đổi trong khoảng 2 giây; mở bài của cuốn B vẫn nhanh. `npm test` đạt.

**F2: nhớ kết quả hình `*.fig.ts` và mô phỏng `*.sim.ts` trên đĩa, phương án A (chủ dự án bảo làm 02/12/2026).**
- **Đạt được gì:** khi biên dịch, hình và mô phỏng **không chạy lại** nếu không có gì ảnh hưởng đổi; kết quả được nhớ trong `.mdx-books/_cache/` (đã nằm trong `.gitignore`), còn nguyên sau khi tắt rồi bật máy chủ và khi đăng sách. Khóa nhớ gồm: nội dung mọi file trong thư mục bài (trừ `lesson.mdx`, nên sửa chữ trong bài không chạy lại hình), mã chạy hình, màu truyền vào, phiên bản Node, nội dung `package-lock.json` gần nhất và dấu `node_modules/.package-lock.json` (cài lại gói thì nhớ cũ bỏ). Mỗi hình vẫn chạy trong tiến trình riêng có hạn giờ khi cần chạy. **Không nhớ** khi: không tìm thấy `package-lock.json` ở thư mục cha; file hình hoặc mô phỏng có `import` lên thư mục cha (`"../`), vì không biết file đó có đổi không; hình hoặc mô phỏng báo lỗi. Tắt hẳn bằng biến môi trường `MDX_BOOKS_NO_CACHE=1`; đổi nơi nhớ bằng `MDX_BOOKS_CACHE_DIR`. Thư mục nhớ tự dọn khi quá 300 file. Bộ test của dự án tắt bộ nhớ này (kết quả test vẫn là kết quả chạy thật), trừ test của chính nó.
- **Chưa có:** nạp ngôn ngữ tô màu theo nhu cầu (F3); ngừng dò khi tab ẩn (F5); lỗi tô màu mã (chờ quyết). Cuốn nào có file đổi vẫn dựng lại phần chữ của cả cuốn (khoảng 1 giây cho `calculus-models`).
- **Chủ dự án tự kiểm:** chạy `npm run perf` hai lần liên tiếp: lần 2 của `calculus-models` dưới 0,5 giây (nay 1,1 đến 1,4 giây) và `block-samples` giảm tương ứng; sửa một chữ trong `*.fig.ts` rồi chạy lại: chỉ hình đó chạy lại (vẫn nhanh); `npm test` đạt, trong đó test chặn lùi S0 và `disk-cache` (kết quả có nhớ giống hệt không nhớ, cả 5 cuốn).

**F3-B: sửa lỗi tô màu mã lần đầu (thay cho F3; chủ dự án duyệt và bảo làm 02/12/2026, đổi kế hoạch đã duyệt theo mục 2.7 của bản đánh giá tốc độ).**
- **Đạt được gì:** giới hạn thời gian tô mỗi dòng của `shiki` nâng từ 500 ms lên 60 giây (nguyên nhân gốc: lần tô đầu tiên của C++ mất hơn 500 ms nên dòng bị cắt dở), nên đoạn mã đầu tiên của mỗi tiến trình được tô **đúng** như các đoạn sau: kết quả lần biên dịch đầu **giống hệt** lần sau. Không đổi thư viện, không đổi cách soạn bài, chữ trong bài không đổi; chỉ các chỗ tô màu (số, chuỗi, tên hàm) bị bỏ sót trước đây nay được tô. Bản ghi `tests/support/compile-baseline.json` **không đổi** (nó lấy ở trạng thái đã đúng); test chặn lùi bỏ bước "làm nóng" vì không còn cần, và thêm test `tests/highlight-first-use.test.ts`.
- **Chưa có:** ngừng dò khi tab ẩn (F5); hỏi quyền đọc song song và ghi yêu cầu nén (G4, G2).
- **Chủ dự án tự kiểm:** mở "Hàm liên tục" trong `calculus-models`, khối C++ `return x * x * x + x - 1;`: số `1` có màu số; `npm test` đạt; đoạn C++ đầu tiên của sách giờ giống hệt sau lần tô thứ hai (test `highlight-first-use` và `compile-baseline` đạt).

**F5: ngừng dò thay đổi khi tab bị ẩn (chủ dự án bảo làm 02/12/2026).**
- **Đạt được gì:** khung xem trước (`demo/components/auto-refresh.tsx`) **không gọi `/api/version` khi tab hoặc cửa sổ đang ẩn**; khi quay lại thì dò ngay một lần rồi tiếp tục mỗi giây. Khi nhìn thấy trang, hành vi giữ nguyên như trước (dò mỗi giây, file đổi thì tải lại nội dung, giữ vị trí cuộn). Không đổi gì ngoài web xem trước; không ảnh hưởng thư viện hay sách đã đăng.
- **Chưa có:** hỏi quyền đọc song song và ghi yêu cầu nén (G4, G2).
- **Chủ dự án tự kiểm:** chạy `npm run dev`, mở một bài; chuyển sang tab khác (hoặc thu nhỏ cửa sổ) vài chục giây: ở cửa sổ lệnh không còn dòng `GET /api/version` mới; quay lại tab rồi sửa một chữ trong bài và lưu: trang tự đổi trong khoảng 1 đến 2 giây.

**G4 và G2: hỏi quyền đọc song song, ghi yêu cầu nén (chủ dự án bảo làm 02/12/2026).**
- **Đạt được gì:** (G4) `catalog` của cổng đọc hỏi `canRead` cho các bài của một cuốn **song song, tối đa 8 yêu cầu cùng lúc**, thay vì nối tiếp từng bài; kết quả (`access`, `locked`) giống hệt và giữ nguyên thứ tự; một bài báo lỗi vẫn chỉ làm bài đó thành "lỗi" như trước (không lộ nội dung); không đổi giao diện công khai (`canRead` giữ chữ ký cũ). **Hậu quả cho web:** `canRead` có thể bị gọi nhiều lần cùng lúc, nên phải an toàn khi chạy song song (truy vấn cơ sở dữ liệu thông thường đều an toàn); ghi rõ ở `host-guide.md`. (G2) `docs/technical/host-guide.md` có mục "Tốc độ" nêu yêu cầu bật nén gzip hoặc brotli (trang bài 302 KB còn 23 KB) và các khuyến nghị đã đo.
- **Chưa có:** tùy chọn `canReadMany` để web hỏi một lần cho cả sách (cần bạn duyệt riêng, làm khi web bán sách có `canRead` thật để đo); nhớ ngắn hạn `current.json` (câu hỏi Q1, chờ số đo với Supabase thật).
- **Chủ dự án tự kiểm:** `npm test` đạt, trong đó test mới của cổng đọc: sách 20 bài khóa với `canRead` chậm 50 ms hỏi xong dưới 0,4 giây (nối tiếp mất trên 1 giây) và kết quả giống hệt; mở `host-guide.md` thấy mục "Tốc độ".

### M3b: thư viện độc lập (chủ dự án cho phép làm ngay, 02/12/2026)

Chủ dự án yêu cầu (02/12/2026): xây dựng thư viện mdx-books **độc lập**, tiếp tục phát triển mà không phụ thuộc FastDocs; được sửa kế hoạch cho phù hợp. Mốc này thực hiện yêu cầu đó, **trước M4**. Bám mục 1: thư viện không đọc, không chờ, không sửa dự án nào bên ngoài.

**Ý nghĩa "độc lập":** thư viện là một sản phẩm tự đứng: có phiên bản rõ, có ghi thay đổi, có một **dự án mẫu chỉ dùng gói đã đóng** chứng minh dự án khác cài và dùng được, và có hướng dẫn tích hợp không nhắc dự án cụ thể nào. Dự án nào dùng nó (kể cả web bán sách) tự làm theo hướng dẫn, theo nhịp của mình.

**Đạt được:**

1. **`docs/technical/versioning.md`:** quy ước đánh số (đang ở 0.x: số giữa tăng khi có thay đổi làm bên dùng phải sửa; số cuối khi sửa lỗi hoặc thêm không phá vỡ), và hai số **hợp đồng dữ liệu**: `FORMAT_VERSION` (JSON bài và sách) và `publishFormat` (thư mục đã đăng): khi nào tăng, bên đọc xử lý số lạ ra sao. Cổng đọc **từ chối đọc** sách đăng bằng `publishFormat` lạ (có test).
2. **`docs/technical/changelog.md`:** ghi thay đổi từng bản từ 0.19.0 (đủ để bên dùng biết cần sửa gì khi nâng bản), kèm quy tắc ghi.
3. **Dự án mẫu `examples/host-next/`:** một web Next.js nhỏ **chỉ nhập từ tên gói** (`mdx-books/core`, `/reader`, `/server`, `/themes/classic.css`; không nhập `src/`, không nhập `demo/`): trang chọn sách, trang sách, trang bài qua **cổng đọc** (bài khóa hiện màn hình khóa), đường trả ảnh qua cổng. Người đọc giả lập bằng cookie `as=guest|buyer`. Test tĩnh (`tests/example-host.test.ts`, nằm trong `npm run check`) giữ quy tắc "chỉ nhập từ tên gói".
4. **Lệnh `npm run test:host`** (không nằm trong `npm run check` vì cần mạng và vài phút): đóng gói thư viện thành `.tgz`; chép dự án mẫu ra **thư mục tạm**; cài gói và Next.js; dùng lệnh `mdx-books publish` đã cài để đăng sách mẫu ra thư mục tạm; `next build`; chạy; dò bằng HTTP: khách thấy bài `free`, bài khóa hiện màn hình khóa và **không lọt câu nào của bài khóa** (cả trang lẫn dữ liệu trang), ảnh bìa xem được, đường ảnh/bài lạ báo không có; người đã mua đọc đủ; rồi tắt máy chủ và dọn. In kết quả từng bước; **thất bại ở bước nào thì thoát mã khác 0 và nói bước đó**. Không ghi gì ngoài thư mục tạm.
5. **`docs/technical/host-guide.md`:** hướng dẫn tích hợp cho một web bất kỳ: cài gói, nạp CSS theme, những thành phần cần `"use client"`, dùng cổng đọc, đọc sách từ thư mục hoặc Supabase, cách web tự quyết quyền đọc; dựa vào đúng dự án mẫu ở mục 3; nêu rõ **chỉ thử với Next.js 16** và điều kiện `node >= 22.18`, ESM, `react` 19.
6. **Gỡ phụ thuộc vào dự án cụ thể khỏi tài liệu đang dùng** (`docs/technical/`, `README.md`): chỗ nào gọi tên FastDocs thì viết lại thành "web dùng thư viện". Các bản đánh giá cũ (`docs/reviews/`) và các nhóm đã đóng trong `plan.md` giữ nguyên làm **ghi chép lịch sử**. Test tĩnh kiểm `docs/technical/` và `README.md` không còn tên đó.
7. **Việc chỉ bạn làm được, không bắt buộc ngay:** tạo kho git riêng tư trên mạng; nếu muốn phát hành gói qua kho gói riêng tư thì nói cách bạn muốn (cần tài khoản của bạn). Cho tới lúc đó `package.json` giữ `"private": true` để không lỡ đăng công khai.

**Chưa có (và không làm ở mốc này):** phát hành lên kho gói (cần tài khoản của bạn); giấy phép; đổi tên gói; hỗ trợ framework khác ngoài Next.js; tối ưu hiệu năng (F4, F5 trong [bản đánh giá M3](../reviews/2026-12-02-m3-overall.md)).

**Không thêm gói npm vào thư viện** (dự án mẫu có `package.json` riêng, chỉ cài trong thư mục tạm lúc chạy `test:host`). Dữ liệu JSON và `publishFormat` không đổi. Gói tăng lên 0.24.0.

**Chủ dự án tự kiểm:**

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run test:host` | Lần lượt các bước: đóng gói, cài, đăng, build, chạy, dò; cuối cùng ĐẠT, mã thoát 0; thư mục tạm bị dọn |
| 2 | Mở `examples/host-next/` và đọc các file | Chỉ nhập từ `mdx-books/...`; trang bài dùng cổng đọc và `LockedLesson` |
| 3 | Đọc `versioning.md`, `changelog.md`, `host-guide.md` | Hiểu được cách nâng bản, cái gì là hợp đồng dữ liệu, cách tích hợp; không thấy tên dự án cụ thể nào |
| 4 | Tìm "FastDocs" trong `docs/technical/` và `README.md` | Không còn (chỉ còn trong `docs/reviews/` và `docs/project/` làm lịch sử) |
| 5 | `npm run check` | Kiểm kiểu, test, build đều đạt |

**Không kiểm được trong mốc này:** web dùng thư viện thật của bạn (chưa có); Vercel; kho gói riêng tư; Firefox, Safari, bản in.
**Không kiểm được trong nhóm này:** đăng lên Supabase; web bán sách FastDocs đọc được bản đăng (nó cần được sửa trước); quyền đọc thật; Firefox, Safari, bản in.
### Các nhóm trong M2 (đã duyệt ngày 01/12/2026)

Chia nội dung dòng M2 ở bảng lộ trình thành 6 nhóm, làm lần lượt; không thêm, không bớt việc. Mỗi nhóm có tiêu chí riêng, duyệt trước khi làm. Cuối M2 có lần xem tổng thể: **đọc trọn một sách mẫu nhiều chương**.

| Nhóm | Đạt được | Lý do đặt ở vị trí này |
|---|---|---|
| 1. Đi lại trong sách | Mục lục, chuyển bài, dẫn chiếu sang bài khác | Là nền để đọc trọn một cuốn; các nhóm sau dựa vào |
| 2. Tùy chọn đọc | Đổi cỡ chữ, đổi chủ đề, đánh dấu bài đã học | Cần có khung đi lại trước |
| 3. Xem nhanh | Ô xem nhanh tại chỗ khi bấm dẫn chiếu, có nút đi tới | Dựa trên dẫn chiếu liên bài của nhóm 1 |
| 4. Bìa và ảnh | Trang bìa, trang sách; hình là ảnh có sẵn trong `Figure` | Cùng chung cách đưa file ảnh tới trang đọc |
| 5. Đầu, cuối sách | Lời nói đầu, bảng ký hiệu, thuật ngữ, danh sách định lý, tài liệu tham khảo (phụ lục tra cứu) | Có cú pháp **chưa thiết kế**, phải thiết kế và duyệt riêng |
| 6. Lệnh tạo mẫu | Lệnh tạo sách, chương, bài mới | Làm sau cùng, khi cấu trúc sách đã đủ |

### M2: xem tổng thể (đã duyệt ngày 01/12/2026, chọn cách A)

**Kết quả: mốc M2 đóng ngày 01/12/2026**, chủ dự án xác nhận đạt, gồm chỗ sửa F1. F2, F3, F4 để sau theo [bản rà soát](../reviews/2026-12-01-m2-overall.md). Chủ dự án không báo riêng kết quả từng dòng tự kiểm, gồm việc tắt JavaScript và đọc trên điện thoại thật.

Bảng này cụ thể hóa tiêu chí đóng mốc: "Đọc trọn một sách mẫu nhiều chương". Cuốn mẫu là "Giải tích nhập môn" (`books/calculus-intro/`), chuyển từ `mau-toan` như mục 7: 2 chương, 2 bài, 4 trang phụ, khoảng 1.000 từ.

**Chọn cuốn đọc thử (cần duyệt):**

| Cách | Được | Mất |
|---|---|---|
| **A. Giữ nguyên cuốn mẫu, xem thêm hai bài ở "Sách thử khối" (đề xuất)** | Đúng cuốn đã định cho M2; không đụng nội dung | Cuốn ngắn; trong bài không có ảnh và không có bài tập kèm gợi ý, lời giải, nên hai phần này phải xem ở sách khác ("Ảnh có sẵn", "Bài tập"), không xem được trong một mạch đọc |
| B. Thêm chương 3 bằng bản chép của chương mẫu M1 (`derivative-showcase`) | Đọc một mạch dài hơn, có lời đề từ, hình cát tuyến, bài tập có lời giải | Sửa sách mẫu (đổi `id` cho khỏi trùng nghĩa, sửa test và danh sách định lý); cùng một nội dung nằm ở hai cuốn. Vẫn không có ảnh trong bài |

**Việc AI làm** (không thêm tính năng):

1. Mở lại **mọi trang** của cuốn mẫu: 3 cỡ khung × 3 chủ đề ở cỡ chữ mặc định, thêm khung điện thoại cỡ Rất lớn; đi hết bằng liên kết, mục lục, xem nhanh.
2. Mở lại **dự án thử** bằng bản build chính thức với gói mới nhất (từ gói 0.14.1 có những bản chỉ mới build, chưa mở xem lại). Bản chép ở đó có thêm một ảnh thử khóa ở bài 2.
3. Gộp các mục "Chưa kiểm" của 6 nhóm thành một danh sách: mục nào kiểm thêm được thì kiểm, mục nào còn lại thì nói rõ.
4. Rà tài liệu cho khớp thực tế. Đã biết hai chỗ cũ: `theme.md` phần mở đầu còn ghi "mới có chữ và màu"; `plan.md` mục 9 còn ghi đang chờ lệnh bắt đầu M0.
5. Lưu kết quả thành một bản rà soát ở `docs/reviews/`, mỗi chỗ chưa đạt có mã F1, F2...

**Chỗ chưa đẹp hoặc lỗi tìm thấy thì ghi lại và báo, chưa sửa.** Bạn quyết mục nào sửa trước khi đóng mốc. Riêng tài liệu cũ ở việc 4 được sửa luôn.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Ở "Giải tích nhập môn", từ trang sách bấm "Bắt đầu đọc", đọc lần lượt tới hết bằng "Bài sau" | Đọc liền mạch, đủ trang, không lỗi, không phải quay ra danh sách giữa chừng |
| Trong lúc đọc: mở mục lục, xem nhanh vài dẫn chiếu và `[1]`, đổi cỡ chữ, chủ đề, đánh dấu đã học một bài, quay về trang sách | Lựa chọn còn nguyên khi sang trang; "Đọc tiếp" tới đúng bài chưa học |
| Xem đủ **9 trường hợp**: điện thoại, máy tính bảng, máy tính × Giấy, Sepia, Đêm | Không cuộn ngang cả trang, không chữ đè nhau, hình và công thức đọc được |
| Mở "Sách thử khối", bài "Ảnh có sẵn" và bài "Bài tập" | Ảnh đúng; gợi ý, lời giải mở lần lượt |
| Tắt JavaScript của trình duyệt rồi đọc ở dự án thử (`http://localhost:3100/sach`) | Đọc được chữ, công thức, hình; đi lại được bằng liên kết và mục lục |
| (Tự chọn) Đọc trên điện thoại thật bằng `npm run preview:lan` | Đọc được, chạm được các nút |
| Đọc bản rà soát của AI | Chọn mã nào sửa trước khi đóng mốc, mã nào để sau |

**Trước khi đóng mốc (chủ dự án quyết ngày 01/12/2026):** sửa F1 theo kế hoạch ở [bản rà soát M2](../reviews/2026-12-01-m2-overall.md). **F1 đã đạt ngày 01/12/2026.**

**Đóng mốc M2** khi chủ dự án xác nhận. **Mốc này không bao gồm:** quyền đọc thật, đăng sách, deploy (M3); tìm kiếm (M4); tương tác (M5); Firefox, Safari, trình đọc màn hình, bản in; điện thoại thật chỉ được tính nếu chủ dự án tự thử. Các ghi nhận R1, R3, R4 của M1 giữ nguyên.

**Không thêm gói npm, không đổi cú pháp, không đổi dữ liệu JSON.**
### M2 nhóm 6: lệnh tạo mẫu (đã duyệt ngày 01/12/2026, theo đúng đề xuất)

**Kết quả:** chủ dự án xác nhận đạt ngày 01/12/2026.

Bảng này cụ thể hóa dòng "6. Lệnh tạo mẫu": lệnh tạo sách, chương, bài mới.

**Đạt được:** một lệnh tạo ra đúng thư mục, đúng file và ghi tên vào danh sách đọc, để cuốn sách **build được ngay**, thay cho ba bước làm tay ở `book-structure.md`.

**Cách gõ (cần duyệt):**

| Cách | Được | Mất |
|---|---|---|
| **A. Một dòng lệnh có đủ thông tin (đề xuất)** | Nhanh; chép lại, ghi vào tài liệu được; công cụ AI dùng được; kiểm thử chắc chắn | Phải nhớ thứ tự các phần của lệnh (gõ thiếu thì lệnh in cách dùng) |
| B. Lệnh hỏi từng câu | Không phải nhớ thứ tự | Gõ chậm hơn; khó chép lại; thêm mã, khó kiểm thử hơn |

Theo cách A, ở dự án này:

```
npm run book:new -- book books/graph-theory "Lý thuyết đồ thị"
npm run book:new -- chapter books/graph-theory euler-paths "Đường đi Euler"
npm run book:new -- lesson books/graph-theory/chapter-01 vertex-degree "Bậc của đỉnh"
```

Dự án khác dùng gói: `mdx-books new book|chapter|lesson ...` với cùng các phần. Tên tiếng Việt đặt trong dấu nháy và là phần cuối lệnh; lệnh không dùng tùy chọn dạng `--tên`, để tránh việc PowerShell và npm đọc nhầm.

| Lệnh | Tạo ra |
|---|---|
| `book <thư mục> "Tên sách"` | `book.yaml`, `chapter-01/chapter.yaml`, `chapter-01/01-introduction/lesson.mdx`. `id` sách là tên thư mục cuối |
| `chapter <thư mục sách> <id> "Tên chương"` | Thư mục `chapter-NN` (số kế tiếp) có `chapter.yaml` và **một bài đầu** (`01-<id>-intro`, tên "Mở đầu"), vì chương rỗng không build được; ghi vào `chapters` của `book.yaml` |
| `lesson <thư mục chương> <id> "Tên bài"` | Thư mục `NN-<id>` (số kế tiếp) có `lesson.mdx`; ghi vào cuối `lessons` của `chapter.yaml` |

- Sách mới có chương `id` là `<id sách>-part-one` và bài `id` là `introduction`; chương mới có bài `id` là `<id chương>-intro`. Lệnh nhắc **đổi các `id` này cho đúng nghĩa trước khi đăng**, vì đăng rồi thì không đổi.
- Bài mẫu chỉ có phần đầu bài và một câu "Viết nội dung bài ở đây."

**An toàn:**

- **Không ghi đè:** thư mục đích đã có thì dừng.
- Kiểm hết rồi mới ghi; lỗi thì **không tạo, không sửa file nào**.
- Trong file YAML có sẵn, **chỉ thêm đúng một dòng** vào cuối danh sách; chú thích, thứ tự, khoảng trắng còn lại giữ nguyên. Danh sách viết kiểu `[a, b]` hoặc kiểu công cụ không sửa chắc được thì dừng và bảo thêm tay.
- Tên và `id` sai dạng (chữ hoa, dấu tiếng Việt, khoảng trắng) hoặc `id` đã dùng trong sách thì dừng.
- Thêm chương, bài vào sách **đang lỗi** thì dừng và báo lỗi đó, để bảo đảm sau khi tạo sách vẫn build được.

**Chưa có:** lệnh tạo trang phụ, hình, ảnh; chèn vào giữa danh sách; đổi tên, xóa, đổi thứ tự; chế độ hỏi từng câu; đăng sách (M3).

**Không thêm gói npm.** Dữ liệu JSON không đổi. Gói tăng lên 0.17.0.

**File dự kiến:** `src/compiler/` (lệnh `new`), `package.json` (lệnh `book:new`), test, tài liệu. Không đổi phần hiển thị.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Gõ lệnh tạo sách mới, rồi build và mở web xem trước | Build được ngay; sách hiện ở web xem trước, có trang sách |
| Thêm một chương và hai bài, rồi xem thay đổi của file YAML | Thứ tự đọc đúng; mỗi lần chỉ thêm một dòng; chú thích tự viết trong YAML còn nguyên |
| Đặt tên có dấu tiếng Việt, dấu hai chấm, ví dụ `"Euler: đường đi & chu trình"` | Tên hiện đúng từng ký tự |
| Chạy lại đúng lệnh vừa chạy | Dừng, báo đã có, không đổi file nào |
| Gõ `id` có dấu hoặc khoảng trắng, hoặc `id` đã dùng | Dừng, báo bằng tiếng Việt, không tạo gì |
| Ở dự án thử, dùng lệnh từ gói đã cài | Chạy được như ở dự án này |

Sau khi kiểm, chủ dự án xóa cuốn thử; AI không đưa cuốn thử vào git. **Không kiểm được trong nhóm này:** macOS, Linux.

Xong nhóm này thì còn **lần xem tổng thể M2** (đọc trọn một sách mẫu nhiều chương) trước khi đóng mốc.
### M2 nhóm 5: đầu và cuối sách (đã duyệt ngày 01/12/2026, theo đúng đề xuất)

**Ghi chú khi làm (01/12/2026):** đề xuất có hai chỗ trái nhau: một dòng nói trang phụ "được có `images/` riêng", trong khi `Figure` bị cấm (khối được đánh số) và mục "Chưa có" ghi trang phụ chưa có hình. AI làm theo phía chặt hơn: **trang phụ chưa có hình**. Chủ dự án đồng ý khi xác nhận đạt. Chữ trong đề xuất bên dưới giữ nguyên.

**Kết quả:** chủ dự án xác nhận đạt ngày 01/12/2026 và chọn **phương án 1** (dòng chữ). Phương án bảng đã gỡ; bảng phương án và dòng kiểm "Hai phương án" bên dưới giữ lại làm ghi chép lúc duyệt.

Bảng này cụ thể hóa dòng "5. Đầu, cuối sách": lời nói đầu, bảng ký hiệu, thuật ngữ, danh sách định lý, tài liệu tham khảo.

**Nhu cầu từ sách thật.** AI đã xem (chỉ đọc) cuốn lý thuyết đồ thị trong thư mục sách để bán. Đầu sách có lời nói đầu (văn xuôi, tiêu đề, danh sách), lộ trình học (bảng) và bảng ký hiệu (bảng có công thức). Cuối sách có bảng tra cứu định lý và thuật ngữ Việt – Anh (hai bảng soạn tay) và tài liệu tham khảo (danh sách chia nhóm). Chỉ xem các trang đã dựng sẵn của **một cuốn**.

**Đạt được:**

1. **Trang phụ** ở đầu và cuối sách, soạn bằng đúng cú pháp của bài. Lời nói đầu, bảng ký hiệu, thuật ngữ, lộ trình học đều là trang phụ; tên trang do người soạn đặt.
2. **Danh sách định lý** do công cụ tự lập.
3. **Tài liệu tham khảo** đánh số tự động, và dẫn tới được từ trong bài, hiện dạng `[1]`.

**Cách soạn (đổi cú pháp và cấu trúc sách, cần duyệt):**

```yaml
# book.yaml
front:
  - preface          # thư mục front-matter/preface/, bên trong có page.mdx
  - notation
back:
  - glossary         # thư mục back-matter/glossary/
  - references
theorem-list: true   # thêm trang "Danh sách định lý" ở đầu phần cuối sách
```

- `page.mdx` mở đầu bằng `id` và `title` như bài; được có `images/` riêng. Không khai `front`, `back`, `theorem-list` thì sách như hiện nay.
- Trang phụ **không thuộc chương nào**, nên **không dùng khối được đánh số** (định nghĩa, định lý, ví dụ, bài tập, công thức, bảng, hình); dùng thì build dừng. Bảng và công thức viết kiểu thường vẫn dùng được.
- Thêm **một thẻ mới** `Reference`, mỗi thẻ là một tài liệu, chỉ đặt trong trang phụ, bắt buộc có `id`, đánh số 1, 2, 3 theo thứ tự trong cả cuốn:

```mdx
<Reference id="ref-sample-book">

Tên tác giả, *Tên sách*, nhà xuất bản, năm.

</Reference>
```

- Dẫn tới tài liệu bằng thẻ **đã có**: `<Ref to="ref-sample-book" />`, hiện thành `[1]`; bấm thì xem nhanh như dẫn chiếu khác.

**Bảng ký hiệu và thuật ngữ làm cách nào (cần duyệt):**

| Cách | Được | Mất |
|---|---|---|
| **A. Soạn tay thành bảng trong trang phụ (đề xuất)** | Không thêm cú pháp; trình bày tự do, đúng như sách thật đang làm | Thêm ký hiệu, thuật ngữ trong bài thì phải tự nhớ thêm vào bảng; công cụ không kiểm; chữ trong bài không tự thành liên kết tới bảng |
| B. Đánh dấu ngay trong bài, công cụ tự gom | Bảng luôn khớp bài, bấm được hai chiều | Thêm vài thẻ mới phải thiết kế; mỗi chỗ phải đánh dấu tay; công thức làm ký hiệu khó gom, khó sắp thứ tự |

**Danh sách định lý:** gồm **Định lý, Bổ đề, Hệ quả** (không gồm định nghĩa, ví dụ), chia theo chương; mỗi dòng có số, tên khối nếu có, và liên kết tới khối. Khối không có `id` thì liên kết tới đầu bài và build cảnh báo. Danh sách **chỉ có số và tên, không có phát biểu**, nên hiện được cả mục thuộc bài khóa (mục 3.8).

**Đi lại và tiến độ:** mục lục ở trang đọc và trang sách hiện trang phụ ở đầu và cuối; nút chuyển bài đi qua cả trang phụ; "Bắt đầu đọc" tới trang đầu tiên theo thứ tự đọc. Trang phụ **không có** nút đánh dấu đã học và không tính vào "Đã học x/y bài".

**Quyền đọc:** trang phụ được coi như một bài: web kiểm quyền theo `id` trang; muốn cho đọc thử thì ghi `id` vào `preview`. **Lưu ý khi soạn:** bảng tra cứu soạn tay mà chép phát biểu định lý thì mở trang đó là đọc được các phát biểu ấy, nên đừng cho đọc thử nếu chúng thuộc bài trả phí.

**Cách trình bày** (chi tiết nổi bật): danh sách định lý dựng 2 phương án để chọn bằng mắt.

| Phương án | Cách trình bày |
|---|---|
| **1. Dòng chữ** (tạm dùng) | Như mục lục: dưới tên chương, mỗi mục một dòng "Định lý 1.2 (tên)" |
| **2. Bảng** | Mỗi chương một bảng hai cột: số, tên |

Đầu trang phụ dùng kiểu tiêu đề bài, không có dòng chương. Tài liệu tham khảo là danh sách, số trong ngoặc vuông đứng bên trái.

**Chưa có:** chỉ mục theo từ khóa có số trang; thuật ngữ, ký hiệu tự gom từ bài; ô giải nghĩa khi rê chuột vào thuật ngữ; trích dẫn kèm số trang; đọc file BibTeX; phụ lục có bài tập, định lý đánh số riêng (A.1, B.1; hiện đặt thành một chương thường). Sơ đồ, hình trong trang phụ cũng chưa có.

**Không thêm gói npm.** Dữ liệu JSON lên phiên bản 9, sách đã build phải build lại. Gói tăng lên 0.16.0.

**Nội dung mẫu:** thêm vào "Giải tích nhập môn" một lời nói đầu, một bảng ký hiệu, một trang tài liệu tham khảo và bật danh sách định lý. Chữ đều ghi rõ là giữ chỗ; **không bịa** tên tài liệu như thật.

**File dự kiến:** `src/core/`, `src/compiler/` (đọc trang phụ, thẻ `Reference`, lập danh sách); `src/reader/` (đầu trang phụ, danh sách, mục lục, chuyển bài); CSS của theme; `demo/`; `books/calculus-intro/`; test; tài liệu.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Mở trang sách "Giải tích nhập môn" | Mục lục có trang đầu sách, các chương, trang cuối sách và danh sách định lý, đúng thứ tự đã khai |
| Bấm "Bắt đầu đọc" rồi bấm "Bài sau" tới hết | Đi qua mọi trang đúng thứ tự; trang phụ không có nút đã học; số "Đã học x/y bài" chỉ đếm bài |
| Mở danh sách định lý, bấm một mục | Đủ định lý, bổ đề, hệ quả theo đúng số; tới đúng khối; không có phát biểu |
| Ở một bài, bấm `[1]` | Ô xem nhanh hiện tài liệu số 1; "Đi tới" đến đúng chỗ ở trang tài liệu |
| Hai phương án danh sách, đủ 3 chủ đề, 3 cỡ khung, cỡ chữ Rất lớn | Không cuộn ngang cả trang |
| Trong sách, đặt một định lý vào trang phụ, hoặc đặt `Reference` vào bài | Build dừng, báo đúng `tệp:dòng:cột` bằng tiếng Việt |
| Chép cuốn không có trang phụ rồi build | Chạy như cũ |
| Ở dự án thử, khóa giả lập một bài có định lý | Danh sách định lý vẫn có tên mục; dữ liệu tải về **không có phát biểu** của bài khóa |

**Không kiểm được trong nhóm này:** quyền đọc thật; Firefox, Safari, trình đọc màn hình, bản in; điện thoại thật chỉ khi chủ dự án tự thử.
### M2 nhóm 4: bìa và ảnh (đã duyệt ngày 01/12/2026, theo đúng đề xuất)

**Kết quả:** chủ dự án xác nhận đạt ngày 01/12/2026 và chọn **phương án 1** (trang tựa). Phương án bìa bên cạnh đã gỡ; bảng phương án và dòng kiểm "Hai phương án" bên dưới giữ lại làm ghi chép lúc duyệt.

Bảng này cụ thể hóa dòng "4. Bìa và ảnh".

**Đạt được:**

1. `Figure` nhận **ảnh có sẵn**, ví dụ `src="./images/graph.png"`; số hình, chú thích, dẫn chiếu, xem nhanh như hình vẽ.
2. **Trang sách:** bìa, tên sách, phụ đề, tác giả, lời giới thiệu, mục lục, nút "Bắt đầu đọc" (đã đánh dấu đã học thì là "Đọc tiếp", tới bài chưa học đầu tiên).
3. Sách không khai `cover` thì có **bìa chữ** dựng từ tên sách và tác giả theo theme.

**Ảnh tới trang đọc bằng đường nào (cần duyệt).** Ảnh của bài khóa phải được giữ kín như chữ của bài (mục 3.8).

| Cách | Được | Mất |
|---|---|---|
| A. Nhét ảnh vào JSON của bài | Ảnh tự được bảo vệ cùng bài; web không phải làm gì thêm | JSON và trang to thêm khoảng một phần ba dung lượng ảnh; trình duyệt không lưu đệm riêng từng ảnh, không tải dần được; sách nhiều ảnh sẽ chậm |
| **B. Để ảnh thành file riêng (đề xuất)** | Trang nhẹ, ảnh tải dần, lưu đệm được; khớp cách dùng đường dẫn có thời hạn đã chốt cho M3 | Web phải làm một đường trả ảnh có kiểm quyền. Web làm sai (ví dụ đặt ảnh vào thư mục công khai) thì ảnh bài khóa bị lộ |

Theo cách B:

- Build chép ảnh vào `.mdx-books/<id sách>/assets/<id bài>/`, đặt tên theo mã tính từ nội dung ảnh; ảnh bìa ở `assets/` riêng. Chia theo bài để web biết ảnh thuộc bài nào mà kiểm quyền.
- Thư viện **không đặt địa chỉ ảnh**. Web đưa vào hàm `assetUrl` (như `lessonHref`); không đưa thì chỗ ảnh hiện dòng báo thiếu cùng chữ `alt`.
- Ảnh bìa **công khai** (người chưa mua cũng thấy). Ảnh trong bài theo quyền đọc của bài.
- Tên file khó đoán **không phải** lớp bảo vệ. Phân quyền thật thuộc M3; nhóm này thử bằng giả lập.

**Quy tắc ảnh:**

| Mục | Đề xuất |
|---|---|
| Định dạng | PNG, JPG, WebP; build kiểm nội dung file đúng với đuôi file |
| File `.svg` có sẵn | **Chưa nhận.** SVG chứa được mã lệnh; mở thẳng địa chỉ ảnh trên tên miền của web thì mã có thể chạy. Ghi chú cũ ở M1 nhóm 6 có nhắc `.svg`, nên đây là thu hẹp, cần bạn đồng ý. Hình vẽ `*.fig.ts` vẫn dùng như cũ |
| Vị trí | Trong `images/` của bài; ảnh bìa tính từ thư mục sách |
| Dung lượng | Trên 500 KB thì cảnh báo; trên 5 MB thì dừng build. Công cụ **không** tự nén hay đổi cỡ ảnh |
| Hiển thị | Không phóng quá cỡ gốc, không rộng quá cột chữ; build ghi sẵn kích thước để trang không giật khi ảnh tải; không đổi màu ảnh theo chủ đề |

**Thêm vào `book.yaml` (đổi cú pháp, cần duyệt):** trường không bắt buộc `description` là lời giới thiệu bằng chữ trơn, dòng trống ngăn đoạn, không định dạng, không công thức. `cover`, `subtitle`, `authors` đã có sẵn trong cú pháp.

**Trang sách:** web đặt địa chỉ; thư viện đưa ra thành phần. Đây là chi tiết nổi bật, dựng **2 phương án** để chọn bằng mắt:

| Phương án | Cách trình bày |
|---|---|
| **1. Trang tựa sách** (tạm dùng) | Một cột canh giữa như trang đầu sách in: bìa, tên, tác giả, nút đọc, lời giới thiệu, mục lục |
| **2. Bìa bên cạnh** | Màn rộng: bìa bên trái; tên, tác giả, nút đọc bên phải; lời giới thiệu, mục lục ở dưới. Điện thoại: xếp một cột |

**Chưa có:** giá bán, nút mua, đánh dấu bài đọc thử, màn hình khóa (M3); bấm phóng to ảnh; nhiều ảnh cho chủ đề sáng, tối; tự nén ảnh; video; ảnh chèn giữa dòng chữ; lời nói đầu và phụ lục (nhóm 5).

**Không thêm gói npm.** Dữ liệu JSON lên phiên bản 8, sách đã build phải build lại. Gói tăng lên 0.15.0.

**Ảnh mẫu:** AI tự tạo vài ảnh nhỏ (mỗi ảnh dưới 100 KB) cho sách thử khối và một ảnh bìa; một cuốn để không có bìa. Không lấy ảnh từ nguồn ngoài.

**File dự kiến:** `src/core/`, `src/compiler/` (đọc và chép ảnh, thông tin trang sách), `src/reader/` (ảnh, trang sách, bìa chữ), CSS của theme, `demo/`, `books/`, test, tài liệu.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Mở sách thử khối, bài "Hình" | Ảnh hiện đúng, có số hình, chú thích; dẫn chiếu và xem nhanh tới hình có ảnh chạy được |
| Mở trang sách của một cuốn có bìa và một cuốn không bìa | Đủ thông tin đã khai; cuốn không bìa có bìa chữ |
| Bấm "Bắt đầu đọc"; đánh dấu đã học rồi quay lại | Tới bài đầu; sau đó nút là "Đọc tiếp", tới bài chưa học đầu tiên |
| Hai phương án trang sách, đủ 3 chủ đề, 3 cỡ khung, cỡ chữ Rất lớn | Không cuộn ngang; ảnh và bìa không tràn |
| Trong bài, đổi `src` thành file không có, file `.svg`, hoặc file chữ đổi đuôi thành `.png` | Build dừng, báo đúng `tệp:dòng:cột` bằng tiếng Việt |
| Ở dự án thử, khóa giả lập một bài có ảnh; xem dữ liệu trình duyệt nhận được và mở thẳng địa chỉ ảnh | Không nhận được ảnh của bài khóa; địa chỉ ảnh trả về từ chối; ảnh bìa vẫn xem được |

**Không kiểm được trong nhóm này:** quyền đọc thật, đường dẫn có thời hạn, kho lưu trữ thật (M3); Firefox, Safari, trình đọc màn hình, bản in; điện thoại thật chỉ khi chủ dự án tự thử.
### M2 nhóm 3: xem nhanh dẫn chiếu (đã duyệt ngày 01/12/2026, theo đúng đề xuất)

**Kết quả:** chủ dự án xác nhận đạt ngày 01/12/2026 và chọn **phương án 1** (ô nổi). Phương án mở dưới đoạn văn đã gỡ; bảng phương án và dòng kiểm "Hai phương án" bên dưới giữ lại làm ghi chép lúc duyệt.

Bảng này cụ thể hóa dòng "3. Xem nhanh". Yêu cầu đã chốt: xem nội dung tại chỗ, có nút đi tới, **không lộ nội dung bài khóa** (mục 3.8).

**Đạt được:** bấm một dẫn chiếu thì nội dung đích hiện ngay tại chỗ, không rời bài. Ô xem nhanh có nút **Đi tới** và nút đóng; đóng bằng phím `Esc` hoặc bấm ra ngoài; đóng rồi thì tiêu điểm trở về dẫn chiếu. Bấm kèm `Ctrl`, hoặc bấm nút giữa chuột, vẫn mở liên kết như thường.

| Đích | Ô xem nhanh hiện |
|---|---|
| Định nghĩa, định lý, bổ đề, hệ quả, ví dụ, phương pháp và các khối khác | Cả khối |
| Công thức, bảng, hình | Công thức, bảng, hình kèm số |
| Bài tập | **Chỉ đề bài**; không kèm gợi ý, lời giải |
| Cả một bài | Tên chương, tên bài, và khối "Mục tiêu bài học" nếu có |
| Thứ nằm trong gợi ý, lời giải của bài tập | Không xem nhanh; chỉ có nút "Đi tới", để không lộ đáp án |

Trong ô: ghi chú hiện ngay trong dòng; dẫn chiếu chỉ là chữ (không mở ô chồng ô); khối thu gọn được thì hiện sẵn.

**Nội dung lấy từ đâu (cần duyệt).** Nội dung đích có thể thuộc bài khác, kể cả bài người đọc **chưa mua**. Vì vậy nó **không được nhét sẵn vào dữ liệu của bài đang đọc**.

- Web đưa vào một hàm "lấy nội dung xem nhanh theo `id` bài và `id` đích", qua một thành phần chạy trên trình duyệt (như kho tiến độ ở nhóm 2).
- Máy chủ của web **tự kiểm quyền đọc**, rồi mới dùng hàm có sẵn của thư viện để cắt đúng phần đích ra khỏi bài. Câu trả lời là một trong ba: nội dung; **đã khóa** (ô chỉ ghi "Nội dung thuộc bài chưa mở khóa"); hoặc lỗi (ô ghi "Chưa tải được"). Cả ba vẫn có nút "Đi tới".
- Web không đưa hàm này thì dẫn chiếu hoạt động như hiện nay: bấm là đi tới.
- Phân quyền thật thuộc M3. Nhóm này chỉ dựng đường đi, và thử trường hợp "đã khóa" bằng giả lập.

**Khi mã chưa chạy trên trình duyệt:** dẫn chiếu là liên kết thường, bấm là đi tới.

**Cách trình bày** (chi tiết nổi bật, dựng 2 phương án để chọn bằng mắt):

| Phương án | Cách trình bày |
|---|---|
| **1. Ô nổi** (tạm dùng) | Màn rộng: ô nhỏ nổi gần dẫn chiếu. Điện thoại: tấm hiện từ mép dưới. Bài phía sau giữ nguyên vị trí |
| **2. Mở ngay dưới đoạn văn** | Nội dung chen vào ngay sau đoạn chứa dẫn chiếu, đẩy phần sau xuống |

Cả hai theo tinh thần `classic`: nền của chủ đề, đường kẻ mảnh, không bóng đổ đậm. Ô dài thì cuộn bên trong.

**Chưa có:** xem nhanh khi rê chuột; xem nhanh trong mục lục; dẫn chiếu sang cuốn khác; phân quyền thật (M3).

**Không thêm gói npm.** Dữ liệu JSON của bài không đổi dạng. Gói tăng lên 0.14.0.

**File dự kiến:** `src/core/` (hàm cắt phần đích); `src/reader/` (ô xem nhanh); CSS của theme; `demo/` (đường lấy nội dung, nút so phương án); test; tài liệu.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Ở "Giải tích nhập môn", bấm dẫn chiếu trong cùng bài và sang chương khác | Ô hiện đúng nội dung; bài không bị cuộn đi |
| Bấm "Đi tới" | Tới đúng khối; nút lùi quay về chỗ cũ |
| Bấm dẫn chiếu tới bài tập có lời giải | Chỉ thấy đề bài |
| Chỉ dùng bàn phím: `Enter` mở, `Tab` trong ô, `Esc` đóng | Làm được; tiêu điểm trở về đúng dẫn chiếu |
| Hai phương án, đủ 3 chủ đề, 3 cỡ khung, cỡ chữ Rất lớn | Không cuộn ngang cả trang; ô không tràn khỏi màn hình |
| Tắt JavaScript | Dẫn chiếu vẫn đi tới được |
| Ở dự án thử, giả lập một bài **đã khóa** rồi xem dữ liệu trình duyệt nhận được | Ô báo đã khóa; **không có chữ nào của nội dung khóa** trong trang hay trong dữ liệu tải về |
| Ở dự án thử, giả lập lỗi mạng | Ô báo chưa tải được, vẫn đi tới được |

**Không kiểm được trong nhóm này:** quyền đọc thật; Firefox, Safari, trình đọc màn hình, bản in; điện thoại thật chỉ khi chủ dự án tự thử.

### M2 nhóm 2: tùy chọn đọc (đã duyệt ngày 01/12/2026, theo đúng đề xuất)

**Kết quả:** chủ dự án xác nhận đạt ngày 01/12/2026 và chọn **phương án 1** (gập cạnh mục lục). Phương án hàng nút luôn hiện đã gỡ; bảng phương án và dòng kiểm "So hai phương án" bên dưới giữ lại làm ghi chép lúc duyệt.

Bảng này cụ thể hóa dòng "2. Tùy chọn đọc".

**Đạt được:**

- **Chủ đề:** người đọc đổi giữa Giấy, Sepia, Đêm ngay trên trang đọc. Hiện các nút này chỉ có ở web xem trước.
- **Cỡ chữ**, bốn mức; cả bài phóng theo, gồm tiêu đề, công thức, ghi chú, mã:

| Mức | Cỡ chữ thân bài |
|---|---|
| Nhỏ | 18px |
| Vừa (mặc định, như hiện nay) | 21px |
| Lớn | 24px |
| Rất lớn | 27px |

- **Đánh dấu đã học:** nút ở cuối bài, bấm lần nữa để bỏ. Mục lục đánh dấu ✓ bên bài đã học và ghi "Đã học 1/2 bài". Không tự đoán tiến độ theo việc cuộn trang.
- Lựa chọn được **nhớ** khi chuyển bài và khi mở lại.

**Điều phải giải quyết cho cỡ chữ:** cột chữ rộng theo cỡ chữ, còn bố cục có ghi chú ở lề đang bật từ mốc cố định 960px. Chữ lớn hơn thì mốc này phải lớn theo; cửa sổ không đủ rộng thì ghi chú nằm trong dòng. Cách làm cụ thể là việc kỹ thuật, kiểm bằng tiêu chí "không cuộn ngang" bên dưới.

**Lưu ở đâu (cần duyệt):**

| Dữ liệu | Mặc định | Web bán sách |
|---|---|---|
| Chủ đề, cỡ chữ | Lưu trong trình duyệt của máy đang đọc | Dùng mặc định: đây là lựa chọn theo từng máy |
| Bài đã học | Lưu trong trình duyệt | Được thay bằng nơi lưu riêng (cơ sở dữ liệu) qua một "kho tiến độ" gồm hai việc: lấy danh sách bài đã học, và ghi một bài là đã học hoặc bỏ |

Lưu trong trình duyệt nghĩa là đổi máy, đổi trình duyệt hoặc xóa dữ liệu duyệt web thì **mất**. Đồng bộ giữa các máy là việc của web bán sách khi có tài khoản. Vì kho riêng gồm các hàm, web dùng Next.js phải đưa nó vào từ một thành phần chạy trên trình duyệt (`"use client"`).

**Không chớp màu:** người chọn chủ đề Đêm hoặc cỡ chữ khác tải lại trang thì không thấy nền sáng hay cỡ chữ cũ lóe lên. Chuyển bài cũng vậy.

**Khi mã chưa chạy trên trình duyệt:** các nút tùy chọn và đánh dấu **không hiện**, vì chúng không làm được gì; bài vẫn đọc được ở chủ đề và cỡ chữ mặc định, đi lại như nhóm 1.

**Chỗ đặt nút chủ đề, cỡ chữ** (chi tiết nổi bật, dựng 2 phương án để chọn bằng mắt; bản mẫu cũ không có nút cỡ chữ):

| Phương án | Cách trình bày |
|---|---|
| **1. Gập cạnh mục lục** (tạm dùng) | Đầu trang có hai dòng cạnh nhau, "Mục lục" và "Tùy chọn đọc"; mở ra ngay tại chỗ |
| **2. Hàng nút luôn hiện** | Một hàng chữ nhỏ ở đầu trang: ba chủ đề, nút giảm và tăng cỡ chữ |

Cả hai theo tinh thần `classic`: chữ, đường kẻ mảnh, không tô nền.

**Chưa có:** đánh dấu trang (bookmark), tiến độ theo phần trăm, nhớ chỗ đang đọc dở, đổi giãn dòng, đổi phông, tự đổi chủ đề theo hệ thống; xem nhanh (nhóm 3).

**Không thêm gói npm.** Dữ liệu JSON không đổi dạng. Gói tăng lên 0.13.0.

**File dự kiến:** `src/reader/` (tùy chọn đọc, đánh dấu đã học, `book-toc.tsx`), CSS của theme; `demo/` (dùng tùy chọn của thư viện thay cho nút riêng, thêm nút so hai phương án); test; tài liệu.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Đổi chủ đề, cỡ chữ ngay trên trang đọc, rồi chuyển bài và tải lại trang | Lựa chọn còn nguyên |
| Chọn Đêm, tải lại trang vài lần và chuyển bài | Không lóe nền sáng |
| **Bốn cỡ chữ**, ở cửa sổ rộng 375, 768, 960, 1024 và 1280px | Không cuộn ngang cả trang; ghi chú không đè chữ, không bị cắt |
| Cửa sổ rộng, cỡ Vừa | Giống hệt trước nhóm này |
| Đánh dấu một bài đã học, mở mục lục | Có ✓ và số đếm đúng; bỏ đánh dấu thì mất; tải lại vẫn đúng |
| Mở hai thẻ trình duyệt cùng cuốn sách, đánh dấu ở thẻ này | Thẻ kia cập nhật theo |
| Chỉ dùng bàn phím | Đổi được chủ đề, cỡ chữ, đánh dấu; thấy rõ tiêu điểm |
| Tắt JavaScript | Không có nút tùy chọn và đánh dấu; bài đọc và đi lại bình thường |
| Ở dự án thử, thay kho tiến độ bằng một kho riêng | Đánh dấu được ghi vào kho riêng, không ghi vào nơi mặc định |

**Không kiểm được trong nhóm này:** Firefox, Safari, trình đọc màn hình, bản in; điện thoại thật chỉ khi chủ dự án tự thử.

### M2 nhóm 1: đi lại trong sách (đã duyệt ngày 01/12/2026, theo đúng đề xuất)

**Kết quả:** chủ dự án xác nhận đạt ngày 01/12/2026 và chọn **phương án 1** (mục lục gập ở đầu bài). Phương án trang riêng đã gỡ, gồm cả tùy chọn `collapsible` của `BookToc`; bảng phương án và dòng kiểm "Bấm hai phương án mục lục" bên dưới giữ lại làm ghi chép lúc duyệt.

**Đạt được:**

- **Dẫn chiếu sang bài khác** trong cùng cuốn thành liên kết, tới đúng khối. Hiện mới là chữ thường.
- **Mục lục** của cả cuốn: chương (số La Mã, tên) và các bài; bài đang đọc được đánh dấu, kèm các mục `##`, `###` của bài đó.
- **Chuyển bài:** bài trước, bài sau, đi qua cả ranh giới chương; bài đầu và bài cuối chỉ có một phía.

**Cách thư viện làm việc với web bán sách (cần duyệt).** Web tự quyết địa chỉ trang, nên thư viện không tự đặt địa chỉ. Web đưa vào một hàm "từ `id` bài ra địa chỉ"; thư viện đưa ra ba thành phần rời:

```tsx
const lessonHref = (lessonId: string) => `/sach/giai-tich/${lessonId}`;

<BookToc book={book} lesson={lesson} lessonHref={lessonHref} />
<LessonView lesson={lesson} lessonHref={lessonHref} />
<LessonNav book={book} lessonId={lesson.id} lessonHref={lessonHref} />
```

- Ba thành phần **không cần mã chạy trên trình duyệt**; không tắt JavaScript nào làm mất đường đi lại.
- Liên kết mặc định là thẻ `<a>` thường. Web được đưa thành phần liên kết riêng (ví dụ `Link` của Next.js) qua `linkComponent`, để chuyển bài không phải tải lại cả trang.
- Không đưa `lessonHref` thì `LessonView` giữ cách hiện nay.

**Giao diện mục lục** (chi tiết nổi bật, dựng 2 phương án để chọn bằng mắt; bản mẫu cũ đặt mục lục ở đầu trang, canh giữa):

| Phương án | Cách trình bày |
|---|---|
| **1. Gập ở đầu bài** (tạm dùng) | Dòng "Mục lục" trên đầu trang, mở ra ngay tại chỗ; đóng sẵn. Theo bản mẫu cũ |
| **2. Trang mục lục riêng** | Đầu bài chỉ có liên kết "Mục lục" dẫn sang một trang liệt kê cả cuốn |

Nút chuyển bài: đường kẻ mảnh phía trên; hai liên kết chữ ở hai đầu, ghi tên bài; không tô nền, theo tinh thần `classic`.

**Sách mẫu:** chép sách `mau-toan` của dự án cũ (2 chương, dẫn chiếu liên chương) vào `books/calculus-intro/` rồi chuyển cú pháp **trên bản chép**. Mỗi chương cũ là một bài.

| Trong bản gốc | Trong bản chuyển | Cái mất hoặc đổi |
|---|---|---|
| Phụ đề chương | Tên bài, như ở chương mẫu M1 | Phụ đề hiện thành tiêu đề bài |
| Nhãn "Phần I · Nền tảng" | Bỏ | Mất nhãn phần |
| `Sidenote` | Chú thích `[^...]` | Có thêm số chú thích |
| Hình SVG viết trong bài | File `*.fig.ts` trả về đúng các nét đó, đổi màu sang bảng màu | Không mất nét |
| `Callout` "Ghi chú chế độ đọc" (hướng dẫn thử tính năng của dự án cũ, không phải nội dung sách) | Bỏ | Mất đoạn này |
| `Ref`, `EqRef`, `TheoremRef` | `<Ref to="..." />` | Chữ dẫn chiếu theo cách đánh số mới |
| `id` tiếng Việt không dấu | `id` tiếng Anh | Không ảnh hưởng người đọc |
| Đoạn mã có tên file | Không tên file | Mất tên file |
| Công thức `tex="..."`; trường `access` | `Equation` bọc `$$`; bỏ `access` | Quyền đọc thuộc M3 |

`books/derivative/` (chương 1 có 2 bài) dùng để kiểm chuyển bài trong cùng chương.

**Chưa có:** cỡ chữ, chủ đề, đánh dấu đã học (nhóm 2); xem nhanh (nhóm 3); trang bìa (nhóm 4); khóa bài theo quyền đọc (M3); tìm kiếm (M4); lật trang. Các ghi nhận R1, R3, R4 không thuộc nhóm này.

**Không thêm gói npm.** Dữ liệu JSON không đổi dạng. Gói tăng lên 0.12.0.

**File dự kiến:** `src/reader/` (`lesson-view.tsx`, mục lục, chuyển bài, `blocks.css` hoặc file CSS mới); `demo/` (đưa địa chỉ vào thư viện, trang mục lục cho phương án 2); `books/calculus-intro/`; test; tài liệu.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Mở sách "Giải tích nhập môn", đọc từ bài đầu tới bài cuối chỉ bằng nút chuyển bài | Đúng thứ tự; bài đầu không có "bài trước", bài cuối không có "bài sau" |
| Bấm dẫn chiếu trỏ sang chương khác | Sang đúng bài, tới đúng khối; nút lùi của trình duyệt quay về chỗ cũ |
| Mở mục lục, bấm một bài, một mục trong bài | Tới đúng chỗ; bài đang đọc được đánh dấu |
| Bấm hai phương án mục lục, đủ 3 chủ đề và 3 cỡ khung | Chọn được; không cuộn ngang |
| Chỉ dùng bàn phím | Mở mục lục, đi tới bài khác, thấy rõ tiêu điểm |
| Tắt JavaScript | Vẫn đi lại được bằng mục lục và nút chuyển bài |
| Đối chiếu bản chuyển với bản gốc | Mọi chỗ khác nằm trong bảng trên |
| Ở dự án thử `D:\mdx-books-test` | Đọc trọn cuốn bằng địa chỉ do dự án đó đặt; dùng `Link` của Next.js thì chuyển bài không tải lại cả trang |

**Không kiểm được trong nhóm này:** Firefox, Safari, trình đọc màn hình, bản in; điện thoại thật chỉ khi chủ dự án tự thử.

### M1 nhóm 1: chữ và màu (đã duyệt ngày 01/12/2026)

Bảng này cụ thể hóa dòng "1. Chữ và màu" ở trên.

**Đạt được:** bài mẫu mang phông và màu của `classic`, có 3 chủ đề **Giấy, Sepia, Đêm** (tên trong mã: `paper`, `sepia`, `night`), bấm nút để đổi trên web xem trước. Giá trị lấy từ bản mẫu cũ đã được chủ dự án chọn: bảng màu "Son", chữ thân bài 21px, giãn dòng 1,65; chỉ dùng độ đậm 400 và 600; tiêu đề không in đậm; đoạn nối tiếp thụt đầu dòng, canh đều (màn hình hẹp canh trái nếu khoảng trắng giãn xấu).

**Chưa có:** bề rộng cột, đầu chương, lề (nhóm 2); kiểu dáng các khối, gồm nhãn chữ hoa và vạch lề (nhóm 3); nút đổi cỡ chữ (M2).

**Phông thêm từ npm** (giấy phép OFL-1.1, tra ngày 01/12/2026, chưa cài); phông đi kèm gói, không tải từ dịch vụ ngoài:

| Gói | Phiên bản | Dùng cho |
|---|---|---|
| `@fontsource/eb-garamond` | 5.3.0 | Chữ thân bài và tiêu đề |
| `@fontsource/source-code-pro` | 5.3.1 | Mã chương trình |
| `@fontsource/stix-two-math` | 5.3.0 | Công thức (cách A bên dưới) |

**Công thức: dựng cả hai cách để chủ dự án chọn bằng mắt:**

- **A. MathML với STIX Two Math**, như bản cũ. Viết lại phần sửa ba lỗi mà dự án cũ đã gặp: chữ Việt trong `\text` bị tách dấu, dấu đạo hàm bị đẩy cao, tên hàm dính vào biến. Trình duyệt tự dàn công thức, nên **kết quả có thể khác nhau giữa các trình duyệt**; công thức hóa học cần kiểm riêng.
- **B. HTML và phông của KaTeX**, như hiện nay. Giống nhau hơn giữa các trình duyệt, nhưng không dùng phông đã chọn ở bản cũ và đang lệch một số chữ như "ễ".

Trong nhóm này, A và B đặt cạnh nhau trên một trang so sánh. Tạm dùng A; chọn xong thì bỏ cách còn lại.

**Đã chốt ngày 01/12/2026: chọn B** (có sửa chữ Việt), vì khi thử thấy A làm mất nét gạch bỏ, khung và đường kẻ bảng. Mã A và trang so sánh đã gỡ; phông STIX không còn đi theo gói. Phông công thức vì thế khác bản cũ. Trong bảng tự kiểm bên dưới, "cách được chọn" là B, và dòng về trang so sánh **không còn áp dụng**. Phần "File dự kiến" ghi theo kế hoạch lúc duyệt.

**Bản đối chiếu:** trang mẫu cũ cần máy chủ phát triển của dự án cũ mới hiện được. Để không chạy gì trong thư mục cũ, chép CSS mẫu gốc (`co-dien/phong-cach.css`) và đoạn nội dung mẫu vào một trang đối chiếu trong `demo/`. Trang này là **bản dựng lại từ CSS gốc**, không phải trang cũ đang chạy.

**File dự kiến:** `src/reader/themes/classic/` (CSS phông, màu, chữ); sửa `lesson-view.tsx`, `render-math.ts`, `package.json` (xuất `mdx-books/themes/classic.css`, chép CSS khi dựng); thêm `src/compiler/mathml-fixes.ts`; trong `demo/`: nút chủ đề, trang đối chiếu, trang so sánh công thức; thêm test; viết `docs/technical/theme.md`.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Mở bài mẫu, bấm ba nút chủ đề | Nền và chữ đổi ngay; chữ đọc rõ ở cả ba |
| Đặt cạnh trang đối chiếu, từng chủ đề | Phông, cỡ chữ, màu nền, màu chữ, màu nhấn trông giống nhau |
| Gõ "Ễ Ữ Ặ Ợ ỷ" vào chữ thường, chữ nghiêng, chữ đậm, tiêu đề và `\text{...}` trong công thức (với cách được chọn) | Dấu không lệch, không chồng, không đổi sang phông khác giữa chừng |
| ~~Mở trang so sánh công thức~~ (không còn áp dụng: đã chốt B ngày 01/12/2026) | |
| Ở khung điện thoại, chủ đề Đêm | Đọc được; bài không cuộn ngang |
| Tắt mạng Internet, tải lại trang | Phông vẫn đúng |
| Cài lại gói ở `D:\mdx-books-test`, nạp CSS theme (theo lệnh được chỉ ra) | Dự án thử cũng có phông và màu như web xem trước |

**Không kiểm được trong nhóm này:** điện thoại thật; AI chỉ xem được bằng trình duyệt trong ứng dụng, nên Firefox, Safari phải do chủ dự án thử nếu cần.

### M1 nhóm 2: bố cục (đã duyệt ngày 01/12/2026)

Bảng này cụ thể hóa dòng "2. Bố cục". Giá trị lấy từ CSS mẫu cũ (bố cục "lề sách" mà chủ dự án đã chọn ở dự án cũ).

**Đạt được:**

- **Cột đọc** rộng 29em (khoảng 609px ở chữ 21px). Màn hình từ 960px: cột chữ lệch trái, lề phải rộng 220px cho ghi chú, cả khối canh giữa trang. Hẹp hơn: một cột canh giữa, ghi chú nằm trong dòng và thụt vào.
- **Đầu chương:** chữ "Chương" kiểu nhãn, số La Mã lớn màu nhấn, tiêu đề mảnh, họa tiết hình thoi giữa hai đường kẻ đôi. Hiện dần một lần khi mở, dưới một giây, không chạy khi người đọc chọn giảm chuyển động.
- **Ghi chú ở lề:** chú thích `[^ten]` (đã có trong cú pháp, chưa được hỗ trợ) hiện thành ghi chú đánh số ở lề.
- **Khoảng trắng dọc** giữa tiêu đề, đoạn và khối theo mức "Vừa" của bản mẫu.

**Chưa có:** mục lục, nút chuyển bài, trang bìa (M2); viền, vạch, nhãn của khối (nhóm 3); lời đề từ và chữ cái đầu lớn (cú pháp chưa có); bản in. **Không có phụ đề chương**, vì `chapter.yaml` chưa có trường này.

**Kiểu đầu trang: dựng 3 phương án để chọn bằng mắt.** Bản cũ mỗi chương là một trang, còn bản mới mỗi **bài** là một trang, nên bản mẫu cũ không quyết định được điểm này.

| Phương án | Bài đầu chương | Các bài sau |
|---|---|---|
| **A** (tạm dùng) | Đầu chương đầy đủ (số La Mã, tên chương, họa tiết), rồi tên bài | Một dòng nhỏ "Chương I · tên chương", rồi tên bài |
| **B** | Mỗi bài một đầu trang lớn: số La Mã, tên bài, tên chương, họa tiết | Giống bài đầu |
| **C** | Mọi bài giống nhau, gọn: dòng nhỏ ghi chương, tên bài, họa tiết | Giống bài đầu |

**Đã chốt ngày 01/12/2026: kiểu A.** Mã của B, C và nút đổi kiểu đã gỡ. Trong bảng tự kiểm bên dưới, dòng đầu đổi thành: bài đầu chương và bài thứ hai hiện đúng như hàng A.

**Công cụ thêm từ npm:** `remark-gfm` 4.0.1 (MIT, tra ngày 01/12/2026, chưa cài) để đọc chú thích. Gói này còn bật bảng, gạch ngang chữ, ô đánh dấu; những thứ chưa hỗ trợ **vẫn phải bị báo lỗi**. Bảng thuộc nhóm 3.

**Thay đổi dữ liệu:** JSON của bài thêm tên chương và vị trí bài trong chương, nên số phiên bản định dạng tăng từ 1 lên 2.

**File dự kiến:** `src/core/document.ts`, `src/compiler/` (đọc chú thích, thêm dữ liệu chương); `src/reader/` thêm đầu trang bài và ghi chú lề; `src/reader/themes/classic/` thêm CSS bố cục; trong `demo/`: nút đổi phương án đầu trang, nút khung "Máy tính rộng (1280)" vì khung xem hiện hẹp hơn 960px, cập nhật trang đối chiếu; thêm test; cập nhật tài liệu.

**Sách mẫu:** thêm một bài thứ hai cho chương 1 và một chương 2 có một bài vào `books/derivative/`, để kiểm đầu trang của bài sau và số La Mã II. Nội dung ngắn do AI viết, chủ dự án cần xem lại phần toán.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Mở bài đầu chương, rồi mở bài thứ hai | Đúng như hàng A của bảng trên (đã chốt A) |
| Mở bài ở chương 2 | Số La Mã **II**; khối đầu tiên đánh số **2.1** |
| Đặt cạnh trang đối chiếu, ở cửa sổ rộng | Bề rộng cột, vị trí ghi chú, đầu chương và khoảng cách giống bản mẫu (khối còn khác) |
| Thêm một chú thích vào đoạn thường và một chú thích trong khối `Definition` | Cửa sổ rộng: cả hai nằm ở lề phải, thẳng hàng, không đè nhau. Hẹp: nằm trong dòng, thụt vào |
| Đặt ba chú thích sát nhau | Không đè lên nhau |
| Xem khung điện thoại, máy tính bảng, máy tính, máy tính rộng | Không cuộn ngang cả trang; công thức dài cuộn trong chỗ của nó |
| Đếm số chữ một dòng ở cửa sổ rộng | Khoảng 60 đến 80 ký tự |
| Gõ bảng Markdown hoặc `~~chữ~~` | Build báo chưa hỗ trợ |
| Bật "giảm chuyển động" của hệ điều hành, mở lại bài | Đầu chương hiện ngay, không có hiệu ứng |

**Không kiểm được trong nhóm này:** điện thoại thật, Firefox, Safari, bản in.

### M1: xem tổng thể (đã duyệt ngày 01/12/2026, theo đúng đề xuất)

**Kết quả: mốc M1 đóng ngày 01/12/2026**, chủ dự án xác nhận đạt, gồm chỗ sửa R2. R1, R3, R4 giữ nguyên.

Bảng này cụ thể hóa tiêu chí đóng mốc: "Chương mẫu được duyệt trên 3 cỡ màn hình, 3 chủ đề". Chương mẫu là bài `03-dao-ham.mdx` của dự án cũ (mục 7).

**Việc làm:** chép bài vào một sách mới `books/derivative-showcase/` rồi chuyển cú pháp **trên bản chép**; không sửa bản gốc, không tự sửa nội dung chuyên môn. `books/derivative/` giữ nguyên.

**Hai thẻ mới (cú pháp, cần duyệt).** Bài dùng lời đề từ và đoạn dẫn nhập, cú pháp hiện chưa có. Bản mẫu cũ đã thiết kế cả hai.

| Thẻ | Cách viết | Kiểu dáng theo bản mẫu cũ |
|---|---|---|
| `Epigraph` (lời đề từ) | `<Epigraph source="...">`, nội dung là đoạn văn; `source` không bắt buộc | Lùi về bên phải, chữ nghiêng nhỏ, canh phải; nguồn viết hoa nhỏ |
| `Lead` (đoạn dẫn nhập) | `<Lead>`, nội dung là đoạn văn | Chữ cái đầu lớn, màu nhấn |

Cả hai không đánh số, không nhận `id`, `title`, không chứa khối khác.

**Cách chuyển những chỗ còn lại** (không thêm tính năng):

| Trong bản gốc | Trong bản chuyển | Cái mất hoặc đổi |
|---|---|---|
| Tiêu đề "Đạo hàm", phụ đề "Tốc độ thay đổi tại một khoảnh khắc" | Tên chương là "Đạo hàm"; phụ đề làm tên bài | Phụ đề hiện thành tiêu đề bài |
| Chương 3 | Sách chỉ có một chương nên hiện "Chương I" | Số chương; số khối thành 1.x |
| Tiêu đề mục ghi "3.1.", "3.2.", "3.3." | Bỏ số, vì bài không tự đánh số | Mục không còn số |
| `Sidenote` | Chú thích `[^...]`, hiện ở lề | Có thêm số chú thích |
| Hình cát tuyến **tương tác** (thanh kéo, nút chọn) | Hình tĩnh `*.fig.ts` vẽ bằng `fastcalc.js`: đường cong, cát tuyến tại h = 1,2 (giá trị mở đầu của bản cũ), tiếp tuyến | Mất tương tác (thuộc M5). Nhãn A, B và tên đường **có thể không làm được**, do hạn chế của thư viện; khi đó giải thích ở chú thích hình. Chưa thử |
| Chú thích của hình và mô tả bằng chữ | Lấy từ file `hinh.tsx` của bản gốc | Bỏ phần số thay đổi theo thanh kéo |
| Đoạn mã có tên file `sai_phan.py` | Đoạn mã Python, không tên file | Mất dòng tên file |
| Công thức `<Equation tex="...">` | `Equation` bọc công thức `$$` | Không mất gì |
| Bài tập có độ khó 2/5, ô nhập đáp số, chấm đúng sai | `Exercise` mức `basic`, `Hint` và `Solution` lấy nguyên ý từ `hinh.tsx` | Mất ô nhập và chấm bài; thang 5 mức đổi thành mức có tên |

**Chưa có:** tính năng mới ngoài hai thẻ trên. Lỗi hoặc chỗ chưa đẹp phát hiện khi xem thì **ghi lại, báo chủ dự án**, không tự mở rộng phạm vi.

**Thay đổi dữ liệu:** thêm hai loại khối, phiên bản định dạng tăng từ 6 lên 7. Gói tăng lên 0.11.0. Không thêm gói npm.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Đọc trọn bài mẫu, đối chiếu với file gốc | Đủ nội dung; mọi chỗ khác bản gốc đều nằm trong bảng trên |
| Xem đủ **9 trường hợp**: điện thoại, máy tính bảng, máy tính × Giấy, Sepia, Đêm | Không cuộn ngang cả trang, không chữ đè nhau, hình và công thức đọc rõ |
| Bấm gợi ý, lời giải, chứng minh | Đóng mở đúng |
| Đối chiếu tinh thần với bản mẫu cũ | Chủ dự án chấp nhận |
| Gõ sai: `Epigraph` chứa khối khác; `Lead` có `title` | Báo lỗi kèm dòng |

**Đóng mốc M1** khi chủ dự án xác nhận. **Mốc này không bao gồm:** Firefox, Safari, trình đọc màn hình, bản in; điện thoại thật chỉ được tính nếu chủ dự án tự thử.

**Ghi chú về trang đối chiếu:** trang `/compare` dựng lại bản cũ từ CSS cũ và dữ liệu mới, **không phải** bản cũ đang chạy. AI chưa thử chạy dự án cũ.

**AI ghi nhận khi xem 9 trường hợp** (chưa sửa; chủ dự án quyết):

| Mã | Chỗ chưa đẹp | Ở đâu |
|---|---|---|
| R1 | Công thức định nghĩa đạo hàm rộng hơn cột (306px trong 266px); phải vuốt ngang trong khung mới thấy hết | Khung 375px |
| R2 | Dấu chấm câu đứng ngay sau công thức trong dòng bị rớt xuống dòng riêng khi công thức sát mép phải (thấy ở "bằng 9."). Có thể gặp ở bài bất kỳ | Khung 375px |
| R3 | Đoạn mã phải vuốt ngang; chữ mã 14px | Khung 375px |
| R4 | Chữ trong hình khoảng 12,5px, nhỏ hơn chữ thân bài | Khung 375px |

**Chủ dự án quyết ngày 01/12/2026: sửa R2 trước khi đóng M1.** R1, R3, R4 giữ nguyên.

**Tiêu chí sửa R2:** dấu câu viết liền ngay sau công thức trong dòng (`. , ; : ! ?`, ngoặc và nháy đóng, dấu ba chấm) luôn ở cùng dòng với phần cuối công thức. Công thức dài **vẫn ngắt được** ở bên trong như trước, không sinh cuộn ngang mới. Không đổi cách viết bài, không đổi dữ liệu JSON.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Mở chương mẫu ở khung điện thoại, mở lời giải bài tập | Dấu chấm sau số 9 không đứng một mình một dòng |
| Kéo hẹp, rộng dần cửa sổ trình duyệt trên bài có nhiều công thức | Không dấu câu nào đứng đầu dòng sau công thức |

**R2: AI đã sửa ngày 01/12/2026**, chờ chủ dự án kiểm. Khác dự kiến "không đổi gì ngoài dấu câu": theme chừa thêm 2px ở mép phải đoạn văn, để sửa chỗ KaTeX thò ra khi chỉ số dưới nằm sát mép. Không có phần này thì một bài hiện thêm một thanh cuộn thừa.

### M1 nhóm 6: hình (đã duyệt ngày 01/12/2026, theo đúng đề xuất)

**Kết quả:** chủ dự án xác nhận đạt ngày 01/12/2026.

Bảng này cụ thể hóa dòng "6. Hình".

**Đã thử trước khi đề xuất** (thư mục tạm, không đưa vào dự án; `fastcalc.js` 1.0.0, Node 22.20.0):

| Phép thử | Kết quả |
|---|---|
| Khai màu bằng biến của theme (`var(--...)`) | Thư viện **bỏ màu đó, không báo lỗi**: nét và chữ biến mất. Một số tùy chọn khác thì báo lỗi |
| Khai màu bằng mã màu thật cho đủ 9 vai | Giữ nguyên; không còn màu mặc định (thử với đồ thị có không điểm; chưa thử tiếp tuyến) |
| Khai đủ khung `xMin`, `xMax`, `yMin`, `yMax`, `yClip` | Khung đúng như khai. Chỗ đồ thị bị cắt ở M0 là do để thư viện tự chọn khung |
| Node chạy thẳng file `.ts` ngoài dự án | Được, kèm một cảnh báo của Node |
| File hình `import "fastcalc.js"` khi thư mục sách nằm ngoài dự án đã cài thư viện | Lỗi không tìm thấy gói |

**Hỗ trợ thêm:** thẻ `Figure` theo `syntax.md` mục 9, với `src` là file `*.fig.ts`: đánh số riêng (Hình 1.1), chú thích được để trống, `alt` bắt buộc, `Ref` tới hình.

**Cách viết file `*.fig.ts` (cú pháp mới, cần duyệt):** file trả về một chuỗi SVG; công cụ đưa vào bảng màu và tiền tố mã.

```ts
import { FastCalc } from "fastcalc.js";
import { renderSvgString } from "fastcalc.js/svg";

export default function figure({ fastcalcTheme, idPrefix }) {
  const calc = new FastCalc({ locale: "en" });
  calc.newFunction({ name: "f", expression: "x^2" });
  const scene = calc.plot("f", {
    range: [-3, 3],
    theme: fastcalcTheme,
    viewport: { xMin: -3, xMax: 3, yMin: -1, yMax: 9.5 },
    yClip: 100,
  });
  return renderSvgString(scene, { idPrefix });
}
```

| Công cụ đưa vào | Dùng để |
|---|---|
| `colors` | Các màu của bảng: chữ, chữ phụ, đường mảnh, màu nhấn, màu nhấn phụ. Dùng cho thư viện bất kỳ |
| `fastcalcTheme` | Cùng bảng màu, xếp sẵn theo 9 vai của `fastcalc.js` (chỉ là dữ liệu) |
| `idPrefix` | Để hai hình trên một trang không trùng mã bên trong |

Màu công cụ đưa vào là **mã đánh dấu**; sau khi nhận SVG, công cụ đổi chúng thành biến màu của theme, nên hình đổi màu theo chủ đề.

**Công cụ kiểm SVG, sai thì dừng build kèm tên file** (không âm thầm cắt bỏ):

- Chỉ chấp nhận danh sách thẻ và thuộc tính vẽ hình; không mã chạy, không thuộc tính sự kiện, không liên kết hay tài nguyên ngoài.
- Màu chỉ được là màu trong bảng, `none` hoặc `currentColor`. Nhờ vậy không có hình mất chữ ở chủ đề Đêm.
- Mã bên trong SVG phải bắt đầu bằng `idPrefix`.
- File hình lỗi, chạy quá thời gian, hoặc không trả về SVG: báo lỗi.

**Cách chạy:** mỗi file hình chạy trong một tiến trình Node riêng lúc build, trên máy người soạn. Người đọc chỉ nhận SVG đã nằm trong JSON của bài, nên hình của bài khóa được bảo vệ cùng bài. File hình là **mã chạy trên máy bạn**: chỉ build sách mà bạn tin.

**Kéo theo, cần duyệt cùng:**

- Thêm `fastcalc.js` (gói trong `vendor/`) làm **công cụ phát triển** của dự án, để sách mẫu dùng được. Thư viện `mdx-books` không phụ thuộc vào nó, nên **không cần** khai `peerDependencies` (thay phương án dự kiến ở mục 3.3). Nơi nào biên dịch sách có hình thì tự cài `fast*`.
- Nâng yêu cầu Node từ 22.12 lên **22.18**, là bản chạy thẳng được file `.ts` (theo hiểu biết hiện tại; mới thử trên 22.20.0). Không thêm gói npm nào để chạy file `.ts`.
- Thư mục sách có hình phải nằm trong một dự án đã cài thư viện vẽ; nếu không, báo lỗi nói rõ.

**Chưa có, và đề xuất chuyển sang M2:** hình là **ảnh có sẵn** (`images/*.png`, `.jpg`, `.svg`). `syntax.md` có cho phép, nhưng ảnh cần cách đưa file đến trang đọc và giữ kín với bài khóa, đi cùng ảnh bìa ở M2. Đến lúc đó, `src` là ảnh bị báo "chưa hỗ trợ". Đây là **thay đổi lộ trình**, cần chủ dự án đồng ý.

**Cũng chưa có:** công thức KaTeX bên trong hình (chữ trong hình là chữ thường), hình tương tác (M5), phóng to hình, ba thư viện `fast*` còn lại.

**Thay đổi dữ liệu:** thêm khối `Figure` kèm SVG, phiên bản định dạng tăng từ 5 lên 6. Gói tăng lên 0.10.0.

**Sách mẫu:** thêm vào `books/block-samples/` một bài "Hình" có ít nhất hai hình trên một trang, trong đó có một hình nhiều thành phần (đường cong, điểm, nhãn). Nội dung do AI viết, chủ dự án cần xem lại.

**File dự kiến:** `src/core/`; `src/compiler/` (đọc `Figure`, chạy và kiểm file hình); `src/reader/` và `blocks.css`; `package.json`; `books/block-samples/`; test; tài liệu, gồm `syntax.md` cho cách viết file hình.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Mở bài "Hình" | Hình đánh số riêng, có chú thích; đường cong không bị cắt ngoài khung đã khai |
| **Đổi 3 chủ đề** | Nét, chữ trong hình đổi màu theo và đọc rõ |
| Khung điện thoại | Hình thu vừa cột, không cuộn ngang; chữ trong hình còn đọc được |
| Bấm dẫn chiếu tới hình | Nhảy tới đúng hình |
| Sửa hàm số trong file `.fig.ts` rồi lưu | Hình trên web xem trước đổi theo |
| Gõ sai trong file hình; đặt một màu ngoài bảng; `src` trỏ file không có; bỏ `alt` | Báo lỗi, chỉ rõ file |
| Ở dự án thử `D:\mdx-books-test` | Hai hình hiện đúng, đổi chủ đề được |
| Tự viết một hình cho sách thật | Làm được theo `syntax.md` |

**Không kiểm được trong nhóm này:** điện thoại thật (trừ khi chủ dự án tự mở bằng `npm run preview:lan`), Firefox, Safari, trình đọc màn hình, bản in.

**Sau nhóm 6:** lần xem tổng thể để đóng mốc M1.

### M1 nhóm 5: bài tập (đã duyệt ngày 01/12/2026, gồm cách thử chạm)

**Kết quả:** chủ dự án xác nhận đạt ngày 01/12/2026.

Bảng này cụ thể hóa dòng "5. Bài tập". Quy tắc viết và thứ tự mở lấy theo `syntax.md` mục 8.

**Hỗ trợ thêm:** thẻ `Gợi ý` (`Hint`), chỉ đặt trong `Exercise`, chứa nội dung thường; thứ tự trong bài tập là đề bài, các gợi ý, các lời giải. Kèm kiểu cho `Exercise`, `Solution` (đã đọc được, đang dùng viền tạm).

**Kiểu dáng:**

| Thành phần | Kiểu dáng | Nguồn |
|---|---|---|
| Bài tập | Đường kẻ đôi trên và dưới, không đóng hộp | Bản mẫu cũ |
| Đầu bài tập | "Bài tập 1.1" chữ hoa màu nhấn; tên trong ngoặc; mức độ bằng chữ, ví dụ "· Cơ bản" | Như các khối đã làm |
| Dòng mở gợi ý, lời giải | Như dòng đóng mở của chứng minh: dấu cộng, trừ; chữ nghiêng. Tên: "Gợi ý", hoặc "Gợi ý 1", "Gợi ý 2" khi có nhiều; "Lời giải" | Đề xuất |
| Nhiều lời giải | Một dòng "Lời giải"; mở ra là các tab như ở nhóm 4. Tab không có `title` tên "Cách 1", "Cách 2" | `syntax.md` |

**Cách mở:**

- Mọi gợi ý và lời giải **đóng sẵn**.
- Lúc đầu chỉ thấy dòng "Gợi ý 1". Mở nó thì dòng "Gợi ý 2" mới hiện; mở hết gợi ý thì dòng "Lời giải" mới hiện. Bài không có gợi ý thì thấy ngay dòng "Lời giải".
- Phần đã mở thì đóng, mở lại tùy ý; đóng lại không làm ẩn các dòng đã hiện. Tải lại trang thì trở về ban đầu, vì chưa lưu tiến độ.
- **Khi mã chưa chạy trên trình duyệt:** mọi dòng hiện ra nhưng vẫn đóng. Không lộ đáp án, không mất nội dung; chỉ không ép được thứ tự.
- Dẫn chiếu tới thứ nằm trong phần đang ẩn: mở phần đó, các gợi ý đứng trước được tính là đã hiện.
- Đây chỉ là cách hiển thị, không phải lớp bảo vệ (mục 3.8).

**Chưa có:** chấm điểm, ô nhập đáp án, lưu tiến độ, bản in; hình (nhóm 6).

**Không thêm gói npm.**

**Thay đổi dữ liệu:** thêm loại khối `Hint`, phiên bản định dạng tăng từ 4 lên 5. Gói tăng lên 0.9.0.

**Sách mẫu:** thêm vào `books/block-samples/` một bài có đủ các trường hợp: không gợi ý, một và nhiều gợi ý; không, một và nhiều lời giải; đủ ba mức độ và một bài không ghi mức. Nội dung do AI viết, chủ dự án cần xem lại.

**File dự kiến:** `src/core/`; `src/compiler/parse-lesson.ts`; `src/reader/` (phần mở lần lượt); `src/reader/themes/classic/blocks.css`; `demo/app/preview.css` (gỡ viền tạm); test; tài liệu. Hai test đang lấy `Hint` làm ví dụ "thẻ chưa hỗ trợ" sẽ phải đổi sang `Figure`, thẻ còn lại chưa hỗ trợ.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Mở bài thử bài tập | Số bài tập đếm riêng, đúng nhãn mức độ; mọi gợi ý, lời giải đóng sẵn |
| Mở lần lượt ở bài có nhiều gợi ý | Gợi ý hiện đúng thứ tự viết; dòng "Lời giải" hiện sau cùng |
| Bài không gợi ý; bài không có lời giải | Thấy ngay dòng "Lời giải"; hoặc không có dòng nào thừa |
| Bài nhiều lời giải | Mở một lần, chuyển tab được; một lời giải thì không có tab |
| Chỉ dùng bàn phím: `Tab`, `Enter` hoặc `Space`, mũi tên ở hàng tab | Làm được mọi việc, thấy rõ tiêu điểm |
| **Chạm**, trên điện thoại thật cùng mạng Wi-Fi (xem dưới) | Mở được gợi ý, lời giải, chuyển tab; không phải chạm nhiều lần, không cuộn ngang |
| Tắt JavaScript, tải lại | Mọi dòng hiện, vẫn đóng, bấm mở được |
| Ở dự án thử `D:\mdx-books-test` | Mở lần lượt và đổi tab như ở web xem trước |
| Gõ sai: `Hint` sau `Solution`; `Hint` ngoài `Exercise`; `Solution` trước đề bài | Báo lỗi kèm dòng |
| Tự gõ một bài tập từ sách thật | Hiện đúng ý |

**Thử chạm trên điện thoại:** web xem trước hiện chỉ mở được từ chính máy tính. Để thử, AI sẽ đưa một lệnh riêng cho phép **thiết bị cùng mạng trong nhà** mở bản xem trước **trong lúc thử**; tắt lệnh là hết. Lệnh chạy thường ngày không đổi. Không dùng ở mạng công cộng; Windows có thể hỏi cho phép qua tường lửa, chủ dự án tự quyết.

**Không kiểm được trong nhóm này:** Firefox, Safari (trừ khi điện thoại thử dùng Safari), trình đọc màn hình, bản in.

### M1 nhóm 4: khối bổ trợ (đã duyệt ngày 01/12/2026)

**Kết quả:** chủ dự án xác nhận đạt ngày 01/12/2026 và chọn **phương án 1 (thuần chữ)** cho mọi khối. Phương án 2, 3 đã gỡ; bảng phương án và dòng kiểm "Bấm ba phương án" bên dưới giữ lại làm ghi chép lúc duyệt.

Bảng này cụ thể hóa dòng "4. Khối bổ trợ".

**Hỗ trợ thêm** (đã có trong cú pháp, hiện bị báo "chưa hỗ trợ"): `Intuition`, `KeyIdea`, `Analysis`, `Note`, `Pitfall`, `EdgeCase`, `Counterexample`, `Method`, `Summary`, `Lemma`, `Corollary`, `Remark`, `Solutions` và `Way`, `Steps` và `Step`. Kèm kiểu cho `Objectives` (đã đọc được, chưa có kiểu). Quy tắc lồng khối, đánh số, số lượng `Way`, `Step` theo `syntax.md`.

**Phần đã có hướng sẵn**, dựng một kiểu:

| Thành phần | Kiểu dáng | Nguồn |
|---|---|---|
| Bổ đề | Như định lý: vạch đậm, thân nghiêng | Bản mẫu cũ |
| Hệ quả | Như bổ đề | Đề xuất: cùng loại kết quả; bản mẫu cũ không có |
| Cạm bẫy | Vạch đôi, dấu ☞ trước nhãn | Bản mẫu cũ |
| Nhiều cách giải | Các tab chọn từng cách; đổi tab bằng chuột hoặc phím mũi tên; tab đang chọn đậm 600. Khi chưa chạy được mã trên trình duyệt, **mọi cách hiện lần lượt**, không mất nội dung | Bản mẫu cũ có tab; kiểu viền theo tinh thần `classic` (không đóng hộp) |
| Thuật toán từng bước | Danh sách bước đánh số, số màu nhấn; **mọi bước hiện sẵn** | Đề xuất; bản mẫu cũ không có |

**Phần bản mẫu cũ chưa thiết kế** (Mục tiêu, Trực giác, Ý tưởng chìa khóa, Phân tích, Lưu ý, Trường hợp biên, Phản ví dụ, Nhận xét, Dạng toán và phương pháp, Tổng kết): dựng **3 phương án** trên cùng một trang để chọn bằng mắt. Mọi phương án giữ tinh thần `classic`: không hộp, không nền, và vẫn nhận ra khối bằng chữ khi bỏ hết đường nét.

| Phương án | Cách trình bày |
|---|---|
| **1. Thuần chữ** (tạm dùng) | Chỉ nhãn chữ hoa; không vạch, không kẻ |
| **2. Dấu đầu nhãn** | Như 1, thêm một ký hiệu nhỏ trước nhãn, mỗi nhóm một ký hiệu |
| **3. Kẻ ngang** | `Mục tiêu` và `Tổng kết` có đường kẻ mảnh trên, dưới; các khối còn lại như 1 và lùi vào |

Chủ dự án được chọn một phương án cho tất cả, hoặc ghép theo từng loại khối. Chốt xong thì gỡ các phương án còn lại.

**Chưa có:** bài tập, mở lần lượt (nhóm 5); hình (nhóm 6).

**Không thêm gói npm.** Đây là lần đầu trình đọc có phần chạy trên trình duyệt (đổi tab); các khối khác vẫn chỉ là HTML và CSS.

**Thay đổi dữ liệu:** thêm loại khối mới, phiên bản định dạng tăng từ 3 lên 4.

**Sách mẫu:** thêm vào `books/block-samples/` một bài có đủ từng thẻ ở trên. Nội dung do AI viết, chủ dự án cần xem lại.

**File dự kiến:** `src/core/blocks.ts`; `src/compiler/parse-lesson.ts` (lồng khối, số lượng con); `src/reader/` (tab, từng bước); `src/reader/themes/classic/blocks.css`; `demo/` (nút đổi phương án, CSS của phương án 2 và 3 cho tới khi chốt); test; tài liệu.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Mở bài thử khối bổ trợ, đếm đối chiếu với bảng thẻ trong `syntax.md` | Đủ từng thẻ, đúng nhãn tiếng Việt |
| Bấm ba phương án, đủ 3 chủ đề | Khác nhau đúng như bảng; chọn được |
| Xem số | Bổ đề, hệ quả, phương pháp đếm chung dãy với định lý; khối khác không có số |
| Đổi tab bằng chuột; bằng bàn phím (Tab, rồi phím mũi tên) | Mỗi lần hiện đúng một cách; thấy được tiêu điểm |
| Tắt JavaScript của trình duyệt, tải lại bài | Mọi cách giải đều đọc được |
| Đặt ghi chú trong tab và trong bước | Màn rộng: ghi chú ở lề, đúng chỗ; ghi chú của tab đang ẩn thì ẩn theo |
| Khung điện thoại, nhiều tab có tên dài | Tab xuống dòng, trang không cuộn ngang |
| Ở dự án thử `D:\mdx-books-test` (cài từ gói `.tgz`), đổi tab | Đổi được như ở web xem trước |
| Gõ sai: `Solutions` một `Way`; `Way` thiếu `title`; `Step` ngoài `Steps`; `Theorem` trong `Note` | Báo lỗi kèm dòng |
| Tự gõ một đoạn từ sách thật | Hiện đúng ý |

**Không kiểm được trong nhóm này:** điện thoại thật, Firefox, Safari, trình đọc màn hình, bản in.

### M1 nhóm 3: khối nền (đã duyệt ngày 01/12/2026)

Bảng này cụ thể hóa dòng "3. Khối nền". Kiểu dáng lấy từ bản mẫu cũ, phương án "vạch lề" mà chủ dự án đã chọn ở dự án cũ.

**Hỗ trợ thêm** (đã có trong cú pháp, hiện bị báo "chưa hỗ trợ"): thẻ `Example`, `Equation`, `Table`; bảng Markdown; đoạn mã.

| Thành phần | Kiểu dáng |
|---|---|
| Nhãn khối | Chữ hoa nhỏ, đậm 600, màu nhấn; tên khối nghiêng trong ngoặc đơn |
| Định nghĩa | Vạch **mảnh** bên trái, thân chữ đứng |
| Định lý | Vạch **đậm** bên trái, thân in nghiêng (công thức giữ kiểu toán) |
| Ví dụ | Không vạch, lùi vào, chữ nhỏ hơn một chút |
| Chứng minh | Không vạch; dòng "Chứng minh" nghiêng, bấm để **thu gọn hoặc mở**, **mở sẵn**; dấu cộng, trừ; ∎ ở cuối dòng cuối |
| Công thức đánh số | Số "(1.1)" ở bên phải; công thức dài cuộn riêng, số vẫn nhìn thấy |
| Danh sách | Số và gạch đầu dòng màu nhấn; danh sách không số dùng gạch ngang |
| Bảng | Lối sách in: chỉ kẻ ngang, tiêu đề cột nghiêng, số thẳng cột; bảng rộng cuộn trong khung riêng, cuộn được bằng bàn phím. Bảng trong `Table` có "Bảng 1.1" và tên ở phía trên |
| Đoạn mã | Nền hơi đậm, vạch mảnh bên trái, không khung; dòng dài cuộn ngang. Tô màu tiết chế: chỉ chuỗi, số, tên hàm dùng màu phụ |

**Chưa có:** kiểu dáng khối bổ trợ, gồm cả `Objectives` (nhóm 4); bài tập, lời giải mở lần lượt (nhóm 5); hình (nhóm 6). Các khối này vẫn dùng viền tạm. Đoạn mã chưa có tên file, số dòng, nút sao chép.

**Quy tắc cú pháp đề xuất thêm:**

1. Đoạn mã **bắt buộc ghi tên ngôn ngữ**; muốn không tô màu thì ghi `text`.
2. Danh sách ngôn ngữ ban đầu: `text`, `python`, `cpp`, `c`, `java`, `pascal`, `javascript`, `typescript`, `html`, `css`, `sql`, `json`, `bash`. Tên khác thì build báo lỗi; cần thêm thì bổ sung vào danh sách.

**Công cụ thêm từ npm:** `shiki` 4.6.0 (MIT, tra ngày 01/12/2026, chưa cài) để tô màu mã **lúc build**; máy người đọc không phải chạy gì thêm. Gói này kéo theo các gói con. Nếu không tô được theo kiểu tiết chế như trên, AI dừng lại hỏi.

**Thay đổi dữ liệu:** JSON thêm bảng, đoạn mã và công thức đánh số; phiên bản định dạng tăng từ 2 lên 3.

**Đối chiếu:** chép thêm CSS mẫu cũ của vòng thiết kế khối (`vong-4-khoi.css`) vào `demo/`, trang đối chiếu dùng cách ghép thẻ của bản mẫu đó.

**Sách mẫu:** thêm `books/block-samples/`, một cuốn chỉ để thử khối, đủ mọi thành phần trong bảng. Nội dung ngắn do AI viết, chủ dự án cần xem lại.

**File dự kiến:** `src/core/` (thẻ mới, dạng dữ liệu); `src/compiler/` (bảng, mã, tô màu); `src/reader/` (khối, chứng minh, bảng, mã); `src/reader/themes/classic/blocks.css`; `demo/` (viền tạm chỉ còn cho khối chưa làm, trang đối chiếu); test; tài liệu.

| Chủ dự án tự kiểm | Phải thấy |
|---|---|
| Mở sách thử khối, đặt cạnh trang đối chiếu, đủ 3 chủ đề | Nhãn, vạch, chữ nghiêng, khoảng cách, bảng giống bản mẫu |
| Xem số trong sách thử khối | Định nghĩa, định lý, ví dụ đếm chung một dãy; công thức "(1.1)" và bảng "Bảng 1.1" đếm riêng |
| Bấm vào "Chứng minh"; thử cả bằng bàn phím (Tab, rồi Enter hoặc phím cách) | Thu gọn và mở được; lúc đầu đang mở; có ∎ ở cuối |
| Bấm dẫn chiếu tới công thức, bảng | Hiện "(1.1)", "Bảng 1.1" và nhảy tới đúng chỗ |
| Thêm một bảng rộng, một dòng mã dài, một công thức đánh số rất dài; xem khung điện thoại | Mỗi thứ cuộn trong chỗ của nó; trang không cuộn ngang; số công thức vẫn thấy |
| Thêm ghi chú trong định lý, ví dụ, chứng minh ở màn rộng | Ghi chú thẳng một mép ở lề |
| Bỏ tên ngôn ngữ của một đoạn mã; ghi một tên lạ | Báo lỗi kèm dòng |
| Đặt hai bảng vào một `Table`; đặt hai công thức vào một `Equation` | Báo lỗi |
| Tự gõ một đoạn từ sách của bạn dùng các khối này | Hiện đúng ý |

**Không kiểm được trong nhóm này:** điện thoại thật, Firefox, Safari, trình đọc màn hình, bản in.

### Giới hạn của việc kiểm chứng

- Test tự động do chính AI viết, nên `npm run check` đạt **chưa đủ** chứng minh đúng. Các bảng trên là phần chủ dự án kiểm độc lập.
- Các bảng trên không đánh giá được chất lượng mã bên trong. Muốn có ý kiến khác, có thể nhờ một công cụ AI khác đọc và nhận xét (chỉ đọc, không sửa).
- Bước không đạt: AI sửa trong phạm vi bước đó. Nếu cần bỏ, dùng git quay về mốc của bước trước.

### M10: lật trang (duyệt 07/12/2026 với L1-A, L2 trượt ngang, L3 như đề xuất; nhóm 1 Đạt; nhóm 2, 3 Đạt; **đã đóng 07/12/2026**, F1 đến F4 để sau)

Việc lấy từ dòng "Về sau", chủ dự án chọn ngày 07/12/2026. **Lật trang** là một cách đọc thứ hai bên cạnh cuộn dọc: bài chia thành các "trang" bằng đúng một màn hình, bấm hoặc vuốt để sang trang. Cuộn dọc vẫn là mặc định, không đổi.

**Phạm vi:** chỉ trình đọc (`reader`) của thư viện. Không đổi cú pháp bài, định dạng dữ liệu đăng, hay cú pháp `book.yaml`. Không gắn vào FastDocs trong mốc này; khi bạn chạy `sync:mdx-books`, FastDocs sẽ nhận nút mới cùng gói (lưu ý: đó là việc hiện ra, không phải việc của mốc).

**Ba điều cần bạn quyết trước khi làm** (đã nêu hệ quả):

- **L1. Cách chia trang.**
  - **A (đề xuất): chia theo chiều cao màn hình.** Chữ chảy sang trang kế như sách giấy; cỡ chữ đổi hay xoay điện thoại thì chia lại. Khối không được cắt đôi (hình, bảng, công thức khối, khối mô phỏng, video, bài tập nằm trọn một trang). Mất: khối cao hơn một màn hình thì trang đó cuộn dọc bên trong.
  - **B: mỗi mục (tiêu đề) một trang.** Đơn giản, ổn định. Mất: mục dài vẫn phải cuộn, mục ngắn để trống nhiều.
- **L2. Hiệu ứng khi sang trang.** **(đề xuất) trượt ngang nhanh** (tự tắt khi máy bật "giảm chuyển động"). Cách khác: không hiệu ứng (nhanh nhất), hoặc lật 3D giả như giấy (đẹp nhưng nặng, dễ giật trên máy yếu, mất thêm một nhóm việc).
- **L3. Nơi bật.** **(đề xuất) nút "Lật trang / Cuộn" trong bảng "Tùy chọn đọc"** (cùng chỗ với cỡ chữ và chế độ màu), nhớ lựa chọn như các tùy chọn đó. Mặc định vẫn là cuộn.

#### Nhóm 1: nền (viết theo L1-A, L2 trượt, L3; **Đạt 07/12/2026, gói 0.34.0**)

**Việc AI làm:** chế độ lật trang cho một bài: chia trang, nút "Trước/Sau", phím mũi tên và Page Up/Down, vuốt ngang trên điện thoại, số trang "3 / 12", hết trang cuối của bài thì nút "Sau" sang bài kế (như thanh đi lại hiện có). Tùy chọn bật/tắt trong "Tùy chọn đọc". Cho cả ba theme (`classic`, `modern`, `notebook`) và ba chế độ màu.

**Đạt được:** đọc trọn một bài của `calculus-models` bằng lật trang trên máy tính và khung điện thoại; không khối nào bị cắt đôi; đổi cỡ chữ thì chia lại và giữ đúng đoạn đang đọc; tắt lật trang thì về cuộn dọc như cũ.

**Chưa có:** liên kết nội bộ, mục lục, tìm kiếm trong chế độ lật trang (nhóm 2); điện thoại thật.

**Kiểm bằng cách nào:** test tính chia trang (khối không bị cắt; tổng trang đúng với dữ liệu mẫu do test tự dựng, không chép từ kết quả của mã); test phím, nút, số trang; test tùy chọn được nhớ và vẫn đúng khi đổi theme; test chế độ cuộn không đổi (các test cũ vẫn đạt); `npm run check`, `npm run test:host` đạt; AI mở bằng trình duyệt ở ba cỡ khung, ba theme, ba chế độ màu và xem cả lúc trang đang nạp.

##### Chủ dự án tự kiểm (nhóm 1)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | `npm run dev` ở mdx-book, mở một bài, mở "Tùy chọn đọc", chọn "Lật trang" | Bài hiện từng trang, có "1 / N", nút Trước/Sau |
| 2 | Bấm Sau, phím mũi tên phải, rồi Trước | Sang đúng trang, trượt nhanh; trang đầu không có Trước |
| 3 | Đổi cỡ chữ | Số trang đổi, vẫn ở đoạn đang đọc |
| 4 | Xem trang có hình, bảng, công thức khối | Không bị cắt đôi |
| 5 | Sang trang cuối bấm Sau | Chuyển sang bài kế |
| 6 | Chọn "Cuộn" | Về cuộn dọc như trước |

#### Nhóm 2: ăn khớp với tính năng khác (tiêu chí duyệt 07/12/2026; **làm xong, gói 0.34.1, chờ bạn kiểm**)

**Khảo sát trước khi viết:** trình đọc hiện **không có** tính năng "nhớ vị trí đang đọc" (chỉ có "đã học" từng bài), nên mục "nhớ vị trí đọc" trong bản nháp trước **bỏ ra**: làm mới sẽ là thêm tính năng, không thuộc mốc này. Bản in không thuộc mốc (mục 1: chưa làm in).

**Việc AI làm:**

1. **Nhảy đúng trang.** Bấm liên kết nội bộ (`Hình 1.1`, `Bảng 2.1`, tham chiếu chéo, mục trong "Mục lục" của bài, "Đi tới" ở ô xem nhanh) thì sang trang chứa đích, số trang đúng, đích hiện trong màn hình. Mở bài bằng địa chỉ có `#đích` (từ kết quả tìm kiếm, mục lục sách) thì vào thẳng trang đó. Đích nằm trong tab hay gợi ý đang ẩn thì mở phần đó trước (như chế độ cuộn).
2. **Số trang luôn khớp màn hình.** Trang đổi vì lý do khác (bấm Tab tới một nút ở trang khác, trình duyệt tự cuộn tới ô đang chọn) thì số trang đổi theo.
3. **Không giành phím của khối khác.** Phím ← → khi đang ở trong ô nhập, video, âm thanh, thanh trượt, hay hàng tab (nhiều cách giải, lời giải) thì dành cho khối đó, không lật trang.
4. **Khối tương tác.** Mô phỏng, video, âm thanh, hình 3D, cấu tạo phân tử nằm trọn một trang, chạy bình thường, không bị cắt hay che bởi thanh lật trang. Ô xem nhanh dẫn chiếu hiện đủ, không bị cắt ở mép trang.
5. **Tiến độ.** Nút "Đánh dấu đã học" và "Bài sau" vẫn dùng được (nằm dưới thanh lật trang như hiện nay, kéo trang xuống để thấy); đánh dấu xong, mục lục sách hiện ✓ như chế độ cuộn.
6. **Bài khóa và xem thử.** Bài chưa có quyền hiện màn hình khóa như cũ khi bật lật trang; chế độ lật trang **không đưa thêm nội dung bài khóa** xuống máy (không thêm dữ liệu, không thêm yêu cầu mạng).
7. **Ba theme, ba chế độ màu, điện thoại** như nhóm 1.

**Đạt được:** đọc trọn `calculus-models` (cả bài có bảng, hình, mô phỏng, nhiều cách giải, ô xem nhanh) bằng lật trang, đi qua mọi liên kết nội bộ mà không lạc trang.

**Chưa có:** nhớ vị trí đang đọc; bản in; điện thoại thật.

**Kiểm bằng cách nào:** test hàm tìm trang chứa đích (đáp án tính tay: đích ở hoành độ nào thì trang nào); test phím bị bỏ qua đúng ở các phần tử nêu trên; test chế độ lật trang không sinh thêm dữ liệu cho bài khóa (khung HTML bài khóa ở hai chế độ giống nhau); `npm run check`, `npm run test:host` đạt; AI mở trình duyệt đi qua từng liên kết nội bộ của `calculus-models` và `block-samples` ở lật trang, thử Tab, thử phím trong tab lời giải và video, xem ba theme và khung điện thoại.

##### Chủ dự án tự kiểm (nhóm 2)

| # | Thao tác | Phải thấy |
|---|---|---|
| 1 | Bật Lật trang, mở bài "Tiếp tuyến và đạo hàm", ở trang 1 bấm liên kết "Bảng 2.1" | Sang đúng trang có Bảng 2.1; số trang đổi |
| 2 | Mở "Mục lục" của bài, bấm một mục `##` ở cuối bài | Sang trang chứa mục đó |
| 3 | Ở trang sau, tải lại trang (F5) | Vẫn ở chế độ lật trang, về trang 1 của bài (không có tính năng nhớ vị trí) |
| 4 | Dùng ô Tìm, bấm một kết quả trỏ vào giữa bài | Mở bài ở đúng trang chứa đoạn đó |
| 5 | Bài có tab "Nhiều cách giải": bấm vào tab, bấm ← → | Đổi tab, **không** lật trang |
| 6 | Bấm Tab nhiều lần cho tới nút ở trang sau | Trang đổi theo, số trang đúng |
| 7 | Mở bài có video hoặc mô phỏng | Hiện trọn trên một trang, chạy được |
| 8 | Sang trang cuối, kéo xuống bấm "Đánh dấu đã học", mở mục lục sách | Hiện ✓ |
| 9 | Khách mở bài khóa khi đang ở Lật trang | Chỉ màn hình khóa, không chữ nào của bài |

**Không kiểm được:** điện thoại thật, Firefox, Safari, trình đọc màn hình.

#### Nhóm 3: xem tổng thể

Đánh giá, sửa nếu bạn duyệt, đóng mốc.

**Đã đánh giá 07/12/2026:** [xem tổng thể M10](../reviews/2026-12-07-m10-overall.md): không lỗi chặn, bốn ghi nhận không chặn (F1 in ra giấy, F2 nạp lỗi, F3 giật lần vẽ đầu, F4 thanh địa chỉ điện thoại). Chưa có kế hoạch sửa; Ngày 07/12/2026 bạn quyết **để sau F1 đến F4 và đóng M10**.

**Không kiểm được:** điện thoại thật, Firefox, Safari, trình đọc màn hình, FastDocs.

## 6. Rủi ro cần thử sớm

| Rủi ro | Mốc thử |
|---|---|
| Next.js có thể lỗi trên ổ exFAT. **Đã xảy ra ở M1 nhóm 3** (không tạo được liên kết tới `shiki`); đã khắc phục bằng một dòng cấu hình, xem `architecture.md`. Có thể gặp lại khi thêm gói; nếu không khắc phục được, cần quyết định chuyển sang ổ NTFS. **Ngày 02/12/2026 dự án đã chuyển sang ổ NTFS** theo yêu cầu của chủ dự án; dòng cấu hình vẫn giữ, chưa thử bỏ | Theo dõi |
| Đóng gói và cài `.tgz`: đã thử cài lần đầu (M0 bước 4) và cập nhật lên phiên bản mới nhiều lần trên cùng máy; cài trên máy khác và trên Vercel chưa thử | Khi làm web bán sách |
| CSS theme cũ có thể gắn chặt với HTML của pipeline cũ | M1 |
| Màu của hình `fast*` không đổi theo chủ đề. **M1 nhóm 6:** giải bằng màu đánh dấu rồi đổi thành biến theme; đã thử với `fastcalc.js`, ba thư viện còn lại chưa thử | M1 |
| Phục vụ mô phỏng iframe qua Supabase | M3 |

## 7. Sách mẫu và tài liệu tham khảo

- Chương mẫu đề xuất cho M1: `D:\1. mdx-books\books\xem-thu\chapters\03-dao-ham.mdx`. Phải chuyển sang cú pháp mới trên bản chép, không sửa bản gốc. Bài này không đủ mọi khối ở mục 4; phần thiếu cần nội dung bổ sung.
- Cho M2: thêm `D:\1. mdx-books\books\mau-toan` (2 chương, có dẫn chiếu liên chương), cũng chuyển trên bản chép.
- Tham khảo: `D:\0. CSDL_Giao_Duc\Toán học\Sách mdx-books để bán`. Tại thời điểm xem, chỉ thư mục cuốn 01 có file. Mới đọc cấu hình và trích đoạn hai bài. Sách viết bằng Markdown (`###` đánh số tay, `> [!NOTE]`, `<details>`, `<figure>`), nên muốn dùng với thư viện mới phải chuyển cú pháp.

## 8. Các lớp bảo đảm quy tắc

Thêm dần khi có phần mã tương ứng. **Chưa lớp nào được cài.**

| Quy tắc | Cách bảo đảm | Giới hạn |
|---|---|---|
| Không sửa thư mục bên ngoài | Cấu hình quyền của Claude Code | Chỉ tác dụng với Claude Code; chưa chắc chặn được mọi lệnh dòng lệnh |
| Bài sai cú pháp phải báo lỗi | Công cụ dừng, chỉ rõ file và dòng | Chỉ bắt được lỗi đã có kiểm tra |
| 4 phần mã không phụ thuộc sai chiều | Lệnh kiểm tra tự động | |
| Không tự thêm thư viện ngoài | Đối chiếu với danh sách đã duyệt | Danh sách có thể bị sửa; phát hiện qua lịch sử git |
| Không đổi mã của bài đã đăng | Lệnh đăng so với bản trước (M3) | |
| Chỉ báo xong khi chạy được | `npm run check`, git chạy trước khi lưu | Có thể bị bỏ qua |
| Không tự mở rộng phạm vi | Không tự động hóa được | Dựa vào quy tắc và việc kiểm duyệt |

## 9. Đang chờ

- Vận hành phần đăng sách: đã bàn và chốt ngày 02/12/2026, xem [operations.md](../technical/operations.md). Còn chờ chủ dự án duyệt cách chia nhóm và tiêu chí M3.
