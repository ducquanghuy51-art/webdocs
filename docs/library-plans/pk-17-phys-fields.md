# Kế hoạch PK-17 `phys-fields`

> Điện, từ, FDTD, dẫn nhiệt, chất lưu (LBM), phương trình Poisson.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-17-phys-fields.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | XL |
| Số mốc, số công việc | 4 mốc, 15 công việc |
| Ước lượng | 69 ngày công; khoảng 22 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`sim-core`](pk-14-sim-core.md), [`numeric`](pk-05-numeric.md), [`units`](pk-04-units.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Điện trường và đường sức | 3 | 11 | R4 |
| [M2](#m2) | Từ trường, Lorentz, nhiệt 1D | 3 | 14 | R4 |
| [M3](#m3) | Lưới 2D | 3 | 10 | R4 |
| [M4](#m4) | FDTD và LBM | 4 | 34 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [16](../03-quyet-dinh-adr.md) | WebGPU | M4 |

<a id="m1"></a>

## M1: Điện trường và đường sức

**Mã:** `PK-17.M1` · **Giai đoạn:** 3 · **Ước lượng:** 11 ngày công

**Chờ:** [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`sim-core` M1](pk-14-sim-core.md#m1), [`sim-core` M2](pk-14-sim-core.md#m2), [`units` M1](pk-04-units.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-17.M1.T1` | electricField, potential, Gauss, cắt kỳ dị | 6 |
| `PK-17.M1.T2` | fieldLines, đẳng thế | 5 |

**Tiêu chí nghiệm thu**

- [ ] Thông lượng số bằng điện tích bao
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-17-phys-fields/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Từ trường, Lorentz, nhiệt 1D

**Mã:** `PK-17.M2` · **Giai đoạn:** 3 · **Ước lượng:** 14 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-17.M2.T1` | biotSavart, Boris pusher, cảm ứng | 7 |
| `PK-17.M2.T2` | heat1D, thủy tĩnh, Bernoulli, Poiseuille | 7 |

**Tiêu chí nghiệm thu**

- [ ] Bán kính cyclotron và nghiệm Fourier khớp
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-17-phys-fields/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Lưới 2D

**Mã:** `PK-17.M3` · **Giai đoạn:** 3 · **Ước lượng:** 10 ngày công

**Chờ:** [`sim-core` M4](pk-14-sim-core.md#m4); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-17.M3.T1` | ScalarGrid, stencil, điều kiện biên | 3 |
| `PK-17.M3.T2` | poisson2D và đo hội tụ | 4 |
| `PK-17.M3.T3` | heat2D và kiểm ổn định | 3 |

**Tiêu chí nghiệm thu**

- [ ] Đo đúng bậc hội tụ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-17-phys-fields/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: FDTD và LBM

**Mã:** `PK-17.M4` · **Giai đoạn:** 4 · **Ước lượng:** 34 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-17.M4.T1` | Lưới Yee và cập nhật trường | 5 |
| `PK-17.M4.T2` | Nguồn, biên hấp thụ | 4 |
| `PK-17.M4.T3` | Kiểm Courant, đối chiếu và Worker | 3 |
| `PK-17.M4.T4` | Va chạm và truyền D2Q9 | 5 |
| `PK-17.M4.T5` | Điều kiện biên và vật cản | 4 |
| `PK-17.M4.T6` | Phát hiện phân kỳ, quy đổi Reynolds | 2 |
| `PK-17.M4.T7` | Kiểm thử Poiseuille và bảo toàn khối lượng | 3 |
| `PK-17.M4.T8` | Đánh giá WebGPU và tối ưu Worker | 8 |

**Tiêu chí nghiệm thu**

- [ ] Bảo toàn khối lượng; kênh Poiseuille ra profile parabol
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-17-phys-fields/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Poisson so nghiệm giải tích, đo bậc hội tụ.
- Định luật Gauss: thông lượng số bằng điện tích bao.
- Dẫn nhiệt so nghiệm chuỗi Fourier; bảo toàn nhiệt khi biên cách nhiệt.
- Bán kính và tần số cyclotron.
- LBM: bảo toàn khối lượng; kênh Poiseuille cho profile parabol.

## Rủi ro và câu hỏi mở

- Cỡ XL: tách `fluid` thành gói riêng nếu lớn.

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

Gói này đang giữ 4 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-17-phys-fields.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
