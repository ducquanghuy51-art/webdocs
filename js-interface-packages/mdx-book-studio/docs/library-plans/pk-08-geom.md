# Kế hoạch PK-08 `geom`

> Hình học 2D, 3D, dựng hình, ràng buộc, bao lồi, Voronoi, phi Euclid.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-08-geom.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 8 công việc |
| Ước lượng | 46 ngày công; khoảng 15 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md) |
| Gói phụ thuộc cố định vào gói này | [`phys-waves-optics`](pk-16-phys-waves-optics.md), [`chem-structure`](pk-22-chem-structure.md), [`algo-lib`](pk-25-algo-lib.md), [`gfx-lab`](pk-35-gfx-lab.md), [`geoboard`](pk-43-geoboard.md), [`scene3d`](pk-44-scene3d.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Nguyên thủy 2D và đồ thị phép dựng | 2 | 14 | R2b |
| [M2](#m2) | Biến đổi và tâm tam giác | 2 | 9 | R4 |
| [M3](#m3) | Hình học tính toán và ràng buộc | 3 | 11 | R4 |
| [M4](#m4) | 3D và phi Euclid | 3 | 12 | R4 |

<a id="m1"></a>

## M1: Nguyên thủy 2D và đồ thị phép dựng

**Mã:** `PK-08.M1` · **Giai đoạn:** 2 · **Ước lượng:** 14 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`numeric` M2](pk-05-numeric.md#m2).

**Mở khóa:** [`phys-waves-optics` M1](pk-16-phys-waves-optics.md#m1), [`chem-structure` M1](pk-22-chem-structure.md#m1), [`chem-structure` M3](pk-22-chem-structure.md#m3), [`algo-lib` M1](pk-25-algo-lib.md#m1), [`gfx-lab` M1](pk-35-gfx-lab.md#m1), [`geoboard` M1](pk-43-geoboard.md#m1), [`scene3d` M1](pk-44-scene3d.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-08.M1.T1` | Vị từ chính xác, điểm, đường, đường tròn, giao | 6 |
| `PK-08.M1.T2` | Construction, tính tăng dần, lan truyền suy biến, nhãn nhánh nghiệm | 8 |

**Tiêu chí nghiệm thu**

- [ ] Kéo liên tục trên bộ hình thử không có bước nhảy hay sập
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-08-geom/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Biến đổi và tâm tam giác

**Mã:** `PK-08.M2` · **Giai đoạn:** 2 · **Ước lượng:** 9 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`geoboard` M2](pk-43-geoboard.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-08.M2.T1` | Dời hình, vị tự, nghịch đảo, conic | 5 |
| `PK-08.M2.T2` | Tâm tam giác, checkIncidence nhiều cấu hình | 4 |

**Tiêu chí nghiệm thu**

- [ ] Định lý kinh điển đúng trên cấu hình ngẫu nhiên
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-08-geom/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Hình học tính toán và ràng buộc

**Mã:** `PK-08.M3` · **Giai đoạn:** 3 · **Ước lượng:** 11 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

**Mở khóa:** [`algo-lib` M3](pk-25-algo-lib.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-08.M3.T1` | Bao lồi, Delaunay, Voronoi | 5 |
| `PK-08.M3.T2` | solveConstraints Newton giảm chấn | 6 |

**Tiêu chí nghiệm thu**

- [ ] Khớp vét cạn với n nhỏ, gồm dữ liệu thẳng hàng và đồng viên
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-08-geom/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: 3D và phi Euclid

**Mã:** `PK-08.M4` · **Giai đoạn:** 3 · **Ước lượng:** 12 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

**Mở khóa:** [`scene3d` M2](pk-44-scene3d.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-08.M4.T1` | Đa diện, thiết diện | 6 |
| `PK-08.M4.T2` | Hình học cầu, đĩa hypebol, xạ ảnh | 6 |

**Tiêu chí nghiệm thu**

- [ ] Thiết diện các khối chuẩn đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-08-geom/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Định lý kinh điển làm bất biến (Euler, chín điểm, Pascal, Menelaus) trên cấu hình ngẫu nhiên.
- Nghịch đảo hai lần là đồng nhất.
- Bao lồi và Delaunay so vét cạn với n nhỏ; dữ liệu trùng điểm, thẳng hàng, đồng viên.
- Kéo liên tục: quỹ đạo điểm phụ thuộc không có bước nhảy.

## Rủi ro và câu hỏi mở

- Ổn định khi kéo và ca suy biến là rủi ro lớn nhất. Làm bộ hình thử nghiệm từ sớm.
- Câu hỏi mở: dùng JSXGraph làm engine hay tự viết (ADR 4)?

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Nội dung dạy học (dữ liệu, mô hình, quy ước) đã được người có chuyên môn rà soát.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
