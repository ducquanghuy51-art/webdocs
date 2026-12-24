# Kế hoạch PK-13 `automata`

> DFA, NFA, PDA, Turing, văn phạm, bộ phân tích cú pháp, ô tự động.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-13-automata.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 7 công việc |
| Ước lượng | 31 ngày công; khoảng 10 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`logic`](pk-12-logic.md) |
| Gói phụ thuộc cố định vào gói này | [`compiler-lab`](pk-30-compiler-lab.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | DFA, NFA, regex | 3 | 10 | R4 |
| [M2](#m2) | Turing và ô tự động | 3 | 5 | R4 |
| [M3](#m3) | Văn phạm, LL, CYK | 3 | 7 | R4 |
| [M4](#m4) | LR và PDA | 4 | 9 | R4 |

<a id="m1"></a>

## M1: DFA, NFA, regex

**Mã:** `PK-13.M1` · **Giai đoạn:** 3 · **Ước lượng:** 10 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`logic` M1](pk-12-logic.md#m1).

**Mở khóa:** [`compiler-lab` M1](pk-30-compiler-lab.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-13.M1.T1` | DFA, NFA, Thompson, tập con có giới hạn | 6 |
| `PK-13.M1.T2` | Tối tiểu hóa, equivalentFA trả xâu phân biệt | 4 |

**Tiêu chí nghiệm thu**

- [ ] Khớp engine tham chiếu trên mọi xâu ngắn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-13-automata/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Turing và ô tự động

**Mã:** `PK-13.M2` · **Giai đoạn:** 3 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-13.M2.T1` | TuringMachine có maxSteps, Life, luật cơ sở | 5 |

**Tiêu chí nghiệm thu**

- [ ] Mẫu chuẩn chạy đúng; timeout không bị coi là không dừng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-13-automata/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Văn phạm, LL, CYK

**Mã:** `PK-13.M3` · **Giai đoạn:** 3 · **Ước lượng:** 7 ngày công

**Chờ:** [`automata` M1](pk-13-automata.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-13.M3.T1` | Grammar, FIRST, FOLLOW, LL(1), CYK | 7 |

**Tiêu chí nghiệm thu**

- [ ] CYK khớp LL trên văn phạm mẫu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-13-automata/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: LR và PDA

**Mã:** `PK-13.M4` · **Giai đoạn:** 4 · **Ước lượng:** 9 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

**Mở khóa:** [`compiler-lab` M4](pk-30-compiler-lab.md#m4).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-13.M4.T1` | LR0 và SLR, xung đột dạng dữ liệu | 4 |
| `PK-13.M4.T2` | LALR và LR1 | 3 |
| `PK-13.M4.T3` | PDA | 2 |

**Tiêu chí nghiệm thu**

- [ ] Xung đột hiển thị được dưới dạng dữ liệu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-13-automata/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Regex → NFA → DFA → tối tiểu: so tập xâu chấp nhận với engine tham chiếu trên mọi xâu ngắn.
- DFA tối tiểu của hai biểu thức tương đương phải đẳng cấu.
- CYK so với bộ phân tích LR trên văn phạm không mơ hồ.
- Luật 30, 110 và mẫu Life chuẩn (glider, blinker).

## Rủi ro và câu hỏi mở

- Nhiều biến thể định nghĩa (PDA chấp nhận theo trạng thái hay ngăn xếp rỗng): cho cấu hình.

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

Gói này đang giữ 14 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-13-automata.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
