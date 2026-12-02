# Kế hoạch PK-06 `probstats`

> Phân phối, lấy mẫu, kiểm định, hồi quy, Bayes, Markov.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-06-probstats.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 7 công việc |
| Ước lượng | 32 ngày công; khoảng 10 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md) |
| Gói phụ thuộc cố định vào gói này | [`phys-thermo`](pk-18-phys-thermo.md), [`ml-lab`](pk-32-ml-lab.md), [`data-lab`](pk-34-data-lab.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Phân phối và mô tả | 2 | 10 | R4 |
| [M2](#m2) | Suy diễn và hồi quy | 2 | 10 | R4 |
| [M3](#m3) | Bootstrap, Bayes, Markov | 2 | 7 | R4 |
| [M4](#m4) | Quá trình ngẫu nhiên | 3 | 5 | R4 |

<a id="m1"></a>

## M1: Phân phối và mô tả

**Mã:** `PK-06.M1` · **Giai đoạn:** 2 · **Ước lượng:** 10 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`numeric` M2](pk-05-numeric.md#m2).

**Mở khóa:** [`phys-thermo` M1](pk-18-phys-thermo.md#m1), [`phys-thermo` M2](pk-18-phys-thermo.md#m2), [`ml-lab` M1](pk-32-ml-lab.md#m1), [`data-lab` M1](pk-34-data-lab.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-06.M1.T1` | Giao diện Distribution, hàm gamma, beta, erf | 5 |
| `PK-06.M1.T2` | Phân phối phổ biến, thống kê mô tả, lấy mẫu qua Rng | 5 |

**Tiêu chí nghiệm thu**

- [ ] cdf và quantile khớp fixture sinh từ thư viện chuẩn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-06-probstats/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Suy diễn và hồi quy

**Mã:** `PK-06.M2` · **Giai đoạn:** 2 · **Ước lượng:** 10 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`ml-lab` M1](pk-32-ml-lab.md#m1), [`data-lab` M2](pk-34-data-lab.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-06.M2.T1` | Khoảng tin cậy, kiểm định t, chi bình phương, ANOVA, power | 6 |
| `PK-06.M2.T2` | Hồi quy có trọng số và chẩn đoán | 4 |

**Tiêu chí nghiệm thu**

- [ ] Mô phỏng sai lầm loại I gần mức ý nghĩa
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-06-probstats/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Bootstrap, Bayes, Markov

**Mã:** `PK-06.M3` · **Giai đoạn:** 2 · **Ước lượng:** 7 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-06.M3.T1` | bootstrap, Bayes liên hợp và lưới | 4 |
| `PK-06.M3.T2` | markovStationary, bản tăng dần cho luật số lớn và CLT | 3 |

**Tiêu chí nghiệm thu**

- [ ] Phân phối dừng không duy nhất được báo lỗi rõ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-06-probstats/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Quá trình ngẫu nhiên

**Mã:** `PK-06.M4` · **Giai đoạn:** 3 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-06.M4.T1` | Poisson, Brown, du động ngẫu nhiên, martingale | 5 |

**Tiêu chí nghiệm thu**

- [ ] Mô men mẫu khớp lý thuyết với hạt giống cố định
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-06-probstats/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- cdf và quantile đối chiếu bảng tham chiếu sinh từ thư viện chuẩn (lưu làm fixture).
- Thuộc tính: cdf đơn điệu; `cdf(quantile(p)) ≈ p`; tổng pmf xấp xỉ 1.
- Kiểm định mẫu sinh với hạt giống cố định so trung bình, phương sai.
- Mô phỏng tỉ lệ sai lầm loại I của các kiểm định gần mức ý nghĩa.

## Rủi ro và câu hỏi mở

- Đuôi phân phối cực nhỏ dễ mất chính xác; công bố miền hợp lệ.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Nội dung dạy học (dữ liệu, mô hình, quy ước) đã được người có chuyên môn rà soát.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
