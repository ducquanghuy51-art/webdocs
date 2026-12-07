var e=`import React from 'react';\r
import {Sequence} from 'remotion';\r
import {Fade, Latex, StageLayout, useVideoTheme} from '@lib/core';\r
import {SplitFrame, TitleCard} from '@lib/general';\r
import {\r
  AnimatedCurve,\r
  CoordinatePlane,\r
  FormulaReveal,\r
  ShadedArea,\r
} from '@lib/math';\r
\r
export const DefiniteIntegral: React.FC = () => {\r
  const theme = useVideoTheme();\r
\r
  return (\r
    <StageLayout>\r
      {/* Scene 1 (frames 0-59): Title card fades in and fades out */}\r
      <Sequence from={0} durationInFrames={60}>\r
        <TitleCard\r
          title="Definite Integral"\r
          fadeInFrames={20}\r
          fadeOutEndFrames={11}\r
          totalFrames={60}\r
        />\r
      </Sequence>\r
\r
      {/* Scene 2 (frames 60-179): Responsive SplitFrame with graph + LaTeX formula */}\r
      <Sequence from={60} durationInFrames={120}>\r
        <SplitFrame\r
          ratio={[1.35, 1]}\r
          left={\r
            <Fade inFrames={12}>\r
              <CoordinatePlane\r
                xDomain={[-0.3, 2.4]}\r
                yDomain={[-0.3, 4.5]}\r
                width={920}\r
                height={680}\r
                ariaLabel="Graph of f(x) = x^2 from x = 0 to x = 2"\r
              >\r
                <ShadedArea\r
                  fn={(x) => x * x}\r
                  fromX={0}\r
                  toX={2}\r
                  delayFrames={40}\r
                  durationFrames={38}\r
                />\r
                <AnimatedCurve\r
                  fn={(x) => x * x}\r
                  fromX={-0.2}\r
                  toX={2.2}\r
                  delayFrames={8}\r
                  durationFrames={32}\r
                  label="f(x) = x^2"\r
                  labelOffset={{x: -24, y: -26}}\r
                />\r
              </CoordinatePlane>\r
            </Fade>\r
          }\r
          right={\r
            <FormulaReveal\r
              caption={\r
                <>\r
                  <span>Area under</span>\r
                  <Latex\r
                    latex="f(x) = x^2"\r
                    fontSize={32}\r
                    color={theme.colors.textMuted}\r
                  />\r
                  <span>on</span>\r
                  <Latex\r
                    latex="[0, 2]"\r
                    fontSize={32}\r
                    color={theme.colors.textMuted}\r
                  />\r
                </>\r
              }\r
              latex="\\int_0^2 x^2 \\, dx = \\frac{8}{3}"\r
              captionDelayFrames={40}\r
              delayFrames={78}\r
              fontSize={64}\r
            />\r
          }\r
        />\r
      </Sequence>\r
    </StageLayout>\r
  );\r
};\r
`;export{e as default};