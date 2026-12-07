# Kế hoạch PK-39 `edu-lab`

> Lập trình khối, đồ họa rùa, robot trên lưới, hoạt động không máy tính.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-39-edu-lab.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 3 mốc, 4 công việc |
| Ước lượng | 16 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`trace`](pk-24-trace.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Rùa, robot, trình diễn dịch | 3 | 5 | R4 |
| [M2](#m2) | Khối và sinh mã | 3 | 8 | R4 |
| [M3](#m3) | Không máy tính | 3 | 3 | R4 |

<a id="m1"></a>

## M1: Rùa, robot, trình diễn dịch

**Mã:** `PK-39.M1` · **Giai đoạn:** 3 · **Ước lượng:** 5 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`trace` M1](pk-24-trace.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-39.M1.T1` | actions, Turtle, RobotGrid, định dạng màn | 5 |

**Tiêu chí nghiệm thu**

- [ ] Mọi màn mẫu giải được
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-39-edu-lab/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Khối và sinh mã

**Mã:** `PK-39.M2` · **Giai đoạn:** 3 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-39.M2.T1` | Blockly, tiếng Việt, sinh Python và JavaScript | 6 |
| `PK-39.M2.T2` | Đường thay thế nhập bằng bàn phím | 2 |

**Tiêu chí nghiệm thu**

- [ ] Mã sinh ra cho cùng chuỗi hành động
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-39-edu-lab/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Không máy tính

**Mã:** `PK-39.M3` · **Giai đoạn:** 3 · **Ước lượng:** 3 ngày công

**Chờ:** [`edu-lab` M1](pk-39-edu-lab.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-39.M3.T1` | Lược đồ hoạt động, bản in | 3 |

**Tiêu chí nghiệm thu**

- [ ] In ra đọc được trên A4
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-39-edu-lab/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Mã Python sinh ra chạy cho cùng chuỗi hành động như trình diễn dịch khối.
- Mọi màn mẫu giải được trong giới hạn bước.
- Kiểm thử bàn phím và trình đọc màn hình cho robot grid.

## Rủi ro và câu hỏi mở

- Tiếp cận của trình soạn khối còn hạn chế; kiểm thử sớm.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Có trang demo trong `playground` và ví dụ MDX (với phần có hiển thị).
- [ ] Nội dung dạy học (dữ liệu, mô hình, quy ước) đã được người có chuyên môn rà soát.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).

## Component chờ phân công

Gói này đang giữ 17 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-39-edu-lab.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
