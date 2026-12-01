# Cú pháp soạn bài

**Bản nháp để thảo luận, chưa được duyệt.** Chưa có công cụ nào đọc cú pháp này, nên các ví dụ chưa được chạy thử.

Phần đã chốt: viết bằng MDX, khối dùng thẻ thành phần, đánh số tự động theo chương, bài tập viết trong bài, gợi ý và lời giải mở lần lượt, mỗi hình `fast*` một file. **Tên thẻ và thuộc tính bên dưới đều là đề xuất.**

## 1. Nguyên tắc

- Bài chỉ ghi nội dung, không ghi màu sắc hay bố cục.
- Không viết `import`, `export`, biểu thức JavaScript. Thuộc tính luôn là chuỗi trong dấu nháy.
- Không tự đánh số. Công cụ đánh số khi build.
- Để một dòng trống sau thẻ mở và trước thẻ đóng.

## 2. Đầu bài

```mdx
---
id: dao-ham-tiep-tuyen
title: Tiếp tuyến và đạo hàm
---
```

`id` của bài giữ nguyên dù đổi tên thư mục hay tiêu đề.

## 3. Viết thông thường

Dùng Markdown: `##` mục, `###` tiểu mục, danh sách, bảng, `**đậm**`, `*nghiêng*`, chú thích `[^1]`. Tiêu đề bài lấy từ `title`, không viết `#` trong bài.

| Nội dung | Cách viết |
|---|---|
| Công thức trong dòng | `$f'(x_0)$` |
| Công thức riêng dòng | `$$ ... $$` |
| Phương trình hóa học | `$\ce{2H2 + O2 -> 2H2O}$` |
| Mã chương trình | Khối ba dấu huyền, ghi tên ngôn ngữ |

Công thức cần đánh số và dẫn chiếu:

```mdx
<Equation id="eq-dinh-nghia-dao-ham">

$$
f'(x_0) = \lim_{x \to x_0} \frac{f(x) - f(x_0)}{x - x_0}
$$

</Equation>
```

## 4. Các khối

Thuộc tính chung: `id` (cần khi muốn dẫn chiếu), `title` (tên khối, không bắt buộc).

```mdx
<Definition id="dn-dao-ham" title="Đạo hàm tại một điểm">

Cho hàm số $f$ xác định trên khoảng $(a; b)$ và $x_0 \in (a; b)$. Nếu giới hạn
$\lim_{x \to x_0} \dfrac{f(x) - f(x_0)}{x - x_0}$ tồn tại hữu hạn thì giới hạn đó
gọi là đạo hàm của $f$ tại $x_0$.

</Definition>

<Theorem id="dl-lien-tuc" title="Đạo hàm và liên tục">

Nếu $f$ có đạo hàm tại $x_0$ thì $f$ liên tục tại $x_0$.

</Theorem>

<Proof>

Với $x \neq x_0$, ta có $f(x) - f(x_0) = \dfrac{f(x) - f(x_0)}{x - x_0}\,(x - x_0)$.
Cho $x \to x_0$, vế phải dần về $f'(x_0) \cdot 0 = 0$.

</Proof>

<Counterexample>

Chiều ngược lại sai: $f(x) = |x|$ liên tục tại $0$ nhưng không có đạo hàm tại $0$.

</Counterexample>
```

| Nhóm | Thẻ | Hiển thị | Đánh số |
|---|---|---|---|
| Nền | `Definition` | Định nghĩa | Có |
| | `Theorem` | Định lý | Có |
| | `Proof` | Chứng minh | Không |
| | `Example` | Ví dụ | Có |
| Trực giác, ý tưởng | `Intuition` | Trực giác cốt lõi | Không |
| | `KeyIdea` | Ý tưởng chìa khóa | Không |
| | `Analysis` | Phân tích tìm hướng giải | Không |
| Lưu ý, sai lầm | `Note` | Lưu ý | Không |
| | `Pitfall` | Cạm bẫy | Không |
| | `EdgeCase` | Trường hợp biên | Không |
| | `Counterexample` | Phản ví dụ | Không |
| Phương pháp, tóm tắt | `Objectives` | Mục tiêu bài học | Không |
| | `Method` | Dạng toán và phương pháp | Có |
| | `Summary` | Bảng tổng kết | Không |
| Bổ trợ | `Lemma` | Bổ đề | Có |
| | `Corollary` | Hệ quả | Có |
| | `Remark` | Nhận xét | Không |

