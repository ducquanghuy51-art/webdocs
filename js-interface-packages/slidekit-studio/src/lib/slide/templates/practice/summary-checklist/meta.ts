import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { practiceEntryMetas, practiceStyles } from '../meta';

export const summaryChecklistMeta: SlidePurposeMeta = {
  purpose: 'summary-checklist',
  label: 'Summary Checklist',
  viLabel: 'Tổng kết và việc cần làm',
  description: 'Danh sách điều cần nắm, kèm việc làm tiếp, bài sau và tài liệu đọc.',
  subjects: ['math', 'physics', 'chemistry', 'cs', 'presentation'],
  flowStage: 'practice',
  styles: practiceStyles('summary-checklist', 'SummaryChecklist'),
};

export const summaryChecklistSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'checklist', label: 'Danh sách kiểm', type: 'records', group: 'objectives', itemFields: [['title', 'Ý cần nắm'], ['detail', 'Giải thích']] },
  { key: 'nextAction', label: 'Việc cần làm tiếp', type: 'textarea', group: 'footer' },
  { key: 'nextLesson', label: 'Bài sau', type: 'text', group: 'footer' },
  { key: 'reading', label: 'Đọc thêm', type: 'text', group: 'footer' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const summaryChecklistEntryMetas = practiceEntryMetas(summaryChecklistMeta, summaryChecklistSchema, { tags: ['Tổng kết', 'Bài tập'], supportsSteps: true });
