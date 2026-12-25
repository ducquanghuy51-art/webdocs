import type {
  ConnectorAnnotationProps,
  CycleRadialDiagramProps,
  HierarchyTreeGraphProps,
  MatrixQuadrant2x2Props,
  ProcessChevronFlowProps,
  TimelineRailProps,
  VennOverlapDiagramProps,
} from './index';
import { escapeJsxString } from '../shared/escape-jsx';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const processChevronFlowEntry: PrimitiveRegistryEntry<any> = {
  id: 'process-chevron-flow',
  componentName: 'ProcessChevronFlow',
  title: 'SmartArt Process Flow',
  category: 'diagrams',
  origin: 'powerpoint',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Chuỗi 3–6 bước quy trình ngang/dọc với mũi tên hình học mảnh và chuyển trạng thái completed → active → upcoming theo StepContext.',
  tags: ['smartart', 'process', 'workflow', 'steps', 'step-sync'],
  defaultProps: {
    title: 'Quy trình Biên dịch & Tối ưu Slide MDX',
    subtitle: '4 giai đoạn xử lý tuyến tính',
    orientation: 'horizontal',
    surface: 'editorial',
    stepSync: true,
    steps: [
      { id: 's1', label: 'Phân tách MDX', description: 'Tách frontmatter & ranh giới ---', meta: '1.2 ms' },
      { id: 's2', label: 'Biên dịch AST', description: 'Chuyển đổi KaTeX & code blocks', meta: '8.4 ms' },
      { id: 's3', label: 'Ánh xạ Stage', description: 'Khóa tỷ lệ 1280×720 & Tokens', meta: '0.6 ms' },
      { id: 's4', label: 'Trình chiếu / PDF', description: 'Đồng bộ StepContext & Print', meta: '60 fps' },
    ],
  } satisfies ProcessChevronFlowProps,
  buildJsxSnippet: (props: ProcessChevronFlowProps) =>
    `<ProcessChevronFlow\n  title="${escapeJsxString(props.title ?? 'Quy trình')}"\n  orientation="${
      props.orientation ?? 'horizontal'
    }"\n  surface="${props.surface ?? 'editorial'}"\n  steps={${JSON.stringify(props.steps, null, 2)}}\n/>`,
  buildMdxSnippet: (props: ProcessChevronFlowProps) =>
    `<ProcessChevronFlow title="${escapeJsxString(props.title ?? 'Quy trình')}" steps={${JSON.stringify(
      props.steps,
    )}} />`,
};

export const hierarchyTreeGraphEntry: PrimitiveRegistryEntry<any> = {
  id: 'hierarchy-tree-graph',
  componentName: 'HierarchyTreeGraph',
  title: 'SmartArt Hierarchy Tree',
  category: 'diagrams',
  origin: 'powerpoint',
  recommendedSurfaces: ['blueprint', 'editorial', 'kinetic'],
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: true,
  summary: 'Sơ đồ cây phân cấp tự động tính tọa độ Reingold–Tilford thuần TS với dây nối Bezier/Vuông góc vẽ bằng SvgPathDraw.',
  tags: ['smartart', 'tree', 'hierarchy', 'ast', 'svg', 'line-draw'],
  defaultProps: {
    title: 'Kiến trúc Cây Thành phần SlideKit',
    subtitle: 'Reingold–Tilford Layout · SvgPathDraw',
    edgeStyle: 'bezier',
    surface: 'blueprint',
    root: {
      id: 'root',
      label: 'SlideStage',
      subtitle: '1280×720',
      accent: true,
      children: [
        {
          id: 'eng',
          label: 'Engine',
          subtitle: 'Step & Motion',
          children: [
            { id: 'tr', label: 'Transitions', subtitle: '32 presets' },
            { id: 'an', label: 'Animations', subtitle: '42 presets' },
          ],
        },
        {
          id: 'prim',
          label: 'Primitives',
          subtitle: 'Surface Tokens',
          children: [
            { id: 'dat', label: 'Data Charts', subtitle: 'Pure SVG' },
            { id: 'dia', label: 'Diagrams', subtitle: 'SmartArt' },
          ],
        },
      ],
    },
  } satisfies HierarchyTreeGraphProps,
  buildJsxSnippet: (props: HierarchyTreeGraphProps) =>
    `<HierarchyTreeGraph\n  title="${escapeJsxString(props.title ?? 'Sơ đồ cây')}"\n  edgeStyle="${
      props.edgeStyle ?? 'bezier'
    }"\n  surface="${props.surface ?? 'blueprint'}"\n  root={${JSON.stringify(props.root, null, 2)}}\n/>`,
  buildMdxSnippet: (props: HierarchyTreeGraphProps) =>
    `<HierarchyTreeGraph title="${escapeJsxString(props.title ?? 'Sơ đồ cây')}" root={${JSON.stringify(
      props.root,
    )}} />`,
};

