import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';

export const theoremCorollaryProfile: TemplateProfile<'video', 'theorem-corollary-edge'> = {
  id: 'theorem-corollary-edge',
  medium: 'video',
  purposeVi: 'Người học dùng được định lý để suy ra hệ quả và biết khi nào định lý không còn đúng.',
  rules: {enterFrames: 170, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    statement: 'Phát biểu định lý làm gốc. Công thức viết trong $…$.',
    corollaries: 'Hệ quả: chuỗi, hoặc title và detail. Hiện từng hệ quả.',
    conditions: 'Giả thiết của định lý, hiện trước các hệ quả.',
    counterexample: 'Phản ví dụ khi bỏ một giả thiết.',
    visual: 'Hình minh họa đặt cột phải ở khổ ngang.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 30, max: 36}},
    subtitle: {characters: {min: 8, ideal: 40, max: 41}},
    statement: {characters: {min: 20, ideal: 80, max: 98}},
    conditions: {items: {min: 1, ideal: 2, max: 3}, characters: {min: 8, ideal: 30, max: 39}},
    corollaries: {items: {min: 1, ideal: 2, max: 4}, characters: {min: 23, ideal: 41, max: 41}},
    counterexample: {characters: {min: 9, ideal: 51, max: 51}},
  },
  overflow: {strategy: 'error', noteVi: 'Quá bốn hệ quả hoặc chữ vượt sức chứa thì tách sang cảnh sau.'},
  focalPoint: {field: 'statement', reasonVi: 'Định lý là gốc; mọi hệ quả và phản ví dụ đều quy về câu này.'},
  layout: 'grid',
  samples: {
    typical: {
      eyebrow: 'Bất đẳng thức',
      title: 'Bất đẳng thức AM–GM',
      statement: 'Với mọi $a, b \\ge 0$: $a + b \\ge 2\\sqrt{ab}$, dấu bằng khi $a = b$.',
      conditions: ['$a$ và $b$ đều không âm'],
      corollaries: [
        {title: 'Tích không đổi', detail: 'Nếu $ab = P$ thì tổng $a+b$ nhỏ nhất bằng $2\\sqrt{P}$.'},
        {title: 'Tổng không đổi', detail: 'Nếu $a+b = S$ thì tích $ab$ lớn nhất bằng $\\dfrac{S^2}{4}$.'},
      ],
      counterexample: 'Với $a = -4$, $b = -1$: $a + b = -5 < 4 = 2\\sqrt{ab}$.',
    },
    shortest: {
      title: 'Tổng góc',
      statement: 'Tổng ba góc của tam giác là $180^\\circ$.',
      corollaries: ['Tam giác đều: mỗi góc $60^\\circ$.'],
    },
    longest: {
      eyebrow: 'Đại số, nhóm hữu hạn',
      title: 'Định lý Lagrange về cấp của nhóm con',
      subtitle: 'Từ phép đếm lớp kề đến định lý Fermat nhỏ',
      statement:
        'Cho $H$ là nhóm con của nhóm hữu hạn $G$. Khi đó cấp của $H$ là ước của cấp của $G$: $|G| = [G:H]\\cdot|H|$, với $[G:H]$ là số lớp kề trái.',
      conditions: ['$G$ phải là nhóm hữu hạn', '$H$ là nhóm con, không phải tập con bất kì', 'Phép toán trên $H$ lấy từ $G$'],
      corollaries: [
        {title: 'Cấp của phần tử', detail: 'Cấp của mỗi phần tử $a \\in G$ là ước của $|G|$.'},
        {title: 'Lũy thừa', detail: 'Với mọi $a \\in G$ ta có $a^{|G|} = e$, phần tử đơn vị.'},
        {title: 'Cấp nguyên tố', detail: 'Nếu $|G|$ là số nguyên tố thì $G$ là nhóm cyclic.'},
        {title: 'Fermat nhỏ', detail: 'Với $p$ nguyên tố và $p \\nmid a$ thì $a^{p-1} \\equiv 1 \\pmod p$.'},
      ],
      counterexample: 'Chiều ngược sai: nhóm $A_4$ cấp $12$ không có nhóm con cấp $6$.',
    },
  },
  docs: {
    mdx: `<VideoTheoremCorollaryScene
  title="Tổng góc"
  statement="Tổng ba góc của tam giác là $180^\\circ$."
  corollaries={['Tam giác đều: mỗi góc $60^\\circ$.']}
/>`,
    jsx: `import {VideoTheoremCorollaryScene} from '@lib/video';

export const Example = () => (
  <VideoTheoremCorollaryScene
    title="Tổng góc"
    statement="Tổng ba góc của tam giác là $180^\\\\circ$."
    conditions={['Tam giác nằm trong mặt phẳng']}
    corollaries={[{title: 'Tam giác đều', detail: 'Mỗi góc bằng $60^\\\\circ$.'}]}
  />
);`,
  },
};
