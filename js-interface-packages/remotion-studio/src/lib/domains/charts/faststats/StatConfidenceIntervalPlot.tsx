import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {ConfidenceIntervalPlotRenderer} from '@webdocs/domain-visuals/renderers';

export interface ConfidenceIntervalItem {
  label: string;
  estimate: number;
  lower: number;
  upper: number;
}

export interface StatConfidenceIntervalPlotProps extends MotionTimingProps {
  title?: string;
  intervals: ConfidenceIntervalItem[];
  /** Optional null/target reference value $\theta_0$. */
  referenceValue?: number;
  domain?: [number, number];
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const StatConfidenceIntervalPlot: React.FC<StatConfidenceIntervalPlotProps> = ({
  title = 'Biểu đồ Khoảng Tin cậy (Forest Plot)',
  intervals,
  referenceValue,
  domain,
  width = 880,
  height = 480,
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

  return (
    <div style={{display: 'inline-block', maxWidth: '100%', ...style}}>
      <ConfidenceIntervalPlotRenderer
        title={title}
        intervals={intervals}
        referenceValue={referenceValue}
        domain={domain}
        width={width}
        height={height}
        theme={resolvedTheme}
        medium="video"
        progress={progress}
      />
    </div>
  );
};
