import React from 'react';
import {
  interpolate} from 'remotion';
import {
  MotionTimingProps,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface VennSetInput {
  id: string;
  label: string;
  color?: string;
}

export type VennHighlightRegion =
  | 'A'
  | 'B'
  | 'C'
  | 'A_AND_B'
  | 'A_OR_B'
  | 'A_MINUS_B'
  | 'B_MINUS_A'
  | 'A_AND_B_AND_C'
  | 'ALL';

export interface StatVennDiagramProps extends MotionTimingProps {
  sets: VennSetInput[];
  highlightRegion?: VennHighlightRegion;
  regionLabels?: Record<string, string>;
  universeLabel?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const StatVennDiagram: React.FC<StatVennDiagramProps> = ({
  sets,
  highlightRegion,
  regionLabels = {},
  universeLabel = '\\Omega',
  width = 840,
  height = 540,
  delayFrames = 0,
  durationFrames = 28,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const clipA = useSvgId('venn-clip-a');
  const clipB = useSvgId('venn-clip-b');
  const clipC = useSvgId('venn-clip-c');
  const maskMinusB = useSvgId('venn-mask-minus-b');
  const maskMinusA = useSvgId('venn-mask-minus-a');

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

  const isThree = sets.length >= 3;
  const cx = width / 2;
  const cy = height / 2 + 10;
  const r = isThree ? Math.min(width, height) * 0.24 : Math.min(width, height) * 0.28;

  const circleCenters = isThree
    ? [
        {x: cx - r * 0.56, y: cy - r * 0.34},
        {x: cx + r * 0.56, y: cy - r * 0.34},
        {x: cx, y: cy + r * 0.56},
      ]
    : [
        {x: cx - r * 0.58, y: cy},
        {x: cx + r * 0.58, y: cy},
      ];

  const defaultColors = [theme.colors.accent, theme.colors.tones.warning.ink, theme.colors.tones.success.ink];
  if (sets.length === 0) {
    return null;
  }
  const overflowCount = Math.max(0, sets.length - 3);
  const resolvedSets = sets.slice(0, 3).map((s, idx) => ({
    ...s,
    color: s.color ?? defaultColors[idx],
    center: circleCenters[idx],
  }));

  const renderHighlight = () => {
    if (!highlightRegion || resolvedSets.length < 2) {
      return null;
    }
    const cA = resolvedSets[0].center;
    const cB = resolvedSets[1].center;
    const cC = resolvedSets[2]?.center;
    const hiFill = theme.colors.accent;
    const hiOp = 0.34 * progress;

    switch (highlightRegion) {
      case 'A':
        return <circle cx={cA.x} cy={cA.y} r={r} fill={resolvedSets[0].color} fillOpacity={hiOp} />;
      case 'B':
        return <circle cx={cB.x} cy={cB.y} r={r} fill={resolvedSets[1].color} fillOpacity={hiOp} />;
      case 'C':
        return cC ? <circle cx={cC.x} cy={cC.y} r={r} fill={resolvedSets[2].color} fillOpacity={hiOp} /> : null;
      case 'A_OR_B':
        return (
          <g fill={hiFill} fillOpacity={hiOp}>
            <circle cx={cA.x} cy={cA.y} r={r} />
            <circle cx={cB.x} cy={cB.y} r={r} />
          </g>
        );
      case 'ALL':
        return (
          <g fill={hiFill} fillOpacity={hiOp}>
            {resolvedSets.map((s) => (
              <circle key={s.id} cx={s.center.x} cy={s.center.y} r={r} />
            ))}
          </g>
        );
      case 'A_AND_B':
        return (
          <circle
            cx={cA.x}
            cy={cA.y}
            r={r}
            fill={hiFill}
            fillOpacity={hiOp}
            clipPath={`url(#${clipB})`}
          />
        );
      case 'A_AND_B_AND_C':
        return cC ? (
          <g clipPath={`url(#${clipC})`}>
            <circle
              cx={cA.x}
              cy={cA.y}
              r={r}
              fill={hiFill}
              fillOpacity={hiOp}
              clipPath={`url(#${clipB})`}
            />
          </g>
        ) : null;
      case 'A_MINUS_B':
        return (
          <circle
            cx={cA.x}
            cy={cA.y}
            r={r}
            fill={resolvedSets[0].color}
            fillOpacity={hiOp}
            mask={`url(#${maskMinusB})`}
          />
        );
      case 'B_MINUS_A':
        return (
          <circle
            cx={cB.x}
            cy={cB.y}
            r={r}
            fill={resolvedSets[1].color}
            fillOpacity={hiOp}
            mask={`url(#${maskMinusA})`}
          />
        );
      default:
        return null;
    }
  };

  const regionPositions: Record<string, {x: number; y: number}> = isThree
    ? {
        onlyA: {x: cx - r * 0.95, y: cy - r * 0.55},
        onlyB: {x: cx + r * 0.95, y: cy - r * 0.55},
        onlyC: {x: cx, y: cy + r * 1.05},
        AandB: {x: cx, y: cy - r * 0.5},
        BandC: {x: cx + r * 0.45, y: cy + r * 0.25},
        CandA: {x: cx - r * 0.45, y: cy + r * 0.25},
        center: {x: cx, y: cy - r * 0.04},
        outside: {x: width - 92, y: height - 56},
      }
    : {
        onlyA: {x: cx - r * 0.88, y: cy},
        AandB: {x: cx, y: cy},
        onlyB: {x: cx + r * 0.88, y: cy},
        outside: {x: width - 92, y: height - 56},
      };

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label="Venn diagram"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <defs>
        {resolvedSets[0] && (
          <clipPath id={clipA}>
            <circle cx={resolvedSets[0].center.x} cy={resolvedSets[0].center.y} r={r} />
          </clipPath>
        )}
        {resolvedSets[1] && (
          <clipPath id={clipB}>
            <circle cx={resolvedSets[1].center.x} cy={resolvedSets[1].center.y} r={r} />
          </clipPath>
        )}
        {resolvedSets[2] && (
          <clipPath id={clipC}>
            <circle cx={resolvedSets[2].center.x} cy={resolvedSets[2].center.y} r={r} />
          </clipPath>
        )}
        {resolvedSets[1] && (
          <mask id={maskMinusB}>
            <rect x={0} y={0} width={width} height={height} fill="white" />
            <circle cx={resolvedSets[1].center.x} cy={resolvedSets[1].center.y} r={r} fill="black" />
          </mask>
        )}
        {resolvedSets[0] && (
          <mask id={maskMinusA}>
            <rect x={0} y={0} width={width} height={height} fill="white" />
            <circle cx={resolvedSets[0].center.x} cy={resolvedSets[0].center.y} r={r} fill="black" />
          </mask>
        )}
      </defs>

      {/* Universe box */}
      <rect
        x={12}
        y={12}
        width={width - 24}
        height={height - 24}
        rx={16}
        fill={theme.colors.surface}
        stroke={theme.colors.border}
        strokeWidth={2}
      />
      {universeLabel && (
        <SvgLatex
          latex={universeLabel}
          x={46}
          y={46}
          fontSize={26}
          color={theme.colors.textSecondary}
        />
      )}

      {/* Highlighted set operation */}
      {renderHighlight()}

      {/* Set outlines & labels */}
      {resolvedSets.map((s, idx) => {
        const setOp = interpolate(progress * resolvedSets.length - idx * 0.4, [0, 1], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const labelDx = idx === 0 ? -r * 0.85 : idx === 1 ? r * 0.85 : 0;
        const labelDy = idx === 2 ? r * 1.15 : -r * 0.96;

        return (
          <g key={s.id} opacity={setOp}>
            <circle
              cx={s.center.x}
              cy={s.center.y}
              r={r}
              fill={s.color}
              fillOpacity={highlightRegion ? 0.05 : 0.14}
              stroke={s.color}
              strokeWidth={3.2}
            />
            <SvgLatex
              latex={s.label}
              x={s.center.x + labelDx}
              y={s.center.y + labelDy}
              fontSize={26}
              color={s.color}
              halo
            />
          </g>
        );
      })}

      {/* Region value labels */}
      {Object.entries(regionLabels).map(([key, latexVal]) => {
        const pos = regionPositions[key];
        if (!pos) {
          return null;
        }
        return (
          <SvgLatex
            key={key}
            latex={latexVal}
            x={pos.x}
            y={pos.y}
            fontSize={24}
            color={theme.colors.textPrimary}
            opacity={progress}
            halo
          />
        );
      })}
      {overflowCount > 0 && (
        <text
          x={width - 16}
          y={height - 14}
          textAnchor="end"
          fill={theme.colors.textSecondary}
          fontSize={16}
          fontFamily={theme.fonts.body}
        >
          +{overflowCount} tập khác (tối đa 3 tập 2D)
        </text>
      )}
    </svg>
  );
};
