import type {RawShowcaseItem} from '../../types';

export const EXAMPLES_THCS_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'example-thcs-triangle-quad',
    order: 2360,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsTriangleQuadrilateral',
    filePath: 'examples/videos/FastGeo_THCS_01_TamGiacTuGiac_createTriangle.tsx',
    summary:
      'Hình học THCS · 1.1 Tam giác & Tứ giác: minh họa định lý Pythagore, hệ thức lượng trong tam giác vuông, đường trung bình và tính chất đường phân giác hoàn toàn bằng fastgeo.',
    durationInFrames: 220,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_01_TamGiacTuGiac_createTriangle').then((m) => m.ThcsTriangleQuadrilateral),
    usageCode: `import {createPoint, createTriangle, projectPointOnLine, createMidpoint, createAngleBisectorFoot, computeDistance} from 'fastgeo';
import {GeometryCanvas, GeoPolygon, GeoSegment, GeoAngle, GeoPoint} from '@lib/math';

const H = projectPointOnLine('H', A, lineBC);
const M = createMidpoint('M', B, C);
const N = createMidpoint('N', A, C);
const D = createAngleBisectorFoot('D', B, A, C);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 25},
      {label: '2. Pythagore & Hệ thức lượng', frame: 100},
      {label: '3. Đường trung bình & Phân giác', frame: 185},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-circle',
    order: 2370,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsCircleTheorems',
    filePath: 'examples/videos/FastGeo_THCS_02_DuongTron_rotate.tsx',
    summary:
      'Hình học THCS · 1.2 Đường tròn: minh họa góc ở tâm & góc nội tiếp (C trượt trên cung), hai tiếp tuyến cắt nhau, tứ giác nội tiếp PAOB và hệ thức tiếp tuyến – cát tuyến PA² = PD·PE.',
    durationInFrames: 230,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_02_DuongTron_rotate').then((m) => m.ThcsCircleTheorems),
    usageCode: `import {createCircle, createPerpendicularLine, intersectLines, intersectLineCircle, computeAngle, computeDistance} from 'fastgeo';
import {GeometryCanvas, GeoCircle, GeoSegment, GeoAngle, GeoPoint} from '@lib/math';

