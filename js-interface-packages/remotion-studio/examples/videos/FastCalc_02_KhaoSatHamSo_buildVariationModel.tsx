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
import {SplitFrame, VideoFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {
  CalcAnimatedCurve,
  CalcAsymptoteLine,
  CalcCoordinatePlane,
  CalcVariationTable,
} from '@lib/math';
import {
  buildVariationModel,
  computeAsymptotes,
  createFunction,
} from 'fastcalc';
import {fromFastCalcAsymptoteLines, fromFastCalcVariation} from '../../src/lib/compute';

export const RATIONAL_SURVEY_DURATION_FRAMES = 300;

const RationalSurveyScene: React.FC<{view: 'graph' | 'table'}> = ({view}) => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const f = createFunction('(x^2 + 1) / (x - 1)', {id: 'rational-survey'});
    const asym = computeAsymptotes(f, {range: [-3, 5]});
    const asymLines = fromFastCalcAsymptoteLines(asym);
    const model = buildVariationModel(f, [-3, 5]);
    const variation = fromFastCalcVariation(model);
    return {f, asym, asymLines, variation};
  }, []);

  const limits = (
    <Latex
      latex="\text{TCĐ: } x = 1 \qquad \text{TCX: } y = x + 1"
      fontSize={28}
      color={theme.colors.accent}
    />
  );

  if (view === 'table') {
    return (
      <VideoFrame header={<VideoSectionHeader title="Bảng biến thiên" subtitle="y = (x² + 1) / (x − 1) trên đoạn [−3; 5]" />}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'center'}}>
          <CalcVariationTable
            nodes={data.variation.nodes}
            intervals={data.variation.intervals}
            width={1100}
            revealMode="sequential"
            delayFrames={8}
            stepFrames={8}
          />
          {limits}
        </div>
      </VideoFrame>
    );
  }

  return (
    <SplitFrame
      ratio={[1.1, 1.1]}
      primary={
        <Fade inFrames={12}>
          <CalcCoordinatePlane
            targets={[{fn: data.f, fromX: -3, toX: 5, asymptotes: data.asym}]}
            domainOptions={{xDomain: [-3, 5], asymptotes: data.asym, maxAbsY: 16, paddingRatio: 0.12}}
            width={640}
            height={560}
            ariaLabel="Đồ thị hàm phân thức (x^2+1)/(x-1) cùng tiệm cận đứng và tiệm cận xiên"
          >
            {data.asymLines.map((line, idx) => (
              <CalcAsymptoteLine key={idx} {...line} delayFrames={14 + idx * 8} />
            ))}
            <CalcAnimatedCurve
              fn={data.f}
              fromX={-3}
              toX={5}
              asymptotes={data.asym}
              discontinuityThreshold={14}
              delayFrames={10}
              durationFrames={44}
            />
          </CalcCoordinatePlane>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 22, paddingRight: 20}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
            <div style={{color: theme.colors.textSecondary, fontSize: 20}}>Hàm phân thức hữu tỉ · fastcalc</div>
            <Latex latex="y = \frac{x^2 + 1}{x - 1}" mathStyle="display" fontSize={36} color={theme.colors.textPrimary} />
          </div>
          {limits}
        </div>
      }
    />
  );
};

export const RationalSurveyFastCalc: React.FC = () => (
  <PhoneStage>
    <Sequence from={0} durationInFrames={60}>
      <VideoTitleCard
        title="Khảo sát Hàm phân thức"
        subtitle="Tiệm cận và bảng biến thiên"
        fadeInFrames={16}
        outFrames={10}
        totalFrames={60}
      />
    </Sequence>
    <Sequence from={60} durationInFrames={RATIONAL_SURVEY_DURATION_FRAMES - 60}>
      <Sequence durationInFrames={110}>
        <RationalSurveyScene view="graph" />
      </Sequence>
      <Sequence from={110}>
        <RationalSurveyScene view="table" />
      </Sequence>
    </Sequence>
  </PhoneStage>
);
