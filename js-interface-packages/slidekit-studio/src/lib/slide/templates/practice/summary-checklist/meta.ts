import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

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

export const summaryChecklistSchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề tổng kết', type: 'textarea', group: 'content' },
  {
    key: 'items',
    label: 'Danh sách ý cốt lõi cần nhớ (3–4 mục)',
    type: 'checklist-items',
    group: 'objectives',
  },
  { key: 'actionTitle', label: 'Tiêu đề khung thực hành', type: 'text', group: 'footer' },
  { key: 'homeworkTask', label: 'Bài tập / Nhiệm vụ về nhà', type: 'textarea', group: 'footer' },
  { key: 'nextSession', label: 'Nội dung buổi học tiếp theo', type: 'textarea', group: 'footer' },
  { key: 'readingReference', label: 'Tài liệu đọc thêm', type: 'text', group: 'footer' },
];

export const summaryChecklistEditorialEntryMeta: SlideEntryMeta = {
  id: 'summary-checklist/academic-editorial',
  purpose: 'summary-checklist',
  purposeLabel: summaryChecklistMeta.label,
  purposeViLabel: summaryChecklistMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'SummaryChecklistEditorial',
  description:
    'Trang chốt bài giảng với danh sách kiểm tra 3–4 kiến thức cốt lõi bên trái và khung bài tập, tài liệu đọc thêm trang trọng bên phải.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/summary-checklist/academic-editorial/SummaryChecklistEditorial.tsx',
  tags: ['Recap', 'Homework', 'Checklist', 'Editorial'],
  propSchema: summaryChecklistSchema,
  subjects: summaryChecklistMeta.subjects,
  flowStage: summaryChecklistMeta.flowStage,
};

export const summaryChecklistKineticEntryMeta: SlideEntryMeta = {
  id: 'summary-checklist/obsidian-kinetic',
  purpose: 'summary-checklist',
  purposeLabel: summaryChecklistMeta.label,
  purposeViLabel: summaryChecklistMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'SummaryChecklistKinetic',
  description:
    'Tổng kết phiên trình bày nền tối với các mục kiểm chứng đánh dấu sáng cyan và bảng hành động tiếp theo nổi bật ở cột phải.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/summary-checklist/obsidian-kinetic/SummaryChecklistKinetic.tsx',
  tags: ['Dark Mode', 'Takeaways', 'Next Actions'],
  propSchema: summaryChecklistSchema,
  subjects: summaryChecklistMeta.subjects,
  flowStage: summaryChecklistMeta.flowStage,
};

export const summaryChecklistBlueprintEntryMeta: SlideEntryMeta = {
  id: 'summary-checklist/blueprint-studio',
  purpose: 'summary-checklist',
  purposeLabel: summaryChecklistMeta.label,
  purposeViLabel: summaryChecklistMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'SummaryChecklistBlueprint',
  description:
    'Bảng nghiệm thu kiến thức kỹ thuật với danh sách kiểm tra chuẩn xác bên trái và phiếu bài tập, lịch buổi kế tiếp bên phải.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/summary-checklist/blueprint-studio/SummaryChecklistBlueprint.tsx',
  tags: ['Blueprint Grid', 'Verification List', 'Lab Assignment'],
  propSchema: summaryChecklistSchema,
  subjects: summaryChecklistMeta.subjects,
  flowStage: summaryChecklistMeta.flowStage,
};
