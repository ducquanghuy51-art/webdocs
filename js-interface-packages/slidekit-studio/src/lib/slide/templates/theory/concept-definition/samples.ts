import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'concept-definition'>;

export const conceptDefinitionSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Giải tích 11 · Đạo hàm',
    sectionCode: 'Định nghĩa 2.1',
    title: 'Đạo hàm của hàm số tại một điểm',
    statement:
      'Cho hàm số $y = f(x)$ xác định trên khoảng $(a; b)$ và $x_0 \\in (a; b)$. Giới hạn hữu hạn (nếu có) của tỉ số dưới đây khi $x \\to x_0$ gọi là ==đạo hàm== của $f$ tại $x_0$.',
    formulaLatex: "f'(x_0) = \\lim_{x \\to x_0} \\dfrac{f(x) - f(x_0)}{x - x_0}",
    equationNumber: '(2.1)',
    notations: [
      { symbolLatex: "f'(x_0)", meaning: 'Đạo hàm của $f$ tại điểm $x_0$' },
      { symbolLatex: 'x - x_0', meaning: 'Số gia của biến số' },
      { symbolLatex: 'f(x) - f(x_0)', meaning: 'Số gia tương ứng của hàm số' },
    ],
    conditions: ['Giới hạn phải tồn tại và hữu hạn; khi đó $f$ liên tục tại $x_0$.'],
  },
  shortest: {
    title: 'Số nguyên tố',
    statement: 'Số tự nhiên lớn hơn $1$, chỉ có hai ước là $1$ và chính nó.',
  },
  longest: {
    eyebrow: 'Khoa học máy tính · Tính đúng đắn của thuật toán',
    sectionCode: 'Định nghĩa 3.14',
    title: 'Đại lượng bất biến và tính đúng đắn của vòng lặp',
    subtitle: 'Công cụ để chứng minh một vòng lặp cho ra kết quả đúng',
    statement:
      'Cho vòng lặp có điều kiện lặp $B$ và thân lặp biến trạng thái $s$ thành $f(s)$. Vị từ $P$ được gọi là ==bất biến của vòng lặp== nếu $P$ đúng trước lần lặp đầu tiên và, mỗi khi $P(s) \\wedge B(s)$ đúng trước một lần lặp, thì $P(f(s))$ cũng đúng ngay sau lần lặp đó.',
    formulaLatex:
      'P(s_0) \\wedge \\forall s\\,\\bigl(P(s) \\wedge B(s) \\Rightarrow P(f(s))\\bigr) \\;\\Longrightarrow\\; P(s_{\\text{cuối}}) \\wedge \\neg B(s_{\\text{cuối}})',
    equationNumber: '(3.14)',
    notations: [
      { symbolLatex: 's_0', meaning: 'Trạng thái ngay trước lần lặp đầu tiên' },
      { symbolLatex: 'B(s)', meaning: 'Điều kiện để vòng lặp chạy thêm một lần' },
      { symbolLatex: 'f(s)', meaning: 'Trạng thái sau một lần chạy thân vòng lặp' },
      { symbolLatex: 's_{\\text{cuối}}', meaning: 'Trạng thái khi vòng lặp vừa dừng lại' },
    ],
    conditions: [
      'Vòng lặp phải dừng sau hữu hạn bước; bất biến không tự bảo đảm điều này.',
      'Thân vòng lặp không được có hiệu ứng phụ nằm ngoài trạng thái $s$.',
      'Kết luận cần thêm $\\neg B$: chỉ riêng bất biến chưa cho ra kết quả.',
    ],
    footer: 'Tính dừng được chứng minh riêng bằng một hàm biến thiên giảm ngặt.',
    source: 'Cormen và cộng sự, Introduction to Algorithms, chương 2',
    sectionTag: 'CS · Thuật toán',
  },
};