## 5. Nhiều cách giải và thuật toán

```mdx
<Solutions>

<Way title="Dùng định nghĩa">

Nội dung cách 1.

</Way>

<Way title="Dùng công thức">

Nội dung cách 2.

</Way>

</Solutions>

<Steps title="Tính đạo hàm bằng định nghĩa">

<Step>

Lập tỉ số $\dfrac{f(x) - f(x_0)}{x - x_0}$ và rút gọn.

</Step>

<Step>

Tìm giới hạn của tỉ số khi $x \to x_0$.

</Step>

</Steps>
```

## 6. Bài tập

```mdx
<Exercise id="bt-dao-ham-01" level="co-ban">

Dùng định nghĩa, tính đạo hàm của $f(x) = x^2$ tại $x_0 = 3$.

<Hint>

Viết $x^2 - 9$ thành tích.

</Hint>

<Hint>

Rút gọn thừa số $x - 3$ trước khi lấy giới hạn.

</Hint>

<Solution>

Với $x \neq 3$: $\dfrac{x^2 - 9}{x - 3} = x + 3$. Vậy $f'(3) = 6$.

</Solution>

</Exercise>
```

- `id` bắt buộc, để sau này tách được sang cơ sở dữ liệu bài tập.
- `level`: `co-ban`, `van-dung`, `nang-cao`.
- Thứ tự mở: các gợi ý theo thứ tự viết, rồi đến lời giải.
- Lời giải có nhiều cách thì đặt `Solutions` bên trong `Solution`.

## 7. Hình

```mdx
<Figure id="hinh-cat-tuyen" src="./cat-tuyen.fig.ts">

Cát tuyến $MN$ quay quanh $M$ và dần đến tiếp tuyến.

</Figure>
```

`src` là file mã vẽ hình hoặc file ảnh trong thư mục bài. Phần bên trong thẻ là chú thích. Cách viết bên trong file `.fig.ts` sẽ được định khi thử `fast*`.

## 8. Dẫn chiếu

```mdx
Theo <Ref to="dl-lien-tuc" />, hàm số liên tục tại điểm có đạo hàm.
```

Công cụ tự điền chữ, ví dụ "Định lý 1.1". Dẫn tới `id` không tồn tại thì build báo lỗi.

## 9. Quy ước đặt `id`

- Chữ thường, không dấu, nối bằng gạch ngang.
- **Không trùng trong toàn cuốn sách.**
- Tiền tố gợi ý: `dn-`, `dl-`, `bd-`, `vd-`, `bt-`, `hinh-`, `eq-`.
- Đã đăng thì không đổi.

## 10. Chưa thiết kế

Video, âm thanh, mô phỏng, 3D, cấu tạo phân tử (M5); lời nói đầu, bảng ký hiệu, thuật ngữ, tài liệu tham khảo (M2).

## 11. Câu hỏi cần chốt

1. **Tên thẻ:** tiếng Anh như trên (gần với dự án cũ), hay tiếng Việt không dấu (`DinhLy`, `ViDu`, `BaiTap`)?
2. **Cách đếm.** Chọn một:
   - **a.** Mỗi loại một dãy số riêng: Định nghĩa 1.1, Định lý 1.1, Ví dụ 1.1.
   - **b.** Dùng chung một dãy: Định nghĩa 1.1, Định lý 1.2, Ví dụ 1.3.
3. **Mức độ bài tập:** 3 mức như trên đủ chưa, hay bạn dùng tên và số mức khác?
4. **Khối trong bảng ở mục 4:** loại nào đánh số chưa đúng ý, thiếu loại nào?
