import type { SlidePurposeMeta } from '../../../../core/types';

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
