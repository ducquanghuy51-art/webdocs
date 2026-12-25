# Kế hoạch `plan-086`: Xử lý rev-118 cho ba studio, làm song song bằng subagent

- **Trạng thái:** ⛔ Đóng ngày 25/12/2026 theo yêu cầu chủ dự án, **chưa thực hiện bước nào**. Thay bằng [plan-087](plan-087_2026-12-25_chuan-hoa-he-interface-ba-studio.md): cả 26 phát hiện chuyển sang bảng 6.2 của kế hoạch đó. Nội dung dưới đây chỉ để tra cứu
- **Ngày tạo:** 2026-12-25
- **Phạm vi:** `remotion-studio` · `slidekit-studio` · `mdx-book-studio` · `studio-shell` · `scene-renderer` · `domain-visuals` · `fastdocs` (chỉ gói `mdx-books` đã đóng và lockfile) · `scripts/` và `.github/workflows/` ở gốc
- **Tiền nhiệm (Trước đó):** [rev-118 — Kiểm toán toàn diện ba studio](../reviews/rev-118_2026-12-25_kiem-toan-toan-dien-ba-studio.md)
- **Kế nhiệm (Tiếp theo):** [plan-087 — Chuẩn hóa hệ Interface ba studio](plan-087_2026-12-25_chuan-hoa-he-interface-ba-studio.md)

## 1. Mục tiêu

Đóng cả 26 phát hiện của rev-118 bằng bằng chứng chạy thật. Kết thúc kế hoạch:

- Ba studio build ra bản mở được, và Remotion xuất được video bằng đúng lệnh trong tài liệu.
- Các hình sai đã nêu trong rev-118 được sửa. Dữ liệu sai thì báo lỗi, không vẽ khung trống.
- Cổng kiểm tra chỉ báo đạt khi đã vẽ và đo thật, và chạy trong CI.

**Ngoài phạm vi:** thêm tính năng, phát hành gói, sửa mã 12 gói `fast*`, viết lại nội dung sách. Lỗi mới gặp ngoài danh sách thì ghi lại và báo, không tự sửa.

**Không giữ lớp tương thích:** đường cũ (`src/libs`, thuộc tính `surface`, bảng màu `classic`/`notebook`, nhánh dự phòng tĩnh của cổng hình học) bị xóa hẳn trong cùng lượt sửa.

## 2. Cách tổ chức subagent

### 2.1. Vai trò

| Vai | Việc |
| --- | --- |
| **Điều phối** (phiên chính) | Giao việc, giữ `scripts/` gốc, CI, tài liệu và git; chạy lại kiểm tra; commit và push. Là nơi duy nhất được commit |
| **Agent thực hiện** | Mỗi agent sở hữu một nhóm thư mục, sửa mã và viết test trong đó |
| **Agent kiểm chéo** | Không sửa mã. Kiểm kết quả của agent khác, nhất là tính đúng khoa học |

### 2.2. Quyền sở hữu tệp

| Làn | Sở hữu | Không được chạm |
| --- | --- | --- |
| **S** (Shared) | `domain-visuals`, `scene-renderer`, `studio-shell` | Ba studio |
| **R** | `remotion-studio` | Mọi thư mục khác |
| **K** | `slidekit-studio` | Mọi thư mục khác |
| **M** | `mdx-book-studio` | Mọi thư mục khác |
| **ĐP** (Điều phối) | `scripts/`, `.github/`, `docs/`, `fastdocs` | – |

Mỗi thư mục chỉ có một agent sửa tại một thời điểm, đúng quy tắc của MDX-Book. Cần đổi ở làn khác thì agent báo điều phối, không tự sửa.

### 2.3. Luật chạy song song

