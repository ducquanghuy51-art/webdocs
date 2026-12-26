import React, {useMemo} from 'react';
import {Sequence} from 'remotion';
import {Fade, useVideoTheme} from '@lib/core';
import {Latex, VideoTitleCard} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {
  StatConfidenceIntervalPlot,
  StatContinuousDistExplorer,
  StatHypothesisTestStage,
  StatSymbolicStepsCard,
} from '@lib/charts';
import {formatSymbolicSteps, statContinuousDist, statHypothesisTest} from 'faststats';
import {fromFastStatsSymbolicSteps} from '../../src/lib/compute';

export const FASTSTATS_HYPOTHESIS_DURATION_FRAMES = 360;

export const FastStatsHypothesisTestVideo: React.FC = () => {
  const theme = useVideoTheme();

  const {zTest, distInfo, stepsProps} = useMemo(() => {
    const zRes = statHypothesisTest(
      'z-test',
      {mean: 52.4, mu0: 50, stdDev: 8, n: 64},
      {alpha: 0.05},
    );
    const dist = statContinuousDist(
      'normal',
      {mean: 0, stdDev: 1},
      {between: [-1.96, 1.96], quantile: 0.975},
    );
    const sym = formatSymbolicSteps(
      'Kiểm định Z (một mẫu)',
      {xBar: 52.4, mu0: 50, sigma: 8, n: 64},
      Number(zRes.statistic.toFixed(3)),
    );
    return {
      zTest: zRes,
      distInfo: dist,
      stepsProps: fromFastStatsSymbolicSteps(sym),
    };
  }, []);

  return (
    <VideoStageLayout>
      <Sequence from={0} durationInFrames={75}>
        <VideoTitleCard
          title="Kiểm định Giả thuyết & Phân phối Chuẩn"
          subtitle="Tính toán trực tiếp từ faststats (statHypothesisTest · statContinuousDist)"
          fadeInFrames={16}
          outFrames={12}
          totalFrames={75}
        />
      </Sequence>

      <Sequence from={75} durationInFrames={145}>
        <SplitFrame
          ratio={[1.25, 1]}
          primary={
            <Fade inFrames={14}>
              <StatHypothesisTestStage
                title="Miền bác bỏ α = 0.05 (Two-tailed Z-test)"
                tailMode="two-tailed"
                criticalValue={1.96}
                observedStat={zTest.statistic}
                pValue={zTest.pValue}
                alpha={0.05}
              />
            </Fade>
          }
          secondary={<StatSymbolicStepsCard {...stepsProps} delayFrames={10} />}
        />
      </Sequence>

      <Sequence from={220} durationInFrames={140}>
        <SplitFrame
          ratio={[1.15, 1]}
          primary={
            <StatContinuousDistExplorer
              dist="normal"
              params={{mean: 0, stdDev: 1}}
              title="Phân phối Chuẩn tắc N(0, 1)"
              shadeRange={[-1.96, 1.96]}
              quantileX={distInfo.quantile}
            />
          }
          secondary={
            <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
              <StatConfidenceIntervalPlot
                title="Khoảng tin cậy 95%"
                referenceValue={50}
                intervals={[
                  {label: 'Mẫu n = 64', estimate: 52.4, lower: 50.44, upper: 54.36},
                ]}
              />
              <Latex
                latex={`z_{\\text{obs}} = ${zTest.statistic.toFixed(2)},\\; p = ${zTest.pValue.toFixed(4)}`}
                fontSize={24}
                color={theme.colors.accent}
              />
            </div>
          }
        />
      </Sequence>
    </VideoStageLayout>
  );
};
