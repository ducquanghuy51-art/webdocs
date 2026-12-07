# Kế hoạch PK-20 `chem-data`

> Nguyên tố, đồng vị, hợp chất, GHS, bảng thế điện cực, năng lượng liên kết, độ tan.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-20-chem-data.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 7 công việc |
| Ước lượng | 38 ngày công; khoảng 12 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md) |
| Gói phụ thuộc cố định vào gói này | [`chem-core`](pk-21-chem-core.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Nguyên tố và hợp chất đầu tiên | 2 | 12 | R4 |
| [M2](#m2) | Dung dịch và điện hóa | 2 | 7 | R4 |
| [M3](#m3) | Nhiệt động, liên kết, an toàn | 3 | 11 | R4 |
| [M4](#m4) | Phổ mẫu, đồng vị, mở rộng | 3 | 8 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [20](../03-quyet-dinh-adr.md) | Cập nhật dữ liệu khoa học | M1 |

<a id="m1"></a>

## M1: Nguyên tố và hợp chất đầu tiên

**Mã:** `PK-20.M1` · **Giai đoạn:** 2 · **Ước lượng:** 12 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`schema` M1](pk-02-schema.md#m1), [`schema` M4](pk-02-schema.md#m4).

**Mở khóa:** [`chem-core` M1](pk-21-chem-core.md#m1), [`registry` M4](pk-55-registry.md#m4).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-20.M1.T1` | Chọn nguồn và xác nhận giấy phép từng nguồn | 3 |
| `PK-20.M1.T2` | Dữ liệu nguyên tố, script YAML sang JSON, API Datum | 6 |
| `PK-20.M1.T3` | Vài chục hợp chất của chương đầu, verify | 3 |

**Tiêu chí nghiệm thu**

- [ ] Mọi giá trị có nguồn và ngày; CI từ chối bản ghi thiếu nguồn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-20-chem-data/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Dung dịch và điện hóa

**Mã:** `PK-20.M2` · **Giai đoạn:** 2 · **Ước lượng:** 7 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`chem-core` M2](pk-21-chem-core.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-20.M2.T1` | Bảng tan, Ka, thế điện cực chuẩn | 7 |

**Tiêu chí nghiệm thu**

- [ ] Người thứ hai duyệt từng bảng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-20-chem-data/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Nhiệt động, liên kết, an toàn

**Mã:** `PK-20.M3` · **Giai đoạn:** 3 · **Ước lượng:** 11 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

**Mở khóa:** [`chem-core` M4](pk-21-chem-core.md#m4).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-20.M3.T1` | Enthalpy tạo thành, năng lượng liên kết | 6 |
| `PK-20.M3.T2` | GHS có nguồn, lời nhắc đối chiếu phiếu an toàn | 5 |

**Tiêu chí nghiệm thu**

- [ ] Rà soát chuyên môn dữ liệu an toàn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-20-chem-data/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Phổ mẫu, đồng vị, mở rộng

**Mã:** `PK-20.M4` · **Giai đoạn:** 3 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-20.M4.T1` | Phổ mẫu có giấy phép, đồng vị, chia chunk | 8 |

**Tiêu chí nghiệm thu**

- [ ] Khối lượng mol suy từ công thức khớp bản ghi
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-20-chem-data/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Lược đồ cho mọi tệp; không trùng id.
- Nhất quán: khối lượng mol suy từ công thức khớp khối lượng ghi; SMILES (khi có `chem-structure`) khớp công thức.
- Cấu hình electron có tổng bằng Z, có danh sách ngoại lệ tường minh.
- Cân bằng điện tích và nguyên tố cho mọi bán phản ứng.
- Mọi bản ghi có nguồn (kiểm tra bắt buộc trong CI).

## Rủi ro và câu hỏi mở

- Giấy phép dữ liệu và sai số nhập liệu là hai rủi ro lớn nhất.
- Công đoạn rà soát chuyên môn tốn thời gian hơn viết mã.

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

Gói này đang giữ 75 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-20-chem-data.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
