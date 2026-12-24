# Kế hoạch PK-54 `mdx-pipeline`

> Plugin remark và rehype, cấu hình biên dịch MDX, KaTeX phía máy chủ, trích mã theo vùng.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-54-mdx-pipeline.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L3 |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 3 mốc, 6 công việc |
| Ước lượng | 36 ngày công; khoảng 12 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md), [`registry`](pk-55-registry.md), [`mathrender`](pk-41-mathrender.md), [`codeview`](pk-49-codeview.md) |
| Gói phụ thuộc cố định vào gói này | [`export`](pk-62-export.md), [`search`](pk-65-search.md), [`devtools`](pk-67-devtools.md), [`render-service`](pk-71-render-service.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Biên dịch, toán, đánh số, tham chiếu | 0 | 16 | R0, R1, R2a, R2b |
| [M2](#m2) | Trích mã, trích dẫn, chỉ mục | 1 | 13 | R1, R2a, R2b |
| [M3](#m3) | Lint và đệm | 1 | 7 | R2a, R2b |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [1](../03-quyet-dinh-adr.md) | Khung ứng dụng: Astro hoặc Next.js | M1 |

<a id="m1"></a>

## M1: Biên dịch, toán, đánh số, tham chiếu

**Mã:** `PK-54.M1` · **Giai đoạn:** 0 · **Ước lượng:** 16 ngày công

**Chờ:** [`codeview` M1](pk-49-codeview.md#m1), [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`mathrender` M1](pk-41-mathrender.md#m1), [`registry` M1](pk-55-registry.md#m1), [`schema` M1](pk-02-schema.md#m1).

**Mở khóa:** [`export` M1](pk-62-export.md#m1), [`search` M1](pk-65-search.md#m1), [`devtools` M1](pk-67-devtools.md#m1), [`devtools` M2](pk-67-devtools.md#m2), [`render-service` M1](pk-71-render-service.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-54.M1.T1` | Spike hai lượt biên dịch trên khung đã chọn ở ADR 1 | 4 |
| `PK-54.M1.T2` | mdxConfig, rehype toán, lượt thu thập | 6 |
| `PK-54.M1.T3` | remarkNumbering, remarkRefs, lỗi có vị trí | 6 |

**Tiêu chí nghiệm thu**

- [ ] Chương mẫu build được; tham chiếu hỏng làm build dừng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-54-mdx-pipeline/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Trích mã, trích dẫn, chỉ mục

**Mã:** `PK-54.M2` · **Giai đoạn:** 1 · **Ước lượng:** 13 ngày công

**Chờ:** [`registry` M2](pk-55-registry.md#m2), [`schema` M3](pk-02-schema.md#m3); và M1 của gói này.

**Mở khóa:** [`export` M1](pk-62-export.md#m1), [`search` M1](pk-65-search.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-54.M2.T1` | remarkCodeFile theo region, cite, collect index, thời gian đọc | 8 |
| `PK-54.M2.T2` | Thu widget và kiểm props theo bản kê, ChapterMeta | 5 |

**Tiêu chí nghiệm thu**

- [ ] Sửa tệp mã nguồn cập nhật đúng chương
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-54-mdx-pipeline/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Lint và đệm

**Mã:** `PK-54.M3` · **Giai đoạn:** 1 · **Ước lượng:** 7 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-54.M3.T1` | lintContent, build tăng dần | 7 |

**Tiêu chí nghiệm thu**

- [ ] Build tăng dần bằng build sạch
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-54-mdx-pipeline/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Fixture đầu vào → đầu ra HTML và siêu dữ liệu.
- Tham chiếu hỏng, id trùng, vùng mã không tồn tại đều dừng build kèm tệp, dòng.
- Chèn thêm định lý giữa chương cập nhật đúng mọi số.
- Biên dịch tăng dần cho kết quả bằng biên dịch sạch.

## Rủi ro và câu hỏi mở

- Bước hai lượt khó gắn vào cơ chế tải nội dung của Astro hoặc Next.js; nguyên mẫu sớm sau khi chốt ADR 1.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Có trang demo trong `playground` và ví dụ MDX (với phần có hiển thị).
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
