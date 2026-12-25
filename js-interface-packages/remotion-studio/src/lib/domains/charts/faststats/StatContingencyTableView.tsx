import React from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {ContingencyTableRenderer} from '@webdocs/domain-visuals/renderers';

export interface StatContingencyTableViewProps extends MotionTimingProps {
  title?: string;
  rowLabels: string[];
  colLabels: string[];
  /** Observed counts $O_{ij}$. */
  observed: number[][];
  /** Optional expected counts $E_{ij}$ (displayed below $O_{ij}$). */
  expected?: number[][];
  /** Optional highlighted cell `[rowIdx, colIdx]`. */
  highlightCell?: [number, number];
  style?: React.CSSProperties;
}

export const StatContingencyTableView: React.FC<StatContingencyTableViewProps> = ({
  title = 'Bảng chéo Tần số (Contingency Table)',
  rowLabels,
  colLabels,
  observed,
  expected,
  highlightCell,
  delayFrames = 0,
  durationFrames = 24,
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


  return (
    <div style={{display: 'inline-block', maxWidth: '100%', ...style}}>
      <ContingencyTableRenderer
        title={title}
        rowLabels={rowLabels}
        columnLabels={colLabels}
        counts={observed}
        expected={expected}
        highlightCell={highlightCell}
        theme={theme.id}
        medium="video"
        latexMode="svg-foreign-object"
        progress={progress}
      />
    </div>
  );
};
