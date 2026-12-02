# Kế hoạch PK-16 `phys-waves-optics`

> Sóng, âm, quang hình, quang sóng, phân cực.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-16-phys-waves-optics.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 7 công việc |
| Ước lượng | 41 ngày công; khoảng 13 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`sim-core`](pk-14-sim-core.md), [`numeric`](pk-05-numeric.md), [`geom`](pk-08-geom.md), [`units`](pk-04-units.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Sóng 1D và thấu kính | 3 | 14 | R4 |
| [M2](#m2) | Giao thoa, nhiễu xạ, Doppler | 3 | 11 | R4 |
| [M3](#m3) | Ripple tank và bàn quang học | 3 | 8 | R4 |
| [M4](#m4) | Quang học nâng cao | 4 | 8 | R4 |

<a id="m1"></a>

## M1: Sóng 1D và thấu kính

**Mã:** `PK-16.M1` · **Giai đoạn:** 3 · **Ước lượng:** 14 ngày công

**Chờ:** [`geom` M1](pk-08-geom.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`sim-core` M1](pk-14-sim-core.md#m1), [`sim-core` M2](pk-14-sim-core.md#m2), [`units` M1](pk-04-units.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-16.M1.T1` | travelingWave, chồng chất, sóng dừng, wave1D kiểm CFL | 7 |
| `PK-16.M1.T2` | thinLens, rayTrace2D, phản xạ toàn phần, quy ước dấu | 7 |

**Tiêu chí nghiệm thu**

- [ ] Công thức thấu kính và sóng dừng khớp
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-16-phys-waves-optics/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Giao thoa, nhiễu xạ, Doppler

**Mã:** `PK-16.M2` · **Giai đoạn:** 3 · **Ước lượng:** 11 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-16.M2.T1` | doubleSlit, grating, thinFilm, miền hợp lệ | 6 |
| `PK-16.M2.T2` | Doppler, nón Mach, tán sắc, phân cực Jones | 5 |

**Tiêu chí nghiệm thu**

- [ ] Vị trí cực trị khớp công thức
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-16-phys-waves-optics/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Ripple tank và bàn quang học

**Mã:** `PK-16.M3` · **Giai đoạn:** 3 · **Ước lượng:** 8 ngày công

**Chờ:** [`sim-core` M4](pk-14-sim-core.md#m4); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-16.M3.T1` | rippleTank trong Worker | 4 |
| `PK-16.M3.T2` | Bàn quang học nhiều phần tử, ma trận ABCD | 4 |

**Tiêu chí nghiệm thu**

- [ ] Hội tụ khi mịn lưới
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-16-phys-waves-optics/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Quang học nâng cao

**Mã:** `PK-16.M4` · **Giai đoạn:** 4 · **Ước lượng:** 8 ngày công

**Chờ:** [`numeric` M4](pk-05-numeric.md#m4); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-16.M4.T1` | Fourier optics, holography, chùm Gauss | 8 |

**Tiêu chí nghiệm thu**

- [ ] Đối chiếu nghiệm giải tích
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-16-phys-waves-optics/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Vị trí cực đại, cực tiểu giao thoa và cách tử so công thức.
- Snell và góc tới hạn; tính thuận nghịch của tia.
- Tần số sóng dừng trên dây hai đầu cố định.
- Cường độ Malus qua kính phân cực.
- Hội tụ của sơ đồ sai phân khi mịn lưới.

## Rủi ro và câu hỏi mở

- Cảnh quang học tổng quát dễ gặp ca suy biến tại đỉnh lăng kính, mép thấu kính.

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
