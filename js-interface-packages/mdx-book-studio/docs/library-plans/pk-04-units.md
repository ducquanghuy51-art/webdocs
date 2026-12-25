# Kế hoạch PK-04 `units`

> Đơn vị, thứ nguyên, sai số, chữ số có nghĩa, hằng số, tiền tố.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-04-units.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 3 mốc, 8 công việc |
| Ước lượng | 13 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md) |
| Gói phụ thuộc cố định vào gói này | [`sim-core`](pk-14-sim-core.md), [`phys-mech`](pk-15-phys-mech.md), [`phys-waves-optics`](pk-16-phys-waves-optics.md), [`phys-fields`](pk-17-phys-fields.md), [`phys-thermo`](pk-18-phys-thermo.md), [`phys-modern`](pk-19-phys-modern.md), [`chem-core`](pk-21-chem-core.md), [`spectra`](pk-23-spectra.md), [`plotkit`](pk-42-plotkit.md), [`assess`](pk-57-assess.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Thứ nguyên và đổi đơn vị | 1 | 6 | R1, R2a, R2b |
| [M2](#m2) | Chữ số có nghĩa, hằng số, định dạng | 1 | 4 | R1, R2a, R2b |
| [M3](#m3) | Sai số và lan truyền | 1 | 3 | R4 |

<a id="m1"></a>

## M1: Thứ nguyên và đổi đơn vị

**Mã:** `PK-04.M1` · **Giai đoạn:** 1 · **Ước lượng:** 6 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1).

**Mở khóa:** [`sim-core` M1](pk-14-sim-core.md#m1), [`phys-mech` M1](pk-15-phys-mech.md#m1), [`phys-waves-optics` M1](pk-16-phys-waves-optics.md#m1), [`phys-fields` M1](pk-17-phys-fields.md#m1), [`phys-thermo` M1](pk-18-phys-thermo.md#m1), [`phys-modern` M1](pk-19-phys-modern.md#m1), [`chem-core` M1](pk-21-chem-core.md#m1), [`spectra` M1](pk-23-spectra.md#m1), [`plotkit` M1](pk-42-plotkit.md#m1), [`assess` M1](pk-57-assess.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-04.M1.T1` | Vectơ thứ nguyên số mũ hữu tỉ, bảng đơn vị, tiền tố SI và nhị phân | 2 |
| `PK-04.M1.T2` | Phân tích chuỗi đơn vị, Quantity, convert, checkDimensions | 3 |
| `PK-04.M1.T3` | Nhiệt độ tuyệt đối và độ chênh, nhãn kind | 1 |

**Tiêu chí nghiệm thu**

- [ ] Bảng đổi đơn vị chuẩn và kiểm thử thuộc tính khứ hồi đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-04-units/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Chữ số có nghĩa, hằng số, định dạng

**Mã:** `PK-04.M2` · **Giai đoạn:** 1 · **Ước lượng:** 4 ngày công

**Chờ:** [`i18n` M2](pk-03-i18n.md#m2); và M1 của gói này.

**Mở khóa:** [`chem-core` M1](pk-21-chem-core.md#m1), [`plotkit` M1](pk-42-plotkit.md#m1), [`assess` M1](pk-57-assess.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-04.M2.T1` | sigfig theo chuỗi, chính sách làm tròn | 1.5 |
| `PK-04.M2.T2` | Hằng số CODATA có nguồn và ấn bản | 1.5 |
| `PK-04.M2.T3` | Định dạng TeX và văn bản theo ngôn ngữ | 1 |

**Tiêu chí nghiệm thu**

- [ ] Người rà soát xác nhận bảng hằng số so với nguồn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-04-units/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Sai số và lan truyền

**Mã:** `PK-04.M3` · **Giai đoạn:** 1 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-04.M3.T1` | Uncertain, lan truyền tuyến tính có hiệp phương sai | 2 |
| `PK-04.M3.T2` | Chế độ Monte Carlo dùng Rng | 1 |

**Tiêu chí nghiệm thu**

- [ ] Khớp công thức giải tích và Monte Carlo trong dung sai đặt trước
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-04-units/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bảng đổi đơn vị chuẩn; khứ hồi đổi đơn vị với giá trị ngẫu nhiên.
- Thuộc tính: nhân rồi chia trả về đại lượng ban đầu; phép cộng khác thứ nguyên luôn lỗi.
- Lan truyền sai số đối chiếu công thức giải tích (tổng, tích, lũy thừa) và Monte Carlo.
- Hằng số so với bảng nguồn, có người rà soát khi cập nhật.

## Rủi ro và câu hỏi mở

- mathjs làm tăng kích thước đáng kể; với phạm vi này tự viết nhiều khả năng gọn hơn. Hãy đo trước khi chọn.
- Câu hỏi mở: `Rational` lấy từ `numeric/rational` (mô-đun con) để không kéo cả gói.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Nội dung dạy học (dữ liệu, mô hình, quy ước) đã được người có chuyên môn rà soát.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
