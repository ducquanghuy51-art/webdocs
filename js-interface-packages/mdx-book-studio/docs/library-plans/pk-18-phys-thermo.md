# Kế hoạch PK-18 `phys-thermo`

> Khí lý tưởng, chu trình nhiệt, entropy, vật lý thống kê, Ising.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-18-phys-thermo.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 7 công việc |
| Ước lượng | 32 ngày công; khoảng 10 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`sim-core`](pk-14-sim-core.md), [`probstats`](pk-06-probstats.md), [`units`](pk-04-units.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Khí lý tưởng và quá trình | 3 | 7 | R4 |
| [M2](#m2) | Chu trình, entropy, phân bố | 3 | 7 | R4 |
| [M3](#m3) | Mô phỏng hạt | 3 | 10 | R4 |
| [M4](#m4) | Thống kê lượng tử và khí thực | 4 | 8 | R4 |

<a id="m1"></a>

## M1: Khí lý tưởng và quá trình

**Mã:** `PK-18.M1` · **Giai đoạn:** 3 · **Ước lượng:** 7 ngày công

**Chờ:** [`infra` M2](pk-00-infra.md#m2), [`probstats` M1](pk-06-probstats.md#m1), [`sim-core` M1](pk-14-sim-core.md#m1), [`sim-core` M2](pk-14-sim-core.md#m2), [`units` M1](pk-04-units.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-18.M1.T1` | idealGas, bốn quá trình, quy ước công bắt buộc | 5 |
| `PK-18.M1.T2` | Dữ liệu giản đồ PV | 2 |

**Tiêu chí nghiệm thu**

- [ ] Định luật thứ nhất đúng cho mọi quá trình
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-18-phys-thermo/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Chu trình, entropy, phân bố

**Mã:** `PK-18.M2` · **Giai đoạn:** 3 · **Ước lượng:** 7 ngày công

**Chờ:** [`probstats` M1](pk-06-probstats.md#m1); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-18.M2.T1` | Carnot, Otto, Diesel, entropy, Maxwell-Boltzmann, Planck | 7 |

**Tiêu chí nghiệm thu**

- [ ] Chu trình kín có delta U bằng 0
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-18-phys-thermo/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Mô phỏng hạt

**Mã:** `PK-18.M3` · **Giai đoạn:** 3 · **Ước lượng:** 10 ngày công

**Chờ:** [`sim-core` M4](pk-14-sim-core.md#m4); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-18.M3.T1` | Khí đĩa cứng và đo áp suất | 5 |
| `PK-18.M3.T2` | Brown và MSD | 2 |
| `PK-18.M3.T3` | Ising Metropolis và cân bằng | 3 |

**Tiêu chí nghiệm thu**

- [ ] MSD tuyến tính; Ising đúng pha hai phía nhiệt độ tới hạn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-18-phys-thermo/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Thống kê lượng tử và khí thực

**Mã:** `PK-18.M4` · **Giai đoạn:** 4 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-18.M4.T1` | Hàm phân hoạch, Bose, Fermi, Van der Waals, dựng Maxwell | 8 |

**Tiêu chí nghiệm thu**

- [ ] Giới hạn cổ điển khớp
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-18-phys-thermo/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Chu trình kín: ΔU = 0, ΔS hệ = 0; Carnot đạt hiệu suất 1 − Tc/Th.
- Khí hạt: động năng bảo toàn, áp suất đo được khớp phương trình trạng thái 2D trong sai số.
- Ising: độ từ hóa phía dưới và trên nhiệt độ tới hạn đã biết của lưới vuông.
- Brown: độ dời bình phương trung bình tuyến tính theo thời gian.
- Planck: vị trí đỉnh theo định luật Wien.

## Rủi ro và câu hỏi mở

- `probstats` thuộc giai đoạn 2 nên không chặn; giữ phụ thuộc ở mô-đun con.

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
