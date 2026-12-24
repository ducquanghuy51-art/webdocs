# Kế hoạch PK-26 `cpu-sim`

> CPU đồ chơi, assembly, đường ống, bộ nhớ đệm, bộ nhớ ảo.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-26-cpu-sim.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 9 công việc |
| Ước lượng | 35 ngày công; khoảng 11 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`trace`](pk-24-trace.md), [`logic`](pk-12-logic.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Biểu diễn số, assembler, đơn chu kỳ | 3 | 14 | R4 |
| [M2](#m2) | Đường ống | 3 | 9 | R4 |
| [M3](#m3) | Bộ nhớ đệm | 3 | 5 | R4 |
| [M4](#m4) | Bộ nhớ ảo và dự đoán rẽ nhánh | 4 | 7 | R4 |

<a id="m1"></a>

## M1: Biểu diễn số, assembler, đơn chu kỳ

**Mã:** `PK-26.M1` · **Giai đoạn:** 3 · **Ước lượng:** 14 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`logic` M1](pk-12-logic.md#m1), [`logic` M2](pk-12-logic.md#m2), [`trace` M1](pk-24-trace.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-26.M1.T1` | bits, IEEE 754 | 4 |
| `PK-26.M1.T2` | Bảng ISA, mã hóa và giải mã | 3 |
| `PK-26.M1.T3` | Assembler có chẩn đoán | 4 |
| `PK-26.M1.T4` | ToyCPU đơn chu kỳ | 3 |

**Tiêu chí nghiệm thu**

- [ ] Mã hóa và giải mã khứ hồi mọi lệnh
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-26-cpu-sim/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Đường ống

**Mã:** `PK-26.M2` · **Giai đoạn:** 3 · **Ước lượng:** 9 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-26.M2.T1` | Đường ống năm tầng | 4 |
| `PK-26.M2.T2` | Xung đột và forwarding | 3 |
| `PK-26.M2.T3` | Sơ đồ và thống kê | 2 |

**Tiêu chí nghiệm thu**

- [ ] Trạng thái cuối khớp đơn chu kỳ trên chương trình ngẫu nhiên
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-26-cpu-sim/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Bộ nhớ đệm

**Mã:** `PK-26.M3` · **Giai đoạn:** 3 · **Ước lượng:** 5 ngày công

**Chờ:** [`cpu-sim` M1](pk-26-cpu-sim.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-26.M3.T1` | Cache cấu hình được, thống kê | 5 |

**Tiêu chí nghiệm thu**

- [ ] Khớp mô hình tham chiếu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-26-cpu-sim/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Bộ nhớ ảo và dự đoán rẽ nhánh

**Mã:** `PK-26.M4` · **Giai đoạn:** 4 · **Ước lượng:** 7 ngày công

**Chờ:** [`cpu-sim` M2](pk-26-cpu-sim.md#m2); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-26.M4.T1` | TLB, PageTable, predictor, bố cục struct | 7 |

**Tiêu chí nghiệm thu**

- [ ] Chốt ranh giới với os-sim trong tài liệu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-26-cpu-sim/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Mã hóa rồi giải mã khứ hồi mọi lệnh; đối chiếu vector mã hóa chuẩn.
- Chương trình ngẫu nhiên hợp lệ: đường ống so đơn chu kỳ.
- Cache so mô hình tham chiếu đơn giản trên chuỗi truy cập ngẫu nhiên.
- Biên IEEE 754: số phi chuẩn, vô cực, NaN, âm không.

## Rủi ro và câu hỏi mở

- Bộ nhớ ảo trùng với `os-sim`: mô hình dịch địa chỉ đặt ở đây hoặc ở `os-sim`, chỉ một nơi. Đề xuất đặt phần phần cứng (TLB, dịch địa chỉ) ở đây, chính sách thay trang ở `os-sim`.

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

Gói này đang giữ 11 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-26-cpu-sim.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
