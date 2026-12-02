# Kế hoạch PK-43 `geoboard`

> Bảng hình học động: kéo điểm, ràng buộc, quỹ tích, xuất SVG.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-43-geoboard.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 9 công việc |
| Ước lượng | 37 ngày công; khoảng 12 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`geom`](pk-08-geom.md), [`core`](pk-01-core.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Hiển thị và kéo | 2 | 15 | R4 |
| [M2](#m2) | DSL, đo, phát lại | 2 | 9 | R4 |
| [M3](#m3) | Quỹ tích và chế độ dựng | 3 | 8 | R4 |
| [M4](#m4) | Chấm phép dựng | 4 | 5 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [4](../03-quyet-dinh-adr.md) | Lõi đồ thị và hình học: tự viết hay bọc | M1 |

<a id="m1"></a>

## M1: Hiển thị và kéo

**Mã:** `PK-43.M1` · **Giai đoạn:** 2 · **Ước lượng:** 15 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`core` M1](pk-01-core.md#m1), [`geom` M1](pk-08-geom.md#m1), [`infra` M2](pk-00-infra.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-43.M1.T1` | Nguyên mẫu ổn định khi kéo trên bộ hình suy biến | 5 |
| `PK-43.M1.T2` | Dựng SVG và khung nhìn | 4 |
| `PK-43.M1.T3` | Kéo và bắt điểm | 3 |
| `PK-43.M1.T4` | Bàn phím, cảm ứng, thông báo | 3 |

**Tiêu chí nghiệm thu**

- [ ] Điện thoại tầm trung kéo mượt; không nhảy điểm
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-43-geoboard/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: DSL, đo, phát lại

**Mã:** `PK-43.M2` · **Giai đoạn:** 2 · **Ước lượng:** 9 ngày công

**Chờ:** [`geom` M2](pk-08-geom.md#m2); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-43.M2.T1` | DSL và lỗi có vị trí | 4 |
| `PK-43.M2.T2` | Đo và nhãn | 3 |
| `PK-43.M2.T3` | Phát lại phép dựng | 2 |

**Tiêu chí nghiệm thu**

- [ ] Lỗi DSL chỉ đúng dòng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-43-geoboard/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Quỹ tích và chế độ dựng

**Mã:** `PK-43.M3` · **Giai đoạn:** 3 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-43.M3.T1` | locus, công cụ dựng, describe | 8 |

**Tiêu chí nghiệm thu**

- [ ] Quỹ tích kinh điển đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-43-geoboard/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Chấm phép dựng

**Mã:** `PK-43.M4` · **Giai đoạn:** 4 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-43.M4.T1` | checkConstruction nhiều cấu hình | 5 |

**Tiêu chí nghiệm thu**

- [ ] Lời giải trùng hợp ngẫu nhiên bị từ chối
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-43-geoboard/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Kéo theo quỹ đạo qua ca suy biến không sập, không nhảy điểm.
- Quỹ tích của ví dụ kinh điển khớp đường lý thuyết.
- Hồi quy hình ảnh; kiểm thử bàn phím và cảm ứng.

## Rủi ro và câu hỏi mở

- Rủi ro kỹ thuật cao: dành thời gian cho nguyên mẫu trước khi viết chương phụ thuộc.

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
