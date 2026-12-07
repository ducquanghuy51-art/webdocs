# Kế hoạch PK-19 `phys-modern`

> Tương đối, lượng tử, nguyên tử, hạt nhân, chất rắn.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-19-phys-modern.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | XL |
| Số mốc, số công việc | 4 mốc, 17 công việc |
| Ước lượng | 75 ngày công; khoảng 24 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`sim-core`](pk-14-sim-core.md), [`numeric`](pk-05-numeric.md), [`units`](pk-04-units.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Tương đối và bài lượng tử tĩnh | 4 | 18 | R4 |
| [M2](#m2) | TDSE và phân rã | 4 | 20 | R4 |
| [M3](#m3) | Hydro, spin, qubit | 4 | 18 | R4 |
| [M4](#m4) | Chất rắn và rà soát chuyên gia | 4 | 19 | R4 |

<a id="m1"></a>

## M1: Tương đối và bài lượng tử tĩnh

**Mã:** `PK-19.M1` · **Giai đoạn:** 4 · **Ước lượng:** 18 ngày công

**Chờ:** [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`sim-core` M1](pk-14-sim-core.md#m1), [`sim-core` M2](pk-14-sim-core.md#m2), [`units` M1](pk-04-units.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-19.M1.T1` | lorentz, minkowski và dữ liệu giản đồ | 5 |
| `PK-19.M1.T2` | Cộng vận tốc, Doppler, năng xung lượng | 4 |
| `PK-19.M1.T3` | eigenstates1D và chuẩn hóa | 5 |
| `PK-19.M1.T4` | Hạt trong hộp, QHO, đối chiếu giải tích | 4 |

**Tiêu chí nghiệm thu**

- [ ] Bất biến khoảng; phổ khớp công thức
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-19-phys-modern/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: TDSE và phân rã

**Mã:** `PK-19.M2` · **Giai đoạn:** 4 · **Ước lượng:** 20 ngày công

**Chờ:** [`sim-core` M4](pk-14-sim-core.md#m4); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-19.M2.T1` | Sơ đồ unitary | 5 |
| `PK-19.M2.T2` | Biên hấp thụ | 4 |
| `PK-19.M2.T3` | Hệ số truyền qua và kiểm thử | 3 |
| `PK-19.M2.T4` | decayChain Bateman, dữ liệu hạt nhân có nguồn | 8 |

**Tiêu chí nghiệm thu**

- [ ] Chuẩn được giữ; T cộng R bằng 1
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-19-phys-modern/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Hydro, spin, qubit

**Mã:** `PK-19.M3` · **Giai đoạn:** 4 · **Ước lượng:** 18 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-19.M3.T1` | hydrogenOrbital và kiểm trực chuẩn | 6 |
| `PK-19.M3.T2` | Spin và Bloch | 4 |
| `PK-19.M3.T3` | Đăng ký qubit và cổng | 5 |
| `PK-19.M3.T4` | Đo, rối, Bell | 3 |

**Tiêu chí nghiệm thu**

- [ ] Trực chuẩn; cổng unitary
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-19-phys-modern/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Chất rắn và rà soát chuyên gia

**Mã:** `PK-19.M4` · **Giai đoạn:** 4 · **Ước lượng:** 19 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-19.M4.T1` | Mạng tinh thể và chỉ số Miller | 4 |
| `PK-19.M4.T2` | Nhiễu xạ Bragg | 3 |
| `PK-19.M4.T3` | Ba mô hình vùng năng lượng | 5 |
| `PK-19.M4.T4` | Kiểm thử giới hạn | 2 |
| `PK-19.M4.T5` | Rà soát nội dung toàn gói | 5 |

**Tiêu chí nghiệm thu**

- [ ] Biên bản rà soát được ký
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-19-phys-modern/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bảo toàn khoảng không thời gian dưới boost.
- Phổ giếng vô hạn và QHO so công thức; chuẩn bảo toàn trong TDSE.
- Orbital hydro chuẩn hóa và trực giao.
- T + R = 1; tổng xác suất qubit bằng 1; cổng là unitary.
- Bảo toàn số hạt nhân trong chuỗi phân rã.

## Rủi ro và câu hỏi mở

- Cỡ XL, có thể tách `phys-relativity`, `phys-quantum`.
- Rủi ro sai nội dung cao: cần chuyên gia rà soát.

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

Gói này đang giữ 10 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-19-phys-modern.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
