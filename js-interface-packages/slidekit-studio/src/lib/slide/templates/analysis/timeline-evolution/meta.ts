import type { SlidePurposeMeta } from '../../../../core/types';

export const timelineEvolutionMeta: SlidePurposeMeta = {
  purpose: 'timeline-evolution',
  label: 'Timeline Evolution',
  viLabel: 'Dòng thời gian & Tiến hóa',
  description:
    'Mô tả chuỗi phát triển lịch sử, các giai đoạn thuật toán hoặc đường ống xử lý gồm 3–5 cột mốc nối liền trên một trục mạch lạc.',
  subjects: ['presentation', 'physics', 'chemistry', 'cs'],
  flowStage: 'visual',
  styles: [
    {
      id: 'timeline-evolution/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'TimelineEvolutionEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'timeline-evolution/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'TimelineEvolutionKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'timeline-evolution/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'TimelineEvolutionBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
