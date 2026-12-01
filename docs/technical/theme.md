# Theme `classic`

Tên ở dự án cũ: `co-dien`. Hiện mới có **chữ và màu** (M1 nhóm 1, đang chờ chủ dự án kiểm). Bố cục thuộc nhóm 2, kiểu dáng các khối thuộc nhóm 3.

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
- CSS nằm ở `src/reader/themes/classic/`: `theme.css` (màu, chữ), `fonts.css` (phông).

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
| Công thức | STIX Two Math |

- Chữ thân bài 21px, giãn dòng 1,65. Chỉ nạp độ đậm 400 và 600; tắt giả lập kiểu chữ (`font-synthesis: none`).
- Tiêu đề không in đậm.
- Đoạn thân bài canh đều, đoạn nối tiếp thụt đầu dòng; màn hình hẹp hơn 600px canh trái.
- Phông đi kèm gói, giấy phép OFL-1.1.

## 5. Công thức (đang chờ chủ dự án chọn)

So hai cách ở trang `/math` của web xem trước.

| | A. MathML + STIX Two Math (**đang tạm dùng**) | B. HTML + phông KaTeX |
|---|---|---|
| Chữ Việt có dấu chồng | Đúng, ở các mẫu đã thử | Lệch ở "Ễ", "ế" |
| `\mathbb`, `\mathcal`, `\mathbf`... | Đúng sau khi công cụ đổi sang ký tự Unicode | Đúng |
| `\cancel`, `\boxed` | **Không vẽ được**; build dừng và báo lỗi | Vẽ được |
| Đường kẻ trong `array` | **Không vẽ được**; build dừng và báo lỗi | Vẽ được |
| Căn cột trong `aligned`, `cases` | **Khác bản chuẩn** | Đúng |

Kết quả quan sát trên trình duyệt trong ứng dụng Claude (nhân Chromium). Chưa thử Firefox, Safari. Danh sách thiếu sót của A chỉ gồm những mẫu đã thử, **có thể còn thứ khác**.

`src/compiler/mathml-fixes.ts` sửa bốn điểm trong MathML của KaTeX: chữ Việt bị tách dấu, dấu đạo hàm bị đẩy cao, tên hàm dính toán hạng, kiểu chữ toán bị mất.

## 6. Trang đối chiếu

`/compare/<sách>/<bài>` đặt bản mới cạnh một trang dựng lại từ CSS mẫu cũ (`demo/app/reference/original-co-dien.css`, chép nguyên văn). **Đây không phải trang cũ đang chạy:** cách ghép thẻ HTML của trang đối chiếu do dự án này viết. Khối, nhãn, bố cục ở bản mới còn khác vì chưa tới nhóm 2, 3.
