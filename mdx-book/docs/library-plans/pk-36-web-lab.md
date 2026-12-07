# Kế hoạch PK-36 `web-lab`

> Công cụ DOM, CSS, HTTP, JWT, CORS, vòng lặp sự kiện, DOM ảo.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-36-web-lab.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 4 công việc |
| Ước lượng | 18 ngày công; khoảng 6 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`trace`](pk-24-trace.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | CSS và URL | 4 | 5 | R4 |
| [M2](#m2) | DOM và vòng lặp sự kiện | 4 | 5 | R4 |
| [M3](#m3) | HTTP và xác thực | 4 | 4 | R4 |
| [M4](#m4) | Vdom và lược đồ | 4 | 4 | R4 |

<a id="m1"></a>

## M1: CSS và URL

**Mã:** `PK-36.M1` · **Giai đoạn:** 4 · **Ước lượng:** 5 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`core` M4](pk-01-core.md#m4), [`infra` M2](pk-00-infra.md#m2), [`trace` M1](pk-24-trace.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-36.M1.T1` | specificity, cascade, boxModel, parseURL | 5 |

**Tiêu chí nghiệm thu**

- [ ] Ca :is, :where, :not đúng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-36-web-lab/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: DOM và vòng lặp sự kiện

**Mã:** `PK-36.M2` · **Giai đoạn:** 4 · **Ước lượng:** 5 ngày công

**Chờ:** [`trace` M1](pk-24-trace.md#m1); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-36.M2.T1` | Mô hình DOM, sự kiện, eventLoopSim | 5 |

**Tiêu chí nghiệm thu**

- [ ] Thứ tự đầu ra khớp chạy thật
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-36-web-lab/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: HTTP và xác thực

**Mã:** `PK-36.M3` · **Giai đoạn:** 4 · **Ước lượng:** 4 ngày công

**Chờ:** [`web-lab` M1](pk-36-web-lab.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-36.M3.T1` | cacheDecision, corsDecision, decodeJWT | 4 |

**Tiêu chí nghiệm thu**

- [ ] Bảng quyết định đối chiếu đặc tả, ghi ngày
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-36-web-lab/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Vdom và lược đồ

**Mã:** `PK-36.M4` · **Giai đoạn:** 4 · **Ước lượng:** 4 ngày công

**Chờ:** [`web-lab` M2](pk-36-web-lab.md#m2); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-36.M4.T1` | vdomDiff, a11yCheck, JSON Schema, OpenAPI | 4 |

**Tiêu chí nghiệm thu**

- [ ] Áp bản vá cho cây đích
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-36-web-lab/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Ca độ ưu tiên gồm `:is`, `:where`, `:not`.
- Bảng quyết định CORS và cache đối chiếu đặc tả.
- Thứ tự đầu ra của mô hình vòng lặp sự kiện so chạy thật trên Node và trình duyệt.
- Áp bản vá vdom lên cây cũ cho cây mới.

## Rủi ro và câu hỏi mở

- Chuẩn web thay đổi; ghi ngày đối chiếu đặc tả.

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

Gói này đang giữ 15 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-36-web-lab.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
