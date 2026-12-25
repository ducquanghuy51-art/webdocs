import type { SlidePurposeMeta } from '../../../../core/types';

export const summaryChecklistMeta: SlidePurposeMeta = {
  purpose: 'summary-checklist',
  label: 'Summary Checklist',
  viLabel: 'Tổng kết & Giao bài',
  description:
    'Chốt lại 3–4 ý cốt lõi cần ghi nhớ ở cột trái cùng khung bài tập thực hành, lịch học tiếp theo và tài liệu tham khảo ở cột phải.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'closing',
  styles: [
    {
      id: 'summary-checklist/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'SummaryChecklistEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'summary-checklist/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'SummaryChecklistKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'summary-checklist/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'SummaryChecklistBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};
