# Kế hoạch phát triển thư viện mdx-books

Cập nhật ngày 01/12/2026, bản 4. Mục 1 là các quyết định đã chốt. Các mục sau là đề xuất triển khai, **chờ duyệt**.

## Trạng thái hiện tại

- **Giai đoạn:** đang thảo luận. **Chưa viết mã.** Chỉ bắt đầu viết mã khi chủ dự án yêu cầu.
- **Đã có:** `PLAN.md`, `AGENTS.md` (nháp), `CLAUDE.md`, `docs/syntax.md` và `docs/book-structure.md` (chờ duyệt).
- **Git:** đã dùng, chỉ lưu trên máy này (chưa có bản sao ở nơi khác).
- **Chưa có:** mã nguồn, các lớp kiểm tra tự động.
- **Việc tiếp theo:** duyệt `docs/syntax.md` và `docs/book-structure.md` (mục 9).

## 1. Quyết định đã chốt

### Nền tảng

| Chủ đề | Quyết định |
|---|---|
| Sử dụng | Cá nhân, không công bố; tích hợp vào web bán sách |
| Web bán sách | Next.js, Vercel, chưa bắt đầu; là **dự án riêng**, dùng thư viện qua gói `.tgz` |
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
| Đánh số | Tự động theo chương. Định nghĩa, định lý, bổ đề, hệ quả, ví dụ, phương pháp **đếm chung** một dãy; bài tập, hình, công thức đếm riêng |
| Tên trong bài | Thẻ, thuộc tính, `id`, giá trị bằng **tiếng Anh** |
| Mức độ bài tập | Mỗi sách tự khai trong `book.yaml`; mặc định `basic`, `applied`, `advanced` |
| Bài tập | Viết thẳng trong bài; sau này có thể xây cơ sở dữ liệu bài tập riêng |
| Gợi ý, lời giải | **Mở lần lượt**; không chấm điểm |
| Nội dung dùng chung giữa các sách | Hiện chưa có; chưa làm; tránh cơ sở dữ liệu phức tạp |
| Khối bổ trợ ngay bản đầu | Cả 4 nhóm ở mục 4 |
| Hình `fast*` | Mỗi hình một file mã cạnh bài; bài gọi tên |
| Công cụ soạn | Xem trước tức thì (lỗi kèm số dòng), lệnh tạo mẫu |
| Nơi để sách thật | Chưa cần quyết định; hiện chỉ phát triển |

### Trải nghiệm đọc

| Chủ đề | Quyết định |
|---|---|
| Kiểu đọc | Cuộn trước; thiết kế sẵn để thêm lật trang |
| Giao diện | Hệ thống theme; làm `classic` (tên cũ `co-dien`) trước, **giữ nguyên** giao diện như dự án cũ |
| Thiết bị | Điện thoại, máy tính bảng, máy tính |
| Tiện ích | Mục lục, chuyển bài, cỡ chữ, sáng/tối, tìm kiếm, tiến độ |
| Tiến độ | Người đọc tự đánh dấu bài đã học xong |
| Dẫn chiếu | Ô xem nhanh tại chỗ, có nút đi tới; không lộ nội dung bài khóa |
| Phần của sách | Trang đọc; bìa và trang sách; màn hình khóa; phụ lục tra cứu |
| Nội dung động | Video, âm thanh, đồ thị, hình học, mô phỏng, 3D |
| Mô phỏng | Component dùng chung trong thư viện; mô phỏng riêng chạy trong iframe |

### Xuất bản, quyền đọc và cách làm việc

| Chủ đề | Quyết định |
|---|---|
| Xuất bản | Dùng CLI, tách khỏi việc deploy web |
| Cập nhật sách | Người mua luôn thấy bản mới nhất; giữ các bản cũ để quay lại khi lỗi |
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

