# Kế hoạch PK-12 `logic`

> Logic mệnh đề, vị từ, bảng chân trị, Boole, suy diễn tự nhiên.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-12-logic.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 6 công việc |
| Ước lượng | 19 ngày công; khoảng 6 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md) |
| Gói phụ thuộc cố định vào gói này | [`automata`](pk-13-automata.md), [`cpu-sim`](pk-26-cpu-sim.md), [`circuitkit`](pk-46-circuitkit.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Mệnh đề và bảng chân trị | 2 | 3 | R4 |
| [M2](#m2) | Rút gọn, Karnaugh, netlist | 2 | 5 | R4 |
| [M3](#m3) | Quan hệ và vị từ | 3 | 4 | R4 |
| [M4](#m4) | Suy diễn và SAT | 3 | 7 | R4 |

<a id="m1"></a>

## M1: Mệnh đề và bảng chân trị

**Mã:** `PK-12.M1` · **Giai đoạn:** 2 · **Ước lượng:** 3 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

**Mở khóa:** [`automata` M1](pk-13-automata.md#m1), [`cpu-sim` M1](pk-26-cpu-sim.md#m1), [`circuitkit` M1](pk-46-circuitkit.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-12.M1.T1` | parseFormula, evaluate, truthTable | 3 |

**Tiêu chí nghiệm thu**

- [ ] Nhận cả Unicode và ASCII
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-12-logic/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Rút gọn, Karnaugh, netlist

**Mã:** `PK-12.M2` · **Giai đoạn:** 2 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`cpu-sim` M1](pk-26-cpu-sim.md#m1), [`circuitkit` M1](pk-46-circuitkit.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-12.M2.T1` | Quine-McCluskey, Petrick, Karnaugh | 4 |
| `PK-12.M2.T2` | Netlist dùng chung | 1 |

**Tiêu chí nghiệm thu**

- [ ] Rút gọn giữ nguyên bảng chân trị
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-12-logic/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Quan hệ và vị từ

**Mã:** `PK-12.M3` · **Giai đoạn:** 3 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-12.M3.T1` | Relation, bao đóng, mô hình hữu hạn, negate | 4 |

**Tiêu chí nghiệm thu**

- [ ] Tính chất sai luôn trả phản ví dụ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-12-logic/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Suy diễn và SAT

**Mã:** `PK-12.M4` · **Giai đoạn:** 3 · **Ước lượng:** 7 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-12.M4.T1` | Kiểm tra suy diễn Fitch | 5 |
| `PK-12.M4.T2` | DPLL có vệt | 2 |

**Tiêu chí nghiệm thu**

- [ ] Bộ chứng minh sai điển hình bị từ chối đúng lý do
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-12-logic/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Thuộc tính: rút gọn giữ nguyên bảng chân trị; `sat` so vét cạn.
- Bộ chứng minh đúng và sai điển hình (dùng giả thiết đã đóng, vi phạm điều kiện biến mới).

## Rủi ro và câu hỏi mở

- Quy tắc suy diễn khác nhau giữa giáo trình; để bộ quy tắc là dữ liệu cấu hình.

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

Gói này đang giữ 14 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-12-logic.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
