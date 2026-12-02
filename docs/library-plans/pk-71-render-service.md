# Kế hoạch PK-71 `render-service`

> Dịch vụ dựng: TikZ và LaTeX thành SVG, PDF, ảnh chia sẻ, tạo vệt nặng.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-71-render-service.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | S |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 5 công việc |
| Ước lượng | 25 ngày công; khoảng 8 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md), [`mdx-pipeline`](pk-54-mdx-pipeline.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | TikZ cục bộ | 2 | 9 | R4 |
| [M2](#m2) | PDF và ảnh | 2 | 5 | R4 |
| [M3](#m3) | Ghi vệt nặng | 2 | 4 | R4 |
| [M4](#m4) | Chế độ dịch vụ | 3 | 7 | R4 |

<a id="m1"></a>

## M1: TikZ cục bộ

**Mã:** `PK-71.M1` · **Giai đoạn:** 2 · **Ước lượng:** 9 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`mdx-pipeline` M1](pk-54-mdx-pipeline.md#m1), [`schema` M1](pk-02-schema.md#m1), [`schema` M4](pk-02-schema.md#m4).

**Mở khóa:** [`diagramkit` M3](pk-47-diagramkit.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-71.M1.T1` | Container TeX ghim phiên bản, tắt shell escape, không mạng | 5 |
| `PK-71.M1.T2` | renderTikZ, khóa đệm, client RenderBackend | 4 |

**Tiêu chí nghiệm thu**

- [ ] TeX cố đọc tệp bị chặn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-71-render-service/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: PDF và ảnh

**Mã:** `PK-71.M2` · **Giai đoạn:** 2 · **Ước lượng:** 5 ngày công

**Chờ:** [`export` M2](pk-62-export.md#m2); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-71.M2.T1` | renderPDF, ogImage, danh sách địa chỉ cho phép | 5 |

**Tiêu chí nghiệm thu**

- [ ] Cùng đầu vào cho cùng đầu ra
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-71-render-service/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Ghi vệt nặng

**Mã:** `PK-71.M3` · **Giai đoạn:** 2 · **Ước lượng:** 4 ngày công

**Chờ:** [`trace` M2](pk-24-trace.md#m2); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-71.M3.T1` | recordTrace trong môi trường cô lập | 4 |

**Tiêu chí nghiệm thu**

- [ ] Bộ đệm được giữ giữa các lần CI
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-71-render-service/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Chế độ dịch vụ

**Mã:** `PK-71.M4` · **Giai đoạn:** 3 · **Ước lượng:** 7 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-71.M4.T1` | Hàng đợi, API, Manim tùy chọn | 7 |

**Tiêu chí nghiệm thu**

- [ ] Tải song song có giới hạn
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-71-render-service/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bộ TikZ mẫu so ảnh.
- Cùng đầu vào cho đầu ra giống nhau.
- TeX cố đọc tệp hoặc gọi shell bị chặn; vòng lặp vô hạn bị hủy.
- Lỗi TeX trả nhật ký rút gọn chỉ dòng lỗi.

## Rủi ro và câu hỏi mở

- Thời gian CI tăng nếu bộ đệm không được lưu giữa các lần chạy.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Hợp đồng yêu cầu, phản hồi nằm trong `schema` và được kiểm tra ở cả hai phía.
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã qua rà soát bảo mật, có giới hạn tài nguyên, giám sát và quy trình xử lý sự cố.
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
