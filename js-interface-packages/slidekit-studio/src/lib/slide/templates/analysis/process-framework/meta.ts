import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const processFrameworkMeta: SlidePurposeMeta = {
  purpose: 'process-framework',
  label: 'Process & Framework',
  viLabel: 'Quy trình & Khung Phương pháp',
  description:
    'Trình bày luồng phương pháp, vòng lặp phản hồi hoặc ma trận đánh đổi 2×2 đồng bộ StepContext cho cả thuyết trình chiến lược và bài giảng STEM.',
  subjects: ['presentation', 'cs', 'physics', 'chemistry'],
  flowStage: 'visual',
  styles: [
    {
      id: 'process-framework/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'ProcessFrameworkEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'process-framework/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'ProcessFrameworkKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'process-framework/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'ProcessFrameworkBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const processFrameworkSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Nhãn khung phương pháp', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã khung', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề chính', type: 'text', group: 'header' },
  { key: 'subtitle', label: 'Mô tả tổng quan', type: 'textarea', group: 'content' },
  { key: 'sourceCitation', label: 'Nguồn tham khảo', type: 'text', group: 'footer' },
  { key: 'sectionTag', label: 'Thẻ chân trang', type: 'text', group: 'footer' },
];

export const processFrameworkEditorialEntryMeta: SlideEntryMeta = {
  id: 'process-framework/academic-editorial',
  purpose: 'process-framework',
  purposeLabel: processFrameworkMeta.label,
  purposeViLabel: processFrameworkMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'ProcessFrameworkEditorial',
  description:
    'Quy trình 4 bước ngang SlideProcessChevronFlow kết hợp hai cột nguyên tắc kiểm soát và điều kiện áp dụng.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/process-framework/academic-editorial/ProcessFrameworkEditorial.tsx',
  tags: ['ProcessFlow', 'Methodology', 'Editorial'],
  subjects: processFrameworkMeta.subjects,
  flowStage: processFrameworkMeta.flowStage,
  supportsSteps: true,
  propSchema: processFrameworkSchema,
};

export const processFrameworkKineticEntryMeta: SlideEntryMeta = {
  id: 'process-framework/obsidian-kinetic',
  purpose: 'process-framework',
  purposeLabel: processFrameworkMeta.label,
  purposeViLabel: processFrameworkMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'ProcessFrameworkKinetic',
  description:
    'Vòng lặp phản hồi liên tục SlideCycleRadialDiagram nền tối kèm phân rã 4 pha hành động bên phải.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/process-framework/obsidian-kinetic/ProcessFrameworkKinetic.tsx',
  tags: ['Cycle', 'OODA', 'Keynote', 'Dark Mode'],
  subjects: processFrameworkMeta.subjects,
  flowStage: processFrameworkMeta.flowStage,
  supportsSteps: true,
  propSchema: processFrameworkSchema,
};

export const processFrameworkBlueprintEntryMeta: SlideEntryMeta = {
  id: 'process-framework/blueprint-studio',
  purpose: 'process-framework',
  purposeLabel: processFrameworkMeta.label,
  purposeViLabel: processFrameworkMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'ProcessFrameworkBlueprint',
  description:
    'Ma trận quyết định 2×2 SlideMatrixQuadrant2x2 phân vùng đánh đổi hiệu năng – độ chính xác kèm quy tắc chọn.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/process-framework/blueprint-studio/ProcessFrameworkBlueprint.tsx',
  tags: ['Matrix 2x2', 'Trade-off', 'Blueprint'],
  subjects: processFrameworkMeta.subjects,
  flowStage: processFrameworkMeta.flowStage,
  supportsSteps: true,
  propSchema: processFrameworkSchema,
};
