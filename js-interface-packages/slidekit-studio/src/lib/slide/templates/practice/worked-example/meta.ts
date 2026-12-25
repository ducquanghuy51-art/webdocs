import type { SlidePurposeMeta } from '../../../../core/types';

export const workedExampleMeta: SlidePurposeMeta = {
  purpose: 'worked-example',
  label: 'Worked Example',
  viLabel: 'Ví dụ & Lời giải',
  description:
    'Tách rõ dải Đề bài & Giả thiết cố định phía trên, bên dưới chia 2 cột cho Ý tưởng chiến lược (trái) và Chuỗi bước giải tích hợp StepItem + KaTeX (phải).',
  subjects: ['math', 'physics', 'chemistry', 'cs'],
  flowStage: 'practice',
  styles: [
    {
      id: 'worked-example/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'WorkedExampleEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'worked-example/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'WorkedExampleKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'worked-example/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'WorkedExampleBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
