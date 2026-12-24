# Kế hoạch PK-37 `vcs-lab`

> Mô hình đối tượng Git, lệnh, merge, rebase, xung đột.

[Mục lục kế hoạch](../README.md) · [Đặc tả thư viện](pk-37-vcs-lab.md)

| Thuộc tính | Giá trị |
|---|---|
| Lớp | L1 |
| Bắt đầu ở giai đoạn | 3 |
| Cỡ theo kiến trúc | M |
| Số mốc, số công việc | 4 mốc, 4 công việc |
| Ước lượng | 18 ngày công; khoảng 6 tuần cho một người, gồm dự phòng |
| Phụ thuộc cố định | [`core`](pk-01-core.md), [`graphs`](pk-10-graphs.md), [`trace`](pk-24-trace.md) |
| Gói phụ thuộc cố định vào gói này | Không |

## Bảng mốc

| Mốc | Nội dung | GĐ | Ngày công | Phát hành |
|---|---|---|---|---|
| [M1](#m1) | Đối tượng và đồ thị | 3 | 6 | R4 |
| [M2](#m2) | Merge và xung đột | 3 | 5 | R4 |
| [M3](#m3) | Viết lại lịch sử | 3 | 4 | R4 |
| [M4](#m4) | Remote và chấm bài | 4 | 3 | R4 |

<a id="m1"></a>

## M1: Đối tượng và đồ thị

**Mã:** `PK-37.M1` · **Giai đoạn:** 3 · **Ước lượng:** 6 ngày công

**Chờ:** [`core` M1](pk-01-core.md#m1), [`graphs` M1](pk-10-graphs.md#m1), [`infra` M2](pk-00-infra.md#m2), [`trace` M1](pk-24-trace.md#m1).

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-37.M1.T1` | Blob, tree, commit, ref, ba vùng, commit, branch, graph | 6 |

**Tiêu chí nghiệm thu**

- [ ] Id xác định
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-37-vcs-lab/m1.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m2"></a>

## M2: Merge và xung đột

**Mã:** `PK-37.M2` · **Giai đoạn:** 3 · **Ước lượng:** 5 ngày công

**Chờ:** không có mốc ngoài gói; và M1 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-37.M2.T1` | diff Myers, three-way, conflicts | 5 |

**Tiêu chí nghiệm thu**

- [ ] Khớp git thật trong CI
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-37-vcs-lab/m2.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m3"></a>

## M3: Viết lại lịch sử

**Mã:** `PK-37.M3` · **Giai đoạn:** 3 · **Ước lượng:** 4 ngày công

**Chờ:** không có mốc ngoài gói; và M2 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-37.M3.T1` | rebase, reset, cherry-pick, revert, stash | 4 |

**Tiêu chí nghiệm thu**

- [ ] Rebase giữ nội dung cuối
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-37-vcs-lab/m3.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

<a id="m4"></a>

## M4: Remote và chấm bài

**Mã:** `PK-37.M4` · **Giai đoạn:** 4 · **Ước lượng:** 3 ngày công

**Chờ:** không có mốc ngoài gói; và M3 của gói này.

| Mã việc | Công việc | Ngày công |
|---|---|---|
| `PK-37.M4.T1` | Remote mô phỏng, checkGoal | 3 |

**Tiêu chí nghiệm thu**

- [ ] Chấm theo hình dạng đồ thị
- [ ] **Kiểm chứng thực tế:** `apps/playground/kiem-chung/PK-37-vcs-lab/m4.mdx` hiển thị được trong trình duyệt và người nghiệm thu đã xem, xác nhận ([quy tắc](../10-kiem-chung-mdx.md)).
- [ ] Đạt định nghĩa "xong" mức mốc trong [quy trình](../01-quy-trinh-chat-luong.md#3-định-nghĩa-xong).

## Kiểm thử bắt buộc của gói

Chép từ đặc tả. Mỗi ý áp dụng từ mốc đầu tiên có phần chức năng tương ứng.

- Kịch bản đối chiếu với `git` thật trong CI: so cấu trúc đồ thị và nội dung tệp sau cùng.
- Hợp nhất ba chiều với ca xung đột, xóa-sửa, thêm-thêm.
- Rebase giữ nội dung cuối.

## Rủi ro và câu hỏi mở

- Hành vi lệch với Git thật gây dạy sai; kiểm thử đối chiếu là bắt buộc.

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

Gói này đang giữ 43 mã chờ phân công (danh sách ở mục 6 của [đặc tả](pk-37-vcs-lab.md)). Ước lượng ở trên **chưa** tính công cho các mã này. Xử lý theo [quy trình phân công](../08-phan-cong-component.md).
