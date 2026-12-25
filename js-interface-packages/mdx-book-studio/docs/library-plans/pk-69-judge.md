# Kế hoạch PK-69 `judge`

> Dịch vụ chấm bài cô lập: chạy mã, kiểm tra, sinh thử, điểm, hàng đợi.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-69-judge.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | S |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | XL |
| Số mốc, số công việc | 4 mốc, 17 công việc |
| Ước lượng | 81 ngày công; khoảng 26 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Một ngôn ngữ nội bộ | 3 | 22 | R4 |
| [M2](#m2) | Hàng đợi và chấm đầy đủ | 3 | 24 | R4 |
| [M3](#m3) | Mở rộng | 3 | 15 | R4 |
| [M4](#m4) | Cứng hóa | 3 | 20 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [7](../03-quyet-dinh-adr.md) | Chấm bài: tự dựng hay dùng sẵn | M1 |

<a id="m1"></a>

## M1: Một ngôn ngữ nội bộ

**Mã:** `PK-69.M1` · **Giai đoạn:** 3 · **Ước lượng:** 22 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`schema` M1](pk-02-schema.md#m1), [`schema` M4](pk-02-schema.md#m4).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-69.M1.T1` | ADR 7, mô hình đe dọa, chọn executor và lớp cô lập | 8 |
| `PK-69.M1.T2` | Executor adapter trong môi trường cô lập | 6 |
| `PK-69.M1.T3` | Định dạng gói đề và validate | 4 |
| `PK-69.M1.T4` | Biên dịch, chạy, verdict | 4 |

**Tiêu chí nghiệm thu**

- [ ] Bài đúng và sai mẫu nhận đúng kết quả trong mạng nội bộ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-69-judge/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Hàng đợi và chấm đầy đủ

**Mã:** `PK-69.M2` · **Giai đoạn:** 3 · **Ước lượng:** 24 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`assess` M4](pk-57-assess.md#m4).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-69.M2.T1` | API và xác thực | 4 |
| `PK-69.M2.T2` | Hàng đợi, thử lại, idempotency | 5 |
| `PK-69.M2.T3` | Hạn mức và giới hạn tần suất | 3 |
| `PK-69.M2.T4` | Checker | 4 |
| `PK-69.M2.T5` | Validator và generator | 4 |
| `PK-69.M2.T6` | Subtask và tính điểm | 4 |

**Tiêu chí nghiệm thu**

- [ ] Worker chết giữa chừng không mất bài
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-69-judge/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Mở rộng

**Mã:** `PK-69.M3` · **Giai đoạn:** 3 · **Ước lượng:** 15 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-69.M3.T1` | Thêm ngôn ngữ | 6 |
| `PK-69.M3.T2` | Bài tương tác | 6 |
| `PK-69.M3.T3` | Hiệu chuẩn thời gian | 3 |

**Tiêu chí nghiệm thu**

- [ ] Mỗi ngôn ngữ có giới hạn công bố
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-69-judge/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Cứng hóa

**Mã:** `PK-69.M4` · **Giai đoạn:** 3 · **Ước lượng:** 20 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-69.M4.T1` | Hoàn thiện bộ tấn công | 5 |
| `PK-69.M4.T2` | Rà soát bên ngoài | 3 |
| `PK-69.M4.T3` | Sửa lỗi theo rà soát | 4 |
| `PK-69.M4.T4` | Giám sát, chịu tải, quy trình sự cố | 8 |

**Tiêu chí nghiệm thu**

- [ ] Không còn lỗi nghiêm trọng trước khi mở công khai
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-69-judge/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bộ tấn công: fork bomb, bom bộ nhớ, đầy đĩa, gọi mạng, đọc tệp hệ thống và dữ liệu thử, include tệp đặc biệt lúc biên dịch.
- Mỗi đề: lời giải đúng AC, lời giải sai nhận đúng loại; validator chấp nhận mọi test.
- Tải và phục hồi khi worker chết giữa chừng.

## Rủi ro và câu hỏi mở

- Rủi ro bảo mật cao nhất hệ thống; không tự dựng nếu chưa có người đủ chuyên môn vận hành.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Hợp đồng yêu cầu, phản hồi nằm trong `schema` và được kiểm tra ở cả hai phía.
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã qua rà soát bảo mật, có giới hạn tài nguyên, giám sát và quy trình xử lý sự cố.
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