export const cycleRadialDiagramEntry: PrimitiveRegistryEntry<any> = {
  id: 'cycle-radial-diagram',
  componentName: 'CycleRadialDiagram',
  title: 'SmartArt Cycle Loop',
  category: 'diagrams',
  origin: 'powerpoint',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: true,
  summary: 'Sơ đồ chu trình 3–6 pha bố trí tròn chính xác theo lượng giác, mũi tên cung tròn nối tiếp và danh sách pha đồng bộ bước.',
  tags: ['smartart', 'cycle', 'loop', 'radial', 'svg'],
  defaultProps: {
    title: 'Vòng lặp Kiểm định Chất lượng Trình chiếu',
    subtitle: 'Cải tiến liên tục theo chu kỳ khép kín',
    centerLabel: 'Ultra Loop',
    centerSubtitle: '4 Pha',
    surface: 'editorial',
    stages: [
      { id: 'c1', label: 'Thiết kế Token', detail: 'Khóa tỷ lệ & tương phản WCAG' },
      { id: 'c2', label: 'Xây dựng SVG', detail: 'Thuần React + Motion, 0 thư viện nặng' },
      { id: 'c3', label: 'Kiểm thử Thực tế', detail: 'Đo tràn khung trên Chromium 1440×900' },
      { id: 'c4', label: 'Tinh chỉnh Chi tiết', detail: 'Loại bỏ va chạm nhãn & lệch trục' },
    ],
  } satisfies CycleRadialDiagramProps,
  buildJsxSnippet: (props: CycleRadialDiagramProps) =>
    `<CycleRadialDiagram\n  title="${escapeJsxString(props.title ?? 'Chu trình')}"\n  centerLabel="${escapeJsxString(
      props.centerLabel ?? 'Chu trình',
    )}"\n  surface="${props.surface ?? 'editorial'}"\n  stages={${JSON.stringify(props.stages, null, 2)}}\n/>`,
  buildMdxSnippet: (props: CycleRadialDiagramProps) =>
    `<CycleRadialDiagram title="${escapeJsxString(props.title ?? 'Chu trình')}" stages={${JSON.stringify(
      props.stages,
    )}} />`,
};

