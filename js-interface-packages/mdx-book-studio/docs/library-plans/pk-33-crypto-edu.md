# Kế hoạch PK-33 `crypto-edu`

> Mã cổ điển, RSA nhỏ, DH, băm, Merkle, chuỗi khối đồ chơi.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-33-crypto-edu.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 4 công việc |
| Ước lượng | 16 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`discrete`](pk-11-discrete.md), [`trace`](pk-24-trace.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Mã cổ điển | 3 | 4 | R4 |
| [M2](#m2) | RSA và DH nhỏ | 3 | 4 | R4 |
| [M3](#m3) | Băm và cấu trúc | 3 | 5 | R4 |
| [M4](#m4) | ECC và Enigma | 4 | 3 | R4 |

<a id="m1"></a>

## M1: Mã cổ điển

**Mã:** `PK-33.M1` · **Giai đoạn:** 3 · **Ước lượng:** 4 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`discrete` M1](pk-11-discrete.md#m1), [`discrete` M2](pk-11-discrete.md#m2), [`infra` M2](pk-00-infra.md#m2), [`trace` M1](pk-24-trace.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-33.M1.T1` | Caesar, Vigenère, thay thế, tần suất, rào chắn | 4 |

**Tiêu chí nghiệm thu**

- [ ] Cảnh báo chỉ để học hiển thị được
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-33-crypto-edu/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: RSA và DH nhỏ

**Mã:** `PK-33.M2` · **Giai đoạn:** 3 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-33.M2.T1` | rsaSmall, dhSmall, chữ ký nhỏ | 4 |

**Tiêu chí nghiệm thu**

- [ ] Hàm từ chối tham số lớn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-33-crypto-edu/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Băm và cấu trúc

**Mã:** `PK-33.M3` · **Giai đoạn:** 3 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-33.M3.T1` | Web Crypto, avalanche, HMAC, Merkle, chuỗi đồ chơi, mật khẩu | 5 |

**Tiêu chí nghiệm thu**

- [ ] Trạng thái tuần tự hóa không chứa mật khẩu
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-33-crypto-edu/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: ECC và Enigma

**Mã:** `PK-33.M4` · **Giai đoạn:** 4 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-33.M4.T1` | ecAdd, Enigma | 3 |

**Tiêu chí nghiệm thu**

- [ ] Tính chất nhóm đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-33-crypto-edu/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Khứ hồi mã hóa, giải mã; đúng đắn RSA trên mọi thông điệp với tham số nhỏ.
- Hai bên DH cùng khóa chung.
- Tính chất nhóm của điểm trên đường cong nhỏ (kiểm toàn bộ).
- Bằng chứng Merkle đúng được chấp nhận, bị sửa thì bị từ chối.
- Kiểm thử rằng trạng thái tuần tự hóa không chứa trường mật khẩu.

## Rủi ro và câu hỏi mở

- Người học sao chép mã đồ chơi vào sản phẩm: cảnh báo ngay trong JSDoc và tài liệu.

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

Gói này đang giữ 43 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-33-crypto-edu.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
