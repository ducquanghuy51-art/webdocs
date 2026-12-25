import type { SlidePropField, SlidePurposeMeta, SlideSubjectPreset } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const conceptDefinitionMeta: SlidePurposeMeta = {
  purpose: 'concept-definition',
  label: 'Concept Definition',
  viLabel: 'Định nghĩa & Định lý',
  description:
    'Phát biểu chính thức định nghĩa, định lý hoặc nguyên lý toán học với khung công thức KaTeX (MathBlock), chú giải ký hiệu và điều kiện biên.',
  subjects: ['math', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'concept-definition/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'ConceptDefinitionEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'concept-definition/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'ConceptDefinitionKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'concept-definition/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'ConceptDefinitionBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const conceptDefinitionSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên tiêu đề', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã định nghĩa', type: 'text', placeholder: 'Định nghĩa 2.1', group: 'header' },
  { key: 'title', label: 'Tên khái niệm', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Phụ đề', type: 'text', group: 'content' },
  { key: 'statement', label: 'Phát biểu', type: 'textarea', group: 'content', helperText: 'Công thức trong câu viết giữa hai dấu $.' },
  { key: 'formulaLatex', label: 'Công thức chính (LaTeX)', type: 'textarea', group: 'content' },
  { key: 'equationNumber', label: 'Số hiệu công thức', type: 'text', placeholder: '(2.1)', group: 'content' },
  { key: 'notations', label: 'Giải thích ký hiệu', type: 'notations', group: 'objectives' },
  { key: 'conditions', label: 'Điều kiện (mỗi dòng một điều kiện)', type: 'lines', group: 'footer' },
  { key: 'source', label: 'Nguồn trích dẫn', type: 'text', group: 'footer' },
];

export const conceptDefinitionSubjectPresets: SlideSubjectPreset<any>[] = [
  {
    id: 'math-def',
    subject: 'math',
    label: 'Toán · Hàm lồi',
    props: {
      eyebrow: 'Giải tích lồi',
      sectionCode: 'Định nghĩa 1.2',
      title: 'Hàm lồi trên tập lồi',
      statement:
        'Hàm số $f$ xác định trên tập lồi $D$ là ==hàm lồi== nếu đoạn nối hai điểm bất kỳ trên đồ thị không nằm dưới đồ thị.',
      formulaLatex: 'f(\\theta x + (1-\\theta)y) \\le \\theta f(x) + (1-\\theta)f(y)',
      equationNumber: '(1.2)',
      notations: [{ symbolLatex: '\\theta', meaning: 'Trọng số thuộc đoạn $[0; 1]$' }],
      conditions: ['Đúng với mọi $x, y \\in D$ và mọi $\\theta \\in [0; 1]$.'],
    },
  },
  {
    id: 'physics-def',
    subject: 'physics',
    label: 'Lý · Định luật II Newton',
    props: {
      eyebrow: 'Cơ học cổ điển',
      sectionCode: 'Định luật 2.1',
      title: 'Định luật II Newton dạng động lượng',
      statement: 'Trong hệ quy chiếu quán tính, hợp lực tác dụng lên chất điểm bằng tốc độ biến thiên động lượng của nó.',
      formulaLatex: '\\vec{F} = \\dfrac{d\\vec{p}}{dt}',
      equationNumber: '(2.1)',
      notations: [{ symbolLatex: '\\vec{p}', meaning: 'Động lượng $m\\vec{v}$' }],
      conditions: ['Dạng $\\vec{F} = m\\vec{a}$ chỉ dùng khi khối lượng không đổi.'],
    },
  },
  {
    id: 'chem-def',
    subject: 'chemistry',
    label: 'Hóa · Phương trình Arrhenius',
    props: {
      eyebrow: 'Động hóa học',
      sectionCode: 'Định luật 4.1',
      title: 'Phương trình Arrhenius',
      statement: 'Hằng số tốc độ $k$ tăng theo hàm mũ khi nhiệt độ tuyệt đối tăng hoặc năng lượng hoạt hóa giảm.',
      formulaLatex: 'k = A\\,e^{-E_a/(RT)}',
      equationNumber: '(4.1)',
      notations: [
        { symbolLatex: 'A', meaning: 'Thừa số tần số' },
        { symbolLatex: 'E_a', meaning: 'Năng lượng hoạt hóa' },
      ],
      conditions: ['$A$ và $E_a$ coi như không đổi trong khoảng nhiệt độ xét.'],
    },
  },
  {
    id: 'cs-def',
    subject: 'cs',
    label: 'Tin · Ký hiệu O lớn',
    props: {
      eyebrow: 'Phân tích giải thuật',
      sectionCode: 'Định nghĩa 3.1',
      title: 'Cận trên tiệm cận O lớn',
      statement: 'Hàm $T(n)$ thuộc lớp $O(g(n))$ nếu từ một ngưỡng trở đi nó luôn bị chặn trên bởi một bội của $g(n)$.',
      formulaLatex: 'T(n) = O(g(n)) \\iff \\exists c > 0,\\ n_0:\\ T(n) \\le c\\,g(n)\\ \\forall n \\ge n_0',
      equationNumber: '(3.1)',
      notations: [{ symbolLatex: 'n_0', meaning: 'Ngưỡng bắt đầu chặn được' }],
      conditions: ['$T(n)$ và $g(n)$ không âm với $n$ đủ lớn.'],
    },
  },
];

export const conceptDefinitionEditorialEntryMeta: SlideEntryMeta = {
  id: 'concept-definition/academic-editorial',
  purpose: 'concept-definition',
  purposeLabel: conceptDefinitionMeta.label,
  purposeViLabel: conceptDefinitionMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'ConceptDefinitionEditorial',
  description:
    'Khung phát biểu định nghĩa học thuật kèm công thức KaTeX nổi bật trên nền giấy kem, bảng giải nghĩa ký hiệu và ghi chú điều kiện biên.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/concept-definition/academic-editorial/ConceptDefinitionEditorial.tsx',
  tags: ['KaTeX MathBlock', 'Theorem Card', 'Academic Serif'],
  propSchema: conceptDefinitionSchema,
  subjects: conceptDefinitionMeta.subjects,
  flowStage: conceptDefinitionMeta.flowStage,
  subjectPresets: conceptDefinitionSubjectPresets,
};

export const conceptDefinitionKineticEntryMeta: SlideEntryMeta = {
  id: 'concept-definition/obsidian-kinetic',
  purpose: 'concept-definition',
  purposeLabel: conceptDefinitionMeta.label,
  purposeViLabel: conceptDefinitionMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'ConceptDefinitionKinetic',
  description:
    'Trình bày định lý và biểu thức toán học trung tâm trong hộp kính mờ phát sáng nhẹ trên nền tối sâu kèm các thẻ chú giải ký hiệu.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/concept-definition/obsidian-kinetic/ConceptDefinitionKinetic.tsx',
  tags: ['Dark Mode', 'KaTeX MathBlock', 'Spotlight Equation'],
  propSchema: conceptDefinitionSchema,
  subjects: conceptDefinitionMeta.subjects,
  flowStage: conceptDefinitionMeta.flowStage,
  subjectPresets: conceptDefinitionSubjectPresets,
};

export const conceptDefinitionBlueprintEntryMeta: SlideEntryMeta = {
  id: 'concept-definition/blueprint-studio',
  purpose: 'concept-definition',
  purposeLabel: conceptDefinitionMeta.label,
  purposeViLabel: conceptDefinitionMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'ConceptDefinitionBlueprint',
  description:
    'Phiếu đặc tả định lý kỹ thuật chia khung rõ ràng giữa phát biểu, biểu thức KaTeX đánh số và bảng tham số đầu vào.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/concept-definition/blueprint-studio/ConceptDefinitionBlueprint.tsx',
  tags: ['Blueprint Grid', 'KaTeX MathBlock', 'Spec Sheet'],
  propSchema: conceptDefinitionSchema,
  subjects: conceptDefinitionMeta.subjects,
  flowStage: conceptDefinitionMeta.flowStage,
  subjectPresets: conceptDefinitionSubjectPresets,
};
