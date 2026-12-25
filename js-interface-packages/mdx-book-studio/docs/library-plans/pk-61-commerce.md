# Kế hoạch PK-61 `commerce`

> Thanh toán quốc tế và nội địa, webhook, hóa đơn, hoàn tiền, sản phẩm.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-61-commerce.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L4 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 7 công việc |
| Ước lượng | 34 ngày công; khoảng 11 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`access`](pk-60-access.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Đơn hàng và adapter giả | 3 | 10 | R4 |
| [M2](#m2) | Nhà cung cấp đầu tiên | 3 | 9 | R4 |
| [M3](#m3) | Hoàn tiền và đối soát | 3 | 7 | R4 |
| [M4](#m4) | Nhà cung cấp thứ hai và giảm giá | 3 | 8 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [11](../03-quyet-dinh-adr.md) | Thanh toán | M1 |

<a id="m1"></a>

## M1: Đơn hàng và adapter giả

**Mã:** `PK-61.M1` · **Giai đoạn:** 3 · **Ước lượng:** 10 ngày công

**Chờ:** [`access` M1](pk-60-access.md#m1), [`access` M3](pk-60-access.md#m3), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-61.M1.T1` | Tư vấn thuế, pháp lý, điều khoản (ADR 11) | 3 |
| `PK-61.M1.T2` | Product, Money, máy trạng thái đơn, adapter giả | 7 |

**Tiêu chí nghiệm thu**

- [ ] Webhook lặp và sai thứ tự xử lý đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-61-commerce/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Nhà cung cấp đầu tiên

**Mã:** `PK-61.M2` · **Giai đoạn:** 3 · **Ước lượng:** 9 ngày công

**Chờ:** [`content-api` M3](pk-70-content-api.md#m3); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-61.M2.T1` | Adapter thật và checkout | 4 |
| `PK-61.M2.T2` | Xác minh chữ ký webhook | 2 |
| `PK-61.M2.T3` | Kiểm thử trên môi trường thử | 3 |

**Tiêu chí nghiệm thu**

- [ ] Chỉ sự kiện đã xác minh cấp quyền
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-61-commerce/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Hoàn tiền và đối soát

**Mã:** `PK-61.M3` · **Giai đoạn:** 3 · **Ước lượng:** 7 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-61.M3.T1` | refund, reconcile, hàng chờ xử lý tay, invoice | 7 |

**Tiêu chí nghiệm thu**

- [ ] Hoàn tiền thu hồi quyền đúng một lần
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-61-commerce/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Nhà cung cấp thứ hai và giảm giá

**Mã:** `PK-61.M4` · **Giai đoạn:** 3 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-61.M4.T1` | Adapter thứ hai, coupon | 8 |

**Tiêu chí nghiệm thu**

- [ ] Hai luồng thanh toán đạt cùng bộ kiểm thử
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-61-commerce/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Adapter giả cho toàn bộ luồng.
- Webhook lặp, sai thứ tự, sai chữ ký, sai số tiền, sai loại tiền.
- Hoàn tiền thu hồi quyền đúng một lần.
- Thử trên môi trường thử của nhà cung cấp.

## Rủi ro và câu hỏi mở

- Điều kiện của nhà cung cấp và quy định pháp lý thay đổi.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