export const matrixQuadrant2x2Entry: PrimitiveRegistryEntry<any> = {
  id: 'matrix-quadrant-2x2',
  componentName: 'MatrixQuadrant2x2',
  title: 'Strategic 2×2 Quadrant',
  category: 'diagrams',
  origin: 'powerpoint',
  recommendedSurfaces: ['editorial', 'blueprint', 'kinetic'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Ma trận chiến lược 4 góc phần tư với hai trục định hướng, nhãn vùng tinh tế và các điểm neo tọa độ (x, y) chuẩn hóa.',
  tags: ['matrix', 'quadrant', '2x2', 'strategy', 'svg'],
  defaultProps: {
    title: 'Ma trận Đánh đổi Hiệu năng & Chi phí Triển khai',
    subtitle: 'Định vị kiến trúc mô hình suy luận',
    xAxis: 'Hiệu quả Chi phí',
    yAxis: 'Độ chính xác Suy luận',
    quadrants: ['Chính xác cao · Đắt', 'Vùng Tối ưu ★', 'Cần nâng cấp', 'Nhanh · Cơ bản'],
    surface: 'editorial',
    items: [
      { id: 'q1', label: 'SlideNet-7B FP8', x: 78, y: 86, highlight: true },
      { id: 'q2', label: 'Frontier-70B', x: 24, y: 90 },
      { id: 'q3', label: 'Distill-3B', x: 84, y: 42 },
      { id: 'q4', label: 'Legacy-13B', x: 34, y: 36 },
    ],
  } satisfies MatrixQuadrant2x2Props,
  buildJsxSnippet: (props: MatrixQuadrant2x2Props) =>
    `<MatrixQuadrant2x2\n  title="${escapeJsxString(props.title ?? 'Ma trận 2×2')}"\n  xAxis="${escapeJsxString(
      props.xAxis,
    )}"\n  yAxis="${escapeJsxString(props.yAxis)}"\n  quadrants={${JSON.stringify(
      props.quadrants,
    )}}\n  items={${JSON.stringify(props.items, null, 2)}}\n/>`,
  buildMdxSnippet: (props: MatrixQuadrant2x2Props) =>
    `<MatrixQuadrant2x2 xAxis="${escapeJsxString(props.xAxis)}" yAxis="${escapeJsxString(
      props.yAxis,
    )}" quadrants={${JSON.stringify(props.quadrants)}} items={${JSON.stringify(props.items)}} />`,
};

export const vennOverlapDiagramEntry: PrimitiveRegistryEntry<any> = {
  id: 'venn-overlap-diagram',
  componentName: 'VennOverlapDiagram',
  title: 'Analytical Venn Diagram',
  category: 'diagrams',
  origin: 'powerpoint',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Sơ đồ Venn 2 tập hoặc 3 tập thuần SVG với độ trong suốt quang học sạch trên cả nền sáng & tối, vùng giao điểm nhấn rõ.',
  tags: ['venn', 'sets', 'relationship', 'overlap', 'svg'],
  defaultProps: {
    title: 'Điểm giao thoa của SlideKit Primitives v2',
    subtitle: 'Kết hợp Sư phạm, Kỹ thuật & Thẩm mỹ',
    intersectionLabel: 'SlideKit v2',
    intersectionDetail: '1280×720',
    surface: 'editorial',
    sets: [
      { id: 'v1', label: 'Sư phạm Học thuật', items: ['KaTeX chính xác', 'StepContext'] },
      { id: 'v2', label: 'Đồ họa Keynote', items: ['Thuần SVG sắc nét', 'Magic Move'] },
      { id: 'v3', label: 'Kỹ thuật React', items: ['TypeScript strict', 'MDX sẵn sàng'] },
    ],
  } satisfies VennOverlapDiagramProps,
  buildJsxSnippet: (props: VennOverlapDiagramProps) =>
    `<VennOverlapDiagram\n  title="${escapeJsxString(props.title ?? 'Sơ đồ Venn')}"\n  intersectionLabel="${escapeJsxString(
      props.intersectionLabel,
    )}"\n  surface="${props.surface ?? 'editorial'}"\n  sets={${JSON.stringify(props.sets, null, 2)}}\n/>`,
  buildMdxSnippet: (props: VennOverlapDiagramProps) =>
    `<VennOverlapDiagram intersectionLabel="${escapeJsxString(
      props.intersectionLabel,
    )}" sets={${JSON.stringify(props.sets)}} />`,
};

export const timelineRailEntry: PrimitiveRegistryEntry<any> = {
  id: 'timeline-rail',
  componentName: 'TimelineRail',
  title: 'Milestone Timeline Rail',
  category: 'diagrams',
  origin: 'keynote',
  recommendedSurfaces: ['editorial', 'kinetic', 'blueprint'],
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: true,
  summary: 'Trục thời gian ngang so le trên/dưới hoặc dọc theo mốc tabular-nums, thanh tiến trình động đồng bộ StepContext.',
  tags: ['timeline', 'roadmap', 'milestones', 'keynote', 'step-sync'],
  defaultProps: {
    title: 'Lộ trình Phát triển Kiến trúc Primitives',
    subtitle: 'Từ nền tảng lõi đến hệ sinh thái 36 thành phần',
    orientation: 'horizontal',
    surface: 'editorial',
    stepSync: true,
    milestones: [
      { id: 'm1', date: 'P1', title: 'Core & Tokens', detail: 'KaTeX, Tokenizer & 3 bề mặt', phase: 'Done' },
      { id: 'm2', date: 'P2', title: 'Data Charts', detail: '7 biểu đồ & bảng thuần SVG', phase: 'Done' },
      { id: 'm3', date: 'P3', title: 'SmartArt & Media', detail: '13 khối sơ đồ & khung trình diễn', phase: 'Active', highlight: true },
      { id: 'm4', date: 'P4', title: '9 Signatures', detail: 'Knuth, Liquid Glass & CAD DAG', phase: 'Next' },
    ],
  } satisfies TimelineRailProps,
  buildJsxSnippet: (props: TimelineRailProps) =>
    `<TimelineRail\n  title="${escapeJsxString(props.title ?? 'Lộ trình')}"\n  orientation="${
      props.orientation ?? 'horizontal'
    }"\n  surface="${props.surface ?? 'editorial'}"\n  milestones={${JSON.stringify(props.milestones, null, 2)}}\n/>`,
  buildMdxSnippet: (props: TimelineRailProps) =>
    `<TimelineRail title="${escapeJsxString(props.title ?? 'Lộ trình')}" milestones={${JSON.stringify(
      props.milestones,
    )}} />`,
};

export const connectorAnnotationEntry: PrimitiveRegistryEntry<any> = {
  id: 'connector-annotation',
  componentName: 'ConnectorAnnotation',
  title: 'Vector Callout & Brace',
  category: 'diagrams',
  origin: 'both',
  recommendedSurfaces: ['blueprint', 'editorial', 'kinetic'],
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: false,
  summary: 'Lớp phủ mũi tên thẳng/cong/gấp khúc và ngoặc nhọn {} vẽ bằng SvgPathDraw giúp chú thích trực tiếp lên sơ đồ hoặc mã nguồn.',
  tags: ['connector', 'arrow', 'brace', 'annotation', 'callout', 'svg'],
  defaultProps: {
    width: 520,
    height: 180,
    surface: 'blueprint',
    annotations: [
      {
        id: 'a1',
        kind: 'curved',
        from: { x: 96, y: 120 },
        to: { x: 240, y: 54 },
        label: 'O(log n) giảm dần',
        step: 1,
      },
      {
        id: 'a2',
        kind: 'brace',
        from: { x: 300, y: 128 },
        to: { x: 472, y: 128 },
        label: 'Vùng hội tụ ổn định',
        step: 2,
      },
    ],
  } satisfies ConnectorAnnotationProps,
  buildJsxSnippet: (props: ConnectorAnnotationProps) =>
    `<ConnectorAnnotation\n  width={${props.width ?? 520}}\n  height={${props.height ?? 180}}\n  surface="${
      props.surface ?? 'blueprint'
    }"\n  annotations={${JSON.stringify(props.annotations, null, 2)}}\n/>`,
  buildMdxSnippet: (props: ConnectorAnnotationProps) =>
    `<ConnectorAnnotation annotations={${JSON.stringify(props.annotations)}} />`,
};
