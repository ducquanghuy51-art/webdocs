import type { TemplateProps, TemplateSamples } from '@webdocs/domain-visuals/contracts';

type Props = TemplateProps<'slide', 'theorem-corollary-edge'>;

export const theoremCorollarySamples: TemplateSamples<Props> = {
  typical: {
    eyebrow: 'Bất đẳng thức',
    title: 'Hai bài toán cực trị từ AM–GM',
    statement: 'Với mọi $a, b \\ge 0$: $a + b \\ge 2\\sqrt{ab}$, đẳng thức xảy ra khi và chỉ khi $a = b$.',
    conditions: ['$a$ và $b$ đều không âm'],
    corollaries: [
      { title: 'Tích không đổi', detail: 'Nếu $ab = P$ thì tổng $a+b$ nhỏ nhất bằng $2\\sqrt{P}$, khi $a = b$.' },
      { title: 'Tổng không đổi', detail: 'Nếu $a+b = S$ thì tích $ab$ lớn nhất bằng $\\dfrac{S^2}{4}$, khi $a = b$.' },
    ],
    counterexample: 'Với $a = -4$, $b = -1$: $a + b = -5 < 4 = 2\\sqrt{ab}$.',
  },
  shortest: {
    title: 'Tổng góc',
    statement: 'Tổng ba góc của tam giác là $180^\\circ$.',
    corollaries: ['Mỗi góc của tam giác đều bằng $60^\\circ$.'],
  },
  longest: {
    eyebrow: 'Đại số trừu tượng · Nhóm hữu hạn',
    sectionCode: 'Định lý 3.2',
    title: 'Định lý Lagrange về cấp của nhóm con',
    subtitle: 'Từ phép đếm lớp kề đến định lý Fermat nhỏ',
    statement: 'Cho $H$ là nhóm con của nhóm hữu hạn $G$. Khi đó cấp của $H$ là ước của cấp của $G$, và $|G| = [G:H]\\cdot|H|$, trong đó $[G:H]$ là số lớp kề trái.',
    conditions: ['$G$ phải là nhóm hữu hạn', '$H$ phải là nhóm con, không phải tập con bất kì', 'Phép toán trên $H$ lấy từ $G$'],
    corollaries: [
      { title: 'Cấp của phần tử', detail: 'Cấp của mỗi phần tử $a \\in G$ là ước của $|G|$.' },
      { title: 'Lũy thừa', detail: 'Với mọi $a \\in G$ ta có $a^{|G|} = e$.' },
      { title: 'Cấp nguyên tố', detail: 'Nếu $|G|$ nguyên tố thì $G$ là nhóm cyclic.' },
      { title: 'Fermat nhỏ', detail: 'Với $p$ nguyên tố, $p \\nmid a$: $a^{p-1} \\equiv 1 \\pmod p$.' },
    ],
    counterexample: 'Chiều ngược sai: nhóm $A_4$ cấp $12$ không có nhóm con cấp $6$.',
    sectionTag: 'Toán · Đại số',
  },
};
