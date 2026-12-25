# Kế hoạch PK-44 `scene3d`

> Khối, mặt, thể tích, trường 3D, camera, ảnh tĩnh (three.js).

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-44-scene3d.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 9 công việc |
| Ước lượng | 38 ngày công; khoảng 12 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`geom`](pk-08-geom.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | [`mol-render`](pk-45-mol-render.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Cảnh, khối, mặt | 3 | 18 | R4 |
| [M2](#m2) | Thiết diện và ảnh tĩnh | 3 | 9 | R4 |
| [M3](#m3) | Trường 3D | 3 | 6 | R4 |
| [M4](#m4) | Thể tích | 4 | 5 | R4 |

<a id="m1"></a>

## M1: Cảnh, khối, mặt

**Mã:** `PK-44.M1` · **Giai đoạn:** 3 · **Ước lượng:** 18 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`core` M1](pk-01-core.md#m1), [`geom` M1](pk-08-geom.md#m1), [`infra` M2](pk-00-infra.md#m2).

**Mở khóa:** [`mol-render` M1](pk-45-mol-render.md#m1), [`mol-render` M2](pk-45-mol-render.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-44.M1.T1` | SceneSpec và bộ dựng | 4 |
| `PK-44.M1.T2` | Vòng đời ngữ cảnh WebGL | 3 |
| `PK-44.M1.T3` | Camera và điều khiển bàn phím | 3 |
| `PK-44.M1.T4` | solid, surface, nhãn, chủ đề | 8 |

**Tiêu chí nghiệm thu**

- [ ] Cuộn nhiều lần không rò bộ nhớ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-44-scene3d/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Thiết diện và ảnh tĩnh

**Mã:** `PK-44.M2` · **Giai đoạn:** 3 · **Ước lượng:** 9 ngày công

**Chờ:** [`geom` M4](pk-08-geom.md#m4); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-44.M2.T1` | Thiết diện | 3 |
| `PK-44.M2.T2` | Ảnh chụp cảnh | 2 |
| `PK-44.M2.T3` | Bộ chiếu SVG nét khuất | 4 |

**Tiêu chí nghiệm thu**

- [ ] Mọi cảnh có ảnh tĩnh và đường dự phòng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-44-scene3d/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Trường 3D

**Mã:** `PK-44.M3` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** [`scene3d` M1](pk-44-scene3d.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-44.M3.T1` | vectorField3D, isosurface | 6 |

**Tiêu chí nghiệm thu**

- [ ] Đạt ngân sách tam giác
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-44-scene3d/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Thể tích

**Mã:** `PK-44.M4` · **Giai đoạn:** 4 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-44.M4.T1` | Dựng thể tích | 5 |

**Tiêu chí nghiệm thu**

- [ ] Dự phòng trên thiết bị yếu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-44-scene3d/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Hồi quy hình ảnh với dung sai (khác GPU).
- Vào ra tầm nhìn nhiều lần không rò bộ nhớ, không vượt số ngữ cảnh.
- Đường dự phòng khi không có WebGL.

## Rủi ro và câu hỏi mở

- Chênh lệch thiết bị di động; đặt ngân sách tam giác.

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
