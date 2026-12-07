# Kế hoạch PK-10 `graphs`

> Cấu trúc đồ thị, thuật toán, luồng, ghép cặp, bố cục.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-10-graphs.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 2 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 7 công việc |
| Ước lượng | 33 ngày công; khoảng 11 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md) |
| Gói phụ thuộc cố định vào gói này | [`topo`](pk-09-topo.md), [`algo-lib`](pk-25-algo-lib.md), [`net-sim`](pk-28-net-sim.md), [`vcs-lab`](pk-37-vcs-lab.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Mô hình, duyệt, bố cục cây | 2 | 7 | R2b |
| [M2](#m2) | Đường đi, MST, thành phần, bố cục lực | 2 | 12 | R2b |
| [M3](#m3) | Luồng, ghép cặp, tô màu | 3 | 8 | R4 |
| [M4](#m4) | Tính phẳng | 4 | 6 | R4 |

<a id="m1"></a>

## M1: Mô hình, duyệt, bố cục cây

**Mã:** `PK-10.M1` · **Giai đoạn:** 2 · **Ước lượng:** 7 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

**Mở khóa:** [`topo` M1](pk-09-topo.md#m1), [`algo-lib` M1](pk-25-algo-lib.md#m1), [`net-sim` M1](pk-28-net-sim.md#m1), [`vcs-lab` M1](pk-37-vcs-lab.md#m1), [`vizkit` M2](pk-48-vizkit.md#m2), [`editorkit` M3](pk-50-editorkit.md#m3).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-10.M1.T1` | Graph, phân tích đầu vào, thứ tự duyệt xác định | 3 |
| `PK-10.M1.T2` | BFS, DFS, layoutTree, bộ sinh đồ thị | 4 |

**Tiêu chí nghiệm thu**

- [ ] So vét cạn trên đồ thị nhỏ; bố cục tất định
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-10-graphs/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Đường đi, MST, thành phần, bố cục lực

**Mã:** `PK-10.M2` · **Giai đoạn:** 2 · **Ước lượng:** 12 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`algo-lib` M2](pk-25-algo-lib.md#m2), [`net-sim` M3](pk-28-net-sim.md#m3), [`compiler-lab` M2](pk-30-compiler-lab.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-10.M2.T1` | Dijkstra, Bellman-Ford, Floyd, MST, topo, SCC, cầu | 7 |
| `PK-10.M2.T2` | layoutForce theo hạt giống, layoutLayered | 5 |

**Tiêu chí nghiệm thu**

- [ ] Đồ thị biên đạt; bố cục ổn định khi thêm cạnh
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-10-graphs/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Luồng, ghép cặp, tô màu

**Mã:** `PK-10.M3` · **Giai đoạn:** 3 · **Ước lượng:** 8 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

**Mở khóa:** [`algo-lib` M4](pk-25-algo-lib.md#m4).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-10.M3.T1` | maxFlow, minCut, matching | 5 |
| `PK-10.M3.T2` | Tô màu có giới hạn, Euler | 3 |

**Tiêu chí nghiệm thu**

- [ ] Luồng cực đại bằng lát cắt cực tiểu trên kiểm thử thuộc tính
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-10-graphs/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Tính phẳng

**Mã:** `PK-10.M4` · **Giai đoạn:** 4 · **Ước lượng:** 6 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-10.M4.T1` | Kiểm tra phẳng kèm chứng cứ (đánh giá bọc thư viện) | 6 |

**Tiêu chí nghiệm thu**

- [ ] Nhận đúng K5 và K3,3
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-10-graphs/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- So thuật toán nhanh với vét cạn trên đồ thị ngẫu nhiên nhỏ.
- Định lý luồng cực đại bằng lát cắt cực tiểu làm bất biến.
- Đồ thị rỗng, một đỉnh, không liên thông, khuyên, đa cạnh.
- Ảnh chụp bố cục với hạt giống cố định.

## Rủi ro và câu hỏi mở

- Ranh giới với `algo-lib` dễ trùng mã: `algo-lib` viết bản có vệt riêng và kiểm thử đối chiếu với `graphs`.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Nội dung dạy học (dữ liệu, mô hình, quy ước) đã được người có chuyên môn rà soát.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
