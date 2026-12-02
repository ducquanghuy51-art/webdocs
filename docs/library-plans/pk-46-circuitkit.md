# Kế hoạch PK-46 `circuitkit`

> Mô hình mạch, bộ giải MNA, trình dựng, dao động ký, mạch logic.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-46-circuitkit.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 5 công việc |
| Ước lượng | 35 ngày công; khoảng 11 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`numeric`](pk-05-numeric.md), [`core`](pk-01-core.md), [`logic`](pk-12-logic.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | DC và sơ đồ | 3 | 11 | R4 |
| [M2](#m2) | Quá độ và AC | 3 | 8 | R4 |
| [M3](#m3) | Trình dựng | 3 | 8 | R4 |
| [M4](#m4) | Phi tuyến và mạch số | 4 | 8 | R4 |

<a id="m1"></a>

## M1: DC và sơ đồ

**Mã:** `PK-46.M1` · **Giai đoạn:** 3 · **Ước lượng:** 11 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`logic` M1](pk-12-logic.md#m1), [`logic` M2](pk-12-logic.md#m2), [`numeric` M1](pk-05-numeric.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-46.M1.T1` | netlist, MNA, solveDC, lỗi diễn giải được | 7 |
| `PK-46.M1.T2` | Ký hiệu, SVG sơ đồ, bộ mạch mẫu | 4 |

**Tiêu chí nghiệm thu**

- [ ] Kirchhoff đúng trên mạch mẫu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-46-circuitkit/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Quá độ và AC

**Mã:** `PK-46.M2` · **Giai đoạn:** 3 · **Ước lượng:** 8 ngày công

**Chờ:** [`numeric` M3](pk-05-numeric.md#m3), [`sim-core` M2](pk-14-sim-core.md#m2); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-46.M2.T1` | transient, solveAC, phasor, dao động ký | 8 |

**Tiêu chí nghiệm thu**

- [ ] RC, RLC khớp giải tích
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-46-circuitkit/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Trình dựng

**Mã:** `PK-46.M3` · **Giai đoạn:** 3 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-46.M3.T1` | CircuitEditor, chế độ bàn phím, describe netlist | 8 |

**Tiêu chí nghiệm thu**

- [ ] Dựng được mạch chỉ bằng bàn phím
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-46-circuitkit/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Phi tuyến và mạch số

**Mã:** `PK-46.M4` · **Giai đoạn:** 4 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-46.M4.T1` | Newton giới hạn bước, diode, transistor, mô phỏng sự kiện số | 8 |

**Tiêu chí nghiệm thu**

- [ ] Mạch tổ hợp khớp bảng chân trị
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-46-circuitkit/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Mạch chuẩn (chia áp, cầu Wheatstone, RC, RLC cộng hưởng) so nghiệm giải tích.
- Kirchhoff nút và vòng làm bất biến; bảo toàn công suất.
- Mạch tổ hợp so bảng chân trị của `logic`.

## Rủi ro và câu hỏi mở

- Hội tụ phi tuyến; có bộ mạch mẫu đã kiểm chứng.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Mọi widget có `describe()` và `toStatic()` (khi là widget), điều khiển được bằng bàn phím, tôn trọng giảm chuyển động.
- [ ] Đã đo kích thước, nạp lười phần nặng, nằm trong ngân sách.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Có trang demo trong `playground` và ví dụ MDX (với phần có hiển thị).
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
