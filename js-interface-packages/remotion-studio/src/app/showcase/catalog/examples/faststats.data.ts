import type {RawShowcaseItem} from '../../types';

export const EXAMPLES_FASTSTATS_ITEMS: readonly RawShowcaseItem[] = [
  {
    id: 'example-probability-statistics',
    order: 2160,
  libraryId: 'examples',
  libraryLabel: 'Examples',
  packageName: 'examples',
  name: 'ProbabilityStatisticsPresentation',
  filePath: 'examples/videos/FastStats_01_XacSuatThongKe_statSummary.tsx',
  summary:
      'Complete 7-slide (42s) Probability & Statistics presentation built strictly with @lib/core, @lib/general, @lib/math, and @lib/charts: Events & Venn diagram, Bayes probability tree, Histogram & KPIs, Box Plot comparison, Standard Normal curve, and OLS Linear Regression.',
  durationInFrames: 1260,
  fps: 30,
  width: 1920,
  height: 1080,
  loadDemo: () => import('../../../../../examples/videos/FastStats_01_XacSuatThongKe_statSummary').then((m) => m.ProbabilityStatisticsPresentation),
  customBackendHelpers: [
      {
        name: 'standardNormalPdf(z)',
  purpose: 'Tính mật độ xác suất phân phối chuẩn tắc phi(z) = (1 / sqrt(2π)) * exp(-0.5 * z^2) để vẽ đường cong chuông.',
  reasonNotInFast: 'faststats hiện chỉ cung cấp thống kê mô tả, hồi quy, kiểm định và statProb rời rạc; chưa có hàm PDF liên tục cho phân phối chuẩn.',
  },
  ],
  usageCode: `import {Composition} from 'remotion';
import {
  ProbabilityStatisticsPresentation,
  FASTSTATS_HYPOTHESIS_DURATION_FRAMES,
  FastStatsHypothesisTestVideo,
  FASTSTATS_JOINT_RV_DURATION_FRAMES,
  FastStatsJointRVVideo,
  PROBABILITY_STATS_DURATION_FRAMES,
  } from './examples';

export const RemotionRoot = () => (
  <Composition
    id="ProbabilityStatisticsPresentation"
    component={ProbabilityStatisticsPresentation}
    durationInFrames={PROBABILITY_STATS_DURATION_FRAMES}
    fps={30}
    width={1920}
    height={1080}
  />
);`,
  scenes: [
      {label: '1. Giới thiệu',
  frame: 35},
  {label: '2. Biến cố & Venn',
  frame: 200},
  {label: '3. Định lý Bayes',
  frame: 410},
  {label: '4. Histogram',
  frame: 590},
  {label: '5. Box Plot',
  frame: 770},
  {label: '6. Phân phối chuẩn',
  frame: 965},
  {label: '7. Hồi quy OLS',
  frame: 1155},
  ],
  props: [
      {
        name: 'Slide 1 (0–119)',
  type: 'VideoTitleCard + VideoLowerThird',
  defaultValue: '4.0s',
  description: 'Opening title slide introducing Probability & Statistics topics.',
  },
  {
        name: 'Slide 2 (120–299)',
  type: 'StatVennDiagram + AlgFormulaReveal + VideoCallout',
  defaultValue: '6.0s',
  description: 'Sample space, event intersection, addition rule, and conditional probability P(A|B).',
  },
  {
        name: 'Slide 3 (300–509)',
  type: 'StatProbabilityTree + AlgStepDerivation',
  defaultValue: '7.0s',
  description: 'Medical screening probability tree with Law of Total Probability and Bayes posterior derivation.',
  },
  {
        name: 'Slide 4 (510–689)',
  type: 'StatHistogram + KpiStatCard',
  defaultValue: '6.0s',
  description: 'Grouped score distribution (n = 100), frequency polygon, sample mean, and standard deviation.',
  },
  {
        name: 'Slide 5 (690–869)',
  type: 'StatBoxPlot + AlgFormulaReveal',
  defaultValue: '6.0s',
  description: 'Quartile distribution comparison across two classes with IQR bracket and Tukey outlier rule.',
  },
  {
        name: 'Slide 6 (870–1064)',
  type: 'CalcCoordinatePlane + CalcShadedArea + CalcAnimatedCurve',
  defaultValue: '6.5s',
  description: 'Standard Normal N(0, 1) bell curve with layered 68-95-99.7 empirical rule probability regions.',
  },
  {
        name: 'Slide 7 (1065–1259)',
  type: 'StatScatterRegression + VideoCallout',
  defaultValue: '6.5s',
  description: 'OLS linear regression with residuals, confidence band, R^2, and presentation summary.',
  },
  ],
  },
  {
    id: 'example-faststats-hypothesis',
    order: 3210,
    libraryId: 'examples' as const,
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'FastStatsHypothesisTestVideo',
    filePath: 'examples/videos/FastStats_02_KiemDinhGiaThuyet_statHypothesisTest.tsx',
    summary: 'Video minh họa kiểm định giả thuyết Z-test, khoảng tin cậy 95% và phân phối chuẩn N(0,1) dùng faststats.',
    durationInFrames: 360,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => import('../../../../../examples/videos/FastStats_02_KiemDinhGiaThuyet_statHypothesisTest').then((m) => m.FastStatsHypothesisTestVideo),
    usageCode: `<FastStatsHypothesisTestVideo />`,
    props: [],
  },
  {
    id: 'example-faststats-joint-rv',
    order: 3220,
    libraryId: 'examples' as const,
    libraryLabel: 'Examples',
    packageName: 'examples',
    name: 'FastStatsJointRVVideo',
    filePath: 'examples/videos/FastStats_03_PhanPhoiDongThoi_statJointRV.tsx',
    summary: 'Video minh họa phân phối đồng thời (X, Y), phát hiện ngoại lai Tukey và tần suất thực nghiệm dùng faststats.',
    durationInFrames: 360,
    fps: 30,
    width: 1920,
    height: 1080,
    loadDemo: () => import('../../../../../examples/videos/FastStats_03_PhanPhoiDongThoi_statJointRV').then((m) => m.FastStatsJointRVVideo),
    usageCode: `<FastStatsJointRVVideo />`,
    props: [],
  },
];
