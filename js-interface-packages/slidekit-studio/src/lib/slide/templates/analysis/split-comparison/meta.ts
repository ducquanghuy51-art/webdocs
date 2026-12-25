import type { SlidePurposeMeta } from '../../../../core/types';

export const splitComparisonMeta: SlidePurposeMeta = {
  purpose: 'split-comparison',
  label: 'Split Comparison',
  viLabel: 'Đối chiếu 2 phương án',
  description:
    'So sánh trực diện 2 thuật toán, 2 kiến trúc hoặc trạng thái Trước — Sau với các tiêu chí đối xứng rõ ràng.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'split-comparison/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'SplitComparisonEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'split-comparison/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'SplitComparisonKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'split-comparison/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'SplitComparisonBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
