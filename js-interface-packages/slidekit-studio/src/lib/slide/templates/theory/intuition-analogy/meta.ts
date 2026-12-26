import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { theoryEntryMetas, theoryStyles } from '../meta';

export const intuitionAnalogyMeta: SlidePurposeMeta = {
  purpose: 'intuition-analogy',
  label: 'Intuition Analogy',
  viLabel: 'Cầu nối trực giác',
  description: 'Hình ảnh đời thường đặt cạnh khái niệm chính thức, kèm bảng đối chiếu từng ý.',
  subjects: ['math', 'physics', 'chemistry', 'cs', 'presentation'],
  flowStage: 'theory',
  styles: theoryStyles('intuition-analogy', 'IntuitionAnalogy', ['#FAF8F4', '#07090F', '#F4F6F9']),
};

export const intuitionAnalogySchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'analogy', label: 'Hình ảnh trực giác', type: 'content-item', group: 'content' },
  { key: 'concept', label: 'Khái niệm chính thức', type: 'content-item', group: 'content' },
  { key: 'formulaLatex', label: 'Công thức (LaTeX)', type: 'textarea', group: 'content' },
  { key: 'mappings', label: 'Đối chiếu trực giác và khái niệm', type: 'analogy-mappings', group: 'objectives' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const intuitionAnalogyEntryMetas = theoryEntryMetas(intuitionAnalogyMeta, intuitionAnalogySchema, { tags: ['Ví dụ đời thường', 'Đối chiếu'] });
