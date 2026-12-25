import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
  DataTable,
  BarChart,
  LineChart,
  PieDonutChart,
  ComparisonMatrix,
  StatHistogram,
  StatBoxPlot,
  StatScatterRegression,
  TraceTruthTable,
  HeatmapMatrix,
  ComboChart,
  RadarChart,
  WaterfallChart,
  FunnelChart,
  KpiStatCard,
  StatSummaryPanel,
  StatDiscretePMFChart,
  StatContingencyTableView,
  StatHypothesisTestStage,
  StatConfidenceIntervalPlot,
  StatMarkovChainView,
  StatMonteCarloPlot,
  StatGrowthRatePlot,
  StatSymbolicStepsCard,
  StatJointRVMatrixView,
  StatContinuousDistExplorer,
  StatOutlierFencePlot,
  StatEmpiricalConvergencePlot,
} from '@lib/charts';
import {Latex} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';

export const DataTableDemo: React.FC = () => (
  <VideoStageLayout>
    <DataTable
      highlightRow={1}
      highlightCol="integral"
      columns={[
        {key: 'fn',
  label: 'Function'},
  {key: 'interval',
  label: 'Interval',
  align: 'center'},
  {key: 'integral',
  label: 'Exact Integral',
  align: 'right'},
  {key: 'decimal',
  label: 'Approx.',
  align: 'right'},
  ]}
      rows={[
        {
          fn: <Latex latex="f(x) = x" fontSize={22} />,
  interval: <Latex latex="[0, 2]" fontSize={22} />,
  integral: <Latex latex="2" fontSize={22} color="#38bdf8" />,
  decimal: '2.000',
  },
  {
          fn: <Latex latex="f(x) = x^2" fontSize={22} />,
  interval: <Latex latex="[0, 2]" fontSize={22} />,
  integral: <Latex latex="\frac{8}{3}" fontSize={22} color="#38bdf8" />,
  decimal: '2.667',
  },
  {
          fn: <Latex latex="f(x) = x^3" fontSize={22} />,
  interval: <Latex latex="[0, 2]" fontSize={22} />,
  integral: <Latex latex="4" fontSize={22} color="#38bdf8" />,
  decimal: '4.000',
  },
  ]}
    />
  </VideoStageLayout>
);

export const BarChartDemo: React.FC = () => (
  <VideoStageLayout>
    <BarChart
      width={1060}
      height={620}
      unit="%"
      data={[
        {label: 'Q1',
  value: 42,
  color: '#38bdf8'},
  {label: 'Q2',
  value: 68,
  color: '#38bdf8'},
  {label: 'Q3',
  value: 54,
  color: '#fbbf24'},
  {label: 'Q4',
  value: 91,
  color: '#34d399'},
  ]}
    />
  </VideoStageLayout>
);

export const LineChartDemo: React.FC = () => (
  <VideoStageLayout>
    <LineChart
      width={1060}
      height={620}
      series={[
        {
          id: 'model-a',
  label: 'Baseline',
  color: '#94a3b8',
  points: [
            {x: 0,
  y: 18},
  {x: 1,
  y: 28},
  {x: 2,
  y: 34},
  {x: 3,
  y: 45},
  {x: 4,
  y: 52},
  ],
  },
  {
          id: 'model-b',
  label: 'Optimized',
  color: '#38bdf8',
  points: [
            {x: 0,
  y: 20},
  {x: 1,
  y: 41},
  {x: 2,
  y: 63},
  {x: 3,
  y: 78},
  {x: 4,
  y: 94},
  ],
  },
  ]}
    />
  </VideoStageLayout>
);

export const PieDonutChartDemo: React.FC = () => (
  <VideoStageLayout>
    <PieDonutChart
      radius={220}
      innerRadius={130}
      centerLabel="100%"
      slices={[
        {label: 'Physics',
  value: 38,
  color: '#38bdf8'},
  {label: 'Mathematics',
  value: 32,
  color: '#fbbf24'},
  {label: 'Chemistry',
  value: 18,
  color: '#34d399'},
  {label: 'Code',
  value: 12,
  color: '#a78bfa'},
  ]}
    />
  </VideoStageLayout>
);

