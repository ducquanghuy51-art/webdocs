import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  Fade,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
} from '@lib/primitives';
import {
  VideoStageLayout,
} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {CalcAnimatedCurve, CalcCoordinatePlane} from '@lib/math';
import {computeFourierSeries} from 'fastcalc';

export const FOURIER_FASTCALC_DURATION_FRAMES = 300;

const FourierFastCalcScene: React.FC = () => {
  const theme = useVideoTheme();
  const series = useMemo(() => {
    const s3 = computeFourierSeries((x) => x, {range: [-Math.PI, Math.PI], harmonics: 3});
    const s8 = computeFourierSeries((x) => x, {range: [-Math.PI, Math.PI], harmonics: 8});
    return {s3, s8};
  }, []);

  return (
    <SplitFrame
      ratio={[1.25, 1]}
      primary={
        <Fade inFrames={12}>
          <CalcCoordinatePlane
            targets={[{fn: (x) => x, fromX: -Math.PI, toX: Math.PI}, {fn: series.s8, fromX: -Math.PI, toX: Math.PI}]}
            domainOptions={{xDomain: [-Math.PI, Math.PI], paddingRatio: 0.14}}
            xTickFormat="pi"
            width={920}
            height={700}
            ariaLabel="Xấp xỉ chuỗi Fourier bậc 3 và bậc 8 cho hàm f(x) = x trên [-pi, pi]"
          >
            <CalcAnimatedCurve
              fn={(x) => x}
              fromX={-Math.PI}
              toX={Math.PI}
              stroke={theme.colors.textSecondary}
              strokeWidth={2.5}
              dashed
              delayFrames={6}
              durationFrames={24}
            />
            <CalcAnimatedCurve
              fn={series.s3}
              fromX={-Math.PI}
              toX={Math.PI}
              stroke={theme.colors.tones.warning.ink}
              strokeWidth={3.5}
              delayFrames={24}
              durationFrames={36}
            />
            <CalcAnimatedCurve
              fn={series.s8}
              fromX={-Math.PI}
              toX={Math.PI}
              stroke={theme.colors.accent}
              strokeWidth={4.5}
              delayFrames={52}
              durationFrames={40}
            />
          </CalcCoordinatePlane>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, paddingRight: 24}}>
          <div>
            <div style={{color: theme.colors.textSecondary, fontSize: 20, marginBottom: 6}}>Khai triển chuỗi Fourier · fastcalc</div>
            <Latex latex="f(x) = x, \quad x \in [-\pi, \pi]" fontSize={36} color={theme.colors.textPrimary} />
          </div>
          <div style={{padding: '16px 20px', borderRadius: 14, border: `1px solid ${theme.colors.border}`, background: theme.colors.surface}}>
            <Latex
              latex="S_N(x) = \sum_{n=1}^{N} b_n \sin(nx), \quad b_n = \frac{2(-1)^{n+1}}{n}"
              fontSize={24}
              color={theme.colors.accent}
            />
          </div>
          <div style={{padding: '16px 20px', borderRadius: 14, border: `1px solid ${theme.colors.border}`, background: theme.colors.surface}}>
            <div style={{color: theme.colors.tones.warning.ink, fontSize: 20, marginBottom: 8}}>
              <Latex latex={`N = 3: \\; b_1 = ${series.s8.bn[0]?.toFixed(3)}, \\; b_2 = ${series.s8.bn[1]?.toFixed(3)}, \\; b_3 = ${series.s8.bn[2]?.toFixed(3)}`} fontSize={22} color={theme.colors.tones.warning.ink} />
            </div>
            <div style={{color: theme.colors.accent, fontSize: 20}}>
              <Latex latex={`S_8(1) \\approx ${series.s8.evaluate(1).toFixed(4)}`} fontSize={24} color={theme.colors.accent} />
            </div>
          </div>
        </div>
      }
    />
  );
};

export const FourierFastCalc: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard
        title="Chuỗi Fourier & Hiện tượng Gibbs"
        subtitle="computeFourierSeries trực tiếp trên CalcCoordinatePlane"
        fadeInFrames={16}
        outFrames={10}
        totalFrames={60}
      />
    </Sequence>
    <Sequence from={60} durationInFrames={FOURIER_FASTCALC_DURATION_FRAMES - 60}>
      <FourierFastCalcScene />
    </Sequence>
  </VideoStageLayout>
);
