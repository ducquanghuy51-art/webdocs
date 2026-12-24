import type { SlidePurposeMeta } from '../../../../core/types';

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
