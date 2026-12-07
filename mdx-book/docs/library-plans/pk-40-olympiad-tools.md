# Kế hoạch PK-40 `olympiad-tools`

> Kiểm tra bất đẳng thức bằng số, SOS, pqr, phương trình hàm, ngân sách phức tạp, khung chấm.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-40-olympiad-tools.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 4 công việc |
| Ước lượng | 16 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md), [`symbolic`](pk-07-symbolic.md), [`discrete`](pk-11-discrete.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Bất đẳng thức và LTE | 4 | 5 | R4 |
| [M2](#m2) | Công cụ lập trình thi đấu | 4 | 4 | R4 |
| [M3](#m3) | pqr và SOS | 4 | 4 | R4 |
| [M4](#m4) | Phương trình hàm | 4 | 3 | R4 |

<a id="m1"></a>

## M1: Bất đẳng thức và LTE

**Mã:** `PK-40.M1` · **Giai đoạn:** 4 · **Ước lượng:** 5 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`discrete` M1](pk-11-discrete.md#m1), [`discrete` M2](pk-11-discrete.md#m2), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`numeric` M2](pk-05-numeric.md#m2), [`symbolic` M1](pk-07-symbolic.md#m1), [`symbolic` M3](pk-07-symbolic.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-40.M1.T1` | checkInequality lấy mẫu có trọng tâm, lte | 5 |

**Tiêu chí nghiệm thu**

- [ ] Không bao giờ gắn nhãn chứng minh cho kiểm tra số
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-40-olympiad-tools/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Công cụ lập trình thi đấu

**Mã:** `PK-40.M2` · **Giai đoạn:** 4 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-40.M2.T1` | complexityBudget, mẫu bài, stress qua CodeExecutor | 4 |

**Tiêu chí nghiệm thu**

- [ ] stress phát hiện lời giải sai trong fixture
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-40-olympiad-tools/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: pqr và SOS

**Mã:** `PK-40.M3` · **Giai đoạn:** 4 · **Ước lượng:** 4 ngày công

**Chờ:** [`olympiad-tools` M1](pk-40-olympiad-tools.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-40.M3.T1` | pqrReduce, sosCertificate, verifySos chính xác | 4 |

**Tiêu chí nghiệm thu**

- [ ] Chứng chỉ khai triển ngược khớp
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-40-olympiad-tools/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Phương trình hàm

**Mã:** `PK-40.M4` · **Giai đoạn:** 4 · **Ước lượng:** 3 ngày công

**Chờ:** [`olympiad-tools` M1](pk-40-olympiad-tools.md#m1); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-40.M4.T1` | substitutionTree, Vieta jumping | 3 |

**Tiêu chí nghiệm thu**

- [ ] Ví dụ mẫu tái hiện được
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-40-olympiad-tools/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bất đẳng thức đúng không sinh phản ví dụ (kiểm tra ngưỡng sai số); bất đẳng thức sai đã biết bị bắt.
- Chứng chỉ SOS khai triển ngược khớp đa thức.
- LTE so tính trực tiếp bằng BigInt với n nhỏ.
- `stress` phát hiện lời giải cài sai trong fixture.

## Rủi ro và câu hỏi mở

- Tìm chứng chỉ SOS tổng quát là bài khó; bản đầu chỉ hỗ trợ dạng ansatz cố định và kiểm chứng.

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

Gói này đang giữ 1 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-40-olympiad-tools.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
