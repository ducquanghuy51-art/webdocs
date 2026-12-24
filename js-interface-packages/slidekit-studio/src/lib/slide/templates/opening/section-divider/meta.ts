import type { SlidePurposeMeta } from '../../../../core/types';

export const sectionDividerMeta: SlidePurposeMeta = {
  purpose: 'section-divider',
  label: 'Section Divider',
  viLabel: 'Ngắt chương / Chuyển phần',
  description:
    'Ngắt nhịp trực quan khi chuyển sang chương mới hoặc giai đoạn lớn tiếp theo với số thứ tự cỡ đại và câu dẫn ngắn.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'opening',
  styles: [
    {
      id: 'section-divider/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'SectionDividerEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'section-divider/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'SectionDividerKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'section-divider/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'SectionDividerBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
