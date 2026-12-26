import React, {useMemo} from 'react';
import {
  Sequence} from 'remotion';
import {
  Fade,
  useVideoTheme,
} from '@lib/core';
import {
  Latex,
  VideoSectionHeader,
} from '@lib/primitives';
import {PhoneStage} from '../shared/PhoneStage';
import {VideoFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {CalcSignTable} from '@lib/math';
import {buildSignTable, createFunction, solveEquation} from 'fastcalc';
import {fromFastCalcSignTable} from '../../src/lib/compute';

export const SIGN_QUADRATIC_DURATION_FRAMES = 220;

const SignQuadraticScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const eq = solveEquation('x^2 - 2*x - 1 = 0');
    const r1 = eq.solutions[0]?.latex ?? '1 - \\sqrt{2}';
    const r2 = eq.solutions[1]?.latex ?? '1 + \\sqrt{2}';

    const quad = createFunction('x^2 - 4*x + 3', {id: 'st-quad'});
    const autoTable = fromFastCalcSignTable(buildSignTable(quad, [-2, 6]), 'x^2 - 4x + 3');
    return {r1, r2, autoTable};
  }, []);

  return (
    <VideoFrame header={<VideoSectionHeader title="Bảng xét dấu Tam thức bậc hai" subtitle="Trong trái, ngoài cùng" />}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center', width: '100%'}}>
        <Sequence durationInFrames={85} layout="none">
        <Fade inFrames={12}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center'}}>
            <Latex
              latex={`f(x) = x^2 - 2x - 1 \\quad (\\text{nghiệm: } ${data.r1},\\; ${data.r2})`}
              mathStyle="display"
              fontSize={26}
              color={theme.colors.textPrimary}
            />
            <CalcSignTable
              width={1120}
              xValues={['-\\infty', data.r1, data.r2, '+\\infty']}
              highlightSigns="+"
              rows={[
                {label: 'x^2 - 2x - 1', marks: ['0', '0'], signs: ['+', '-', '+']},
              ]}
              delayFrames={6}
              staggerFrames={12}
            />
          </div>
        </Fade>
        </Sequence>
        <Sequence from={85} layout="none">
        <Fade inFrames={14}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center'}}>
            <Latex
              latex="g(x) = x^2 - 4x + 3 \le 0 \iff x \in [1; 3]"
              mathStyle="display"
              fontSize={26}
              color={theme.colors.textPrimary}
            />
            <CalcSignTable
              width={1120}
              xValues={data.autoTable.xValues}
              rows={data.autoTable.rows}
              highlightSigns="-"
              delayFrames={8}
              staggerFrames={12}
            />
          </div>
        </Fade>
        </Sequence>
      </div>
    </VideoFrame>
  );
};

export const SignTableQuadraticFastCalc: React.FC = () => (
  <PhoneStage>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Xét dấu tam thức bậc hai"
        subtitle="Nghiệm vô tỷ và tập nghiệm bất phương trình bậc hai"
        fadeInFrames={14}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={SIGN_QUADRATIC_DURATION_FRAMES - 50}>
      <SignQuadraticScene />
    </Sequence>
  </PhoneStage>
);
