# Kế hoạch PK-27 `os-sim`

> Lập lịch, đồng bộ, bế tắc, quản lý bộ nhớ, hệ tập tin, shell.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-27-os-sim.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 8 công việc |
| Ước lượng | 35 ngày công; khoảng 11 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`trace`](pk-24-trace.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Lập lịch | 3 | 6 | R4 |
| [M2](#m2) | Đồng bộ và bế tắc | 3 | 12 | R4 |
| [M3](#m3) | Bộ nhớ | 3 | 6 | R4 |
| [M4](#m4) | Hệ tập tin, shell, đĩa | 4 | 11 | R4 |

<a id="m1"></a>

## M1: Lập lịch

**Mã:** `PK-27.M1` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`trace` M1](pk-24-trace.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-27.M1.T1` | schedule các chính sách, quy tắc phá hòa, Gantt | 6 |

**Tiêu chí nghiệm thu**

- [ ] Ví dụ giáo khoa khớp
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-27-os-sim/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Đồng bộ và bế tắc

**Mã:** `PK-27.M2` · **Giai đoạn:** 3 · **Ước lượng:** 12 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-27.M2.T1` | Máy ảo lệnh đồng bộ | 4 |
| `PK-27.M2.T2` | interleave và bài toán kinh điển | 2 |
| `PK-27.M2.T3` | explore có giới hạn | 3 |
| `PK-27.M2.T4` | detectDeadlock, banker | 3 |

**Tiêu chí nghiệm thu**

- [ ] explore tìm ra lỗi đua và bế tắc mẫu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-27-os-sim/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Bộ nhớ

**Mã:** `PK-27.M3` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** [`os-sim` M1](pk-27-os-sim.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-27.M3.T1` | Phân trang, thay trang, cấp phát | 6 |

**Tiêu chí nghiệm thu**

- [ ] Tái hiện nghịch lý Belady
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-27-os-sim/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Hệ tập tin, shell, đĩa

**Mã:** `PK-27.M4` · **Giai đoạn:** 4 · **Ước lượng:** 11 ngày công

**Chờ:** [`os-sim` M2](pk-27-os-sim.md#m2); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-27.M4.T1` | FileSystem, quyền, lập lịch đĩa | 5 |
| `PK-27.M4.T2` | ShellSim tập lệnh trắng | 6 |

**Tiêu chí nghiệm thu**

- [ ] Không có đường gọi tới hệ điều hành hay eval
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-27-os-sim/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Ví dụ giáo khoa chuẩn cho từng thuật toán lập lịch và thay trang.
- OPT không nhiều lỗi trang hơn thuật toán khác; tái hiện nghịch lý Belady với FIFO.
- `explore` tìm ra lỗi của bộ đếm không khóa và bế tắc triết gia ăn tối.
- Ca shell: trích dẫn, ống, chuyển hướng.

## Rủi ro và câu hỏi mở

- Shell có xu hướng phình: chỉ thêm lệnh mà chương cần.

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

Gói này đang giữ 5 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-27-os-sim.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
