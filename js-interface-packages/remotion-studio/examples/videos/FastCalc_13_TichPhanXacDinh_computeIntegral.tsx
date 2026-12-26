import React, {useMemo} from 'react';
import {Sequence} from 'remotion';
import {Fade, useVideoTheme} from '@lib/core';
import {Latex, VideoTitleCard} from '@lib/primitives';
import {VideoStageLayout} from '@lib/video';
import {SplitFrame} from '@lib/general';
import {
  CalcAnimatedCurve,
  CalcCoordinatePlane,
  AlgFormulaReveal,
  CalcShadedArea,
} from '@lib/math';
import {computeIntegral, createFunction} from 'fastcalc';

export const DefiniteIntegral: React.FC = () => {
  const theme = useVideoTheme();
  const integralResult = useMemo(() => {
    const fn = createFunction('x^2', {id: 'definite-integral-x-squared'});
    return computeIntegral(fn, {range: [0, 2], steps: 400});
  }, []);

  const areaLatex = useMemo(() => {
    const approx = Number(integralResult.value.toFixed(4));
    return `\\int_0^2 x^2 \\, dx = \\frac{8}{3} \\approx ${approx}`;
  }, [integralResult.value]);

  return (
    <VideoStageLayout>
      {/* Scene 1 (frames 0-59): Title card fades in and fades out */}
      <Sequence from={0} durationInFrames={60}>
        <VideoTitleCard
          title="Definite Integral"
          fadeInFrames={20}
          outFrames={11}
          totalFrames={60}
        />
      </Sequence>

      {/* Scene 2 (frames 60-179): Responsive SplitFrame with graph + LaTeX formula */}
      <Sequence from={60} durationInFrames={120}>
        <SplitFrame
          ratio={[1.35, 1]}
          primary={
            <Fade inFrames={12}>
              <CalcCoordinatePlane
                xDomain={[-0.3, 2.4]}
                yDomain={[-0.3, 4.5]}
                width={920}
                height={680}
                ariaLabel="Graph of f(x) = x^2 from x = 0 to x = 2"
              >
                <CalcShadedArea
                  fn={(x) => x * x}
                  fromX={0}
                  toX={2}
                  delayFrames={40}
                  durationFrames={38}
                />
                <CalcAnimatedCurve
                  fn={(x) => x * x}
                  fromX={-0.2}
                  toX={2.2}
                  delayFrames={8}
                  durationFrames={32}
                  label="f(x) = x^2"
                  labelOffset={{x: -24, y: -26}}
                />
              </CalcCoordinatePlane>
            </Fade>
          }
          secondary={
            <AlgFormulaReveal
              caption={
                <>
                  <span>Area under</span>
                  <Latex
                    latex="f(x) = x^2"
                    fontSize={32}
                    color={theme.colors.textSecondary}
                  />
                  <span>on</span>
                  <Latex
                    latex="[0, 2]"
                    fontSize={32}
                    color={theme.colors.textSecondary}
                  />
                </>
              }
              latex={areaLatex}
              captionDelayFrames={40}
              delayFrames={78}
              fontSize={58}
            />
          }
        />
      </Sequence>
    </VideoStageLayout>
  );
};