const P = intersectLines('P', tanA, tanB);
const [D, E] = intersectLineCircle(secantLine, circle);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 25},
      {label: '2. Góc nội tiếp & Tiếp tuyến', frame: 110},
      {label: '3. C trượt & Hệ thức cát tuyến', frame: 190},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-angle-sum',
    order: 2380,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsTriangleAngleSum',
    filePath: 'examples/videos/FastGeo_THCS_01a_TongBaGocTamGiac_createTriangle.tsx',
    summary:
      'Hình học THCS · 1.1 Tổng ba góc trong tam giác: minh họa tổng 3 góc bằng 180° và góc ngoài bằng tổng 2 góc trong không kề bằng fastgeo.',
    durationInFrames: 220,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_01a_TongBaGocTamGiac_createTriangle').then((m) => m.ThcsTriangleAngleSum),
    usageCode: `import {createParallelLine, computeAngle} from 'fastgeo';
const parallelC = createParallelLine('dC', lineAB, C);
const sum = computeAngle(B, A, C, {unit: 'deg'}).value! + ...;`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Đường thẳng song song & Tổng 180°', frame: 95},
      {label: '3. Góc ngoài tam giác', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-thales',
    order: 2390,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsThalesTheorem',
    filePath: 'examples/videos/FastGeo_THCS_01b_DinhLyThales_createTriangle.tsx',
    summary:
      'Hình học THCS · 1.1 Định lý Thales: minh họa Thales thuận, đảo và hệ quả khi DE // BC trượt dọc theo hai cạnh tam giác bằng fastgeo.',
    durationInFrames: 220,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_01b_DinhLyThales_createTriangle').then((m) => m.ThcsThalesTheorem),
    usageCode: `import {createDivideSegment, isParallel, computeDistance} from 'fastgeo';
const D = createDivideSegment('D', A, B, ratio);
const E = createDivideSegment('E', A, C, ratio);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Định lý Thales & Tỉ lệ', frame: 95},
      {label: '3. Hệ quả Thales', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-four-centers',
    order: 2400,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsFourCenters',
    filePath: 'examples/videos/FastGeo_THCS_01c_BonDuongDongQuy_createSpecialCircle.tsx',
    summary:
      'Hình học THCS · 1.1 Bốn đường đồng quy cơ bản: Trọng tâm G, Trực tâm H, Tâm ngoại tiếp O và Tâm nội tiếp I trong tam giác bằng fastgeo.',
    durationInFrames: 240,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_01c_BonDuongDongQuy_createSpecialCircle').then((m) => m.ThcsFourCenters),
    usageCode: `import {createTriangleCenter, createSpecialCircle} from 'fastgeo';
const G = createTriangleCenter('G', triangle, 'centroid');
const H = createTriangleCenter('H', triangle, 'orthocenter');`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Trọng tâm G & Trực tâm H', frame: 100},
      {label: '3. Ngoại tiếp (O) & Nội tiếp (I)', frame: 185},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-triangle-inequality',
    order: 2410,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsTriangleInequality',
    filePath: 'examples/videos/FastGeo_THCS_01d_BatDangThucTamGiac_rotate.tsx',
    summary:
      'Hình học THCS · 1.1 Bất đẳng thức tam giác: minh họa |b - c| < a < b + c khi đỉnh A di chuyển trên (B; c) bằng fastgeo.',
    durationInFrames: 220,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_01d_BatDangThucTamGiac_rotate').then((m) => m.ThcsTriangleInequality),
    usageCode: `import {createCircle, rotate, computeDistance} from 'fastgeo';
const A = rotate(createPoint('A0', B.x + c, B.y), rad, B);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Quan hệ a < b + c', frame: 100},
      {label: '3. |b - c| < a < b + c', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-similar-triangles',
    order: 2420,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsSimilarTriangles',
    filePath: 'examples/videos/FastGeo_THCS_01e_TamGiacDongDang_homothety.tsx',
    summary:
      'Hình học THCS · 1.1 Tam giác đồng dạng: dựng tam giác đồng dạng qua phép vị tự homothety và kiểm chứng tỉ số diện tích bằng k² với computePolygonArea.',
    durationInFrames: 220,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_01e_TamGiacDongDang_homothety').then((m) => m.ThcsSimilarTriangles),
    usageCode: `import {homothety, computePolygonArea} from 'fastgeo';
const A1 = homothety(A, scaleK, O);
const areaRatio = computePolygonArea([A1, B1, C1]).value! / areaABC;`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Tỉ số cạnh k', frame: 100},
      {label: '3. Tỉ số diện tích k²', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-diameter-chord',
    order: 2430,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsDiameterChord',
    filePath: 'examples/videos/FastGeo_THCS_02a_DuongKinhDayCung_intersectLineCircle.tsx',
    summary:
      'Hình học THCS · 1.2 Đường kính & Dây cung: minh họa đường kính vuông góc dây cung đi qua trung điểm dây và hệ thức OH² + HA² = R² bằng fastgeo.',
    durationInFrames: 220,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_02a_DuongKinhDayCung_intersectLineCircle').then((m) => m.ThcsDiameterChord),
    usageCode: `import {createCircle, projectPointOnLine, computeDistance} from 'fastgeo';
const H = projectPointOnLine('H', O, chordLine);
const ha = computeDistance(H, A).value ?? 0;`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Đường kính ⊥ Dây cung', frame: 95},
      {label: '3. Dây trượt & OH² + HA² = R²', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-tangent-chord-angle',
    order: 2440,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsTangentChordAngle',
    filePath: 'examples/videos/FastGeo_THCS_02b_GocTiepTuyenDayCung_rotate.tsx',
    summary:
      'Hình học THCS · 1.2 Góc tạo bởi tia tiếp tuyến & dây cung: kiểm chứng ∠BAx = ∠ACB khi cùng chắn cung AB bằng fastgeo.',
    durationInFrames: 220,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_02b_GocTiepTuyenDayCung_rotate').then((m) => m.ThcsTangentChordAngle),
    usageCode: `import {createCircle, rotate, computeAngle} from 'fastgeo';
const angBAx = computeAngle(B, A, xPt, {unit: 'deg'}).value;
const angACB = computeAngle(A, C, B, {unit: 'deg'}).value;`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Tia tiếp tuyến & Dây cung', frame: 95},
      {label: '3. Điểm C trượt trên cung', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '220', defaultValue: '7.3s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-interior-exterior-angles',
    order: 2450,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsInteriorExteriorAngles',
    filePath: 'examples/videos/FastGeo_THCS_02c_GocTrongNgoaiDuongTron_rotate.tsx',
    summary:
      'Hình học THCS · 1.2 Góc có đỉnh bên trong & bên ngoài đường tròn: kiểm chứng nửa tổng và nửa hiệu số đo hai cung bị chắn bằng fastgeo.',
    durationInFrames: 230,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_02c_GocTrongNgoaiDuongTron_rotate').then((m) => m.ThcsInteriorExteriorAngles),
    usageCode: `import {intersectLines, computeAngle} from 'fastgeo';
const I = intersectLines('I', lineAC, lineBD);
const E = intersectLines('E', lineAB, lineDC);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Góc đỉnh bên trong (I)', frame: 85},
      {label: '3. Góc đỉnh bên ngoài (E)', frame: 165},
    ],
    props: [
      {name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-right-triangle-metrics',
    order: 2460,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsRightTriangleMetrics',
    filePath: 'examples/videos/FastGeo_THCS_01f_HeThucLuongTamGiacVuong_createTriangle.tsx',
    summary:
      'Hình học THCS · 1.1 Hệ thức lượng trong tam giác vuông: minh họa đủ 4 hệ thức AB²=BC·BH, AH²=BH·CH, AB·AC=BC·AH và 1/AH² = 1/AB² + 1/AC² bằng fastgeo.',
    durationInFrames: 240,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_01f_HeThucLuongTamGiacVuong_createTriangle').then((m) => m.ThcsRightTriangleMetrics),
    usageCode: `import {projectPointOnLine, computeDistance} from 'fastgeo';
const H = projectPointOnLine('H', A, lineBC);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Hệ thức cạnh & đường cao', frame: 95},
      {label: '3. Nghịch đảo bình phương', frame: 180},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-midsegment',
    order: 2470,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsMidsegment',
    filePath: 'examples/videos/FastGeo_THCS_01g_DuongTrungBinh_createLine.tsx',
    summary:
      'Hình học THCS · 1.1 Tính chất đường trung bình: minh họa đồng thời đường trung bình tam giác và đường trung bình hình thang MN = (AB+CD)/2 bằng fastgeo.',
    durationInFrames: 230,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_01g_DuongTrungBinh_createLine').then((m) => m.ThcsMidsegment),
    usageCode: `import {createMidpoint, isParallel, computeDistance} from 'fastgeo';
const M = createMidpoint('M', A, D);
const N = createMidpoint('N', B, C);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Đường trung bình tam giác', frame: 90},
      {label: '3. Đường trung bình hình thang', frame: 165},
    ],
    props: [
      {name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-angle-bisector',
    order: 2480,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsAngleBisector',
    filePath: 'examples/videos/FastGeo_THCS_01h_DuongPhanGiac_intersectLines.tsx',
    summary:
      'Hình học THCS · 1.1 Tính chất đường phân giác: minh họa cả phân giác trong AD và phân giác ngoài AE cùng tính chất vuông góc AD ⊥ AE bằng fastgeo.',
    durationInFrames: 230,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_01h_DuongPhanGiac_intersectLines').then((m) => m.ThcsAngleBisector),
    usageCode: `import {createAngleBisectorFoot, createPerpendicularLine, intersectLines} from 'fastgeo';
const D = createAngleBisectorFoot('D', B, A, C);
const E = intersectLines('E', createPerpendicularLine('AE', lineAD, A), lineBC);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Phân giác trong & ngoài', frame: 100},
      {label: '3. Kiểm chứng AD ⊥ AE', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-two-tangents',
    order: 2490,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsTwoTangents',
    filePath: 'examples/videos/FastGeo_THCS_02d_HaiTiepTuyenCatNhau_intersectLines.tsx',
    summary:
      'Hình học THCS · 1.2 Tính chất hai tiếp tuyến cắt nhau: kiểm chứng PA = PB, PO là phân giác ∠APB và OP là phân giác ∠AOB bằng fastgeo.',
    durationInFrames: 230,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_02d_HaiTiepTuyenCatNhau_intersectLines').then((m) => m.ThcsTwoTangents),
    usageCode: `import {createPerpendicularLine, intersectLines, computeAngle} from 'fastgeo';
const P = intersectLines('P', tanA, tanB);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. PA = PB & Phân giác ∠APB', frame: 100},
      {label: '3. Phân giác ∠AOB', frame: 170},
    ],
    props: [
      {name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-cyclic-quad',
    order: 2500,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsCyclicQuadrilateral',
    filePath: 'examples/videos/FastGeo_THCS_02e_TuGiacNoiTiep_rotate.tsx',
    summary:
      'Hình học THCS · 1.2 Tứ giác nội tiếp: minh họa cả hai dấu hiệu nhận biết (∠A + ∠C = 180° và ∠ADB = ∠ACB cùng nhìn cạnh AB) bằng fastgeo.',
    durationInFrames: 230,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_02e_TuGiacNoiTiep_rotate').then((m) => m.ThcsCyclicQuadrilateral),
    usageCode: `import {createCircle, rotate, computeAngle} from 'fastgeo';
const sumAC = computeAngle(D, A, B, {unit: 'deg'}).value! + computeAngle(B, C, D, {unit: 'deg'}).value!;`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Tổng hai góc đối 180°', frame: 95},
      {label: '3. Hai đỉnh kề cùng nhìn AB', frame: 165},
    ],
    props: [
      {name: 'durationInFrames', type: '230', defaultValue: '7.7s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-thcs-secant-tangent',
    order: 2510,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'ThcsSecantTangentPower',
    filePath: 'examples/videos/FastGeo_THCS_02f_CatTuyenTiepTuyen_rotate.tsx',
    summary:
      'Hình học THCS · 1.2 Hệ thức cát tuyến & tiếp tuyến: minh họa cả hai dây cắt nhau PA·PB = PC·PD và tiếp tuyến – cát tuyến QT² = QE·QF bằng fastgeo.',
    durationInFrames: 240,
    fps: 30,
    width: 1920,
    height: 1080,
    supportsMultiAspect: true,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_THCS_02f_CatTuyenTiepTuyen_rotate').then((m) => m.ThcsSecantTangentPower),
    usageCode: `import {intersectLines, intersectLineCircle, computeDistance} from 'fastgeo';
const P = intersectLines('P', lineAB, lineCD);`,
    scenes: [
      {label: '1. Tiêu đề', frame: 20},
      {label: '2. Hai dây cắt nhau PA·PB = PC·PD', frame: 95},
      {label: '3. Tiếp tuyến & Cát tuyến QT² = QE·QF', frame: 175},
    ],
    props: [
      {name: 'durationInFrames', type: '240', defaultValue: '8s @ 30fps', description: 'Registered in src/Root.tsx.'},
      {name: 'resolution', type: '1920×1080', defaultValue: '16:9', description: 'Full HD Remotion composition target.'},
    ],
  },
  {
    id: 'example-vertical-pythagore-shorts',
    order: 3130,
    libraryId: 'examples',
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'VerticalPythagoreShorts',
    filePath: 'examples/videos/FastGeo_Vertical_01_PythagoreShorts_createTriangle.tsx',
    summary: 'Ví dụ dọc 9:16 (1080×1920) cho TikTok / YouTube Shorts / Facebook Reels dùng VideoVerticalShortStage + SplitFrame + fastgeo.',
    durationInFrames: 180,
    fps: 30,
    width: 1080,
    height: 1920,
    supportsMultiAspect: false,
    loadDemo: () => import('../../../../../examples/videos/FastGeo_Vertical_01_PythagoreShorts_createTriangle').then((m) => m.VerticalPythagoreShorts),
    usageCode: `<VideoVerticalShortStage platform="tiktok-9x16" hookBanner="Định lý Pythagore trong 6 giây">\n  <SplitFrame direction="column" primary={<GeometryCanvas ... />} secondary={<AlgStepDerivation ... />} />\n</VideoVerticalShortStage>`,
    scenes: [{label: '1. Hook & Tiêu đề', frame: 20}, {label: '2. Pythagore 3-4-5 dọc', frame: 100}],
    props: [{name: 'resolution', type: '1080×1920', defaultValue: '9:16', description: 'Vertical short-video Remotion composition.'}],
  },
];
