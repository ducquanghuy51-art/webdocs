# Kế hoạch PK-45 `mol-render`

> Phân tử 2D, 3D, orbital, tinh thể, protein, mũi tên cong, Newman, Fischer.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-45-mol-render.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L2 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | L |
| Số mốc, số công việc | 4 mốc, 12 công việc |
| Ước lượng | 45 ngày công; khoảng 15 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`chem-structure`](pk-22-chem-structure.md), [`scene3d`](pk-44-scene3d.md), [`a11y`](pk-63-a11y.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Phân tử 2D | 3 | 9 | R4 |
| [M2](#m2) | Phân tử 3D | 3 | 9 | R4 |
| [M3](#m3) | Cơ chế và phép chiếu | 3 | 16 | R4 |
| [M4](#m4) | Orbital, tinh thể, protein | 4 | 11 | R4 |

## Quyết định phải chốt

| ADR | Chủ đề | Chốt trước |
|---|---|---|
| [24](../03-quyet-dinh-adr.md) | Trình xem phân tử 3D | M2 |

<a id="m1"></a>

## M1: Phân tử 2D

**Mã:** `PK-45.M1` · **Giai đoạn:** 3 · **Ước lượng:** 9 ngày công

**Chờ:** [`a11y` M1](pk-63-a11y.md#m1), [`chem-structure` M1](pk-22-chem-structure.md#m1), [`infra` M2](pk-00-infra.md#m2), [`scene3d` M1](pk-44-scene3d.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-45.M1.T1` | depictSVG lúc build | 4 |
| `PK-45.M1.T2` | Tô sáng và chủ đề | 2 |
| `PK-45.M1.T3` | Lewis | 3 |

**Tiêu chí nghiệm thu**

- [ ] Trang chỉ có hình tĩnh không tải WASM
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-45-mol-render/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Phân tử 3D

**Mã:** `PK-45.M2` · **Giai đoạn:** 3 · **Ước lượng:** 9 ngày công

**Chờ:** [`scene3d` M1](pk-44-scene3d.md#m1); và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-45.M2.T1` | Spike 3Dmol.js và Mol* | 2 |
| `PK-45.M2.T2` | Molecule3D | 7 |

**Tiêu chí nghiệm thu**

- [ ] Một thư viện được chọn làm mặc định
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-45-mol-render/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Cơ chế và phép chiếu

**Mã:** `PK-45.M3` · **Giai đoạn:** 3 · **Ước lượng:** 16 ngày công

**Chờ:** [`chem-structure` M3](pk-22-chem-structure.md#m3), [`mol-render` M1](pk-45-mol-render.md#m1); và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-45.M3.T1` | Mô hình cơ chế và validateMechanism | 4 |
| `PK-45.M3.T2` | Bố cục mũi tên cong, điểm chỉnh tay | 4 |
| `PK-45.M3.T3` | Trình phát bước | 2 |
| `PK-45.M3.T4` | Newman, Fischer, Haworth, ghế | 6 |

**Tiêu chí nghiệm thu**

- [ ] Mọi cơ chế qua kiểm tra bảo toàn electron
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-45-mol-render/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Orbital, tinh thể, protein

**Mã:** `PK-45.M4` · **Giai đoạn:** 4 · **Ước lượng:** 11 ngày công

**Chờ:** [`chem-structure` M4](pk-22-chem-structure.md#m4), [`mol-render` M2](pk-45-mol-render.md#m2); và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-45.M4.T1` | OrbitalView | 4 |
| `PK-45.M4.T2` | CrystalView | 3 |
| `PK-45.M4.T3` | ProteinViewer | 4 |

**Tiêu chí nghiệm thu**

- [ ] Dữ liệu protein tự host có giấy phép
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-45-mol-render/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Hồi quy hình ảnh cho bộ phân tử chuẩn.
- Cấu hình R/S suy ngược từ hình chiếu khớp `chem-structure.chirality`.
- Mọi cơ chế trong nội dung qua `validateMechanism` trong CI.

## Rủi ro và câu hỏi mở

- Bố cục mũi tên cong đẹp tự động rất khó; cho tác giả chỉnh điểm điều khiển.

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

Gói này đang giữ 34 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-45-mol-render.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
