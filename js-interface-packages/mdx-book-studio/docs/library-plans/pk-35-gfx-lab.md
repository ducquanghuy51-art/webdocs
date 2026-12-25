# Kế hoạch PK-35 `gfx-lab`

> Rasterize, biến đổi, ánh sáng, ray tracing đồ chơi, nhiễu, bộ lọc ảnh, Bézier, game.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-35-gfx-lab.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 12 công việc |
| Ước lượng | 38 ngày công; khoảng 12 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md), [`geom`](pk-08-geom.md), [`algo-lib`](pk-25-algo-lib.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Raster và biến đổi 2D | 4 | 10 | R4 |
| [M2](#m2) | Camera và chiếu sáng | 4 | 9 | R4 |
| [M3](#m3) | Ảnh, đường cong, va chạm | 4 | 9 | R4 |
| [M4](#m4) | Ray tracing, nhiễu, game | 4 | 10 | R4 |

<a id="m1"></a>

## M1: Raster và biến đổi 2D

**Mã:** `PK-35.M1` · **Giai đoạn:** 4 · **Ước lượng:** 10 ngày công

**Chờ:** [`algo-lib` M1](pk-25-algo-lib.md#m1), [`core` M1](pk-01-core.md#m1), [`geom` M1](pk-08-geom.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-35.M1.T1` | Raster và vẽ đường | 3 |
| `PK-35.M1.T2` | Tô tam giác | 4 |
| `PK-35.M1.T3` | Ma trận 2D và quy ước tọa độ | 3 |

**Tiêu chí nghiệm thu**

- [ ] Tam giác kề nhau không hở, không tô trùng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-35-gfx-lab/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Camera và chiếu sáng

**Mã:** `PK-35.M2` · **Giai đoạn:** 4 · **Ước lượng:** 9 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-35.M2.T1` | mat4, quaternion, phép chiếu | 4 |
| `PK-35.M2.T2` | Phong | 2 |
| `PK-35.M2.T3` | Z-buffer | 3 |

**Tiêu chí nghiệm thu**

- [ ] Ảnh vàng đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-35-gfx-lab/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Ảnh, đường cong, va chạm

**Mã:** `PK-35.M3` · **Giai đoạn:** 4 · **Ước lượng:** 9 ngày công

**Chờ:** [`gfx-lab` M1](pk-35-gfx-lab.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-35.M3.T1` | Lọc ảnh, DCT, dither | 4 |
| `PK-35.M3.T2` | Bézier | 2 |
| `PK-35.M3.T3` | Va chạm AABB và SAT | 3 |

**Tiêu chí nghiệm thu**

- [ ] DCT khứ hồi
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-35-gfx-lab/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Ray tracing, nhiễu, game

**Mã:** `PK-35.M4` · **Giai đoạn:** 4 · **Ước lượng:** 10 ngày công

**Chờ:** [`gfx-lab` M2](pk-35-gfx-lab.md#m2); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-35.M4.T1` | Ray tracing đồ chơi | 4 |
| `PK-35.M4.T2` | Nhiễu, hạt, fractal | 3 |
| `PK-35.M4.T3` | Tìm đường | 3 |

**Tiêu chí nghiệm thu**

- [ ] Hiển thị tăng dần trong Worker
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-35-gfx-lab/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Ảnh vàng cho raster, bộ lọc.
- Hai tam giác chung cạnh không hở, không tô trùng.
- Ma trận: hợp thành và nghịch đảo.
- DCT rồi IDCT trả ảnh gốc trong sai số; đầu mút Bézier.

## Rủi ro và câu hỏi mở

- Phạm vi rộng, ít dùng chung: làm theo chương.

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

Gói này đang giữ 2 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-35-gfx-lab.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
