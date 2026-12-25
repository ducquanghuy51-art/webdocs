import type { SlidePurposeMeta } from '../../../../core/types';

export const processFrameworkMeta: SlidePurposeMeta = {
  purpose: 'process-framework',
  label: 'Process & Framework',
  viLabel: 'Quy trình & Khung Phương pháp',
  description:
    'Trình bày luồng phương pháp, vòng lặp phản hồi hoặc ma trận đánh đổi 2×2 đồng bộ StepContext cho cả thuyết trình chiến lược và bài giảng STEM.',
  subjects: ['presentation', 'cs', 'physics', 'chemistry'],
  flowStage: 'visual',
  styles: [
    {
      id: 'process-framework/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'ProcessFrameworkEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'process-framework/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'ProcessFrameworkKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'process-framework/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'ProcessFrameworkBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