export const ComparisonMatrixDemo: React.FC = () => (
  <VideoStageLayout>
    <ComparisonMatrix
      headers={['Standard CSS',
  'Remotion Inline SVG']}
      highlightColumn={1}
      items={[
        {feature: 'Frame-accurate deterministic render',
  values: [false,
  true]},
  {feature: 'Zero external stylesheet conflicts',
  values: [false,
  true]},
  {feature: 'Vector scaling at 1080p / 4K',
  values: ['Partial',
  true]},
  {feature: 'Native KaTeX LaTeX integration',
  values: [false,
  true]},
  ]}
    />
  </VideoStageLayout>
);

export const HistogramChartDemo: React.FC = () => (
  <VideoStageLayout>
    <StatHistogram
      width={1100}
      height={650}
      title="Phân bố điểm thi thử Toán THPT (Mẫu ghép nhóm)"
      xLabel="Điểm số [a; b)"
      yLabel="Số học sinh (n)"
      showPolygon
      showOgive
      highlightBins={[3]}
      bins={[
        {from: 4,
  to: 5,
  count: 4},
  {from: 5,
  to: 6,
  count: 9},
  {from: 6,
  to: 7,
  count: 16},
  {from: 7,
  to: 8,
  count: 22},
  {from: 8,
  to: 9,
  count: 13},
  {from: 9,
  to: 10,
  count: 6},
  ]}
    />
  </VideoStageLayout>
);

export const BoxPlotChartDemo: React.FC = () => (
  <VideoStageLayout>
    <StatBoxPlot
      width={1080}
      height={640}
      title="So sánh phân bố điểm kiểm tra theo Tứ phân vị"
      valueLabel="Điểm số"
      showIqrBracket
      referenceLine={{value: 5,
  label: 'Ngưỡng đạt (5.0)'}}
      groups={[
        {
          id: '12a1',
  label: 'Lớp 12A1',
  values: [3.2,
  5.4,
  6.0,
  6.5,
  6.8,
  7.1,
  7.4,
  7.8,
  8.2,
  8.5,
  9.6],
  color: '#38bdf8',
  },
  {
          id: '12a2',
  label: 'Lớp 12A2',
  values: [4.5,
  5.0,
  5.3,
  5.8,
  6.1,
  6.4,
  6.9,
  7.2,
  7.5,
  8.8],
  color: '#34d399',
  },
  ]}
    />
  </VideoStageLayout>
);

export const ScatterRegressionChartDemo: React.FC = () => (
  <VideoStageLayout>
    <StatScatterRegression
      width={1100}
      height={660}
      title="Thí nghiệm con lắc đơn: Khảo sát T² theo chiều dài ℓ"
      xLabelLatex="\\ell\\;(\\text{m})"
      yLabelLatex="T^2\\;(\\text{s}^2)"
      regression="linear"
      showConfidenceBand
      showResiduals
      points={[
        {x: 0.2,
  y: 0.82,
  xErr: 0.015,
  yErr: 0.08},
  {x: 0.4,
  y: 1.59,
  xErr: 0.015,
  yErr: 0.1},
  {x: 0.6,
  y: 2.45,
  xErr: 0.015,
  yErr: 0.11},
  {x: 0.8,
  y: 3.18,
  xErr: 0.015,
  yErr: 0.12},
  {x: 1.0,
  y: 4.06,
  xErr: 0.015,
  yErr: 0.14},
  ]}
    />
  </VideoStageLayout>
);

export const TraceTruthTableDemo: React.FC = () => (
  <VideoStageLayout>
    <TraceTruthTable
      mode="trace"
      width={1160}
      title="Truy vết Tìm kiếm nhị phân — Tìm target = 23 trong [2, 8, 14, 19, 23, 31, 45]"
      framesPerStep={25}
      columns={[
        {key: 'low',
  label: 'low',
  role: 'pointer'},
  {key: 'high',
  label: 'high',
  role: 'pointer'},
  {key: 'mid',
  label: 'mid',
  role: 'pointer'},
  {key: 'amid',
  label: 'A[mid]',
  role: 'state'},
  {key: 'decision',
  label: 'Nhánh điều kiện',
  align: 'left'},
  ]}
      rows={[
        {
          stepLabel: 'Lần 1',
  values: {low: 0,
  high: 6,
  mid: 3,
  amid: 19,
  decision: '19 < 23 → thu hẹp nửa phải'},
  cellStates: {mid: 'write',
  amid: 'read',
  decision: 'compare'},
  note: 'mid = (0 + 6) // 2 = 3; A[3] = 19 < 23 nên cập nhật low = mid + 1 = 4.',
  },
  {
          stepLabel: 'Lần 2',
  values: {low: 4,
  high: 6,
  mid: 5,
  amid: 31,
  decision: '31 > 23 → thu hẹp nửa trái'},
  cellStates: {low: 'write',
  mid: 'write',
  amid: 'read',
  decision: 'compare'},
  note: 'mid = (4 + 6) // 2 = 5; A[5] = 31 > 23 nên cập nhật high = mid - 1 = 4.',
  },
  {
          stepLabel: 'Lần 3',
  values: {low: 4,
  high: 4,
  mid: 4,
  amid: 23,
  decision: '23 == 23 → Tìm thấy tại index 4'},
  cellStates: {high: 'write',
  mid: 'match',
  amid: 'match',
  decision: 'match'},
  rowState: 'match',
  note: 'A[4] = 23 khớp target! Thuật toán dừng và trả về chỉ số 4.',
  },
  ]}
    />
  </VideoStageLayout>
);

