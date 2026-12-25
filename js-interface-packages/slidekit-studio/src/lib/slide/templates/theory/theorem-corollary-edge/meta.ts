import type { SlidePurposeMeta } from '../../../../core/types';

export const theoremCorollaryMeta: SlidePurposeMeta = {
  purpose: 'theorem-corollary-edge',
  label: 'Theorem Corollary & Edge',
  viLabel: 'Hệ quả, Điều kiện & Phản ví dụ',
  description:
    'Trình bày định lý gốc kèm điều kiện giả thiết, các hệ quả trực tiếp và phản ví dụ khi vi phạm điều kiện biên.',
  subjects: ['math', 'physics', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'theorem-corollary-edge/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'TheoremCorollaryEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'theorem-corollary-edge/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'TheoremCorollaryKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'theorem-corollary-edge/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'TheoremCorollaryBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
