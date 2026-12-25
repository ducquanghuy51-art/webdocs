# Theme `classic`, `modern` và `notebook`

Sách chọn giao diện bằng `theme` trong `book.yaml`. Các mục từ đầu đến hết mục 6 nói về `classic` (riêng cách dựng công thức ở mục 5 dùng chung cho mọi theme); `modern` ở [phần `modern`](#theme-modern-m7), `notebook` ở [phần cuối](#theme-notebook-m8).

Tên ở dự án cũ của `classic`: `co-dien`. Theme này có chữ, màu, bố cục, kiểu dáng mọi khối, thanh đi lại, trang sách và trang phụ. Từng phần được chủ dự án xác nhận ở mốc ghi trong tiêu đề mục.

## 1. Cách dùng

```tsx
import "mdx-books/themes/classic.css";
import { ClassicTheme, LessonView } from "mdx-books/reader";

<ClassicTheme theme="paper">
  <LessonView lesson={lesson} />
</ClassicTheme>;
```

Web quyết định vùng áp theme lớn đến đâu; muốn nền phủ cả trang thì cho vùng đó cao bằng màn hình.

## 2. Quy ước

- Kiểu dáng bám vào `data-style="classic"`, `data-theme`, và `data-block`, `data-part` do trình đọc đặt.
- Component không ghi cứng màu, phông; chỉ dùng biến CSS.
- CSS nằm ở `src/reader/themes/classic/`: `theme.css` (màu, chữ), `layout.css` (bố cục), `blocks.css` (khối), `navigation.css` (đi lại, tùy chọn đọc, xem nhanh), `book.css` (trang sách, ảnh, trang phụ), `fonts.css` (phông).

## 3. Ba chủ đề

| `theme` | Tên hiển thị | Nền | Chữ | Màu nhấn |
|---|---|---|---|---|
| `paper` | Giấy | `#f7f2e6` | `#2a231a` | `#8a2a1f` |
| `sepia` | Sepia | `#ecdcbc` | `#33261a` | `#7a2418` |
| `night` | Đêm | `#17140f` | `#ddd3c0` | `#e08b72` |

Bảng màu là C1 "Son" của bản mẫu cũ. Các biến còn lại (`--muted`, `--line`, `--control`, `--on-accent`, `--accent-2`, `--code-bg`) xem trong `theme.css`. Test `tests/theme.test.ts` so màu với CSS mẫu gốc.

## 4. Chữ

| Dùng cho | Phông |
|---|---|
| Thân bài, tiêu đề | EB Garamond |
| Mã | Source Code Pro |
| Ký hiệu trong công thức | Phông KaTeX (cỡ 1,08 lần chữ thân bài) |
| Chữ trong `\text{...}` | Phông thân bài |

- Chữ thân bài 21px, giãn dòng 1,65. Chỉ nạp độ đậm 400 và 600; tắt giả lập kiểu chữ (`font-synthesis: none`).
- Tiêu đề không in đậm.
- Đoạn thân bài canh đều, đoạn nối tiếp thụt đầu dòng; màn hình hẹp hơn 600px canh trái.
- Phông đi kèm gói, giấy phép OFL-1.1.

## Bố cục "lề sách" (`layout.css`, M1 nhóm 2, chủ dự án xác nhận đạt ngày 01/12/2026)

`LessonView` tự dàn trang, nên **web dùng thư viện không giới hạn bề rộng vùng chứa bài**; giới hạn hẹp hơn khoảng 941px trên màn hình rộng sẽ làm ghi chú ở lề tràn ra.

| Vùng đọc | Bố cục |
|---|---|
| Từ 29em + 332px (cỡ Vừa: 941px, tức cửa sổ khoảng 960px) | Cột chữ 29em lệch trái, lề phải cho ghi chú rộng 220px; cả khối canh giữa trang |
| Hẹp hơn | Một cột canh giữa; ghi chú nằm trong dòng, thụt vào |

- **Đầu trang bài** (`data-block="chapter"`), kiểu A chủ dự án chọn ngày 01/12/2026. Bài đầu chương (`data-variant="opening"`): chữ "Chương", số La Mã lớn, tên chương, họa tiết, rồi tên bài. Các bài sau (`continued`): một dòng nhỏ "Chương I · tên chương", rồi tên bài.
- **Ghi chú:** chú thích `[^ten]` thành `data-part="note"`, đánh số lại từ 1 ở mỗi bài. Nội dung đứng ngay sau số trong HTML, nên trình đọc màn hình đọc tại chỗ.
- **Chuyển động:** chỉ ở đầu trang, chạy một lần, xong trong 950ms; không chạy khi in hoặc khi người đọc chọn giảm chuyển động. Chủ đề, cột và thân bài không có hiệu ứng. Thẻ trình duyệt đang chạy ngầm có thể tạm dừng hiệu ứng cho tới khi được xem.
- Công thức quá rộng cuộn trong chỗ của nó. Trên màn hình rộng, **đoạn có ghi chú không cuộn riêng** được, nên một công thức trong dòng rất dài ở đoạn đó có thể tràn khỏi cột.

## Khối nền (`blocks.css`, M1 nhóm 3, chủ dự án xác nhận đạt ngày 01/12/2026)

Kiểu "vạch lề" của bản mẫu cũ.

| Thành phần | Kiểu dáng |
|---|---|
| Nhãn khối | Chữ hoa, cỡ 0,8, đậm 600, màu nhấn; tên khối nghiêng, ngoặc do CSS thêm (bảng không có ngoặc) |
| Định nghĩa, định lý | Vạch trái 1px và 4px; thân định lý nghiêng |
| Ví dụ | Không vạch, lùi 1,6em, cỡ 0,92 |
| Chứng minh | Thẻ `details` mở sẵn; dấu cộng, trừ; ∎ cuối dòng cuối |
| Công thức đánh số | Số ở bên phải, nằm ngoài vùng cuộn |
| Danh sách | Dấu đầu dòng màu nhấn; không số thì dùng gạch ngang |
| Bảng | Chỉ kẻ ngang; tiêu đề cột nghiêng, không đậm; cuộn trong vùng riêng, nhận tiêu điểm bàn phím |
| Đoạn mã | Nền `--code-bg`, vạch trái; chuỗi, số, tên hàm màu `--accent-2` |

Bài tập và lời giải có kiểu từ nhóm 5, xem mục "Bài tập".

## Bài tập (M1 nhóm 5, chủ dự án xác nhận đạt ngày 01/12/2026)

| Thành phần | Kiểu dáng |
|---|---|
| Bài tập | Đường kẻ đôi trên và dưới, không đóng hộp (theo bản mẫu cũ) |
| Đầu bài tập | Nhãn chữ hoa màu nhấn, tên trong ngoặc, mức độ chữ nhỏ màu phụ |
| Dòng "Gợi ý", "Lời giải" | Như dòng đóng mở của chứng minh; cao ít nhất 44px để chạm. Tab cũng cao ít nhất 44px |

**Cách mở:** đóng sẵn; mở dòng này thì dòng kế mới hiện; "Lời giải" hiện sau cùng. Đóng lại không làm ẩn dòng đã hiện; tải lại trang thì về ban đầu. Bàn phím: `Tab`, rồi `Enter` hoặc `Space`. Khi mã chưa chạy, mọi dòng hiện nhưng vẫn đóng. Dẫn chiếu tới thứ trong phần ẩn thì mở phần đó. **Đây không phải lớp bảo vệ nội dung.** Bản in chưa xử lý.

## Khối bổ trợ (M1 nhóm 4, chủ dự án xác nhận đạt ngày 01/12/2026)

| Thành phần | Kiểu dáng |
|---|---|
| Bổ đề, hệ quả | Như định lý: vạch đậm, thân nghiêng |
| Cạm bẫy | Vạch đôi 4px, dấu ☞ trước nhãn |
| Mục tiêu, trực giác, ý tưởng chìa khóa, phân tích, lưu ý, trường hợp biên, phản ví dụ, nhận xét, phương pháp, tổng kết | Chỉ nhãn chữ hoa; không vạch, không kẻ (chủ dự án chọn phương án thuần chữ ngày 01/12/2026) |
| Thuật toán từng bước | Danh sách đánh số, số màu nhấn; tên (nếu có) nghiêng, không ngoặc |
| Nhiều cách giải | Hàng tab trên một đường kẻ mảnh; tab đang chọn màu nhấn, gạch chân, đậm 600; hẹp thì tab xuống dòng |

**Đổi tab:** chuột; bàn phím: `Tab` vào hàng tab, phím mũi tên trái, phải, `Home`, `End`. Khi mã chưa chạy trên trình duyệt, mọi cách hiện lần lượt kèm tên; vì vậy lúc mới tải trang có thể thấy đủ mọi cách trong chốc lát rồi mới thu thành tab. Dẫn chiếu tới thứ nằm trong tab ẩn thì mở tab đó. **Bản in chưa xử lý.**

## Hình (M1 nhóm 6, chủ dự án xác nhận đạt ngày 01/12/2026)

Canh giữa; số hình và chú thích ở dưới, chú thích nghiêng màu phụ. Hình phóng tối đa 1,5 lần bề rộng khai trong `viewBox`, thu vừa cột khi màn hình hẹp. Chữ trong hình dùng phông thân bài.

| Màu công cụ đưa vào | Biến của theme | Thường dùng cho |
|---|---|---|
| `text` | `--text` | Chữ, số |
| `muted` | `--muted` | Trục, tiệm cận |
| `line` | `--line` | Lưới |
| `accent` | `--accent` | Đường chính, điểm, vùng tô (mờ) |
| `accent2` | `--accent-2` | Đường phụ, ví dụ tiếp tuyến |
| `background` | `--bg` | Ruột chấm rỗng (tự truyền) |

## Mở bài (xem tổng thể M1, chủ dự án xác nhận đạt ngày 01/12/2026)

Theo bản mẫu cũ. Lời đề từ: lùi 28% về bên phải, nghiêng, cỡ 0,88, canh phải; nguồn viết hoa nhỏ màu phụ. Đoạn dẫn nhập: chữ cái đầu cỡ 3,5 lần, màu nhấn, nổi bên trái.

## Đi lại trong sách (`navigation.css`, M2 nhóm 1, chủ dự án xác nhận đạt ngày 01/12/2026)

Mục lục và nút chuyển bài nằm thẳng với cột chữ. **Mục lục** (gập ở đầu bài, đóng sẵn; chủ dự án chọn ngày 01/12/2026): dòng "Mục lục" chữ hoa màu nhấn có dấu cộng, trừ; bên trong chữ cỡ 0,82, tên chương nghiêng, bài đang đọc màu nhấn đậm 600. Màn hình cảm ứng thì mỗi liên kết cao ít nhất 44px. **Chuyển bài:** đường kẻ mảnh phía trên; "← Bài trước", "Bài sau →" chữ hoa nhỏ màu phụ, tên bài màu nhấn; không tô nền.

**Đường về trang sách** (bản rà soát M2, F1; chủ dự án xác nhận đạt và chọn ngày 01/12/2026): liên kết "Trang sách" ở hàng đầu trang, trước "Mục lục", cùng kiểu chữ với "Mục lục". Trang cuối cuốn có "Về trang sách" ở chỗ "Bài sau". Cao ít nhất 44px. Ở điện thoại, hàng đầu trang thành hai dòng.

## Tùy chọn đọc (M2 nhóm 2, chủ dự án xác nhận đạt ngày 01/12/2026)

**Cỡ chữ:** 18, 21 (mặc định), 24, 27px. Chữ, tiêu đề, công thức, ghi chú, mã phóng theo; **hình không phóng**, lề ghi chú vẫn rộng 220px. Cột vẫn 29em, nên cỡ lớn cần cửa sổ rộng hơn mới có ghi chú ở lề (cỡ 24px khoảng 1050px, 27px khoảng 1135px).

**Chỗ đặt:** mục "Tùy chọn đọc" gập cạnh "Mục lục" ở đầu bài (chủ dự án chọn ngày 01/12/2026).

**Nút:** chữ trơn, lựa chọn đang dùng gạch chân màu nhấn; cao ít nhất 44px. Nút đánh dấu đã học viền mảnh màu nhấn, không tô nền. Mục lục thêm dấu ✓ và dòng "Đã học x/y bài". Khi mã chưa chạy, các phần này không hiện.

## Lật trang (M10 nhóm 1, chờ chủ dự án kiểm)

Dùng chung cho ba giao diện (`themes/paged.css`), chỉ lấy màu, phông từ biến của giao diện. Trang là một cột bằng cột đọc, cao bằng chỗ còn lại của cửa sổ (tối thiểu 320px), khe giữa hai cột 48px. Thanh "← Trước | 3 / 12 | Sau →" dưới bài, nút cao ít nhất 44px, viền mảnh. Chi tiết kỹ thuật ở [architecture.md](architecture.md).

## Xem nhanh (M2 nhóm 3, chủ dự án xác nhận đạt ngày 01/12/2026)

Ô dùng nền của chủ đề, đường kẻ mảnh, không bóng đổ đậm; hai nút "Đi tới", "Đóng" ở đầu ô; nội dung dài thì cuộn bên trong. **Chỗ đặt** (chủ dự án chọn ngày 01/12/2026): ô nổi gần dẫn chiếu; hẹp hơn 600px thì là tấm ở mép dưới. CSS ở cuối `navigation.css`.

## Trang sách và ảnh (`book.css`, M2 nhóm 4, chủ dự án xác nhận đạt ngày 01/12/2026)

**Ảnh trong bài:** canh giữa, tối đa bằng cỡ gốc và bằng cột chữ; số hình, chú thích như hình vẽ; không đổi màu theo chủ đề. **Bìa:** rộng tối đa 15rem; ảnh bìa viền mảnh. **Bìa chữ:** khung kẻ đôi, tên sách, phụ đề nghiêng, họa tiết hình thoi, tác giả chữ hoa nhỏ. **Trang sách** (chủ dự án chọn ngày 01/12/2026): một cột canh giữa như trang tựa, theo thứ tự bìa, tên sách, tác giả, nút đọc, lời giới thiệu, mục lục mở sẵn.

## Trang phụ, tài liệu tham khảo, danh sách định lý (`book.css`, M2 nhóm 5, chủ dự án xác nhận đạt ngày 01/12/2026)

**Đầu trang phụ:** chỉ tiêu đề, canh giữa. **Mục lục:** trang phụ đứng sát lề, cách các chương bằng đường kẻ mảnh. **Tài liệu tham khảo:** số trong ngoặc vuông màu nhấn bên trái, nội dung thẳng một cột. **Danh sách định lý** (chủ dự án chọn ngày 01/12/2026): dưới tên chương, mỗi mục một dòng "Định lý 1.2 (tên)", số màu nhấn.

## 5. Công thức

**Đã chốt ngày 01/12/2026:** KaTeX dàn công thức thành HTML lúc build, kèm MathML cho trình đọc màn hình.

**Vì sao không dùng MathML với STIX Two Math như bản mẫu cũ:** khi thử trên trình duyệt trong ứng dụng Claude (nhân Chromium), cách đó làm mất nét gạch bỏ, khung và đường kẻ bảng mà không báo gì, và căn cột `aligned`, `cases` khác đi. Mã của cách đó đã được gỡ; còn xem được trong lịch sử git (mốc `208fb11`). Vì vậy ký hiệu toán **không dùng phông STIX Two Math** của bản mẫu cũ.

### Dấu câu sau công thức

Trình duyệt được phép ngắt dòng ngay sau công thức trong dòng, làm dấu câu rớt xuống một mình. Trình đọc bọc công thức và dấu câu liền sau (`. , ; : ! ?`, ngoặc và nháy đóng, `…`) trong `data-part="math-glue"` không ngắt dòng, và đặt `data-part="math-break"` giữa các phần KaTeX chia sẵn để công thức dài vẫn ngắt được. **Chỉ cấm ngắt ở mối nối là không đủ** (đã thử trên nhân Chromium), cả chữ nối từ U+2060 cũng không có tác dụng. Cách chèn chỗ ngắt dựa vào lớp `katex-base` của KaTeX; nâng cấp KaTeX thì chạy lại test và nhìn lại trên trang.

Đoạn văn chừa 2px ở mép phải: khung chỉ số dưới của KaTeX thò ra 2px khi nằm sát mép, đủ làm hiện thanh cuộn.

**Chưa xử lý:** ngoặc **mở** đứng ngay trước công thức, dấu câu đứng sau một chú thích.

### Chữ Việt trong công thức (`src/compiler/vietnamese-text.ts`)

KaTeX không có sẵn chữ Việt. Mã này:

1. **Khai 134 chữ cái tiếng Việt** (thường và hoa) là ký tự chữ, để KaTeX không tách thành chữ gốc đội dấu rời.
2. **Đổi lại "ì", "í", "î"**, vì KaTeX có xử lý riêng biến chúng thành i không chấm kèm dấu rời.
3. **Khai chiều cao, chiều sâu** để nét phân số, nét căn, khung, gạch trên và gạch dưới không cắt ngang dấu.
4. Theme cho chữ trong `\text{...}` dùng phông của bài; ký hiệu toán dùng phông KaTeX.

Chiều cao đo từ EB Garamond. **Đổi phông chữ của theme thì phải đo lại.** Cách này dùng hai hàm nội bộ của KaTeX (`__defineSymbol`, `__setFontMetrics`) và file số đo của nó; phiên bản KaTeX được ghim, nâng cấp thì phải chạy lại test **và nhìn lại trên trang** một bài có chữ Việt trong phân số, căn, khung, gạch trên và gạch dưới. Bề rộng khai cho chữ Việt mượn của chữ gốc.

## 6. Trang đối chiếu

`/compare/<sách>/<bài>` đặt bản mới cạnh một trang dựng lại từ CSS mẫu cũ (`demo/app/reference/original-co-dien.css`, chép nguyên văn; CSS này trỏ tới phông STIX nên `@fontsource/stix-two-math` còn là công cụ phát triển, **không đi theo gói**). **Đây không phải trang cũ đang chạy:** cách ghép thẻ HTML của trang đối chiếu do dự án này viết. Công thức ở trang đối chiếu cũng dựng theo cách đang dùng, nên **không dùng nó để so phông công thức** với bản cũ. Khối, nhãn, bố cục ở bản mới còn khác vì chưa tới nhóm 2, 3.

# Theme `modern` (M7)

Hướng nhìn M-A "Phẳng", chủ dự án chọn ngày 03/12/2026. Sách chọn bằng `theme: modern` trong `book.yaml`; web áp bằng `BookTheme` và nạp `mdx-books/themes/modern.css`. Mã ở `src/reader/themes/modern/`.

| `theme` | Nền | Chữ | Màu nhấn | Định lý | Ví dụ | Coi chừng |
|---|---|---|---|---|---|---|
| `paper` | `#ffffff` | `#1c2128` | `#1f5fbf` | `#7a3fb0` | `#0d6353` | `#9a4b00` |
| `sepia` | `#f4ead5` | `#33291c` | `#1b4a8c` | `#653090` | `#0b5445` | `#7c3a00` |
| `night` | `#12151a` | `#dce1e8` | `#82b1ff` | `#c8a2f2` | `#74d3bb` | `#f2b071` |

- Chữ thân bài và tiêu đề: Inter (đậm 600); mã: Source Code Pro. Cỡ chữ: 16, **18** (Vừa), 21, 24px. Test `tests/modern-theme.test.ts` giữ độ tương phản từ 4,5:1.
- Cột đọc 36em; vùng đọc rộng từ 36em + 292px thì ghi chú ra lề phải.
- Đã có kiểu cho mọi phần trình đọc vẽ ra: khối nội dung, bài tập (`blocks.css`); mục lục, tùy chọn đọc, chuyển bài, tìm kiếm (`navigation.css`); trang sách, bìa, trang phụ, danh sách định lý, màn hình khóa, mô phỏng, âm thanh, video (`book.css`). Hình bên trong mô phỏng không đổi theo chế độ màu; nút web chèn vào màn hình khóa do web tự tạo kiểu.
- Điều khiển: nền `--accent` với chữ `--on-accent` cho nút chính và lựa chọn đang dùng; viền `--control` (từ 3:1); chữ khớp khi tìm tô nền `--highlight`.
- Cách phân biệt khối (nhóm 3):

| Khối | Cách trình bày |
|---|---|
| Định nghĩa; định lý, bổ đề, hệ quả; ví dụ | Vạch màu bên trái (màu nhấn; màu định lý; màu ví dụ) |
| Mục tiêu, tổng kết | Dấu vuông trước nhãn, kẻ ngang trên và dưới |
| Dạng toán và phương pháp | Dấu vuông, màu nhấn |
| Trực giác, ý tưởng chìa khóa, phân tích | Dấu thoi, màu ví dụ |
| Lưu ý, nhận xét | Dấu tròn, màu chữ phụ |
| Cạm bẫy, trường hợp biên, phản ví dụ | Dấu tam giác, màu `--warn` |
| Bài tập | Kẻ màu nhấn ở trên, kẻ mảnh ở dưới; gợi ý và lời giải là các hàng đóng mở |
- Chiều cao chữ Việt trong công thức đo theo EB Garamond (mục 5); với Inter chữ không đè nét nhưng khoảng hở dưới `\overline` rất hẹp.
- Web xem trước có nút "Giao diện: Theo sách, classic, modern, notebook" để thử một cuốn bất kỳ mà không sửa file. Lựa chọn ghi cả vào cookie `mdx-demo-design`, nên máy chủ dựng đúng giao diện ngay từ lần vẽ đầu.

# Theme `notebook` (M8)

Hướng nhìn N-A "Vở ô li", chủ dự án chọn ngày 03/12/2026. Sách chọn bằng `theme: notebook` trong `book.yaml`; web áp bằng `BookTheme` và nạp `mdx-books/themes/notebook.css`. Mã ở `src/reader/themes/notebook/`.

| `theme` | Nền giấy | Đường kẻ ô | Chữ | Màu nhấn | Định lý | Ví dụ | Lưu ý |
|---|---|---|---|---|---|---|---|
| `paper` | `#fdfdf8` | `#dfeaf6` | `#1f2733` | `#1a519f` | `#862865` | `#0f5a45` | `#8a3d06` |
| `sepia` | `#f3e9d2` | `#e4d5b2` | `#30261a` | `#153f7c` | `#681f4c` | `#094433` | `#6d2f00` |
| `night` | `#14181d` | `#232d39` | `#e1e6ec` | `#93c0ff` | `#eca9d4` | `#86d9bd` | `#f5b97e` |

- Giấy kẻ ô 24px (`--grid`, `--rule`). Chữ vẫn đạt từ 4,5:1 cả khi nằm đè lên đường kẻ (test `tests/notebook-theme.test.ts`).
- Tiêu đề, nhãn khối, dòng "Chương": Patrick Hand (chỉ một độ đậm); thân bài: Nunito (400, 700); mã: Source Code Pro. Cỡ chữ: 16, **18** (Vừa), 21, 24px. Không dùng chữ viết tay cho đoạn văn.
- Cột đọc 36em; vùng đọc rộng từ 36em + 292px thì ghi chú ra lề phải.
- Định nghĩa, định lý, ví dụ, lưu ý, hình: khung nét mảnh trên nền `--surface`, mỗi loại một màu viền và nhãn; hình viền `--line`. Đầu bài đóng khung như nhãn vở.
- Cách phân biệt khối (nhóm 3, gói 0.32.1):

| Khối | Cách trình bày |
|---|---|
| Định nghĩa; định lý, bổ đề, hệ quả; ví dụ; lưu ý; hình | Khung nét liền |
| Mục tiêu, tổng kết, phương pháp, trực giác, ý tưởng chìa khóa, phân tích, nhận xét, cạm bẫy, trường hợp biên, phản ví dụ | Khung nét đứt, dấu hình trước nhãn (vuông, thoi, tròn, tam giác) |
| Bài tập | Phiếu khung đậm, nhãn trên dải đầu phiếu; gợi ý, lời giải là các hàng đóng mở |
| Chứng minh | Dòng đóng mở, dấu kết thúc |
| Bảng | Kẻ đủ ô |

- Đi lại, trang sách, khối tương tác (nhóm 4, gói 0.32.2; `navigation.css`, `book.css`):

| Phần | Cách trình bày (phương án 1 của ba chi tiết, chủ dự án chọn ngày 03/12/2026) |
|---|---|
| Hàng đầu trang, chuyển bài | Mỗi mục là một thẻ đóng khung trên giấy trắng; mở ra thành tờ giấy viền màu nhấn |
| Trang sách | Bìa bên trái, thông tin bên phải trong một nhãn vở; mục lục là tờ đóng khung, mỗi bài một dòng kẻ đứt; hẹp thì xếp dọc |
| Bìa chữ (sách không có ảnh) | Bìa vở màu mực, viền trong, chữ viết tay canh giữa |
| Tìm kiếm, danh sách định lý | Mỗi kết quả là một thẻ đóng khung |
| Màn hình khóa | Phiếu khung đậm |
| Mô phỏng, âm thanh, video | Khung nét mảnh như hình |

- Bên trong mô phỏng giữ nguyên như mô phỏng tự vẽ, không đổi theo chế độ màu. Chưa có kiểu cho bản in.
