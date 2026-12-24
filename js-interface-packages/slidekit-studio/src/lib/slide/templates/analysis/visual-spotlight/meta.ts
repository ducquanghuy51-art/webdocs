import type { SlidePurposeMeta } from '../../../../core/types';

export const visualSpotlightMeta: SlidePurposeMeta = {
  purpose: 'visual-spotlight',
  label: 'Visual Spotlight',
  viLabel: 'Trình diễn Trực quan',
  description:
    'Bố cục tỷ lệ 70/30 dành riêng cho sơ đồ hình học, biểu đồ dữ liệu và kiến trúc hệ thống bọc trong DiagramFrame đi kèm chú giải bên phải.',
  subjects: ['math', 'physics', 'chemistry', 'cs'],
  flowStage: 'visual',
  styles: [
    {
      id: 'visual-spotlight/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'VisualSpotlightEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'visual-spotlight/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'VisualSpotlightKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'visual-spotlight/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'VisualSpotlightBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
