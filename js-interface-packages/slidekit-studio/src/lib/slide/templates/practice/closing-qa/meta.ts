import type { SlidePurposeMeta } from '../../../../core/types';

export const closingQaMeta: SlidePurposeMeta = {
  purpose: 'closing-qa',
  label: 'Closing & Q&A',
  viLabel: 'Kết thúc, Thông điệp & Hỏi Đáp',
  description:
    'Khép lại bài giảng hoặc buổi thuyết trình với thông điệp trọng tâm đọng lại, 3 câu hỏi thảo luận mở theo bước Step và thông tin tác giả/tài liệu tham khảo.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'closing',
  styles: [
    {
      id: 'closing-qa/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'ClosingQaEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'closing-qa/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'ClosingQaKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'closing-qa/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'ClosingQaBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};
