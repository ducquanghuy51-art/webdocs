import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'theorem-proof'>;

export const theoremProofSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Giải tích lồi',
    title: 'Điều kiện bậc nhất của hàm lồi',
    theoremLabel: 'Định lý 2.1',
    statement: 'Cho $f$ khả vi trên tập lồi mở $D$. Khi đó $f$ lồi khi và chỉ khi đồ thị nằm trên mọi tiếp diện:',
    formulaLatex: 'f(y) \\ge f(x) + \\nabla f(x)^{\\top}(y - x) \\quad \\forall x, y \\in D',
    proofSteps: [
      { title: 'Chiều thuận', detail: 'Với $t \\in (0;1]$: $f(x + t(y-x)) \\le (1-t)f(x) + t f(y)$.' },
      { title: 'Cho $t \\to 0^+$', detail: 'Chuyển vế, chia cho $t$ rồi lấy giới hạn được bất đẳng thức.' },
      { title: 'Chiều đảo', detail: 'Áp dụng tại $z = \\theta x + (1-\\theta)y$ cho $x$, $y$ rồi cộng theo trọng số.' },
    ],
    marginNotes: [
      { title: 'Hệ quả', detail: 'Điểm dừng là cực tiểu toàn cục.', latex: '\\nabla f(x^*) = 0' },
      { title: 'Cần miền lồi', detail: 'Đoạn nối $x$ và $y$ phải nằm trong $D$.' },
    ],
    source: 'Boyd & Vandenberghe, Convex Optimization, mục 3.1.3',
  },
  shortest: { title: 'Tổng chẵn', statement: 'Tổng hai số chẵn là số chẵn.', proofSteps: ['$2m + 2n = 2(m+n)$ chia hết cho $2$.'] },
  longest: {
    eyebrow: 'Số học · Chứng minh phản chứng',
    sectionCode: 'Mục 1.3',
    title: 'Định lý Euclid: có vô hạn số nguyên tố',
    theoremLabel: 'Định lý 1.3',
    statement: 'Với mọi danh sách hữu hạn các số nguyên tố $p_1, \\ldots, p_n$, luôn tồn tại một số nguyên tố không nằm trong danh sách đó. Vì vậy không có số nguyên tố lớn nhất.',
    proofSteps: [
      { title: 'Giả sử phản chứng', detail: 'Chỉ có đúng các số nguyên tố $p_1, \\ldots, p_n$.' },
      { title: 'Dựng số mới', latex: 'N = p_1 p_2 \\cdots p_n + 1' },
      { detail: 'Vì $N > 1$ nên $N$ có một ước nguyên tố $q$, và $q = p_i$ với một chỉ số $i$.' },
      { detail: 'Khi đó $q$ chia hết cả $N$ và tích, nên chia hết hiệu:', latex: 'q \\mid N - p_1 \\cdots p_n = 1' },
      { title: 'Kết luận', detail: 'Không số nguyên tố nào chia hết $1$: giả sử sai.', emphasis: true },
    ],
    marginNotes: [
      { title: 'Lưu ý', detail: '$N$ không nhất thiết là số nguyên tố.', latex: '30031 = 59 \\cdot 509' },
      { title: 'Nguồn gốc', detail: 'Euclid, Cơ sở, quyển IX, mệnh đề 20.' },
    ],
    sectionTag: 'Toán · Số học',
  },
};
