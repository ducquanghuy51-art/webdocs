# Kế hoạch PK-38 `office-lab`

> Bảng tính nhỏ, hàm, pivot, luyện gõ, định dạng tệp.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-38-office-lab.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 5 công việc |
| Ước lượng | 14 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`data-lab`](pk-34-data-lab.md), [`symbolic`](pk-07-symbolic.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Bảng tính cơ bản | 4 | 6 | R4 |
| [M2](#m2) | Tham chiếu và giải thích | 4 | 3 | R4 |
| [M3](#m3) | Pivot và kiểm tra dữ liệu | 4 | 2 | R4 |
| [M4](#m4) | Luyện gõ | 4 | 3 | R4 |

<a id="m1"></a>

## M1: Bảng tính cơ bản

**Mã:** `PK-38.M1` · **Giai đoạn:** 4 · **Ước lượng:** 6 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`data-lab` M1](pk-34-data-lab.md#m1), [`data-lab` M2](pk-34-data-lab.md#m2), [`infra` M2](pk-00-infra.md#m2), [`symbolic` M1](pk-07-symbolic.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-38.M1.T1` | Spike tái dùng bộ phân tích hay viết ngữ pháp riêng | 1 |
| `PK-38.M1.T2` | Sheet, đồ thị phụ thuộc, hàm cơ bản | 5 |

**Tiêu chí nghiệm thu**

- [ ] Tính tăng dần bằng tính toàn bộ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-38-office-lab/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Tham chiếu và giải thích

**Mã:** `PK-38.M2` · **Giai đoạn:** 4 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-38.M2.T1` | Sao chép tham chiếu, tra cứu, explainFormula | 3 |

**Tiêu chí nghiệm thu**

- [ ] Khớp fixture bảng tính tham chiếu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-38-office-lab/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Pivot và kiểm tra dữ liệu

**Mã:** `PK-38.M3` · **Giai đoạn:** 4 · **Ước lượng:** 2 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-38.M3.T1` | pivot, validation | 2 |

**Tiêu chí nghiệm thu**

- [ ] Lưới dùng được bằng bàn phím
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-38-office-lab/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Luyện gõ

**Mã:** `PK-38.M4` · **Giai đoạn:** 4 · **Ước lượng:** 3 ngày công

**Chờ:** [`office-lab` M1](pk-38-office-lab.md#m1); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-38.M4.T1` | TypingTutor, Telex, VNI, định dạng tệp | 3 |

**Tiêu chí nghiệm thu**

- [ ] Bộ âm tiết tiếng Việt đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-38-office-lab/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bộ ca hàm đối chiếu giá trị từ bảng tính tham chiếu, lưu làm fixture.
- Tính lại tăng dần bằng tính lại toàn bộ.
- Từ điển âm tiết tiếng Việt cho Telex, VNI.

## Rủi ro và câu hỏi mở

- Danh sách hàm không có điểm dừng; theo chương trình học.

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

Gói này đang giữ 32 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-38-office-lab.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
