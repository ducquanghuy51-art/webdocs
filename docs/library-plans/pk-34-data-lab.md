# Kế hoạch PK-34 `data-lab`

> CSV, bảng dữ liệu, làm sạch, nhóm, pivot, kiểm tra chất lượng, mô phỏng ETL.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-34-data-lab.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 6 công việc |
| Ước lượng | 34 ngày công; khoảng 11 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`probstats`](pk-06-probstats.md) |
| Gói phụ thuộc cố định vào gói này | [`office-lab`](pk-38-office-lab.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | CSV, bảng, mô tả | 3 | 10 | R4 |
| [M2](#m2) | Biến đổi và khớp thí nghiệm | 3 | 12 | R4 |
| [M3](#m3) | Làm sạch và chất lượng | 3 | 6 | R4 |
| [M4](#m4) | Xử lý lô và dòng | 4 | 6 | R4 |

<a id="m1"></a>

## M1: CSV, bảng, mô tả

**Mã:** `PK-34.M1` · **Giai đoạn:** 3 · **Ước lượng:** 10 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`probstats` M1](pk-06-probstats.md#m1).

**Mở khóa:** [`office-lab` M1](pk-38-office-lab.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-34.M1.T1` | readCSV kiểu Việt Nam, Table, suy kiểu | 7 |
| `PK-34.M1.T2` | Mô tả, chống chèn công thức khi xuất | 3 |

**Tiêu chí nghiệm thu**

- [ ] Bộ CSV khó đọc đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-34-data-lab/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Biến đổi và khớp thí nghiệm

**Mã:** `PK-34.M2` · **Giai đoạn:** 3 · **Ước lượng:** 12 ngày công

**Chờ:** [`probstats` M2](pk-06-probstats.md#m2); và M1 của gói này.

**Mở khóa:** [`office-lab` M1](pk-38-office-lab.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-34.M2.T1` | groupBy, join, pivot | 6 |
| `PK-34.M2.T2` | fitCurve có trọng số, ngân sách sai số | 6 |

**Tiêu chí nghiệm thu**

- [ ] Khớp hồi quy của probstats
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-34-data-lab/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Làm sạch và chất lượng

**Mã:** `PK-34.M3` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-34.M3.T1` | clean có nhật ký, checkQuality, chart spec | 6 |

**Tiêu chí nghiệm thu**

- [ ] Mỗi bước làm sạch truy vết được
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-34-data-lab/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Xử lý lô và dòng

**Mã:** `PK-34.M4` · **Giai đoạn:** 4 · **Ước lượng:** 6 ngày công

**Chờ:** [`trace` M1](pk-24-trace.md#m1); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-34.M4.T1` | mapReduce, cửa sổ, ETL | 6 |

**Tiêu chí nghiệm thu**

- [ ] Kết quả không phụ thuộc số worker
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-34-data-lab/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- CSV khó: dấu ngoặc kép, xuống dòng trong ô, BOM, mã hóa.
- Nhóm, nối so cài đặt ngây thơ.
- Khớp tuyến tính so `probstats.regress`.
- MapReduce cho kết quả không phụ thuộc số worker.

## Rủi ro và câu hỏi mở

- `probstats` là phụ thuộc chính cho thống kê; tránh viết lại.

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

Gói này đang giữ 14 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-34-data-lab.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
