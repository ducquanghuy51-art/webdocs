# Kế hoạch PK-30 `compiler-lab`

> Lexer, parser, AST, IR, tối ưu, máy ảo, lambda, kiểm tra kiểu.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-30-compiler-lab.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 13 công việc |
| Ước lượng | 47 ngày công; khoảng 15 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`automata`](pk-13-automata.md), [`trace`](pk-24-trace.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Lexer, parser, thông dịch | 4 | 13 | R4 |
| [M2](#m2) | Kiểu, IR, CFG | 4 | 9 | R4 |
| [M3](#m3) | Tối ưu và máy ảo | 4 | 10 | R4 |
| [M4](#m4) | Thanh ghi, lambda, GC, bảng phân tích | 4 | 15 | R4 |

<a id="m1"></a>

## M1: Lexer, parser, thông dịch

**Mã:** `PK-30.M1` · **Giai đoạn:** 4 · **Ước lượng:** 13 ngày công

**Chờ:** [`automata` M1](pk-13-automata.md#m1), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`trace` M1](pk-24-trace.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-30.M1.T1` | Đóng băng đặc tả ngôn ngữ đồ chơi | 3 |
| `PK-30.M1.T2` | Lexer có chẩn đoán | 2 |
| `PK-30.M1.T3` | Pratt parser và AST | 4 |
| `PK-30.M1.T4` | Trình thông dịch tham chiếu | 4 |

**Tiêu chí nghiệm thu**

- [ ] Fuzz không sập
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-30-compiler-lab/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Kiểu, IR, CFG

**Mã:** `PK-30.M2` · **Giai đoạn:** 4 · **Ước lượng:** 9 ngày công

**Chờ:** [`graphs` M2](pk-10-graphs.md#m2); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-30.M2.T1` | Bảng ký hiệu và kiểm tra kiểu | 4 |
| `PK-30.M2.T2` | Sinh mã ba địa chỉ | 3 |
| `PK-30.M2.T3` | Đồ thị luồng điều khiển | 2 |

**Tiêu chí nghiệm thu**

- [ ] Chẩn đoán có vị trí nguồn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-30-compiler-lab/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Tối ưu và máy ảo

**Mã:** `PK-30.M3` · **Giai đoạn:** 4 · **Ước lượng:** 10 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-30.M3.T1` | Các pass tối ưu | 5 |
| `PK-30.M3.T2` | Máy ảo bytecode | 5 |

**Tiêu chí nghiệm thu**

- [ ] Kiểm thử vi sai thông dịch, VM, IR tối ưu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-30-compiler-lab/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Thanh ghi, lambda, GC, bảng phân tích

**Mã:** `PK-30.M4` · **Giai đoạn:** 4 · **Ước lượng:** 15 ngày công

**Chờ:** [`automata` M4](pk-13-automata.md#m4); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-30.M4.T1` | Cấp phát thanh ghi | 3 |
| `PK-30.M4.T2` | Rút gọn lambda | 3 |
| `PK-30.M4.T3` | Mô phỏng GC | 3 |
| `PK-30.M4.T4` | AST ngôn ngữ thật, LL và LR | 6 |

**Tiêu chí nghiệm thu**

- [ ] Không biến giao thoa nào trùng thanh ghi
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-30-compiler-lab/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Kiểm thử vi sai: chương trình ngẫu nhiên đúng kiểu, so thông dịch, VM và IR đã tối ưu.
- Fuzz lexer, parser không sập, luôn trả chẩn đoán.
- Số học Church và bộ ca bắt biến.
- Tô màu thanh ghi không gán trùng cho hai biến giao thoa.

## Rủi ro và câu hỏi mở

- Ngôn ngữ đồ chơi phình to: đóng băng đặc tả sớm.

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
