# Kế hoạch PK-64 `analytics`

> Sự kiện đo lường, đồng ý, ẩn danh.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-64-analytics.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L4 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | S |
| Số mốc, số công việc | 3 mốc, 3 công việc |
| Ước lượng | 8 ngày công; khoảng 3 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`learner-state`](pk-58-learner-state.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Đồng ý và sự kiện | 3 | 3 | R4 |
| [M2](#m2) | Adapter thật | 3 | 3 | R4 |
| [M3](#m3) | Báo cáo độ khó | 4 | 2 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [18](../03-quyet-dinh-adr.md) | Phân tích sử dụng | M2 |

<a id="m1"></a>

## M1: Đồng ý và sự kiện

**Mã:** `PK-64.M1` · **Giai đoạn:** 3 · **Ước lượng:** 3 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`learner-state` M1](pk-58-learner-state.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-64.M1.T1` | Lược đồ đóng, consent, noop, hàng đợi | 3 |

**Tiêu chí nghiệm thu**

- [ ] Không đồng ý thì không có yêu cầu mạng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-64-analytics/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Adapter thật

**Mã:** `PK-64.M2` · **Giai đoạn:** 3 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-64.M2.T1` | ADR 18, adapter, lưu giữ, anonymize | 3 |

**Tiêu chí nghiệm thu**

- [ ] Không trường văn bản tự do
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-64-analytics/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Báo cáo độ khó

**Mã:** `PK-64.M3` · **Giai đoạn:** 4 · **Ước lượng:** 2 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-64.M3.T1` | Tổng hợp theo bài tập | 2 |

**Tiêu chí nghiệm thu**

- [ ] Chỉ dữ liệu tổng hợp
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-64-analytics/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Không có đồng ý thì không có yêu cầu mạng nào.
- Kiểm thử lược đồ chặn trường lạ.
- Ngoại tuyến: hàng đợi có giới hạn, lỗi gửi không ảnh hưởng trang.

## Rủi ro và câu hỏi mở

- Yêu cầu pháp lý về dữ liệu cá nhân thay đổi; rà soát định kỳ.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
