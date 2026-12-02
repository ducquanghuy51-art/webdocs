# Kế hoạch PK-52 `runner`

> Chạy mã trong hộp cát: Pyodide, JS, WASM, SQL, giới hạn, đầu vào, đầu ra.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-52-runner.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 12 công việc |
| Ước lượng | 43 ngày công; khoảng 14 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`trace`](pk-24-trace.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Hộp cát JavaScript | 2 | 19 | R2b |
| [M2](#m2) | Python | 2 | 7 | R2b |
| [M3](#m3) | SQL | 2 | 4 | R4 |
| [M4](#m4) | Web, WASM, ghi vệt, đầu ra ngoại tuyến | 3 | 13 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [6](../03-quyet-dinh-adr.md) | Chạy C++ | M4 |
| [22](../03-quyet-dinh-adr.md) | Mô hình cô lập của runner | M1 |

<a id="m1"></a>

## M1: Hộp cát JavaScript

**Mã:** `PK-52.M1` · **Giai đoạn:** 2 · **Ước lượng:** 19 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`trace` M1](pk-24-trace.md#m1).

**Mở khóa:** [`assess` M3](pk-57-assess.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-52.M1.T1` | ADR mô hình cô lập: nguồn riêng, sandbox, COOP và COEP | 4 |
| `PK-52.M1.T2` | Sandbox iframe và Worker | 4 |
| `PK-52.M1.T3` | Giao thức có kiểm tra thông điệp | 2 |
| `PK-52.M1.T4` | Watchdog, giới hạn, CSP | 4 |
| `PK-52.M1.T5` | Bộ kiểm thử thoát hộp cát | 5 |

**Tiêu chí nghiệm thu**

- [ ] Bộ tấn công không lấy được dữ liệu ứng dụng và không ra mạng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-52-runner/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Python

**Mã:** `PK-52.M2` · **Giai đoạn:** 2 · **Ước lượng:** 7 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-52.M2.T1` | Pyodide tự host, gói ghim, vào ra, tiến độ tải | 7 |

**Tiêu chí nghiệm thu**

- [ ] Hủy rồi chạy lại được
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-52-runner/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: SQL

**Mã:** `PK-52.M3` · **Giai đoạn:** 2 · **Ước lượng:** 4 ngày công

**Chờ:** [`runner` M1](pk-52-runner.md#m1); và M2 của gói này.

**Mở khóa:** [`db-sim` M2](pk-29-db-sim.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-52.M3.T1` | sql.js hoặc PGlite, bộ dữ liệu | 4 |

**Tiêu chí nghiệm thu**

- [ ] Truy vấn có hạn thời gian
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-52-runner/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Web, WASM, ghi vệt, đầu ra ngoại tuyến

**Mã:** `PK-52.M4` · **Giai đoạn:** 3 · **Ước lượng:** 13 ngày công

**Chờ:** [`runner` M2](pk-52-runner.md#m2), [`trace` M2](pk-24-trace.md#m2); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-52.M4.T1` | iframe HTML, CSS, JS | 4 |
| `PK-52.M4.T2` | WASM biên dịch sẵn | 2 |
| `PK-52.M4.T3` | snapshotOutput | 1 |
| `PK-52.M4.T4` | Ghi vệt khi chạy | 3 |
| `PK-52.M4.T5` | Rà soát bảo mật độc lập trước khi mở chia sẻ mã | 3 |

**Tiêu chí nghiệm thu**

- [ ] Biên bản rà soát không còn lỗi nghiêm trọng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-52-runner/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bộ thoát hộp cát: gọi mạng, đọc cookie, `postMessage` giả mạo, vòng lặp vô hạn, bom bộ nhớ, bom đầu ra.
- Kiểm tra nguồn và lược đồ của mọi thông điệp.
- Mã mẫu trong sách cho đầu ra khớp bản đã lưu.
- Hủy giữa chừng rồi chạy lại được.

## Rủi ro và câu hỏi mở

- Bảo mật là ưu tiên số một; cần rà soát độc lập trước khi mở chia sẻ mã.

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

Gói này đang giữ 1 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-52-runner.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
