# Cấu trúc một cuốn sách

**Đã được chủ dự án duyệt.** Từ M0 bước 2, công cụ đã đọc cấu trúc này (lệnh `npm run book:build -- <thư mục sách>`). Ví dụ trong tài liệu chưa chạy thử nguyên văn; bảng lỗi ở mục 7 đã được cài đặt nhưng mới kiểm thử một phần. Sách mẫu chạy được ở `books/derivative/`. Web xem trước tự liệt kê mọi cuốn trong `books/`; thư mục con nào không có `book.yaml` cũng hiện ra kèm lỗi. Khi chép một cuốn để thử, nhớ đổi `id` trong `book.yaml`, nếu không cả bản gốc và bản chép đều báo trùng `id`. Cách viết nội dung bài ở [syntax.md](syntax.md).

## 1. Thư mục

Sách gồm **chương**, chương gồm **bài**, mỗi bài là một trang. Công cụ phải đọc được sách ở thư mục bất kỳ; trong dự án này chỉ để sách mẫu và sách thử, ở `books/`.

Có nhiều cuốn thì để **ngang hàng**, mỗi cuốn một thư mục tự chứa:

```
books/
  derivative/
    book.yaml
    ...
  graph-theory/
    book.yaml
    ...
```

(Tên cuốn là ví dụ.) `id` trong `book.yaml` không trùng giữa các cuốn, nên đặt giống tên thư mục. Quy ước "`id` không trùng" cho chương, bài, khối chỉ tính trong từng cuốn, nên hai cuốn được dùng `id` bài giống nhau. Sách trong `books/` được lưu vào git, nên chỉ đưa vào file thật sự cần, nhất là với ảnh lớn và video.

Dưới đây là bên trong một cuốn:

```
books/derivative/
  book.yaml
  images/
    cover.jpg
  chapter-01/
    chapter.yaml
    01-tangent-line/
      lesson.mdx
      secant.fig.ts
      images/
        graph.png
    02-rules/
      lesson.mdx
  chapter-02/
    chapter.yaml
    01-monotonicity/
      lesson.mdx
```

| Thành phần | Bắt buộc | Ghi chú |
|---|---|---|
| `book.yaml` | Có | Ở gốc thư mục sách |
| Thư mục chương | Có ít nhất một | Chứa `chapter.yaml` và các thư mục bài |
| Thư mục bài | Mỗi chương có ít nhất một | Chứa đúng một `lesson.mdx` |
| `*.fig.ts` | Không | Mỗi file một hình, đặt cạnh `lesson.mdx`; cách viết ở [syntax.md](syntax.md), mục `Figure`. Thư mục sách có hình phải nằm trong dự án đã cài thư viện vẽ |
| `*.mp3`, `*.m4a`, `*.ogg`, `*.wav` (âm thanh) | Không | File âm thanh của bài (tối đa 10 MB), dùng bằng thẻ `Audio` (xem [syntax.md](syntax.md)). Nằm trong thư mục bài |
| `*.html` (mô phỏng) | Không | File mô phỏng tự đủ của bài, ví dụ `pendulum.html`; dùng bằng thẻ `Simulation` (xem [syntax.md](syntax.md)). Nằm ngay trong thư mục bài, cạnh `lesson.mdx` |
| `*.sim.ts` (mô phỏng TypeScript) | Không | Mô phỏng viết bằng TypeScript, ví dụ `parabola.sim.ts`; compiler gom thành một file HTML tự đủ (cần `esbuild`, xem [syntax.md](syntax.md)). Nằm ngay trong thư mục bài |
| `images/` | Không | Ảnh của bài (cách dùng ở [syntax.md](syntax.md), mục `Figure`); `images/` ở gốc là chỗ nên để ảnh bìa |

**Tên file và thư mục:** tiếng Anh, chữ thường, nối bằng gạch ngang. Số đầu tên (`01-`) chỉ để dễ nhìn. **Thứ tự thật lấy từ `book.yaml` và `chapter.yaml`**, nên chèn bài mới không bắt buộc đổi tên thư mục cũ.

## 2. `book.yaml`

