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

export const TANGENT_SLOPE_DURATION_FRAMES = 220;

const TangentSlopeScene: React.FC = () => {
  const theme = useVideoTheme();
  const data = useMemo(() => {
    const f = createFunction('x^3 - 3*x', {id: 'tan-parallel'});
    const deriv = computeDerivative(f);
    const res = solveTangentLines(f, {parallelTo: 'y = 9*x - 1', range: [-4, 4]});
    return {f, deriv, res};
  }, []);

  return (
    <SplitFrame
      ratio={[1.25, 1]}
      primary={
        <Fade inFrames={10}>
          <CalcCoordinatePlane
            targets={[{fn: data.f, fromX: -2.8, toX: 2.8}]}
            domainOptions={{xDomain: [-5.5, 5.5], paddingRatio: 0.14}}
            width={700}
            height={560}
            ariaLabel="Hai tiếp tuyến song song với đường thẳng y = 9x - 1"
          >
            <CalcAnimatedCurve fn={data.f} fromX={-2.8} toX={2.8} delayFrames={6} durationFrames={30} />
            <CalcAnimatedCurve
              fn={(x) => 9 * x - 1}
              fromX={-2.5}
              toX={2.5}
              stroke={theme.colors.textSecondary}
              strokeWidth={2.4}
              dashed
              delayFrames={16}
              durationFrames={24}
            />
            {data.res.tangents.map((t, idx) => (
              <React.Fragment key={idx}>
                <CalcTangentLine
                  fn={data.f}
                  derivativeFn={data.deriv}
                  x0={t.contactPoint[0]}
                  span={12}
                  color={idx === 0 ? theme.colors.tones.warning.ink : theme.colors.tones.success.ink}
                  delayFrames={36 + idx * 14}
                  durationFrames={30}
                />
                <CalcPointMarker
                  at={t.contactPoint}
                  label={`M_${idx + 1}(${Number(t.contactPoint[0].toFixed(2))}, ${Number(t.contactPoint[1].toFixed(2))})`}
                  color={idx === 0 ? theme.colors.tones.warning.ink : theme.colors.tones.success.ink}
                  labelPosition={idx === 0 ? 'bottom-left' : 'top-left'}
                  labelOffset={idx === 0 ? 36 : undefined}
                  delayFrames={32 + idx * 14}
                />
              </React.Fragment>
            ))}
          </CalcCoordinatePlane>
        </Fade>
      }
      secondary={
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, paddingRight: 24}}>
          <Latex latex="y = x^3 - 3x; \quad \text{tiếp tuyến} \parallel d: y = 9x - 1" mathStyle="display" fontSize={30} color={theme.colors.textPrimary} />
          <div style={{padding: '14px 18px', borderRadius: 14, border: `1px solid ${theme.colors.border}`, background: theme.colors.surface}}>
            <div style={{color: theme.colors.textSecondary, fontSize: 18, marginBottom: 8}}>Giải phương trình tiếp điểm · fastcalc</div>
            <Latex latex="y'(x_0) = 3x_0^2 - 3 = 9 \iff x_0 = \pm 2" mathStyle="display" fontSize={24} color={theme.colors.accent} />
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

export const TangentSlopeFastCalc: React.FC = () => (
  <PhoneStage>
    <Sequence from={0} durationInFrames={50}>
      <VideoTitleCard
        title="Tiếp tuyến Song song / Hệ số góc"
        subtitle="Tiếp tuyến song song với đường thẳng y = 9x − 1"
        fadeInFrames={14}
        outFrames={10}
        totalFrames={50}
      />
    </Sequence>
    <Sequence from={50} durationInFrames={TANGENT_SLOPE_DURATION_FRAMES - 50}>
      <TangentSlopeScene />
    </Sequence>
  </PhoneStage>
);
