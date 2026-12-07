# Kế hoạch PK-25 `algo-lib`

> Cấu trúc dữ liệu và thuật toán phát sự kiện vệt.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-25-algo-lib.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | XL |
| Số mốc, số công việc | 4 mốc, 20 công việc |
| Ước lượng | 85 ngày công; khoảng 27 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`trace`](pk-24-trace.md), [`graphs`](pk-10-graphs.md), [`discrete`](pk-11-discrete.md), [`geom`](pk-08-geom.md) |
| Gói phụ thuộc cố định vào gói này | [`gfx-lab`](pk-35-gfx-lab.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Khung tracer và sắp xếp | 2 | 19 | R2b |
| [M2](#m2) | Cây, đống, băm, đồ thị | 2 | 22 | R2b |
| [M3](#m3) | DP, tham lam, quay lui, xâu | 3 | 24 | R4 |
| [M4](#m4) | Nâng cao và Olympic | 4 | 20 | R4 |

<a id="m1"></a>

## M1: Khung tracer và sắp xếp

**Mã:** `PK-25.M1` · **Giai đoạn:** 2 · **Ước lượng:** 19 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`discrete` M1](pk-11-discrete.md#m1), [`geom` M1](pk-08-geom.md#m1), [`graphs` M1](pk-10-graphs.md#m1), [`infra` M2](pk-00-infra.md#m2), [`trace` M1](pk-24-trace.md#m1).

**Mở khóa:** [`gfx-lab` M1](pk-35-gfx-lab.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-25.M1.T1` | AlgorithmDef, Tracer, giả mã có id, bộ sinh dữ liệu | 5 |
| `PK-25.M1.T2` | Sắp xếp | 6 |
| `PK-25.M1.T3` | Tìm kiếm và biến thể biên | 2 |
| `PK-25.M1.T4` | Ngăn xếp, hàng đợi | 2 |
| `PK-25.M1.T5` | Khung đối chiếu ngẫu nhiên và examples/ | 4 |

**Tiêu chí nghiệm thu**

- [ ] Mọi thuật toán đạt đối chiếu; mọi PseudoLineId tồn tại
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-25-algo-lib/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Cây, đống, băm, đồ thị

**Mã:** `PK-25.M2` · **Giai đoạn:** 2 · **Ước lượng:** 22 ngày công

**Chờ:** [`graphs` M2](pk-10-graphs.md#m2); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-25.M2.T1` | BST và AVL | 4 |
| `PK-25.M2.T2` | Cây đỏ đen | 3 |
| `PK-25.M2.T3` | B-cây | 3 |
| `PK-25.M2.T4` | Đống và băm | 4 |
| `PK-25.M2.T5` | Duyệt, đường đi, MST, topo | 8 |

**Tiêu chí nghiệm thu**

- [ ] Bất biến cấu trúc đúng sau mọi thao tác
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-25-algo-lib/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: DP, tham lam, quay lui, xâu

**Mã:** `PK-25.M3` · **Giai đoạn:** 3 · **Ước lượng:** 24 ngày công

**Chờ:** [`discrete` M2](pk-11-discrete.md#m2), [`geom` M3](pk-08-geom.md#m3); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-25.M3.T1` | Quy hoạch động | 6 |
| `PK-25.M3.T2` | Tham lam | 4 |
| `PK-25.M3.T3` | Quay lui | 4 |
| `PK-25.M3.T4` | Thuật toán xâu | 4 |
| `PK-25.M3.T5` | Hình học | 3 |
| `PK-25.M3.T6` | Số học | 3 |

**Tiêu chí nghiệm thu**

- [ ] Thuật toán tối ưu khớp vét cạn trên dữ liệu nhỏ
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-25-algo-lib/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Nâng cao và Olympic

**Mã:** `PK-25.M4` · **Giai đoạn:** 4 · **Ước lượng:** 20 ngày công

**Chờ:** [`graphs` M3](pk-10-graphs.md#m3); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-25.M4.T1` | Segment tree, Fenwick, DSU | 4 |
| `PK-25.M4.T2` | Cấu trúc nâng cao | 5 |
| `PK-25.M4.T3` | Luồng và ghép cặp có vệt | 3 |
| `PK-25.M4.T4` | Ngẫu nhiên, streaming, nén | 8 |

**Tiêu chí nghiệm thu**

- [ ] Báo cáo độ phủ TDS, TAL cập nhật
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-25-algo-lib/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- So kết quả với cài đặt chuẩn trên hàng nghìn đầu vào ngẫu nhiên; so thuật toán tối ưu với vét cạn.
- Bất biến cấu trúc sau mỗi thao tác (cân bằng AVL, tính chất đỏ đen, heap).
- Mã trong `examples/` chạy thật và cho cùng kết quả.
- Vệt xác định; mọi `PseudoLineId` được phát đều tồn tại.

## Rủi ro và câu hỏi mở

- Cỡ XL: định nghĩa "xong" cho một thuật toán (mã, giả mã, vệt, test, mô tả) và làm theo lô ưu tiên T0.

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

Gói này đang giữ 18 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-25-algo-lib.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
