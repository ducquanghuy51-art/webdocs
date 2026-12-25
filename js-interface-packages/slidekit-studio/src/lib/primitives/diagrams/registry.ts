import type {
  SlideConnectorAnnotationProps,
  SlideCycleRadialDiagramProps,
  SlideHierarchyTreeGraphProps,
  SlideMatrixQuadrant2x2Props,
  SlideProcessChevronFlowProps,
  SlideTimelineRailProps,
  SlideVennOverlapDiagramProps,
} from './index';
import { jsxSnippet as jsx } from '../shared/snippet';
import type { PrimitiveRegistryEntry } from '../shared/types';

export const processChevronFlowEntry: PrimitiveRegistryEntry<any> = {
  id: 'process-chevron-flow',
  componentName: 'SlideProcessChevronFlow',
  title: 'Quy trình nối tiếp',
  category: 'diagrams',
  origin: 'powerpoint',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Các bước nối nhau bằng mũi tên, ngang hoặc dọc, hiện lần lượt theo bước bấm.',
  tags: ['process', 'workflow', 'steps'],
  defaultProps: {
    title: 'Quy trình biên dịch slide MDX',
    caption: 'Bốn giai đoạn xử lý nối tiếp',
    orientation: 'horizontal',
    stepSync: true,
    steps: [
      { id: 's1', title: 'Phân tách MDX', detail: 'Tách frontmatter và ranh giới ---' },
      { id: 's2', title: 'Biên dịch', detail: 'Chuyển KaTeX và khối mã' },
      { id: 's3', title: 'Dựng sân khấu', detail: 'Khóa tỷ lệ 1280×720' },
      { id: 's4', title: 'Trình chiếu', detail: 'Đồng bộ bước và bản in' },
    ],
  } satisfies SlideProcessChevronFlowProps,
  buildJsxSnippet: (props: SlideProcessChevronFlowProps) => jsx('SlideProcessChevronFlow', props),
  buildMdxSnippet: (props: SlideProcessChevronFlowProps) => jsx('SlideProcessChevronFlow', props),
};

export const hierarchyTreeGraphEntry: PrimitiveRegistryEntry<any> = {
  id: 'hierarchy-tree-graph',
  componentName: 'SlideHierarchyTreeGraph',
  title: 'Cây phân cấp',
  category: 'diagrams',
  origin: 'powerpoint',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Cây nhiều tầng với đường nối cong hoặc vuông góc; mỗi bước mở một tầng.',
  tags: ['tree', 'hierarchy'],
  defaultProps: {
    title: 'Phân loại số',
    caption: 'Mỗi tầng là một lần phân chia',
    edgeStyle: 'bezier',
    root: {
      id: 'r',
      title: 'Số thực',
      emphasis: true,
      children: [
        {
          id: 'q',
          title: 'Số hữu tỉ',
          children: [
            { id: 'z', title: 'Số nguyên' },
            { id: 'f', title: 'Phân số' },
          ],
        },
        { id: 'i', title: 'Số vô tỉ', detail: '√2, π' },
      ],
    },
  } satisfies SlideHierarchyTreeGraphProps,
  buildJsxSnippet: (props: SlideHierarchyTreeGraphProps) => jsx('SlideHierarchyTreeGraph', props),
  buildMdxSnippet: (props: SlideHierarchyTreeGraphProps) => jsx('SlideHierarchyTreeGraph', props),
};

export const cycleRadialDiagramEntry: PrimitiveRegistryEntry<any> = {
  id: 'cycle-radial-diagram',
  componentName: 'SlideCycleRadialDiagram',
  title: 'Chu trình',
  category: 'diagrams',
  origin: 'powerpoint',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Vòng tuần hoàn theo chiều kim đồng hồ kèm danh sách các pha.',
  tags: ['cycle', 'loop'],
  defaultProps: {
    title: 'Vòng tuần hoàn nước',
    centerLabel: 'Nước',
    centerDetail: '4 pha',
    nodes: [
      { id: 'c1', title: 'Bốc hơi', detail: 'Nước mặt nhận nhiệt' },
      { id: 'c2', title: 'Ngưng tụ', detail: 'Hơi nước tạo mây' },
      { id: 'c3', title: 'Giáng thủy', detail: 'Mưa, tuyết rơi xuống' },
      { id: 'c4', title: 'Dòng chảy', detail: 'Nước về sông, biển' },
    ],
  } satisfies SlideCycleRadialDiagramProps,
  buildJsxSnippet: (props: SlideCycleRadialDiagramProps) => jsx('SlideCycleRadialDiagram', props),
  buildMdxSnippet: (props: SlideCycleRadialDiagramProps) => jsx('SlideCycleRadialDiagram', props),
};

