# Kế hoạch PK-70 `content-api`

> API phục vụ nội dung bị khóa, đồng bộ ghi chú, tiến độ, webhook thanh toán.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-70-content-api.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | S |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 6 công việc |
| Ước lượng | 35 ngày công; khoảng 11 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md), [`access`](pk-60-access.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Phát nội dung khóa | 1 | 13 | R2a, R2b |
| [M2](#m2) | Đồng bộ người học | 1 | 7 | R4 |
| [M3](#m3) | Liên kết ký, webhook, vận hành | 1 | 11 | R4 |
| [M4](#m4) | Xuất và xóa tài khoản | 1 | 4 | R4 |

<a id="m1"></a>

## M1: Phát nội dung khóa

**Mã:** `PK-70.M1` · **Giai đoạn:** 1 · **Ước lượng:** 13 ngày công

**Chờ:** [`access` M1](pk-60-access.md#m1), [`access` M2](pk-60-access.md#m2), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`schema` M1](pk-02-schema.md#m1), [`schema` M3](pk-02-schema.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-70.M1.T1` | Khung dịch vụ, middleware, EntitlementStore | 7 |
| `PK-70.M1.T2` | GET /chapter, chính sách đệm, SDK ContentSource | 6 |

**Tiêu chí nghiệm thu**

- [ ] Kiểm thử IDOR đạt; CDN không lưu công khai
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-70-content-api/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Đồng bộ người học

**Mã:** `PK-70.M2` · **Giai đoạn:** 1 · **Ước lượng:** 7 ngày công

**Chờ:** [`learner-state` M3](pk-58-learner-state.md#m3); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-70.M2.T1` | GET và PUT /state, mã hóa khi lưu | 7 |

**Tiêu chí nghiệm thu**

- [ ] Đẩy lặp an toàn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-70-content-api/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Liên kết ký, webhook, vận hành

**Mã:** `PK-70.M3` · **Giai đoạn:** 1 · **Ước lượng:** 11 ngày công

**Chờ:** [`access` M3](pk-60-access.md#m3); và M2 của gói này.

**Mở khóa:** [`lean-bridge` M3](pk-53-lean-bridge.md#m3), [`commerce` M2](pk-61-commerce.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-70.M3.T1` | Tuyến webhook nhận handler tiêm vào, /assets/sign | 5 |
| `PK-70.M3.T2` | Sao lưu, khôi phục, nhật ký, triển khai | 6 |

**Tiêu chí nghiệm thu**

- [ ] Diễn tập khôi phục sao lưu thành công
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-70-content-api/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Xuất và xóa tài khoản

**Mã:** `PK-70.M4` · **Giai đoạn:** 1 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-70.M4.T1` | /account/export, DELETE /account | 4 |

**Tiêu chí nghiệm thu**

- [ ] Quy trình xóa có tài liệu và kiểm thử
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-70-content-api/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Hợp đồng: mỗi phản hồi qua lược đồ.
- Truy cập chéo người dùng (IDOR) cho mọi tuyến.
- Webhook lặp và giả mạo.
- Tải, giới hạn tần suất, khôi phục sao lưu.

## Rủi ro và câu hỏi mở

- Cấu hình CDN sai làm lộ nội dung; kiểm thử trên môi trường thật.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Hợp đồng yêu cầu, phản hồi nằm trong `schema` và được kiểm tra ở cả hai phía.
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã qua rà soát bảo mật, có giới hạn tài nguyên, giám sát và quy trình xử lý sự cố.
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
