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
    contract: {
      summary: 'Người học bám vào một hình ảnh quen thuộc để hiểu khái niệm chính thức và biết phần nào ứng với phần nào.',
      durationInFrames: 315,
      usageCode: `import {VideoIntuitionAnalogyScene} from '@lib/video';

export const Example = () => (
  <VideoIntuitionAnalogyScene
    title="Dòng điện"
    analogy={{title: 'Nước chảy trong ống', detail: 'Lượng nước qua một tiết diện mỗi giây.'}}
    concept={{title: 'Cường độ dòng điện', detail: '$I = \\\\frac{q}{t}$ là điện lượng qua tiết diện trong một giây.'}}
    mappings={[{intuition: 'Lượng nước', concept: 'Điện lượng $q$'}]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'analogy', type: 'ContentEntry', defaultValue: 'bắt buộc', description: 'Hình ảnh quen thuộc: một chuỗi, hoặc title và detail. Hiện trước tiên.'},
        {name: 'concept', type: 'ContentEntry', defaultValue: 'bắt buộc', description: 'Khái niệm chính thức: một chuỗi, hoặc title và detail. Công thức viết trong $…$.'},
        {name: 'mappings', type: '{intuition, concept}[]', defaultValue: 'tùy chọn', description: 'Các cặp đối chiếu từ trực giác sang khái niệm, hiện từng cặp.'},
        {name: 'visual', type: 'ReactNode', defaultValue: 'tùy chọn', description: 'Hình minh họa đặt cạnh hai phần ở khổ ngang, bên dưới ở khổ dọc.'},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'key-takeaway-quote',
    componentName: 'VideoKeyTakeawayQuoteScene',
    order: 3290,
    loadDemo: () => demos().then((m) => m.VideoKeyTakeawayQuoteSceneDemo),
    contract: {
      summary: 'Người học mang theo một câu đáng nhớ, biết ai nói, nói trong bối cảnh nào và rút ra điều gì.',
      durationInFrames: 283,
      usageCode: `import {VideoKeyTakeawayQuoteScene} from '@lib/video';

export const Example = () => (
  <VideoKeyTakeawayQuoteScene
    title="Thống kê"
    quote="Tương quan không phải là ==nhân quả==."
    context="Hai đại lượng cùng tăng chưa chắc đại lượng này gây ra đại lượng kia."
    takeaways={['Tìm biến thứ ba.', 'Cần thí nghiệm có đối chứng.']}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'quote', type: 'string', defaultValue: 'bắt buộc', description: 'Câu cần nhớ, không kèm dấu ngoặc kép. Đặt cụm từ quan trọng trong ==…==.'},
        {name: 'author', type: 'string', defaultValue: 'tùy chọn', description: 'Người nói câu đó.'},
        {name: 'source', type: 'string', defaultValue: 'tùy chọn', description: 'Tác phẩm và năm, để kiểm lại được.'},
        {name: 'context', type: 'string', defaultValue: 'tùy chọn', description: 'Một câu nối câu trích với bài học.'},
        {name: 'takeaways', type: 'string[]', defaultValue: 'tùy chọn', description: 'Những ý rút ra, hiện từng ý.'},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'theorem-proof',
    componentName: 'VideoTheoremProofScene',
    order: 3300,
    loadDemo: () => demos().then((m) => m.VideoTheoremProofSceneDemo),
    contract: {
      summary: 'Người học phát biểu được định lý và kể lại được mạch chứng minh theo đúng thứ tự.',
      durationInFrames: 317,
      usageCode: `import {VideoTheoremProofScene} from '@lib/video';

export const Example = () => (
  <VideoTheoremProofScene
    title="Tổng chẵn"
    statement="Tổng hai số chẵn là số chẵn."
    proofSteps={[
      {title: 'Viết', detail: 'Đặt hai số là $2m$ và $2n$.'},
      {title: 'Cộng', latex: '2m + 2n = 2(m+n)'},
    ]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'statement', type: 'string', defaultValue: 'bắt buộc', description: 'Phát biểu định lý, đủ giả thiết và kết luận. Công thức viết trong $…$.'},
        {name: 'proofSteps', type: 'ReasoningEntry[]', defaultValue: 'bắt buộc', description: 'Các bước chứng minh: chuỗi, hoặc title, detail, latex. Hiện từng bước.'},
        {name: 'lead', type: 'string', defaultValue: 'tùy chọn', description: 'Một câu nói trước ý tưởng của chứng minh.'},
        {name: 'proofMethod', type: 'string', defaultValue: 'tùy chọn', description: 'direct (trực tiếp), induction (quy nạp) hoặc contradiction (phản chứng).'},
        {name: 'visual', type: 'ReactNode', defaultValue: 'tùy chọn', description: 'Hình minh họa đặt ở cột phải, hoặc bên dưới ở khổ hẹp.'},
        {name: 'corollaries', type: 'ContentEntry[]', defaultValue: 'tùy chọn', description: 'Hệ quả, hiện sau bước cuối.'},
        {name: 'counterexample', type: 'string', defaultValue: 'tùy chọn', description: 'Phản ví dụ khi thiếu một giả thiết.'},
        {name: 'activeIndex', type: 'number', defaultValue: 'tùy chọn', description: 'Chỉ số bước đang giảng, tính từ 0; các bước khác lùi về màu phụ.'},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'theorem-corollary-edge',
    componentName: 'VideoTheoremCorollaryScene',
    order: 3310,
    loadDemo: () => demos().then((m) => m.VideoTheoremCorollarySceneDemo),
    contract: {
      summary: 'Người học dùng được định lý để suy ra hệ quả và biết khi nào định lý không còn đúng.',
      durationInFrames: 305,
      usageCode: `import {VideoTheoremCorollaryScene} from '@lib/video';

export const Example = () => (
  <VideoTheoremCorollaryScene
    title="Tổng góc"
    statement="Tổng ba góc của tam giác là $180^\\\\circ$."
    conditions={['Tam giác nằm trong mặt phẳng']}
    corollaries={[{title: 'Tam giác đều', detail: 'Mỗi góc bằng $60^\\\\circ$.'}]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'statement', type: 'string', defaultValue: 'bắt buộc', description: 'Phát biểu định lý làm gốc. Công thức viết trong $…$.'},
        {name: 'corollaries', type: 'ContentEntry[]', defaultValue: 'bắt buộc', description: 'Hệ quả: chuỗi, hoặc title và detail. Hiện từng hệ quả.'},
        {name: 'conditions', type: 'string[]', defaultValue: 'tùy chọn', description: 'Giả thiết của định lý, hiện trước các hệ quả.'},
        {name: 'counterexample', type: 'string', defaultValue: 'tùy chọn', description: 'Phản ví dụ khi bỏ một giả thiết.'},
        {name: 'visual', type: 'ReactNode', defaultValue: 'tùy chọn', description: 'Hình minh họa đặt cột phải ở khổ ngang.'},
      ],
    },
  }),
  createTemplateItem({
    purpose: 'property-axioms',
    componentName: 'VideoPropertyAxiomsScene',
    order: 3320,
    loadDemo: () => demos().then((m) => m.VideoPropertyAxiomsSceneDemo),
    contract: {
      summary: 'Người học gọi tên được từng tiên đề hay tính chất và đọc được công thức của nó.',
      durationInFrames: 259,
      usageCode: `import {VideoPropertyAxiomsScene} from '@lib/video';

export const Example = () => (
  <VideoPropertyAxiomsScene
    title="Lũy thừa"
    axioms={[
      {title: 'Tích', latex: 'a^m a^n = a^{m+n}', detail: 'Cùng cơ số thì cộng số mũ.'},
      {title: 'Bậc', latex: '(a^m)^n = a^{mn}', detail: 'Lũy thừa của lũy thừa thì nhân số mũ.'},
    ]}
  />
);`,
      props: [
        {name: 'title', type: 'string', defaultValue: 'bắt buộc', description: 'Tiêu đề của cảnh.'},
        {name: 'axioms', type: 'ContentItem[]', defaultValue: 'bắt buộc', description: 'Mỗi mục gồm latex (bắt buộc), title và hoặc detail. Hiện từng mục.'},
        {name: 'activeIndex', type: 'number', defaultValue: 'tùy chọn', description: 'Chỉ số mục đang giảng, tính từ 0; các mục khác lùi về màu phụ.'},
      ],
    },
  }),
];
