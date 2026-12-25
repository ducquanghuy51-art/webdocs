import type {RawShowcaseItem} from '../../types';
import {createTemplateItem} from './createTemplateItem';

const demos = () => import('./theory.demos');

export const TEMPLATES_THEORY_ITEMS: readonly RawShowcaseItem[] = [
  createTemplateItem({
    purpose: 'concept-definition',
    componentName: 'VideoConceptDefinitionScene',
    order: 3270,
    loadDemo: () => demos().then((m) => m.VideoConceptDefinitionSceneDemo),
    contract: {
      summary: 'Người học nêu được khái niệm bằng lời, đọc được công thức và biết khi nào công thức áp dụng được.',
      durationInFrames: 330,
      usageCode: `import {VideoConceptDefinitionScene} from '@lib/video';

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
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tên khái niệm.'},
        {name: 'statement', type: 'string', defaultValue: 'bắt buộc', description: 'Định nghĩa bằng lời, một hoặc hai câu. Viết công thức ngắn trong $…$ và đặt cụm từ quan trọng nhất trong ==…==.'},
        {name: 'formulaLatex', type: 'string', defaultValue: 'tùy chọn', description: 'Công thức của khái niệm, là điểm nhấn của cảnh. Tự co cho vừa bề rộng. Bỏ trống nếu khái niệm chỉ có lời.'},
        {name: 'notations', type: 'NotationItem[]', defaultValue: 'tùy chọn', description: 'Giải thích từng ký hiệu. Viết symbolLatex đúng như trong công thức để ký hiệu sáng lên khi được giải thích.'},
        {name: 'conditions', type: 'string[]', defaultValue: 'tùy chọn', description: 'Điều kiện để định nghĩa hoặc công thức đúng.'},
        {name: 'visual', type: 'ReactNode', defaultValue: 'tùy chọn', description: 'Hình minh họa đặt cạnh công thức ở khổ ngang, dưới công thức ở khổ dọc.'},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'intuition-analogy',
    componentName: 'VideoIntuitionAnalogyScene',
    order: 3280,
    loadDemo: () => demos().then((m) => m.VideoIntuitionAnalogySceneDemo),
  }),
  createTemplateItem({
    purpose: 'key-takeaway-quote',
    componentName: 'VideoKeyTakeawayQuoteScene',
    order: 3290,
    loadDemo: () => demos().then((m) => m.VideoKeyTakeawayQuoteSceneDemo),
  }),
  createTemplateItem({
    purpose: 'theorem-proof',
    componentName: 'VideoTheoremProofScene',
    order: 3300,
    loadDemo: () => demos().then((m) => m.VideoTheoremProofSceneDemo),
  }),
  createTemplateItem({
    purpose: 'theorem-corollary-edge',
    componentName: 'VideoTheoremCorollaryScene',
    order: 3310,
    loadDemo: () => demos().then((m) => m.VideoTheoremCorollarySceneDemo),
  }),
  createTemplateItem({
    purpose: 'property-axioms',
    componentName: 'VideoPropertyAxiomsScene',
    order: 3320,
    loadDemo: () => demos().then((m) => m.VideoPropertyAxiomsSceneDemo),
  }),
];