```yaml
id: derivative
title: Đạo hàm
subtitle: Toán trung học phổ thông
authors:
  - Tên tác giả
description: |
  Đoạn giới thiệu thứ nhất.

  Đoạn giới thiệu thứ hai.
theme: classic
cover: ./images/cover.jpg
chapters:
  - chapter-01
  - chapter-02
preview:
  - tangent-line
```

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | Có | Mã cuốn sách, không trùng giữa các cuốn; đã đăng thì không đổi |
| `title` | Có | Tên sách |
| `subtitle` | Không | Phụ đề |
| `authors` | Không | Danh sách tác giả |
| `theme` | Có | Giao diện của sách: `classic`, `modern` hoặc `notebook`. `notebook` chưa có kiểu cho trang sách, đi lại, khối tương tác (mốc M8) |
| `description` | Không | Lời giới thiệu ở trang sách: **chữ trơn**, dòng trống ngăn đoạn; không định dạng, không công thức |
| `cover` | Không | Ảnh bìa, đường dẫn tính từ thư mục sách và nằm trong thư mục đó. Cùng quy tắc định dạng, dung lượng như ảnh trong bài. Không khai thì trang sách dựng bìa chữ. **Ảnh bìa công khai**: người chưa mua cũng xem được |
| `chapters` | Có | **Tên thư mục** chương, theo thứ tự đọc |
| `preview` | Không | `id` của chương hoặc bài được đọc thử |
| `levels` | Không | Bộ mức độ bài tập riêng |

**Đọc thử:** ghi `id` chương thì mọi bài trong chương được đọc thử. Không có `preview` thì không bài nào được đọc thử. Danh sách chỉ nói phần nào miễn phí; việc ai đã mua do web bán sách quyết định.

Giá bán **không** ghi trong sách; web bán sách quản lý.

### `levels`: mức độ bài tập

Không khai `levels` thì dùng bộ mặc định:

| `id` | Nhãn hiển thị |
|---|---|
| `basic` | Cơ bản |
| `applied` | Vận dụng |
| `advanced` | Nâng cao |

Khai `levels` thì bộ riêng **thay toàn bộ** bộ mặc định. Thứ tự khai là thứ tự từ dễ đến khó.

```yaml
levels:
  - id: warm-up
    label: Khởi động
  - id: basic
    label: Cơ bản
  - id: olympiad
    label: Olympic
```

## 3. `chapter.yaml`

```yaml
id: derivative-concept
title: Khái niệm đạo hàm
lessons:
  - 01-tangent-line
  - 02-rules
```

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | Có | Mã chương, đã đăng thì không đổi |
| `title` | Có | Tên chương, **không ghi** "Chương 1" |
| `lessons` | Có | **Tên thư mục** bài, theo thứ tự đọc |

**Số chương** là vị trí trong `chapters` của `book.yaml`. Số này đứng đầu số của khối, ví dụ Định lý **1**.2. Đổi thứ tự chương thì số đổi theo.

## 4. Đầu file bài

```mdx
---
id: tangent-line
title: Tiếp tuyến và đạo hàm
---
```

Cả hai trường bắt buộc, xem [syntax.md](syntax.md) mục 2.

## 5. Tên thư mục và `id`

Hai thứ khác nhau:

| | Dùng để | Đổi được không |
|---|---|---|
| **Tên thư mục** | Công cụ tìm file; liệt kê trong `chapters`, `lessons` | Được, nhớ sửa danh sách tương ứng |
| **`id`** | Dẫn chiếu, đọc thử, tiến độ của người đọc | **Không**, sau khi đã đăng |

`id` theo quy ước ở [syntax.md](syntax.md) mục 11. `id` chương, bài và khối **không trùng nhau** trong cả cuốn.

**Quy ước đặt tên cho sách mới** (áp dụng từ 02/12/2026; bốn cuốn cũ giữ nguyên vì test và nhật ký đã dùng):

