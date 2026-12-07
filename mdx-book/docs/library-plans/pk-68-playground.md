# Kế hoạch PK-68 `playground`

> Trang tài liệu và thử nghiệm: demo từng component, bảng props, báo cáo tiếp cận.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-68-playground.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L5 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 3 mốc, 3 công việc |
| Ước lượng | 15 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | Không |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Khung story | 1 | 6 | R4 |
| [M2](#m2) | Bản tĩnh và tiếp cận | 1 | 5 | R4 |
| [M3](#m3) | Kitchen sink và duyệt | 2 | 4 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [25](../03-quyet-dinh-adr.md) | Công cụ playground | M1 |

<a id="m1"></a>

## M1: Khung story

**Mã:** `PK-68.M1` · **Giai đoạn:** 1 · **Ước lượng:** 6 ngày công

**Chờ:** [`infra` M2](pk-00-infra.md#m2), [`manifest` M2](pk-59-manifest.md#m2), [`testkit` M1](pk-66-testkit.md#m1), [`ui-book` M3](pk-56-ui-book.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-68.M1.T1` | ADR công cụ, defineStory, bảng props, chủ đề | 6 |

**Tiêu chí nghiệm thu**

- [ ] Mọi gói hiển thị đã có đều có story
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-68-playground/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Bản tĩnh và tiếp cận

**Mã:** `PK-68.M2` · **Giai đoạn:** 1 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-68.M2.T1` | Panel toStatic, describe, sự kiện, a11yReport | 5 |

**Tiêu chí nghiệm thu**

- [ ] Báo cáo a11y chạy trong CI
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-68-playground/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Kitchen sink và duyệt

**Mã:** `PK-68.M3` · **Giai đoạn:** 2 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-68.M3.T1` | Chương tổng hợp, quy trình reviewed | 4 |

**Tiêu chí nghiệm thu**

- [ ] Component published không có story làm CI đỏ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-68-playground/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Mọi story mở không lỗi console.
- Mọi component `published` có story và ví dụ MDX.

## Rủi ro và câu hỏi mở

- Chọn công cụ không hợp Astro (nếu chốt Astro); quyết định sau ADR 1, 2.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
