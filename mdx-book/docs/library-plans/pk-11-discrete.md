# Kế hoạch PK-11 `discrete`

> Tổ hợp, số học, đồng dư, nhóm, trường hữu hạn, mã sửa lỗi.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-11-discrete.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 7 công việc |
| Ước lượng | 29 ngày công; khoảng 10 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md) |
| Gói phụ thuộc cố định vào gói này | [`algo-lib`](pk-25-algo-lib.md), [`crypto-edu`](pk-33-crypto-edu.md), [`olympiad-tools`](pk-40-olympiad-tools.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Số học và đếm | 2 | 7 | R2b |
| [M2](#m2) | Đồng dư và nguyên tố | 2 | 10 | R4 |
| [M3](#m3) | Nhóm và hoán vị | 3 | 6 | R4 |
| [M4](#m4) | Trường hữu hạn và mã | 3 | 6 | R4 |

<a id="m1"></a>

## M1: Số học và đếm

**Mã:** `PK-11.M1` · **Giai đoạn:** 2 · **Ước lượng:** 7 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1).

**Mở khóa:** [`algo-lib` M1](pk-25-algo-lib.md#m1), [`crypto-edu` M1](pk-33-crypto-edu.md#m1), [`olympiad-tools` M1](pk-40-olympiad-tools.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-11.M1.T1` | egcd có bước, modPow, sàng, choose, hoán vị | 4 |
| `PK-11.M1.T2` | Hàm sinh, Catalan, Stirling, phân hoạch | 3 |

**Tiêu chí nghiệm thu**

- [ ] Fermat, Euler, Wilson làm bất biến
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-11-discrete/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Đồng dư và nguyên tố

**Mã:** `PK-11.M2` · **Giai đoạn:** 2 · **Ước lượng:** 10 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`algo-lib` M3](pk-25-algo-lib.md#m3), [`crypto-edu` M1](pk-33-crypto-edu.md#m1), [`olympiad-tools` M1](pk-40-olympiad-tools.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-11.M2.T1` | CRT tổng quát, Miller-Rabin, Pollard rho có ngân sách | 5 |
| `PK-11.M2.T2` | Thặng dư, căn nguyên thủy, Diophantine, liên phân số | 5 |

**Tiêu chí nghiệm thu**

- [ ] Kết quả ghi rõ proven hoặc probable
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-11-discrete/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Nhóm và hoán vị

**Mã:** `PK-11.M3` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-11.M3.T1` | Permutation, FiniteGroup, bảng Cayley, lớp kề | 6 |

**Tiêu chí nghiệm thu**

- [ ] Định lý Lagrange đúng trên nhóm mẫu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-11-discrete/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Trường hữu hạn và mã

**Mã:** `PK-11.M4` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-11.M4.T1` | GF(p^k) theo Field, đa thức | 4 |
| `PK-11.M4.T2` | Hamming, kiểm chẵn lẻ | 2 |

**Tiêu chí nghiệm thu**

- [ ] Tiên đề trường kiểm toàn bộ cho GF nhỏ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-11-discrete/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Định lý làm bất biến: Fermat, Euler, Lagrange (cấp nhóm con), Wilson trên n nhỏ.
- Đếm tổ hợp so sinh vét cạn; đối chiếu dãy số chuẩn.
- Tiên đề trường kiểm tra toàn bộ cho GF nhỏ.
- Mã Hamming sửa mọi lỗi một bit.

## Rủi ro và câu hỏi mở

- Rubik (MAL-69) cần thuật toán Schreier–Sims; để giai đoạn muộn.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Nội dung dạy học (dữ liệu, mô hình, quy ước) đã được người có chuyên môn rà soát.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).

## Component chờ phân công

Gói này đang giữ 4 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-11-discrete.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
