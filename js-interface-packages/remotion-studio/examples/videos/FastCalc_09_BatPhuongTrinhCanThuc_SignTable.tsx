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
import {computeDomain} from 'fastcalc';

export const SIGN_RADICAL_DURATION_FRAMES = 220;

const SignRadicalScene: React.FC = () => {
  const theme = useVideoTheme();
  const domainInfo = useMemo(() => computeDomain('sqrt(4*x^2 - 25)'), []);

  return (
    <VideoFrame header={<VideoSectionHeader title="Bảng xét dấu Hàm chứa Căn thức" subtitle="computeDomain + miền cấm xác định (forbidden) & biên phân số" />}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'center', width: '100%'}}>
        <Fade inFrames={10}>
          <Latex
            latex={`f(x) = \\frac{\\sqrt{4x^2 - 25}}{x - 3} \\ge 0 \\quad (\\text{TXĐ: } ${domainInfo.latex ?? '(-\\infty,-\\frac{5}{2}]\\cup[\\frac{5}{2},+\\infty)'}\\setminus\\{3\\})`}
            mathStyle="display"
            fontSize={28}
            color={theme.colors.accent}
          />
        </Fade>
        <Fade inFrames={14} delayFrames={16}>
          <CalcSignTable
            width={1160}
            xValues={['-\\infty', '-\\frac{5}{2}', '\\frac{5}{2}', '3', '+\\infty']}
            highlightSigns="+"
            rows={[
              {label: '\\sqrt{4x^2 - 25}', marks: ['0', '0', '|'], signs: ['+', 'forbidden', '+', '+']},
              {label: 'x - 3', marks: ['|', '|', '0'], signs: ['-', 'forbidden', '-', '+']},
              {
                label: 'f(x) = \\frac{\\sqrt{4x^2 - 25}}{x - 3}',
                marks: ['0', '0', 'double-bar'],
                signs: ['-', 'forbidden', '-', '+'],
              },
            ]}
            delayFrames={18}
            staggerFrames={12}
          />
        </Fade>
        <Fade inFrames={12} delayFrames={80}>
          <Latex
            latex="S = \left\{-\frac{5}{2},\; \frac{5}{2}\right\} \cup (3, +\infty)"
            mathStyle="display"
            fontSize={28}
            color={theme.colors.tones.success.ink}
          />
        </Fade>
      </div>
    </VideoFrame>
  );
};

export const SignTableRadicalFastCalc: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="CalcSignTable · Căn thức & Miền cấm"
        subtitle="Gạch chéo miền không xác định và phân số đồng bộ"
        fadeInFrames={14}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={SIGN_RADICAL_DURATION_FRAMES - 50}>
      <SignRadicalScene />
    </Sequence>
  </VideoStageLayout>
);
