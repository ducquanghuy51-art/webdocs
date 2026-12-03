# Quy ước phiên bản

Dành cho **bên dùng thư viện** (web hoặc công cụ cài gói `mdx-books`) để biết khi nào cần sửa mã của mình.

## 1. Số phiên bản của gói

Dạng `0.X.Y` (thư viện chưa ra bản 1.0):

| Đổi | Khi nào | Bên dùng phải làm gì |
|---|---|---|
| `0.X` tăng | Có thay đổi **làm mã của bên dùng phải sửa**: đổi tên hay chữ ký hàm, bỏ một lối vào, đổi cách ghi dữ liệu không tương thích | Đọc [changelog.md](changelog.md), sửa theo, rồi mới nâng |
| `0.X.Y`, `Y` tăng | Sửa lỗi, thêm tính năng **không phá vỡ** cách dùng cũ | Nâng được ngay |

Gói luôn được cài **đúng một phiên bản** (ví dụ `0.24.0`), không dùng khoảng rộng như `^0` hay `*`, cho tới khi có kho gói và bản 1.0.

## 2. Hai số hợp đồng dữ liệu

Dữ liệu sách đã đăng có hai số riêng, **không đi theo số của gói**:

| Số | Nằm ở | Hiện là | Tăng khi |
|---|---|---|---|
| `FORMAT_VERSION` | `book.json`, từng `lessons/<id>.json` (`formatVersion`); hằng số trong `mdx-books/core` | **11** | Dạng JSON của bài hoặc sách đổi không tương thích (thêm loại nút, đổi tên trường) |
| `publishFormat` | `current.json`, `manifest.json`, `provenance.json`; hằng số `PUBLISH_FORMAT` | **1** | Cách bố trí thư mục đã đăng hoặc dạng `manifest.json` đổi không tương thích |

Quy tắc:

- **`publishFormat` lạ thì từ chối.** Cổng đọc và các lệnh coi `current.json` và `manifest.json` có số khác số của gói là sách không đọc được (cổng trả "không có"), không đoán.
- **Đọc `FORMAT_VERSION`:** thư viện hiện **không** tự kiểm `formatVersion` lúc đọc bài; bên dùng nên so `formatVersion` của bài với `FORMAT_VERSION` của gói đã cài (ví dụ ở [host-guide.md](host-guide.md)). Từ 10 (thêm `Simulation`), quy tắc cho bên đọc: **từ chối khi `formatVersion` LỚN HƠN số của gói** (sách dựng bằng thư viện mới hơn); **số nhỏ hơn vẫn đọc được** khi dạng cũ vẫn là một phần của dạng mới. Mỗi bản đăng ghi `formatVersion` trong `manifest.json` nên biết được bản nào dựng bằng định dạng nào.
- Thêm trường **tùy chọn** vào dữ liệu không phải thay đổi phá vỡ: không tăng số. Ví dụ: mô phỏng viết bằng TypeScript (`*.sim.ts`, gói 0.29.0) cho ra cùng một mô phỏng HTML nên `FORMAT_VERSION` giữ 11.
- Mỗi lần tăng một trong hai số đều phải có dòng trong [changelog.md](changelog.md) nói rõ cách chuyển.

## 3. Điều thư viện hứa

- Lối vào công khai: `mdx-books/core`, `/compiler`, `/reader`, `/server`, `/themes/classic.css`, `/themes/modern.css`, `/themes/notebook.css`, lệnh `mdx-books`. Thứ không xuất ra từ các lối vào này không được hứa gì.
- Tên thuộc tính `data-block`, `data-part` của thành phần đọc là phần của giao diện với theme: đổi tên là thay đổi phá vỡ.
- Thay đổi phá vỡ chỉ xảy ra ở `0.X` tăng và luôn có dòng trong changelog.