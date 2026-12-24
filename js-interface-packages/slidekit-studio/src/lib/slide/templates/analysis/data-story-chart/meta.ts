import type { SlidePurposeMeta } from '../../../../core/types';

export const dataStoryChartMeta: SlidePurposeMeta = {
  purpose: 'data-story-chart',
  label: 'Data Story & Chart',
  viLabel: 'Biểu đồ Kể chuyện Dữ liệu',
  description:
    'Kết hợp biểu đồ SVG thực nghiệm (BarChartBlock / LineAreaChart) cạnh trực tiếp thẻ KPI và kết luận phân tích theo chuẩn Claim-to-Proof Adjacency.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'visual',
  styles: [
    {
      id: 'data-story-chart/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'DataStoryChartEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'data-story-chart/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'DataStoryChartKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'data-story-chart/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'DataStoryChartBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
