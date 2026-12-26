# Sách mẫu và sách thử

Thư mục này **không dành cho sách thật** (nơi để sách thật chưa quyết). Mỗi cuốn là một thư mục tự chứa, cách đặt tên và cấu trúc ở [docs/authoring/book-structure.md](../../docs/authoring/book-structure.md). **Cả bảy cuốn đều đang được test dùng: không xóa, không đổi tên, không đổi `id` nếu chưa sửa test tương ứng.**

| Cuốn (thư mục = `id`) | Dùng để làm gì | Test và công cụ dùng nó |
|---|---|---|
| `derivative` | Cuốn mẫu đầu tiên (M0 đến M1): 2 chương, hình, ảnh, đọc thử; nền cho bài đọc, mục lục, thư viện | `images`, `library`, `navigation`, `opening-blocks`, `package`, `reading-options` |
| `derivative-showcase` | Chương mẫu để xem bố cục ở M1: đề từ (`Epigraph`) và đoạn dẫn (`Lead`) | `navigation`, `opening-blocks` |
| `calculus-intro` | Sách nhỏ cho đăng sách, quyền đọc và tìm kiếm: bìa, trang phụ, danh sách định lý, bài `free` và bài khóa | `publish`, `publish-ids`, `prune`, `versioning`, `reader-gate`, `search`, `supabase`, `m3-acceptance`, `extra-pages`, `test:host` |
| `block-samples` | "Sách thử khối": mỗi loại khối, hình, ảnh, mô phỏng, âm thanh, 3D có một bài rời | `figures`, `images`, `media`, `simulation`, `simulation-ts`, `molecule`, `solid`, `test:host` |
| `calculus-models` | **Sách kiểm thử đầy đủ** "Giải tích qua mô hình": mọi khối và tính năng trong một cuốn có bìa, 5 chương, đầu và cuối sách; trang "Sổ kiểm tính năng". Nội dung do AI soạn, **chỉ để kiểm tính năng, không để bán** | `calculus-models`, `test:host` |
| `modern-sample` | Cuốn nhỏ khai `theme: modern` (M7 nhóm 2): 2 chương, trang đầu sách, ghi chú, định nghĩa, định lý, ví dụ, hình. Nội dung do AI soạn để thử giao diện | `modern-theme`, `test:host` |
| `notebook-sample` | Cuốn nhỏ khai `theme: notebook` (M8 nhóm 2): 2 chương, trang đầu sách, ghi chú, định nghĩa, định lý, ví dụ, lưu ý, hình, bài tập có lời giải, công thức có chữ tiếng Việt. Nội dung do AI soạn để thử giao diện | `notebook-theme`, `test:host` |

Thêm một cuốn thử mới: tạo thư mục ngang hàng, ghi một dòng vào bảng này.
