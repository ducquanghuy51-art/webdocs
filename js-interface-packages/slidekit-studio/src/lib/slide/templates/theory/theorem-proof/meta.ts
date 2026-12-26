import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import { theoryEntryMetas, theoryStyles } from '../meta';

export const theoremProofMeta: SlidePurposeMeta = {
  purpose: 'theorem-proof',
  label: 'Theorem & Proof',
  viLabel: 'Định lý & chứng minh',
  description: 'Phát biểu định lý, chứng minh hiện từng bước và cột ghi chú bên lề.',
  subjects: ['math', 'cs'],
  flowStage: 'theory',
  styles: theoryStyles('theorem-proof', 'TheoremProof', ['#1E40AF', '#38BDF8', '#EA580C']),
};

export const theoremProofSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng nhỏ trên cùng', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'textarea', group: 'content' },
  { key: 'theoremLabel', label: 'Loại và số định lý', type: 'text', group: 'content' },
  { key: 'statement', label: 'Phát biểu', type: 'textarea', group: 'content' },
  { key: 'formulaLatex', label: 'Công thức (LaTeX)', type: 'textarea', group: 'content' },
  { key: 'proofSteps', label: 'Các bước chứng minh', type: 'objectives', group: 'objectives' },
  { key: 'marginNotes', label: 'Ghi chú bên lề', type: 'objectives', group: 'objectives' },
  {
    key: 'fastGeoPreset',
    label: 'Hình học có sẵn',
    type: 'select',
    options: [
      { value: '', label: 'Không vẽ hình' },
      { value: 'euler-line', label: 'Đường thẳng Euler' },
      { value: 'circumcircle', label: 'Đường tròn ngoại tiếp' },
    ],
    group: 'content',
  },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const theoremProofEntryMetas = theoryEntryMetas(theoremProofMeta, theoremProofSchema, { tags: ['Định lý', 'Chứng minh'], supportsSteps: true });
