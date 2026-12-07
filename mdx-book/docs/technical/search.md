# Tìm kiếm (M4)

Tìm trong **một cuốn sách đã đăng**, tiếng Việt có dấu và không dấu, kết quả đúng đoạn, không lộ nội dung bài khóa. Mã: `src/core/search.ts` (hàm thuần), `src/server/reader-gate.ts` (`gate.search`, lọc theo quyền), `src/server/publish.ts` (dựng chỉ mục lúc đăng). Hợp đồng chung cho web: [reader-gate.md](reader-gate.md). Giao diện (ô nhập, danh sách kết quả) ở mục 7.

## 1. Quyền: điều quan trọng nhất

**Nội dung bài khóa không bao giờ có trong kết quả tìm kiếm của người chưa có quyền, và không có con số nào cho phần bị ẩn.**

Nếu kết quả báo "có 3 chỗ khớp trong bài chưa mở khóa", người ta gõ từng từ để đoán nội dung bài trả phí (như chơi đoán chữ). Vì vậy:

- Với **mỗi bài có kết quả trong nội dung**, cổng hỏi `canRead`. Bài không được phép (khóa, hoặc `canRead` lỗi) bị **bỏ hết kết quả nội dung** *trước khi* xếp hạng và cắt số lượng; kết quả của người chưa mua **bằng đúng** kết quả khi tìm trên chỉ mục chỉ có các bài họ đọc được (test kiểm điều này).
- Người chưa có quyền chỉ **khớp được tên bài và tên chương** của bài khóa: đó là thông tin vốn công khai ở mục lục.
- Bài `free` (đọc thử) không cần hỏi `canRead`.
- **Chỉ mục không bao giờ gửi xuống trình duyệt.** Việc tìm chạy ở máy chủ (cổng đọc); trình duyệt chỉ nhận danh sách kết quả đã lọc.

## 2. Chỉ mục

Lập lúc `publish`, ghi thành `search-index.json` trong thư mục bản đăng (có trong `manifest.files`, có mã băm). Viết gọn một dòng; bản `rN` bất biến nên cổng nhớ chỉ mục theo `(sách, rN)`. Bản đăng cũ không có file này: `gate.search` trả `noindex` (không lỗi, không lộ gì).

Mỗi bài là danh sách **đoạn**: `{text, kind, target, label?}`.

| Được lập chỉ mục | Loại (`kind`) |
|---|---|
| Tiêu đề mục `##` `###` | `heading` |
| Tên khối, ví dụ "Định lý 1.2: Giới hạn của tổng" (khối có số hoặc tên) | `block-title` |
| Đoạn văn (trong bài hoặc trong khối, kể cả đề bài tập) | `text` |
| Mục danh sách | `item` |
| Ô bảng (cả hàng đầu) | `cell` |
| Chú thích (ghi chú ở lề) | `note` |
| Từng dòng mã | `code` |
| Mô tả ảnh (`alt` của hình) | `alt` |

| **Không** lập chỉ mục | Lý do |
|---|---|
| **Gợi ý và lời giải** (`Hint`, `Solution`) | Đang mở lần lượt; tìm kiếm không được tiết lộ trước |
| Công thức (riêng dòng và trong dòng) | Chưa tìm theo ký hiệu; công thức trong dòng thay bằng một khoảng trắng |
| Danh sách định lý (trang `theorem-list`) | Chỉ có số và tên, trùng với tên khối |
| Tên bài, tên chương | Vốn công khai; lấy từ danh mục khi tìm, không nằm trong chỉ mục |

`target` (chỗ dẫn tới): `{kind: "block", id}` nếu đoạn nằm trong khối có `id` (khối ngoài cùng gần nhất); `{kind: "section", index}` nếu nằm dưới mục `##` thứ `index` (đếm từ 1, **cùng cách đánh số mã neo `mdx-section-N` của mục lục**); không thì `{kind: "lesson"}` (đầu bài). `label` là khối chứa đoạn, ví dụ "Định lý 1.2".

## 3. Chuẩn hóa tiếng Việt

Chữ được đưa về dạng NFC (dấu viết rời hay viết liền như nhau) và chữ thường. Hai chế độ, chọn **theo truy vấn**:

| Truy vấn | Chế độ | Ví dụ |
|---|---|---|
| **Không có** dấu thanh, dấu mũ, dấu móc, dấu trăng, và không có `đ` | **Không phân biệt dấu**: bỏ dấu, `đ` thành `d` | "dao ham" khớp "đạo hàm", "đảo hàm", "đào hàm" |
| **Có ít nhất một** dấu hoặc chữ `đ` | **Đúng dấu**: người gõ đã cố ý | "đạo hàm" khớp "đạo hàm", **không** khớp "đảo hàm"; "dạo hàm" không khớp "đạo hàm" (`d` khác `đ`) |

Quy tắc khớp:
- Tách từ theo chữ cái và chữ số; không phân biệt hoa thường.
- **Mọi từ** của truy vấn phải xuất hiện **trong cùng một đoạn** (và), không cần liền kề.
- Từ **cuối** khớp theo **tiền tố** (gõ dở vẫn ra: "dao ha" khớp "đạo hàm"); các từ trước phải **trọn từ** ("da ham" không khớp "đạo hàm").
- Từ lặp trong truy vấn chỉ tính một.

