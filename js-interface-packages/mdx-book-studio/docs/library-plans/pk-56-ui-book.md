# Kế hoạch PK-56 `ui-book`

> Hệ thiết kế, chủ đề, khối ngữ nghĩa, bố cục, thanh điều hướng, hoạt ảnh mở chương.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-56-ui-book.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L3 |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | XL |
| Số mốc, số công việc | 5 mốc, 8 công việc |
| Ước lượng | 50 ngày công; khoảng 16 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`mathrender`](pk-41-mathrender.md), [`codeview`](pk-49-codeview.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Mã thông số và chủ đề | 0 | 11 | R0, R1, R2a, R2b |
| [M2](#m2) | Khối ngữ nghĩa và bố cục | 0 | 14 | R0, R1, R2a, R2b |
| [M3](#m3) | Khung đọc và khung widget | 0 | 13 | R0, R1, R2a, R2b |
| [M4](#m4) | Nối người học | 1 | 4 | R1, R2a, R2b |
| [M5](#m5) | Hoàn thiện | 2 | 8 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [2](../03-quyet-dinh-adr.md) | Framework giao diện cho widget | M1 |

<a id="m1"></a>

## M1: Mã thông số và chủ đề

**Mã:** `PK-56.M1` · **Giai đoạn:** 0 · **Ước lượng:** 11 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`codeview` M1](pk-49-codeview.md#m1), [`core` M1](pk-01-core.md#m1), [`i18n` M1](pk-03-i18n.md#m1), [`infra` M2](pk-00-infra.md#m2), [`mathrender` M1](pk-41-mathrender.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-56.M1.T1` | Màu giấy, sepia, đêm, phông đủ dấu tiếng Việt, thang chữ | 7 |
| `PK-56.M1.T2` | ThemeProvider không nháy, print.css cơ bản | 4 |

**Tiêu chí nghiệm thu**

- [ ] Tương phản đạt AA ở ba chủ đề
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-56-ui-book/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Khối ngữ nghĩa và bố cục

**Mã:** `PK-56.M2` · **Giai đoạn:** 0 · **Ước lượng:** 14 ngày công

**Chờ:** [`codeview` M1](pk-49-codeview.md#m1), [`mathrender` M1](pk-41-mathrender.md#m1); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-56.M2.T1` | SemanticBlock và preset, Proof | 6 |
| `PK-56.M2.T2` | Columns, Sidenote, Tabs, Accordion, Callout, Figure | 8 |

**Tiêu chí nghiệm thu**

- [ ] Đọc được khi tắt JavaScript
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-56-ui-book/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Khung đọc và khung widget

**Mã:** `PK-56.M3` · **Giai đoạn:** 0 · **Ước lượng:** 13 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

**Mở khóa:** [`playground` M1](pk-68-playground.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-56.M3.T1` | ChapterHeader, ReaderChrome, TOC, ChapterNav | 8 |
| `PK-56.M3.T2` | LazyWidget, ErrorBoundary, createMdxComponents | 5 |

**Tiêu chí nghiệm thu**

- [ ] Chương mẫu đạt ngân sách JavaScript và dịch chuyển bố cục bằng 0
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-56-ui-book/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Nối người học

**Mã:** `PK-56.M4` · **Giai đoạn:** 1 · **Ước lượng:** 4 ngày công

**Chờ:** [`learner-state` M1](pk-58-learner-state.md#m1); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-56.M4.T1` | Slots tiến độ, dấu trang, tùy chọn | 4 |

**Tiêu chí nghiệm thu**

- [ ] ui-book không import tĩnh learner-state ở lõi
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-56-ui-book/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m5"></a>

## M5: Hoàn thiện

**Mã:** `PK-56.M5` · **Giai đoạn:** 2 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M4 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-56.M5.T1` | Hoạt ảnh mở chương, khối ngữ nghĩa môn mới | 8 |

**Tiêu chí nghiệm thu**

- [ ] Tắt hoạt ảnh khi giảm chuyển động
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-56-ui-book/m5.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Hồi quy hình ảnh: mọi khối × ba chủ đề × ba bề rộng.
- axe, thứ tự tiêu đề, mốc trang, điều hướng bàn phím.
- Zoom 200%, cỡ chữ lớn.
- Widget cố ý lỗi: chương vẫn đọc được.

## Rủi ro và câu hỏi mở

- Cỡ XL và dễ sa vào trang trí; hoàn thiện chương mẫu trước.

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

Gói này đang giữ 40 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-56-ui-book.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
