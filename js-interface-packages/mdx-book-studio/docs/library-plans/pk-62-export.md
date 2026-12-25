# Kế hoạch PK-62 `export`

> CSS in, bản tĩnh của widget, PDF, EPUB, ảnh chia sẻ, JSON-LD, sitemap.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-62-export.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L4 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 6 công việc |
| Ước lượng | 35 ngày công; khoảng 11 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`mdx-pipeline`](pk-54-mdx-pipeline.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | In, tĩnh hóa, siêu dữ liệu | 1 | 9 | R1, R2a, R2b |
| [M2](#m2) | PDF | 1 | 8 | R2a, R2b |
| [M3](#m3) | Ảnh chia sẻ và EPUB | 2 | 10 | R4 |
| [M4](#m4) | LaTeX (tùy chọn) | 4 | 8 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [19](../03-quyet-dinh-adr.md) | Xuất LaTeX | M4 |

<a id="m1"></a>

## M1: In, tĩnh hóa, siêu dữ liệu

**Mã:** `PK-62.M1` · **Giai đoạn:** 1 · **Ước lượng:** 9 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`mdx-pipeline` M1](pk-54-mdx-pipeline.md#m1), [`mdx-pipeline` M2](pk-54-mdx-pipeline.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-62.M1.T1` | CSS in, staticize, đệm | 6 |
| `PK-62.M1.T2` | sitemap, JSON-LD, RSS, kiểm không lộ nội dung khóa | 3 |

**Tiêu chí nghiệm thu**

- [ ] Mọi widget trong sách mẫu có bản tĩnh
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-62-export/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: PDF

**Mã:** `PK-62.M2` · **Giai đoạn:** 1 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`render-service` M2](pk-71-render-service.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-62.M2.T1` | RenderBackend cục bộ, buildPDF, ngắt trang | 8 |

**Tiêu chí nghiệm thu**

- [ ] PDF cuốn mẫu được duyệt bằng mắt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-62-export/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Ảnh chia sẻ và EPUB

**Mã:** `PK-62.M3` · **Giai đoạn:** 2 · **Ước lượng:** 10 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-62.M3.T1` | ogImage | 2 |
| `PK-62.M3.T2` | buildEPUB và xác thực | 8 |

**Tiêu chí nghiệm thu**

- [ ] EPUB qua công cụ xác thực
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-62-export/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: LaTeX (tùy chọn)

**Mã:** `PK-62.M4` · **Giai đoạn:** 4 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-62.M4.T1` | toLatex theo ADR 19 | 8 |

**Tiêu chí nghiệm thu**

- [ ] Báo cáo component chưa ánh xạ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-62-export/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Mọi widget trong sách cho ra bản tĩnh không rỗng (CI).
- Hồi quy hình ảnh trang PDF.
- Xác thực EPUB, JSON-LD, sitemap.
- Không rò nội dung khóa vào tệp công khai.

## Rủi ro và câu hỏi mở

- PDF và EPUB cho nội dung nhiều toán thường tốn công hơn dự kiến.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