Điều chưa hài lòng ở dự án cũ: quá lớn, phức tạp; lỗi, khó tin cậy. Quy tắc làm việc cụ thể nằm trong [AGENTS.md](AGENTS.md), không chép lại ở đây.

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
- Mỗi lần xuất bản ghi vào một thư mục phiên bản không sửa đè; con trỏ chỉ chuyển sang bản mới khi tải lên xong. Quay lại bản cũ là chuyển con trỏ.
- Mã của bài và khối phải ổn định qua các lần xuất bản, để tiến độ và dẫn chiếu không lệch.

### 3.3. Cấu trúc mã nguồn

Ổ D là exFAT, không tạo được liên kết: **dùng npm, một `package.json`, không dùng workspaces**.

```
mdx-book/
  package.json     package mdx-books, có exports; đóng gói được thành .tgz
  src/
    core/          quy ước: có những loại khối nào, mỗi khối gồm gì (kiểu dữ liệu, schema)
    compiler/      đọc bài, báo lỗi, đánh số, tạo JSON; các lệnh CLI
    reader/        trình đọc React: biến JSON thành trang sách; component, theme
    server/        đọc sách, kiểm tra quyền, tìm kiếm (từ M3)
  app/             web demo Next.js, cũng là trang xem trước
  books/           sách mẫu
  vendor/          fast*-<phiên bản>.tgz
  tests/           kiểm tra tự động
  docs/            cú pháp soạn bài và tài liệu cần thiết
```

- `compiler`, `reader`, `server` chỉ phụ thuộc `core`, không gọi lẫn nhau.
- Mỗi loại khối gồm 4 phần: khai báo (`core`), xử lý lúc build (`compiler`), vẽ ra trang (`reader`), kiểu dáng (theme).
- Các lệnh dự kiến: `new`, `dev`, `check`, `build`, `publish`, `rollback`.

Vì web là dự án riêng, M0 phải thử cài `mdx-books.tgz` vào một dự án trống. Một gói `.tgz` không mang theo được các `.tgz` khác qua đường dẫn tương đối. Phương án dự kiến: khai `fast*` là `peerDependencies`, web chép và cài các file này. **Chưa kiểm chứng.**

### 3.4. Cách đặt một cuốn sách

Công cụ phải đọc được sách ở thư mục bất kỳ. Trong dự án chỉ để sách mẫu.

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

Mã gốc ở `D:\0. Web Development`. Theo tài liệu và `package.json`: ESM, không khai phụ thuộc ngoài, chạy trên Node và trình duyệt, xuất được SVG. **Chưa chạy thử.**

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

### 3.7. Ranh giới với web bán sách

Thư viện không quản lý đăng nhập, giỏ hàng, thanh toán, tủ sách. Web cung cấp:

- `canRead(user, book, lesson)`: quyết định quyền đọc.
- Nơi lưu tiến độ: demo dùng `localStorage`, web dùng database.
- Nguồn sách: thư mục trên máy khi phát triển, Supabase khi chạy thật.
- Nút mua và nội dung giá cho màn hình khóa.

### 3.8. Bảo vệ nội dung

- Bucket riêng tư; khóa quản trị Supabase chỉ nằm ở server và máy xuất bản.
- Trang, API, tìm kiếm, media, ô xem nhanh và phụ lục đều kiểm tra quyền. Phụ lục chỉ được hiện tên của mục thuộc bài khóa, không kèm nội dung.
- Media bài khóa dùng đường dẫn ký có thời hạn; nội dung trả phí không vào cache công khai hay trang tĩnh.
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

Tên thẻ và thuộc tính ở [docs/syntax.md](docs/syntax.md); cấu trúc sách ở [docs/book-structure.md](docs/book-structure.md). Cả hai đang chờ duyệt.

### Bộ tài liệu (đã đồng ý)

