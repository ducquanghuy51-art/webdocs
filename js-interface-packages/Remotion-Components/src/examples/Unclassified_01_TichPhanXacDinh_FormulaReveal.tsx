import React from 'react';
import {Sequence} from 'remotion';
import {Fade, Latex, StageLayout, useVideoTheme} from '@lib/core';
import {SplitFrame, TitleCard} from '@lib/general';
import {
  AnimatedCurve,
  CoordinatePlane,
  FormulaReveal,
  ShadedArea,
} from '@lib/math';

export const DefiniteIntegral: React.FC = () => {
  const theme = useVideoTheme();

  return (
    <StageLayout>
      {/* Scene 1 (frames 0-59): Title card fades in and fades out */}
      <Sequence from={0} durationInFrames={60}>
        <TitleCard
          title="Definite Integral"
          fadeInFrames={20}
          fadeOutEndFrames={11}
          totalFrames={60}
        />
      </Sequence>

      {/* Scene 2 (frames 60-179): Responsive SplitFrame with graph + LaTeX formula */}
      <Sequence from={60} durationInFrames={120}>
        <SplitFrame
          ratio={[1.35, 1]}
          left={
            <Fade inFrames={12}>
              <CoordinatePlane
                xDomain={[-0.3, 2.4]}
                yDomain={[-0.3, 4.5]}
                width={920}
                height={680}
                ariaLabel="Graph of f(x) = x^2 from x = 0 to x = 2"
              >
                <ShadedArea
                  fn={(x) => x * x}
                  fromX={0}
                  toX={2}
                  delayFrames={40}
                  durationFrames={38}
                />
                <AnimatedCurve
                  fn={(x) => x * x}
                  fromX={-0.2}
                  toX={2.2}
                  delayFrames={8}
                  durationFrames={32}
                  label="f(x) = x^2"
                  labelOffset={{x: -24, y: -26}}
                />
              </CoordinatePlane>
            </Fade>
          }
          right={
            <FormulaReveal
              caption={
                <>
                  <span>Area under</span>
                  <Latex
                    latex="f(x) = x^2"
                    fontSize={32}
                    color={theme.colors.textMuted}
                  />
                  <span>on</span>
                  <Latex
                    latex="[0, 2]"
                    fontSize={32}
                    color={theme.colors.textMuted}
                  />
                </>
              }
              latex="\int_0^2 x^2 \, dx = \frac{8}{3}"
              captionDelayFrames={40}
              delayFrames={78}
              fontSize={64}
            />
          }
        />
      </Sequence>
    </StageLayout>
  );
};
