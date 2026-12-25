import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const timelineEvolutionMeta: SlidePurposeMeta = {
  purpose: 'timeline-evolution',
  label: 'Timeline Evolution',
  viLabel: 'Dòng thời gian & Tiến hóa',
  description:
    'Mô tả chuỗi phát triển lịch sử, các giai đoạn thuật toán hoặc đường ống xử lý gồm 3–5 cột mốc nối liền trên một trục mạch lạc.',
  subjects: ['presentation', 'physics', 'chemistry', 'cs'],
  flowStage: 'visual',
  styles: [
    {
      id: 'timeline-evolution/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'TimelineEvolutionEditorial',
      tone: 'light',
      swatchHex: '#FAF8F4',
    },
    {
      id: 'timeline-evolution/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'TimelineEvolutionKinetic',
      tone: 'dark',
      swatchHex: '#07090F',
    },
    {
      id: 'timeline-evolution/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'TimelineEvolutionBlueprint',
      tone: 'light',
      swatchHex: '#F4F6F9',
    },
  ],
};

export const timelineEvolutionSchema: SlidePropField[] = [
  { key: 'kicker', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'title', label: 'Tiêu đề tiến trình', type: 'textarea', group: 'content' },
  { key: 'subtitle', label: 'Mô tả trục phát triển', type: 'textarea', group: 'content' },
  {
    key: 'milestones',
    label: 'Các mốc phát triển (3–5 mốc)',
    type: 'milestones',
    group: 'objectives',
  },
  { key: 'footerNote', label: 'Ghi chú kết luận', type: 'text', group: 'footer' },
];

export const timelineEvolutionEditorialEntryMeta: SlideEntryMeta = {
  id: 'timeline-evolution/academic-editorial',
  purpose: 'timeline-evolution',
  purposeLabel: timelineEvolutionMeta.label,
  purposeViLabel: timelineEvolutionMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'TimelineEvolutionEditorial',
  description:
    'Trục tiến hóa ngang phong cách biên tập nối 3–5 mốc thời gian/giai đoạn với đường kẻ mực chuẩn mực và thẻ mô tả thoáng sáng.',
  tone: 'light',
  swatchHex: '#FAF8F4',
  sourcePath: 'src/lib/slide/templates/timeline-evolution/academic-editorial/TimelineEvolutionEditorial.tsx',
  tags: ['Horizontal Axis', '3-5 Milestones', 'Editorial Serif'],
  propSchema: timelineEvolutionSchema,
  subjects: timelineEvolutionMeta.subjects,
  flowStage: timelineEvolutionMeta.flowStage,
};

export const timelineEvolutionKineticEntryMeta: SlideEntryMeta = {
  id: 'timeline-evolution/obsidian-kinetic',
  purpose: 'timeline-evolution',
  purposeLabel: timelineEvolutionMeta.label,
  purposeViLabel: timelineEvolutionMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'TimelineEvolutionKinetic',
  description:
    'Đường ray ánh sáng gradient ngang trên nền tối kết nối các nút mốc thế hệ và thẻ sự kiện kính mờ hiện lần lượt theo nhịp spring.',
  tone: 'dark',
  swatchHex: '#07090F',
  sourcePath: 'src/lib/slide/templates/timeline-evolution/obsidian-kinetic/TimelineEvolutionKinetic.tsx',
  tags: ['Dark Mode', 'Milestone Rail', 'Spring Motion'],
  propSchema: timelineEvolutionSchema,
  subjects: timelineEvolutionMeta.subjects,
  flowStage: timelineEvolutionMeta.flowStage,
};

export const timelineEvolutionBlueprintEntryMeta: SlideEntryMeta = {
  id: 'timeline-evolution/blueprint-studio',
  purpose: 'timeline-evolution',
  purposeLabel: timelineEvolutionMeta.label,
  purposeViLabel: timelineEvolutionMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'TimelineEvolutionBlueprint',
  description:
    'Sơ đồ pipeline giai đoạn kỹ thuật nối liền 3–5 mốc bằng trục định vị tọa độ và thẻ thông số từng bước màu trắng viền sắc nét.',
  tone: 'light',
  swatchHex: '#F4F6F9',
  sourcePath: 'src/lib/slide/templates/timeline-evolution/blueprint-studio/TimelineEvolutionBlueprint.tsx',
  tags: ['Blueprint Grid', 'Pipeline Stages', 'Technical Axis'],
  propSchema: timelineEvolutionSchema,
  subjects: timelineEvolutionMeta.subjects,
  flowStage: timelineEvolutionMeta.flowStage,
};
