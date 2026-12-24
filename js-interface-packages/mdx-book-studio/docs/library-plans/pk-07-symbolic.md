# Kế hoạch PK-07 `symbolic`

> Phân tích biểu thức, CAS, rút gọn, tương đương, chuyển đổi LaTeX.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-07-symbolic.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 8 công việc |
| Ước lượng | 45 ngày công; khoảng 15 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md) |
| Gói phụ thuộc cố định vào gói này | [`office-lab`](pk-38-office-lab.md), [`olympiad-tools`](pk-40-olympiad-tools.md), [`assess`](pk-57-assess.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | AST và phân tích cú pháp | 1 | 11 | R1, R2a, R2b |
| [M2](#m2) | Chuẩn hóa, tương đương, đạo hàm | 1 | 10 | R1, R2a, R2b |
| [M3](#m3) | Rút gọn có bước và giải phương trình | 2 | 13 | R4 |
| [M4](#m4) | Backend CAS đầy đủ | 3 | 11 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [5](../03-quyet-dinh-adr.md) | CAS | M1 |

<a id="m1"></a>

## M1: AST và phân tích cú pháp

**Mã:** `PK-07.M1` · **Giai đoạn:** 1 · **Ước lượng:** 11 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1).

**Mở khóa:** [`office-lab` M1](pk-38-office-lab.md#m1), [`olympiad-tools` M1](pk-40-olympiad-tools.md#m1), [`editorkit` M1](pk-50-editorkit.md#m1), [`assess` M1](pk-57-assess.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-07.M1.T1` | AST, parse văn bản có vị trí lỗi, quy tắc mơ hồ | 5 |
| `PK-07.M1.T2` | fromLatex tập con, toLatex, fuzz | 6 |

**Tiêu chí nghiệm thu**

- [ ] parse của print cho biểu thức tương đương; fuzz không treo
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-07-symbolic/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Chuẩn hóa, tương đương, đạo hàm

**Mã:** `PK-07.M2` · **Giai đoạn:** 1 · **Ước lượng:** 10 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`mathrender` M3](pk-41-mathrender.md#m3), [`plotkit` M2](pk-42-plotkit.md#m2), [`assess` M2](pk-57-assess.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-07.M2.T1` | Dạng chuẩn, thử số tại điểm ngẫu nhiên, ba kết cục | 6 |
| `PK-07.M2.T2` | derive, thế, expand | 4 |

**Tiêu chí nghiệm thu**

- [ ] Bộ cặp bẫy miền xác định không bao giờ cho equal sai
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-07-symbolic/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Rút gọn có bước và giải phương trình

**Mã:** `PK-07.M3` · **Giai đoạn:** 2 · **Ước lượng:** 13 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

**Mở khóa:** [`phys-mech` M4](pk-15-phys-mech.md#m4), [`olympiad-tools` M1](pk-40-olympiad-tools.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-07.M3.T1` | Bộ luật rút gọn, Step có khóa i18n, giả thiết | 8 |
| `PK-07.M3.T2` | solve tuyến tính, đa thức bậc thấp | 5 |

**Tiêu chí nghiệm thu**

- [ ] simplify giữ giá trị số tại điểm ngẫu nhiên
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-07-symbolic/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Backend CAS đầy đủ

**Mã:** `PK-07.M4` · **Giai đoạn:** 3 · **Ước lượng:** 11 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-07.M4.T1` | Giao diện CasBackend, SymPy qua Pyodide trong Worker, dựng đối tượng từ AST | 7 |
| `PK-07.M4.T2` | Tích phân lớp bài hỗ trợ | 4 |

**Tiêu chí nghiệm thu**

- [ ] Không chuỗi người dùng nào đi vào sympify; entry nặng không lọt vào bundle cơ bản
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-07-symbolic/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Bộ cặp tương đương và không tương đương, gồm bẫy miền xác định.
- Thuộc tính: `parse(print(e))` tương đương `e`; `simplify` giữ giá trị số tại điểm ngẫu nhiên.
- Đạo hàm so với sai phân số.
- Fuzz bộ phân tích: không treo, không ném lỗi không có mã.

## Rủi ro và câu hỏi mở

- CAS tự viết dễ phình vô hạn: chốt danh sách lớp biểu thức được hỗ trợ.
- Phân tích LaTeX tự do rất khó; chỉ hỗ trợ tập con mà `MathInput` sinh ra.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Nội dung dạy học (dữ liệu, mô hình, quy ước) đã được người có chuyên môn rà soát.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