1. **Tối đa 4 agent cùng lúc**, vì máy phiên cloud có 4 nhân và 15 GB RAM. Mỗi thời điểm chỉ một agent chạy bộ đo trình duyệt đầy đủ; các agent khác chạy phần liên quan tới việc của mình.
2. **Gói dùng chung đi trước.** Ba studio đọc `dist` của làn S. Trong một đợt, S chỉ build lại `dist` khi điều phối báo ba làn kia đang dừng kiểm tra.
3. **Lỗi trước, sửa sau.** Agent phải viết được phép kiểm cho thấy lỗi, rồi mới sửa. Báo cáo phải có kết quả trước và sau.
4. **Không nới cổng.** Không sửa, tắt hay hạ ngưỡng test để đạt. Nếu thấy test sai thì báo điều phối.
5. **Mỗi lượt giao việc** ghi đủ: mã phát hiện, tệp được sửa, tài liệu phải đọc (AGENTS.md của dự án), lệnh nghiệm thu và mẫu báo cáo (đã sửa gì, bằng chứng, chưa kiểm gì).
6. **Lời agent không phải bằng chứng.** Điều phối tự chạy lại lệnh nghiệm thu và mở màn hình trước khi commit.

### 2.4. Sơ đồ các đợt

```text
GĐ1  S ─┐  R ─┐  M    ĐP(fastdocs)      → nối S+R: xuất video
GĐ2  S     R     M    + agent kiểm khoa học
GĐ3  S     R     K    M                 → ĐP: cổng gốc + CI
GĐ4  S     R     K    M
GĐ5        R     K    M    ĐP
GĐ6  agent kiểm chéo độc lập            → ĐP: báo cáo nghiệm thu
```

Các giai đoạn chạy lần lượt; việc trong cùng giai đoạn chạy song song. Cuối giai đoạn có một điểm dừng để nối và kiểm chung.

## 3. Bốn quyết định cần chủ dự án chốt

| # | Vấn đề | Đề xuất | Cách khác và hệ quả |
| --- | --- | --- | --- |
| **Q1** | Bản build MDX-Book chạy lại được thì vẫn chưa có sách, vì phần cung cấp sách chỉ có trong máy chủ dev | Cho lệnh `preview:lan` dùng cùng phần cung cấp sách như bản dev, giữ nguyên luật nội dung khóa. Người trong mạng nội bộ mở được sách | Bản build chỉ giới thiệu template và component, ẩn mục Examples: ít việc hơn nhưng không xem được sách |
| **Q2** | Kiểm việc xuất video cần `@remotion/cli` | Thêm `@remotion/cli` 4.0.548 vào phần công cụ phát triển, cùng phiên bản đang dùng | Tải tạm mỗi lần như tài liệu hiện nay: không thêm thư viện, nhưng CI chậm hơn và phụ thuộc mạng |
| **Q3** | SlideKit có hai định nghĩa Blueprint trái nhau | Giữ Blueprint **nền tối**, giống hai studio kia; bỏ bản nền sáng | Chọn nền sáng thì phải đổi cả Remotion, MDX-Book và gói dùng chung |
| **Q4** | Các hình khoa học sai cần dữ liệu mẫu mới | Cho phép sửa đúng các hình nêu ở F-03 và F-10; lấy đáp án từ 12 gói `fast*` hoặc tính tay. Gửi ảnh trước và sau để chủ dự án duyệt | Chủ dự án tự cung cấp dữ liệu |

## 4. Các giai đoạn

### Giai đoạn 0 — Mốc so sánh — ⬜ Chưa làm

- [ ] ĐP: đưa các script đo của đợt kiểm toán vào kho dưới dạng công cụ chạy lại được: mở từng trang, đo hình học, tương phản và 9 lỗi cài thử.
- [ ] ĐP: chạy một lần, lưu số liệu trước khi sửa.
- **Nghiệm thu:** số liệu khớp rev-118, hoặc ghi rõ chỗ khác và lý do.

### Giai đoạn 1 — Khôi phục sản phẩm (F-01, F-02, F-06, F-07) — ⬜ Chưa làm