| Thứ | Quy ước | Ví dụ |
|---|---|---|
| Thư mục chương | `chapter-NN` | `chapter-02` |
| `id` chương | danh từ ngắn nói chủ đề, **không** hậu tố `-chapter`, không trùng `id` bài | `derivatives`, `review` |
| Thư mục bài | `NN-<id bài>` (bỏ số thứ tự thì ra đúng `id` bài) | `03-numerical-integration` cho bài `numerical-integration` |
| `id` bài | cụm từ ngắn bằng tiếng Anh, chữ thường, nối bằng gạch ngang | `fundamental-theorem` |
| Thư mục trang phụ | đúng `id` trang | `front-matter/preface` |

## 6. Tạo sách, chương, bài mới

Ở dự án này (đứng tại thư mục gốc của dự án):

```powershell
npm run book:new -- book books/graph-theory "Lý thuyết đồ thị"
```

```powershell
npm run book:new -- chapter books/graph-theory euler-paths "Đường đi Euler"
```

```powershell
npm run book:new -- lesson books/graph-theory/chapter-01 vertex-degree "Bậc của đỉnh"
```

Ở dự án khác đã cài gói: `npx mdx-books new book|chapter|lesson ...` với cùng các phần.

| Lệnh | Tạo ra |
|---|---|
| `book <thư mục> "Tên sách"` | `book.yaml`, `chapter-01/chapter.yaml`, `chapter-01/01-introduction/lesson.mdx`. `id` sách là tên thư mục cuối |
| `chapter <thư mục sách> <id> "Tên chương"` | Thư mục `chapter-NN` (số kế tiếp) có `chapter.yaml` và một bài đầu `01-<id>-intro` (chương rỗng không build được); ghi vào `chapters` |
| `lesson <thư mục chương> <id> "Tên bài"` | Thư mục `NN-<id>` (số kế tiếp) có `lesson.mdx`; ghi vào cuối `lessons` |

