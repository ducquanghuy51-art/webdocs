import {createElement} from 'react';
import type {TemplateProfile} from '@webdocs/domain-visuals/contracts';
import {GravityFigure} from './GravityFigure';

export const conceptDefinitionProfile: TemplateProfile<'video', 'concept-definition'> = {
  id: 'concept-definition',
  medium: 'video',
  purposeVi:
    'Người học nêu được khái niệm bằng lời, đọc được công thức và biết khi nào công thức áp dụng được.',
  rules: {enterFrames: 250, holdFrames: 75, exitFrames: 0, reducedMotion: 'final-frame'},
  fields: {
    statement:
      'Định nghĩa bằng lời, một hoặc hai câu. Viết công thức ngắn trong $…$ và đặt cụm từ quan trọng nhất trong ==…==.',
    formulaLatex:
      'Công thức của khái niệm, là điểm nhấn của cảnh. Tự co cho vừa bề rộng. Bỏ trống nếu khái niệm chỉ có lời.',
    notations:
      'Giải thích từng ký hiệu. Viết symbolLatex đúng như trong công thức để ký hiệu sáng lên khi được giải thích.',
    conditions: 'Điều kiện để định nghĩa hoặc công thức đúng.',
    visual: 'Hình minh họa đặt cạnh công thức ở khổ ngang, dưới công thức ở khổ dọc.',
  },
  capacity: {
    title: {characters: {min: 4, ideal: 22, max: 32}},
    subtitle: {characters: {min: 8, ideal: 36, max: 52}},
    statement: {characters: {min: 30, ideal: 120, max: 160}},
    notations: {items: {min: 1, ideal: 3, max: 4}, characters: {min: 2, ideal: 18, max: 28}},
    conditions: {items: {min: 1, ideal: 1, max: 2}, characters: {min: 8, ideal: 36, max: 52}},
  },
  overflow: {
    strategy: 'error',
    noteVi:
      'Trong sức chứa, cảnh tự thu nhỏ cho vừa khung. Vượt sức chứa thì báo lỗi; hãy tách phần giải thích sang cảnh sau.',
  },
  focalPoint: {
    field: 'formulaLatex',
    reasonVi: 'Công thức nén cả định nghĩa vào một dòng; lời, ký hiệu và điều kiện đều dẫn về nó.',
  },
  layout: 'focus',
  samples: {
    typical: {
      eyebrow: 'Giải tích 11',
      title: 'Đạo hàm tại một điểm',
      statement:
        'Đạo hàm của hàm số $y = f(x)$ tại điểm $x_0$ là ==giới hạn của tỉ số== giữa số gia của hàm số và số gia của đối số khi $x$ dần tới $x_0$.',
      formulaLatex: "f'(x_0) = \\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0}",
      notations: [
        {symbolLatex: 'f(x) - f(x_0)', meaning: 'số gia của hàm số'},
        {symbolLatex: 'x - x_0', meaning: 'số gia của đối số'},
        {symbolLatex: "f'(x_0)", meaning: 'đạo hàm tại điểm $x_0$'},
      ],
      conditions: [
        'Hàm số xác định trên một khoảng chứa $x_0$.',
        'Giới hạn tồn tại và là số hữu hạn.',
      ],
    },
    shortest: {
      title: 'Số vô tỉ',
      statement: 'Số thực không viết được ==dưới dạng phân số==.',
    },
    longest: {
      eyebrow: 'Vật lí 11, chương Trường hấp dẫn',
      title: 'Lực hấp dẫn giữa hai chất điểm',
      subtitle: 'Lực giữ Mặt Trăng cũng là lực làm quả táo rơi',
      statement:
        'Hai chất điểm bất kì hút nhau bằng một lực ==tỉ lệ thuận với tích hai khối lượng== và tỉ lệ nghịch với bình phương khoảng cách giữa chúng.',
      formulaLatex: 'F = G\\,\\frac{m_1 m_2}{r^2}',
      notations: [
        {symbolLatex: 'F', meaning: 'độ lớn lực hút giữa hai vật', unit: 'N'},
        {symbolLatex: 'G', meaning: 'hằng số hấp dẫn', unit: 'N·m²/kg²'},
        {symbolLatex: 'm_1 m_2', meaning: 'tích hai khối lượng', unit: 'kg²'},
        {symbolLatex: 'r', meaning: 'khoảng cách hai chất điểm', unit: 'm'},
      ],
      conditions: [
        'Hai vật rất nhỏ so với khoảng cách giữa chúng.',
        'Với hai quả cầu đồng chất, $r$ tính giữa hai tâm.',
      ],
      visual: createElement(GravityFigure),
    },
  },
  docs: {
    mdx: `Cảnh mở đầu nêu định nghĩa.

<VideoConceptDefinitionScene
  eyebrow="Giải tích 11"
  title="Đạo hàm tại một điểm"
  statement="Đạo hàm của hàm số $y = f(x)$ tại điểm $x_0$ là ==giới hạn của tỉ số== giữa số gia của hàm số và số gia của đối số."
  formulaLatex="f'(x_0) = \\lim_{x \\to x_0} \\frac{f(x) - f(x_0)}{x - x_0}"
  conditions={['Giới hạn tồn tại và là số hữu hạn.']}
/>`,
    jsx: `import {VideoConceptDefinitionScene} from '@lib/video';

export const Example = () => (
  <VideoConceptDefinitionScene
    eyebrow="Vật lí 10"
    title="Gia tốc trung bình"
    statement="Gia tốc trung bình cho biết ==vận tốc thay đổi nhanh hay chậm== trong một khoảng thời gian."
    formulaLatex="\\vec{a} = \\frac{\\Delta \\vec{v}}{\\Delta t}"
    notations={[
      {symbolLatex: '\\\\Delta \\\\vec{v}', meaning: 'độ biến thiên vận tốc', unit: 'm/s'},
      {symbolLatex: '\\\\Delta t', meaning: 'khoảng thời gian', unit: 's'},
    ]}
    conditions={['Khoảng thời gian $\\\\Delta t$ khác 0.']}
  />
);`,
  },
};
