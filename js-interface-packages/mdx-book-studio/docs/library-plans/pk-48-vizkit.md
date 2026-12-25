# Kế hoạch PK-48 `vizkit`

> Hình vẽ cho thuật toán và hệ thống, điều khiển bước, trình phát vệt.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-48-vizkit.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | XL |
| Số mốc, số công việc | 4 mốc, 17 công việc |
| Ước lượng | 76 ngày công; khoảng 24 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Trình phát tối thiểu | 1 | 22 | R2b |
| [M2](#m2) | Đồ thị, lưới, ngăn xếp | 2 | 18 | R2b |
| [M3](#m3) | Bộ nhớ và thời gian | 3 | 22 | R4 |
| [M4](#m4) | So sánh và nâng cao | 4 | 14 | R4 |

<a id="m1"></a>

## M1: Trình phát tối thiểu

**Mã:** `PK-48.M1` · **Giai đoạn:** 1 · **Ước lượng:** 22 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`a11y` M3](pk-63-a11y.md#m3), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-48.M1.T1` | Spike TraceView trên ba miền: sắp xếp, lập lịch, TCP | 4 |
| `PK-48.M1.T2` | PlayerController và reducer | 4 |
| `PK-48.M1.T3` | Điều khiển bước và bàn phím | 3 |
| `PK-48.M1.T4` | Đồng bộ giả mã | 3 |
| `PK-48.M1.T5` | ArrayBars, TreeView, exportSteps | 8 |

**Tiêu chí nghiệm thu**

- [ ] seek bằng áp tuần tự; có bản tĩnh và lời kể
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-48-vizkit/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Đồ thị, lưới, ngăn xếp

**Mã:** `PK-48.M2` · **Giai đoạn:** 2 · **Ước lượng:** 18 ngày công

**Chờ:** [`graphs` M1](pk-10-graphs.md#m1), [`trace` M1](pk-24-trace.md#m1); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-48.M2.T1` | GraphView | 6 |
| `PK-48.M2.T2` | MatrixGrid | 3 |
| `PK-48.M2.T3` | CallStack | 4 |
| `PK-48.M2.T4` | Bảng biến và bộ đếm | 5 |

**Tiêu chí nghiệm thu**

- [ ] Thêm trình xem mới chỉ cần hiện thực TraceView
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-48-vizkit/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Bộ nhớ và thời gian

**Mã:** `PK-48.M3` · **Giai đoạn:** 3 · **Ước lượng:** 22 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-48.M3.T1` | ObjectGraph | 6 |
| `PK-48.M3.T2` | MemoryMap | 5 |
| `PK-48.M3.T3` | Gantt và dòng thời gian | 5 |
| `PK-48.M3.T4` | Sequence và StateDiagram | 6 |

**Tiêu chí nghiệm thu**

- [ ] Bố cục ổn định giữa các bước
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-48-vizkit/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: So sánh và nâng cao

**Mã:** `PK-48.M4` · **Giai đoạn:** 4 · **Ước lượng:** 14 ngày công

**Chờ:** [`trace` M4](pk-24-trace.md#m4); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-48.M4.T1` | CompareRuns | 4 |
| `PK-48.M4.T2` | Heatmap thao tác | 2 |
| `PK-48.M4.T3` | Flame graph | 4 |
| `PK-48.M4.T4` | CFG | 4 |

**Tiêu chí nghiệm thu**

- [ ] Đạt ngân sách hiệu năng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-48-vizkit/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Reducer: `seek(n)` bằng áp tuần tự n sự kiện.
- Hồi quy hình ảnh ở các bước chọn lọc.
- Điều khiển đầy đủ bằng bàn phím; lời kể tới vùng thông báo, không dồn dập khi đang phát tự động.
- Hiệu năng với mảng vài trăm phần tử.

## Rủi ro và câu hỏi mở

- Cỡ XL và là gói trung tâm của tin học: thử API `TraceView` với ba miền khác nhau trước khi đóng băng.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Mọi widget có `describe()` và `toStatic()` (khi là widget), điều khiển được bằng bàn phím, tôn trọng giảm chuyển động.
- [ ] Đã đo kích thước, nạp lười phần nặng, nằm trong ngân sách.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Có trang demo trong `playground` và ví dụ MDX (với phần có hiển thị).
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
