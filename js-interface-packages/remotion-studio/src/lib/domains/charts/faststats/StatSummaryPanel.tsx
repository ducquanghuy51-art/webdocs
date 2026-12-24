import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {SummaryStatsPanelRenderer} from '@webdocs/domain-visuals/renderers';

export interface StatSummaryMetricItem {
  label: string;
  symbolLatex?: string;
  value: string | number;
  note?: string;
  tone?: 'default' | 'accent' | 'warning' | 'success';
}

export interface StatSummaryPanelProps extends MotionTimingProps {
  title?: string;
  subtitle?: string;
  metrics: StatSummaryMetricItem[];
  columns?: 2 | 3 | 4;
  staggerFrames?: number;
  style?: React.CSSProperties;
}

export const StatSummaryPanel: React.FC<StatSummaryPanelProps> = ({
  title = 'Tóm tắt Thống kê Mô tả',
  subtitle,
  metrics,
  columns = 3,
  staggerFrames = 3,
  delayFrames = 0,
  durationFrames = 18,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();

  const totalDuration = Math.max(
    1,
    durationFrames + Math.max(0, metrics.length - 1) * staggerFrames,
  );
  const localFrame = frame - delayFrames;
  const progress = interpolate(localFrame, [0, totalDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const resolvedTheme = theme.mode === 'light' ? 'remotion-light' : 'remotion-dark';
  const stats = metrics.map((m) => ({
    label: m.label,
    value: m.value,
    unit: m.note,
  }));

  return (
    <div style={{display: 'inline-block', maxWidth: '100%', ...style}}>
      <SummaryStatsPanelRenderer
        title={title}
        subtitle={subtitle}
        stats={stats}
        columns={columns}
        theme={resolvedTheme}
        medium="video"
        progress={progress}
      />
    </div>
  );
};