export const matrixQuadrant2x2Entry: PrimitiveRegistryEntry<any> = {
  id: 'matrix-quadrant-2x2',
  componentName: 'SlideMatrixQuadrant2x2',
  title: 'Ma trận 2×2',
  category: 'diagrams',
  origin: 'powerpoint',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Bốn ô theo hai trục, có thể đặt thêm điểm theo tọa độ và hiện lần lượt.',
  tags: ['matrix', 'quadrant', '2x2'],
  defaultProps: {
    title: 'Sắp xếp việc học',
    xAxisLabel: 'Mức khẩn cấp',
    yAxisLabel: 'Mức quan trọng',
    quadrants: [
      { id: 'tl', title: 'Lên lịch' },
      { id: 'tr', title: 'Làm ngay', emphasis: true },
      { id: 'bl', title: 'Bỏ bớt' },
      { id: 'br', title: 'Nhờ giúp' },
    ],
    points: [
      { id: 'q1', title: 'Ôn thi', x: 82, y: 74, emphasis: true },
      { id: 'q2', title: 'Đọc thêm', x: 24, y: 72 },
      { id: 'q3', title: 'Trả lời tin nhắn', x: 72, y: 28 },
    ],
  } satisfies SlideMatrixQuadrant2x2Props,
  buildJsxSnippet: (props: SlideMatrixQuadrant2x2Props) => jsx('SlideMatrixQuadrant2x2', props),
  buildMdxSnippet: (props: SlideMatrixQuadrant2x2Props) => jsx('SlideMatrixQuadrant2x2', props),
};

export const vennOverlapDiagramEntry: PrimitiveRegistryEntry<any> = {
  id: 'venn-overlap-diagram',
  componentName: 'SlideVennOverlapDiagram',
  title: 'Biểu đồ Venn',
  category: 'diagrams',
  origin: 'powerpoint',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Hai hoặc ba tập giao nhau; mỗi bước làm nổi một tập rồi tới phần giao.',
  tags: ['venn', 'sets'],
  defaultProps: {
    title: 'Ước chung của 12 và 18',
    intersectionLabel: '1, 2, 3, 6',
    intersectionDetail: 'ƯCLN = 6',
    sets: [
      { id: 'v1', title: 'Ước của 12', items: ['4', '12'] },
      { id: 'v2', title: 'Ước của 18', items: ['9', '18'] },
    ],
  } satisfies SlideVennOverlapDiagramProps,
  buildJsxSnippet: (props: SlideVennOverlapDiagramProps) => jsx('SlideVennOverlapDiagram', props),
  buildMdxSnippet: (props: SlideVennOverlapDiagramProps) => jsx('SlideVennOverlapDiagram', props),
};

export const timelineRailEntry: PrimitiveRegistryEntry<any> = {
  id: 'timeline-rail',
  componentName: 'SlideTimelineRail',
  title: 'Dòng thời gian',
  category: 'diagrams',
  origin: 'keynote',
  supportsStepSync: true,
  supportsMotionLineDraw: false,
  supportsMagicMove: true,
  summary: 'Các mốc trên trục ngang hoặc dọc, hiện lần lượt theo bước bấm.',
  tags: ['timeline', 'milestones'],
  defaultProps: {
    title: 'Vài mốc của phép tính vi phân',
    orientation: 'horizontal',
    stepSync: true,
    items: [
      { id: 'm1', time: '1665', title: 'Newton', detail: 'Phương pháp thông lượng' },
      { id: 'm2', time: '1684', title: 'Leibniz', detail: 'Công bố phép vi phân' },
      { id: 'm3', time: '1821', title: 'Cauchy', detail: 'Định nghĩa giới hạn', emphasis: true },
      { id: 'm4', time: '1861', title: 'Weierstrass', detail: 'Ngôn ngữ ε, δ' },
    ],
  } satisfies SlideTimelineRailProps,
  buildJsxSnippet: (props: SlideTimelineRailProps) => jsx('SlideTimelineRail', props),
  buildMdxSnippet: (props: SlideTimelineRailProps) => jsx('SlideTimelineRail', props),
};

export const connectorAnnotationEntry: PrimitiveRegistryEntry<any> = {
  id: 'connector-annotation',
  componentName: 'SlideConnectorAnnotation',
  title: 'Mũi tên chú thích',
  category: 'diagrams',
  origin: 'both',
  supportsStepSync: true,
  supportsMotionLineDraw: true,
  supportsMagicMove: true,
  summary: 'Một đường nối có nhãn: thẳng, cong, gấp khúc hoặc ngoặc nhọn, phủ lên hình bên dưới được.',
  tags: ['connector', 'arrow', 'brace'],
  defaultProps: {
    width: 540,
    height: 180,
    from: { x: 90, y: 130 },
    to: { x: 400, y: 60 },
    title: 'Giá trị tăng dần',
  } satisfies SlideConnectorAnnotationProps,
  buildJsxSnippet: (props: SlideConnectorAnnotationProps) => jsx('SlideConnectorAnnotation', props),
  buildMdxSnippet: (props: SlideConnectorAnnotationProps) => jsx('SlideConnectorAnnotation', props),
};