export const HeatmapMatrixDemo: React.FC = () => (
  <VideoStageLayout>
    <HeatmapMatrix
      width={1020}
      height={650}
      title="Ma trận nhầm lẫn (Confusion Matrix — Phân loại 3 lớp AI THPT)"
      xAxisTitle="Nhãn dự đoán (Predicted)"
      yAxisTitle="Nhãn thực tế (Actual)"
      colorScale="confusion"
      rowLabels={['Chữ số 0',
  'Chữ số 1',
  'Chữ số 2']}
      colLabels={['Chữ số 0',
  'Chữ số 1',
  'Chữ số 2']}
      values={[
        [46,
  2,
  1],
  [1,
  51,
  3],
  [0,
  2,
  44],
  ]}
      highlightCells={[{row: 1,
  col: 1}]}
    />
  </VideoStageLayout>
);

export const ComboChartDemo: React.FC = () => (
  <VideoStageLayout>
    <ComboChart
      width={1100}
      height={660}
      title="Biểu đồ khí hậu & tăng trưởng: Lượng mưa (mm) và Nhiệt độ (°C)"
      categories={['T1',
  'T3',
  'T5',
  'T7',
  'T9',
  'T11']}
      leftAxis={{label: 'Lượng mưa (mm)',
  unit: '',
  decimalPlaces: 0}}
      rightAxis={{label: 'Nhiệt độ (°C)',
  unit: '°C',
  decimalPlaces: 1}}
      barSeries={[
        {id: 'rain',
  label: 'Lượng mưa (mm)',
  values: [22,
  48,
  185,
  295,
  240,
  64]},
  ]}
      lineSeries={[
        {
          id: 'temp',
  label: 'Nhiệt độ TB (°C)',
  values: [16.5,
  20.8,
  27.6,
  29.4,
  27.1,
  21.3],
  smooth: true,
  },
  ]}
    />
  </VideoStageLayout>
);

export const RadarChartDemo: React.FC = () => (
  <VideoStageLayout>
    <RadarChart
      width={980}
      height={660}
      title="Đánh giá năng lực thuật toán & mô hình"
      levels={4}
      maxValue={100}
      showValues
      axes={[
        {key: 'speed',
  label: 'Tốc độ'},
  {key: 'accuracy',
  label: 'Độ chính xác'},
  {key: 'memory',
  label: 'Tiết kiệm RAM'},
  {key: 'stability',
  label: 'Tính ổn định'},
  {key: 'interpret',
  label: 'Dễ giải thích'},
  ]}
      series={[
        {
          id: 'alg-a',
  label: 'Thuật toán A',
  values: {speed: 92,
  accuracy: 86,
  memory: 78,
  stability: 72,
  interpret: 88},
  },
  {
          id: 'alg-b',
  label: 'Thuật toán B',
  values: {speed: 74,
  accuracy: 96,
  memory: 64,
  stability: 90,
  interpret: 65},
  dashed: true,
  },
  ]}
    />
  </VideoStageLayout>
);

