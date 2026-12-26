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
import {PhoneStage} from '../shared/PhoneStage';
import {SplitFrame} from '@lib/general';
import {VideoTitleCard} from '@lib/primitives';
import {
  CalcAnimatedCurve,
  CalcCoordinatePlane,
  CalcPointMarker,
  CalcTangentLine,
} from '@lib/math';
import {computeDerivative, createFunction, solveTangentLines} from 'fastcalc';

export const TANGENT_THROUGH_DURATION_FRAMES = 220;

const TangentThroughScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const f = createFunction('x^2', {id: 'tan-parabola'});
    const deriv = computeDerivative(f);
    const res = solveTangentLines(f, {through: [1, -3], range: [-4, 5]});
    return {f, deriv, res};
  }, []);

  return (
    <SplitFrame
      ratio={[1.25, 1]}
      primary={
        <Fade inFrames={10}>
          <CalcCoordinatePlane
            targets={[{fn: data.f, fromX: -2.6, toX: 3.8}, [1, -3]]}
            domainOptions={{xDomain: [-3, 4.8], paddingRatio: 0.14}}
            width={700}
            height={560}
            ariaLabel="Hai tiếp tuyến của parabol y = x^2 đi qua điểm A(1, -3)"
          >
            <CalcAnimatedCurve fn={data.f} fromX={-2.6} toX={3.8} delayFrames={6} durationFrames={30} />
            <CalcPointMarker
              at={[1, -3]}
              label="A(1, -3)"
              labelPosition="bottom-right"
              color={theme.colors.accent}
              projectToAxes
              delayFrames={16}
            />
            {data.res.tangents.map((t, idx) => (
              <React.Fragment key={idx}>
                <CalcTangentLine
                  fn={data.f}
                  derivativeFn={data.deriv}
                  x0={t.contactPoint[0]}
                  span={5.2}
                  color={idx === 0 ? theme.colors.tones.warning.ink : theme.colors.tones.success.ink}
                  delayFrames={36 + idx * 14}
                  durationFrames={30}
                />
                <CalcPointMarker
                  at={t.contactPoint}
                  label={`M_${idx + 1}(${Number(t.contactPoint[0].toFixed(2))}, ${Number(t.contactPoint[1].toFixed(2))})`}
                  color={idx === 0 ? theme.colors.tones.warning.ink : theme.colors.tones.success.ink}
                  labelPosition="top-left"
                  delayFrames={32 + idx * 14}
                />
              </React.Fragment>
            ))}
          </CalcCoordinatePlane>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, paddingRight: 24}}>
          <Latex latex="y = x^2 \quad \text{qua } A(1, -3)" mathStyle="display" fontSize={34} color={theme.colors.textPrimary} />
          <div style={{padding: '14px 18px', borderRadius: 14, border: `1px solid ${theme.colors.border}`, background: theme.colors.surface}}>
            <div style={{color: theme.colors.textSecondary, fontSize: 18, marginBottom: 8}}>Số tiếp tuyến tìm được · fastcalc</div>
            <Latex
              latex={`\\text{Số tiếp tuyến: } ${data.res.count} \\quad (x_0 \\in \\{-1, 3\\})`}
              mathStyle="display"
              fontSize={24}
              color={theme.colors.accent}
            />
          </div>
          {data.res.tangents.map((t, idx) => (
            <div
              key={idx}
              style={{
                padding: '14px 18px',
                borderRadius: 14,
                border: `1px solid ${theme.colors.border}`,
                background: theme.colors.surface,
              }}
            >
              <Latex
                latex={t.latex}
                mathStyle="display"
                fontSize={28}
                color={idx === 0 ? theme.colors.tones.warning.ink : theme.colors.tones.success.ink}
              />
            </div>
          ))}
        </div>
      }
    />
  );
};

export const TangentThroughPointFastCalc: React.FC = () => (
  <PhoneStage>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Tiếp tuyến Đi qua Một điểm"
        subtitle="Các tiếp tuyến của parabol đi qua A(1; −3)"
        fadeInFrames={14}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={TANGENT_THROUGH_DURATION_FRAMES - 50}>
      <TangentThroughScene />
    </Sequence>
  </PhoneStage>
);
