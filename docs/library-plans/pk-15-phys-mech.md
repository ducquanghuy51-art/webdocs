# Kế hoạch PK-15 `phys-mech`

> Cơ học, chuyển động quay, dao động, hấp dẫn, va chạm.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-15-phys-mech.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 8 công việc |
| Ước lượng | 50 ngày công; khoảng 16 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`sim-core`](pk-14-sim-core.md), [`numeric`](pk-05-numeric.md), [`units`](pk-04-units.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Mô hình T0 | 2 | 13 | R4 |
| [M2](#m2) | Quay, dao động, quỹ đạo | 2 | 14 | R4 |
| [M3](#m3) | Hỗn loạn, N vật, tĩnh học | 3 | 11 | R4 |
| [M4](#m4) | Cơ học giải tích và quay 3D | 4 | 12 | R4 |

<a id="m1"></a>

## M1: Mô hình T0

**Mã:** `PK-15.M1` · **Giai đoạn:** 2 · **Ước lượng:** 13 ngày công

**Chờ:** [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`sim-core` M1](pk-14-sim-core.md#m1), [`sim-core` M2](pk-14-sim-core.md#m2), [`units` M1](pk-04-units.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-15.M1.T1` | Động học, ném, mặt nghiêng, định luật 2, vectơ lực trong observables | 7 |
| `PK-15.M1.T2` | Va chạm 1D, lò xo, con lắc, công và năng lượng | 6 |

**Tiêu chí nghiệm thu**

- [ ] Khớp nghiệm giải tích; bảo toàn động lượng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-15-phys-mech/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Quay, dao động, quỹ đạo

**Mã:** `PK-15.M2` · **Giai đoạn:** 2 · **Ước lượng:** 14 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-15.M2.T1` | Mô men quán tính, lăn không trượt, mô men động lượng | 6 |
| `PK-15.M2.T2` | Tắt dần, cưỡng bức, quỹ đạo Kepler, ma sát có hysteresis | 8 |

**Tiêu chí nghiệm thu**

- [ ] Chu kỳ biên độ lớn khớp tích phân elliptic; quỹ đạo ổn định
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-15-phys-mech/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Hỗn loạn, N vật, tĩnh học

**Mã:** `PK-15.M3` · **Giai đoạn:** 3 · **Ước lượng:** 11 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-15.M3.T1` | Con lắc kép, Poincaré, N vật, va chạm 2D | 6 |
| `PK-15.M3.T2` | solveStatics, giàn, dầm | 5 |

**Tiêu chí nghiệm thu**

- [ ] Hệ siêu tĩnh được báo đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-15-phys-mech/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Cơ học giải tích và quay 3D

**Mã:** `PK-15.M4` · **Giai đoạn:** 4 · **Ước lượng:** 12 ngày công

**Chờ:** [`symbolic` M3](pk-07-symbolic.md#m3); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-15.M4.T1` | Lagrange, Hamilton, không gian pha | 6 |
| `PK-15.M4.T2` | Quaternion, con quay | 6 |

**Tiêu chí nghiệm thu**

- [ ] Phương trình sinh ra khớp ví dụ giáo khoa
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-15-phys-mech/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Ném xiên không cản so công thức; có cản thì tầm xa giảm đơn điệu theo hệ số cản.
- Bảo toàn động lượng trong mọi va chạm; bảo toàn năng lượng khi e = 1.
- Chu kỳ con lắc biên độ lớn so tích phân elliptic.
- Quỹ đạo Kepler: bán trục lớn, chu kỳ, mô-men động lượng ổn định qua nhiều chu kỳ.

## Rủi ro và câu hỏi mở

- Vật rắn 3D (ROT-06 đến 09) khó hơn nhiều; cần quaternion và kiểm thử riêng.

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

Gói này đang giữ 14 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-15-phys-mech.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