| Làn | Việc |
| --- | --- |
| **S** | Đổi `scene-renderer`, `domain-visuals` sang import có đuôi tệp; test import `dist` bằng Node thuần. Rà `studio-shell` cùng cách |
| **R** | Viết lại `remotion.config.js` theo cấu trúc hiện tại, đủ 12 gói, dùng chung nguồn alias với Vite; cập nhật tài liệu xuất video |
| **M** | Thêm `dedupe` React vào `vite.config.ts`; cho Vite và Vitest dùng chung phần cấu hình này. Sửa `dev-api.mjs` trả ảnh, mô phỏng từ dữ liệu đã biên dịch. Làm Q1 |
| **ĐP** | Sửa lockfile của `fastdocs`; `sync-mdx-books.mjs` cập nhật lockfile cùng lúc với tệp `.tgz` |

**Nghiệm thu**
- [ ] Bản sao sạch: `npm run cloud:setup` và `npm run cloud:smoke` exit 0.
- [ ] Bản build của cả ba studio mở được mọi mục chính, không có lỗi trang.
- [ ] Xuất trọn một video MP4 và một ảnh bằng đúng lệnh trong tài liệu.
- [ ] Ảnh và mô phỏng của 7 sách không còn 404; test nội dung khóa vẫn đạt.

### Giai đoạn 2 — Nội dung đúng (F-03, F-10, F-11, F-12, F-13, F-15) — ⬜ Chưa làm

| Làn | Việc |
| --- | --- |
| **S** | Đặt kiểu dữ liệu chặt cho 48 mẫu catalog. Dữ liệu thiếu hoặc sai cấu trúc hiện thông báo lỗi rõ. Sửa 6 nhóm hình ở F-03 và phần hình vẽ của F-26 (màu CodeDiff, vạch chia trục) |
| **R** | Sửa 4 video trống, 16 chỗ công thức thừa dấu, 3 lỗi KaTeX, SpeechBubble, ký tự hỏng. Xử lý 15 ví dụ chồng nhãn và các hình quá nhỏ |
| **M** | Chọn template ở thanh bên cuộn tới đúng mẫu; công thức ở mục Tiên đề; công thức bị cắt trên A4 |
| **Kiểm chéo** | Tính lại độc lập từng hình ở F-03, rồi rà cả 48 hình; mọi chỗ nghi ngờ ghi vào báo cáo |

Lỗi F-10 thuộc cách gọi trong ví dụ. Nếu phải sửa `faststats` để ném lỗi có mã thì tách thành đề xuất riêng.

**Nghiệm thu**
- [ ] 97/97 video mở được, không lỗi KaTeX, không còn lệnh LaTeX trần.
- [ ] Test của từng hình F-03 so với giá trị tính độc lập.
- [ ] Đưa dữ liệu rỗng hoặc sai vào từng hình thì có thông báo lỗi.
- [ ] Chủ dự án xem ảnh trước và sau.

### Giai đoạn 3 — Cổng kiểm tra trung thực (F-04, F-05) — ⬜ Chưa làm

| Làn | Việc |
| --- | --- |
| **S** | Test vẽ thật 48 hình, kiểm nội dung chứ không chỉ kiểm có tệp; đủ 48/48 mẫu |
| **R** | Cổng mở mọi ví dụ và template; đo hình học thật; chặn `Math.random` và nguồn thời gian; kiểm xuất một khung hình |
| **K** | Bỏ nhánh dự phòng tĩnh; đo hình học và tương phản thật ở 4 theme; thêm kiểm sơ đồ |
| **M** | Sửa lời gọi trình duyệt ở cổng hình học; bộ kiểm toán áp đúng theme; kiểm bản build |
| **ĐP** | Cổng đối xứng phân tích cú pháp thay vì so chuỗi, bắt được import nhiều dòng. Gom các cổng vào CI, chia theo studio để chạy song song. `verify:ecosystem` chạy đủ test |

