var e=`import React from 'react';\r
import {Sequence} from 'remotion';\r
import {\r
  Fade,\r
  HighlighterSweep,\r
  Latex,\r
  StageLayout,\r
  StaggerGroup,\r
  SvgPulseWave,\r
  useSafeFrame,\r
  useVideoTheme,\r
} from '@lib/core';\r
import {\r
  CalloutBox,\r
  LowerThird,\r
  SplitFrame,\r
  StepBadge,\r
  TitleCard,\r
} from '@lib/general';\r
import {\r
  AnimatedCurve,\r
  CoordinatePlane,\r
  FormulaReveal,\r
  PointMarker,\r
  ProbabilityNode,\r
  ProbabilityTree,\r
  ShadedArea,\r
  StepDerivation,\r
  useCoordinateSystem,\r
  VennDiagram,\r
} from '@lib/math';\r
import {\r
  BoxPlotChart,\r
  BoxPlotGroup,\r
  HistogramChart,\r
  KpiStatCard,\r
  ScatterPoint,\r
  ScatterRegressionChart,\r
} from '@lib/charts';\r
\r
export const PROBABILITY_STATS_DURATION_FRAMES = 1260;\r
\r
const SCENE_TIMELINE = [\r
  {id: 'intro', label: 'Giới thiệu', from: 0, duration: 120},\r
  {id: 'events', label: '1. Biến cố', from: 120, duration: 180},\r
  {id: 'bayes', label: '2. Định lý Bayes', from: 300, duration: 210},\r
  {id: 'histogram', label: '3. Phân bố tần số', from: 510, duration: 180},\r
  {id: 'boxplot', label: '4. Biểu đồ hộp', from: 690, duration: 180},\r
  {id: 'normal', label: '5. Phân phối chuẩn', from: 870, duration: 195},\r
  {id: 'regression', label: '6. Hồi quy & Tổng kết', from: 1065, duration: 195},\r
] as const;\r
\r
const SCORE_HISTOGRAM_BINS = [\r
  {from: 4, to: 5, count: 6},\r
  {from: 5, to: 6, count: 14},\r
  {from: 6, to: 7, count: 24},\r
  {from: 7, to: 8, count: 29},\r
  {from: 8, to: 9, count: 18},\r
  {from: 9, to: 10, count: 9},\r
];\r
\r
const CLASS_BOXPLOT_GROUPS: BoxPlotGroup[] = [\r
  {\r
    id: 'class-a',\r
    label: 'Lớp A (Truyền thống)',\r
    values: [4.0, 5.2, 5.5, 5.8, 6.0, 6.2, 6.4, 6.5, 6.8, 7.0, 7.1, 7.3, 7.5, 7.8, 8.2, 9.4],\r
  },\r
  {\r
    id: 'class-b',\r
    label: 'Lớp B (Mô phỏng chủ động)',\r
    values: [6.0, 6.8, 7.1, 7.3, 7.5, 7.6, 7.8, 8.0, 8.1, 8.2, 8.4, 8.5, 8.7, 8.9, 9.1, 9.5],\r
  },\r
];\r
\r
const STUDY_SCORE_POINTS: ScatterPoint[] = [\r
  {x: 1.5, y: 5.1},\r
  {x: 2.0, y: 5.6},\r
  {x: 2.8, y: 5.9},\r
  {x: 3.5, y: 6.6},\r
  {x: 4.2, y: 6.9},\r
  {x: 5.0, y: 7.4},\r
  {x: 5.5, y: 7.9},\r
  {x: 6.2, y: 8.1},\r
  {x: 7.0, y: 8.7},\r
  {x: 7.6, y: 9.0},\r
  {x: 8.2, y: 9.2},\r
  {x: 8.8, y: 9.6},\r
];\r
\r
/**\r
 * Hàm backend tự đặt ngoài thư viện \`faststats\`:\r
 * - \`standardNormalPdf(z)\`: Tính mật độ xác suất phân phối chuẩn tắc\r
 *   \`phi(z) = (1 / sqrt(2 * pi)) * exp(-0.5 * z^2)\` để vẽ đường cong chuông.\r
 *   Lý do: \`faststats\` tập trung vào thống kê mô tả, hồi quy, kiểm định và \`statProb\`\r
 *   rời rạc, chưa cung cấp hàm PDF liên tục cho phân phối chuẩn.\r
 */\r
const standardNormalPdf = (z: number): number =>\r
  (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z);\r
\r
const NormalPeakPulse: React.FC<{color: string}> = ({color}) => {\r
  const {toSvgX, toSvgY} = useCoordinateSystem();\r
  return (\r
    <SvgPulseWave\r
      cx={toSvgX(0)}\r
      cy={toSvgY(standardNormalPdf(0))}\r
      rings={3}\r
      minRadius={6}\r
      maxRadius={42}\r
      color={color}\r
      fillCenterDot={false}\r
      delayFrames={46}\r
      periodFrames={54}\r
    />\r
  );\r
};\r
\r
const PresentationChrome: React.FC = () => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
\r
  const progress = Math.max(0, Math.min(1, frame / PROBABILITY_STATS_DURATION_FRAMES));\r
  const activeSceneIndex = SCENE_TIMELINE.findIndex(\r
    (s) => frame >= s.from && frame < s.from + s.duration\r
  );\r
  const currentIndex = activeSceneIndex === -1 ? SCENE_TIMELINE.length - 1 : activeSceneIndex;\r
\r
  return (\r
    <div\r
      style={{\r
        position: 'absolute',\r
        top: 0,\r
        left: 0,\r
        right: 0,\r
        zIndex: 20,\r
        pointerEvents: 'none',\r
        fontFamily: theme.typography.fontFamily,\r
      }}\r
    >\r
      {/* Top progress rail */}\r
      <div\r
        style={{\r
          width: '100%',\r
          height: 5,\r
          backgroundColor: theme.colors.border,\r
        }}\r
      >\r
        <div\r
          style={{\r
            width: \`\${(progress * 100).toFixed(2)}%\`,\r
            height: '100%',\r
            backgroundColor: theme.colors.accent,\r
          }}\r
        />\r
      </div>\r
\r
      {/* Subtle slide deck header */}\r
      {currentIndex > 0 && (\r
        <div\r
          style={{\r
            display: 'flex',\r
            alignItems: 'center',\r
            justifyContent: 'space-between',\r
            padding: '18px 68px 0 68px',\r
            fontSize: 20,\r
            fontWeight: 600,\r
            color: theme.colors.textMuted,\r
          }}\r
        >\r
          <span>Xác suất &amp; Thống kê Ứng dụng</span>\r
          <span>\r
            {SCENE_TIMELINE[currentIndex].label} · Slide {currentIndex + 1}/{SCENE_TIMELINE.length}\r
          </span>\r
        </div>\r
      )}\r
    </div>\r
  );\r
};\r
\r
const SceneWrapper: React.FC<{\r
  duration: number;\r
  fadeOut?: boolean;\r
  children: React.ReactNode;\r
}> = ({duration, fadeOut = true, children}) => (\r
  <Fade\r
    inFrames={14}\r
    outFrames={fadeOut ? 14 : 0}\r
    totalFrames={duration}\r
    style={{position: 'absolute', inset: 0}}\r
  >\r
    {children}\r
  </Fade>\r
);\r
\r
export const ProbabilityStatisticsPresentation: React.FC = () => {\r
  const theme = useVideoTheme();\r
\r
  const bayesBranches: ProbabilityNode[] = [\r
    {\r
      id: 'D',\r
      label: 'D',\r
      edgeLabel: '0.02',\r
      highlight: true,\r
      color: theme.colors.accent,\r
      children: [\r
        {\r
          id: 'D-pos',\r
          label: '+',\r
          edgeLabel: '0.95',\r
          terminalLabel: 'P(D \\\\cap +) = 0.019',\r
          highlight: true,\r
          color: theme.colors.accent,\r
        },\r
        {\r
          id: 'D-neg',\r
          label: '-',\r
          edgeLabel: '0.05',\r
          terminalLabel: 'P(D \\\\cap -) = 0.001',\r
        },\r
      ],\r
    },\r
    {\r
      id: 'notD',\r
      label: '\\\\bar{D}',\r
      edgeLabel: '0.98',\r
      children: [\r
        {\r
          id: 'notD-pos',\r
          label: '+',\r
          edgeLabel: '0.05',\r
          terminalLabel: 'P(\\\\bar{D} \\\\cap +) = 0.049',\r
          color: theme.colors.warning,\r
        },\r
        {\r
          id: 'notD-neg',\r
          label: '-',\r
          edgeLabel: '0.95',\r
          terminalLabel: 'P(\\\\bar{D} \\\\cap -) = 0.931',\r
        },\r
      ],\r
    },\r
  ];\r
\r
  const rightColumnStyle: React.CSSProperties = {\r
    display: 'flex',\r
    flexDirection: 'column',\r
    gap: 24,\r
    width: '100%',\r
  };\r
\r
  return (\r
    <StageLayout>\r
      <PresentationChrome />\r
\r
      {/* Slide 1 (0-119): Title Card */}\r
      <Sequence from={0} durationInFrames={120}>\r
        <TitleCard\r
          title="Xác suất & Thống kê"\r
          subtitle="Từ biến cố ngẫu nhiên đến phân phối chuẩn và hồi quy tuyến tính"\r
          fadeInFrames={20}\r
          fadeOutEndFrames={16}\r
          totalFrames={120}\r
        />\r
        <LowerThird\r
          heading="Bài thuyết trình minh họa"\r
          subheading="Biến cố · Định lý Bayes · Histogram · Box Plot · Phân phối chuẩn · Hồi quy"\r
          delayFrames={18}\r
          outFrames={16}\r
          totalFrames={120}\r
        />\r
      </Sequence>\r
\r
      {/* Slide 2 (120-299): Events & Conditional Probability */}\r
      <Sequence from={120} durationInFrames={180}>\r
        <SceneWrapper duration={180}>\r
          <SplitFrame\r
            ratio={[1.12, 1]}\r
            padding={72}\r
            gap={52}\r
            left={\r
              <VennDiagram\r
                width={840}\r
                height={560}\r
                universeLabel="\\Omega"\r
                highlightRegion="A_AND_B"\r
                sets={[\r
                  {id: 'A', label: 'A', color: theme.colors.accent},\r
                  {id: 'B', label: 'B', color: theme.colors.warning},\r
                ]}\r
                regionLabels={{\r
                  onlyA: '0.35',\r
                  AandB: '0.15',\r
                  onlyB: '0.25',\r
                  outside: '0.25',\r
                }}\r
                delayFrames={10}\r
                durationFrames={34}\r
              />\r
            }\r
            right={\r
              <div style={rightColumnStyle}>\r
                <StepBadge\r
                  step={1}\r
                  label="Biến cố & Xác suất có điều kiện"\r
                  description="Không gian mẫu và phần giao giữa hai biến cố"\r
                  delayFrames={0}\r
                />\r
                <FormulaReveal\r
                  caption={\r
                    <>\r
                      <span>Công thức cộng với</span>\r
                      <Latex latex="P(A) = 0.50,\\; P(B) = 0.40" fontSize={26} color={theme.colors.textMuted} />\r
                    </>\r
                  }\r
                  latex="P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.75"\r
                  delayFrames={24}\r
                  fontSize={32}\r
                  boxed\r
                />\r
                <CalloutBox label="Xác suất có điều kiện" delayFrames={62}>\r
                  <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>\r
                    <span>Khi biết biến cố B đã xảy ra, không gian mẫu thu hẹp về B:</span>\r
                    <div>\r
                      <HighlighterSweep\r
                        variant="underline"\r
                        color={theme.colors.accent}\r
                        delayFrames={92}\r
                        durationFrames={22}\r
                        seed="bayes-cond-underline"\r
                      >\r
                        <Latex\r
                          latex="P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0.15}{0.40} = 0.375"\r
                          fontSize={28}\r
                          color={theme.colors.accent}\r
                        />\r
                      </HighlighterSweep>\r
                    </div>\r
                  </div>\r
                </CalloutBox>\r
              </div>\r
            }\r
          />\r
        </SceneWrapper>\r
      </Sequence>\r
\r
      {/* Slide 3 (300-509): Probability Tree & Bayes' Theorem */}\r
      <Sequence from={300} durationInFrames={210}>\r
        <SceneWrapper duration={210}>\r
          <SplitFrame\r
            ratio={[1.12, 1]}\r
            padding={68}\r
            gap={44}\r
            left={\r
              <ProbabilityTree\r
                rootLabel="\\Omega"\r
                branches={bayesBranches}\r
                width={900}\r
                height={620}\r
                delayFrames={10}\r
                levelStaggerFrames={24}\r
              />\r
            }\r
            right={\r
              <div style={rightColumnStyle}>\r
                <StepBadge\r
                  step={2}\r
                  label="Sơ đồ cây & Định lý Bayes"\r
                  description="Bài toán sàng lọc y tế: Dương tính có chắc chắn mắc bệnh?"\r
                  delayFrames={0}\r
                />\r
                <StepDerivation\r
                  fontSize={26}\r
                  stepStaggerFrames={30}\r
                  focusMode="active-bright"\r
                  steps={[\r
                    {\r
                      id: 's1',\r
                      left: 'P(+)',\r
                      relation: '=',\r
                      right: 'P(D)P(+\\\\mid D) + P(\\\\bar{D})P(+\\\\mid \\\\bar{D})',\r
                      note: 'Xác suất toàn phần',\r
                    },\r
                    {\r
                      id: 's2',\r
                      relation: '=',\r
                      right: '0.019 + 0.049 = 0.068',\r
                      note: 'Tổng hai nhánh dương tính',\r
                    },\r
                    {\r
                      id: 's3',\r
                      left: 'P(D\\\\mid +)',\r
                      relation: '=',\r
                      right: '\\\\frac{0.019}{0.068} \\\\approx 27.9\\\\%',\r
                      accent: 'result',\r
                      note: 'Xác suất hậu nghiệm Bayes',\r
                    },\r
                  ]}\r
                />\r
                <CalloutBox\r
                  label="Trực giác quan trọng"\r
                  accentColor={theme.colors.warning}\r
                  delayFrames={108}\r
                >\r
                  Dù xét nghiệm chính xác 95%, tỷ lệ bệnh nền thấp (\r
                  <HighlighterSweep variant="marker" delayFrames={130} durationFrames={18} seed="bayes-2pct">\r
                    <Latex latex="2\\%" fontSize={24} />\r
                  </HighlighterSweep>\r
                  ) khiến phần lớn ca dương tính vẫn là dương tính giả.\r
                </CalloutBox>\r
              </div>\r
            }\r
          />\r
        </SceneWrapper>\r
      </Sequence>\r
\r
      {/* Slide 4 (510-689): Descriptive Statistics & Histogram */}\r
      <Sequence from={510} durationInFrames={180}>\r
        <SceneWrapper duration={180}>\r
          <SplitFrame\r
            ratio={[1.4, 1]}\r
            padding={68}\r
            gap={48}\r
            left={\r
              <HistogramChart\r
                bins={SCORE_HISTOGRAM_BINS}\r
                title="Phân bố điểm thi Toán (n = 100 sinh viên)"\r
                xLabel="Thang điểm"\r
                yLabel="Tần số"\r
                showValues\r
                showPolygon\r
                intervalNotation\r
                highlightBins={[3]}\r
                width={980}\r
                height={640}\r
                delayFrames={10}\r
                staggerFrames={6}\r
              />\r
            }\r
            right={\r
              <div style={rightColumnStyle}>\r
                <StepBadge\r
                  step={3}\r
                  label="Thống kê mô tả"\r
                  description="Phân bố tần số ghép nhóm & đa giác tần số"\r
                  delayFrames={0}\r
                />\r
                <StaggerGroup\r
                  layout="row"\r
                  effect="scale-pop"\r
                  initialDelayFrames={22}\r
                  staggerFrames={12}\r
                  gap={18}\r
                  style={{width: '100%'}}\r
                  itemStyle={{flex: 1, minWidth: 0}}\r
                >\r
                  <KpiStatCard\r
                    label="Trung bình mẫu"\r
                    value={7.16}\r
                    decimalPlaces={2}\r
                    suffix=" đ"\r
                    badge={<Latex latex="\\bar{x}" fontSize={22} color={theme.colors.accent} />}\r
                    compact\r
                    width="100%"\r
                    delayFrames={24}\r
                  />\r
                  <KpiStatCard\r
                    label="Độ lệch chuẩn"\r
                    value={1.33}\r
                    decimalPlaces={2}\r
                    suffix=" đ"\r
                    accentColor={theme.colors.warning}\r
                    badge={<Latex latex="\\sigma" fontSize={22} color={theme.colors.warning} />}\r
                    compact\r
                    width="100%"\r
                    delayFrames={36}\r
                  />\r
                </StaggerGroup>\r
                <CalloutBox label="Đặc trưng trung tâm" delayFrames={64}>\r
                  <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>\r
                    <span>\r
                      Nhóm mốt tập trung ở khoảng <Latex latex="[7, 8)" fontSize={26} color={theme.colors.accent} /> với 29% tổng số bài thi.\r
                    </span>\r
                    <span>\r
                      Trung vị ước lượng đạt <Latex latex="M_e \\approx 7.21" fontSize={26} color={theme.colors.accent} />, lệch trái nhẹ.\r
                    </span>\r
                  </div>\r
                </CalloutBox>\r
              </div>\r
            }\r
          />\r
        </SceneWrapper>\r
      </Sequence>\r
\r
      {/* Slide 5 (690-869): Quartiles & Box Plot Comparison */}\r
      <Sequence from={690} durationInFrames={180}>\r
        <SceneWrapper duration={180}>\r
          <SplitFrame\r
            ratio={[1.35, 1]}\r
            padding={68}\r
            gap={48}\r
            left={\r
              <BoxPlotChart\r
                groups={CLASS_BOXPLOT_GROUPS}\r
                domain={[3.5, 10]}\r
                title="So sánh phân bố điểm giữa hai phương pháp học"\r
                valueLabel="Điểm thi (thang 10)"\r
                showMean\r
                showAnnotations\r
                showIqrBracket\r
                highlightGroupId="class-b"\r
                referenceLine={{value: 7.0, label: 'Chuẩn đạt 7.0'}}\r
                width={940}\r
                height={630}\r
                delayFrames={10}\r
                staggerFrames={14}\r
              />\r
            }\r
            right={\r
              <div style={rightColumnStyle}>\r
                <StepBadge\r
                  step={4}\r
                  label="Tứ phân vị & Biểu đồ hộp"\r
                  description="So sánh trung vị, độ phân tán và giá trị ngoại lai"\r
                  delayFrames={0}\r
                />\r
                <FormulaReveal\r
                  caption="Khoảng tứ phân vị đo độ phân tán 50% dữ liệu giữa"\r
                  latex="\\mathrm{IQR} = Q_3 - Q_1"\r
                  delayFrames={24}\r
                  fontSize={44}\r
                  boxed\r
                />\r
                <CalloutBox\r
                  label="Quy tắc ngoại lai Tukey"\r
                  accentColor={theme.colors.success}\r
                  delayFrames={58}\r
                >\r
                  <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>\r
                    <span>Điểm nằm ngoài đoạn sau được gắn nhãn ngoại lai:</span>\r
                    <Latex\r
                      latex="\\left[Q_1 - 1.5\\,\\mathrm{IQR},\\; Q_3 + 1.5\\,\\mathrm{IQR}\\right]"\r
                      fontSize={25}\r
                      color={theme.colors.success}\r
                    />\r
                  </div>\r
                </CalloutBox>\r
              </div>\r
            }\r
          />\r
        </SceneWrapper>\r
      </Sequence>\r
\r
      {/* Slide 6 (870-1064): Standard Normal Distribution & 68-95-99.7 Rule */}\r
      <Sequence from={870} durationInFrames={195}>\r
        <SceneWrapper duration={195}>\r
          <SplitFrame\r
            ratio={[1.35, 1]}\r
            padding={68}\r
            gap={48}\r
            left={\r
              <CoordinatePlane\r
                xDomain={[-3.6, 3.6]}\r
                yDomain={[-0.06, 0.48]}\r
                xTicks={[-3, -2, -1, 0, 1, 2, 3]}\r
                yTicks={[0.1, 0.2, 0.3, 0.4]}\r
                xLabel="z"\r
                yLabel="\\varphi(z)"\r
                width={940}\r
                height={640}\r
                ariaLabel="Standard normal distribution bell curve"\r
              >\r
                <ShadedArea\r
                  fn={standardNormalPdf}\r
                  fromX={-2}\r
                  toX={2}\r
                  fill="rgba(56, 189, 248, 0.16)"\r
                  boundaryColor={theme.colors.accent}\r
                  delayFrames={38}\r
                  durationFrames={32}\r
                />\r
                <ShadedArea\r
                  fn={standardNormalPdf}\r
                  fromX={-1}\r
                  toX={1}\r
                  fill="rgba(56, 189, 248, 0.34)"\r
                  boundaryColor={theme.colors.accent}\r
                  delayFrames={66}\r
                  durationFrames={30}\r
                />\r
                <AnimatedCurve\r
                  fn={standardNormalPdf}\r
                  fromX={-3.5}\r
                  toX={3.5}\r
                  delayFrames={8}\r
                  durationFrames={32}\r
                  label="\\mathcal{N}(0, 1)"\r
                  labelOffset={{x: -28, y: -22}}\r
                />\r
                <NormalPeakPulse color={theme.colors.accent} />\r
                <PointMarker\r
                  x={0}\r
                  y={standardNormalPdf(0)}\r
                  label="\\mu = 0"\r
                  labelPosition="top-right"\r
                  projectToAxes\r
                  delayFrames={44}\r
                />\r
              </CoordinatePlane>\r
            }\r
            right={\r
              <div style={rightColumnStyle}>\r
                <StepBadge\r
                  step={5}\r
                  label="Phân phối chuẩn tắc"\r
                  description="Đường cong hình chuông đối xứng quanh kỳ vọng"\r
                  delayFrames={0}\r
                />\r
                <FormulaReveal\r
                  caption="Hàm mật độ xác suất chuẩn tắc"\r
                  latex="\\varphi(z) = \\frac{1}{\\sqrt{2\\pi}} \\, e^{-\\frac{z^2}{2}}"\r
                  delayFrames={24}\r
                  fontSize={44}\r
                  boxed\r
                />\r
                <CalloutBox label="Quy tắc thực nghiệm 68 – 95 – 99.7" delayFrames={72}>\r
                  <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>\r
                    <Latex\r
                      latex="P(|Z| \\le 1) \\approx 68.3\\%, \\quad P(|Z| \\le 2) \\approx 95.4\\%"\r
                      fontSize={25}\r
                      color={theme.colors.accent}\r
                    />\r
                    <Latex\r
                      latex="P(|Z| \\le 3) \\approx 99.7\\%"\r
                      fontSize={25}\r
                      color={theme.colors.textMuted}\r
                    />\r
                  </div>\r
                </CalloutBox>\r
              </div>\r
            }\r
          />\r
        </SceneWrapper>\r
      </Sequence>\r
\r
      {/* Slide 7 (1065-1259): Linear Regression & Summary */}\r
      <Sequence from={1065} durationInFrames={195}>\r
        <SceneWrapper duration={195} fadeOut={false}>\r
          <SplitFrame\r
            ratio={[1.38, 1]}\r
            padding={68}\r
            gap={48}\r
            left={\r
              <ScatterRegressionChart\r
                points={STUDY_SCORE_POINTS}\r
                regression="linear"\r
                xDomain={[0.5, 9.5]}\r
                yDomain={[4, 10.5]}\r
                title="Tương quan giữa giờ tự học và điểm thi"\r
                xLabel="Giờ tự học / tuần"\r
                yLabel="Điểm thi"\r
                showEquation\r
                showR2\r
                showResiduals\r
                showConfidenceBand\r
                width={960}\r
                height={640}\r
                delayFrames={10}\r
                pointStaggerFrames={3}\r
                regressionDuration={30}\r
              />\r
            }\r
            right={\r
              <div style={rightColumnStyle}>\r
                <StepBadge\r
                  step={6}\r
                  label="Hồi quy tuyến tính & Tổng kết"\r
                  description="Ước lượng xu hướng bằng bình phương tối thiểu (OLS)"\r
                  delayFrames={0}\r
                />\r
                <FormulaReveal\r
                  caption="Hàm mục tiêu bình phương tối thiểu"\r
                  latex="\\min_{a,b} \\sum_{i=1}^{n} \\left(y_i - (ax_i + b)\\right)^2"\r
                  delayFrames={28}\r
                  fontSize={36}\r
                  boxed\r
                />\r
                <CalloutBox\r
                  label="Kết luận"\r
                  accentColor={theme.colors.success}\r
                  delayFrames={72}\r
                >\r
                  Xác suất định lượng sự bất định qua <Latex latex="P(A\\mid B)" fontSize={24} /> và phân phối; thống kê biến dữ liệu thực nghiệm thành mô hình dự báo đáng tin cậy.\r
                </CalloutBox>\r
              </div>\r
            }\r
          />\r
        </SceneWrapper>\r
      </Sequence>\r
    </StageLayout>\r
  );\r
};\r
`;export{e as default};