import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const algorithmTraceMeta: SlidePurposeMeta = {
  purpose: 'algorithm-trace',
  label: 'Algorithm State Trace',
  viLabel: 'Truy vết Giải thuật & Bất biến Mảng',
  description:
    'Mô phỏng từng bước trạng thái mảng, con trỏ (lo/mid/hi/pivot) hoặc bảng Quy hoạch động đồng bộ dòng mã CodeBlock và biểu thức bất biến.',
  subjects: ['cs'],
  flowStage: 'practice',
  styles: [
    {
      id: 'algorithm-trace/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'AlgorithmTraceEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'algorithm-trace/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'AlgorithmTraceKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'algorithm-trace/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'AlgorithmTraceBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const algorithmTraceSchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Dòng trên tiêu đề', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề', type: 'text', group: 'header' },
  { key: 'subtitle', label: 'Phụ đề', type: 'text', group: 'header' },
  { key: 'code', label: 'Mã nguồn', type: 'textarea', group: 'content' },
  { key: 'targetLabel', label: 'Giá trị cần tìm', type: 'text', group: 'content' },
  { key: 'source', label: 'Nguồn', type: 'text', group: 'footer' },
];

export const algorithmTraceEditorialEntryMeta: SlideEntryMeta = {
  id: 'algorithm-trace/academic-editorial',
  purpose: 'algorithm-trace',
  purposeLabel: algorithmTraceMeta.label,
  purposeViLabel: algorithmTraceMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'AlgorithmTraceEditorial',
  description:
    'Truy vết trực quan Tìm kiếm Nhị phân với mảng ô trạng thái, con trỏ lo/mid/hi và mã nguồn đồng bộ từng bước.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/algorithm-trace/academic-editorial/AlgorithmTraceEditorial.tsx',
  tags: ['Algorithms', 'Binary Search', 'Pointers', 'CodeBlock'],
  subjects: algorithmTraceMeta.subjects,
  flowStage: algorithmTraceMeta.flowStage,
  supportsSteps: true,
  propSchema: algorithmTraceSchema,
};

export const algorithmTraceKineticEntryMeta: SlideEntryMeta = {
  id: 'algorithm-trace/obsidian-kinetic',
  purpose: 'algorithm-trace',
  purposeLabel: algorithmTraceMeta.label,
  purposeViLabel: algorithmTraceMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'AlgorithmTraceKinetic',
  description:
    'Mô phỏng phân hoạch QuickSort Lomuto nền tối với hai con trỏ i/j, pivot và bất biến phân vùng O(n).',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/algorithm-trace/obsidian-kinetic/AlgorithmTraceKinetic.tsx',
  tags: ['QuickSort', 'Two Pointers', 'Dark Mode'],
  subjects: algorithmTraceMeta.subjects,
  flowStage: algorithmTraceMeta.flowStage,
  supportsSteps: true,
  propSchema: algorithmTraceSchema,
};

export const algorithmTraceBlueprintEntryMeta: SlideEntryMeta = {
  id: 'algorithm-trace/blueprint-studio',
  purpose: 'algorithm-trace',
  purposeLabel: algorithmTraceMeta.label,
  purposeViLabel: algorithmTraceMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'AlgorithmTraceBlueprint',
  description:
    'Truy vết bảng Quy hoạch động Coin Change trên nền CAD với trạng thái dp[0..S] và so sánh tham lam.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/algorithm-trace/blueprint-studio/AlgorithmTraceBlueprint.tsx',
  tags: ['Dynamic Programming', 'DP Table', 'Blueprint'],
  subjects: algorithmTraceMeta.subjects,
  flowStage: algorithmTraceMeta.flowStage,
  supportsSteps: true,
  propSchema: algorithmTraceSchema,
};
