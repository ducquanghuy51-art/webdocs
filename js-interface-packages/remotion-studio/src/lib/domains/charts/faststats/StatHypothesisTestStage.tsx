import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {HypothesisTestStageRenderer} from '@webdocs/domain-visuals/renderers';

export type HypothesisTailMode = 'two-tailed' | 'right-tailed' | 'left-tailed';

export interface StatHypothesisTestStageProps extends MotionTimingProps {
  title?: string;
  tailMode?: HypothesisTailMode;
  /** Critical threshold $z_{\alpha}$ (positive magnitude for two-tailed, signed for one-tailed). */
  criticalValue?: number;
  /** Observed test statistic ($z_{\text{obs}}$ or $t_{\text{obs}}$). */
  observedStat: number;
  pValue?: number;
  alpha?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const StatHypothesisTestStage: React.FC<StatHypothesisTestStageProps> = ({
  title = 'Kiểm định Giả thuyết Thống kê',
  tailMode = 'two-tailed',
  criticalValue = 1.96,
  observedStat,
  pValue = 0.014,
  alpha = 0.05,
  width = 880,
  height = 500,
  delayFrames = 0,
  durationFrames = 45,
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
      <HypothesisTestStageRenderer
        title={title}
        tails={tailMode}
        criticalValue={criticalValue}
        statisticValue={observedStat}
        pValue={pValue}
        alpha={alpha}
        width={width}
        height={height}
        theme={resolvedTheme}
        medium="video"
        progress={progress}
      />
    </div>
  );
};
