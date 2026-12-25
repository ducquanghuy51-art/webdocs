# Kế hoạch PK-57 `assess`

> Bài tập, trắc nghiệm, bộ chấm, gợi ý, thang chấm, ôn lặp lại, bài ngẫu nhiên.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-57-assess.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L3 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 9 công việc |
| Ước lượng | 40 ngày công; khoảng 13 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`schema`](pk-02-schema.md), [`units`](pk-04-units.md), [`symbolic`](pk-07-symbolic.md), [`learner-state`](pk-58-learner-state.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Bản tối thiểu | 1 | 15 | R1, R2a, R2b |
| [M2](#m2) | Biểu thức và dạng bài | 1 | 11 | R2a, R2b |
| [M3](#m3) | Mã, hóa học, ôn tập | 2 | 8 | R4 |
| [M4](#m4) | Cấu trúc và chấm máy chủ | 3 | 6 | R4 |

<a id="m1"></a>

## M1: Bản tối thiểu

**Mã:** `PK-57.M1` · **Giai đoạn:** 1 · **Ước lượng:** 15 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`i18n` M2](pk-03-i18n.md#m2), [`infra` M2](pk-00-infra.md#m2), [`learner-state` M1](pk-58-learner-state.md#m1), [`schema` M1](pk-02-schema.md#m1), [`schema` M3](pk-02-schema.md#m3), [`symbolic` M1](pk-07-symbolic.md#m1), [`units` M1](pk-04-units.md#m1), [`units` M2](pk-04-units.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-57.M1.T1` | Mô hình bài, Exercise, Solution, HintLadder | 6 |
| `PK-57.M1.T2` | Trắc nghiệm, NumericChecker, ba kết cục, phản hồi chẩn đoán | 7 |
| `PK-57.M1.T3` | Chính sách grading, kiểm không rò đáp án | 2 |

**Tiêu chí nghiệm thu**

- [ ] Đáp án mẫu mọi bài được chấm đúng trong CI
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-57-assess/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Biểu thức và dạng bài

**Mã:** `PK-57.M2` · **Giai đoạn:** 1 · **Ước lượng:** 11 ngày công

**Chờ:** [`symbolic` M2](pk-07-symbolic.md#m2); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-57.M2.T1` | SymbolicChecker | 3 |
| `PK-57.M2.T2` | Tập, khoảng, ma trận | 3 |
| `PK-57.M2.T3` | Điền chỗ trống và Parsons | 3 |
| `PK-57.M2.T4` | Rubric và bài ngẫu nhiên | 2 |

**Tiêu chí nghiệm thu**

- [ ] Chưa xác định không bị tính sai
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-57-assess/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Mã, hóa học, ôn tập

**Mã:** `PK-57.M3` · **Giai đoạn:** 2 · **Ước lượng:** 8 ngày công

**Chờ:** [`chem-core` M1](pk-21-chem-core.md#m1), [`runner` M1](pk-52-runner.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-57.M3.T1` | CodeChecker, BalanceChecker, SRS | 8 |

**Tiêu chí nghiệm thu**

- [ ] Bộ chấm nặng chỉ nạp khi dùng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-57-assess/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Cấu trúc và chấm máy chủ

**Mã:** `PK-57.M4` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** [`chem-structure` M1](pk-22-chem-structure.md#m1), [`judge` M2](pk-69-judge.md#m2); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-57.M4.T1` | StructureChecker, luồng grading server | 6 |

**Tiêu chí nghiệm thu**

- [ ] Đáp án bài tính điểm không có trong bundle
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-57-assess/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Mỗi bộ chấm có bảng đáp án đúng, sai, biên (định dạng Việt, đơn vị tương đương, thứ tự tập hợp).
- Mọi bài trong nội dung: đáp án mẫu phải được chấm đúng (CI).
- Bài ngẫu nhiên: thử nhiều hạt giống.
- Kiểm tra bài `server` không rò đáp án vào bundle.

## Rủi ro và câu hỏi mở

- Chấm sai làm mất niềm tin nhanh nhất: có nút báo lỗi và nhật ký ẩn danh đáp án bị từ chối (theo đồng ý).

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

Gói này đang giữ 44 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-57-assess.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
