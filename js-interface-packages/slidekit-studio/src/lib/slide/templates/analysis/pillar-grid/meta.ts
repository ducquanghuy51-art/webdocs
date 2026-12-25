import type { SlidePurposeMeta } from '../../../../core/types';

export const pillarGridMeta: SlidePurposeMeta = {
  purpose: 'pillar-grid',
  label: 'Pillar Grid',
  viLabel: 'Lưới 3–4 Trụ cột',
  description:
    'Trình bày 3 hoặc 4 tính chất, phân loại hoặc trụ cột hệ thống theo lưới cột đều nhau với chỉ số nổi bật và thông số chốt đáy thẻ.',
  subjects: ['presentation', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'pillar-grid/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'PillarGridEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'pillar-grid/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'PillarGridKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'pillar-grid/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'PillarGridBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
