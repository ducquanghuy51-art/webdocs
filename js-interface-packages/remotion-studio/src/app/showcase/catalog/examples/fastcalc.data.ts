import type {RawShowcaseItem} from '../../types';

export const EXAMPLES_FASTCALC_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'example-calculus-fastcalc',
    order: 2170,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'CalculusFastCalc',
  filePath: 'examples/videos/FastCalc_01_DaoHamTichPhan_computeDerivative.tsx',
  summary: 'Minh họa đạo hàm tại một điểm và tích phân xác định của f(x)=x², tính bằng fastcalc-ver-2.',
  durationInFrames: 300,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_01_DaoHamTichPhan_computeDerivative').then((m) => m.CalculusFastCalc),
  usageCode: `import {computeAntiderivative,
  computeDerivative,
  computeIntegral,
  createFunction} from 'fastcalc';

const f = createFunction('x^2');
const derivative = computeDerivative(f,
  {at: 1});
const antiderivative = computeAntiderivative(f);
const integral = computeIntegral(f,
  {range: [0,
  2],
  steps: 400});

// f'(1) = 2; F(x) = x^3/3; integral from 0 to 2 = 8/3.
// fastcalc evaluates the definite integral numerically with composite Simpson.`,
  scenes: [
      {label: '1. Đạo hàm và tiếp tuyến',
  frame: 110},
  {label: '2. Tích phân và diện tích',
  frame: 220},
  ],
  props: [
      {name: 'durationInFrames',
  type: '300',
  defaultValue: '10s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  {name: 'function',
  type: 'f(x)=x²',
  defaultValue: 'fixed demonstration',
  description: 'Đạo hàm tại x=1 và tích phân xác định trên [0, 2].'},
  ],
  },
  {
    id: 'example-rational-survey-fastcalc',
    order: 2180,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'RationalSurveyFastCalc',
  filePath: 'examples/videos/FastCalc_02_KhaoSatHamSo_buildVariationModel.tsx',
  summary: 'Khảo sát hàm phân thức hữu tỉ với buildVariationModel, computeAsymptotes và Auto Bounding Box.',
  durationInFrames: 300,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_02_KhaoSatHamSo_buildVariationModel').then((m) => m.RationalSurveyFastCalc),
  usageCode: `import {buildVariationModel,
  computeAsymptotes,
  createFunction} from 'fastcalc';

const f = createFunction('(x^2 + 1) / (x - 1)');
const asym = computeAsymptotes(f,
  {range: [-3,
  5]});
const model = buildVariationModel(f,
  [-3,
  5]);`,
  scenes: [
      {label: '1. Đồ thị & Tiệm cận',
  frame: 95},
  {label: '2. Bảng biến thiên SGK',
  frame: 200},
  ],
  props: [
      {name: 'durationInFrames',
  type: '300',
  defaultValue: '10s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-fourier-fastcalc',
    order: 2190,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'FourierFastCalc',
  filePath: 'examples/videos/FastCalc_03_ChuoiFourier_computeFourierSeries.tsx',
  summary: 'Xấp xỉ chuỗi Fourier bậc 3 và bậc 8 cho f(x)=x trên [-π, π] bằng computeFourierSeries.',
  durationInFrames: 300,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_03_ChuoiFourier_computeFourierSeries').then((m) => m.FourierFastCalc),
  usageCode: `import {computeFourierSeries} from 'fastcalc';

const s8 = computeFourierSeries((x) => x,
  {range: [-Math.PI,
  Math.PI],
  harmonics: 8});`,
  scenes: [
      {label: '1. Tổng riêng S_3(x)',
  frame: 100},
  {label: '2. Tổng riêng S_8(x)',
  frame: 200},
  ],
  props: [
      {name: 'durationInFrames',
  type: '300',
  defaultValue: '10s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-variation-poly-fastcalc',
    order: 2200,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'VariationTablePolyFastCalc',
  filePath: 'examples/videos/FastCalc_04_BangBienThienDaThuc_buildVariationModel.tsx',
  summary: 'Bảng biến thiên hàm đa thức bậc 3 (2 cực trị) và bậc 4 trùng phương (3 cực trị) dùng buildVariationModel.',
  durationInFrames: 240,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_04_BangBienThienDaThuc_buildVariationModel').then((m) => m.VariationTablePolyFastCalc),
  usageCode: `import {buildVariationModel,
  createFunction} from 'fastcalc';
import {fromFastCalcVariation} from '../../lib/compute';

const f = createFunction('x^4 - 2*x^2');
const ui = fromFastCalcVariation(buildVariationModel(f,
  [-2.5,
  2.5]));`,
  scenes: [
      {label: '1. Hàm bậc 3',
  frame: 85},
  {label: '2. Hàm bậc 4 trùng phương',
  frame: 170},
  ],
  props: [
      {name: 'durationInFrames',
  type: '240',
  defaultValue: '8s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-variation-rational-fastcalc',
    order: 2210,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'VariationTableRationalFastCalc',
  filePath: 'examples/videos/FastCalc_05_BangBienThienPhanThuc_buildVariationModel.tsx',
  summary: 'Bảng biến thiên hàm phân thức 1 và 2 tiệm cận đứng với vạch đôi || và giới hạn trái/phải.',
  durationInFrames: 240,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_05_BangBienThienPhanThuc_buildVariationModel').then((m) => m.VariationTableRationalFastCalc),
  usageCode: `<CalcVariationTable nodes={[{x: '1',
  derivativeMark: 'double-bar',
  yDoubleBar: true,
  yLeft: '-\\\\infty',
  yRight: '+\\\\infty'}]} intervals={...} />`,
  scenes: [
      {label: '1. Phân thức 1/1',
  frame: 85},
  {label: '2. Phân thức 2 TCĐ',
  frame: 170},
  ],
  props: [
      {name: 'durationInFrames',
  type: '240',
  defaultValue: '8s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-variation-radical-log-fastcalc',
    order: 2220,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'VariationTableRadicalLogFastCalc',
  filePath: 'examples/videos/FastCalc_06_BangBienThienCanThucLog_VariationTable.tsx',
  summary: 'Bảng biến thiên hàm chứa căn thức có miền cấm (shadeForbidden) và hàm lôgarit x ln(x).',
  durationInFrames: 240,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_06_BangBienThienCanThucLog_VariationTable').then((m) => m.VariationTableRadicalLogFastCalc),
  usageCode: `import {computeDomain} from 'fastcalc';

const domainInfo = computeDomain('sqrt(x^2 - 4)');`,
  scenes: [
      {label: '1. Căn thức & miền cấm',
  frame: 85},
  {label: '2. Hàm x ln(x)',
  frame: 170},
  ],
  props: [
      {name: 'durationInFrames',
  type: '240',
  defaultValue: '8s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-sign-quadratic-fastcalc',
    order: 2230,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'SignTableQuadraticFastCalc',
  filePath: 'examples/videos/FastCalc_07_BangXetDauTamThuc_buildSignTable.tsx',
  summary: 'Bảng xét dấu tam thức bậc hai nghiệm vô tỷ (solveEquation) và tự động từ buildSignTable.',
  durationInFrames: 220,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_07_BangXetDauTamThuc_buildSignTable').then((m) => m.SignTableQuadraticFastCalc),
  usageCode: `import {buildSignTable,
  createFunction} from 'fastcalc';
import {fromFastCalcSignTable} from '../../lib/compute';

const table = fromFastCalcSignTable(buildSignTable(createFunction('x^2 - 4*x + 3'),
  [-2,
  6]));`,
  scenes: [
      {label: '1. Nghiệm vô tỷ',
  frame: 80},
  {label: '2. buildSignTable',
  frame: 155},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-sign-rational-fastcalc',
    order: 2240,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'SignTableRationalFastCalc',
  filePath: 'examples/videos/FastCalc_08_BangXetDauTichThuong_SignTable.tsx',
  summary: 'Bảng xét dấu tích – thương nhiều nhân tử với nghiệm phân số (5/2) và vạch đôi ||.',
  durationInFrames: 220,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_08_BangXetDauTichThuong_SignTable').then((m) => m.SignTableRationalFastCalc),
  usageCode: `<CalcSignTable xValues={['-\\\\infty',
  '-3',
  '-2',
  '1',
  '2',
  '\\\\frac{5}{2}',
  '+\\\\infty']} highlightSigns="+" rows={...} />`,
  scenes: [
      {label: '1. Xét dấu từng nhân tử',
  frame: 95},
  {label: '2. Kết luận tập nghiệm',
  frame: 165},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-sign-radical-fastcalc',
    order: 2250,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'SignTableRadicalFastCalc',
  filePath: 'examples/videos/FastCalc_09_BatPhuongTrinhCanThuc_SignTable.tsx',
  summary: 'Bảng xét dấu bất phương trình chứa căn thức có miền cấm (forbidden) và biên phân số.',
  durationInFrames: 220,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_09_BatPhuongTrinhCanThuc_SignTable').then((m) => m.SignTableRadicalFastCalc),
  usageCode: `import {computeDomain} from 'fastcalc';

const domainInfo = computeDomain('sqrt(4*x^2 - 25)');`,
  scenes: [
      {label: '1. Miền xác định & gạch chéo',
  frame: 95},
  {label: '2. Tập nghiệm',
  frame: 165},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-tangent-at-point-fastcalc',
    order: 2260,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'TangentAtPointFastCalc',
  filePath: 'examples/videos/FastCalc_10_TiepTuyenTaiDiem_solveTangentLines.tsx',
  summary: 'Tiếp tuyến tại một điểm x0 = 2 trên đồ thị bậc ba dùng solveTangentLines và tam giác hệ số góc.',
  durationInFrames: 220,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_10_TiepTuyenTaiDiem_solveTangentLines').then((m) => m.TangentAtPointFastCalc),
  usageCode: `import {createFunction,
  solveTangentLines} from 'fastcalc';

const f = createFunction('x^3 - 3*x + 1');
const res = solveTangentLines(f,
  {at: 2});`,
  scenes: [
      {label: '1. Đồ thị & tiếp điểm',
  frame: 80},
  {label: '2. Tiếp tuyến & hệ số góc',
  frame: 155},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-tangent-slope-fastcalc',
    order: 2270,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'TangentSlopeFastCalc',
  filePath: 'examples/videos/FastCalc_11_TiepTuyenHeSoGoc_solveTangentLines.tsx',
  summary: 'Tìm và vẽ các tiếp tuyến song song đường thẳng d: y = 9x - 1 bằng solveTangentLines.',
  durationInFrames: 220,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_11_TiepTuyenHeSoGoc_solveTangentLines').then((m) => m.TangentSlopeFastCalc),
  usageCode: `import {createFunction,
  solveTangentLines} from 'fastcalc';

const f = createFunction('x^3 - 3*x');
const res = solveTangentLines(f,
  {parallelTo: 'y = 9*x - 1',
  range: [-4,
  4]});`,
  scenes: [
      {label: '1. Đường thẳng song song',
  frame: 80},
  {label: '2. Hai tiếp tuyến',
  frame: 155},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-tangent-through-fastcalc',
    order: 2280,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'TangentThroughPointFastCalc',
  filePath: 'examples/videos/FastCalc_12_TiepTuyenQuaDiem_solveTangentLines.tsx',
  summary: 'Tìm và vẽ 2 tiếp tuyến của parabol y = x^2 đi qua điểm ngoài A(1, -3) bằng solveTangentLines.',
  durationInFrames: 220,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_12_TiepTuyenQuaDiem_solveTangentLines').then((m) => m.TangentThroughPointFastCalc),
  usageCode: `import {createFunction,
  solveTangentLines} from 'fastcalc';

const f = createFunction('x^2');
const res = solveTangentLines(f,
  {through: [1,
  -3],
  range: [-4,
  5]});`,
  scenes: [
      {label: '1. Điểm ngoài A(1, -3)',
  frame: 80},
  {label: '2. Hai tiếp tuyến qua A',
  frame: 155},
  ],
  props: [
      {name: 'durationInFrames',
  type: '220',
  defaultValue: '7.3s @ 30fps',
  description: 'Đăng ký trong src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Kích thước composition Remotion.'},
  ],
  },
  {
    id: 'example-definite-integral',
    order: 2290,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'DefiniteIntegral',
  filePath: 'examples/videos/FastCalc_13_TichPhanXacDinh_computeIntegral.tsx',
  summary:
      'Full 6-second 1920x1080 video composing @lib/core, @lib/general, and @lib/math with LaTeX typography.',
  durationInFrames: 180,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastCalc_13_TichPhanXacDinh_computeIntegral').then((m) => m.DefiniteIntegral),
  usageCode: `import {Sequence} from 'remotion';
import {
  Fade,
} from '@lib/core';
import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  SplitFrame,
} from '@lib/general';
import {
  VideoTitleCard,
} from '@lib/primitives';
import {CalcAnimatedCurve,
  CalcCoordinatePlane,
  AlgFormulaReveal,
  CalcShadedArea} from '@lib/math';

export const DefiniteIntegral = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard title="Definite Integral" fadeInFrames={20} outFrames={11} totalFrames={60} />
    </Sequence>
    <Sequence from={60} durationInFrames={120}>
      <SplitFrame
        ratio={[1.35,
  1]}
        primary={
          <Fade inFrames={12}>
            <CalcCoordinatePlane xDomain={[-0.3,
  2.4]} yDomain={[-0.3,
  4.5]}>
              <CalcShadedArea fn={(x) => x * x} fromX={0} toX={2} delayFrames={40} durationFrames={38} />
              <CalcAnimatedCurve fn={(x) => x * x} fromX={-0.2} toX={2.2} delayFrames={8} durationFrames={32} label="f(x) = x^2" />
            </CalcCoordinatePlane>
          </Fade>
        }
        secondary={
          <AlgFormulaReveal
            caption={<>Area under <Latex latex="f(x) = x^2" fontSize={32} /> on <Latex latex="[0,
  2]" fontSize={32} /></>}
            latex="\\int_0^2 x^2 \\,
  dx = \\frac{8}{3}"
            captionDelayFrames={40}
            delayFrames={78}
          />
        }
      />
    </Sequence>
  </VideoStageLayout>
);`,
  scenes: [
      {label: '1. Title Card',
  frame: 30},
  {label: '2. Graph & Integral',
  frame: 150},
  ],
  props: [
      {name: 'durationInFrames',
  type: '180',
  defaultValue: '6s @ 30fps',
  description: 'Registered in src/Root.tsx.'},
  {name: 'resolution',
  type: '1920×1080',
  defaultValue: '16:9',
  description: 'Full HD Remotion composition target.'},
  ],
  },
];
