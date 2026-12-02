# Kế hoạch PK-29 `db-sim`

> Đại số quan hệ, chuẩn hóa, kế hoạch truy vấn, giao dịch, chỉ mục.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-29-db-sim.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 8 công việc |
| Ước lượng | 41 ngày công; khoảng 13 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`trace`](pk-24-trace.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Lý thuyết quan hệ | 3 | 12 | R4 |
| [M2](#m2) | SQL và kế hoạch truy vấn | 3 | 8 | R4 |
| [M3](#m3) | Chỉ mục và giao dịch | 3 | 14 | R4 |
| [M4](#m4) | WAL và phân tán | 4 | 7 | R4 |

<a id="m1"></a>

## M1: Lý thuyết quan hệ

**Mã:** `PK-29.M1` · **Giai đoạn:** 3 · **Ước lượng:** 12 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`trace` M1](pk-24-trace.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-29.M1.T1` | fdClosure, khóa, phủ tối thiểu, normalize | 7 |
| `PK-29.M1.T2` | relAlg có bước | 5 |

**Tiêu chí nghiệm thu**

- [ ] Phân rã không mất thông tin trên kiểm thử thuộc tính
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-29-db-sim/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: SQL và kế hoạch truy vấn

**Mã:** `PK-29.M2` · **Giai đoạn:** 3 · **Ước lượng:** 8 ngày công

**Chờ:** [`runner` M3](pk-52-runner.md#m3); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-29.M2.T1` | Adapter explain, cây kế hoạch, bộ dữ liệu mẫu | 8 |

**Tiêu chí nghiệm thu**

- [ ] Đại số quan hệ khớp kết quả SQL
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-29-db-sim/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Chỉ mục và giao dịch

**Mã:** `PK-29.M3` · **Giai đoạn:** 3 · **Ước lượng:** 14 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-29.M3.T1` | BPlusTree | 4 |
| `PK-29.M3.T2` | Khóa hai pha | 3 |
| `PK-29.M3.T3` | MVCC và mức cô lập | 4 |
| `PK-29.M3.T4` | Lịch dị thường và khả tuần tự | 3 |

**Tiêu chí nghiệm thu**

- [ ] Mỗi dị thường có lịch tái hiện
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-29-db-sim/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: WAL và phân tán

**Mã:** `PK-29.M4` · **Giai đoạn:** 4 · **Ước lượng:** 7 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-29.M4.T1` | WAL, phục hồi, sao chép, phân mảnh | 7 |

**Tiêu chí nghiệm thu**

- [ ] Phục hồi đúng sau điểm sập bất kỳ trong mô phỏng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-29-db-sim/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Đại số quan hệ so kết quả SQL tương đương trên engine thật.
- Thuộc tính: phân rã không mất thông tin (kiểm bằng chase và dữ liệu ngẫu nhiên).
- B+ cây: bất biến sau chuỗi chèn xóa ngẫu nhiên.
- Mỗi dị thường cô lập có lịch tái hiện ở mức cho phép và bị chặn ở mức cấm.

## Rủi ro và câu hỏi mở

- Trùng với `dist-sim` ở sao chép và CAP: gói này giữ góc nhìn CSDL, mô phỏng cụm dùng `dist-sim` khi cần.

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
