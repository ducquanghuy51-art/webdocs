import type { SlidePurposeMeta } from '../../../../core/types';

export const conceptDefinitionMeta: SlidePurposeMeta = {
  purpose: 'concept-definition',
  label: 'Concept Definition',
  viLabel: 'Định nghĩa & Định lý',
  description:
    'Phát biểu chính thức định nghĩa, định lý hoặc nguyên lý toán học với khung công thức KaTeX (MathBlock), chú giải ký hiệu và điều kiện biên.',
  subjects: ['math', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'concept-definition/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'ConceptDefinitionEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'concept-definition/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'ConceptDefinitionKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'concept-definition/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'ConceptDefinitionBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