- **Đổi các `id` lệnh đặt tạm** (chương `<id sách>-part-one`, bài `introduction`, bài `<id chương>-intro`) cho đúng nghĩa **trước khi đăng**. Lệnh in ra chúng.
- Lệnh không ghi đè; lỗi thì không tạo, không sửa gì. Trong file YAML có sẵn chỉ **thêm đúng một dòng**. Danh sách viết kiểu `[a, b]`, hoặc kiểu lệnh không chắc sửa được, thì lệnh dừng để bạn thêm tay.
- Thêm chương, bài vào sách đang lỗi thì lệnh dừng và báo lỗi đó. Chương chưa liệt kê trong `chapters` thì không thêm bài vào được.
- **Tên có dấu nháy kép thẳng:** Windows PowerShell 5.1 **làm mất dấu `"` nằm trong tên mà không báo gì**, trước khi tên tới lệnh. Viết `'Định lý \"Fermat\"'` (bọc bằng nháy đơn, thêm `\` trước mỗi dấu `"`), hoặc dùng nháy cong `“ ”`; hai cách này đã thử trên máy này. Xong nên mở file xem lại tên.

Chèn vào giữa danh sách, đổi tên, xóa, đổi thứ tự, tạo trang phụ: làm tay. Làm tay một bài mới: tạo thư mục bài trong thư mục chương, tạo `lesson.mdx` với `id` và `title`, rồi thêm tên thư mục vào `lessons` trong `chapter.yaml`.

### Trang phụ đầu và cuối sách

```
books/<sách>/
  front-matter/
    preface/page.mdx
    notation/page.mdx
  back-matter/
    glossary/page.mdx
    references/page.mdx
```

```yaml
front:
  - preface
  - notation
back:
  - glossary
  - references
theorem-list: true
```

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `front` | Không | **Tên thư mục** trong `front-matter/`, theo thứ tự đọc; đứng trước các chương |
| `back` | Không | **Tên thư mục** trong `back-matter/`, theo thứ tự đọc; đứng sau các chương |
| `theorem-list` | Không | `true` thì thêm trang "Danh sách định lý" **ở đầu phần cuối sách**. Trang này có `id` là `theorem-list`, nên không đặt `id` đó cho thứ khác |

`id` trang phụ không trùng với `id` chương, bài, khối. Thư mục trang phụ không được liệt kê chỉ bị cảnh báo. Trang phụ được ghi vào `preview` như một bài. Cú pháp trong trang ở [syntax.md](syntax.md), mục "Trang phụ đầu và cuối sách".

**Lưu ý về quyền đọc:** trang phụ được kiểm quyền như một bài. Bảng tra cứu soạn tay mà chép phát biểu định lý thì ai mở được trang đó cũng đọc được các phát biểu, nên đừng cho đọc thử nếu chúng thuộc bài trả phí.

## 7. Lỗi công cụ phải báo

| Lỗi | Mức |
|---|---|
| Thiếu `book.yaml`, `chapter.yaml` hoặc `lesson.mdx` | Dừng build |
| Thiếu trường bắt buộc, có trường lạ, YAML sai cú pháp | Dừng build |
| Danh sách trỏ tới thư mục không tồn tại, hoặc liệt kê hai lần | Dừng build |
| `chapters` hoặc `lessons` rỗng | Dừng build |
| `id` trùng hoặc sai dạng | Dừng build |
| `preview` chứa `id` không phải chương, bài hay trang phụ | Dừng build |
| `front`, `back` không phải danh sách hoặc rỗng; thiếu `page.mdx`; `theorem-list` không phải `true`, `false` | Dừng build |
| `theorem-list: true` nhưng sách chưa có định lý, bổ đề, hệ quả | **Cảnh báo**, không lập trang |
| `cover` trỏ tới file không có, nằm ngoài thư mục sách, sai định dạng hoặc trên 5 MB | Dừng build |
| `subtitle`, `description` không phải chữ; `authors` không phải danh sách | Dừng build |
| Ảnh trên 500 KB | **Cảnh báo** |
| Thư mục chương hoặc bài không được liệt kê | **Cảnh báo**, không đưa vào sách (dùng cho bài đang soạn dở) |

## 8. Điểm bổ sung đã duyệt

1. Thứ tự đọc lấy từ danh sách trong file YAML, không lấy theo tên thư mục.
2. Phần đọc thử khai một chỗ trong `book.yaml`.
3. Tên các trường trong `book.yaml` và `chapter.yaml`.
4. `levels` riêng thay toàn bộ bộ mặc định.
5. Thư mục không được liệt kê chỉ bị cảnh báo.

## 9. Chưa thiết kế

| Phần | Khi nào |
|---|---|
| Phụ lục có khối đánh số riêng (hiện đặt thành một chương thường) | Chưa xếp lịch |
| Mô phỏng riêng đi kèm sách | M3, M5 |
| Phiên bản khi đăng sách (do công cụ quản lý, không khai trong YAML; thiết kế ở [operations.md](../technical/operations.md)) | M3 |

## 10. Sách mẫu trong `books/`

Bảng dưới và [books/README.md](../../books/README.md) (kèm test dùng từng cuốn) cùng nói về năm cuốn này.

| Sách | Dùng để |
|---|---|
| `books/derivative` | Cuốn mẫu đầu tiên (2 chương): bài đọc, hình, ảnh, mục lục |
| `books/derivative-showcase` | Chương mẫu xem bố cục đề từ (`Epigraph`) và đoạn dẫn (`Lead`) |
| `books/calculus-intro` | Sách nhỏ mẫu: khai báo, đọc thử, bài khóa, danh sách định lý |
| `books/block-samples` | "Sách thử khối": mỗi loại khối, hình, mô phỏng, âm thanh có một bài rời |
| `books/calculus-models` | **Sách kiểm thử đầy đủ** "Giải tích qua mô hình" (nội dung do AI soạn **chỉ để kiểm tính năng, không để bán**): dùng mọi loại khối và mọi tính năng soạn bài trong một cuốn có bìa, 5 chương, đầu và cuối sách, chương đọc thử và chương khóa. Trang cuối "Sổ kiểm tính năng" chỉ từng tính năng ở đâu và phải thấy gì; trang đầu "Hướng dẫn kiểm thử" ghi lệnh. Test: `tests/calculus-models.test.ts`; `npm run test:host` cũng đăng và dò cuốn này |
