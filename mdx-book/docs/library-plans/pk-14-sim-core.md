# Kế hoạch PK-14 `sim-core`

> Vòng lặp bước cố định, bộ tích phân, quan sát, bảo toàn, trạng thái URL.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-14-sim-core.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 7 công việc |
| Ước lượng | 17 ngày công; khoảng 6 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md), [`units`](pk-04-units.md) |
| Gói phụ thuộc cố định vào gói này | [`phys-mech`](pk-15-phys-mech.md), [`phys-waves-optics`](pk-16-phys-waves-optics.md), [`phys-fields`](pk-17-phys-fields.md), [`phys-thermo`](pk-18-phys-thermo.md), [`phys-modern`](pk-19-phys-modern.md), [`chem-core`](pk-21-chem-core.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Engine và bộ tích phân | 2 | 6 | R4 |
| [M2](#m2) | Quan sát, bảo toàn, headless | 2 | 4 | R4 |
| [M3](#m3) | Lịch sử và chia sẻ | 2 | 4 | R4 |
| [M4](#m4) | Worker | 2 | 3 | R4 |

<a id="m1"></a>

## M1: Engine và bộ tích phân

**Mã:** `PK-14.M1` · **Giai đoạn:** 2 · **Ước lượng:** 6 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`numeric` M3](pk-05-numeric.md#m3), [`units` M1](pk-04-units.md#m1).

**Mở khóa:** [`phys-mech` M1](pk-15-phys-mech.md#m1), [`phys-waves-optics` M1](pk-16-phys-waves-optics.md#m1), [`phys-fields` M1](pk-17-phys-fields.md#m1), [`phys-thermo` M1](pk-18-phys-thermo.md#m1), [`phys-modern` M1](pk-19-phys-modern.md#m1), [`chem-core` M1](pk-21-chem-core.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-14.M1.T1` | Bộ tích lũy bước cố định, thời gian theo chỉ số bước, chọn integrator | 4 |
| `PK-14.M1.T2` | Sự kiện, tạm dừng khi ngoài màn hình, chính sách reducedMotion | 2 |

**Tiêu chí nghiệm thu**

- [ ] Kết quả không phụ thuộc chuỗi thời gian khung hình
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-14-sim-core/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Quan sát, bảo toàn, headless

**Mã:** `PK-14.M2` · **Giai đoạn:** 2 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`phys-mech` M1](pk-15-phys-mech.md#m1), [`phys-waves-optics` M1](pk-16-phys-waves-optics.md#m1), [`phys-fields` M1](pk-17-phys-fields.md#m1), [`phys-thermo` M1](pk-18-phys-thermo.md#m1), [`phys-modern` M1](pk-19-phys-modern.md#m1), [`chem-core` M3](pk-21-chem-core.md#m3), [`circuitkit` M2](pk-46-circuitkit.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-14.M2.T1` | Observer, ConservationMonitor, runHeadless | 3 |
| `PK-14.M2.T2` | Fixture dao động tử cho conservationSuite | 1 |

**Tiêu chí nghiệm thu**

- [ ] Verlet giữ năng lượng bị chặn, Euler trôi như dự đoán
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-14-sim-core/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Lịch sử và chia sẻ

**Mã:** `PK-14.M3` · **Giai đoạn:** 2 · **Ước lượng:** 4 ngày công

**Chờ:** [`core` M4](pk-01-core.md#m4); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-14.M3.T1` | Mốc lịch sử gồm trạng thái RNG, seek | 2 |
| `PK-14.M3.T2` | shareState lưu tham số, hạt giống, thao tác | 2 |

**Tiêu chí nghiệm thu**

- [ ] seek bằng chạy thẳng; mở URL tái hiện đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-14-sim-core/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Worker

**Mã:** `PK-14.M4` · **Giai đoạn:** 2 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

**Mở khóa:** [`phys-waves-optics` M3](pk-16-phys-waves-optics.md#m3), [`phys-fields` M3](pk-17-phys-fields.md#m3), [`phys-thermo` M3](pk-18-phys-thermo.md#m3), [`phys-modern` M2](pk-19-phys-modern.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-14.M4.T1` | Giao thức, transferable, điều tiết ngược | 3 |

**Tiêu chí nghiệm thu**

- [ ] Mô phỏng nặng không chặn luồng chính
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-14-sim-core/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Kết quả giống nhau khi gọi `advance` với chuỗi thời gian khung hình khác nhau.
- `seek(t)` bằng chạy thẳng tới `t`.
- Dao động tử điều hòa: Verlet giữ năng lượng bị chặn, Euler trôi (khẳng định đúng cả hai hành vi).
- `conservationSuite` tái sử dụng cho mọi `phys-*`.

## Rủi ro và câu hỏi mở

- Hệ cứng (stiff) cần phương pháp ẩn; chừa chỗ cho bộ tích phân tùy biến do mô hình cung cấp.
- Giao diện `Sim.step(s, dt)` trả trạng thái mới gây cấp phát; cho phép biến thể `stepInto(src, dst, dt)`.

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