export const WaterfallChartDemo: React.FC = () => (
  <VideoStageLayout>
    <WaterfallChart
      width={1100}
      height={650}
      title="Phân tích biến động Lợi nhuận / Cân bằng ngân sách (tỷ đồng)"
      yLabel="Giá trị (tỷ VNĐ)"
      items={[
        {id: 'start',
  label: 'Doanh thu Q1',
  value: 120,
  kind: 'start'},
  {id: 'plus1',
  label: 'Mở rộng SP',
  value: 45,
  kind: 'delta'},
  {id: 'minus1',
  label: 'Chi phí vận hành',
  value: -38,
  kind: 'delta'},
  {id: 'minus2',
  label: 'Khấu hao & Thuế',
  value: -22,
  kind: 'delta'},
  {id: 'plus2',
  label: 'Tối ưu hạ tầng',
  value: 18,
  kind: 'delta'},
  {id: 'end',
  label: 'Lợi nhuận ròng',
  kind: 'total'},
  ]}
    />
  </VideoStageLayout>
);

export const FunnelChartDemo: React.FC = () => (
  <VideoStageLayout>
    <FunnelChart
      width={1060}
      height={640}
      title="Phễu chuyển đổi khóa học STEM trực tuyến"
      stages={[
        {id: 'visit',
  label: 'Truy cập trang',
  sublabel: 'Tổng lượt xem',
  value: 12000},
  {id: 'trial',
  label: 'Học thử miễn phí',
  sublabel: 'Tạo tài khoản',
  value: 6400},
  {id: 'active',
  label: 'Hoàn thành bài 1',
  sublabel: 'Tương tác sâu',
  value: 3840},
  {id: 'enrolled',
  label: 'Đăng ký chính thức',
  sublabel: 'Học viên trả phí',
  value: 1920},
  ]}
    />
  </VideoStageLayout>
);

export const KpiStatCardDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{display: 'flex',
  flexWrap: 'wrap',
  gap: 28,
  justifyContent: 'center'}}>
      <KpiStatCard
        width={440}
        label="Điểm trung bình toàn khóa"
        badge="Toán 12"
        value={8.45}
        decimalPlaces={2}
        delta={6.8}
        deltaLabel="So với học kỳ trước"
        targetLabel="Mục tiêu: 8.20"
        sparkline={[7.4,
  7.6,
  7.55,
  7.85,
  8.1,
  8.28,
  8.45]}
      />
      <KpiStatCard
        width={440}
        label="Thời gian thực thi trung bình"
        badge="Thuật toán"
        value={42}
        suffix=" ms"
        delta={-28.5}
        deltaInvertColor
        deltaLabel="Sau tối ưu bằng Quy hoạch động"
        targetLabel="Ngưỡng: < 50 ms"
        accentColor="#34d399"
        sparkline={[68,
  64,
  59,
  52,
  48,
  44,
  42]}
      />
    </div>
  </VideoStageLayout>
);

export const StatSummaryPanelDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{width: 820}}>
      <StatSummaryPanel
        title="Thống kê Mô tả Mẫu Điểm"
        subtitle="n = 40 học sinh · Khoảng biến thiên [4.5, 9.75]"
        metrics={[
          {label: 'Trung bình',
  symbolLatex: '\\bar{x}',
  value: '7.62',
  tone: 'accent'},
  {label: 'Trung vị',
  symbolLatex: 'M_e',
  value: '7.75',
  tone: 'success'},
  {label: 'Độ lệch chuẩn',
  symbolLatex: 's',
  value: '1.18',
  tone: 'warning'},
  {label: 'Phương sai',
  symbolLatex: 's^2',
  value: '1.39'},
  {label: 'Khoảng tứ phân vị',
  symbolLatex: '\\text{IQR}',
  value: '1.50'},
  {label: 'Độ lệch',
  symbolLatex: '\\gamma_1',
  value: '-0.34'},
  ]}
      />
    </div>
  </VideoStageLayout>
);

export const DiscretePMFChartDemo: React.FC = () => (
  <VideoStageLayout>
    <StatDiscretePMFChart
      outcomes={[
        {x: 0,
  p: 0.125},
  {x: 1,
  p: 0.375},
  {x: 2,
  p: 0.375},
  {x: 3,
  p: 0.125},
  ]}
      expectedValue={1.5}
      highlightIndices={[1,
  2]}
    />
  </VideoStageLayout>
);

export const ContingencyTableViewDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{width: 780}}>
      <StatContingencyTableView
        rowLabels={['Nhóm A',
  'Nhóm B']}
        colLabels={['Đạt',
  'Không đạt']}
        observed={[[38,
  12],
  [24,
  26]]}
        expected={[[31,
  19],
  [31,
  19]]}
        highlightCell={[0,
  0]}
      />
    </div>
  </VideoStageLayout>
);

