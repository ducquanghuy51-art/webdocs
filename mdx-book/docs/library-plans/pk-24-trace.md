# Kế hoạch PK-24 `trace`

> Lược đồ vệt, bộ ghi Python và JS, chuẩn hóa, so sánh.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-24-trace.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 7 công việc |
| Ước lượng | 26 ngày công; khoảng 9 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md) |
| Gói phụ thuộc cố định vào gói này | [`algo-lib`](pk-25-algo-lib.md), [`cpu-sim`](pk-26-cpu-sim.md), [`os-sim`](pk-27-os-sim.md), [`net-sim`](pk-28-net-sim.md), [`db-sim`](pk-29-db-sim.md), [`compiler-lab`](pk-30-compiler-lab.md), [`dist-sim`](pk-31-dist-sim.md), [`ml-lab`](pk-32-ml-lab.md), [`crypto-edu`](pk-33-crypto-edu.md), [`web-lab`](pk-36-web-lab.md), [`vcs-lab`](pk-37-vcs-lab.md), [`edu-lab`](pk-39-edu-lab.md), [`runner`](pk-52-runner.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Định dạng, builder, tua | 2 | 7 | R2b |
| [M2](#m2) | Bộ ghi Python | 2 | 6 | R2b |
| [M3](#m3) | Bộ ghi JavaScript | 3 | 10 | R4 |
| [M4](#m4) | So sánh vệt | 3 | 3 | R4 |

<a id="m1"></a>

## M1: Định dạng, builder, tua

**Mã:** `PK-24.M1` · **Giai đoạn:** 2 · **Ước lượng:** 7 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`schema` M1](pk-02-schema.md#m1), [`schema` M4](pk-02-schema.md#m4).

**Mở khóa:** 16 mốc ở các gói khác.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-24.M1.T1` | TraceBuilder, mô hình heap, diff, keyframe, seek | 5 |
| `PK-24.M1.T2` | Giới hạn, xác định, đăng ký kind | 2 |

**Tiêu chí nghiệm thu**

- [ ] apply của diff trả đúng; cùng đầu vào cho cùng vệt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-24-trace/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Bộ ghi Python

**Mã:** `PK-24.M2` · **Giai đoạn:** 2 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`runner` M4](pk-52-runner.md#m4), [`render-service` M3](pk-71-render-service.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-24.M2.T1` | settrace, tuần tự hóa heap, executor lúc build | 6 |

**Tiêu chí nghiệm thu**

- [ ] Đầu ra chương trình không đổi khi ghi vệt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-24-trace/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Bộ ghi JavaScript

**Mã:** `PK-24.M3` · **Giai đoạn:** 3 · **Ước lượng:** 10 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-24.M3.T1` | Phân tích AST và công bố tập cú pháp | 3 |
| `PK-24.M3.T2` | Chèn mã theo dõi và runtime | 5 |
| `PK-24.M3.T3` | Bản đồ dòng và xử lý lỗi | 2 |

**Tiêu chí nghiệm thu**

- [ ] Bộ chương trình mẫu cho cùng đầu ra trước và sau chèn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-24-trace/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: So sánh vệt

**Mã:** `PK-24.M4` · **Giai đoạn:** 3 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

**Mở khóa:** [`vizkit` M4](pk-48-vizkit.md#m4).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-24.M4.T1` | compareTraces, tìm sự kiện | 3 |

**Tiêu chí nghiệm thu**

- [ ] Phát hiện đúng điểm rẽ đầu tiên
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-24-trace/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Cùng mã và đầu vào cho vệt giống hệt qua nhiều lần chạy.
- `apply(a, diff(a, b))` bằng `b`.
- Mã đã chèn theo dõi cho đầu ra giống mã gốc trên bộ chương trình mẫu (kể cả ngoại lệ, đệ quy, generator).
- Vượt giới hạn dừng sạch.

## Rủi ro và câu hỏi mở

- Chèn mã JS phải xử lý nhiều cú pháp; công bố tập con được hỗ trợ.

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
