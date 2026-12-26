import type {RawShowcaseItem} from '../../types';

export const EXAMPLES_FASTGEO_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'example-simson-line',
    order: 2310,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'SimsonLine',
  filePath: 'examples/videos/FastGeo_01_DuongSimson_createTheoremLine.tsx',
  summary:
      'Định lý đường thẳng Simson: kết hợp fastgeo-ver-2 (circumcircle, createTheoremLine, isCollinear) với GeometryCanvas và AlgStepDerivation.',
  durationInFrames: 240,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastGeo_01_DuongSimson_createTheoremLine').then((m) => m.SimsonLine),
  customBackendHelpers: [
      {
        name: 'getSegmentExtension(proj, end1, end2)',
  purpose: 'Xác định đoạn nối dài [closer, proj] từ đầu mút gần nhất tới hình chiếu khi hình chiếu rơi ra ngoài đoạn [end1, end2].',
  reasonNotInFast: 'fastgeo có isPointOnSegment và computeDistance nhưng chưa có helper dựng trực tiếp đoạn nối dài nét đứt tới hình chiếu ngoài đoạn.',
  },
  ],
  usageCode: `import {Sequence} from 'remotion';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  SplitFrame,
} from '@lib/general';
import {
  VideoTitleCard,
} from '@lib/primitives';
import {GeometryCanvas,
  GeoCircle,
  GeoPolygon,
  GeoSegment,
  GeoLine,
  GeoPoint,
  AlgStepDerivation} from '@lib/math';
import {createPoint,
  createSpecialCircle,
  createTheoremLine,
  createTriangle,
  isCollinear} from 'fastgeo';

// 1) Dựng △ABC và đường tròn ngoại tiếp (O) bằng fastgeo
// 2) Điểm P trượt trên (O),
  hạ hình chiếu D,
  E,
  F xuống BC,
  CA,
  AB
// 3) Vẽ đường thẳng Simson qua D,
  E,
  F và kiểm chứng isCollinear(D,
  E,
  F)`,
  scenes: [
      {label: '1. Tiêu đề',
  frame: 25},
  {label: '2. Dựng hình & Đường thẳng Simson',
  frame: 130},
  {label: '3. Điểm P trượt trên (O)',
  frame: 205},
  ],
  props: [
      {name: 'durationInFrames',
  type: '240',
  defaultValue: '8s @ 30fps',
  description: 'Registered in src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Full HD Remotion composition target.'},
  ],
  },
  {
    id: 'example-euler-line',
    order: 2320,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'EulerLine',
  filePath: 'examples/videos/FastGeo_02_DuongEuler_createTheoremLine.tsx',
  summary:
      'Đường thẳng Euler: dùng fastgeo (circumcircle, nine-point circle, centroid, orthocenter, createTheoremLine) kết hợp GeometryCanvas và AlgStepDerivation.',
  durationInFrames: 240,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastGeo_02_DuongEuler_createTheoremLine').then((m) => m.EulerLine),
  usageCode: `import {Sequence} from 'remotion';
import {
  VideoStageLayout,
} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {GeometryCanvas, GeoCircle, GeoPolygon, GeoSegment, GeoLine, GeoPoint, AlgStepDerivation} from '@lib/math';
import {createPoint, createTriangle, createSpecialCircle, createTriangleCenter, createTheoremLine, computeDistance, isCollinear} from 'fastgeo';

// 1) Dựng △ABC, đường tròn ngoại tiếp (O), đường tròn 9 điểm (N9)
// 2) Lấy O, G, N9, H bằng createTriangleCenter & dựng đường Euler bằng createTheoremLine('euler', ...)
// 3) Kiểm chứng isCollinear(O, G, N9, H) và tỉ số bất biến GH / OG = 2`,
    scenes: [
      {label: '1. Tiêu đề', frame: 25},
      {label: '2. Các tâm & Đường thẳng Euler', frame: 130},
      {label: '3. Đỉnh C di chuyển & Tỉ số GH/OG=2', frame: 205},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-miquel-point',
    order: 2330,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'MiquelPoint',
    filePath: 'examples/videos/FastGeo_03_DiemMiquel_createMiquelPoint.tsx',
    summary: 'Dựng tứ giác toàn phần, điểm Miquel và bốn đường tròn đồng quy bằng fastgeo-ver-2.',
    durationInFrames: 240,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_03_DiemMiquel_createMiquelPoint').then((m) => m.MiquelPoint),
    usageCode: `import {createMiquelPoint} from 'fastgeo';

// Tạo bốn đường thẳng AB, BC, CD, DA bằng createLine.
const M = createMiquelPoint('M', lineAB, lineBC, lineCD, lineDA);
// Composition MiquelPoint minh họa phép dựng và kiểm chứng đồng viên.`,
    scenes: [
      {label: '1. Tiêu đề', frame: 25},
      {label: '2. Bốn đường tròn & điểm Miquel', frame: 150},
      {label: '3. Kiểm chứng đồng viên', frame: 210},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Đăng ký trong src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Kích thước composition Remotion.'},
    ],
  },
  {
    id: 'example-imo-2025-geometry',
    order: 2340,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'IMO2025Geometry',
    filePath: 'examples/videos/FastGeo_05_IMO2025_Bai2_isTangent.tsx',
    summary: 'Mô hình bài hình học IMO 2025, Bài 2: dựng bằng fastgeo-ver-2 và truyền trực tiếp point, line, circle entities vào component tương thích.',
    durationInFrames: 300,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_05_IMO2025_Bai2_isTangent').then((m) => m.IMO2025Geometry),
    usageCode: `import {createCircleFromPoints, createParallelLine, createPoint, createLine, isTangent} from 'fastgeo';
import {GeometryCanvas, GeoPoint, GeoLine, GeoCircle} from '@lib/math';

// Entity FastGeo được truyền trực tiếp; không cần chuyển sang [x, y].
const H = createPoint('H', 1, 2);
const lineAP = createLine('AP', A, P);
const tangent = createParallelLine('ell', lineAP, H);
const circleBEF = createCircleFromPoints('BEF', B, E, F);
<GeometryCanvas entities={[tangent, circleBEF, H]}>
  <GeoLine line={tangent} />
  <GeoCircle circle={circleBEF} />
  <GeoPoint at={H} label="H" />
</GeometryCanvas>;
isTangent(tangent, circleBEF); // true cho mô hình số minh họa

// Đề chính thức: https://www.imo-official.org/assets/documents/problems/2025/2025_eng.pdf`,
    scenes: [
      {label: '1. Đề bài & cấu hình', frame: 28},
      {label: '2. Dựng P, E, F và trực tâm H', frame: 145},
      {label: '3. Kiểm chứng tiếp tuyến tại T', frame: 250},
    ],
    props: [
      {name: 'durationInFrames', type: '300', defaultValue: '10s @ 30fps', description: 'Đăng ký trong src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Kích thước composition Remotion.'},
      {name: 'numericalModel', type: 'r=2, R=3, MN=3', defaultValue: 'fixed demonstration', description: 'Cấu hình minh họa; tính số không thay cho chứng minh tổng quát.'},
    ],
  },
  {
    id: 'example-imo-2024-geometry',
    order: 2350,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'IMO2024Geometry',
    filePath: 'examples/videos/FastGeo_04_IMO2024_Bai4_isTangent.tsx',
    summary: 'Mô hình IMO 2024, Bài 4: dựng bằng fastgeo-ver-2 và truyền trực tiếp các entity hình học vào component tương thích.',
    durationInFrames: 300,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_04_IMO2024_Bai4_isTangent').then((m) => m.IMO2024Geometry),
    usageCode: `import {createPoint, createLine, createSpecialCircle, computeAngle} from 'fastgeo';
import {GeometryCanvas, GeoPoint, GeoLine, GeoCircle} from '@lib/math';

// Dựng △ABC, tâm I, đường tròn nội tiếp ω và hai tiếp tuyến ∥AB, ∥AC.
// P là giao điểm thứ hai của AI với đường tròn ngoại tiếp; K,L là trung điểm AC,AB.
// Truyền thẳng PointEntity, LineEntity, CircleEntity — không cần toPt2.
const AI = createLine('AI', A, I);
const omega = createSpecialCircle('omega', triangle, 'incircle');
<GeometryCanvas entities={[triangle, AI, omega, X, Y]}>
  <GeoLine line={AI} />
  <GeoCircle circle={omega} />
  <GeoPoint at={I} label="I" />
</GeometryCanvas>;
const sum = computeAngle(K, I, L, {unit: 'deg'}).value
  + computeAngle(Y, P, X, {unit: 'deg'}).value;
// Kiểm tra tiếp xúc và quan sát sum ≈ 180° trên cấu hình minh họa.

// Đề chính thức: https://www.imo-official.org/assets/documents/problems/2024/2024_eng.pdf`,
    scenes: [
      {label: '1. Tam giác & đường tròn nội tiếp', frame: 28},
      {label: '2. Tiếp tuyến và các điểm P, K, L', frame: 145},
      {label: '3. Kiểm tra tổng góc', frame: 250},
    ],
    props: [
      {name: 'durationInFrames', type: '300', defaultValue: '10s @ 30fps', description: 'Đăng ký trong src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Kích thước composition Remotion.'},
      {name: 'numericalModel', type: 'AB=5, AC=√41, BC=8', defaultValue: 'fixed demonstration', description: 'Một cấu hình thỏa điều kiện đề bài; phép tính số không thay cho chứng minh tổng quát.'},
    ],
  },
];
