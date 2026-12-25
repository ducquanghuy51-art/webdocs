# Kế hoạch PK-41 `mathrender`

> KaTeX và MathML, đánh số, chú thích, tô sáng, MathSpeak, từng bước.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-41-mathrender.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 3 mốc, 4 công việc |
| Ước lượng | 14 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | [`mdx-pipeline`](pk-54-mdx-pipeline.md), [`ui-book`](pk-56-ui-book.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Dựng công thức và đánh số | 0 | 6 | R0, R1, R2a, R2b |
| [M2](#m2) | Chú thích và liên kết | 0 | 4 | R0, R1, R2a, R2b |
| [M3](#m3) | Từng bước | 1 | 4 | R2a, R2b |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [15](../03-quyet-dinh-adr.md) | Phông KaTeX hay MathML | M1 |

<a id="m1"></a>

## M1: Dựng công thức và đánh số

**Mã:** `PK-41.M1` · **Giai đoạn:** 0 · **Ước lượng:** 6 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`a11y` M2](pk-63-a11y.md#m2), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

**Mở khóa:** [`mdx-pipeline` M1](pk-54-mdx-pipeline.md#m1), [`ui-book` M1](pk-56-ui-book.md#m1), [`ui-book` M2](pk-56-ui-book.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-41.M1.T1` | renderTeX, MathML, macro, trust có chọn lọc, maxExpand, bộ đệm | 4 |
| `PK-41.M1.T2` | numberEquations, tự host phông, vùng cuộn có tiêu điểm | 2 |

**Tiêu chí nghiệm thu**

- [ ] Mọi công thức chương mẫu dựng ở build; đầu vào độc hại bị chặn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-41-mathrender/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Chú thích và liên kết

**Mã:** `PK-41.M2` · **Giai đoạn:** 0 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-41.M2.T1` | annotate, highlightLink, sao chép LaTeX, mhchem | 4 |

**Tiêu chí nghiệm thu**

- [ ] Tô sáng đồng bộ dùng được bằng bàn phím
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-41-mathrender/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Từng bước

**Mã:** `PK-41.M3` · **Giai đoạn:** 1 · **Ước lượng:** 4 ngày công

**Chờ:** [`symbolic` M2](pk-07-symbolic.md#m2); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-41.M3.T1` | Entry stepper, verify tiêm vào | 4 |

**Tiêu chí nghiệm thu**

- [ ] Bước không kiểm được được đánh dấu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-41-mathrender/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Mọi công thức trong nội dung dựng được (chạy trong CI).
- Ảnh chụp cho macro, mhchem, công thức dài.
- Đầu vào độc hại (`\href` với giao thức `javascript:`, mở rộng macro đệ quy) bị chặn; đặt `maxExpand`, `maxSize`.
- Chuỗi đọc cho bộ công thức mẫu hai ngôn ngữ.

## Rủi ro và câu hỏi mở

- Đọc công thức tiếng Việt chưa có chuẩn công cụ phổ biến; cần tự viết luật và thử với người dùng thật.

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

Gói này đang giữ 15 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-41-mathrender.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
