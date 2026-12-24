import type { SlidePurposeMeta } from '../../../../core/types';

export const stepDerivationMeta: SlidePurposeMeta = {
  purpose: 'step-derivation',
  label: 'Step Derivation',
  viLabel: 'Biến đổi từng bước',
  description:
    'Trình diễn chuỗi chứng minh hoặc biến đổi toán học tuần tự theo từng bước bằng StepItem kết hợp công thức KaTeX và chú giải bên cạnh.',
  subjects: ['math', 'physics', 'chemistry'],
  flowStage: 'practice',
  styles: [
    {
      id: 'step-derivation/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'StepDerivationEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'step-derivation/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'StepDerivationKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'step-derivation/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'StepDerivationBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
