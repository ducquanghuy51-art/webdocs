# Kế hoạch PK-49 `codeview`

> Tô sáng, chú thích, diff, thu gọn, terminal, hex, JSON, cây thư mục.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-49-codeview.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 5 công việc |
| Ước lượng | 17 ngày công; khoảng 6 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | [`lean-bridge`](pk-53-lean-bridge.md), [`mdx-pipeline`](pk-54-mdx-pipeline.md), [`ui-book`](pk-56-ui-book.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Khối mã và tô sáng | 0 | 6 | R0, R1, R2a, R2b |
| [M2](#m2) | Chú thích, diff, terminal | 1 | 5 | R1, R2a, R2b |
| [M3](#m3) | Dữ liệu dạng văn bản | 2 | 3 | R4 |
| [M4](#m4) | Walkthrough và tra cứu | 3 | 3 | R4 |

<a id="m1"></a>

## M1: Khối mã và tô sáng

**Mã:** `PK-49.M1` · **Giai đoạn:** 0 · **Ước lượng:** 6 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

**Mở khóa:** [`lean-bridge` M1](pk-53-lean-bridge.md#m1), [`mdx-pipeline` M1](pk-54-mdx-pipeline.md#m1), [`ui-book` M1](pk-56-ui-book.md#m1), [`ui-book` M2](pk-56-ui-book.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-49.M1.T1` | highlight ở build, ba chủ đề, đệm | 3 |
| `PK-49.M1.T2` | CodeBlock, CodeTabs, copy, in | 3 |

**Tiêu chí nghiệm thu**

- [ ] Không có Shiki trong bundle trang đọc
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-49-codeview/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Chú thích, diff, terminal

**Mã:** `PK-49.M2` · **Giai đoạn:** 1 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-49.M2.T1` | LineHighlight, Annotate, Diff, Fold, Terminal | 5 |

**Tiêu chí nghiệm thu**

- [ ] Sao chép cho văn bản chạy được
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-49-codeview/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Dữ liệu dạng văn bản

**Mã:** `PK-49.M3` · **Giai đoạn:** 2 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-49.M3.T1` | HexDump, JSON, FileTree, bố cục bộ nhớ | 3 |

**Tiêu chí nghiệm thu**

- [ ] Chuỗi giống HTML được thoát
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-49-codeview/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Walkthrough và tra cứu

**Mã:** `PK-49.M4` · **Giai đoạn:** 3 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-49.M4.T1` | Walkthrough, CommandRef, APIRef, StackTrace | 3 |

**Tiêu chí nghiệm thu**

- [ ] axe đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-49-codeview/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Ảnh chụp theo ngôn ngữ chính và ba chủ đề.
- Sao chép cho đúng văn bản chạy được.
- Chuỗi ANSI và nội dung giống HTML được thoát đúng.
- axe và tương phản.

## Rủi ro và câu hỏi mở

- Ngữ pháp cho ngôn ngữ đồ chơi, giả mã tiếng Việt cần tự viết.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Mọi widget có `describe()` và `toStatic()` (khi là widget), điều khiển được bằng bàn phím, tôn trọng giảm chuyển động.
- [ ] Đã đo kích thước, nạp lười phần nặng, nằm trong ngân sách.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Có trang demo trong `playground` và ví dụ MDX (với phần có hiển thị).
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).

## Component chờ phân công

Gói này đang giữ 34 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-49-codeview.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
