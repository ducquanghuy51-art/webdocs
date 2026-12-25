import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const chemistryMolecularMeta: SlidePurposeMeta = {
  purpose: 'chemistry-molecular',
  label: 'Chemistry Molecular Structure',
  viLabel: 'Cấu trúc Phân tử & Đặc tính Hóa lý',
  description:
    'Mô phỏng liên kết đơn/đôi/ba thuần SVG chuẩn hóa tâm nguyên tử, đánh dấu phân cực δ⁺/δ⁻ đi kèm bảng thông số hóa lý IUPAC.',
  subjects: ['chemistry'],
  flowStage: 'visual',
  styles: [
    {
      id: 'chemistry-molecular/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'ChemistryMolecularEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'chemistry-molecular/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'ChemistryMolecularKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'chemistry-molecular/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'ChemistryMolecularBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const chemistryMolecularSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Chuyên đề Hóa cấu trúc', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã phân tử', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề chính', type: 'text', group: 'header' },
  { key: 'moleculeName', label: 'Tên phân tử', type: 'text', group: 'content' },
  { key: 'iupacFormula', label: 'Công thức & M (g/mol)', type: 'text', group: 'content' },
  { key: 'geometryNote', label: 'Góc liên kết & Lai hóa', type: 'text', group: 'content' },
  { key: 'polaritySummary', label: 'Nhận xét độ phân cực', type: 'textarea', group: 'objectives' },
  { key: 'sourceCitation', label: 'Nguồn tham khảo', type: 'text', group: 'footer' },
];

export const chemistryMolecularEditorialEntryMeta: SlideEntryMeta = {
  id: 'chemistry-molecular/academic-editorial',
  purpose: 'chemistry-molecular',
  purposeLabel: chemistryMolecularMeta.label,
  purposeViLabel: chemistryMolecularMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'ChemistryMolecularEditorial',
  description:
    'Mô hình cấu trúc phân tử Ethanol thuần SVG đánh dấu phân cực δ⁺/δ⁻ đi kèm bảng thông số hóa lý IUPAC.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/chemistry-molecular/academic-editorial/ChemistryMolecularEditorial.tsx',
  tags: ['Molecular', 'Ethanol', 'Polarity', 'IUPAC'],
  subjects: chemistryMolecularMeta.subjects,
  flowStage: chemistryMolecularMeta.flowStage,
  propSchema: chemistryMolecularSchema,
};

export const chemistryMolecularKineticEntryMeta: SlideEntryMeta = {
  id: 'chemistry-molecular/obsidian-kinetic',
  purpose: 'chemistry-molecular',
  purposeLabel: chemistryMolecularMeta.label,
  purposeViLabel: chemistryMolecularMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'ChemistryMolecularKinetic',
  description:
    'Phân tử CO₂ liên kết đôi thẳng góc 180° nền tối giải thích sự triệt tiêu momen lưỡng cực và phổ hồng ngoại.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/chemistry-molecular/obsidian-kinetic/ChemistryMolecularKinetic.tsx',
  tags: ['VSEPR', 'Double Bond', 'CO2', 'Dark Mode'],
  subjects: chemistryMolecularMeta.subjects,
  flowStage: chemistryMolecularMeta.flowStage,
  propSchema: chemistryMolecularSchema,
};

export const chemistryMolecularBlueprintEntryMeta: SlideEntryMeta = {
  id: 'chemistry-molecular/blueprint-studio',
  purpose: 'chemistry-molecular',
  purposeLabel: chemistryMolecularMeta.label,
  purposeViLabel: chemistryMolecularMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'ChemistryMolecularBlueprint',
  description:
    'Bản vẽ cấu trúc liên kết ba Acetylene (C₂H₂) chuẩn CAD kèm năng lượng liên kết BDE và độ dài 120 pm.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/chemistry-molecular/blueprint-studio/ChemistryMolecularBlueprint.tsx',
  tags: ['Triple Bond', 'Alkyne', 'Blueprint'],
  subjects: chemistryMolecularMeta.subjects,
  flowStage: chemistryMolecularMeta.flowStage,
  propSchema: chemistryMolecularSchema,
};
