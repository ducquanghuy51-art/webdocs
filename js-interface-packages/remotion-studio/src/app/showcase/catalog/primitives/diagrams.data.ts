import type {RawShowcaseItem} from '../../types';

const demos = () => import('./diagrams.demos');

export const PRIMITIVES_DIAGRAMS_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'primitives-timeline-rail',
    order: 661,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoTimelineRail',
    filePath: 'src/lib/primitives/diagrams/VideoTimelineRail.tsx',
    summary: 'Các mốc thời gian trên một đường ray; khung dọc tự xếp từ trên xuống.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.TimelineRailDemo),
    usageCode: `import {VideoTimelineRail} from '@lib/primitives';

export const Example = () => (
  <VideoTimelineRail items={[{time: '1684', title: 'Leibniz', emphasis: true}]} />
);`,
    props: [
      {name: 'items', type: '{time, title, detail?, badge?, emphasis?}[]', defaultValue: 'bắt buộc', description: 'Các mốc theo thứ tự.'},
      {name: 'orientation', type: '\'horizontal\' | \'vertical\'', defaultValue: 'theo khung', description: 'Hướng của đường ray.'},
      {name: 'title, caption', type: 'string, ReactNode', defaultValue: 'tùy chọn', description: 'Đầu đề và chú thích của hình.'},
      {name: 'delayFrames, staggerFrames, animate', type: 'number, number, boolean', defaultValue: '0, 8, true', description: 'Nhịp vào theo khung hình.'},
    ],
  },
  {
    id: 'primitives-process-chevron-flow',
    order: 662,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoProcessChevronFlow',
    filePath: 'src/lib/primitives/diagrams/VideoProcessChevronFlow.tsx',
    summary: 'Các bước nối tiếp có mũi nối và số thứ tự.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.ProcessChevronFlowDemo),
    usageCode: `import {VideoProcessChevronFlow} from '@lib/primitives';

export const Example = () => (
  <VideoProcessChevronFlow steps={[{title: 'Đặt ẩn'}, {title: 'Giải', emphasis: true}]} />
);`,
    props: [
      {name: 'steps', type: '{title, detail?, badge?, emphasis?}[]', defaultValue: 'bắt buộc', description: 'Các bước theo thứ tự.'},
      {name: 'orientation', type: '\'horizontal\' | \'vertical\'', defaultValue: 'theo khung', description: 'Hướng nối.'},
      {name: 'title, caption', type: 'string, ReactNode', defaultValue: 'tùy chọn', description: 'Đầu đề và chú thích của hình.'},
      {name: 'delayFrames, staggerFrames, animate', type: 'number, number, boolean', defaultValue: '0, 8, true', description: 'Nhịp vào theo khung hình.'},
    ],
  },
  {
    id: 'primitives-cycle-radial',
    order: 663,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoCycleRadialDiagram',
    filePath: 'src/lib/primitives/diagrams/VideoCycleRadialDiagram.tsx',
    summary: 'Chu trình khép kín: các giai đoạn quanh vòng tròn, nối bằng cung có mũi tên.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.CycleRadialDiagramDemo),
    usageCode: `import {VideoCycleRadialDiagram} from '@lib/primitives';

export const Example = () => (
  <VideoCycleRadialDiagram centerLabel="Vòng nước" nodes={[{title: 'Bay hơi'}, {title: 'Ngưng tụ'}, {title: 'Mưa'}]} />
);`,
    props: [
      {name: 'nodes', type: '{title, detail?, badge?, emphasis?}[]', defaultValue: 'bắt buộc', description: 'Các giai đoạn theo chiều kim đồng hồ.'},
      {name: 'centerLabel', type: 'string', defaultValue: 'tùy chọn', description: 'Chữ ở giữa vòng.'},
      {name: 'size', type: 'number', defaultValue: '800', description: 'Cạnh hình vuông chứa sơ đồ.'},
      {name: 'title, caption', type: 'string, ReactNode', defaultValue: 'tùy chọn', description: 'Đầu đề và chú thích của hình.'},
      {name: 'delayFrames, staggerFrames, animate', type: 'number, number, boolean', defaultValue: '0, 8, true', description: 'Nhịp vào theo khung hình.'},
    ],
  },
  {
    id: 'primitives-hierarchy-tree',
    order: 664,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoHierarchyTreeGraph',
    filePath: 'src/lib/primitives/diagrams/VideoHierarchyTreeGraph.tsx',
    summary: 'Cây phân cấp nhiều tầng từ một gốc.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.HierarchyTreeGraphDemo),
    usageCode: `import {VideoHierarchyTreeGraph} from '@lib/primitives';

export const Example = () => (
  <VideoHierarchyTreeGraph root={{id: 'r', title: 'Gốc', children: [{id: 'a', title: 'Nhánh'}]}} />
);`,
    props: [
      {name: 'root', type: '{id, title, children?}', defaultValue: 'bắt buộc', description: 'Nút gốc và các nút con lồng nhau.'},
      {name: 'title, caption', type: 'string, ReactNode', defaultValue: 'tùy chọn', description: 'Đầu đề và chú thích của hình.'},
      {name: 'delayFrames, staggerFrames, animate', type: 'number, number, boolean', defaultValue: '0, 8, true', description: 'Nhịp vào theo khung hình.'},
    ],
  },
  {
    id: 'primitives-matrix-quadrant',
    order: 665,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoMatrixQuadrant2x2',
    filePath: 'src/lib/primitives/diagrams/VideoMatrixQuadrant2x2.tsx',
    summary: 'Ma trận bốn ô theo hai trục.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.MatrixQuadrant2x2Demo),
    usageCode: `import {VideoMatrixQuadrant2x2} from '@lib/primitives';

export const Example = () => (
  <VideoMatrixQuadrant2x2 quadrants={[{title: 'A'}, {title: 'B', emphasis: true}, {title: 'C'}, {title: 'D'}]} />
);`,
    props: [
      {name: 'quadrants', type: '[ô, ô, ô, ô]', defaultValue: 'bắt buộc', description: 'Trên trái, trên phải, dưới trái, dưới phải.'},
      {name: 'xAxisLabel, yAxisLabel', type: 'string', defaultValue: 'tùy chọn', description: 'Tên hai trục.'},
      {name: 'title, caption', type: 'string, ReactNode', defaultValue: 'tùy chọn', description: 'Đầu đề và chú thích của hình.'},
      {name: 'delayFrames, staggerFrames, animate', type: 'number, number, boolean', defaultValue: '0, 8, true', description: 'Nhịp vào theo khung hình.'},
    ],
  },
  {
    id: 'primitives-venn-overlap',
    order: 666,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoVennOverlapDiagram',
    filePath: 'src/lib/primitives/diagrams/VideoVennOverlapDiagram.tsx',
    summary: 'Hai hoặc ba tập giao nhau, chữ của mỗi tập nằm ở phần riêng.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.VennOverlapDiagramDemo),
    usageCode: `import {VideoVennOverlapDiagram} from '@lib/primitives';

export const Example = () => (
  <VideoVennOverlapDiagram sets={[{title: 'Tập A'}, {title: 'Tập B'}]} intersectionLabel="$A \\cap B$" />
);`,
    props: [
      {name: 'sets', type: '2 hoặc 3 tập {title, detail?, items?}', defaultValue: 'bắt buộc', description: 'Các tập.'},
      {name: 'intersectionLabel', type: 'string', defaultValue: 'tùy chọn', description: 'Nhãn phần giao.'},
      {name: 'width, height', type: 'number', defaultValue: 'theo khung', description: 'Kích thước hình.'},
      {name: 'title, caption', type: 'string, ReactNode', defaultValue: 'tùy chọn', description: 'Đầu đề và chú thích của hình.'},
      {name: 'delayFrames, staggerFrames, animate', type: 'number, number, boolean', defaultValue: '0, 8, true', description: 'Nhịp vào theo khung hình.'},
    ],
  },
  {
    id: 'primitives-connector-annotation',
    order: 667,
    libraryId: 'primitives',
    libraryLabel: 'Primitives (Nội dung & Hiệu ứng)',
    packageName: '@lib/primitives',
    name: 'VideoConnectorAnnotation',
    filePath: 'src/lib/primitives/diagrams/VideoConnectorAnnotation.tsx',
    summary: 'Đường gấp khúc từ một điểm tới nhãn, vẽ dần.',
    durationInFrames: 120,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => demos().then((m) => m.ConnectorAnnotationDemo),
    usageCode: `import {VideoConnectorAnnotation} from '@lib/primitives';

export const Example = () => (
  <VideoConnectorAnnotation from={{x: 120, y: 210}} to={{x: 340, y: 70}} title="Cực đại" />
);`,
    props: [
      {name: 'from, to', type: '{x, y}', defaultValue: 'bắt buộc', description: 'Điểm được chỉ và chỗ đặt nhãn.'},
      {name: 'title', type: 'string', defaultValue: 'tùy chọn', description: 'Nhãn.'},
      {name: 'tone', type: '\'neutral\' | \'info\' | \'success\' | \'warning\' | \'danger\'', defaultValue: 'màu nhấn', description: 'Sắc thái của đường.'},
      {name: 'width, height', type: 'number', defaultValue: '480, 240', description: 'Hệ tọa độ của hai điểm.'},
      {name: 'delayFrames, staggerFrames, animate', type: 'number, number, boolean', defaultValue: '0, 8, true', description: 'Nhịp vào theo khung hình.'},
    ],
  },
];
