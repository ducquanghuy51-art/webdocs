# Kế hoạch PK-32 `ml-lab`

> Hồi quy, cây, k-means, PCA, mạng nơ-ron, tăng cường, tokenizer.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-32-ml-lab.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 4 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 14 công việc |
| Ước lượng | 53 ngày công; khoảng 17 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`numeric`](pk-05-numeric.md), [`probstats`](pk-06-probstats.md), [`trace`](pk-24-trace.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Cơ bản | 4 | 12 | R4 |
| [M2](#m2) | Cây, PCA, mạng nơ-ron | 4 | 20 | R4 |
| [M3](#m3) | RL và tokenizer | 4 | 9 | R4 |
| [M4](#m4) | Chú ý và mô hình thật | 4 | 12 | R4 |

<a id="m1"></a>

## M1: Cơ bản

**Mã:** `PK-32.M1` · **Giai đoạn:** 4 · **Ước lượng:** 12 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2), [`numeric` M1](pk-05-numeric.md#m1), [`numeric` M4](pk-05-numeric.md#m4), [`probstats` M1](pk-06-probstats.md#m1), [`probstats` M2](pk-06-probstats.md#m2), [`trace` M1](pk-24-trace.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-32.M1.T1` | Stepper và dữ liệu tổng hợp | 3 |
| `PK-32.M1.T2` | Hồi quy | 3 |
| `PK-32.M1.T3` | k-NN và k-means | 3 |
| `PK-32.M1.T4` | Chỉ số đánh giá | 3 |

**Tiêu chí nghiệm thu**

- [ ] Hàm mục tiêu k-means không tăng
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-32-ml-lab/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Cây, PCA, mạng nơ-ron

**Mã:** `PK-32.M2` · **Giai đoạn:** 4 · **Ước lượng:** 20 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-32.M2.T1` | Cây quyết định và rừng | 4 |
| `PK-32.M2.T2` | PCA | 2 |
| `PK-32.M2.T3` | SVM và Naive Bayes | 4 |
| `PK-32.M2.T4` | Tensor và lớp | 3 |
| `PK-32.M2.T5` | Lan truyền ngược có vệt | 4 |
| `PK-32.M2.T6` | Bộ tối ưu, huấn luyện, kiểm gradient | 3 |

**Tiêu chí nghiệm thu**

- [ ] Gradient khớp sai phân
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-32-ml-lab/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: RL và tokenizer

**Mã:** `PK-32.M3` · **Giai đoạn:** 4 · **Ước lượng:** 9 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-32.M3.T1` | GridWorld, Q-learning, bandit | 5 |
| `PK-32.M3.T2` | BPE tiếng Việt | 4 |

**Tiêu chí nghiệm thu**

- [ ] BPE khứ hồi đúng văn bản NFC
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-32-ml-lab/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Chú ý và mô hình thật

**Mã:** `PK-32.M4` · **Giai đoạn:** 4 · **Ước lượng:** 12 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-32.M4.T1` | Attention đồ chơi, sampling | 4 |
| `PK-32.M4.T2` | Entry ONNX hoặc Transformers.js, kiểm giấy phép mô hình | 8 |

**Tiêu chí nghiệm thu**

- [ ] Mô hình thật chỉ tải sau khi người đọc đồng ý
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-32-ml-lab/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Gradient lan truyền ngược so sai phân hữu hạn.
- Hồi quy giải đóng so gradient descent.
- k-means: hàm mục tiêu không tăng.
- PCA so `numeric/svd`; chỉ số so bảng tính tay.

## Rủi ro và câu hỏi mở

- Giấy phép mô hình và kích thước tải.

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

Gói này đang giữ 7 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-32-ml-lab.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
