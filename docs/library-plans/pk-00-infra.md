# Kế hoạch PK-00 `infra`

> Hạ tầng monorepo, CI, phát hành (không phải một thư viện).

[Mục lục kế hoạch](../README.md) · [Hạ tầng monorepo](../02-ha-tang-monorepo.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | Hạ tầng |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 3 mốc, 12 công việc |
| Ước lượng | 13.5 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | Không |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Khung monorepo | 0 | 5.5 | R0, R1, R2a, R2b |
| [M2](#m2) | Chuỗi CI và hàng rào chất lượng | 0 | 4.5 | R0, R1, R2a, R2b |
| [M3](#m3) | Phát hành và đo đạc | 0 | 3.5 | R0, R1, R2a, R2b |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [9](../03-quyet-dinh-adr.md) | Nguồn chính của danh mục | M1 |
| [12](../03-quyet-dinh-adr.md) | Giấy phép thư viện | M3 |
| [13](../03-quyet-dinh-adr.md) | Monorepo; gộp ban đầu | M1 |

<a id="m1"></a>

## M1: Khung monorepo

**Mã:** `PK-00.M1` · **Giai đoạn:** 0 · **Ước lượng:** 5.5 ngày công

**Chờ:** không có mốc ngoài gói.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-00.M1.T1` | Tạo cấu trúc packages/, services/, apps/, content/, data/, examples/, docs/danh-muc/, tools/; đưa năm file danh mục vào catalogue theo ADR 9 và cập nhật liên kết | 1 |
| `PK-00.M1.T2` | Một package.json với exports tự tham chiếu (ADR 13), script build đúng thứ tự phụ thuộc, tsconfig nghiêm ngặt | 1.5 |
| `PK-00.M1.T3` | Mẫu gói chuẩn: ESM, mục exports ở gốc, bản khai phụ thuộc, README, test; gói mẫu kiểm việc import qua tên | 1 |
| `PK-00.M1.T4` | Trình xem MDX tối giản trong apps/playground, component BuildInfo và AcceptanceCase, mẫu file kiểm chứng | 2 |

**Tiêu chí nghiệm thu**

- [x] Tạo một gói mẫu bằng mẫu chuẩn, build và test chạy từ máy sạch bằng một lệnh, trên cả Windows và Linux
- [x] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-00-infra/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [x] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Chuỗi CI và hàng rào chất lượng

**Mã:** `PK-00.M2` · **Giai đoạn:** 0 · **Ước lượng:** 4.5 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** 71 mốc ở các gói khác.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-00.M2.T1` | CI: kiểm tra kiểu, lint, test đơn vị, build, cache | 1.5 |
| `PK-00.M2.T2` | Luật ranh giới lớp bằng dependency-cruiser hoặc eslint-plugin-boundaries, sinh luật từ bảng phụ thuộc | 1.5 |
| `PK-00.M2.T3` | Cấm Math.random trong gói lõi, cấm import services từ packages, cấm entry server trong mã client | 0.5 |
| `PK-00.M2.T4` | Lockfile, quét lỗ hổng, quét giấy phép, Renovate hoặc Dependabot | 1 |

**Tiêu chí nghiệm thu**

- [ ] Một PR cố ý vi phạm ranh giới lớp hoặc thêm phụ thuộc có giấy phép bị cấm làm CI đỏ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-00-infra/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Phát hành và đo đạc

**Mã:** `PK-00.M3` · **Giai đoạn:** 0 · **Ước lượng:** 3.5 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-00.M3.T1` | Một phiên bản chung, quy ước semver, nhật ký thay đổi ghi rõ gói | 0.5 |
| `PK-00.M3.T2` | size-limit theo từng entry, báo cáo kích thước trên PR | 1 |
| `PK-00.M3.T3` | Container cố định phông và trình duyệt cho hồi quy hình ảnh | 1 |
| `PK-00.M3.T4` | Triển khai bản xem trước cho PR (apps/reader, apps/playground) | 1 |

**Tiêu chí nghiệm thu**

- [ ] PR hiển thị chênh lệch kích thước và liên kết xem trước
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-00-infra/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Cổng hoàn thành

Xem mục 7 của [hạ tầng monorepo](../02-ha-tang-monorepo.md#7-kiểm-tra-hoàn-thành-hạ-tầng).
