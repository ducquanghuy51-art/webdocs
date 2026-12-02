# Kế hoạch PK-51 `audiokit`

> Âm thanh Web Audio: sóng, phách, nhạc, âm báo.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-51-audiokit.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | S |
| Số mốc, số công việc | 2 mốc, 2 công việc |
| Ước lượng | 6 ngày công; khoảng 2 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Âm cơ bản an toàn | 4 | 3 | R4 |
| [M2](#m2) | Hòa âm, phổ, thang âm | 4 | 3 | R4 |

<a id="m1"></a>

## M1: Âm cơ bản an toàn

**Mã:** `PK-51.M1` · **Giai đoạn:** 4 · **Ước lượng:** 3 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-51.M1.T1` | AudioKit, tone, beats, trần âm lượng, tự dừng | 3 |

**Tiêu chí nghiệm thu**

- [ ] Không tạo AudioContext khi chỉ mount
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-51-audiokit/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Hòa âm, phổ, thang âm

**Mã:** `PK-51.M2` · **Giai đoạn:** 4 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-51.M2.T1` | harmonics, spectrum, noteToFreq, sonify | 3 |

**Tiêu chí nghiệm thu**

- [ ] OfflineAudioContext xác nhận tần số
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-51-audiokit/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Dùng `OfflineAudioContext` kiểm tra tần số, tần số phách, phổ hài.
- Thang âm so bảng tần số.
- Kiểm thử không tạo ngữ cảnh khi chỉ `mount`.

## Rủi ro và câu hỏi mở

- Chính sách tự phát khác nhau giữa trình duyệt, nhất là iOS.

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
