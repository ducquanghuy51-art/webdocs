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
import {
  VideoStageLayout,
} from '@lib/video';
import {VideoFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {CalcSignTable} from '@lib/math';
import {solveEquation} from 'fastcalc';

export const SIGN_RATIONAL_DURATION_FRAMES = 220;

const SignRationalScene: React.FC = () => {
  const theme = useVideoTheme();
  const fracRoot = useMemo(() => {
    const eq = solveEquation('2*x - 5 = 0');
    return eq.solutions[0]?.latex ?? '\\frac{5}{2}';
  }, []);

  return (
    <VideoFrame header={<VideoSectionHeader title="Bảng xét dấu Tích – Thương Phân thức" subtitle="Phân biệt nghiệm tử (0) và nghiệm mẫu (||) với phân số đồng bộ" />}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center', width: '100%'}}>
        <Fade inFrames={10}>
          <Latex
            latex="f(x) = \frac{(x^2 - 4)(2x - 5)}{(x - 1)(x + 3)} > 0"
            mathStyle="display"
            fontSize={34}
            color={theme.colors.accent}
          />
        </Fade>
        <Fade inFrames={14} delayFrames={16}>
          <CalcSignTable
            width={1220}
            xValues={['-\\infty', '-3', '-2', '1', '2', fracRoot, '+\\infty']}
            highlightSigns="+"
            rows={[
              {label: 'x^2 - 4', marks: ['|', '0', '|', '0', '|'], signs: ['+', '+', '-', '-', '+', '+']},
              {label: '2x - 5', marks: ['|', '|', '|', '|', '0'], signs: ['-', '-', '-', '-', '-', '+']},
              {label: 'x + 3', marks: ['0', '|', '|', '|', '|'], signs: ['-', '+', '+', '+', '+', '+']},
              {label: 'x - 1', marks: ['|', '|', '0', '|', '|'], signs: ['-', '-', '-', '+', '+', '+']},
              {
                label: 'f(x) = \\frac{(x^2-4)(2x-5)}{(x-1)(x+3)}',
                marks: ['double-bar', '0', 'double-bar', '0', '0'],
                signs: ['+', '-', '+', '-', '+', '-'],
              },
            ]}
            delayFrames={18}
            staggerFrames={10}
          />
        </Fade>
        <Fade inFrames={12} delayFrames={90}>
          <Latex
            latex={`S = (-\\infty, -3) \\cup (-2, 1) \\cup \\left(2, ${fracRoot}\\right)`}
            mathStyle="display"
            fontSize={28}
            color={theme.colors.tones.success.ink}
          />
        </Fade>
      </div>
    </VideoFrame>
  );
};

export const SignTableRationalFastCalc: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="CalcSignTable · Tích – Thương"
        subtitle="Xét dấu đa nhân tử và nghiệm phân số trong fastcalc"
        fadeInFrames={14}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={SIGN_RATIONAL_DURATION_FRAMES - 50}>
      <SignRationalScene />
    </Sequence>
  </VideoStageLayout>
);
