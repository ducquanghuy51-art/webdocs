# Kế hoạch PK-59 `manifest`

> Bản kê component, ánh xạ mã danh mục với hiện thực, sinh tài liệu và bảng theo dõi.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-59-manifest.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L3 |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 3 mốc, 4 công việc |
| Ước lượng | 13 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md) |
| Gói phụ thuộc cố định vào gói này | [`devtools`](pk-67-devtools.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Bản kê và độ phủ | 0 | 8 | R0, R1, R2a, R2b |
| [M2](#m2) | Sinh tài liệu và theo dõi | 0 | 3 | R0, R1, R2a, R2b |
| [M3](#m3) | Nhất quán | 1 | 2 | R2a, R2b |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [9](../03-quyet-dinh-adr.md) | Nguồn chính của danh mục | M1 |

<a id="m1"></a>

## M1: Bản kê và độ phủ

**Mã:** `PK-59.M1` · **Giai đoạn:** 0 · **Ước lượng:** 8 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`schema` M1](pk-02-schema.md#m1).

**Mở khóa:** [`devtools` M1](pk-67-devtools.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-59.M1.T1` | ADR 9, defineComponent, collectManifests | 3 |
| `PK-59.M1.T2` | Đọc bảng md bốn danh mục, cấp mã cho danh mục chung, coverageReport | 5 |

**Tiêu chí nghiệm thu**

- [ ] Đọc đủ mọi mã; dòng lạ được báo
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-59-manifest/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Sinh tài liệu và theo dõi

**Mã:** `PK-59.M2` · **Giai đoạn:** 0 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`devtools` M2](pk-67-devtools.md#m2), [`playground` M1](pk-68-playground.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-59.M2.T1` | trackerCSV, generateDocs | 3 |

**Tiêu chí nghiệm thu**

- [ ] Bảng theo dõi sinh tự động
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-59-manifest/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Nhất quán

**Mã:** `PK-59.M3` · **Giai đoạn:** 1 · **Ước lượng:** 2 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-59.M3.T1` | checkConsistency | 2 |

**Tiêu chí nghiệm thu**

- [ ] Component published thiếu a11y làm CI đỏ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-59-manifest/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Đọc đủ năm file hiện tại; số mục đọc được khớp số đếm tham chiếu.
- Phát hiện mã trùng, mã nhảy cóc ngoài chủ ý (chỉ cảnh báo vì danh mục để trống dải mã).
- Ảnh chụp tài liệu và CSV.

## Rủi ro và câu hỏi mở

- Sửa tay bảng md dễ làm hỏng định dạng: lint danh mục trong CI.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Có trang demo trong `playground` và ví dụ MDX (với phần có hiển thị).
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
