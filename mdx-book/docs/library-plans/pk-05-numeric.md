# Kế hoạch PK-05 `numeric`

> Số học chính xác, thập phân, khoảng, số phức, đại số tuyến tính, nghiệm, tích phân, ODE, FFT, tối ưu, nội suy.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-05-numeric.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L0 |
| Bắt đầu ở giai đoạn | 1 |
| Cỡ theo kiến trúc | XL |
| Số mốc, số công việc | 5 mốc, 13 công việc |
| Ước lượng | 58 ngày công; khoảng 19 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md) |
| Gói phụ thuộc cố định vào gói này | [`units`](pk-04-units.md), [`probstats`](pk-06-probstats.md), [`symbolic`](pk-07-symbolic.md), [`geom`](pk-08-geom.md), [`topo`](pk-09-topo.md), [`discrete`](pk-11-discrete.md), [`sim-core`](pk-14-sim-core.md), [`phys-mech`](pk-15-phys-mech.md), [`phys-waves-optics`](pk-16-phys-waves-optics.md), [`phys-fields`](pk-17-phys-fields.md), [`phys-modern`](pk-19-phys-modern.md), [`chem-core`](pk-21-chem-core.md), [`spectra`](pk-23-spectra.md), [`ml-lab`](pk-32-ml-lab.md), [`gfx-lab`](pk-35-gfx-lab.md), [`olympiad-tools`](pk-40-olympiad-tools.md), [`plotkit`](pk-42-plotkit.md), [`circuitkit`](pk-46-circuitkit.md) |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Số chính xác và đại số tuyến tính cơ bản | 1 | 9 | R1, R2a, R2b |
| [M2](#m2) | Nghiệm, tích phân, đa thức | 1 | 9 | R1, R2a, R2b |
| [M3](#m3) | ODE và spline | 1 | 9 | R2a |
| [M4](#m4) | Phổ trị, FFT, tối ưu | 2 | 19 | R4 |
| [M5](#m5) | Khoảng, thập phân, vi phân tự động | 3 | 12 | R4 |

<a id="m1"></a>

## M1: Số chính xác và đại số tuyến tính cơ bản

**Mã:** `PK-05.M1` · **Giai đoạn:** 1 · **Ước lượng:** 9 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`infra` M2](pk-00-infra.md#m2).

**Mở khóa:** 18 mốc ở các gói khác.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-05.M1.T1` | Rational (BigInt) có giới hạn chữ số, Complex | 3 |
| `PK-05.M1.T2` | Matrix theo Field, rref có bước, LU, solveLinear, số điều kiện | 6 |

**Tiêu chí nghiệm thu**

- [ ] Ma trận Hilbert và gần suy biến trả chẩn đoán; A nhân nghiệm xấp xỉ b
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-05-numeric/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Nghiệm, tích phân, đa thức

**Mã:** `PK-05.M2` · **Giai đoạn:** 1 · **Ước lượng:** 9 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

**Mở khóa:** [`probstats` M1](pk-06-probstats.md#m1), [`geom` M1](pk-08-geom.md#m1), [`spectra` M1](pk-23-spectra.md#m1), [`olympiad-tools` M1](pk-40-olympiad-tools.md#m1), [`plotkit` M1](pk-42-plotkit.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-05.M2.T1` | Chia đôi, Newton, Brent, tích phân thích nghi | 5 |
| `PK-05.M2.T2` | polyRoots, đa thức, nội suy Lagrange | 4 |

**Tiêu chí nghiệm thu**

- [ ] Bộ nghiệm đã biết đạt; mọi thuật toán lặp nhận ngân sách bước
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-05-numeric/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: ODE và spline

**Mã:** `PK-05.M3` · **Giai đoạn:** 1 · **Ước lượng:** 9 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

**Mở khóa:** [`sim-core` M1](pk-14-sim-core.md#m1), [`circuitkit` M2](pk-46-circuitkit.md#m2).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-05.M3.T1` | Euler, RK4, RK45, symplectic, Verlet | 5 |
| `PK-05.M3.T2` | Spline, biến thể ghi vào bộ đệm, worker wrapper | 4 |

**Tiêu chí nghiệm thu**

- [ ] Bậc hội tụ đo thực nghiệm khớp lý thuyết
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-05-numeric/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Phổ trị, FFT, tối ưu

**Mã:** `PK-05.M4` · **Giai đoạn:** 2 · **Ước lượng:** 19 ngày công

**Chờ:** [`numeric` M1](pk-05-numeric.md#m1); và M3 của gói này.

**Mở khóa:** [`phys-waves-optics` M4](pk-16-phys-waves-optics.md#m4), [`ml-lab` M1](pk-32-ml-lab.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-05.M4.T1` | Phân rã QR và fixture ma trận khó | 3 |
| `PK-05.M4.T2` | Spike bọc cài đặt eigen, SVD có sẵn hay tự viết | 2 |
| `PK-05.M4.T3` | eigen gồm ca trị riêng lặp và phức | 4 |
| `PK-05.M4.T4` | SVD và kiểm thử dựng lại | 3 |
| `PK-05.M4.T5` | FFT tại chỗ, gradient, Nelder-Mead, BFGS | 7 |

**Tiêu chí nghiệm thu**

- [ ] Dựng lại A từ SVD trong dung sai; ifft của fft trả dữ liệu gốc; ca trị riêng lặp đạt
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-05-numeric/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m5"></a>

## M5: Khoảng, thập phân, vi phân tự động

**Mã:** `PK-05.M5` · **Giai đoạn:** 3 · **Ước lượng:** 12 ngày công

**Chờ:** không có mốc ngoài gói; và M4 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-05.M5.T1` | Số học khoảng, thập phân tùy độ chính xác | 8 |
| `PK-05.M5.T2` | autodiff | 4 |

**Tiêu chí nghiệm thu**

- [ ] Khoảng luôn chứa giá trị đúng trên kiểm thử thuộc tính
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-05-numeric/m5.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Nghiệm đã biết và ma trận khó (Hilbert, gần suy biến, giá trị riêng lặp).
- Thuộc tính: `A·solve(A,b) ≈ b`; `U·diag(S)·Vᵀ ≈ A`; `ifft(fft(x)) ≈ x`.
- Bậc hội tụ đo thực nghiệm của Euler, RK4, Simpson.
- Số học khoảng luôn bao giá trị đúng tính bằng thập phân độ chính xác cao.

## Rủi ro và câu hỏi mở

- Cỡ XL: chỉ làm mô-đun khi có component cần.
- Eigen và SVD tự viết dễ sai ở ca suy biến; cân nhắc bọc một cài đặt đã được kiểm chứng.

## Cổng hoàn thành gói

- [ ] API công khai ổn định, có kiểu đầy đủ; README nêu mục đích, API, ví dụ, giới hạn, mã nhóm component phục vụ.
- [ ] Tuân theo hợp đồng chung liên quan (`Widget`, `Sim`, `Trace`, `Checker`, `Registry`).
- [ ] Bộ kiểm thử ở mục 7 chạy trong CI.
- [ ] Đã đo kích thước và khai báo nơi chạy.
- [ ] Không vi phạm ranh giới lớp (kiểm tra tự động).
- [ ] Giấy phép của gói và phụ thuộc đã được xác nhận.
- [ ] Nội dung dạy học (dữ liệu, mô hình, quy ước) đã được người có chuyên môn rà soát.
- [ ] **Kiểm chứng thực tế:** có file MDX dùng gói thật, hiển thị được trong trình duyệt, người nghiệm thu đã tự xem và xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).

## Component chờ phân công

Gói này đang giữ 96 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-05-numeric.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
