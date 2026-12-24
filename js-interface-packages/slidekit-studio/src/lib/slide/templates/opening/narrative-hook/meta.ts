import type { SlidePurposeMeta } from '../../../../core/types';

export const narrativeHookMeta: SlidePurposeMeta = {
  purpose: 'narrative-hook',
  label: 'Narrative Hook',
  viLabel: 'Mở đầu Kịch tính & Nghịch lý',
  description:
    'Tạo sức hút ngay từ phút đầu bài giảng hoặc bài thuyết trình bằng nghịch lý khoa học, con số đối chứng cỡ lớn và câu hỏi dẫn dắt trung tâm.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'opening',
  styles: [
    {
      id: 'narrative-hook/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'NarrativeHookEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'narrative-hook/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'NarrativeHookKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'narrative-hook/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'NarrativeHookBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
