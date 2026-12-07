# Kế hoạch PK-47 `diagramkit`

> Mermaid, UML, ER, lưu đồ, trạng thái, TikZ thành SVG, giản đồ giao hoán.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-47-diagramkit.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 5 công việc |
| Ước lượng | 16 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Mermaid lúc build | 1 | 6 | R1, R2a, R2b |
| [M2](#m2) | Builder có cấu trúc | 1 | 4 | R2a, R2b |
| [M3](#m3) | TikZ | 2 | 3 | R4 |
| [M4](#m4) | Giản đồ giao hoán và kiến trúc | 3 | 3 | R4 |

<a id="m1"></a>

## M1: Mermaid lúc build

**Mã:** `PK-47.M1` · **Giai đoạn:** 1 · **Ước lượng:** 6 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-47.M1.T1` | Dựng ở build, đệm, làm sạch SVG, tiền tố id | 4 |
| `PK-47.M1.T2` | Chủ đề bằng biến CSS, mô tả bắt buộc | 2 |

**Tiêu chí nghiệm thu**

- [ ] Trang sơ đồ tĩnh không tải JavaScript Mermaid
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-47-diagramkit/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Builder có cấu trúc

**Mã:** `PK-47.M2` · **Giai đoạn:** 1 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-47.M2.T1` | flowchart, state, ER, cây | 4 |

**Tiêu chí nghiệm thu**

- [ ] Builder tự sinh mô tả
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-47-diagramkit/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: TikZ

**Mã:** `PK-47.M3` · **Giai đoạn:** 2 · **Ước lượng:** 3 ngày công

**Chờ:** [`render-service` M1](pk-71-render-service.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-47.M3.T1` | tikz qua RenderBackend, themeSVG | 3 |

**Tiêu chí nghiệm thu**

- [ ] Hai sơ đồ cùng trang không đụng id
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-47-diagramkit/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Giản đồ giao hoán và kiến trúc

**Mã:** `PK-47.M4` · **Giai đoạn:** 3 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-47.M4.T1` | cd, kiến trúc, ascii | 3 |

**Tiêu chí nghiệm thu**

- [ ] Hồi quy hình ảnh đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-47-diagramkit/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Hồi quy hình ảnh ba chủ đề.
- Hai sơ đồ giống nhau trên một trang không đụng id.
- Bộ làm sạch SVG loại script và thuộc tính sự kiện.
- Nâng phiên bản Mermaid phải xem lại toàn bộ ảnh chụp.

## Rủi ro và câu hỏi mở

- Bố cục Mermaid thay đổi theo phiên bản: ghim phiên bản.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Mọi widget có `describe()` và `toStatic()` (khi là widget), điều khiển được bằng bàn phím, tôn trọng giảm chuyển động.
- [ ] Đã đo kích thước, nạp lười phần nặng, nằm trong ngân sách.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Có trang demo trong `playground` và ví dụ MDX (với phần có hiển thị).
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
