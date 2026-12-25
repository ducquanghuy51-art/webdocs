# Kế hoạch PK-21 `chem-core`

> Công thức, cân bằng phương trình, tỉ lượng, dung dịch, cân bằng, động học, nhiệt hóa, điện hóa.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-21-chem-core.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 9 công việc |
| Ước lượng | 49 ngày công; khoảng 16 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`chem-data`](pk-20-chem-data.md), [`units`](pk-04-units.md), [`numeric`](pk-05-numeric.md), [`sim-core`](pk-14-sim-core.md) |
| Gói phụ thuộc cố định vào gói này | [`chem-structure`](pk-22-chem-structure.md), [`spectra`](pk-23-spectra.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Công thức và cân bằng phương trình | 2 | 15 | R4 |
| [M2](#m2) | Dung dịch, pH, chuẩn độ | 2 | 13 | R4 |
| [M3](#m3) | Cân bằng và động học | 2 | 12 | R4 |
| [M4](#m4) | Nhiệt hóa, điện hóa, khí | 3 | 9 | R4 |

<a id="m1"></a>

## M1: Công thức và cân bằng phương trình

**Mã:** `PK-21.M1` · **Giai đoạn:** 2 · **Ước lượng:** 15 ngày công

**Chờ:** [`chem-data` M1](pk-20-chem-data.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`sim-core` M1](pk-14-sim-core.md#m1), [`units` M1](pk-04-units.md#m1), [`units` M2](pk-04-units.md#m2).

**Mở khóa:** [`chem-structure` M1](pk-22-chem-structure.md#m1), [`spectra` M1](pk-23-spectra.md#m1), [`assess` M3](pk-57-assess.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-21.M1.T1` | parseFormula, molarMass | 5 |
| `PK-21.M1.T2` | balance bằng không gian nghiệm hữu tỉ, oxi hóa, bán phản ứng | 7 |
| `PK-21.M1.T3` | stoich có Step | 3 |

**Tiêu chí nghiệm thu**

- [ ] Bộ vài trăm phương trình đạt, gồm vô nghiệm và đa nghiệm
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-21-chem-core/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Dung dịch, pH, chuẩn độ

**Mã:** `PK-21.M2` · **Giai đoạn:** 2 · **Ước lượng:** 13 ngày công

**Chờ:** [`chem-data` M2](pk-20-chem-data.md#m2); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-21.M2.T1` | Nồng độ, pH giải đồng thời, đệm | 8 |
| `PK-21.M2.T2` | titrationCurve, độ tan | 5 |

**Tiêu chí nghiệm thu**

- [ ] Dung dịch rất loãng tiến về pH 7
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-21-chem-core/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Cân bằng và động học

**Mã:** `PK-21.M3` · **Giai đoạn:** 2 · **Ước lượng:** 12 ngày công

**Chờ:** [`sim-core` M2](pk-14-sim-core.md#m2); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-21.M3.T1` | solveEquilibrium thang log, ICE, Le Chatelier | 7 |
| `PK-21.M3.T2` | rateLaw, Arrhenius | 5 |

**Tiêu chí nghiệm thu**

- [ ] Nghiệm thỏa biểu thức K
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-21-chem-core/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Nhiệt hóa, điện hóa, khí

**Mã:** `PK-21.M4` · **Giai đoạn:** 3 · **Ước lượng:** 9 ngày công

**Chờ:** [`chem-data` M3](pk-20-chem-data.md#m3); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-21.M4.T1` | hess, Gibbs | 4 |
| `PK-21.M4.T2` | nernst, Faraday, điện phân, khí | 5 |

**Tiêu chí nghiệm thu**

- [ ] Khớp giá trị tham chiếu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-21-chem-core/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bộ vài trăm phương trình, gồm oxi hóa khử, ion, ca vô nghiệm và đa nghiệm.
- Thuộc tính: kết quả cân bằng bảo toàn nguyên tố và điện tích.
- pH ở giới hạn: dung dịch rất loãng tiến về 7, không vượt.
- Nghiệm cân bằng thỏa biểu thức K trong dung sai; Hess so giá trị đã biết.

## Rủi ro và câu hỏi mở

- Hệ nhiều cân bằng đồng thời dễ không hội tụ; cần ước lượng ban đầu tốt và báo lỗi trung thực.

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

Gói này đang giữ 13 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-21-chem-core.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
