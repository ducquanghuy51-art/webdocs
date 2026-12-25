# Kế hoạch PK-65 `search`

> Chỉ mục tìm kiếm lúc build, tìm theo công thức, thuật ngữ.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-65-search.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L4 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 3 mốc, 4 công việc |
| Ước lượng | 16 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`registry`](pk-55-registry.md), [`mdx-pipeline`](pk-54-mdx-pipeline.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Chỉ mục và chính sách | 2 | 8 | R4 |
| [M2](#m2) | Tiếng Việt | 2 | 3 | R4 |
| [M3](#m3) | Công thức và facet | 3 | 5 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [26](../03-quyet-dinh-adr.md) | Engine tìm kiếm | M1 |

<a id="m1"></a>

## M1: Chỉ mục và chính sách

**Mã:** `PK-65.M1` · **Giai đoạn:** 2 · **Ước lượng:** 8 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`mdx-pipeline` M1](pk-54-mdx-pipeline.md#m1), [`mdx-pipeline` M2](pk-54-mdx-pipeline.md#m2), [`registry` M1](pk-55-registry.md#m1), [`registry` M2](pk-55-registry.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-65.M1.T1` | Spike Pagefind và FlexSearch với tiếng Việt | 2 |
| `PK-65.M1.T2` | Trích bản ghi, chính sách nội dung khóa, buildIndex, hộp tìm | 6 |

**Tiêu chí nghiệm thu**

- [ ] Quét chỉ mục không thấy chuỗi mồi
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-65-search/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Tiếng Việt

**Mã:** `PK-65.M2` · **Giai đoạn:** 2 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-65.M2.T1` | normalizeVi, xếp hạng, bộ truy vấn vàng | 3 |

**Tiêu chí nghiệm thu**

- [ ] Truy vấn không dấu tìm đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-65-search/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Công thức và facet

**Mã:** `PK-65.M3` · **Giai đoạn:** 3 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-65.M3.T1` | normalizeTex, hóa chất, facet | 5 |

**Tiêu chí nghiệm thu**

- [ ] Bộ truy vấn công thức đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-65-search/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bộ truy vấn vàng (có dấu, không dấu, công thức, ký hiệu).
- Quét chỉ mục tìm chuỗi đánh dấu nội dung khóa.
- Hộp tìm theo mẫu ARIA combobox, dùng được bằng bàn phím.

## Rủi ro và câu hỏi mở

- Chất lượng tách từ tiếng Việt của engine; thử cả hai ứng viên.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
