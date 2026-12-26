import React, {useMemo} from 'react';
import {Sequence} from 'remotion';
import {Fade, useVideoTheme} from '@lib/core';
import {Latex, VideoTitleCard} from '@lib/primitives';
import {PhoneStage} from '../shared/PhoneStage';
import {SplitFrame} from '@lib/general';
import {
  StatConfidenceIntervalPlot,
  StatContinuousDistExplorer,
  StatHypothesisTestStage,
} from '@lib/charts';
import {statContinuousDist, statHypothesisTest} from 'faststats';

export const FASTSTATS_HYPOTHESIS_DURATION_FRAMES = 360;

export const FastStatsHypothesisTestVideo: React.FC = () => {
  const theme = useVideoTheme();

  const {zTest, distInfo} = useMemo(() => {
    // Mẫu 64 giá trị có trung bình đúng bằng 52,4; độ lệch chuẩn tổng thể σ = 8 đã biết.
    const sample = Array.from({length: 64}, (_, i) => 52.4 + (i % 2 === 0 ? 8 : -8));
    const zRes = statHypothesisTest('z-test', {sample, mu0: 50, sigma: 8}, {alpha: 0.05});
    const dist = statContinuousDist(
      'normal',
      {mu: 0, sigma: 1},
      {between: [-1.96, 1.96], quantile: 0.975},
    );
    return {
      zTest: zRes,
      distInfo: dist,
    };
  }, []);

  return (
    <PhoneStage>
      <Sequence from={0} durationInFrames={75}>
        <VideoTitleCard
          title="Kiểm định Giả thuyết & Phân phối Chuẩn"
          subtitle="Kiểm định Z một mẫu: n = 64, σ = 8, μ₀ = 50"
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
                width={620}
                height={460}
                title="Miền bác bỏ α = 0.05 (kiểm định Z hai phía)"
                tailMode="two-tailed"
                criticalValue={1.96}
                observedStat={zTest.statistic}
                pValue={Number(zTest.pValue.toFixed(4))}
                alpha={0.05}
              />
            </Fade>
          }
          secondary={
            <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
              {[
                'H_0: \\mu = 50 \\qquad H_1: \\mu \\neq 50',
                `z = \\dfrac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}} = \\dfrac{52{,}4 - 50}{8 / \\sqrt{64}} = ${zTest.statistic.toFixed(1).replace('.', '{,}')}`,
                '|z| > 1{,}96 \\Rightarrow \\text{bác bỏ } H_0',
              ].map((latex) => (
                <Latex key={latex} latex={latex} mathStyle="display" fontSize={26} color={theme.colors.textPrimary} />
              ))}
            </div>
          }
        />
      </Sequence>

      <Sequence from={220} durationInFrames={140}>
        <SplitFrame
          ratio={[1.15, 1]}
          primary={
            <StatContinuousDistExplorer
              dist="normal"
              width={620}
              height={400}
              params={{mu: 0, sigma: 1}}
              title="Phân phối Chuẩn tắc N(0, 1)"
              shadeRange={[-1.96, 1.96]}
              quantileX={distInfo.quantile}
            />
          }
          secondary={
            <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
              <StatConfidenceIntervalPlot
                width={520}
                height={260}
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
    </PhoneStage>
  );
};
