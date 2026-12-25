import type { SlidePurposeMeta } from '../../../../core/types';

export const physicsForceDiagramMeta: SlidePurposeMeta = {
  purpose: 'physics-force-diagram',
  label: 'Physics Force Diagram',
  viLabel: 'Sơ đồ Lực & Hệ quy chiếu Vật lý',
  description:
    'Biểu diễn Free-Body Diagram và trường vectơ thuần SVG đồng bộ cùng phương trình chiếu trục KaTeX và bảng đại lượng SI tách biệt trị số – đơn vị.',
  subjects: ['physics'],
  flowStage: 'visual',
  styles: [
    {
      id: 'physics-force-diagram/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'PhysicsForceDiagramEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'physics-force-diagram/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'PhysicsForceDiagramKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'physics-force-diagram/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'PhysicsForceDiagramBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
