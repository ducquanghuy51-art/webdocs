# Kế hoạch PK-28 `net-sim`

> Gói tin, tầng mạng, TCP, định tuyến, DNS, HTTP, TLS, chia mạng con.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-28-net-sim.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 10 công việc |
| Ước lượng | 38 ngày công; khoảng 12 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`trace`](pk-24-trace.md), [`graphs`](pk-10-graphs.md) |
| Gói phụ thuộc cố định vào gói này | [`dist-sim`](pk-31-dist-sim.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Địa chỉ và đóng gói | 3 | 9 | R4 |
| [M2](#m2) | Engine và TCP | 3 | 14 | R4 |
| [M3](#m3) | DNS, HTTP, định tuyến | 3 | 9 | R4 |
| [M4](#m4) | TLS, NAT, DHCP | 4 | 6 | R4 |

<a id="m1"></a>

## M1: Địa chỉ và đóng gói

**Mã:** `PK-28.M1` · **Giai đoạn:** 3 · **Ước lượng:** 9 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`graphs` M1](pk-10-graphs.md#m1), [`infra` M2](pk-00-infra.md#m2), [`trace` M1](pk-24-trace.md#m1).

**Mở khóa:** [`dist-sim` M1](pk-31-dist-sim.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-28.M1.T1` | parseIP, subnet, VLSM | 5 |
| `PK-28.M1.T2` | encapsulate và header | 4 |

**Tiêu chí nghiệm thu**

- [ ] Biên /31, /32 đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-28-net-sim/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Engine và TCP

**Mã:** `PK-28.M2` · **Giai đoạn:** 3 · **Ước lượng:** 14 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`dist-sim` M1](pk-31-dist-sim.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-28.M2.T1` | Mô phỏng sự kiện rời rạc, liên kết, lỗi | 5 |
| `PK-28.M2.T2` | Máy trạng thái và bắt tay | 2 |
| `PK-28.M2.T3` | Truyền tin cậy và cửa sổ | 4 |
| `PK-28.M2.T4` | Điều khiển tắc nghẽn | 3 |

**Tiêu chí nghiệm thu**

- [ ] Dữ liệu đến đủ và đúng thứ tự dưới mất gói
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-28-net-sim/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: DNS, HTTP, định tuyến

**Mã:** `PK-28.M3` · **Giai đoạn:** 3 · **Ước lượng:** 9 ngày công

**Chờ:** [`graphs` M2](pk-10-graphs.md#m2); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-28.M3.T1` | DNS | 3 |
| `PK-28.M3.T2` | HTTP | 2 |
| `PK-28.M3.T3` | Định tuyến DV và LS | 4 |

**Tiêu chí nghiệm thu**

- [ ] Đếm tới vô cùng tái hiện được
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-28-net-sim/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: TLS, NAT, DHCP

**Mã:** `PK-28.M4` · **Giai đoạn:** 4 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-28.M4.T1` | tlsFlow, NAT, DHCP, ARP | 6 |

**Tiêu chí nghiệm thu**

- [ ] Phần lược bỏ được khai trong meta
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-28-net-sim/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bảng tính mạng con gồm /31, /32 và các biên.
- Link-state cho đường đi bằng `dijkstra` của `graphs`; distance-vector tái hiện đếm tới vô cùng.
- TCP: mọi byte đến đúng thứ tự dưới mất gói ngẫu nhiên; pha slow start và tránh tắc nghẽn đúng.
- Cùng hạt giống cho cùng vệt.

## Rủi ro và câu hỏi mở

- Độ chân thực không có điểm dừng; chốt theo mục tiêu học của từng hình.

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
