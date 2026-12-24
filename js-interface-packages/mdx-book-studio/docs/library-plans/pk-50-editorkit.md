# Kế hoạch PK-50 `editorkit`

> CodeMirror, MathLive, trình vẽ phân tử, trình dựng đồ thị, Blockly, bảng ký hiệu.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-50-editorkit.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 6 công việc |
| Ước lượng | 33 ngày công; khoảng 11 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Soạn mã và công thức | 2 | 17 | R2b |
| [M2](#m2) | Nhập có cấu trúc | 2 | 5 | R4 |
| [M3](#m3) | Đồ thị | 3 | 5 | R4 |
| [M4](#m4) | Phân tử | 3 | 6 | R4 |

<a id="m1"></a>

## M1: Soạn mã và công thức

**Mã:** `PK-50.M1` · **Giai đoạn:** 2 · **Ước lượng:** 17 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`symbolic` M1](pk-07-symbolic.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-50.M1.T1` | Kiểm tiếp cận và giấy phép CodeMirror, MathLive | 2 |
| `PK-50.M1.T2` | InputWidget, CodeEditor | 7 |
| `PK-50.M1.T3` | MathInput, SymbolPalette, tương thích fromLatex, IME tiếng Việt | 8 |

**Tiêu chí nghiệm thu**

- [ ] Gõ tiếng Việt không mất ký tự; thoát được Tab bằng bàn phím
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-50-editorkit/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Nhập có cấu trúc

**Mã:** `PK-50.M2` · **Giai đoạn:** 2 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-50.M2.T1` | Matrix, set, interval, bảng chân trị | 5 |

**Tiêu chí nghiệm thu**

- [ ] Khứ hồi giá trị
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-50-editorkit/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Đồ thị

**Mã:** `PK-50.M3` · **Giai đoạn:** 3 · **Ước lượng:** 5 ngày công

**Chờ:** [`graphs` M1](pk-10-graphs.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-50.M3.T1` | GraphEditor và đường nhập văn bản | 5 |

**Tiêu chí nghiệm thu**

- [ ] Dùng được không cần chuột
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-50-editorkit/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Phân tử

**Mã:** `PK-50.M4` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** [`chem-structure` M1](pk-22-chem-structure.md#m1), [`editorkit` M1](pk-50-editorkit.md#m1); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-50.M4.T1` | Adapter JSME hoặc Ketcher | 6 |

**Tiêu chí nghiệm thu**

- [ ] Xuất SMILES mà chem-structure đọc được
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-50-editorkit/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Khứ hồi giá trị: đặt rồi đọc.
- Kiểm thử bàn phím, bàn phím ảo trên điện thoại, bộ gõ tiếng Việt (IME) không mất ký tự.
- Tương thích `MathInput` với bộ phân tích.

## Rủi ro và câu hỏi mở

- Tiếp cận và giấy phép của thành phần bên thứ ba (MathLive, JSME, Ketcher) phải kiểm tra trước.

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

## Component chờ phân công

Gói này đang giữ 9 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-50-editorkit.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
