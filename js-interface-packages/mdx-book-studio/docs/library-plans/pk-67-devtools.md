# Kế hoạch PK-67 `devtools`

> CLI: tạo khung component, kiểm tra nội dung, kiểm tra kho đăng ký, codemod, sinh tài liệu.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-67-devtools.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L5 |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 3 mốc, 4 công việc |
| Ước lượng | 16 ngày công; khoảng 5 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md), [`manifest`](pk-59-manifest.md), [`registry`](pk-55-registry.md), [`mdx-pipeline`](pk-54-mdx-pipeline.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Lint và khung component | 0 | 7 | R0, R1, R2a, R2b |
| [M2](#m2) | Theo dõi và doctor | 0 | 3 | R0, R1, R2a, R2b |
| [M3](#m3) | Codemod và dựng tài sản | 2 | 6 | R4 |

<a id="m1"></a>

## M1: Lint và khung component

**Mã:** `PK-67.M1` · **Giai đoạn:** 0 · **Ước lượng:** 7 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`manifest` M1](pk-59-manifest.md#m1), [`mdx-pipeline` M1](pk-54-mdx-pipeline.md#m1), [`registry` M1](pk-55-registry.md#m1), [`schema` M1](pk-02-schema.md#m1), [`testkit` M1](pk-66-testkit.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-67.M1.T1` | CLI, lint, registry:validate | 4 |
| `PK-67.M1.T2` | new-component và mẫu kèm test, docs | 3 |

**Tiêu chí nghiệm thu**

- [ ] Khung sinh ra qua CI ngay
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-67-devtools/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Theo dõi và doctor

**Mã:** `PK-67.M2` · **Giai đoạn:** 0 · **Ước lượng:** 3 ngày công

**Chờ:** [`manifest` M2](pk-59-manifest.md#m2), [`mdx-pipeline` M1](pk-54-mdx-pipeline.md#m1); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-67.M2.T1` | tracker, doctor | 3 |

**Tiêu chí nghiệm thu**

- [ ] Chạy được trên Windows và Linux
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-67-devtools/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Codemod và dựng tài sản

**Mã:** `PK-67.M3` · **Giai đoạn:** 2 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-67.M3.T1` | codemod dry-run, build-assets | 6 |

**Tiêu chí nghiệm thu**

- [ ] Codemod lũy đẳng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-67-devtools/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Chạy lệnh trên kho mẫu, so ảnh chụp.
- Khung sinh ra phải qua kiểm tra kiểu và kiểm thử ngay.
- Mỗi codemod có fixture trước, sau và kiểm thử tính lũy đẳng.

## Rủi ro và câu hỏi mở

- Codemod trên MDX cần giữ định dạng gốc; chọn công cụ bảo toàn vị trí.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
