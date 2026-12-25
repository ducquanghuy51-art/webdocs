import type { DomainVisualProfile } from '../../contracts/domain-visual.js';
import { catalogItemOf, figureUsage } from '../shared/profile-parts.js';
import { describeGeometryCanvas } from './describe.js';
import { MAX_POINTS, geometryCanvasRules, validateGeometryCanvas } from './schema.js';
import type { GeometryCanvasData } from './types.js';

const TYPICAL: GeometryCanvasData = {
  points: [
    { id: 'A', x: 0, y: 0 },
    { id: 'B', x: 4, y: 0 },
    { id: 'C', x: 2, y: 3 },
  ],
  segments: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }, { from: 'C', to: 'A' }],
};

/** Tam giác ABC vuông tại A nội tiếp đường tròn đường kính BC, đường cao AH. */
const EDGE: GeometryCanvasData = {
  points: [
    { id: 'A', x: 1.8, y: 2.4 },
    { id: 'B', x: 0, y: 0 },
    { id: 'C', x: 5, y: 0 },
    { id: 'H', x: 1.8, y: 0 },
    { id: 'O', x: 2.5, y: 0 },
  ],
  segments: [
    { from: 'A', to: 'B', label: '3' },
    { from: 'A', to: 'C', label: '4' },
    { from: 'B', to: 'C' },
    { from: 'A', to: 'H', dashed: true },
  ],
  circles: [{ cx: 2.5, cy: 0, r: 2.5 }],
  polygons: [{ points: ['A', 'B', 'C'] }],
  angles: [
    { from: 'B', at: 'A', to: 'C' },
    { from: 'A', at: 'H', to: 'C' },
    { from: 'A', at: 'B', to: 'C', label: '\\alpha' },
  ],
};

const SHAPES = ['point', 'point-label', 'segment', 'circle', 'polygon'];
const ALL = [...SHAPES, 'segment-label', 'angle', 'angle-label'];

const refDoc = (descriptionVi: string) => ({ descriptionVi, validVi: 'id của một điểm đã khai ở points.', type: 'id điểm', required: true }) as const;

export const geometryCanvasProfile: DomainVisualProfile<GeometryCanvasData> = {
  identity: {
    id: 'GeometryCanvasView',
    nameVi: 'Hình học phẳng',
    subject: 'math',
    topicVi: 'Tam giác, đa giác và đường tròn',
    purposeVi: 'Thấy các quan hệ hình học trên hình dựng đúng tọa độ, đúng tỉ lệ.',
  },
  props: {
    points: {
      descriptionVi: 'Các điểm có tên.',
      validVi: `Tối đa ${MAX_POINTS} điểm ở các vị trí khác nhau. Hình tự co cho vừa khung, giữ tỉ lệ 1:1.`,
      type: 'danh sách điểm',
      required: true,
      fields: {
        id: { descriptionVi: 'Mã của điểm, dùng để nối đoạn.', validVi: 'Chữ không trùng nhau.', type: 'chữ', required: true },
        x: { descriptionVi: 'Hoành độ.', validVi: 'Số hữu hạn.', type: 'số', required: true },
        y: { descriptionVi: 'Tung độ, hướng lên trên.', validVi: 'Số hữu hạn.', type: 'số', required: true },
        label: { descriptionVi: 'Tên ghi trên hình.', validVi: 'Ví dụ "A\'" hoặc "M_1". Bỏ trống thì ghi id.', type: 'công thức', required: false },
      },
    },
    segments: {
      descriptionVi: 'Các đoạn thẳng.',
      validVi: 'Mỗi đoạn nối hai điểm khác nhau.',
      type: 'danh sách đoạn',
      required: false,
      fields: {
        from: refDoc('Đầu thứ nhất.'),
        to: refDoc('Đầu thứ hai.'),
        dashed: { descriptionVi: 'Nét đứt cho đường phụ.', validVi: 'true hoặc false.', type: 'đúng/sai', required: false },
        label: {
          descriptionVi: 'Độ dài hoặc tên đoạn.',
          validVi: 'Ví dụ "3", "\\sqrt{2}", "a". Các độ dài bằng số (kèm mm, cm, dm, m, km hoặc không) phải cùng tỉ lệ với hình; độ dài có tham số như "2a" không được kiểm.',
          type: 'công thức',
          required: false,
        },
      },
    },
    circles: {
      descriptionVi: 'Các đường tròn.',
      validVi: 'Tâm và bán kính theo cùng đơn vị với các điểm.',
      type: 'danh sách đường tròn',
      required: false,
      fields: {
        cx: { descriptionVi: 'Hoành độ tâm.', validVi: 'Số hữu hạn.', type: 'số', required: true },
        cy: { descriptionVi: 'Tung độ tâm.', validVi: 'Số hữu hạn.', type: 'số', required: true },
        r: { descriptionVi: 'Bán kính.', validVi: 'Số dương.', type: 'số', required: true },
      },
    },
    polygons: {
      descriptionVi: 'Các đa giác được tô nền.',
      validVi: 'Mỗi đa giác từ 3 đỉnh.',
      type: 'danh sách đa giác',
      required: false,
      fields: {
        points: { descriptionVi: 'id các đỉnh theo thứ tự vòng quanh.', validVi: '["A", "B", "C"].', type: 'danh sách id điểm', required: true },
      },
    },
    angles: {
      descriptionVi: 'Các góc cần đánh dấu. Góc 90° tự vẽ thành ô vuông.',
      validVi: 'Mỗi góc gồm ba điểm khác nhau.',
      type: 'danh sách góc',
      required: false,
      fields: {
        from: refDoc('Điểm trên cạnh thứ nhất.'),
        at: refDoc('Đỉnh góc.'),
        to: refDoc('Điểm trên cạnh thứ hai.'),
        label: { descriptionVi: 'Tên hoặc số đo góc.', validVi: 'Ví dụ "\\alpha" hoặc "60°"; số đo phải khớp với hình.', type: 'công thức', required: false },
      },
    },
  },
  validate: validateGeometryCanvas,
  rules: geometryCanvasRules,
  compute: { packages: ['fastgeo'], noteVi: 'fastgeo dựng điểm và đường tròn; đưa vào hình bằng adaptGeoSceneToGeometryProps.' },
  samples: {
    typical: TYPICAL,
    edge: EDGE,
    invalid: {
      // Tam giác 3-4-5 nhưng cạnh AC ghi 5.
      input: { ...EDGE, segments: [EDGE.segments![0], { from: 'A', to: 'C', label: '5' }] },
      expectedPaths: ['segments[1].label'],
    },
  },
  reveal: { 0: SHAPES, 25: SHAPES, 75: ALL, 100: ALL },
  describe: describeGeometryCanvas,
  usage: figureUsage('GeometryCanvasView', TYPICAL, 'Tam giác cân ABC đỉnh C'),
};

export const geometryCanvasCatalog = catalogItemOf(geometryCanvasProfile);
