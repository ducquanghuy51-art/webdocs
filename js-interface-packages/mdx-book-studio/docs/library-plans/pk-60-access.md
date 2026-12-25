# Kế hoạch PK-60 `access`

> Xác thực, quyền truy cập, khóa nội dung phía máy chủ, xem thử.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-60-access.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L4 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 6 công việc |
| Ước lượng | 30 ngày công; khoảng 10 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md) |
| Gói phụ thuộc cố định vào gói này | [`commerce`](pk-61-commerce.md), [`content-api`](pk-70-content-api.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Quyền và tách nội dung | 1 | 11 | R2a, R2b |
| [M2](#m2) | Xác thực | 1 | 7 | R2a, R2b |
| [M3](#m3) | Liên kết ký và xem thử | 1 | 6 | R2a, R2b |
| [M4](#m4) | Giới hạn phiên và rà soát | 3 | 6 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [10](../03-quyet-dinh-adr.md) | Xác thực | M2 |

<a id="m1"></a>

## M1: Quyền và tách nội dung

**Mã:** `PK-60.M1` · **Giai đoạn:** 1 · **Ước lượng:** 11 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`schema` M1](pk-02-schema.md#m1), [`schema` M3](pk-02-schema.md#m3).

**Mở khóa:** [`commerce` M1](pk-61-commerce.md#m1), [`content-api` M1](pk-70-content-api.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-60.M1.T1` | Mô hình quyền, check, đóng khi lỗi, mặc định khóa | 5 |
| `PK-60.M1.T2` | gate lúc build, kiểm thử rò rỉ bằng chuỗi mồi | 6 |

**Tiêu chí nghiệm thu**

- [ ] Không chuỗi mồi nào trong đầu ra công khai
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-60-access/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Xác thực

**Mã:** `PK-60.M2` · **Giai đoạn:** 1 · **Ước lượng:** 7 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`content-api` M1](pk-70-content-api.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-60.M2.T1` | ADR 10, AuthAdapter, adapter đầu tiên, session | 7 |

**Tiêu chí nghiệm thu**

- [ ] Ma trận quyền đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-60-access/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Liên kết ký và xem thử

**Mã:** `PK-60.M3` · **Giai đoạn:** 1 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

**Mở khóa:** [`commerce` M1](pk-61-commerce.md#m1), [`content-api` M3](pk-70-content-api.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-60.M3.T1` | signedUrl, previewPolicy, Paywall, Locked, PreviewEnd | 6 |

**Tiêu chí nghiệm thu**

- [ ] Liên kết sửa đổi bị từ chối
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-60-access/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Giới hạn phiên và rà soát

**Mã:** `PK-60.M4` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-60.M4.T1` | Giới hạn đồng thời | 3 |
| `PK-60.M4.T2` | Rà soát bảo mật trước khi bán | 3 |

**Tiêu chí nghiệm thu**

- [ ] Không còn lỗi nghiêm trọng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-60-access/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Quét toàn bộ đầu ra build tìm chuỗi đánh dấu đặt trong nội dung khóa.
- Ma trận quyền: ẩn danh, đã mua, hết hạn, hoàn tiền, thuê bao.
- Liên kết ký: hết hạn, bị sửa, dùng cho tài nguyên khác.
- Rà soát bảo mật trước khi ra mắt.

## Rủi ro và câu hỏi mở

- Rò nội dung qua đường phụ là lỗi phổ biến nhất.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
