# Kế hoạch PK-22 `chem-structure`

> SMILES, molfile, InChI, nhóm chức, CIP, đồng phân, VSEPR, CIF.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-22-chem-structure.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 9 công việc |
| Ước lượng | 41 ngày công; khoảng 13 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`chem-core`](pk-21-chem-core.md), [`geom`](pk-08-geom.md) |
| Gói phụ thuộc cố định vào gói này | [`mol-render`](pk-45-mol-render.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Backend và so cấu trúc | 3 | 14 | R4 |
| [M2](#m2) | Nhóm chức và VSEPR | 3 | 8 | R4 |
| [M3](#m3) | Lập thể và đồng phân | 3 | 14 | R4 |
| [M4](#m4) | Tinh thể | 4 | 5 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [23](../03-quyet-dinh-adr.md) | Backend hóa tin học | M1 |

<a id="m1"></a>

## M1: Backend và so cấu trúc

**Mã:** `PK-22.M1` · **Giai đoạn:** 3 · **Ước lượng:** 14 ngày công

**Chờ:** [`chem-core` M1](pk-21-chem-core.md#m1), [`geom` M1](pk-08-geom.md#m1), [`infra` M2](pk-00-infra.md#m2).

**Mở khóa:** [`mol-render` M1](pk-45-mol-render.md#m1), [`editorkit` M4](pk-50-editorkit.md#m4), [`assess` M4](pk-57-assess.md#m4).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-22.M1.T1` | Spike RDKit.js và OpenChemLib: InChI, kích thước, giấy phép | 4 |
| `PK-22.M1.T2` | Kiểu Molecule và giao diện ChemBackend | 3 |
| `PK-22.M1.T3` | Nạp WASM trong Worker, tự host | 3 |
| `PK-22.M1.T4` | parseSMILES, validateValence, sameStructure | 4 |

**Tiêu chí nghiệm thu**

- [ ] Nhiều cách viết một chất cho cùng khóa; WASM chỉ tải khi cần
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-22-chem-structure/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Nhóm chức và VSEPR

**Mã:** `PK-22.M2` · **Giai đoạn:** 3 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-22.M2.T1` | functionalGroups, match | 5 |
| `PK-22.M2.T2` | vsepr kèm caveat | 3 |

**Tiêu chí nghiệm thu**

- [ ] Bộ ca chuyên gia xác nhận đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-22-chem-structure/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Lập thể và đồng phân

**Mã:** `PK-22.M3` · **Giai đoạn:** 3 · **Ước lượng:** 14 ngày công

**Chờ:** [`geom` M1](pk-08-geom.md#m1); và M2 của gói này.

**Mở khóa:** [`mol-render` M3](pk-45-mol-render.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-22.M3.T1` | chirality, chính sách tautomer và muối | 6 |
| `PK-22.M3.T2` | enumerateIsomers có giới hạn | 8 |

**Tiêu chí nghiệm thu**

- [ ] Số đồng phân ankan nhỏ đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-22-chem-structure/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Tinh thể

**Mã:** `PK-22.M4` · **Giai đoạn:** 4 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

**Mở khóa:** [`mol-render` M4](pk-45-mol-render.md#m4).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-22.M4.T1` | parseCIF, ô mạng | 5 |

**Tiêu chí nghiệm thu**

- [ ] Đọc đúng bộ CIF mẫu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-22-chem-structure/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Khứ hồi SMILES chuẩn tắc; nhiều cách viết của một chất cho cùng khóa.
- Bộ ca CIP chuẩn đã được chuyên gia xác nhận.
- Số đồng phân cấu tạo của ankan nhỏ so giá trị đã biết.
- Cùng bộ kiểm thử chạy trên mọi backend.

## Rủi ro và câu hỏi mở

- Kích thước WASM và khác biệt hành vi giữa thư viện.
- Giấy phép của backend phải được xác nhận trước khi chọn.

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

Gói này đang giữ 31 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-22-chem-structure.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
