# Kế hoạch PK-02 `schema`

> Lược đồ Zod: frontmatter, kho đăng ký, vệt, bản kê, dữ liệu hợp chất.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-02-schema.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 0 |
| Cỡ theo kiến trúc | S |
| Số mốc, số công việc | 4 mốc, 8 công việc |
| Ước lượng | 11.5 ngày công; khoảng 4 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md) |
| Gói phụ thuộc cố định vào gói này | [`chem-data`](pk-20-chem-data.md), [`trace`](pk-24-trace.md), [`mdx-pipeline`](pk-54-mdx-pipeline.md), [`registry`](pk-55-registry.md), [`assess`](pk-57-assess.md), [`learner-state`](pk-58-learner-state.md), [`manifest`](pk-59-manifest.md), [`access`](pk-60-access.md), [`devtools`](pk-67-devtools.md), [`judge`](pk-69-judge.md), [`content-api`](pk-70-content-api.md), [`render-service`](pk-71-render-service.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Frontmatter, bản kê, lỗi có vị trí | 0 | 3 | R0, R1, R2a, R2b |
| [M2](#m2) | Lược đồ kho đăng ký | 0 | 2.5 | R0, R1, R2a, R2b |
| [M3](#m3) | Bài tập và hợp đồng API | 1 | 3.5 | R1, R2a, R2b |
| [M4](#m4) | Vệt, hợp chất, hợp đồng dựng | 2 | 2.5 | R2b |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [8](../03-quyet-dinh-adr.md) | Lưu dữ liệu đăng ký | M2 |

<a id="m1"></a>

## M1: Frontmatter, bản kê, lỗi có vị trí

**Mã:** `PK-02.M1` · **Giai đoạn:** 0 · **Ước lượng:** 3 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

**Mở khóa:** [`chem-data` M1](pk-20-chem-data.md#m1), [`trace` M1](pk-24-trace.md#m1), [`mdx-pipeline` M1](pk-54-mdx-pipeline.md#m1), [`registry` M1](pk-55-registry.md#m1), [`assess` M1](pk-57-assess.md#m1), [`learner-state` M1](pk-58-learner-state.md#m1), [`manifest` M1](pk-59-manifest.md#m1), [`access` M1](pk-60-access.md#m1), [`devtools` M1](pk-67-devtools.md#m1), [`judge` M1](pk-69-judge.md#m1), [`content-api` M1](pk-70-content-api.md#m1), [`render-service` M1](pk-71-render-service.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-02.M1.T1` | ChapterFrontmatter, ManifestSchema, LocaleText, Source | 2 |
| `PK-02.M1.T2` | parseOrThrow, safeParseAll kèm tệp, trường, giá trị | 1 |

**Tiêu chí nghiệm thu**

- [ ] Dữ liệu sai làm build dừng với thông báo chỉ rõ tệp và trường
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-02-schema/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Lược đồ kho đăng ký

**Mã:** `PK-02.M2` · **Giai đoạn:** 0 · **Ước lượng:** 2.5 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`registry` M1](pk-55-registry.md#m1), [`learner-state` M1](pk-58-learner-state.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-02.M2.T1` | Định lý, ký hiệu, thuật ngữ, trích dẫn; schemaVersion và di trú | 2 |
| `PK-02.M2.T2` | Xuất JSON Schema cho trình soạn YAML | 0.5 |

**Tiêu chí nghiệm thu**

- [ ] Trình soạn gợi ý được trường; mọi tệp mẫu trong data/ phân tích được trong CI
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-02-schema/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Bài tập và hợp đồng API

**Mã:** `PK-02.M3` · **Giai đoạn:** 1 · **Ước lượng:** 3.5 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

**Mở khóa:** [`mdx-pipeline` M2](pk-54-mdx-pipeline.md#m2), [`assess` M1](pk-57-assess.md#m1), [`learner-state` M3](pk-58-learner-state.md#m3), [`access` M1](pk-60-access.md#m1), [`content-api` M1](pk-70-content-api.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-02.M3.T1` | ExerciseSchema | 1.5 |
| `PK-02.M3.T2` | Hợp đồng chapter, state, webhook, assets, account | 2 |

**Tiêu chí nghiệm thu**

- [ ] content-api client và server dùng chung kiểu mà không import lẫn nhau
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-02-schema/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Vệt, hợp chất, hợp đồng dựng

**Mã:** `PK-02.M4` · **Giai đoạn:** 2 · **Ước lượng:** 2.5 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

**Mở khóa:** [`chem-data` M1](pk-20-chem-data.md#m1), [`trace` M1](pk-24-trace.md#m1), [`judge` M1](pk-69-judge.md#m1), [`render-service` M1](pk-71-render-service.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-02.M4.T1` | TraceSchema, đăng ký kind | 1 |
| `PK-02.M4.T2` | CompoundEntry, hợp đồng render và judge | 1.5 |

**Tiêu chí nghiệm thu**

- [ ] Fixture hợp lệ và không hợp lệ cho từng lược đồ đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-02-schema/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Mỗi lược đồ có bộ mẫu hợp lệ và không hợp lệ trong `test/fixtures/`.
- Ảnh chụp thông báo lỗi: phải chứa tên tệp, đường dẫn trường, giá trị nhận được.
- Mọi tệp trong `data/` được phân tích trong CI.
- Thử di trú giữa hai phiên bản liền kề.

## Rủi ro và câu hỏi mở

- Lược đồ phình to thành nơi chứa logic. Giữ quy tắc: chỉ kiểm tra hình dạng một bản ghi.
- Câu hỏi mở: dữ liệu đăng ký lưu YAML hay JSON (ADR 8)?

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