**Danh sách lỗi còn mở.** Sau giai đoạn này các cổng sẽ báo những lỗi thật chưa sửa (F-08, chữ nhỏ…). Chúng được ghi thành danh sách công khai, mỗi dòng gắn mã phát hiện. CI báo lỗi nếu có lỗi mới, hoặc nếu một dòng đã hết lỗi mà chưa xóa. Danh sách phải **rỗng** ở GĐ6.

**Nghiệm thu**
- [ ] 9/9 lỗi cài thử của rev-118 bị bắt đúng lý do, cùng ít nhất 9 lỗi mới do agent kiểm chéo tự nghĩ ra.
- [ ] Mỗi cổng in số mục đã đo; đo 0 mục là lỗi.
- [ ] CI chạy lint, test, build và mở trang của cả ba studio.

### Giai đoạn 4 — Theme và tiếp cận (F-08, F-09, F-14, F-16, F-19) — ⬜ Chưa làm

| Làn | Việc |
| --- | --- |
| **S** | Tương phản, nhãn và vai trò ARIA của khung ứng dụng; chữ nhỏ dưới 11 px trong các hình domain; ô màu Modern và Blueprint khác nhau; chân trang không ghi "WCAG AA" khi chưa đo |
| **K** | Một nguồn màu duy nhất từ `slideTokens`; xóa thuộc tính `surface`; 7 sơ đồ và mọi template theo đủ 4 theme; sửa các template chưa đạt hình học |
| **M** | Phép kiểm tương phản hình dùng 4 theme đang có; sửa tương phản trang đọc; 2 template chưa đạt |
| **R** | Hai chỗ tương phản sát ngưỡng; template Lesson Intro; màu viết cứng |

Màu mang nghĩa khoa học (ví dụ màu nguyên tố) được giữ, có danh sách và lý do.

**Nghiệm thu**
- [ ] Công thức và chữ đạt 4,5:1 ở cả 4 theme của ba studio. Bước cố ý làm mờ được đo ở trạng thái đã hiện.
- [ ] Hình học: template 28/28, domain 48/48, sơ đồ 7/7.
- [ ] axe WCAG 2 AA: 0 lỗi ở các trang chính, sáng và tối, 1440 px và 390 px.
- [ ] Chủ dự án xem bảng ảnh 28 template × 4 theme của SlideKit.

### Giai đoạn 5 — Cấu trúc và dọn dẹp (F-17, F-18, F-20 đến F-25) — ⬜ Chưa làm

| Làn | Việc |
| --- | --- |
| **R** | Gỡ chu trình 144 tệp; tách `registry.tsx` theo nhóm và tải theo nhu cầu; gỡ thư viện thừa; làm rõ 101 và 97 |
| **K** | Gỡ 32 import ngược; tách registry, tải theo nhu cầu; gỡ thư viện thừa; chân trang ở 390 px |
| **M** | Xóa hoặc khôi phục `perf`, `test:host`; xử lý cảnh báo KaTeX nếu có bản vá tương thích |
| **ĐP** | Cổng chống chu trình và import ngược; ngân sách kích thước; số đếm lấy từ catalog; sửa AGENTS và tài liệu lệch |

`AGENTS.md` chỉ được sửa sau khi chủ dự án xem phần thay đổi.

**Nghiệm thu**
- [ ] 0 chu trình, 0 import ngược, có cổng giữ.
- [ ] JavaScript tải lần đầu của Remotion và SlideKit giảm ít nhất một nửa so với 3,65 MB và 3,18 MB.
- [ ] Danh sách thư viện không còn mục thừa; `npm audit` không tăng.

### Giai đoạn 6 — Nghiệm thu độc lập — ⬜ Chưa làm

