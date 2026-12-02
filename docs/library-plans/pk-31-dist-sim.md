# Kế hoạch PK-31 `dist-sim`

> Raft, đồng hồ, băm nhất quán, hàng đợi, giới hạn tốc độ, CRDT.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-31-dist-sim.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 9 công việc |
| Ước lượng | 40 ngày công; khoảng 13 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`trace`](pk-24-trace.md), [`net-sim`](pk-28-net-sim.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Runtime, đồng hồ, lỗi | 4 | 9 | R4 |
| [M2](#m2) | Băm, giới hạn tốc độ, hàng đợi | 4 | 8 | R4 |
| [M3](#m3) | Raft | 4 | 16 | R4 |
| [M4](#m4) | CRDT và 2PC | 4 | 7 | R4 |

<a id="m1"></a>

## M1: Runtime, đồng hồ, lỗi

**Mã:** `PK-31.M1` · **Giai đoạn:** 4 · **Ước lượng:** 9 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`net-sim` M1](pk-28-net-sim.md#m1), [`net-sim` M2](pk-28-net-sim.md#m2), [`trace` M1](pk-24-trace.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-31.M1.T1` | Cluster và lịch xác định | 4 |
| `PK-31.M1.T2` | FaultInjector | 3 |
| `PK-31.M1.T3` | Đồng hồ Lamport và vector | 2 |

**Tiêu chí nghiệm thu**

- [ ] Phát lại kịch bản cho cùng kết quả
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-31-dist-sim/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Băm, giới hạn tốc độ, hàng đợi

**Mã:** `PK-31.M2` · **Giai đoạn:** 4 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-31.M2.T1` | ConsistentHash, TokenBucket, queue, pubsub, saga | 8 |

**Tiêu chí nghiệm thu**

- [ ] Tỉ lệ khóa di chuyển gần kỳ vọng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-31-dist-sim/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Raft

**Mã:** `PK-31.M3` · **Giai đoạn:** 4 · **Ước lượng:** 16 ngày công

**Chờ:** [`dist-sim` M1](pk-31-dist-sim.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-31.M3.T1` | Bầu leader | 4 |
| `PK-31.M3.T2` | Sao chép log | 4 |
| `PK-31.M3.T3` | Quy tắc commit và phục hồi | 2 |
| `PK-31.M3.T4` | Bộ bất biến trên hàng nghìn lịch lỗi | 6 |

**Tiêu chí nghiệm thu**

- [ ] Không lịch nào vi phạm an toàn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-31-dist-sim/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: CRDT và 2PC

**Mã:** `PK-31.M4` · **Giai đoạn:** 4 · **Ước lượng:** 7 ngày công

**Chờ:** [`dist-sim` M2](pk-31-dist-sim.md#m2); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-31.M4.T1` | CRDT, quorum, 2PC | 7 |

**Tiêu chí nghiệm thu**

- [ ] Giao hoán, kết hợp, lũy đẳng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-31-dist-sim/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bất biến an toàn Raft (tối đa một leader mỗi nhiệm kỳ, khớp log) trên hàng nghìn lịch ngẫu nhiên có lỗi.
- CRDT: giao hoán, kết hợp, lũy đẳng.
- Băm nhất quán: tỉ lệ khóa di chuyển gần kỳ vọng.
- Token bucket không vượt tốc độ cho phép.

## Rủi ro và câu hỏi mở

- Mô phỏng Raft sai dạy sai: bắt buộc kiểm thử bất biến trước khi xuất bản.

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
