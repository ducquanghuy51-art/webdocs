import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const chemistryReactionMeta: SlidePurposeMeta = {
  purpose: 'chemistry-reaction',
  label: 'Chemistry Reaction & Energy',
  viLabel: 'Phương trình Phản ứng & Giản đồ Năng lượng',
  description:
    'Phương trình hóa học cân bằng KaTeX kèm điều kiện/xúc tác, giản đồ năng lượng hoạt hóa Ea – biến thiên enthalpy ΔH thuần SVG và cơ chế từng giai đoạn.',
  subjects: ['chemistry'],
  flowStage: 'theory',
  styles: [
    {
      id: 'chemistry-reaction/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'ChemistryReactionEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'chemistry-reaction/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'ChemistryReactionKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'chemistry-reaction/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'ChemistryReactionBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const chemistryReactionSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Chuyên đề Hóa học', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã cơ chế', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề phản ứng', type: 'text', group: 'header' },
  { key: 'equationLatex', label: 'Phương trình hóa học KaTeX', type: 'text', group: 'content' },
  { key: 'conditionsLabel', label: 'Điều kiện & Xúc tác', type: 'text', group: 'content' },
  { key: 'mechanismHeading', label: 'Tiêu đề cột cơ chế', type: 'text', group: 'objectives' },
  { key: 'sourceCitation', label: 'Nguồn tham khảo', type: 'text', group: 'footer' },
];

export const chemistryReactionEditorialEntryMeta: SlideEntryMeta = {
  id: 'chemistry-reaction/academic-editorial',
  purpose: 'chemistry-reaction',
  purposeLabel: chemistryReactionMeta.label,
  purposeViLabel: chemistryReactionMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'ChemistryReactionEditorial',
  description:
    'Cơ chế phản ứng thế S_N2 kèm phương trình KaTeX, giản đồ thế năng Ea/ΔH tỏa nhiệt và 3 giai đoạn Walden.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/chemistry-reaction/academic-editorial/ChemistryReactionEditorial.tsx',
  tags: ['Chemistry', 'SN2', 'Energy Profile', 'Kinetics'],
  subjects: chemistryReactionMeta.subjects,
  flowStage: chemistryReactionMeta.flowStage,
  supportsSteps: true,
  propSchema: chemistryReactionSchema,
};

export const chemistryReactionKineticEntryMeta: SlideEntryMeta = {
  id: 'chemistry-reaction/obsidian-kinetic',
  purpose: 'chemistry-reaction',
  purposeLabel: chemistryReactionMeta.label,
  purposeViLabel: chemistryReactionMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'ChemistryReactionKinetic',
  description:
    'Quy trình xúc tác Haber–Bosch nền tối so sánh trực quan đường cong có và không có xúc tác Fe.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/chemistry-reaction/obsidian-kinetic/ChemistryReactionKinetic.tsx',
  tags: ['Catalysis', 'Haber-Bosch', 'Dark Mode'],
  subjects: chemistryReactionMeta.subjects,
  flowStage: chemistryReactionMeta.flowStage,
  supportsSteps: true,
  propSchema: chemistryReactionSchema,
};

export const chemistryReactionBlueprintEntryMeta: SlideEntryMeta = {
  id: 'chemistry-reaction/blueprint-studio',
  purpose: 'chemistry-reaction',
  purposeLabel: chemistryReactionMeta.label,
  purposeViLabel: chemistryReactionMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'ChemistryReactionBlueprint',
  description:
    'Phản ứng nhiệt phân thu nhiệt CaCO₃ trên giao diện kỹ thuật hóa học kèm nguyên lý chuyển dịch Le Chatelier.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/chemistry-reaction/blueprint-studio/ChemistryReactionBlueprint.tsx',
  tags: ['Thermodynamics', 'Endothermic', 'Blueprint'],
  subjects: chemistryReactionMeta.subjects,
  flowStage: chemistryReactionMeta.flowStage,
  supportsSteps: true,
  propSchema: chemistryReactionSchema,
};
