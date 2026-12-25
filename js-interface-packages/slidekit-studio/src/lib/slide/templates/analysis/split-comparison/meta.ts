import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const splitComparisonMeta: SlidePurposeMeta = {
  purpose: 'split-comparison',
  label: 'Split Comparison',
  viLabel: 'Đối chiếu 2 phương án',
  description:
    'So sánh trực diện 2 thuật toán, 2 kiến trúc hoặc trạng thái Trước — Sau với các tiêu chí đối xứng rõ ràng.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'theory',
  styles: [
    {
      id: 'split-comparison/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'SplitComparisonEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'split-comparison/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'SplitComparisonKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'split-comparison/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'SplitComparisonBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const splitComparisonSchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề đối chiếu', type: 'textarea', group: 'content' },
  { key: 'leftTitle', label: 'Tên phương án bên trái', type: 'text', group: 'content' },
  { key: 'leftSubtitle', label: 'Tóm tắt bên trái', type: 'text', group: 'content' },
  { key: 'rightTitle', label: 'Tên phương án bên phải', type: 'text', group: 'content' },
  { key: 'rightSubtitle', label: 'Tóm tắt bên phải', type: 'text', group: 'content' },
  { key: 'rows', label: 'Các tiêu chí so sánh (3–4 hàng)', type: 'comparison-rows', group: 'objectives' },
  { key: 'takeaway', label: 'Kết luận lựa chọn', type: 'textarea', group: 'footer' },
];

export const splitComparisonEditorialEntryMeta: SlideEntryMeta = {
  id: 'split-comparison/academic-editorial',
  purpose: 'split-comparison',
  purposeLabel: splitComparisonMeta.label,
  purposeViLabel: splitComparisonMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'SplitComparisonEditorial',
  description:
    'Bảng đối chiếu hai phương pháp theo cột cân đối trên giấy sáng với thanh tiêu chí rõ ràng và kết luận sư phạm ở chân trang.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/split-comparison/academic-editorial/SplitComparisonEditorial.tsx',
  tags: ['Side-by-Side', 'Editorial Table', 'Trade-offs'],
  propSchema: splitComparisonSchema,
  subjects: splitComparisonMeta.subjects,
  flowStage: splitComparisonMeta.flowStage,
};

export const splitComparisonKineticEntryMeta: SlideEntryMeta = {
  id: 'split-comparison/obsidian-kinetic',
  purpose: 'split-comparison',
  purposeLabel: splitComparisonMeta.label,
  purposeViLabel: splitComparisonMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'SplitComparisonKinetic',
  description:
    'Đối chiếu hai kiến trúc bằng hai cột kính mờ phân tách màu sắc (cyan vs indigo) trên nền obsidian giúp nhận diện khác biệt tức thì.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/split-comparison/obsidian-kinetic/SplitComparisonKinetic.tsx',
  tags: ['Dark Mode', 'Dual Cards', 'Architecture Matrix'],
  propSchema: splitComparisonSchema,
  subjects: splitComparisonMeta.subjects,
  flowStage: splitComparisonMeta.flowStage,
};

export const splitComparisonBlueprintEntryMeta: SlideEntryMeta = {
  id: 'split-comparison/blueprint-studio',
  purpose: 'split-comparison',
  purposeLabel: splitComparisonMeta.label,
  purposeViLabel: splitComparisonMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'SplitComparisonBlueprint',
  description:
    'Bảng benchmark kỹ thuật đối chiếu từng thông số hai phương án với cột tiêu chí monospace và khung kết luận đánh dấu màu xanh kỹ thuật.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/split-comparison/blueprint-studio/SplitComparisonBlueprint.tsx',
  tags: ['Blueprint Grid', 'Benchmark Matrix', 'Engineering'],
  propSchema: splitComparisonSchema,
  subjects: splitComparisonMeta.subjects,
  flowStage: splitComparisonMeta.flowStage,
};
