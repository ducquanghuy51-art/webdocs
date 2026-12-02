# Kế hoạch PK-09 `topo`

> Phức đơn hình, đồng điều, đồng điều bền vững, bề mặt, nút.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-09-topo.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 3 mốc, 5 công việc |
| Ước lượng | 15 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md), [`graphs`](pk-10-graphs.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Phức và đồng điều GF(2) | 4 | 5 | R4 |
| [M2](#m2) | Bền vững, Smith, mặt | 4 | 6 | R4 |
| [M3](#m3) | Nút | 4 | 4 | R4 |

<a id="m1"></a>

## M1: Phức và đồng điều GF(2)

**Mã:** `PK-09.M1` · **Giai đoạn:** 4 · **Ước lượng:** 5 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`graphs` M1](pk-10-graphs.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-09.M1.T1` | SimplicialComplex, ma trận biên, Euler | 3 |
| `PK-09.M1.T2` | Đồng điều GF(2) | 2 |

**Tiêu chí nghiệm thu**

- [ ] Số Betti của mặt chuẩn đúng; biên của biên bằng 0
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-09-topo/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Bền vững, Smith, mặt

**Mã:** `PK-09.M2` · **Giai đoạn:** 4 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-09.M2.T1` | Rips, barcode có bước | 3 |
| `PK-09.M2.T2` | Dạng Smith trên Z, phân loại mặt | 3 |

**Tiêu chí nghiệm thu**

- [ ] Xoắn của mặt phẳng xạ ảnh đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-09-topo/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Nút

**Mã:** `PK-09.M3` · **Giai đoạn:** 4 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-09.M3.T1` | Mã PD, ngoặc Kauffman, đa thức Jones | 4 |

**Tiêu chí nghiệm thu**

- [ ] Bất biến khớp bảng chuẩn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-09-topo/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Cầu, xuyến, chai Klein, mặt phẳng xạ ảnh: số Betti và xoắn đã biết.
- Thuộc tính: ∂∘∂ = 0; đặc trưng Euler bằng tổng đan dấu số Betti.
- Bất biến nút so bảng chuẩn, bất biến qua các phép Reidemeister trên ví dụ.

## Rủi ro và câu hỏi mở

- Ít chương dùng: chỉ làm khi có chương cụ thể.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Nội dung dạy học (dữ liệu, mô hình, quy ước) đã được người có chuyên môn rà soát.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
