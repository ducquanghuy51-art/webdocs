import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'property-axioms'>;

export const propertyAxiomsSamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Xác suất · Hệ tiên đề',
    title: 'Ba tiên đề Kolmogorov',
    subtitle: 'Trên không gian mẫu $\\Omega$ với họ biến cố $\\mathcal{F}$',
    axioms: [
      { title: 'Không âm', latex: 'P(A) \\ge 0', detail: 'Với mọi biến cố $A \\in \\mathcal{F}$.' },
      { title: 'Chuẩn hóa', latex: 'P(\\Omega) = 1', detail: 'Biến cố chắc chắn có xác suất bằng $1$.' },
      {
        title: 'Cộng tính đếm được',
        latex: 'P\\Big(\\bigcup_{i=1}^{\\infty} A_i\\Big) = \\sum_{i=1}^{\\infty} P(A_i)',
        detail: 'Khi các biến cố $A_i$ đôi một xung khắc.',
      },
    ],
    source: 'A. N. Kolmogorov, Grundbegriffe der Wahrscheinlichkeitsrechnung (1933)',
  },
  shortest: {
    title: 'Lũy thừa',
    axioms: [
      { title: 'Tích', latex: 'a^m a^n = a^{m+n}' },
      { title: 'Bậc', latex: '(a^m)^n = a^{mn}' },
    ],
  },
  longest: {
    eyebrow: 'Đại số tuyến tính · Định nghĩa',
    sectionCode: 'Định nghĩa 4.1',
    title: 'Không gian vectơ: các tiên đề của phép nhân với số',
    subtitle: 'Áp dụng cho mọi vectơ $u, v \\in V$ và mọi số thực $\\alpha, \\beta$',
    axioms: [
      { title: 'Có vectơ không', latex: '\\exists\\,0:\\; u + 0 = u', detail: 'Vectơ $0$ dùng chung cho mọi $u$.' },
      { title: 'Có vectơ đối', latex: 'u + (-u) = 0', detail: 'Nhờ đó định nghĩa được phép trừ.' },
      { title: 'Phân phối theo vectơ', latex: '\\alpha(u+v) = \\alpha u + \\alpha v', detail: 'Số nhân vào từng vectơ.' },
      { title: 'Phân phối theo số', latex: '(\\alpha+\\beta)u = \\alpha u + \\beta u', detail: 'Vectơ nhân với từng số.' },
      { title: 'Kết hợp với số', latex: '\\alpha(\\beta u) = (\\alpha\\beta)u', detail: 'Nhân hai lần bằng nhân tích.' },
      { title: 'Phần tử đơn vị', latex: '1u = u', detail: 'Số $1$ giữ nguyên mọi vectơ.' },
    ],
    footer: 'Cùng với giao hoán và kết hợp của phép cộng, đủ tám tiên đề.',
    sectionTag: 'Toán · Đại số',
  },
};
