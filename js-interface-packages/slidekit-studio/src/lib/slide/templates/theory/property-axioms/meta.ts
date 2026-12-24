import type { SlidePurposeMeta } from '../../../../core/types';

export const propertyAxiomsMeta: SlidePurposeMeta = {
  purpose: 'property-axioms',
  label: 'Property & Axioms',
  viLabel: 'Hệ Tiên đề & Tính chất',
  description:
    'Trình bày hệ tiên đề hoặc danh sách tính chất Toán – Lý kèm biểu thức KaTeX và điều kiện áp dụng.',
  subjects: ['math', 'physics', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'property-axioms/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'PropertyAxiomsEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'property-axioms/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'PropertyAxiomsKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'property-axioms/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'PropertyAxiomsBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
