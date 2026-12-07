# Cú pháp soạn bài

**Đã được chủ dự án duyệt.** Công cụ **mới hỗ trợ một phần**: phần đầu bài, tiêu đề, đoạn văn, chữ đậm và nghiêng, mã trong dòng, liên kết, danh sách, chú thích, công thức, bảng, đoạn mã, và mọi thẻ trong tài liệu này. `Figure` nhận ảnh PNG, JPG, WebP và file vẽ `*.fig.ts`. Sách thử các khối: `books/block-samples/`. Trong các ví dụ, mới bài mẫu ở mục 10 được chạy thử. Bảng lỗi ở mục 12 là yêu cầu đầy đủ; lỗi về hình đã có kiểm tra cho cả ảnh và file `*.fig.ts`. Mỗi cuốn chỉ báo lỗi đầu tiên; một phần chi tiết còn tiếng Anh. Với lỗi thiếu thẻ đóng, vị trí báo có thể là nơi mở thẻ.

Cấu trúc thư mục, `book.yaml` và `chapter.yaml` ở [book-structure.md](book-structure.md). Các điểm bổ sung đã duyệt được tóm tắt ở [mục 13](#13-điểm-bổ-sung-đã-duyệt).

## 1. Nguyên tắc

- Bài chỉ ghi **nội dung là gì**, không ghi màu sắc, cỡ chữ, bố cục.
- Tên thẻ, thuộc tính, `id` và giá trị dùng **tiếng Anh**. Nội dung viết tiếng Việt. Chữ người đọc thấy ("Định lý", "Gợi ý") do trình đọc tự điền.
- Chỉ dùng các thẻ trong tài liệu này. Không dùng thẻ HTML, `import`, `export`, biểu thức `{...}`.
- Thuộc tính luôn là chuỗi trong dấu nháy kép: `id="thm-continuity"`.
- Không tự đánh số trong chữ.
- Thẻ mở và thẻ đóng đứng riêng một dòng; để một dòng trống sau thẻ mở và trước thẻ đóng. Ngoại lệ: `<Ref />` viết trong dòng.

## 2. File bài

Mỗi bài là một file `lesson.mdx`, mở đầu bằng:

```mdx
---
id: tangent-line
title: Tiếp tuyến và đạo hàm
---
```

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | Có | Mã của bài, giữ nguyên dù đổi tên thư mục hay tiêu đề |
| `title` | Có | Tiêu đề hiển thị. Nếu chứa dấu `:` thì đặt trong dấu nháy kép |

## 3. Viết thông thường

| Nội dung | Cách viết |
|---|---|
| Mục, tiểu mục | `## Tên mục`, `### Tên tiểu mục`. Không dùng `#`: tiêu đề bài lấy từ `title` |
| Đậm, nghiêng | `**đậm**`, `*nghiêng*` |
| Danh sách | `- mục` hoặc `1. mục` |
| Bảng | Bảng Markdown. Cần đánh số thì bọc trong `Table` (mục 9) |
| Liên kết ra ngoài | `[chữ](https://...)` |
| Chú thích | `Nội dung.[^note]` và dòng `[^note]: Lời chú thích.` Xem "Chú thích" bên dưới |
| Đoạn mã | Khối ba dấu huyền, **bắt buộc** ghi tên ngôn ngữ, ví dụ `python`. Xem "Đoạn mã" bên dưới |

Trong chữ thường, dấu `<` và `{` có ý nghĩa riêng với MDX: viết `\<` và `\{`. Trong công thức và đoạn mã thì viết bình thường. (Cần kiểm chứng trong M0.)

### Chú thích

Chú thích hiện thành **ghi chú ở lề** trên màn hình rộng, và nằm trong dòng trên màn hình hẹp.

- Dòng định nghĩa `[^ten]: ...` đặt ở đâu trong file bài cũng được, ví dụ cuối file.
- Số hiện ra đếm theo **thứ tự đọc**, lại từ 1 ở mỗi bài. `ten` chỉ để nối chỗ dùng với định nghĩa.
- Nội dung gồm đoạn văn, được có công thức trong dòng và `<Ref />`. Không có danh sách, khối, hay chú thích lồng nhau.
- Mỗi chú thích dùng **đúng một lần** (các quy tắc chú thích này được duyệt ngày 01/12/2026). Thiếu định nghĩa, định nghĩa không được dùng, định nghĩa trùng tên: build báo lỗi.
- Không đặt chú thích trong thuộc tính `title`.

Hai thứ viết được trong Markdown mở rộng nhưng **chưa hỗ trợ**, và bị báo lỗi: gạch ngang chữ `~~...~~`, ô đánh dấu `- [ ]`.

### Đoạn mã

- Sau ba dấu huyền **bắt buộc ghi tên ngôn ngữ**; không tô màu thì ghi `text`. Không ghi thêm gì sau tên.
- Tên dùng được: `text`, `python`, `cpp`, `c`, `java`, `pascal`, `javascript`, `typescript`, `html`, `css`, `sql`, `json`, `bash`. Cần ngôn ngữ khác thì bổ sung vào công cụ.
- Tô màu tiết chế: chỉ chuỗi, số và tên hàm. Chưa có tên file, số dòng, nút sao chép.

### Bảng Markdown

Hàng đầu là tiêu đề cột. Căn cột bằng dấu `:` ở hàng gạch (`:--`, `:-:`, `--:`). Hàng thiếu ô được để trống; hàng **thừa ô** so với tiêu đề thì báo lỗi.

## 4. Công thức

| Loại | Cách viết |
|---|---|
| Trong dòng | `$f'(x_0)$` |
| Riêng dòng, không đánh số | `$$` ở một dòng, công thức, rồi `$$` ở một dòng |
| Hóa học | `$\ce{2H2 + O2 -> 2H2O}$` |

**Chữ tiếng Việt trong công thức** phải đặt trong `\text{...}`, ví dụ `$y = 1 \quad \text{nếu } x > 0$`; viết ngoài thì bị báo lỗi. `\textbf{...}` và `\textit{...}` cũng viết được chữ Việt. Cách hiển thị công thức: xem [theme.md](../technical/theme.md) mục 5.

### `Equation`: công thức được đánh số

| Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | Không; cần khi muốn dẫn chiếu | Mã công thức |

Chứa **đúng một** công thức riêng dòng. Đánh số theo dãy riêng: (1.1), (1.2).

```mdx
<Equation id="eq-derivative">

$$
f'(x_0) = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0}
$$

</Equation>
```

## 5. Quy định chung cho các khối

### Thuộc tính

| Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | Không (trừ `Exercise`); cần khi muốn dẫn chiếu | Mã khối, xem mục 11 |
| `title` | Không | Tên riêng của khối, được chứa công thức `$...$` |

Áp dụng cho mọi thẻ ở mục 6. Thẻ ở mục 7, 8, 9 có bảng thuộc tính riêng.

### Bên trong khối được viết gì

**Nội dung thường** gồm: đoạn văn, danh sách, bảng, đoạn mã, chú thích, công thức, `Equation`, `Table`, `Figure`, `Ref`.

- Mọi khối đều chứa được nội dung thường, trừ `Solutions` và `Steps` (chỉ chứa thẻ con của chúng).
- Không đặt tiêu đề `##`, `###` trong khối.
- Khối **không lồng nhau**, trừ các trường hợp sau:

| Khối ngoài | Được chứa thêm |
|---|---|
| `Example` | `Solutions`, `Steps` |
| `Solution`, `Proof`, `Method` | `Steps` |
| `Way` | `Steps` |
| `Exercise` | `Hint`, `Solution` |
| `Solutions` | Chỉ `Way` |
| `Steps` | Chỉ `Step` |

### Đánh số

Số có dạng **chương.thứ tự**, đếm lại từ 1 ở mỗi chương và chạy liên tục qua các bài trong chương.

| Dãy số | Gồm | Ví dụ |
|---|---|---|
| Chung | `Definition`, `Theorem`, `Lemma`, `Corollary`, `Example`, `Method` | Định nghĩa 1.1, Định lý 1.2, Ví dụ 1.3 |
| Bài tập | `Exercise` | Bài tập 1.1 |
| Hình | `Figure` | Hình 1.1 |
| Công thức | `Equation` | (1.1) |
| Bảng | `Table` | Bảng 1.1 |

Khối thuộc các dãy này được đánh số kể cả khi không có `id`. Các khối còn lại không đánh số.

## 6. Các khối nội dung

### 6.0. Mở bài

Hai thẻ được duyệt ngày 01/12/2026. Chúng **không nhận `id`, `title`**, không đánh số, không hiện nhãn; bên trong **chỉ viết đoạn văn** (được có công thức trong dòng, chú thích, `<Ref />`), và không đặt được trong khối khác.

#### `Epigraph`: Lời đề từ
Câu trích mở bài, lùi về bên phải.

| Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|
| `source` | Không | Nguồn của câu trích, chữ thường (không công thức) |

```mdx
<Epigraph source="Ghi chú của người soạn mẫu">

Muốn biết một đường cong đang đi về đâu, hãy nhìn nó thật gần.

</Epigraph>
```

#### `Lead`: Đoạn dẫn nhập
Đoạn mở đầu bài; chữ cái đầu của đoạn thứ nhất được phóng lớn. Nên để đoạn bắt đầu bằng một chữ cái.

```mdx
<Lead>

Một chiếc xe đi được quãng đường khác nhau trong những khoảng thời gian bằng nhau.

</Lead>
```

### 6.1. Nền sư phạm

#### `Definition`: Định nghĩa
Dùng khi đặt ra một khái niệm. Có đánh số.

```mdx
<Definition id="def-derivative" title="Đạo hàm tại một điểm">

Cho hàm số $f$ xác định trên khoảng $(a; b)$ và $x_0 \in (a; b)$. Nếu giới hạn
$\lim_{x \to x_0} \dfrac{f(x) - f(x_0)}{x - x_0}$ tồn tại hữu hạn thì giới hạn đó
gọi là đạo hàm của $f$ tại $x_0$.

</Definition>
```

#### `Theorem`: Định lý
Dùng cho kết quả chính. Có đánh số. Chứng minh viết ở khối `Proof` ngay sau, không đặt bên trong.

```mdx
<Theorem id="thm-continuity" title="Đạo hàm và tính liên tục">

Nếu $f$ có đạo hàm tại $x_0$ thì $f$ liên tục tại $x_0$.

</Theorem>
```

#### `Proof`: Chứng minh
Chứng minh cho định lý, bổ đề, hệ quả. Không đánh số.

```mdx
<Proof>

Với $x \neq x_0$, ta có $f(x) - f(x_0) = \dfrac{f(x) - f(x_0)}{x - x_0}\,(x - x_0)$.
Cho $x \to x_0$, vế phải dần về $f'(x_0) \cdot 0 = 0$.

</Proof>
```

#### `Example`: Ví dụ
Minh họa có lời giải xem được ngay. Nếu muốn người đọc tự làm trước, dùng `Exercise`. Có đánh số.

```mdx
<Example id="ex-square">

Tính đạo hàm của $f(x) = x^2$ tại $x_0 = 1$.

Với $x \neq 1$: $\dfrac{x^2 - 1}{x - 1} = x + 1 \to 2$ khi $x \to 1$. Vậy $f'(1) = 2$.

</Example>
```

### 6.2. Trực giác, ý tưởng

Cả ba không đánh số.

#### `Intuition`: Trực giác cốt lõi
Giải thích bằng hình ảnh dễ hiểu, trước hoặc sau phần chặt chẽ.

```mdx
<Intuition>

Đạo hàm tại một điểm là hệ số góc của tiếp tuyến tại điểm đó.

</Intuition>
```

#### `KeyIdea`: Ý tưởng chìa khóa
Mấu chốt để giải một bài hay chứng minh một kết quả.

```mdx
<KeyIdea>

Làm xuất hiện thừa số $x - x_0$ ở tử để rút gọn với mẫu.

</KeyIdea>
```

#### `Analysis`: Phân tích tìm hướng giải
Trình bày cách nghĩ để tìm ra lời giải.

```mdx
<Analysis>

Tỉ số có dạng $\dfrac{0}{0}$ khi $x \to x_0$, nên cần biến đổi trước khi lấy giới hạn.

</Analysis>
```

### 6.3. Lưu ý, sai lầm

Cả bốn không đánh số. Cách chọn:

| Thẻ | Khi nào dùng |
|---|---|
| `Note` | Điều cần để ý |
| `Pitfall` | Lỗi người học hay mắc |
| `EdgeCase` | Trường hợp đặc biệt ở ranh giới của kết quả |
| `Counterexample` | Ví dụ chứng tỏ một mệnh đề là sai |

#### `Note`: Lưu ý

```mdx
<Note>

$f'(x_0)$ là một số, còn $f'$ là một hàm số.

</Note>
```

#### `Pitfall`: Cạm bẫy

```mdx
<Pitfall>

Đạo hàm của tích **không** bằng tích các đạo hàm: $(uv)' = u'v + uv'$.

</Pitfall>
```

#### `EdgeCase`: Trường hợp biên

```mdx
<EdgeCase>

Hàm $f(x) = \sqrt[3]{x}$ có tiếp tuyến thẳng đứng tại $0$. Tỉ số
$\dfrac{f(x) - f(0)}{x}$ dần ra $+\infty$, nên $f$ không có đạo hàm tại $0$.

</EdgeCase>
```

#### `Counterexample`: Phản ví dụ

```mdx
<Counterexample>

Hàm liên tục chưa chắc có đạo hàm: $f(x) = |x|$ liên tục tại $0$ nhưng không có đạo hàm tại $0$.

</Counterexample>
```

### 6.4. Phương pháp, tóm tắt

#### `Objectives`: Mục tiêu bài học
Thường đặt đầu bài. Không đánh số.

```mdx
<Objectives>

- Phát biểu được định nghĩa đạo hàm.
- Tính được đạo hàm bằng định nghĩa.

</Objectives>
```

#### `Method`: Dạng toán và phương pháp
Nêu một dạng bài và cách giải chung. Có đánh số.

```mdx
<Method id="method-by-definition" title="Tính đạo hàm bằng định nghĩa">

Lập tỉ số $\dfrac{f(x) - f(x_0)}{x - x_0}$, rút gọn, rồi lấy giới hạn khi $x \to x_0$.

</Method>
```

#### `Summary`: Tổng kết
Bảng hoặc danh sách tóm tắt, thường đặt cuối bài. Không đánh số.

```mdx
<Summary title="Đạo hàm thường gặp">

| Hàm số | Đạo hàm | Điều kiện |
|---|---|---|
| $x^n$ | $n x^{n-1}$ | $n \in \mathbb{N},\ n \ge 2$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $x \neq 0$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $x > 0$ |

</Summary>
```

### 6.5. Bổ trợ

#### `Lemma`: Bổ đề
Kết quả phụ dùng để chứng minh kết quả khác. Có đánh số.

```mdx
<Lemma id="lem-limit">

Nếu $f$ có đạo hàm tại $x_0$ thì $\lim_{x \to x_0} \big(f(x) - f(x_0)\big) = 0$.

</Lemma>
```

#### `Corollary`: Hệ quả
Kết quả suy ra ngay từ kết quả trước. Có đánh số.

```mdx
<Corollary id="cor-discontinuity">

Nếu $f$ không liên tục tại $x_0$ thì $f$ không có đạo hàm tại $x_0$.

</Corollary>
```

#### `Remark`: Nhận xét
Bình luận thêm về một kết quả. Không đánh số. Khác `Note` ở chỗ `Note` nhắc người đọc cẩn thận.

```mdx
<Remark>

Hàm hằng có đạo hàm bằng $0$ tại mọi điểm.

</Remark>
```

## 7. Nhiều cách giải và thuật toán

### `Solutions` và `Way`: nhiều cách giải trong ví dụ
Dùng **ngoài bài tập**, ví dụ trong `Example`. Bài tập có nhiều cách giải thì viết nhiều `Solution` (mục 8). Hiển thị dạng tab. `Solutions` chứa **ít nhất hai** `Way`. Không đánh số.

| Thẻ | Thuộc tính | Bắt buộc |
|---|---|---|
| `Solutions` | Không có | |
| `Way` | `title`: tên tab | Có |

```mdx
<Solutions>

<Way title="Khai triển">

$(x^2 + 1)^2 = x^4 + 2x^2 + 1$, nên đạo hàm là $4x^3 + 4x$.

</Way>

<Way title="Hàm hợp">

Đạo hàm là $2(x^2 + 1) \cdot 2x = 4x(x^2 + 1)$.

</Way>

</Solutions>
```

### `Steps` và `Step`: thuật toán từng bước
`Steps` chứa **ít nhất một** `Step`. Bước được đánh số 1, 2, 3 trong khối. Không dẫn chiếu được tới từng bước.

| Thẻ | Thuộc tính | Bắt buộc |
|---|---|---|
| `Steps` | `title` | Không |
| `Step` | Không có | |

```mdx
<Steps title="Tính đạo hàm bằng định nghĩa">

<Step>

Lập tỉ số $\dfrac{f(x) - f(x_0)}{x - x_0}$ và rút gọn.

</Step>

<Step>

Tìm giới hạn của tỉ số khi $x \to x_0$.

</Step>

</Steps>
```

## 8. Bài tập

### `Exercise`, `Hint`, `Solution`

| Thẻ | Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|---|
| `Exercise` | `id` | **Có** | Mã bài tập, để sau này tách được sang cơ sở dữ liệu |
| | `level` | Không | Một mức đã khai cho cuốn sách |
| | `title` | Không | Tên bài |
| `Hint` | Không có | | Một gợi ý |
| `Solution` | `title` | Không | Một lời giải; `title` là tên tab khi có nhiều lời giải |

**Thứ tự bên trong `Exercise`:** đề bài (bắt buộc), rồi các `Hint`, rồi các `Solution`. Số gợi ý và lời giải tùy ý, có thể không có.

**Khi đọc:** gợi ý mở lần lượt theo thứ tự viết, sau đó mới đến phần lời giải. Không chấm điểm.

**Nhiều lời giải:** viết các `Solution` liền nhau. Người đọc mở phần lời giải một lần, rồi chuyển tab để xem từng cách. Tab không có `title` được đặt tên "Cách 1", "Cách 2" theo thứ tự. Chỉ có một lời giải thì không hiện tab. Không đặt `Solutions` trong `Exercise` hay `Solution`.

**Mức độ:** mặc định có `basic` (Cơ bản), `applied` (Vận dụng), `advanced` (Nâng cao). Mỗi cuốn có thể khai bộ mức riêng, xem [book-structure.md](book-structure.md). Không ghi `level` thì không hiện nhãn.

```mdx
<Exercise id="exr-square-at-3" level="basic">

Dùng định nghĩa, tính đạo hàm của $f(x) = x^2$ tại $x_0 = 3$.

<Hint>

Viết $x^2 - 9$ thành tích.

</Hint>

<Hint>

Rút gọn thừa số $x - 3$ trước khi lấy giới hạn.

</Hint>

<Solution title="Phân tích thành tích">

Với $x \neq 3$: $\dfrac{x^2 - 9}{x - 3} = x + 3 \to 6$ khi $x \to 3$. Vậy $f'(3) = 6$.

</Solution>

<Solution title="Đặt ẩn phụ">

Đặt $h = x - 3 \neq 0$. Khi đó $\dfrac{(3 + h)^2 - 9}{h} = 6 + h \to 6$ khi $h \to 0$.

</Solution>

</Exercise>
```

## 9. Bảng, hình và dẫn chiếu

### `Table`: bảng được đánh số
Dùng khi cần số bảng hoặc cần dẫn chiếu. Bảng không bọc thẻ này thì không có số.

| Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | Không; cần khi muốn dẫn chiếu | Mã bảng |
| `title` | Không | Tên bảng, hiển thị cạnh số bảng |

Chứa **đúng một** bảng Markdown, không kèm nội dung khác. Đánh số theo dãy riêng: Bảng 1.1, kể cả khi không có `id`.

```mdx
<Table id="tbl-derivatives" title="Đạo hàm thường gặp">

| Hàm số | Đạo hàm |
|---|---|
| $x^2$ | $2x$ |
| $x^3$ | $3x^2$ |

</Table>
```

### `Figure`: hình có chú thích
Mọi hình và ảnh đều dùng thẻ này, không dùng cú pháp ảnh `![...]()` của Markdown. Đánh số theo dãy riêng.

| Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|
| `src` | Có | Đường dẫn bắt đầu bằng `./`, trỏ tới file trong thư mục bài: ảnh có sẵn trong `images/` hoặc file vẽ `*.fig.ts` |
| `alt` | Có | Mô tả hình bằng chữ, cho trình đọc màn hình và khi hình không tải được |
| `id` | Không; cần khi muốn dẫn chiếu | Mã hình |

Phần bên trong thẻ là chú thích, có thể để trống. Khi đó viết `<Figure ... />`.

```mdx
<Figure id="fig-secant" src="./secant.fig.ts" alt="Đồ thị hàm số cùng một cát tuyến và tiếp tuyến">

Cát tuyến $MN$ dần đến tiếp tuyến khi $N$ tiến về $M$.

</Figure>
```

#### Ảnh có sẵn

```mdx
<Figure id="fig-squares" src="./images/squares.png" alt="Biểu đồ cột của năm số chính phương đầu tiên">

Năm số chính phương đầu tiên.

</Figure>
```

| Mục | Quy tắc |
|---|---|
| Định dạng | PNG, JPG (`.jpg`, `.jpeg`), WebP. Nội dung file phải đúng với đuôi file. **Chưa nhận** `.svg` (chứa được mã lệnh) và các định dạng khác |
| Vị trí | Trong thư mục `images/` của bài |
| Dung lượng | Trên 500 KB thì cảnh báo; trên 5 MB thì dừng build. Công cụ không nén, không đổi cỡ ảnh |
| Cỡ hiện | Không phóng quá cỡ gốc, không rộng quá cột chữ. Ảnh chụp có ghi hướng xoay thì hiện theo hướng đó |
| Chủ đề màu | Ảnh **không đổi màu**. Ảnh nền trong suốt có nét tối sẽ khó thấy ở chủ đề Đêm, nên dùng ảnh nền đặc |
| Thông tin trong file | Ảnh được chép **nguyên file**. Ảnh chụp có thể mang theo thông tin như vị trí chụp; muốn bỏ thì xóa trước khi đưa vào sách |

Ví dụ chạy thật: `books/block-samples/chapter-01/05-images/`.

#### File hình `*.fig.ts`

Cách viết file `*.fig.ts` được duyệt ngày 01/12/2026.

File xuất mặc định một hàm **trả về chuỗi SVG** (được dùng `async`). Công cụ chạy nó lúc build và đưa vào:

| Tên | Dùng để |
|---|---|
| `colors` | Màu của bảng: `text`, `muted`, `line`, `accent`, `accent2`, `background`. Dùng cho thư viện vẽ bất kỳ |
| `fastcalcTheme` | Cùng bảng màu, xếp sẵn theo các vai màu của `fastcalc.js` |
| `idPrefix` | Chuỗi mà mọi mã (`id`) bên trong SVG phải bắt đầu bằng; mỗi hình một chuỗi khác |

```ts
import { FastCalc } from "fastcalc.js";
import { renderSvgString } from "fastcalc.js/svg";
import type { FigureContext } from "mdx-books/core";

export default function figure({ colors, fastcalcTheme, idPrefix }: FigureContext) {
  const calc = new FastCalc({ locale: "en" });
  calc.newFunction({ name: "f", expression: "x^2" });
  const scene = calc.plot("f", {
    range: [-3, 3],
    theme: fastcalcTheme,
    viewport: { xMin: -3, xMax: 3, yMin: -1, yMax: 9.5, yLabel: "" },
    yClip: 100,
  });
  return renderSvgString(scene, { idPrefix, openMarkerFill: colors.background });
}
```

Ví dụ chạy thật: `books/block-samples/chapter-01/04-figures/`.

- **Nên ghi kiểu `: FigureContext`** bằng `import type`. Dự án Next.js kiểm kiểu cả file `.ts` trong thư mục sách; không ghi kiểu thì build của dự án đó báo lỗi. Node bỏ dòng `import type` khi chạy.
- File chỉ dùng cú pháp TypeScript mà Node bỏ đi được (khai kiểu); không dùng `enum`, `namespace`. Cần **Node 22.18 trở lên**.
- Gói mà file hình nạp (như `fastcalc.js`) phải được cài trong dự án chứa thư mục sách.
- Màu `colors` là **mã đánh dấu**; công cụ đổi thành màu của theme sau khi nhận SVG. Đừng tính toán trên các mã này.
- **Chỉ dùng màu trong bảng**, `none` hoặc `currentColor`. Màu khác làm build dừng.
- SVG chỉ được dùng thẻ và thuộc tính vẽ hình: không mã chạy, không thuộc tính sự kiện, không `style`, không liên kết hay tài nguyên ngoài. Thẻ `<svg>` phải có `viewBox`.
- Chữ trong hình là chữ thường (không có công thức KaTeX), hiện bằng phông của bài.
- Hình hiện canh giữa, phóng tối đa 1,5 lần bề rộng khai trong `viewBox`, và thu vừa cột trên màn hình hẹp.
- Mỗi lần chạy tối đa 20 giây. **File hình là mã chạy trên máy người soạn: chỉ build sách mà bạn tin.**

**Ba hạn chế của `fastcalc.js` 1.0.0** đã gặp khi thử (thuộc thư viện đó, công cụ không sửa hộ):

| Hạn chế | Cách tránh |
|---|---|
| Tên trục tung nằm sát mép trên nên bị cắt nửa chữ; số chia ở đúng `yMax` cũng vậy | Đặt `yLabel: ""`; chọn `yMax` không trùng số chia |
| Nhãn điểm in thành mã công thức, ví dụ `\sqrt{2}` | `labels: false` (mất mọi nhãn điểm) |
| Hai trục dùng chung đơn vị; khoảng y lớn gấp nhiều lần khoảng x thì hình hẹp | Chọn hai khoảng gần bằng nhau |

Nên khai đủ `xMin`, `xMax`, `yMin`, `yMax` và `yClip`; để thư viện tự chọn khung thì đồ thị có thể bị cắt.

### `Simulation`: mô phỏng trong khung cách ly

Mô phỏng là **một file HTML tự đủ** chạy trong `<iframe sandbox="allow-scripts">`: mã trong đó không đọc được cookie, bộ nhớ hay nội dung trang chứa nó, không đổi được trang cha, không mở được cửa sổ, và (khi web trả file đúng cách) không nối được mạng.

```mdx
<Simulation id="sim-pendulum" src="./pendulum.html" title="Con lắc đơn"
  description="Con lắc dao động quanh vị trí thấp nhất; kéo thanh trượt để đổi chiều dài dây." height="420">

Chu kỳ của con lắc nhỏ tỉ lệ với căn bậc hai của chiều dài dây.

</Simulation>
```

| Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|
| `src` | Có | File `.html` hoặc `.sim.ts` (xem "Mô phỏng viết bằng TypeScript" bên dưới) trong thư mục bài, bắt đầu bằng `./` (ví dụ `./pendulum.html`) |
| `title` | Có | Tên mô phỏng (hiện ở đầu khung; trình đọc màn hình đọc làm tên khung) |
| `description` | Có | Mô tả bằng chữ: luôn hiện dưới khung, cho người không chạy được mã hoặc tắt JavaScript |
| `id` | Không | Mã khối, để dẫn chiếu và giữ ổn định khi đăng |
| `height` | Không | Chiều cao khung, số nguyên từ 200 đến 900 điểm ảnh; mặc định 400 |

Phần bên trong thẻ là chú thích, có thể để trống (`<Simulation ... />`). Mô phỏng **không đánh số**.

**File mô phỏng phải tự đủ:**
- Một file `.html`, **tối đa 2 MB**. Viết `<script>` và `<style>` thẳng trong file; ảnh nhúng bằng `data:`.
- **Không tải gì từ nơi khác:** thuộc tính `src`, `href`, `action`, `srcset`..., `url(...)` và `@import` trong CSS chỉ được trỏ tới `data:`, `blob:` hoặc `#`; không dùng thẻ `<base>`. Compiler báo lỗi kèm số dòng trong file mô phỏng. Kiểm này chỉ giúp người soạn; chốt chặn thật là tiêu đề bảo mật khi web trả file (`connect-src 'none'`: cấm gửi dữ liệu ra ngoài; không `eval`).
- Mô phỏng tự quyết màu và cỡ chữ; chưa nhận chủ đề sáng/tối từ trình đọc.
- **Chữ tiếng Việt trong mô phỏng `.html`:** đừng khai phông Georgia. Trên Windows nó thiếu phần lớn chữ có dấu (ví dụ "ề", "ố", "ả"), nên dấu bị lệch. Dùng "Times New Roman" hoặc để phông mặc định. Khung của mô phỏng `.sim.ts` đã dùng phông mặc định đủ dấu. Hình vẽ bằng `fastgeo` có phông mặc định riêng là Georgia, nhãn tiếng Việt trong đó có thể lệch dấu (xem [xem tổng thể M8](../reviews/2026-12-03-m8-overall.md), F2).
- Mô phỏng không có chỗ lưu trạng thái giữa các lần mở.

**Bài khóa:** file mô phỏng đi theo quyền đọc của bài chứa nó, như ảnh.

**Mô phỏng viết bằng TypeScript (`*.sim.ts`).** Thay vì tự viết cả file HTML, viết một file TypeScript và dùng thư viện `fast*`; compiler gom nó thành đúng một file HTML tự đủ (mọi quy tắc "tự đủ" ở trên vẫn áp dụng cho kết quả, cỡ tối đa 2 MB tính **sau khi gom**).

```mdx
<Simulation id="sim-parabola" src="./parabola.sim.ts" title="Parabol y = ax² + bx + c"
  description="Kéo ba thanh trượt a, b, c để xem parabol đổi dạng." height="460" />
```

```ts
import { FastCalc } from "fastcalc.js";
import { renderSvgString } from "fastcalc.js/svg";

export default function mount(root: HTMLElement, context: { colors: Record<string, string>; width: number; height: number }) {
  // dựng giao diện trong root, vẽ bằng thư viện fast*
}
```

- File phải có `export default function (root, context)`. Thư viện cung cấp khung trang trắng với một phần tử `root` chiếm hết khung; `context.colors` là bảng màu (`text`, `muted`, `line`, `accent`, `accent2`, `background`, là mã màu cố định), `width` và `height` là cỡ khung lúc tải. Mô phỏng **không** đổi màu theo chủ đề sáng/tối.
- Mã của bạn **không chạy lúc build**, chỉ được đọc và gom; nó chạy trong khung `sandbox` trên máy người đọc. Mọi thư viện được gom vào file (mỗi mô phỏng tự mang thư viện của nó).
- **Cần `esbuild`** trên máy người soạn: `npm install esbuild`. Thư mục sách phải nằm trong một dự án đã cài các gói mà file import (như `*.fig.ts`). Web đọc sách không cần `esbuild`.
- Không `import` địa chỉ mạng. Không có kiểm kiểu lúc build (`esbuild` chỉ bỏ kiểu rồi gom): muốn kiểm kiểu thì tự chạy `tsc --noEmit`.
- Lỗi cú pháp, import không tìm thấy, thiếu `export default`, gom quá 20 giây, hoặc ra quá 2 MB: build dừng, báo `tệp:dòng:cột` (vị trí trong file `.sim.ts`).

**Phân tử và 3D (ví dụ dùng `3dmol`).** Cùng cơ chế: cài thư viện vào dự án chứa sách (`npm install --save-exact 3dmol`) rồi `import * as $3Dmol from "3dmol"` trong file `.sim.ts`.

```ts
import * as $3Dmol from "3dmol";

export default function mount(root: HTMLElement) {
  root.style.cssText = "position:relative;width:100%;height:100%;";
  const viewer = $3Dmol.createViewer(root, { backgroundColor: "white" });
  viewer.addModel(XYZ, "xyz"); // dữ liệu nguyên tử viết thẳng trong file (định dạng .xyz, đơn vị Å)
  viewer.setStyle({}, { stick: { radius: 0.12 }, sphere: { scale: 0.3 } });
  viewer.zoomTo();
  viewer.render();
}
```

- **Dữ liệu nằm trong file** (chuỗi `.xyz`), không tải từ địa chỉ ngoài: khung cách ly và tiêu đề bảo mật cấm tải mạng.
- Cỡ file gom của ví dụ nước khoảng 630 KB (3Dmol.js chiếm gần hết), còn dưới giới hạn 2 MB.
- 3D cần WebGL của trình duyệt. Thư viện nào cần `eval`, web worker hay tải ngoài thì **không chạy được** trong khung (tiêu đề bảo mật cố ý cấm); đừng nới tiêu đề, chọn thư viện khác hoặc bỏ tính năng đó.
- Công thức cấu tạo 2D (SMILES) chưa có ví dụ.

**Hình 3D bằng `fastgeo`.** `fastgeo` (không có trên npm) được đóng gói như `fastcalc.js`: file `.tgz` trong `vendor/`, cài bằng `npm install --save-dev --save-exact ./vendor/fastgeo-2.4.0.tgz`. Trong file `.sim.ts`: `import { createFigure, createWorkspace } from "fastgeo"`; dựng `createFigure(createWorkspace(), { projection: "ortho", view: [góc quay, góc nâng] })`, thêm điểm 3D, `drawSolid({ faces })`, rồi `figure.render()` trả về chuỗi SVG; cạnh khuất tự nét đứt. Vẽ lại với góc mới mỗi khi người đọc kéo chuột (ví dụ `cube.sim.ts`: hình lập phương ABCD.EFGH với mặt cắt chéo ACGE). Cỡ file gom khoảng 200 KB.

**Ví dụ:** `books/block-samples/chapter-01/06-simulations/` có con lắc đơn (`pendulum.html`), mô phỏng **thử tấn công** (`attack.html`), nơi trang tự thử làm các việc bị cấm và ghi BỊ CHẶN hay THÀNH CÔNG cho từng việc, và parabol ba thanh trượt viết bằng TypeScript với `fastcalc.js` (`parabola.sim.ts`). Thư mục `08-3d-molecules/` có phân tử nước 3D xoay được (`water.sim.ts`, dùng `3dmol`, dữ liệu trong `water-data.ts`) và hình lập phương 3D xoay được (`cube.sim.ts`, dùng `fastgeo`, phần vẽ trong `cube-figure.ts`).
### `Audio` và `Video`: âm thanh và video

**`Audio`: âm thanh tự lưu.** File nằm trong thư mục bài và đi theo sách (qua cổng đọc như ảnh).

```mdx
<Audio id="audio-tone" src="./tone.wav" title="Âm chuẩn 440 Hz" description="Một âm thuần 440 Hz kéo dài một giây.">

Bản ghi lời: một âm thuần, không có lời nói.

</Audio>
```

| Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|
| `src` | Có | File trong thư mục bài, bắt đầu bằng `./`; đuôi `.mp3`, `.m4a`, `.ogg` hoặc `.wav` |
| `title` | Có | Tên đoạn âm thanh |
| `description` | Có | Mô tả bằng chữ, luôn hiện |
| `id` | Không | Mã khối, giữ ổn định khi đăng |

Phần bên trong thẻ là **bản ghi lời** (hiện trong mục gập "Bản ghi lời"), có thể để trống. Giới hạn: **tối đa 10 MB** (cảnh báo trên 3 MB). Compiler kiểm **cả nội dung** (không chỉ đuôi): file `.mp3` thực chất là WAV bị từ chối. Trình phát không tải gì trước khi người đọc bấm phát.

**`Video`: video nhúng từ YouTube hoặc Vimeo.** Video **không nằm trong sách**; thư viện dựng địa chỉ khung từ mã, không nhận địa chỉ tự do.

```mdx
<Video id="video-essence" provider="youtube" video="WUvTyaaNkzM" title="Cốt lõi của giải tích"
  description="Video của kênh 3Blue1Brown giới thiệu giải tích." start="75" />
```

| Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|
| `provider` | Có | `youtube` hoặc `vimeo` (nơi khác: lỗi) |
| `video` | Có | Mã video. YouTube: đúng 11 ký tự chữ, số, `-`, `_`. Vimeo: 6 đến 12 chữ số |
| `title`, `description` | Có | Tên và mô tả bằng chữ |
| `start` | Không | Giây bắt đầu, số nguyên từ 0 đến 86399 |
| `id` | Không | Mã khối |

Phần bên trong thẻ là chú thích. **Mở trang không gửi gì cho nhà cung cấp**: khung chỉ được dựng khi người đọc bấm "Xem video" (đóng lại thì gỡ khung, video dừng). Khi tắt JavaScript không có khung: dùng liên kết "Xem trên YouTube" (hoặc Vimeo) luôn có bên dưới.

**Video không được bảo vệ như bài khóa.** Mã video nằm trong bài nên khách không thấy (cổng đọc chặn), nhưng ai biết mã đều xem được trên YouTube hay Vimeo. Hãy chọn chế độ **không công khai** hoặc **giới hạn tên miền** ở nhà cung cấp nếu nội dung cần giữ kín.

**Ví dụ:** `books/block-samples/chapter-01/07-media/` (âm thuần 440 Hz do mã tạo, và một video YouTube công khai).
### `Ref`: dẫn chiếu

| Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|
| `to` | Có | `id` của khối, công thức, bảng, hình, bài tập, tài liệu tham khảo, bài hoặc trang phụ trong cùng cuốn sách |

```mdx
Theo <Ref to="thm-continuity" />, hàm số liên tục tại điểm có đạo hàm.
```

- Công cụ tự điền chữ: "Định lý 1.2", "Hình 1.1", "(1.1)", "[1]" (tài liệu tham khảo). Dẫn tới bài hay trang phụ thì hiện tiêu đề.
- Người đọc xem nhanh nội dung tại chỗ và có nút đi tới. Nội dung bài khóa không bị lộ.
- Chỉ dẫn được tới thứ có `id`. Chưa dẫn chiếu được sang cuốn khác.

### Trang phụ đầu và cuối sách

Lời nói đầu, lộ trình học, bảng ký hiệu, bảng thuật ngữ, tài liệu tham khảo là **trang phụ**. Mỗi trang là một file `page.mdx` (cách khai ở [book-structure.md](book-structure.md)), mở đầu bằng `id` và `title`, soạn bằng đúng cú pháp của bài.

**Không dùng khối được đánh số** trong trang phụ: `Definition`, `Theorem`, `Lemma`, `Corollary`, `Example`, `Method`, `Exercise`, `Equation`, `Table`, `Figure`. Trang phụ không thuộc chương nào để đánh số. Bảng và công thức viết kiểu thường vẫn dùng được; **trang phụ chưa có hình**.

Bảng ký hiệu và bảng thuật ngữ **soạn tay** bằng bảng Markdown; công cụ không tự gom và không kiểm chúng.

### `Reference`: tài liệu tham khảo

Mỗi thẻ là một tài liệu. **Chỉ đặt trong trang phụ**, không đặt trong khối khác; bên trong chỉ viết đoạn văn.

| Thuộc tính | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | Có | Mã tài liệu, nên bắt đầu bằng `ref-` |

```mdx
<Reference id="ref-sample-book">

Tên tác giả, *Tên sách*, nhà xuất bản, năm.

</Reference>
```

Số 1, 2, 3 đánh chung cả cuốn theo thứ tự đọc. Trong bài, dẫn tới bằng `<Ref to="ref-sample-book" />`, hiện thành `[1]`. Chưa có trích dẫn kèm số trang.

### Danh sách định lý

Không soạn. Khai `theorem-list: true` trong `book.yaml` thì công cụ lập trang gồm mọi **Định lý, Bổ đề, Hệ quả**, chia theo chương, chỉ có số và tên (không có phát biểu). Nên đặt `id` cho các khối này; khối không có `id` thì danh sách chỉ dẫn tới đầu bài và build cảnh báo.

Ví dụ chạy thật: `books/calculus-intro/`.

## 10. Bài mẫu ghép lại

```mdx
---
id: tangent-line
title: Tiếp tuyến và đạo hàm
---

<Objectives>

- Hiểu ý nghĩa hình học của đạo hàm.

</Objectives>

## Đạo hàm tại một điểm

<Definition id="def-derivative">

Đạo hàm của $f$ tại $x_0$ là giới hạn hữu hạn (nếu có)
$f'(x_0) = \lim_{x \to x_0} \dfrac{f(x) - f(x_0)}{x - x_0}$.

</Definition>

Từ <Ref to="def-derivative" /> suy ra kết quả sau.

<Theorem id="thm-continuity">

Nếu $f$ có đạo hàm tại $x_0$ thì $f$ liên tục tại $x_0$.

</Theorem>

<Proof>

Với $x \neq x_0$, ta có $f(x) - f(x_0) = \dfrac{f(x) - f(x_0)}{x - x_0}\,(x - x_0)$.
Cho $x \to x_0$, vế phải dần về $f'(x_0) \cdot 0 = 0$.

</Proof>

## Luyện tập

<Exercise id="exr-square-at-3" level="basic">

Tính đạo hàm của $f(x) = x^2$ tại $x_0 = 3$.

<Solution>

$f'(3) = 6$.

</Solution>

</Exercise>
```

Nếu đây là chương 1 và bài đầu tiên, người đọc thấy: Định nghĩa 1.1, Định lý 1.2, Bài tập 1.1.

## 11. Quy ước đặt `id`

- Tiếng Anh, chữ thường, chữ số, nối bằng gạch ngang; bắt đầu bằng chữ cái.
- **Không trùng trong toàn cuốn sách**, tính chung cả `id` chương, bài, khối.
- **Đã đăng thì không đổi** và không dùng lại cho nội dung khác: tiến độ và dẫn chiếu dựa vào `id`.
- Đặt theo nội dung, không theo số thứ tự hiển thị, vì số thay đổi khi chèn khối mới.

Tiền tố nên dùng (công cụ không bắt buộc):

| Loại | Tiền tố | Loại | Tiền tố |
|---|---|---|---|
| `Definition` | `def-` | `Method` | `method-` |
| `Theorem` | `thm-` | `Exercise` | `exr-` |
| `Lemma` | `lem-` | `Figure` | `fig-` |
| `Corollary` | `cor-` | `Equation` | `eq-` |
| `Example` | `ex-` | `Table` | `tbl-` |

## 12. Lỗi thường gặp

Công cụ phải **dừng build** và báo `tệp:dòng:cột` kèm lời giải thích tiếng Việt.

| Viết sai | Ví dụ | Cách sửa |
|---|---|---|
| Thẻ không tồn tại | `<DinhLy>`, `<theorem>` | Dùng đúng tên, phân biệt chữ hoa |
| Thiếu thẻ đóng | Có `<Proof>`, không có `</Proof>` | Thêm thẻ đóng |
| Thuộc tính lạ | `color="red"` | Bỏ; màu do theme quyết |
| Thiếu thuộc tính bắt buộc | `Exercise` không có `id`; `Figure` không có `alt` | Bổ sung |
| Giá trị không phải chuỗi | `level={1}` | `level="basic"` |
| `id` trùng hoặc sai dạng | `id="Định lý 1"` | Đổi theo mục 11 |
| `level` chưa khai | `level="hard"` | Dùng mức đã khai |
| Lồng khối không cho phép | `Proof` trong `Theorem` | Đặt `Proof` ngay sau `Theorem` |
| `Hint`, `Solution` đặt ngoài `Exercise` | | Đưa vào `Exercise` hoặc dùng khối khác |
| Sai thứ tự trong bài tập | `Hint` sau `Solution` | Đề bài, gợi ý, lời giải |
| `Solutions` đặt trong bài tập | `Solutions` trong `Exercise` hoặc `Solution` | Viết nhiều `Solution` liền nhau |
| `Table` không chứa đúng một bảng | Hai bảng, hoặc có thêm đoạn văn | Mỗi `Table` một bảng |
| `Solutions` chỉ có một `Way` | | Thêm cách giải hoặc bỏ `Solutions` |
| Dẫn chiếu hỏng | `to` trỏ tới `id` không có | Sửa `id` |
| File hình không có | `src` sai đường dẫn | Sửa đường dẫn |
| Công thức sai cú pháp | `$\frac{1}{$` | Sửa công thức |
| `import`, `export`, `{...}`, HTML | `<br>`, `{1 + 1}` | Bỏ |
| Dùng `#` hoặc đặt tiêu đề trong khối | | Dùng `##` ngoài khối |
| Khối được đánh số trong trang phụ | `Theorem` trong lời nói đầu | Chuyển vào bài, hoặc viết thành chữ thường |
| `Reference` đặt trong bài | | Đưa vào trang phụ |

## 13. Điểm bổ sung đã duyệt

1. `alt` bắt buộc cho mọi hình; cấm cú pháp ảnh của Markdown.
2. Cấm thẻ HTML.
3. Quy tắc lồng khối ở mục 5; `Proof` đặt sau `Theorem`.
4. Bài tập được viết nhiều `Solution`, hiển thị dạng tab. `Solutions` (ít nhất hai `Way`) dùng ngoài bài tập.
5. Số công thức dạng (chương.thứ tự); bảng bọc trong `Table` được đánh số riêng.
6. `id` không trùng trong cả cuốn, kể cả `id` chương và bài.

Thay đổi cú pháp về sau phải được chủ dự án duyệt.

## 14. Chưa thiết kế

| Phần | Khi nào |
|---|---|
| Trích dẫn kèm số trang; chỉ mục theo từ khóa; thuật ngữ, ký hiệu tự gom; phụ lục có khối đánh số riêng; hình trong trang phụ | Chưa xếp lịch |
| 3D, cấu tạo phân tử (M5 nhóm 4). `Simulation` (M5 nhóm 1; viết bằng TypeScript ở nhóm 3), `Audio` và `Video` (M5 nhóm 2) đã có | M5 |
