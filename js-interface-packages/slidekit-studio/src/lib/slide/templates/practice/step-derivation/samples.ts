import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'step-derivation'>;

export const stepDerivationSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Luyện tập · Đại số',
    title: 'Công thức nghiệm phương trình bậc hai',
    problem: 'Giải $ax^2 + bx + c = 0$ với $a \\ne 0$ bằng cách đưa về bình phương.',
    steps: [
      { title: 'Chia cho $a$', detail: 'Chuyển hằng số sang vế phải.', latex: 'x^2 + \\dfrac{b}{a}x = -\\dfrac{c}{a}' },
      { title: 'Thêm bình phương', detail: 'Cộng $\\left(\\frac{b}{2a}\\right)^2$ vào hai vế.', latex: '\\left(x + \\dfrac{b}{2a}\\right)^2 = \\dfrac{b^2 - 4ac}{4a^2}' },
      { title: 'Khai căn', detail: 'Được khi $\\Delta = b^2 - 4ac \\ge 0$.', latex: 'x + \\dfrac{b}{2a} = \\pm\\dfrac{\\sqrt{\\Delta}}{2a}' },
    ],
    conclusion: 'Với $\\Delta \\ge 0$: $x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$',
  },
  shortest: { title: 'Giải phương trình', steps: ['$2x + 6 = 0$ nên $x = -3$.'] },
  longest: {
    eyebrow: 'Luyện tập · Dãy số',
    sectionCode: 'Bài 4.2',
    title: 'Tổng $n$ số hạng đầu của cấp số nhân',
    problem: 'Cho cấp số nhân có số hạng đầu $u_1$, công bội $q \\ne 1$. Tính $S_n = u_1 + u_2 + \\dots + u_n$.',
    givenLatex: 'u_k = u_1 q^{k-1}',
    steps: [
      { title: 'Viết tổng', detail: 'Liệt kê theo công bội.', latex: 'S_n = u_1 + u_1 q + \\dots + u_1 q^{n-1}' },
      { title: 'Nhân với $q$', detail: 'Mỗi số hạng dịch đi một bậc.', latex: 'qS_n = u_1 q + u_1 q^2 + \\dots + u_1 q^{n}' },
      { title: 'Trừ từng vế', detail: 'Các số hạng giữa triệt tiêu.', latex: 'S_n - qS_n = u_1 - u_1 q^{n}' },
      { title: 'Rút $S_n$', detail: 'Chia được vì $q \\ne 1$.', latex: 'S_n(1 - q) = u_1(1 - q^{n})' },
    ],
    conclusion: '$S_n = \\dfrac{u_1(1 - q^{n})}{1 - q}$; khi $q = 1$ thì $S_n = nu_1$.',
    source: 'Toán 11, chương Dãy số',
    sectionTag: 'Toán · Đại số',
  },
};
