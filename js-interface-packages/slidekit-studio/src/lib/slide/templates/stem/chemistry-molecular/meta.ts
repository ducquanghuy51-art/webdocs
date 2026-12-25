import type { SlidePurposeMeta } from '../../../../core/types';

export const chemistryMolecularMeta: SlidePurposeMeta = {
  purpose: 'chemistry-molecular',
  label: 'Chemistry Molecular Structure',
  viLabel: 'Cấu trúc Phân tử & Đặc tính Hóa lý',
  description:
    'Mô phỏng liên kết đơn/đôi/ba thuần SVG chuẩn hóa tâm nguyên tử, đánh dấu phân cực δ⁺/δ⁻ đi kèm bảng thông số hóa lý IUPAC.',
  subjects: ['chemistry'],
  flowStage: 'visual',
  styles: [
    {
      id: 'chemistry-molecular/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'ChemistryMolecularEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'chemistry-molecular/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'ChemistryMolecularKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'chemistry-molecular/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'ChemistryMolecularBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
