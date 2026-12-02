# Kế hoạch PK-66 `testkit`

> Kiểm thử số học, thuộc tính, vệt xác định, hình ảnh, tiếp cận, hộp cát, hiệu năng.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-66-testkit.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L5 |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 5 công việc |
| Ước lượng | 17 ngày công; khoảng 6 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Kiểm thử cơ bản và hợp đồng | 0 | 7 | R0, R1, R2a, R2b |
| [M2](#m2) | Thuộc tính và mã mẫu | 0 | 3 | R0, R1, R2a, R2b |
| [M3](#m3) | Rò rỉ và hiệu năng | 1 | 3 | R2a, R2b |
| [M4](#m4) | Mô phỏng, vệt, hộp cát | 2 | 4 | R4 |

<a id="m1"></a>

## M1: Kiểm thử cơ bản và hợp đồng

**Mã:** `PK-66.M1` · **Giai đoạn:** 0 · **Ước lượng:** 7 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`core` M3](pk-01-core.md#m3), [`infra` M2](pk-00-infra.md#m2).

**Mở khóa:** [`devtools` M1](pk-67-devtools.md#m1), [`playground` M1](pk-68-playground.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-66.M1.T1` | expectClose, widgetContractSuite | 3 |
| `PK-66.M1.T2` | a11yAudit, keyboard, ảnh chụp theo chủ đề | 4 |

**Tiêu chí nghiệm thu**

- [ ] Widget cố ý sai bị bắt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-66-testkit/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Thuộc tính và mã mẫu

**Mã:** `PK-66.M2` · **Giai đoạn:** 0 · **Ước lượng:** 3 ngày công

**Chờ:** [`core` M2](pk-01-core.md#m2); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-66.M2.T1` | propertyTest, arbitraries, snippetsPass | 3 |

**Tiêu chí nghiệm thu**

- [ ] Lỗi in hạt giống và ca thu nhỏ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-66-testkit/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Rò rỉ và hiệu năng

**Mã:** `PK-66.M3` · **Giai đoạn:** 1 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-66.M3.T1` | leakScan, size, timing | 3 |

**Tiêu chí nghiệm thu**

- [ ] Chuỗi mồi cố ý bị phát hiện
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-66-testkit/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Mô phỏng, vệt, hộp cát

**Mã:** `PK-66.M4` · **Giai đoạn:** 2 · **Ước lượng:** 4 ngày công

**Chờ:** [`core` M4](pk-01-core.md#m4); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-66.M4.T1` | conservationSuite, traceDeterminism, sandboxEscapeSuite | 4 |

**Tiêu chí nghiệm thu**

- [ ] Bộ kiểm bắt được hiện thực cố ý sai
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-66-testkit/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Kiểm thử chính testkit bằng hiện thực cố ý sai: mỗi bộ phải bắt được.

## Rủi ro và câu hỏi mở

- Kiểm thử hình ảnh chập chờn làm người ta bỏ qua cảnh báo; giữ số ảnh có chọn lọc.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
