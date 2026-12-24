import type { SlidePurposeMeta } from '../../../../core/types';

export const intuitionAnalogyMeta: SlidePurposeMeta = {
  purpose: 'intuition-analogy',
  label: 'Intuition Analogy',
  viLabel: 'Cầu nối Trực giác',
  description:
    'Kết nối trực giác đời thường (bên trái) với mô hình toán học hoặc giải thuật hình thức (bên phải tích hợp KaTeX) kèm dải ánh xạ khái niệm tương ứng.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'intuition-analogy/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'IntuitionAnalogyEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'intuition-analogy/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'IntuitionAnalogyKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'intuition-analogy/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'IntuitionAnalogyBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
