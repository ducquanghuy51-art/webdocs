import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeGraphCanvas } from './describe.js';
import { MAX_EDGES, MAX_NODES, graphCanvasRules, validateGraphCanvas } from './schema.js';
import type { GraphCanvasData } from './types.js';

/** Đường ngắn nhất từ S tới T đi qua M: 2 + 3 < 9. */
const TYPICAL: GraphCanvasData = {
  nodes: [
    { id: 'S', x: 100, y: 120, emphasis: true },
    { id: 'M', x: 260, y: 60, emphasis: true },
    { id: 'T', x: 420, y: 120, emphasis: true },
  ],
  edges: [
    { from: 'S', to: 'M', weight: 2, emphasis: true },
    { from: 'M', to: 'T', weight: 3, emphasis: true },
    { from: 'S', to: 'T', weight: 9 },
  ],
};

/** Mạng có hai cung ngược chiều và một cung phải vòng qua đỉnh nằm giữa. */
const EDGE: GraphCanvasData = {
  nodes: [
    { id: 'A', x: 0, y: 0, label: 'v_1' },
    { id: 'B', x: 2, y: 0, label: 'v_2' },
    { id: 'C', x: 4, y: 0, label: 'v_3' },
    { id: 'D', x: 2, y: 2, label: 'v_4', emphasis: true },
  ],
  edges: [
    { from: 'A', to: 'B', weight: 1.5, directed: true },
    { from: 'B', to: 'C', weight: '-2', directed: true },
    { from: 'A', to: 'C', weight: 12, directed: true },
    { from: 'B', to: 'D', weight: '\\frac{1}{2}', directed: true, emphasis: true },
    { from: 'D', to: 'B', weight: 7, directed: true },
    { from: 'A', to: 'D' },
  ],
};

const PARTS = ['edge', 'edge-weight', 'node', 'node-label'];

const flagDoc = (descriptionVi: string) =>
  ({ descriptionVi, validVi: 'true hoặc false; mặc định false.', type: 'đúng/sai', required: false }) as const;

export const graphCanvasProfile: DomainVisualProfile<GraphCanvasData> = {
  identity: {
    id: 'GraphCanvasView',
    nameVi: 'Đồ thị đỉnh và cạnh',
    subject: 'math',
    topicVi: 'Lý thuyết đồ thị, đường đi ngắn nhất',
    purposeVi: 'Thấy các đỉnh nối với nhau ra sao, trọng số từng cạnh và đường đi đang xét.',
  },
  props: {
    nodes: {
      descriptionVi: 'Các đỉnh.',
      validVi: `Từ 1 đến ${MAX_NODES} đỉnh. Hình tự co cho vừa khung.`,
      type: 'danh sách đỉnh',
      required: true,
      fields: {
        id: { descriptionVi: 'Mã của đỉnh, dùng để nối cạnh.', validVi: 'Chữ không trùng nhau.', type: 'chữ', required: true },
        x: { descriptionVi: 'Vị trí ngang.', validVi: 'Số hữu hạn, đơn vị tùy ý.', type: 'số', required: true },
        y: { descriptionVi: 'Vị trí dọc, hướng xuống dưới.', validVi: 'Số hữu hạn, cùng đơn vị với x.', type: 'số', required: true },
        label: { descriptionVi: 'Tên ghi trong đỉnh.', validVi: 'Tên ngắn như "A" hoặc "v_1". Bỏ trống thì ghi id.', type: 'công thức', required: false },
        emphasis: flagDoc('Tô đậm đỉnh, ví dụ đỉnh trên đường đi ngắn nhất.'),
      },
    },
    edges: {
      descriptionVi: 'Các cạnh.',
      validVi: `Tối đa ${MAX_EDGES} cạnh; danh sách rỗng khi chỉ có đỉnh. Hai cung ngược chiều được vẽ cong về hai phía.`,
      type: 'danh sách cạnh',
      required: true,
      fields: {
        from: { descriptionVi: 'Đỉnh đầu.', validVi: 'id của một đỉnh.', type: 'id đỉnh', required: true },
        to: { descriptionVi: 'Đỉnh cuối.', validVi: 'id của một đỉnh khác.', type: 'id đỉnh', required: true },
        weight: { descriptionVi: 'Trọng số.', validVi: 'Số, hoặc công thức như "\\frac{1}{2}".', type: 'số hoặc công thức', required: false },
        directed: flagDoc('Có mũi tên từ from tới to.'),
        emphasis: flagDoc('Vẽ đậm cạnh.'),
      },
    },
  },
  validate: validateGraphCanvas,
  rules: graphCanvasRules,
  compute: { packages: ['fastgraph'], noteVi: 'fastgraph tìm đường đi ngắn nhất, cây khung; kết quả đánh dấu bằng emphasis.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      input: { ...TYPICAL, edges: [...TYPICAL.edges, { from: 'T', to: 'X', weight: 1 }] },
      expectedPaths: ['edges[3].to'],
    },
  },
  // Cạnh hiện mờ từ đầu rồi rõ dần theo tiến trình.
  reveal: { 0: PARTS, 25: PARTS, 75: PARTS, 100: PARTS },
  describe: describeGraphCanvas,
  usage: figureUsage('GraphCanvasView', TYPICAL, 'Đường đi ngắn nhất từ S tới T qua M'),
};

export const graphCanvasCatalog = catalogItemOf(graphCanvasProfile);
