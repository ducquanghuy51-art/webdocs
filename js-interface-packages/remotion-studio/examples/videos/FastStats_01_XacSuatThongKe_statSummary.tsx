import React from 'react';
import {
  Sequence} from 'remotion';
import {
  Fade,
  StaggerGroup,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  HighlighterSweep,
  Latex,
  SvgPulseWave,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {
  SplitFrame,
} from '@lib/general';
import {
  CalloutBox,
  TitleCard,
} from '@lib/primitives';
import {
  VideoLowerThird,
  VideoStepBadge,
} from '@lib/video';
import {
  CalcAnimatedCurve,
  CalcCoordinatePlane,
  AlgFormulaReveal,
  CalcPointMarker,
  ProbabilityNode,
  StatProbabilityTree,
  CalcShadedArea,
  AlgStepDerivation,
  useCoordinateSystem,
  StatVennDiagram,
} from '@lib/math';
import {createRaw} from 'faststats';
import {fromFastStatsBoxGroup} from '../../src/lib/compute';
import {
  StatBoxPlot,
  BoxPlotGroup,
  StatHistogram,
  KpiStatCard,
  ScatterPoint,
  StatScatterRegression,
} from '@lib/charts';

export const PROBABILITY_STATS_DURATION_FRAMES = 1260;

const SCENE_TIMELINE = [
  {id: 'intro', label: 'Giới thiệu', from: 0, duration: 120},
  {id: 'events', label: '1. Biến cố', from: 120, duration: 180},
  {id: 'bayes', label: '2. Định lý Bayes', from: 300, duration: 210},
  {id: 'histogram', label: '3. Phân bố tần số', from: 510, duration: 180},
  {id: 'boxplot', label: '4. Biểu đồ hộp', from: 690, duration: 180},
  {id: 'normal', label: '5. Phân phối chuẩn', from: 870, duration: 195},
  {id: 'regression', label: '6. Hồi quy & Tổng kết', from: 1065, duration: 195},
] as const;

const SCORE_HISTOGRAM_BINS = [
  {from: 4, to: 5, count: 6},
  {from: 5, to: 6, count: 14},
  {from: 6, to: 7, count: 24},
  {from: 7, to: 8, count: 29},
  {from: 8, to: 9, count: 18},
  {from: 9, to: 10, count: 9},
];

const CLASS_A_RAW = createRaw([4.0, 5.2, 5.5, 5.8, 6.0, 6.2, 6.4, 6.5, 6.8, 7.0, 7.1, 7.3, 7.5, 7.8, 8.2, 9.4]);
const CLASS_B_RAW = createRaw([6.0, 6.8, 7.1, 7.3, 7.5, 7.6, 7.8, 8.0, 8.1, 8.2, 8.4, 8.5, 8.7, 8.9, 9.1, 9.5]);

const CLASS_BOXPLOT_GROUPS: BoxPlotGroup[] = [
  fromFastStatsBoxGroup('class-a', 'Lớp A (Truyền thống)', CLASS_A_RAW),
  fromFastStatsBoxGroup('class-b', 'Lớp B (Mô phỏng chủ động)', CLASS_B_RAW),
];

const STUDY_SCORE_POINTS: ScatterPoint[] = [
  {x: 1.5, y: 5.1},
  {x: 2.0, y: 5.6},
  {x: 2.8, y: 5.9},
  {x: 3.5, y: 6.6},
  {x: 4.2, y: 6.9},
  {x: 5.0, y: 7.4},
  {x: 5.5, y: 7.9},
  {x: 6.2, y: 8.1},
  {x: 7.0, y: 8.7},
  {x: 7.6, y: 9.0},
  {x: 8.2, y: 9.2},
  {x: 8.8, y: 9.6},
];

/**
 * Hàm backend tự đặt ngoài thư viện `faststats`:
 * - `standardNormalPdf(z)`: Tính mật độ xác suất phân phối chuẩn tắc
 *   `phi(z) = (1 / sqrt(2 * pi)) * exp(-0.5 * z^2)` để vẽ đường cong chuông.
 *   Lý do: `faststats` tập trung vào thống kê mô tả, hồi quy, kiểm định và `statProb`
 *   rời rạc, chưa cung cấp hàm PDF liên tục cho phân phối chuẩn.
 */
const standardNormalPdf = (z: number): number =>
  (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * z * z);

const NormalPeakPulse: React.FC<{color: string}> = ({color}) => {
  const {toSvgX, toSvgY} = useCoordinateSystem();
  return (
    <SvgPulseWave
      cx={toSvgX(0)}
      cy={toSvgY(standardNormalPdf(0))}
      rings={3}
      minRadius={6}
      maxRadius={42}
      color={color}
      fillCenterDot={false}
      delayFrames={46}
      periodFrames={54}
    />
  );
};

const PresentationChrome: React.FC = () => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const progress = Math.max(0, Math.min(1, frame / PROBABILITY_STATS_DURATION_FRAMES));
  const activeSceneIndex = SCENE_TIMELINE.findIndex(
    (s) => frame >= s.from && frame < s.from + s.duration
  );
  const currentIndex = activeSceneIndex === -1 ? SCENE_TIMELINE.length - 1 : activeSceneIndex;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 20,
        pointerEvents: 'none',
        fontFamily: theme.fonts.body,
      }}
    >
      {/* Top progress rail */}
      <div
        style={{
          width: '100%',
          height: 5,
          backgroundColor: theme.colors.border,
        }}
      >
        <div
          style={{
            width: `${(progress * 100).toFixed(2)}%`,
            height: '100%',
            backgroundColor: theme.colors.accent,
          }}
        />
      </div>

      {/* Subtle slide deck header */}
      {currentIndex > 0 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '18px 68px 0 68px',
            fontSize: 20,
            fontWeight: 600,
            color: theme.colors.textSecondary,
          }}
        >
          <span>Xác suất &amp; Thống kê Ứng dụng</span>
          <span>
            {SCENE_TIMELINE[currentIndex].label} · Slide {currentIndex + 1}/{SCENE_TIMELINE.length}
          </span>
        </div>
      )}
    </div>
  );
};

