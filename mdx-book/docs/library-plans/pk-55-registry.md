# Kế hoạch PK-55 `registry`

> Kho định lý, ký hiệu, hợp chất, thuật ngữ, trích dẫn, chỉ mục, đồ thị phụ thuộc.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-55-registry.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L3 |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 5 công việc |
| Ước lượng | 22 ngày công; khoảng 7 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md) |
| Gói phụ thuộc cố định vào gói này | [`mdx-pipeline`](pk-54-mdx-pipeline.md), [`search`](pk-65-search.md), [`devtools`](pk-67-devtools.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Kho cốt lõi | 0 | 9 | R0, R1, R2a, R2b |
| [M2](#m2) | Trích dẫn, chỉ mục, liên kết ngược | 0 | 6 | R0, R1, R2a, R2b |
| [M3](#m3) | Đồ thị phụ thuộc | 1 | 4 | R2a, R2b |
| [M4](#m4) | Hợp chất | 2 | 3 | R4 |

<a id="m1"></a>

## M1: Kho cốt lõi

**Mã:** `PK-55.M1` · **Giai đoạn:** 0 · **Ước lượng:** 9 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`schema` M1](pk-02-schema.md#m1), [`schema` M2](pk-02-schema.md#m2).

**Mở khóa:** [`mdx-pipeline` M1](pk-54-mdx-pipeline.md#m1), [`search` M1](pk-65-search.md#m1), [`devtools` M1](pk-67-devtools.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-55.M1.T1` | Nạp YAML, định lý, thuật ngữ, ký hiệu, macros | 6 |
| `PK-55.M1.T2` | Kiểm trùng id, thiếu tham chiếu, bí danh | 3 |

**Tiêu chí nghiệm thu**

- [ ] Lỗi dữ liệu dừng build
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-55-registry/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Trích dẫn, chỉ mục, liên kết ngược

**Mã:** `PK-55.M2` · **Giai đoạn:** 0 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`mdx-pipeline` M2](pk-54-mdx-pipeline.md#m2), [`search` M1](pk-65-search.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-55.M2.T1` | Bibliography, buildIndex sắp xếp tiếng Việt, backlinks | 6 |

**Tiêu chí nghiệm thu**

- [ ] Chỉ mục đúng thứ tự tiếng Việt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-55-registry/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Đồ thị phụ thuộc

**Mã:** `PK-55.M3` · **Giai đoạn:** 1 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-55.M3.T1` | dependencyGraph, findCycles, cảnh báo thứ tự | 4 |

**Tiêu chí nghiệm thu**

- [ ] Lập luận vòng cố ý bị bắt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-55-registry/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Hợp chất

**Mã:** `PK-55.M4` · **Giai đoạn:** 2 · **Ước lượng:** 3 ngày công

**Chờ:** [`chem-data` M1](pk-20-chem-data.md#m1); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-55.M4.T1` | CompoundSource, CompoundRegistry | 3 |

**Tiêu chí nghiệm thu**

- [ ] Không chép số liệu của chem-data
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-55-registry/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Phát hiện trùng id, thiếu tham chiếu, vòng, xung đột ký hiệu.
- Đồ thị lớn sinh ngẫu nhiên: tìm đúng mọi vòng.
- Ảnh chụp chỉ mục, sắp xếp theo tiếng Việt (`Intl.Collator('vi')`).

## Rủi ro và câu hỏi mở

- Quy trình biên tập YAML nhiều tệp dễ gây mỏi: cung cấp JSON Schema cho trình soạn.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Có trang demo trong `playground` và ví dụ MDX (với phần có hiển thị).
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
