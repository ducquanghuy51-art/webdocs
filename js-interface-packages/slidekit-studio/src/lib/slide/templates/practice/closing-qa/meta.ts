import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { practiceEntryMetas, practiceStyles } from '../meta';

export const closingQaMeta: SlidePurposeMeta = {
  purpose: 'closing-qa',
  label: 'Closing Q&A',
  viLabel: 'Kết bài và thảo luận',
  description: 'Thông điệp đọng lại, câu hỏi thảo luận và thông tin người giảng.',
  subjects: ['math', 'physics', 'chemistry', 'cs', 'presentation'],
  flowStage: 'practice',
  styles: practiceStyles('closing-qa', 'ClosingQa'),
};

export const closingQaSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'lead', label: 'Lời dẫn', type: 'textarea', group: 'content' },
  { key: 'questions', label: 'Câu hỏi thảo luận', type: 'records', group: 'objectives', itemFields: [['question', 'Câu hỏi'], ['hint', 'Gợi ý'], ['badge', 'Nhãn']] },
  { key: 'instructor', label: 'Người giảng', type: 'text', group: 'footer' },
  { key: 'instructorRole', label: 'Vai trò', type: 'text', group: 'footer' },
  { key: 'contact', label: 'Liên hệ', type: 'text', group: 'footer' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const closingQaEntryMetas = practiceEntryMetas(closingQaMeta, closingQaSchema, { tags: ['Kết bài', 'Thảo luận'], supportsSteps: true });
