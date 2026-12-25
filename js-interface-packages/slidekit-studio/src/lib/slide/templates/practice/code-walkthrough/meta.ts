import type { SlidePurposeMeta } from '../../../../core/types';

export const codeWalkthroughMeta: SlidePurposeMeta = {
  purpose: 'code-walkthrough',
  label: 'Code Walkthrough',
  viLabel: 'Phân tích Mã nguồn',
  description:
    'Kết hợp CodeBlock bên trái (60%) với các thẻ giải thích StepItem bên phải (40%), tự động đồng bộ dòng code được highlight theo từng bước giảng.',
  subjects: ['cs'],
  flowStage: 'practice',
  styles: [
    {
      id: 'code-walkthrough/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'CodeWalkthroughEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'code-walkthrough/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'CodeWalkthroughKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'code-walkthrough/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'CodeWalkthroughBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
