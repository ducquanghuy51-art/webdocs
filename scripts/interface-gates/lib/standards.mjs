// Ngưỡng của docs/guide/guide-008. Đổi ngưỡng ở guide trước, rồi mới đổi ở đây.

export const THEMES = ['editorial', 'modern', 'blueprint', 'chalkboard'];

/** Mục 4.3: bảng màu gốc, bản màn hình. Khi gói T1 có nguồn duy nhất, đối chiếu lại bảng này với nguồn đó. */
export const PALETTE = {
  editorial: { background: '#f7f2e6', surface: '#fffdf8', raised: '#f2ead8', ink: '#2a231a', muted: '#635648', accent: '#8a2a1f', accent2: '#1e4d3b', highlight: '#b45309' },
  modern: { background: '#09090b', surface: '#141418', raised: '#1e1e24', ink: '#f4f4f5', muted: '#a1a1aa', accent: '#38bdf8', accent2: '#a78bfa', highlight: '#f59e0b' },
  blueprint: { background: '#0a1628', surface: '#11223d', raised: '#172e52', ink: '#f8fafc', muted: '#94a3b8', accent: '#38bdf8', accent2: '#60a5fa', highlight: '#fbbf24' },
  chalkboard: { background: '#14261c', surface: '#1b3326', raised: '#234231', ink: '#f7f4e9', muted: '#a6bfb0', accent: '#facc15', accent2: '#86efac', highlight: '#fda4af' },
};

/** Mục 4.4: cỡ chữ nhỏ nhất ở kích thước thiết kế, theo px. */
export const MIN_FONT = {
  remotion: { body: 24, caption: 18, label: 16 },
  slidekit: { body: 18, caption: 14, label: 12 },
  mdx: { body: 15, caption: 12, label: 11 },
};

export const MIN_CONTRAST = 4.5;
/** APP-1: tỷ lệ điểm ảnh được lệch giữa hai app sau khi che các chỗ được phép khác. */
export const MAX_SHELL_DIFF = 0.005;

/** Mục 6.2: tên và số template của năm nhóm. */
export const TEMPLATE_GROUPS = [
  { id: 'opening', label: 'Mở đầu', size: 4 },
  { id: 'theory', label: 'Lý thuyết', size: 6 },
  { id: 'analysis', label: 'Phân tích', size: 6 },
  { id: 'practice', label: 'Luyện tập', size: 6 },
  { id: 'stem', label: 'Chuyên ngành', size: 6 },
];

/** Mục 8.1: 18 primitives lõi, đúng thứ tự. */
export const CORE_PRIMITIVES = [
  'RichMathText', 'ScientificNumber', 'AnnotatedEquation', 'EquationDerivation',
  'TimelineRail', 'ProcessChevronFlow', 'CycleRadialDiagram', 'HierarchyTreeGraph', 'MatrixQuadrant2x2', 'VennOverlapDiagram', 'ConnectorAnnotation',
  'Callout', 'QuoteBlock', 'SectionHeader', 'BeforeAfterCompare',
  'CodeBlock', 'MediaFrame', 'SurfaceCard',
];

/** Mục 7: năm nhóm layout. */
export const LAYOUT_GROUP_COUNT = 5;
