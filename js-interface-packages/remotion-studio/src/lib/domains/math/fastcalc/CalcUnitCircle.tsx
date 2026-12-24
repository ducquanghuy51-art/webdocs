import React from 'react';
import {interpolate} from 'remotion';
import {
  MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {UnitCircleRenderer} from '@webdocs/domain-visuals/renderers';

export interface CalcUnitCircleProps extends MotionTimingProps {
  fromAngle?: number;
  toAngle: number;
  width?: number;
  height?: number;
  showSpecialAngles?: boolean;
  showProjections?: boolean;
  showTanAxis?: boolean;
  showCotAxis?: boolean;
  angleLabel?: string;
  pointLabel?: string;
  style?: React.CSSProperties;
}

export const CalcUnitCircle: React.FC<CalcUnitCircleProps> = ({
  fromAngle = 0,
  toAngle,
  width = 760,
  height = 700,
  showSpecialAngles = true,
  showProjections = true,
  showTanAxis = false,
  showCotAxis = false,
  angleLabel = '\\alpha',
  pointLabel = 'M',
  delayFrames = 0,
  durationFrames = 48,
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

  const currentAngle = fromAngle + (toAngle - fromAngle) * progress;
  const angleDeg = (currentAngle * 180) / Math.PI;
  const resolvedTheme = theme.mode === 'light' ? 'remotion-light' : 'remotion-dark';

  return (
    <div
      aria-label="Trigonometric unit circle"
      style={{display: 'inline-block', maxWidth: '100%', ...style}}
    >
      <UnitCircleRenderer
        angleDeg={angleDeg}
        progress={1}
        showSin={showProjections}
        showCos={showProjections}
        showTan={showTanAxis}
        showCotAxis={showCotAxis}
        specialAngles={showSpecialAngles ? undefined : []}
        angleLabel={angleLabel}
        pointLabel={pointLabel}
        width={width}
        height={height}
        theme={resolvedTheme}
        medium="video"
      />
    </div>
  );
};
