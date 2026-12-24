import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {DiscretePMFChartRenderer} from '@webdocs/domain-visuals/renderers';

export interface DiscretePMFOutcome {
  x: number | string;
  p: number;
  label?: string;
}

export interface StatDiscretePMFChartProps extends MotionTimingProps {
  outcomes: DiscretePMFOutcome[];
  title?: string;
  /** Optional expected value $E[X]$ vertical reference marker. */
  expectedValue?: number;
  highlightIndices?: number[];
  width?: number;
  height?: number;
  color?: string;
  style?: React.CSSProperties;
}

export const StatDiscretePMFChart: React.FC<StatDiscretePMFChartProps> = ({
  outcomes,
  title = 'Phân phối Xác suất Rời rạc P(X = x)',
  expectedValue,
  highlightIndices = [],
  width = 880,
  height = 500,
  color,
  delayFrames = 0,
  durationFrames = 36,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const resolvedTheme = theme.mode === 'light' ? 'remotion-light' : 'remotion-dark';
  const points = outcomes.map((o) => ({
    k: o.label ?? o.x,
    probability: o.p,
  }));
  const highlightKs = highlightIndices
    .map((idx) => outcomes[idx]?.label ?? outcomes[idx]?.x)
    .filter((v): v is string | number => v !== undefined);

  return (
    <div style={{display: 'inline-block', maxWidth: '100%', ...style}}>
      <DiscretePMFChartRenderer
        points={points}
        highlightKs={highlightKs}
        expectedValue={expectedValue}
        accentColor={color ?? theme.colors.accent}
        title={title}
        width={width}
        height={height}
        theme={resolvedTheme}
        medium="video"
        progress={progress}
      />
    </div>
  );
};