| File | Nội dung | Viết khi nào |
|---|---|---|
| `docs/syntax.md` | Cú pháp soạn bài | Trước M0 (đã viết) |
| `docs/book-structure.md` | Thư mục sách và các file cấu hình | Trước M0 (đã viết) |
| `docs/architecture.md` | 4 phần mã, định dạng JSON, cách thêm loại khối | Trong M0 |
| `docs/theme.md` | Quy tắc theme `classic` | M1 |
| `docs/ui-choices.md` | Lựa chọn nhỏ AI đã tự quyết | Khi có lựa chọn đầu tiên |
| `docs/operations.md` | Đăng sách, quay lại bản cũ, sao lưu | Trước M3 |

## 5. Lộ trình

Thứ tự M0 và M1 đã đổi để có trang xem sớm. Đóng gói, đăng sách và phân quyền không được làm chậm phần hiển thị.

| Mốc | Nội dung, theo thứ tự làm | Hoàn thành khi |
|---|---|---|
| **M0. Thấy được trang** | (1) Thử Next.js trên exFAT; git. (2) Đưa một bài mẫu lên màn hình, còn thô. (3) Xem trước tự cập nhật, lỗi kèm số dòng, có nút chuyển khung điện thoại, máy tính bảng, máy tính. (4) Thử đóng gói và cài `.tgz` (thư viện và một `fast*`) | Sửa bài và lưu thì trang trên máy đổi theo |
| **M1. Hiển thị đẹp** | Các nhóm bên dưới | Chương mẫu được duyệt trên 3 cỡ màn hình, 3 chủ đề |
| **M2. Trình đọc và sách** | Mục lục, chuyển bài, cỡ chữ, đánh dấu đã học, dẫn chiếu có xem nhanh, bìa và trang sách, phụ lục, lệnh tạo mẫu | Đọc trọn một sách mẫu nhiều chương |
| **M3. Xuất bản và quyền đọc** | `publish` theo phiên bản, quay lại bản cũ, Supabase, đọc thử, màn hình khóa, thử iframe | Sửa sách không cần deploy; người chưa mua không lấy được bài khóa bằng bất kỳ đường nào |
| **M4. Tìm kiếm** | Tìm tiếng Việt có dấu và không dấu | Kết quả đúng đoạn, không lộ nội dung khóa |
| **M5. Tương tác** | Video, âm thanh, component `fast*` tương tác, 3D, cấu tạo phân tử, mô phỏng | Mỗi loại có ví dụ trong sách mẫu |
| **Về sau** | `modern`, `notebook`, lật trang, ghi chú, làm web bán sách | |

**Bản dùng được đầu tiên gồm M0, M1, M2.**

### Các nhóm trong M1

1. Chữ và màu: phông tiếng Việt, 3 chủ đề.
2. Bố cục: đầu chương, cột đọc, lề, 3 cỡ màn hình.
3. Khối nền: định nghĩa, định lý, chứng minh, ví dụ, công thức, bảng, mã.
4. Khối bổ trợ: 4 nhóm ở mục 4.
5. Bài tập: mức độ, mở lần lượt.
6. Hình: một hình vẽ bằng `fast*`, đổi màu theo chủ đề.

## 6. Rủi ro cần thử sớm

| Rủi ro | Mốc thử |
|---|---|
| Next.js có thể lỗi trên ổ exFAT (chưa kiểm chứng trên máy này). Nếu lỗi, cần quyết định chuyển sang ổ NTFS | M0, làm đầu tiên |
| Đóng gói và cài `.tgz` (thư viện và `fast*`) chưa chạy thử | M0 |
| CSS theme cũ có thể gắn chặt với HTML của pipeline cũ | M1 |
| Màu của hình `fast*` không đổi theo chủ đề | M1 |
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

## 9. Đang chờ thảo luận

1. **Duyệt tài liệu trước M0:** [docs/syntax.md](docs/syntax.md) (mục 13) và [docs/book-structure.md](docs/book-structure.md) (mục 8).
2. **Duyệt `AGENTS.md`.**

Xong 2 việc này và khi chủ dự án yêu cầu thì bắt đầu M0. Vận hành phần đăng sách (đăng, sửa lỗi sách đã bán, sao lưu) bàn trước khi làm M3.
