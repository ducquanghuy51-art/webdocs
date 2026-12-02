# Kế hoạch PK-53 `lean-bridge`

> Nhúng Lean, hiển thị trạng thái chứng minh, liên kết thư viện toán.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-53-lean-bridge.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 3 mốc, 3 công việc |
| Ước lượng | 18 ngày công; khoảng 6 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`codeview`](pk-49-codeview.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Trích tĩnh và hiển thị | 4 | 7 | R4 |
| [M2](#m2) | Stepper và nhãn kiểm chứng | 4 | 4 | R4 |
| [M3](#m3) | Chế độ trực tiếp | 4 | 7 | R4 |

<a id="m1"></a>

## M1: Trích tĩnh và hiển thị

**Mã:** `PK-53.M1` · **Giai đoạn:** 4 · **Ước lượng:** 7 ngày công

**Chờ:** [`codeview` M1](pk-49-codeview.md#m1), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-53.M1.T1` | extract lúc build trong môi trường cô lập, ghim phiên bản, LeanBlock | 7 |

**Tiêu chí nghiệm thu**

- [ ] Trang xem được không cần máy chủ Lean
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-53-lean-bridge/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Stepper và nhãn kiểm chứng

**Mã:** `PK-53.M2` · **Giai đoạn:** 4 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-53.M2.T1` | TacticStepper, mathlibLink, verifiedBadge | 4 |

**Tiêu chí nghiệm thu**

- [ ] sorry hoặc tiên đề lạ không bao giờ ra verified
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-53-lean-bridge/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Chế độ trực tiếp

**Mã:** `PK-53.M3` · **Giai đoạn:** 4 · **Ước lượng:** 7 ngày công

**Chờ:** [`content-api` M3](pk-70-content-api.md#m3); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-53.M3.T1` | LeanSession, máy chủ cô lập | 7 |

**Tiêu chí nghiệm thu**

- [ ] Mã Lean độc hại bị chặn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-53-lean-bridge/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Tệp có `sorry` hoặc tiên đề lạ không bao giờ ra `verified`.
- Đổi nguồn làm nhãn thành `stale`.
- Ảnh chụp trình xem trạng thái.

## Rủi ro và câu hỏi mở

- Chi phí build Mathlib và thay đổi phá vỡ giữa phiên bản.
- Tùy chọn, giai đoạn cuối.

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