- [ ] Agent kiểm chéo, không tham gia sửa, chạy lại toàn bộ phép đo của rev-118 từ bản sao sạch.
- [ ] Kiểm thêm phần rev-118 chưa làm: in slide ra PDF, mở đủ 5 bộ slide, mở đủ các bài của mọi sách.
- [ ] Danh sách lỗi còn mở rỗng.
- [ ] ĐP viết báo cáo nghiệm thu, đối chiếu từng mã F-01 đến F-26.
- **Đóng kế hoạch** chỉ khi chủ dự án xác nhận.

## 5. Trạng thái đích sau khi hoàn tất kế hoạch

| Phát hiện | Trạng thái đích | GĐ | Bằng chứng để đóng |
| --- | --- | :---: | --- |
| F-01 | Bản build mở được, đọc được sách theo Q1 | 1 | Trình duyệt mở bản build |
| F-02 | Xuất được video theo tài liệu | 1 | Tệp MP4 và cổng xuất một khung hình |
| F-03 | Các hình đã nêu đúng | 2 | Test so với giá trị độc lập và chủ dự án duyệt ảnh |
| F-04 | Cổng đo thật | 3 | 9/9 lỗi cũ và 9 lỗi mới bị bắt |
| F-05 | CI phủ ba studio | 3 | Lượt CI xanh trên GitHub |
| F-06 | Cài sạch thành công | 1 | `cloud:setup` exit 0 |
| F-07 | Ảnh, mô phỏng hiện đủ | 1 | 0 lỗi 404 ở 7 sách |
| F-08, F-09 | Một nguồn màu, 4 theme khác nhau thật | 4 | Đo tương phản và so ảnh |
| F-10, F-11, F-12 | 97/97 ví dụ đạt | 2 | Cổng mở mọi ví dụ |
| F-13 | Ba lỗi giao diện hết | 2 | Test thao tác trình duyệt |
| F-14 | Khung đạt AA | 4 | axe 0 lỗi |
| F-15 | Dữ liệu sai thì báo lỗi | 2 | Test dữ liệu sai ở 48 hình |
| F-16, F-19 | Không còn bảng màu cũ; màu cứng chỉ còn màu khoa học có lý do | 4 | Cổng quét màu |
| F-17, F-18 | Không chu trình, tải lần đầu giảm một nửa | 5 | Cổng kiến trúc và ngân sách |
| F-20 đến F-23, F-25 | Hết | 5 | Kiểm trong báo cáo nghiệm thu |
| F-24 | Vá nếu có bản tương thích; nếu không thì ghi ngoại lệ có lý do | 5 | `npm audit` |
| F-26 | Hết | 2, 4 | Kiểm ảnh và test |

**Kế hoạch vẫn mở nếu** còn bất kỳ dòng nào thiếu bằng chứng, danh sách lỗi còn mở chưa rỗng, hoặc chủ dự án chưa duyệt ảnh ở GĐ2 và GĐ4.

## 6. Rủi ro và cách giữ an toàn

| Rủi ro | Cách giữ |
| --- | --- |
| Hai agent ghi đè nhau | Bảng sở hữu ở 2.2. Điều phối đối chiếu danh sách tệp đã đổi trước mỗi commit |
| Agent báo xong khi chưa xong | Điều phối tự chạy lại; GĐ6 do agent khác kiểm |
| Sửa gói dùng chung làm hỏng một studio | Kiểm cả ba studio ở điểm nối cuối mỗi giai đoạn |
| Đổi màu diện rộng làm xấu slide | Làm sau khi có cổng đo (GĐ3); chủ dự án duyệt bảng ảnh |
| Phiên cloud bị thu hồi giữa chừng | Commit và push lên nhánh làm việc sau mỗi giai đoạn |
| Subagent tốn nhiều hạn mức sử dụng | Chỉ mở agent theo bảng của giai đoạn, không chia nhỏ thêm |

Không mở pull request và không merge khi chủ dự án chưa yêu cầu.
