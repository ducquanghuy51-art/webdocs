import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const theoremProofMeta: SlidePurposeMeta = {
  purpose: 'theorem-proof',
  label: 'Theorem & Proof',
  viLabel: 'Định lý & Chứng minh Toán học',
  description:
    'Bố cục học thuật chuẩn Knuth/Tufte 66/34 gồm bản kẽm định lý KaTeX, chứng minh từng bước kèm dấu Q.E.D. □ và cột bình chú lề hệ quả.',
  subjects: ['math', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'theorem-proof/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'TheoremProofEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'theorem-proof/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'TheoremProofKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'theorem-proof/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'TheoremProofBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const theoremProofSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Môn học / Chuyên đề', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã bản kẽm', type: 'text', group: 'header' },
  { key: 'theoremKind', label: 'Phân loại (Định lý / Bổ đề)', type: 'text', group: 'content' },
  { key: 'theoremNumber', label: 'Số thứ tự', type: 'text', group: 'content' },
  { key: 'theoremTitle', label: 'Tên định lý', type: 'text', group: 'content' },
  { key: 'statement', label: 'Phát biểu hình thức', type: 'textarea', group: 'content' },
  { key: 'formula', label: 'Công thức KaTeX', type: 'text', group: 'content' },
  { key: 'marginHeading', label: 'Tiêu đề cột bình chú', type: 'text', group: 'objectives' },
  {
    key: 'fastGeoPreset',
    label: 'Hình học fastgeo (tùy chọn)',
    type: 'select',
    options: [
      { value: '', label: 'Không hiển thị hình fastgeo' },
      { value: 'euler-line', label: 'Đường thẳng Euler (O, G, H)' },
      { value: 'circumcircle', label: 'Đường tròn ngoại tiếp (ABC)' },
    ],
    group: 'content',
  },
  { key: 'sourceCitation', label: 'Nguồn giáo trình', type: 'text', group: 'footer' },
];

export const theoremProofEditorialEntryMeta: SlideEntryMeta = {
  id: 'theorem-proof/academic-editorial',
  purpose: 'theorem-proof',
  purposeLabel: theoremProofMeta.label,
  purposeViLabel: theoremProofMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'TheoremProofEditorial',
  description:
    'Bản kẽm định lý Knuth/Tufte 66/34 gồm EditorialTheoremCard (KaTeX + Q.E.D. □) và cột bình chú lề hệ quả.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/theorem-proof/academic-editorial/TheoremProofEditorial.tsx',
  tags: ['Math', 'Theorem', 'Proof', 'QED', 'KaTeX'],
  subjects: theoremProofMeta.subjects,
  flowStage: theoremProofMeta.flowStage,
  supportsSteps: true,
  propSchema: theoremProofSchema,
};

export const theoremProofKineticEntryMeta: SlideEntryMeta = {
  id: 'theorem-proof/obsidian-kinetic',
  purpose: 'theorem-proof',
  purposeLabel: theoremProofMeta.label,
  purposeViLabel: theoremProofMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'TheoremProofKinetic',
  description:
    'Chứng minh định lý bất đẳng thức nền tối độ tương phản cao kèm thẻ hệ quả ứng dụng ML/Thông tin.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/theorem-proof/obsidian-kinetic/TheoremProofKinetic.tsx',
  tags: ['Math', 'Information Theory', 'KL Divergence', 'Dark Mode'],
  subjects: theoremProofMeta.subjects,
  flowStage: theoremProofMeta.flowStage,
  supportsSteps: true,
  propSchema: theoremProofSchema,
};

export const theoremProofBlueprintEntryMeta: SlideEntryMeta = {
  id: 'theorem-proof/blueprint-studio',
  purpose: 'theorem-proof',
  purposeLabel: theoremProofMeta.label,
  purposeViLabel: theoremProofMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'TheoremProofBlueprint',
  description:
    'Định lý Đại số Tuyến tính số trên bản vẽ kỹ thuật CAD kèm ghi chú ổn định số và ứng dụng PCA.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/theorem-proof/blueprint-studio/TheoremProofBlueprint.tsx',
  tags: ['Linear Algebra', 'Spectral Theorem', 'Blueprint'],
  subjects: theoremProofMeta.subjects,
  flowStage: theoremProofMeta.flowStage,
  supportsSteps: true,
  propSchema: theoremProofSchema,
};
