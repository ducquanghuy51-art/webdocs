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
  { key: 'categoryLabel', label: 'Phân loại chuyên đề', type: 'text', group: 'header' },
  { key: 'termCode', label: 'Mã định nghĩa / định lý', type: 'text', placeholder: 'Định nghĩa 2.1', group: 'header' },
  { key: 'title', label: 'Tên khái niệm', type: 'textarea', group: 'content' },
  { key: 'statement', label: 'Phát biểu chuẩn xác', type: 'textarea', group: 'content' },
  {
    key: 'formula',
    label: 'Công thức toán học (LaTeX)',
    type: 'textarea',
    helperText: 'Render trực tiếp bằng KaTeX qua primitive MathBlock.',
    group: 'content',
  },
  { key: 'equationNumber', label: 'Số hiệu phương trình', type: 'text', placeholder: '(2.1)', group: 'content' },
  { key: 'notations', label: 'Bảng giải thích ký hiệu', type: 'notations', group: 'objectives' },
  { key: 'boundaryCondition', label: 'Điều kiện biên / Lưu ý', type: 'textarea', group: 'footer' },
];

export const conceptDefinitionSubjectPresets: SlideSubjectPreset<any>[] = [
  {
    id: 'math-def',
    subject: 'math',
    label: 'Toán · Hàm Lồi',
    props: {
      categoryLabel: 'Định nghĩa Hình thức · Giải tích Lồi',
      termCode: 'Định nghĩa 1.2',
      title: 'Hàm Lồi trên Tập Lồi (Convex Function)',
      statement:
        'Hàm số f: D → ℝ xác định trên tập lồi D ⊂ ℝⁿ được gọi là hàm lồi nếu đoạn thẳng nối hai điểm bất kỳ trên đồ thị luôn nằm phía trên đồ thị.',
      formula: 'f(\\theta x + (1-\\theta)y) \\le \\theta f(x) + (1-\\theta)f(y), \\quad \\forall \\theta \\in [0, 1]',
      equationNumber: '(1.2)',
    },
  },
  {
    id: 'physics-def',
    subject: 'physics',
    label: 'Lý · Định luật II Newton',
    props: {
      categoryLabel: 'Nguyên lý Nền tảng · Cơ học Cổ điển',
      termCode: 'Định luật 2.1',
      title: 'Định luật II Newton dạng Động lượng',
      statement:
        'Trong hệ quy chiếu quán tính, hợp lực tác dụng lên chất điểm bằng tốc độ biến thiên vectơ động lượng theo thời gian.',
      formula: '\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a} \\quad (m = \\text{const})',
      equationNumber: '(2.1)',
    },
  },
  {
    id: 'chem-def',
    subject: 'chemistry',
    label: 'Hóa · Phương trình Arrhenius',
    props: {
      categoryLabel: 'Động hóa học · Hằng số Tốc độ',
      termCode: 'Định luật 4.1',
      title: 'Phương trình Arrhenius về Ảnh hưởng của Nhiệt độ',
      statement:
        'Hằng số tốc độ phản ứng k tăng theo hàm mũ khi nhiệt độ tuyệt đối T tăng hoặc khi năng lượng hoạt hóa Ea giảm nhờ xúc tác.',
      formula: 'k = A \\exp\\!\\left(-\\frac{E_a}{RT}\\right)',
      equationNumber: '(4.1)',
    },
  },
  {
    id: 'cs-def',
    subject: 'cs',
    label: 'Tin · Ký hiệu Big-O',
    props: {
      categoryLabel: 'Phân tích Giải thuật · Tiệm cận',
      termCode: 'Định nghĩa 3.1',
      title: 'Cận trên Tiệm cận Big-O',
      statement:
        'Hàm thời gian thực thi T(n) thuộc lớp O(g(n)) nếu tồn tại hằng số dương c và ngưỡng n₀ sao cho T(n) luôn bị chặn trên bởi c·g(n).',
      formula: 'T(n) = O(g(n)) \\iff \\exists c > 0,\\; n_0 \\ge 1:\\; 0 \\le T(n) \\le c\\,g(n)\\; (\\forall n \\ge n_0)',
      equationNumber: '(3.1)',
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