**Truy vấn hợp lệ:** sau khi gộp khoảng trắng, từ 2 đến 100 ký tự và không quá 8 từ. Sai thì `gate.search` trả `invalid` kèm `reason` (`empty`, `short`, `long`, `many`) và một câu `message` tiếng Việt để hiện cho người dùng.

## 4. Xếp hạng

Điểm một đoạn = **điểm nền theo loại** + **30 nếu các từ liền kề đúng thứ tự** + **5 cho mỗi lần khớp (tối đa 5 lần)**.

| Loại | Điểm nền |
|---|---|
| Tên bài | 100 |
| Tên chương | 80 |
| Tiêu đề mục, tên khối | 60 |
| Đoạn văn, mục danh sách | 20 |
| Chú thích | 15 |
| Ô bảng, dòng mã, mô tả ảnh | 10 |

Điểm cao trước; hòa thì theo **thứ tự đọc** (bài trước, đoạn trước). **Mỗi bài giữ tối đa 3 đoạn** điểm cao nhất. Mặc định trả tối đa 20 kết quả, xin được tới 50.

Kết quả khớp tên chương: một dòng cho mỗi chương, dẫn tới bài đầu của chương.

## 5. Kết quả

`gate.search(sách, truy vấn, người, {limit?})` trả một trong:

| Trạng thái | Nghĩa |
|---|---|
| `ok` | `results`: danh sách dòng (có thể rỗng), `revision` |
| `invalid` | Truy vấn sai (`reason`, `message`) |
| `noindex` | Bản đăng chưa có chỉ mục |
| `notfound` | Sách không có |
| `error` | Lỗi bất ngờ; không kèm chi tiết (chi tiết chỉ đến `onError`) |

Một dòng kết quả: `lessonId`, `lessonTitle`, `chapterNumber`, `chapterTitle`, `part?`, `kind` (loại đoạn, hoặc `title` / `chapter`), `target`, `label?`, và `snippet`.

`snippet`: `text` tối đa 200 ký tự, cắt ở ranh giới từ quanh chỗ khớp đầu tiên; `ranges` là các khoảng `[bắt đầu, kết thúc)` trong `text` để tô sáng (**không phải HTML**: web tự dựng thẻ tô sáng, tránh chèn mã); `truncatedStart`, `truncatedEnd` cho biết đoạn bị cắt ở đầu hoặc cuối.

## 6. Chưa có

- Tìm trong lúc gõ (cần một đường API riêng); tô sáng chữ khớp trong trang bài sau khi bấm kết quả; phân trang; lưu lịch sử tìm; tìm trong công thức; tìm gần đúng (sai chính tả), gợi ý từ; tìm nhiều sách cùng lúc.
- Công thức trong dòng bị bỏ khỏi đoạn trích (thay bằng khoảng trắng), nên đoạn trích có thể đọc như "tại nhưng không có": đây là hệ quả của việc chưa tìm trong công thức.
- Đo hiệu năng với sách rất lớn. Chỉ mục nằm trong bộ nhớ của máy chủ, quét tuần tự mọi đoạn.

## 7. Giao diện (M4 nhóm 2)

**Trang tìm kiếm do máy chủ dựng, dùng biểu mẫu thường.** Ô tìm kiếm là `<form method="get">` gửi `?q=...` tới trang tìm kiếm của web; máy chủ gọi `gate.search` rồi dựng kết quả thành HTML. Chạy được cả khi tắt JavaScript; kết quả có địa chỉ riêng để chép; không có đường API tìm kiếm hay mã tìm kiếm ở trình duyệt, nên dữ liệu duy nhất xuống trình duyệt là danh sách kết quả đã lọc theo quyền.

Ba thứ trong `mdx-books/reader` (dùng được trong Server Component, không cần `"use client"`):

| | Việc |
|---|---|
| `SearchForm` | Biểu mẫu `role="search"`: `action` (trang tìm kiếm của web), `query` (điền lại vào ô). Ô `type="search"` tên `q`, tối đa 100 ký tự |
| `SearchResults` | Nhận `outcome` (kết quả của `gate.search`), `query`, `resultHref`, `variant` (`grouped` mặc định hoặc `flat`), `limit` (số đã xin cổng, để ghi chú khi danh sách đầy). Hiện số kết quả **chỉ đếm số hiện ra**, từng kết quả có tên bài, tên chương, nhãn khối hoặc loại, đoạn trích tô sáng; thông báo riêng cho `invalid`, `noindex`, `notfound`, `error` (lỗi không kèm chi tiết) |
| `searchResultHref(dòng, lessonHref)` | Địa chỉ của kết quả: `lessonHref(bài)` kèm `#<id khối>`, `#mdx-section-N`, hoặc không có phần `#` |

- **An toàn:** đoạn trích dựng bằng React từ các khoảng `ranges`; **không dùng `dangerouslySetInnerHTML`**, nên chữ trong sách (kể cả chữ giống thẻ HTML) được thoát, không chèn được mã. Từ khóa người dùng nhập cũng được thoát khi nhắc lại.
- **Hai phương án trình bày** (chọn bằng `variant`): `grouped`: gộp theo bài (tên bài làm đầu mục, các đoạn bên dưới; tạm dùng); `flat`: mỗi đoạn một dòng, tên bài nhỏ phía trên.
- **Số lượng:** "N kết quả"; khi đủ `limit` thì "Hiển thị tối đa N kết quả". Không bao giờ nhắc tới phần bị ẩn do quyền.
- Ví dụ trang tìm kiếm tối thiểu: `examples/host-next/app/[book]/search/page.jsx`.