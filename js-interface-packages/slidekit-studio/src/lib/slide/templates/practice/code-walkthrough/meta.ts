import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { practiceEntryMetas, practiceStyles } from '../meta';

export const codeWalkthroughMeta: SlidePurposeMeta = {
  purpose: 'code-walkthrough',
  label: 'Code Walkthrough',
  viLabel: 'Phân tích mã nguồn',
  description: 'Mã nguồn đặt cạnh lời giải thích; dòng đang nói được nhấn theo bước.',
  subjects: ['cs'],
  flowStage: 'practice',
  styles: practiceStyles('code-walkthrough', 'CodeWalkthrough'),
};

export const codeWalkthroughSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'filename', label: 'Tên tệp', type: 'text', group: 'header' },
  { key: 'language', label: 'Ngôn ngữ', type: 'text', group: 'header' },
  { key: 'code', label: 'Mã nguồn', type: 'textarea', group: 'content' },
  { key: 'codeNotes', label: 'Giải thích dòng mã', type: 'records', group: 'objectives', itemFields: [['lines', 'Dòng, ví dụ 2-4'], ['title', 'Tên ý'], ['detail', 'Giải thích']] },
  { key: 'complexityNote', label: 'Nhận xét độ phức tạp', type: 'text', group: 'footer' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const codeWalkthroughEntryMetas = practiceEntryMetas(codeWalkthroughMeta, codeWalkthroughSchema, { tags: ['Mã nguồn', 'Nhấn dòng'], supportsSteps: true });
