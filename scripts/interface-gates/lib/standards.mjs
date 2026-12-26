// Ngưỡng của docs/guide/guide-008. Đổi ngưỡng ở guide trước, rồi mới đổi ở đây.

export const THEMES = ['editorial', 'modern', 'blueprint', 'chalkboard'];

/** Mục 4.4: cỡ chữ nhỏ nhất ở kích thước thiết kế, theo px. */
export const MIN_FONT = {
  remotion: { body: 24, caption: 18, label: 16 },
  slidekit: { body: 18, caption: 14, label: 12 },
  mdx: { body: 15, caption: 12, label: 11 },
};

export const MIN_CONTRAST = 4.5;
/**
 * THM-4, ngoại lệ chủ dự án đã quyết: ở hai khối đèn rọi, chữ nằm ngoài tiêu điểm là phần làm tối
 * trang trí, cố ý khó đọc để mắt dồn vào tiêu điểm. Chỉ miễn chữ nằm dưới màn tối và ngoài mọi ô tiêu
 * điểm; chữ trong tiêu điểm, nhãn chú thích và tiêu đề của hai khối vẫn đo đủ ngưỡng.
 */
export const DIMMED_EXEMPT = new Set(['primitive:VideoSpotlightMask', 'primitive:SlideFocusSpotlightLens']);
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
