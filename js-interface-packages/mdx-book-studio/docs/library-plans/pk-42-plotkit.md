# Kế hoạch PK-42 `plotkit`

> Đồ thị 2D, 3D, đường mức, trường vectơ, tô màu miền, phổ, bản đồ nhiệt.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-42-plotkit.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | XL |
| Số mốc, số công việc | 4 mốc, 15 công việc |
| Ước lượng | 74 ngày công; khoảng 24 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md), [`units`](pk-04-units.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Lõi 2D và SVG tĩnh | 1 | 19 | R1, R2a, R2b |
| [M2](#m2) | Tương tác và các loại đường | 1 | 15 | R1, R2a, R2b |
| [M3](#m3) | Trường và dữ liệu | 2 | 26 | R4 |
| [M4](#m4) | WebGL và tô màu miền | 3 | 14 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [3](../03-quyet-dinh-adr.md) | Công nghệ vẽ chính | M1 |
| [4](../03-quyet-dinh-adr.md) | Lõi đồ thị và hình học: tự viết hay bọc | M1 |

<a id="m1"></a>

## M1: Lõi 2D và SVG tĩnh

**Mã:** `PK-42.M1` · **Giai đoạn:** 1 · **Ước lượng:** 19 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`numeric` M2](pk-05-numeric.md#m2), [`units` M1](pk-04-units.md#m1), [`units` M2](pk-04-units.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-42.M1.T1` | Spike ADR 3, 4: hàm gián đoạn, trường vectơ, tô màu miền trên hai ứng viên | 4 |
| `PK-42.M1.T2` | Đặc tả, thang, trục, đường, điểm | 8 |
| `PK-42.M1.T3` | Lấy mẫu thích nghi, xử lý gián đoạn, toSVG ở Node, describePlot | 7 |

**Tiêu chí nghiệm thu**

- [ ] 1/x và tan x không có đoạn nối giả; toSVG khớp bản động
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-42-plotkit/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Tương tác và các loại đường

**Mã:** `PK-42.M2` · **Giai đoạn:** 1 · **Ước lượng:** 15 ngày công

**Chờ:** [`symbolic` M2](pk-07-symbolic.md#m2); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-42.M2.T1` | Pan, zoom, kéo, bàn phím, cảm ứng | 7 |
| `PK-42.M2.T2` | Tham số, cực, ẩn, vùng, biểu thức dạng chuỗi qua AST | 8 |

**Tiêu chí nghiệm thu**

- [ ] axe đạt; không dùng eval
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-42-plotkit/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Trường và dữ liệu

**Mã:** `PK-42.M3` · **Giai đoạn:** 2 · **Ước lượng:** 26 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-42.M3.T1` | Đường mức | 3 |
| `PK-42.M3.T2` | Trường vectơ và đường dòng | 5 |
| `PK-42.M3.T3` | Bản đồ nhiệt và thang màu | 2 |
| `PK-42.M3.T4` | Mặt phẳng pha | 4 |
| `PK-42.M3.T5` | Bộ dựng Canvas | 5 |
| `PK-42.M3.T6` | Đồ thị thống kê và thanh sai số | 4 |
| `PK-42.M3.T7` | Phổ và thang log | 3 |

**Tiêu chí nghiệm thu**

- [ ] Hồi quy hình ảnh ba chủ đề
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-42-plotkit/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: WebGL và tô màu miền

**Mã:** `PK-42.M4` · **Giai đoạn:** 3 · **Ước lượng:** 14 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-42.M4.T1` | Bộ dựng WebGL và đường dự phòng | 6 |
| `PK-42.M4.T2` | domainColor | 4 |
| `PK-42.M4.T3` | Tối ưu kích thước theo entry | 4 |

**Tiêu chí nghiệm thu**

- [ ] Đồ thị cơ bản nằm trong ngân sách widget nhẹ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-42-plotkit/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Hồi quy hình ảnh theo ba chủ đề.
- `1/x`, `tan x`, `sin(1/x)`, hàm sàn: không có đoạn nối giả.
- `toSVG` khớp bản động ở cùng khung nhìn.
- Kéo, zoom bằng bàn phím và cảm ứng; axe.

## Rủi ro và câu hỏi mở

- Cỡ XL và nguy cơ phình kích thước; không bọc đồng thời nhiều thư viện đồ thị.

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

## Component chờ phân công

Gói này đang giữ 3 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-42-plotkit.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