const SceneWrapper: React.FC<{
  duration: number;
  fadeOut?: boolean;
  children: React.ReactNode;
}> = ({duration, fadeOut = true, children}) => (
  <Fade
    inFrames={14}
    outFrames={fadeOut ? 14 : 0}
    totalFrames={duration}
    style={{position: 'absolute', inset: 0}}
  >
    {children}
  </Fade>
);

export const ProbabilityStatisticsPresentation: React.FC = () => {
  const theme = useVideoTheme();

  const bayesBranches: ProbabilityNode[] = [
    {
      id: 'D',
      label: 'D',
      edgeLabel: '0.02',
      highlight: true,
      color: theme.colors.accent,
      children: [
        {
          id: 'D-pos',
          label: '+',
          edgeLabel: '0.95',
          terminalLabel: 'P(D \\cap +) = 0.019',
          highlight: true,
          color: theme.colors.accent,
        },
        {
          id: 'D-neg',
          label: '-',
          edgeLabel: '0.05',
          terminalLabel: 'P(D \\cap -) = 0.001',
        },
      ],
    },
    {
      id: 'notD',
      label: '\\bar{D}',
      edgeLabel: '0.98',
      children: [
        {
          id: 'notD-pos',
          label: '+',
          edgeLabel: '0.05',
          terminalLabel: 'P(\\bar{D} \\cap +) = 0.049',
          color: theme.colors.tones.warning.ink,
        },
        {
          id: 'notD-neg',
          label: '-',
          edgeLabel: '0.95',
          terminalLabel: 'P(\\bar{D} \\cap -) = 0.931',
        },
      ],
    },
  ];

  const rightColumnStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    width: '100%',
  };

  return (
    <VideoStageLayout>
      <PresentationChrome />

      {/* Slide 1 (0-119): Title Card */}
      <Sequence from={0} durationInFrames={120}>
        <TitleCard
          title="Xác suất & Thống kê"
          subtitle="Từ biến cố ngẫu nhiên đến phân phối chuẩn và hồi quy tuyến tính"
          fadeInFrames={20}
          outFrames={16}
          totalFrames={120}
        />
        <VideoLowerThird
          heading="Bài thuyết trình minh họa"
          subheading="Biến cố · Định lý Bayes · Histogram · Box Plot · Phân phối chuẩn · Hồi quy"
          delayFrames={18}
          outFrames={16}
          totalFrames={120}
        />
      </Sequence>

      {/* Slide 2 (120-299): Events & Conditional Probability */}
      <Sequence from={120} durationInFrames={180}>
        <SceneWrapper duration={180}>
          <SplitFrame
            ratio={[1.12, 1]}
            padding={72}
            gap={32}
            primary={
              <StatVennDiagram
                width={840}
                height={560}
                universeLabel="\Omega"
                highlightRegion="A_AND_B"
                sets={[
                  {id: 'A', label: 'A', color: theme.colors.accent},
                  {id: 'B', label: 'B', color: theme.colors.tones.warning.ink},
                ]}
                regionLabels={{
                  onlyA: '0.35',
                  AandB: '0.15',
                  onlyB: '0.25',
                  outside: '0.25',
                }}
                delayFrames={10}
                durationFrames={34}
              />
            }
            secondary={
              <div style={rightColumnStyle}>
                <VideoStepBadge
                  step={1}
                  label="Biến cố & Xác suất có điều kiện"
                  description="Không gian mẫu và phần giao giữa hai biến cố"
                  delayFrames={0}
                />
                <AlgFormulaReveal
                  caption={
                    <>
                      <span>Công thức cộng với</span>
                      <Latex latex="P(A) = 0.50,\; P(B) = 0.40" fontSize={26} color={theme.colors.textSecondary} />
                    </>
                  }
                  latex="P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0.75"
                  delayFrames={24}
                  fontSize={32}
                  boxed
                />
                <CalloutBox label="Xác suất có điều kiện" delayFrames={62}>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                    <span>Khi biết biến cố B đã xảy ra, không gian mẫu thu hẹp về B:</span>
                    <div>
                      <HighlighterSweep
                        variant="underline"
                        color={theme.colors.accent}
                        delayFrames={92}
                        durationFrames={22}
                        seed="bayes-cond-underline"
                      >
                        <Latex
                          latex="P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{0.15}{0.40} = 0.375"
                          fontSize={28}
                          color={theme.colors.accent}
                        />
                      </HighlighterSweep>
                    </div>
                  </div>
                </CalloutBox>
              </div>
            }
          />
        </SceneWrapper>
      </Sequence>

      {/* Slide 3 (300-509): Probability Tree & Bayes' Theorem */}
      <Sequence from={300} durationInFrames={210}>
        <SceneWrapper duration={210}>
          <SplitFrame
            ratio={[1.12, 1]}
            padding={68}
            gap={32}
            primary={
              <StatProbabilityTree
                rootLabel="\Omega"
                branches={bayesBranches}
                width={900}
                height={620}
                delayFrames={10}
                staggerFrames={24}
              />
            }
            secondary={
              <div style={rightColumnStyle}>
                <VideoStepBadge
                  step={2}
                  label="Sơ đồ cây & Định lý Bayes"
                  description="Bài toán sàng lọc y tế: Dương tính có chắc chắn mắc bệnh?"
                  delayFrames={0}
                />
                <AlgStepDerivation
                  fontSize={26}
                  staggerFrames={30}
                  focusMode="active-bright"
                  steps={[
                    {
                      id: 's1',
                      left: 'P(+)',
                      relation: '=',
                      right: 'P(D)P(+\\mid D) + P(\\bar{D})P(+\\mid \\bar{D})',
                      note: 'Xác suất toàn phần',
                    },
                    {
                      id: 's2',
                      relation: '=',
                      right: '0.019 + 0.049 = 0.068',
                      note: 'Tổng hai nhánh dương tính',
                    },
                    {
                      id: 's3',
                      left: 'P(D\\mid +)',
                      relation: '=',
                      right: '\\frac{0.019}{0.068} \\approx 27.9\\%',
                      accent: 'result',
                      note: 'Xác suất hậu nghiệm Bayes',
                    },
                  ]}
                />
                <CalloutBox
                  label="Trực giác quan trọng"
                  accentColor={theme.colors.tones.warning.ink}
                  delayFrames={108}
                >
                  Dù xét nghiệm chính xác 95%, tỷ lệ bệnh nền thấp (
                  <HighlighterSweep variant="marker" delayFrames={130} durationFrames={18} seed="bayes-2pct">
                    <Latex latex="2\%" fontSize={24} />
                  </HighlighterSweep>
                  ) khiến phần lớn ca dương tính vẫn là dương tính giả.
                </CalloutBox>
              </div>
            }
          />
        </SceneWrapper>
      </Sequence>

      {/* Slide 4 (510-689): Descriptive Statistics & Histogram */}
      <Sequence from={510} durationInFrames={180}>
        <SceneWrapper duration={180}>
          <SplitFrame
            ratio={[1.4, 1]}
            padding={68}
            gap={32}
            primary={
              <StatHistogram
                bins={SCORE_HISTOGRAM_BINS}
                title="Phân bố điểm thi Toán (n = 100 sinh viên)"
                xLabel="Thang điểm"
                yLabel="Tần số"
                showValues
                showPolygon
                intervalNotation
                highlightBins={[3]}
                width={980}
                height={640}
                delayFrames={10}
                staggerFrames={6}
              />
            }
            secondary={
              <div style={rightColumnStyle}>
                <VideoStepBadge
                  step={3}
                  label="Thống kê mô tả"
                  description="Phân bố tần số ghép nhóm & đa giác tần số"
                  delayFrames={0}
                />
                <StaggerGroup
                  layout="row"
                  effect="scale-pop"
                  initialDelayFrames={22}
                  staggerFrames={12}
                  gap={18}
                  style={{width: '100%'}}
                  itemStyle={{flex: 1, minWidth: 0}}
                >
                  <KpiStatCard
                    label="Trung bình mẫu"
                    value={7.16}
                    decimalPlaces={2}
                    suffix=" đ"
                    badge={<Latex latex="\bar{x}" fontSize={22} color={theme.colors.accent} />}
                    compact
                    width="100%"
                    delayFrames={24}
                  />
                  <KpiStatCard
                    label="Độ lệch chuẩn"
                    value={1.33}
                    decimalPlaces={2}
                    suffix=" đ"
                    accentColor={theme.colors.tones.warning.ink}
                    badge={<Latex latex="\sigma" fontSize={22} color={theme.colors.tones.warning.ink} />}
                    compact
                    width="100%"
                    delayFrames={36}
                  />
                </StaggerGroup>
                <CalloutBox label="Đặc trưng trung tâm" delayFrames={64}>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                    <span>
                      Nhóm mốt tập trung ở khoảng <Latex latex="[7, 8)" fontSize={26} color={theme.colors.accent} /> với 29% tổng số bài thi.
                    </span>
                    <span>
                      Trung vị ước lượng đạt <Latex latex="M_e \approx 7.21" fontSize={26} color={theme.colors.accent} />, lệch trái nhẹ.
                    </span>
                  </div>
                </CalloutBox>
              </div>
            }
          />
        </SceneWrapper>
      </Sequence>

      {/* Slide 5 (690-869): Quartiles & Box Plot Comparison */}
      <Sequence from={690} durationInFrames={180}>
        <SceneWrapper duration={180}>
          <SplitFrame
            ratio={[1.35, 1]}
            padding={68}
            gap={32}
            primary={
              <StatBoxPlot
                groups={CLASS_BOXPLOT_GROUPS}
                domain={[3.5, 10]}
                title="So sánh phân bố điểm giữa hai phương pháp học"
                valueLabel="Điểm thi (thang 10)"
                showMean
                showAnnotations
                showIqrBracket
                highlightGroupId="class-b"
                referenceLine={{value: 7.0, label: 'Chuẩn đạt 7.0'}}
                width={940}
                height={630}
                delayFrames={10}
                staggerFrames={14}
              />
            }
            secondary={
              <div style={rightColumnStyle}>
                <VideoStepBadge
                  step={4}
                  label="Tứ phân vị & Biểu đồ hộp"
                  description="So sánh trung vị, độ phân tán và giá trị ngoại lai"
                  delayFrames={0}
                />
                <AlgFormulaReveal
                  caption="Khoảng tứ phân vị đo độ phân tán 50% dữ liệu giữa"
                  latex="\mathrm{IQR} = Q_3 - Q_1"
                  delayFrames={24}
                  fontSize={44}
                  boxed
                />
                <CalloutBox
                  label="Quy tắc ngoại lai Tukey"
                  accentColor={theme.colors.tones.success.ink}
                  delayFrames={58}
                >
                  <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                    <span>Điểm nằm ngoài đoạn sau được gắn nhãn ngoại lai:</span>
                    <Latex
                      latex="\left[Q_1 - 1.5\,\mathrm{IQR},\; Q_3 + 1.5\,\mathrm{IQR}\right]"
                      fontSize={25}
                      color={theme.colors.tones.success.ink}
                    />
                  </div>
                </CalloutBox>
              </div>
            }
          />
        </SceneWrapper>
      </Sequence>

      {/* Slide 6 (870-1064): Standard Normal Distribution & 68-95-99.7 Rule */}
      <Sequence from={870} durationInFrames={195}>
        <SceneWrapper duration={195}>
          <SplitFrame
            ratio={[1.35, 1]}
            padding={68}
            gap={32}
            primary={
              <CalcCoordinatePlane
                xDomain={[-3.6, 3.6]}
                yDomain={[-0.06, 0.48]}
                xTicks={[-3, -2, -1, 0, 1, 2, 3]}
                yTicks={[0.1, 0.2, 0.3, 0.4]}
                xLabel="z"
                yLabel="\varphi(z)"
                width={940}
                height={640}
                ariaLabel="Standard normal distribution bell curve"
              >
                <CalcShadedArea
                  fn={standardNormalPdf}
                  fromX={-2}
                  toX={2}
                  fill="rgba(56, 189, 248, 0.16)"
                  boundaryColor={theme.colors.accent}
                  delayFrames={38}
                  durationFrames={32}
                />
                <CalcShadedArea
                  fn={standardNormalPdf}
                  fromX={-1}
                  toX={1}
                  fill="rgba(56, 189, 248, 0.34)"
                  boundaryColor={theme.colors.accent}
                  delayFrames={66}
                  durationFrames={30}
                />
                <CalcAnimatedCurve
                  fn={standardNormalPdf}
                  fromX={-3.5}
                  toX={3.5}
                  delayFrames={8}
                  durationFrames={32}
                  label="\mathcal{N}(0, 1)"
                  labelOffset={{x: -28, y: -22}}
                />
                <NormalPeakPulse color={theme.colors.accent} />
                <CalcPointMarker
                  x={0}
                  y={standardNormalPdf(0)}
                  label="\mu = 0"
                  labelPosition="top-right"
                  projectToAxes
                  delayFrames={44}
                />
              </CalcCoordinatePlane>
            }
            secondary={
              <div style={rightColumnStyle}>
                <VideoStepBadge
                  step={5}
                  label="Phân phối chuẩn tắc"
                  description="Đường cong hình chuông đối xứng quanh kỳ vọng"
                  delayFrames={0}
                />
                <AlgFormulaReveal
                  caption="Hàm mật độ xác suất chuẩn tắc"
                  latex="\varphi(z) = \frac{1}{\sqrt{2\pi}} \, e^{-\frac{z^2}{2}}"
                  delayFrames={24}
                  fontSize={44}
                  boxed
                />
                <CalloutBox label="Quy tắc thực nghiệm 68 – 95 – 99.7" delayFrames={72}>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                    <Latex
                      latex="P(|Z| \le 1) \approx 68.3\%, \quad P(|Z| \le 2) \approx 95.4\%"
                      fontSize={25}
                      color={theme.colors.accent}
                    />
                    <Latex
                      latex="P(|Z| \le 3) \approx 99.7\%"
                      fontSize={25}
                      color={theme.colors.textSecondary}
                    />
                  </div>
                </CalloutBox>
              </div>
            }
          />
        </SceneWrapper>
      </Sequence>

      {/* Slide 7 (1065-1259): Linear Regression & Summary */}
      <Sequence from={1065} durationInFrames={195}>
        <SceneWrapper duration={195} fadeOut={false}>
          <SplitFrame
            ratio={[1.38, 1]}
            padding={68}
            gap={32}
            primary={
              <StatScatterRegression
                points={STUDY_SCORE_POINTS}
                regression="linear"
                xDomain={[0.5, 9.5]}
                yDomain={[4, 10.5]}
                title="Tương quan giữa giờ tự học và điểm thi"
                xLabel="Giờ tự học / tuần"
                yLabel="Điểm thi"
                showEquation
                showR2
                showResiduals
                showConfidenceBand
                width={960}
                height={640}
                delayFrames={10}
                staggerFrames={3}
                durationFrames={30}
              />
            }
            secondary={
              <div style={rightColumnStyle}>
                <VideoStepBadge
                  step={6}
                  label="Hồi quy tuyến tính & Tổng kết"
                  description="Ước lượng xu hướng bằng bình phương tối thiểu (OLS)"
                  delayFrames={0}
                />
                <AlgFormulaReveal
                  caption="Hàm mục tiêu bình phương tối thiểu"
                  latex="\min_{a,b} \sum_{i=1}^{n} \left(y_i - (ax_i + b)\right)^2"
                  delayFrames={28}
                  fontSize={36}
                  boxed
                />
                <CalloutBox
                  label="Kết luận"
                  accentColor={theme.colors.tones.success.ink}
                  delayFrames={72}
                >
                  Xác suất định lượng sự bất định qua <Latex latex="P(A\mid B)" fontSize={24} /> và phân phối; thống kê biến dữ liệu thực nghiệm thành mô hình dự báo đáng tin cậy.
                </CalloutBox>
              </div>
            }
          />
        </SceneWrapper>
      </Sequence>
    </VideoStageLayout>
  );
};
