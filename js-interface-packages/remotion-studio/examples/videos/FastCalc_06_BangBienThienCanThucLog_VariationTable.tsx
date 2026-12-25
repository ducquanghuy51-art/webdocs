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
import {CalcVariationTable} from '@lib/math';
import {computeDomain} from 'fastcalc';

export const VARIATION_RADICAL_LOG_DURATION_FRAMES = 240;

const VariationRadicalLogScene: React.FC = () => {
  const theme = useVideoTheme();
  const domainInfo = useMemo(() => computeDomain('sqrt(x^2 - 4)'), []);

  return (
    <VideoFrame header={<VideoSectionHeader title="Bảng biến thiên Căn thức & Lôgarit" subtitle="Miền cấm xác định (shadeForbidden) và biên không khả vi" />}>
      <div style={{display: 'flex', flexDirection: 'column', gap: 28, alignItems: 'center', width: '100%'}}>
        <Fade inFrames={12}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center'}}>
            <Latex latex={`y = \\sqrt{x^2 - 4} \\quad (\\text{TXĐ: } ${domainInfo.latex ?? '(-\\infty,-2]\\cup[2,+\\infty)'})`} mathStyle="display" fontSize={26} color={theme.colors.textPrimary} />
            <CalcVariationTable
              width={1120}
              nodes={[
                {x: '-\\infty', derivativeMark: 'none', yValue: '+\\infty', yPosition: 'top'},
                {x: '-2', derivativeMark: 'double-bar', yDoubleBar: false, yValue: '0', yPosition: 'bottom'},
                {x: '2', derivativeMark: 'double-bar', yDoubleBar: false, yValue: '0', yPosition: 'bottom'},
                {x: '+\\infty', derivativeMark: 'none', yValue: '+\\infty', yPosition: 'top'},
              ]}
              intervals={[
                {sign: '-', trend: 'down'},
                {sign: 'none', trend: 'flat', shadeForbidden: true},
                {sign: '+', trend: 'up'},
              ]}
              revealMode="sequential"
              delayFrames={6}
              stepFrames={10}
            />
          </div>
        </Fade>
        <Fade inFrames={14} delayFrames={45}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center'}}>
            <Latex latex="y = x \ln x \quad (x > 0,\; \text{cực tiểu tại } x = e^{-1})" mathStyle="display" fontSize={26} color={theme.colors.textPrimary} />
            <CalcVariationTable
              width={1120}
              nodes={[
                {
                  x: '0',
                  derivativeMark: 'double-bar',
                  yDoubleBar: true,
                  yRight: '0',
                  yRightPosition: 'top',
                },
                {x: 'e^{-1}', derivativeMark: '0', yValue: '-e^{-1}', yPosition: 'bottom'},
                {x: '+\\infty', derivativeMark: 'none', yValue: '+\\infty', yPosition: 'top'},
              ]}
              intervals={[
                {sign: '-', trend: 'down'},
                {sign: '+', trend: 'up'},
              ]}
              highlightColumn={1}
              revealMode="sequential"
              delayFrames={48}
              stepFrames={10}
            />
          </div>
        </Fade>
      </div>
    </VideoFrame>
  );
};

export const VariationTableRadicalLogFastCalc: React.FC = () => (
  <VideoStageLayout>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="CalcVariationTable · Căn thức & Lôgarit"
        subtitle="Gạch chéo miền cấm và tách gạch đôi y' tại biên"
        fadeInFrames={14}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={VARIATION_RADICAL_LOG_DURATION_FRAMES - 50}>
      <VariationRadicalLogScene />
    </Sequence>
  </VideoStageLayout>
);
