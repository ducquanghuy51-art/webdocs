import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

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

export const closingQaSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Nhãn kết thúc', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã kết bài', type: 'text', group: 'header' },
  { key: 'closingThesis', label: 'Thông điệp đọng lại', type: 'textarea', group: 'content' },
  { key: 'closingNote', label: 'Ghi chú học liệu', type: 'textarea', group: 'content' },
  { key: 'speakerName', label: 'Diễn giả / Giảng viên', type: 'text', group: 'footer' },
  { key: 'speakerRole', label: 'Đơn vị / Khoa', type: 'text', group: 'footer' },
  { key: 'contactInfo', label: 'Liên hệ / Phòng lab', type: 'text', group: 'footer' },
  { key: 'referenceText', label: 'Tài liệu tham khảo', type: 'text', group: 'footer' },
];

export const closingQaEditorialEntryMeta: SlideEntryMeta = {
  id: 'closing-qa/academic-editorial',
  purpose: 'closing-qa',
  purposeLabel: closingQaMeta.label,
  purposeViLabel: closingQaMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'ClosingQaEditorial',
  description:
    'Trang kết học thuật gồm thông điệp đọng lại, colophon giảng viên và 3 câu hỏi thảo luận mở theo Step.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/closing-qa/academic-editorial/ClosingQaEditorial.tsx',
  tags: ['Closing', 'Q&A', 'Colophon', 'Editorial'],
  subjects: closingQaMeta.subjects,
  flowStage: closingQaMeta.flowStage,
  supportsSteps: true,
  propSchema: closingQaSchema,
};

export const closingQaKineticEntryMeta: SlideEntryMeta = {
  id: 'closing-qa/obsidian-kinetic',
  purpose: 'closing-qa',
  purposeLabel: closingQaMeta.label,
  purposeViLabel: closingQaMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'ClosingQaKinetic',
  description:
    'Kết thúc Keynote nền tối nổi bật với 3 thẻ chủ đề hỏi đáp và thông tin liên hệ diễn giả.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/closing-qa/obsidian-kinetic/ClosingQaKinetic.tsx',
  tags: ['Keynote', 'Q&A', 'Dark Mode'],
  subjects: closingQaMeta.subjects,
  flowStage: closingQaMeta.flowStage,
  supportsSteps: true,
  propSchema: closingQaSchema,
};

export const closingQaBlueprintEntryMeta: SlideEntryMeta = {
  id: 'closing-qa/blueprint-studio',
  purpose: 'closing-qa',
  purposeLabel: closingQaMeta.label,
  purposeViLabel: closingQaMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'ClosingQaBlueprint',
  description:
    'Bản vẽ nghiệm thu bài học tích hợp Title Block giảng viên/phòng lab và 3 câu hỏi kiểm định kỹ thuật.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/closing-qa/blueprint-studio/ClosingQaBlueprint.tsx',
  tags: ['Blueprint', 'Title Block', 'Q&A'],
  subjects: closingQaMeta.subjects,
  flowStage: closingQaMeta.flowStage,
  supportsSteps: true,
  propSchema: closingQaSchema,
};
