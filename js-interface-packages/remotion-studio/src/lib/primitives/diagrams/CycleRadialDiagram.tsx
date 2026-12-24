import React from 'react';
import {
  toRgba,
  useMotionProgress,
  useSvgId,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';

export interface CycleRadialNode {
  id?: string;
  label: string;
  detail?: string;
}

export interface CycleRadialDiagramProps extends MotionTimingProps {
  nodes: readonly CycleRadialNode[];
  centerLabel?: string;
  size?: number;
  style?: React.CSSProperties;
}

export const CycleRadialDiagram: React.FC<CycleRadialDiagramProps> = ({
  nodes,
  centerLabel,
  size = 520,
  delayFrames = 0,
  durationFrames = 22,
  style,
}) => {
  const theme = useVideoTheme();
  const arrowId = useSvgId('cycle-arrow');
  const { progress } = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
  });

  const cx = 260;
  const cy = 260;
  const r = 165;
  const safeNodes = nodes.length > 0 ? nodes : [{ label: 'Bước 1' }, { label: 'Bước 2' }];

  return (
    <svg
      viewBox="0 0 520 520"
      width={size}
      height={size}
      role="img"
      aria-label={centerLabel ?? 'Cycle diagram'}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.typography.fontFamily,
        opacity: progress,
        ...style,
      }}
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill={theme.colors.accent} />
        </marker>
      </defs>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={toRgba(theme.colors.accent, 0.45)}
        strokeWidth={theme.layout.strokeScale.primary}
        strokeDasharray="6 6"
        markerEnd={`url(#${arrowId})`}
      />
      {centerLabel ? (
        <text
          x={cx}
          y={cy + 6}
          textAnchor="middle"
          fill={theme.colors.textPrimary}
          fontSize={22}
          fontWeight={700}
        >
          {centerLabel.normalize('NFC')}
        </text>
      ) : null}
      {safeNodes.map((node, idx) => {
        const angle = (idx / safeNodes.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        const col = theme.colors.seriesPalette[idx % theme.colors.seriesPalette.length] ?? theme.colors.accent;
        return (
          <g key={node.id ?? idx}>
            <rect
              x={x - 74}
              y={y - 26}
              width={148}
              height={52}
              rx={theme.layout.radiusMd}
              fill={theme.colors.surfaceElevated}
              stroke={col}
              strokeWidth={theme.layout.strokeScale.axis}
            />
            <text
              x={x}
              y={y + 6}
              textAnchor="middle"
              fill={theme.colors.textPrimary}
              fontSize={18}
              fontWeight={700}
            >
              {node.label.normalize('NFC')}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