export const HypothesisTestStageDemo: React.FC = () => (
  <VideoStageLayout>
    <StatHypothesisTestStage
      tailMode="two-tailed"
      criticalValue={1.96}
      observedStat={2.45}
      pValue={0.014}
      alpha={0.05}
    />
  </VideoStageLayout>
);

export const ConfidenceIntervalPlotDemo: React.FC = () => (
  <VideoStageLayout>
    <StatConfidenceIntervalPlot
      referenceValue={7.5}
      intervals={[
        {label: 'Mẫu lớp 12A',
  estimate: 7.8,
  lower: 7.2,
  upper: 8.4},
  {label: 'Mẫu lớp 12B',
  estimate: 8.3,
  lower: 7.7,
  upper: 8.9},
  {label: 'Mẫu lớp 12C',
  estimate: 7.35,
  lower: 6.8,
  upper: 7.9},
  ]}
    />
  </VideoStageLayout>
);

export const MarkovChainViewDemo: React.FC = () => (
  <VideoStageLayout>
    <div style={{width: 780}}>
      <StatMarkovChainView
        states={['Nắng',
  'Mây',
  'Mưa']}
        matrix={[
          [0.7,
  0.2,
  0.1],
  [0.3,
  0.4,
  0.3],
  [0.2,
  0.3,
  0.5],
  ]}
        initialDistribution={[1,
  0,
  0]}
        maxSteps={6}
        stepFrames={12}
      />
    </div>
  </VideoStageLayout>
);

export const MonteCarloConvergenceDemo: React.FC = () => {
  const estimates = Array.from({length: 25},
  (_,
  i) => {
    const n = (i + 1) * 40;
    const osc = Math.sin(i * 1.4) * (0.08 / Math.sqrt(i + 1));
    return {n,
  value: Number((0.5 + osc).toFixed(4))};
  });
  return (
    <VideoStageLayout>
      <StatMonteCarloPlot
        estimates={estimates}
        theoreticalValue={0.5}
        theoreticalLabel="p = 0.5"
      />
    </VideoStageLayout>
  );
};

export const GrowthRateChartDemo: React.FC = () => (
  <VideoStageLayout>
    <StatGrowthRatePlot
      cagrLabel="CAGR: +14.8%"
      points={[
        {label: '2021',
  value: 100},
  {label: '2022',
  value: 118},
  {label: '2023',
  value: 132},
  {label: '2024',
  value: 158},
  {label: '2025',
  value: 174},
  ]}
    />
  </VideoStageLayout>
);

export const StatSymbolicStepsCardDemo: React.FC = () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <StatSymbolicStepsCard
          operation="Phương sai mẫu s^2"
          steps={['x̄ = (4 + 6 + 8) / 3 = 6', 'Σ(x_i - x̄)^2 = 4 + 0 + 4 = 8', 's^2 = 8 / (3 - 1) = 4']}
          result={4}
        />
      </AbsoluteFill>
    );

export const StatJointRVMatrixViewDemo: React.FC = () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <StatJointRVMatrixView
          xLabels={['X=0', 'X=1']}
          yLabels={['Y=1', 'Y=2']}
          jointMatrix={[[0.2, 0.3], [0.25, 0.25]]}
          marginalX={[0.5, 0.5]}
          marginalY={[0.45, 0.55]}
          meanX={0.5}
          meanY={1.55}
          covariance={-0.025}
          correlation={-0.1}
        />
      </AbsoluteFill>
    );

export const StatContinuousDistExplorerDemo: React.FC = () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <StatContinuousDistExplorer
          dist="normal"
          params={{mean: 0, stdDev: 1}}
          shadeRange={[-1.96, 1.96]}
          quantileX={1.96}
        />
      </AbsoluteFill>
    );

export const StatOutlierFencePlotDemo: React.FC = () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <StatOutlierFencePlot
          values={[12, 14, 15, 16, 17, 18, 19, 20, 34]}
          q1={14.5}
          median={17}
          q3={19.5}
          lowerFence={7}
          upperFence={27}
          outliers={[34]}
        />
      </AbsoluteFill>
    );

export const StatEmpiricalConvergencePlotDemo: React.FC = () => (
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48}}>
        <StatEmpiricalConvergencePlot
          trials={20}
          successes={11}
          probability={0.55}
          theoreticalProb={0.5}
          upperTailBound={0.625}
        />
      </AbsoluteFill>
    );
