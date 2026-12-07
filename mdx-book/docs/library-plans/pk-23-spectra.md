# Kế hoạch PK-23 `spectra`

> JCAMP-DX, IR, NMR, MS, UV-Vis, sắc ký, mô hình phổ.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-23-spectra.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 4 công việc |
| Ước lượng | 18 ngày công; khoảng 6 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`numeric`](pk-05-numeric.md), [`chem-core`](pk-21-chem-core.md), [`units`](pk-04-units.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Mô hình, CSV, Beer-Lambert | 3 | 5 | R4 |
| [M2](#m2) | JCAMP và chọn đỉnh | 3 | 6 | R4 |
| [M3](#m3) | Mô phỏng NMR và đồng vị | 3 | 4 | R4 |
| [M4](#m4) | Sắc ký và TLC | 4 | 3 | R4 |

<a id="m1"></a>

## M1: Mô hình, CSV, Beer-Lambert

**Mã:** `PK-23.M1` · **Giai đoạn:** 3 · **Ước lượng:** 5 ngày công

**Chờ:** [`chem-core` M1](pk-21-chem-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`numeric` M2](pk-05-numeric.md#m2), [`units` M1](pk-04-units.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-23.M1.T1` | Spectrum, đọc CSV, beerLambert, calibration | 5 |

**Tiêu chí nghiệm thu**

- [ ] Hồi quy khớp tham chiếu; trục đảo hiển thị đúng thuộc tính
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-23-spectra/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: JCAMP và chọn đỉnh

**Mã:** `PK-23.M2` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-23.M2.T1` | parseJCAMP tập con, pickPeaks, tích phân, bảng IR, NMR | 6 |

**Tiêu chí nghiệm thu**

- [ ] Tệp mẫu mọi dạng nén được hỗ trợ đọc đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-23-spectra/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Mô phỏng NMR và đồng vị

**Mã:** `PK-23.M3` · **Giai đoạn:** 3 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-23.M3.T1` | simulateNMR bậc một có cảnh báo, isotopePattern | 4 |

**Tiêu chí nghiệm thu**

- [ ] Tỉ lệ Pascal và cụm Cl, Br đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-23-spectra/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Sắc ký và TLC

**Mã:** `PK-23.M4` · **Giai đoạn:** 4 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-23.M4.T1` | Mô hình đỉnh sắc ký, TLC | 3 |

**Tiêu chí nghiệm thu**

- [ ] Phổ mô phỏng được gắn nhãn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-23-spectra/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Tệp JCAMP mẫu của từng dạng nén.
- Đỉnh tổng hợp biết trước vị trí và diện tích, có nhiễu hạt giống.
- Tỉ lệ vạch theo tam giác Pascal; cụm đồng vị Cl, Br.
- Hồi quy đường chuẩn đối chiếu `probstats`.

## Rủi ro và câu hỏi mở

- Dạng JCAMP trong thực tế không đồng nhất.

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

Gói này đang giữ 3 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-23-spectra.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
