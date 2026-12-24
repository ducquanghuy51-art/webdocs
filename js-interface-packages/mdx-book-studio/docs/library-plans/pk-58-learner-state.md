# Kế hoạch PK-58 `learner-state`

> Tiến độ, dấu trang, tô sáng, ghi chú, tùy chọn, đồng bộ.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-58-learner-state.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L3 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 4 công việc |
| Ước lượng | 18 ngày công; khoảng 6 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md) |
| Gói phụ thuộc cố định vào gói này | [`assess`](pk-57-assess.md), [`analytics`](pk-64-analytics.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Lưu cục bộ | 1 | 6 | R1, R2a, R2b |
| [M2](#m2) | Đánh dấu và ghi chú | 1 | 5 | R2a, R2b |
| [M3](#m3) | Đồng bộ | 1 | 5 | R4 |
| [M4](#m4) | Xuất và xóa | 1 | 2 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [14](../03-quyet-dinh-adr.md) | Hỗ trợ ngoại tuyến (PWA) | M1 |

<a id="m1"></a>

## M1: Lưu cục bộ

**Mã:** `PK-58.M1` · **Giai đoạn:** 1 · **Ước lượng:** 6 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`schema` M1](pk-02-schema.md#m1), [`schema` M2](pk-02-schema.md#m2).

**Mở khóa:** [`ui-book` M4](pk-56-ui-book.md#m4), [`assess` M1](pk-57-assess.md#m1), [`analytics` M1](pk-64-analytics.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-58.M1.T1` | LearnerStore, IndexedDB, di trú, tiến độ, tùy chọn, dấu trang | 6 |

**Tiêu chí nghiệm thu**

- [ ] Trình duyệt chặn lưu trữ không làm sập
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-58-learner-state/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Đánh dấu và ghi chú

**Mã:** `PK-58.M2` · **Giai đoạn:** 1 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-58.M2.T1` | TextAnchor, gắn lại, chú thích mồ côi | 5 |

**Tiêu chí nghiệm thu**

- [ ] Sửa chương mẫu không mất chú thích
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-58-learner-state/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Đồng bộ

**Mã:** `PK-58.M3` · **Giai đoạn:** 1 · **Ước lượng:** 5 ngày công

**Chờ:** [`schema` M3](pk-02-schema.md#m3); và M2 của gói này.

**Mở khóa:** [`content-api` M2](pk-70-content-api.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-58.M3.T1` | Oplog, merge, SyncTransport | 5 |

**Tiêu chí nghiệm thu**

- [ ] Mọi thứ tự đồng bộ cho cùng kết quả
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-58-learner-state/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Xuất và xóa

**Mã:** `PK-58.M4` · **Giai đoạn:** 1 · **Ước lượng:** 2 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-58.M4.T1` | exportAll, eraseAll | 2 |

**Tiêu chí nghiệm thu**

- [ ] Xóa cả cục bộ và từ xa
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-58-learner-state/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Hai thiết bị sửa ngoại tuyến rồi đồng bộ theo mọi thứ tự cho cùng kết quả (kiểm thử thuộc tính).
- Đồng bộ lặp lại an toàn.
- Sửa chương mẫu: đánh dấu gắn lại đúng hoặc báo mồ côi.
- Trình duyệt chặn lưu trữ hoặc hết dung lượng: không sập.

## Rủi ro và câu hỏi mở

- Đồng bộ là nguồn lỗi khó thấy; giữ mô hình đơn giản.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Có trang demo trong `playground` và ví dụ MDX (với phần có hiển thị).
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
