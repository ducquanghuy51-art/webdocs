import type { SlidePropField, SlidePurposeMeta } from '../../../../core/types';
import type { SlideEntryMeta } from '../../shared/entry-meta';

export const dataStoryChartMeta: SlidePurposeMeta = {
  purpose: 'data-story-chart',
  label: 'Data Story & Chart',
  viLabel: 'Biểu đồ Kể chuyện Dữ liệu',
  description:
    'Kết hợp biểu đồ SVG thực nghiệm (BarChartBlock / LineAreaChart) cạnh trực tiếp thẻ KPI và kết luận phân tích theo chuẩn Claim-to-Proof Adjacency.',
  subjects: ['presentation', 'math', 'physics', 'chemistry', 'cs'],
  flowStage: 'visual',
  styles: [
    {
      id: 'data-story-chart/academic-editorial',
      style: 'academic-editorial',
      styleLabel: 'Academic Editorial',
      componentName: 'DataStoryChartEditorial',
      tone: 'light',
      swatchHex: '#1E40AF',
    },
    {
      id: 'data-story-chart/obsidian-kinetic',
      style: 'obsidian-kinetic',
      styleLabel: 'Obsidian Kinetic',
      componentName: 'DataStoryChartKinetic',
      tone: 'dark',
      swatchHex: '#38BDF8',
    },
    {
      id: 'data-story-chart/blueprint-studio',
      style: 'blueprint-studio',
      styleLabel: 'Blueprint Studio',
      componentName: 'DataStoryChartBlueprint',
      tone: 'light',
      swatchHex: '#EA580C',
    },
  ],
};

export const dataStorySchema: SlidePropField[] = [
  { key: 'eyebrow', label: 'Nhãn chuyên mục', type: 'text', group: 'header' },
  { key: 'sectionCode', label: 'Mã hình / bảng', type: 'text', group: 'header' },
  { key: 'title', label: 'Luận điểm chính (Title)', type: 'text', group: 'header' },
  { key: 'chartTitle', label: 'Tiêu đề biểu đồ', type: 'text', group: 'content' },
  { key: 'chartSubtitle', label: 'Phụ đề biểu đồ', type: 'text', group: 'content' },
  { key: 'unit', label: 'Đơn vị đo', type: 'text', group: 'content' },
  {
    key: 'fastStatsCsv',
    label: 'Số liệu faststats (tùy chọn)',
    type: 'text',
    placeholder: 'VD: 12, 18, 25, 31, 42, 58',
    helperText: 'Nhập dãy số phân tách bằng dấu phẩy để vẽ biểu đồ từ faststats.',
    group: 'content',
  },
  { key: 'sourceCitation', label: 'Nguồn dữ liệu', type: 'text', group: 'footer' },
  { key: 'sectionTag', label: 'Thẻ chân trang', type: 'text', group: 'footer' },
];

export const dataStoryChartEditorialEntryMeta: SlideEntryMeta = {
  id: 'data-story-chart/academic-editorial',
  purpose: 'data-story-chart',
  purposeLabel: dataStoryChartMeta.label,
  purposeViLabel: dataStoryChartMeta.viLabel,
  style: 'academic-editorial',
  styleLabel: 'Academic Editorial',
  componentName: 'DataStoryChartEditorial',
  description:
    'Bố cục kể chuyện dữ liệu 62/38 kết hợp BarChartBlock nhóm và cụm KPI + nhận xét học thuật sát cạnh.',
  tone: 'light',
  swatchHex: '#1E40AF',
  sourcePath: 'src/lib/slide/templates/data-story-chart/academic-editorial/DataStoryChartEditorial.tsx',
  tags: ['BarChart', 'KPI', 'Data Story', 'Editorial'],
  subjects: dataStoryChartMeta.subjects,
  flowStage: dataStoryChartMeta.flowStage,
  supportsSteps: true,
  propSchema: dataStorySchema,
};

export const dataStoryChartKineticEntryMeta: SlideEntryMeta = {
  id: 'data-story-chart/obsidian-kinetic',
  purpose: 'data-story-chart',
  purposeLabel: dataStoryChartMeta.label,
  purposeViLabel: dataStoryChartMeta.viLabel,
  style: 'obsidian-kinetic',
  styleLabel: 'Obsidian Kinetic',
  componentName: 'DataStoryChartKinetic',
  description:
    'Biểu đồ đường mượt LineAreaChart chuẩn Keynote nền tối với ngưỡng SLA benchmark và thẻ KPI tương phản.',
  tone: 'dark',
  swatchHex: '#38BDF8',
  sourcePath: 'src/lib/slide/templates/data-story-chart/obsidian-kinetic/DataStoryChartKinetic.tsx',
  tags: ['LineChart', 'Telemetry', 'Keynote', 'Dark Mode'],
  subjects: dataStoryChartMeta.subjects,
  flowStage: dataStoryChartMeta.flowStage,
  supportsSteps: true,
  propSchema: dataStorySchema,
};

export const dataStoryChartBlueprintEntryMeta: SlideEntryMeta = {
  id: 'data-story-chart/blueprint-studio',
  purpose: 'data-story-chart',
  purposeLabel: dataStoryChartMeta.label,
  purposeViLabel: dataStoryChartMeta.viLabel,
  style: 'blueprint-studio',
  styleLabel: 'Blueprint Studio',
  componentName: 'DataStoryChartBlueprint',
  description:
    'So sánh benchmark ngang BarChartBlock đi kèm bảng thông số phần cứng BlueprintSpecSheet.',
  tone: 'light',
  swatchHex: '#EA580C',
  sourcePath: 'src/lib/slide/templates/data-story-chart/blueprint-studio/DataStoryChartBlueprint.tsx',
  tags: ['Benchmark', 'SpecSheet', 'Blueprint'],
  subjects: dataStoryChartMeta.subjects,
  flowStage: dataStoryChartMeta.flowStage,
  supportsSteps: true,
  propSchema: dataStorySchema,
};
