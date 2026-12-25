import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { computeLabelPillWidth } from '../../geometry-utils.js';
import { SvgFrame } from '../../svg-frame.js';
import type { VennProbabilityViewProps } from './types.js';

/** Biểu đồ Venn 2 hoặc 3 tập hợp minh họa xác suất hợp, giao và phần bù. */
export const VennProbabilityView: FC<VennProbabilityViewProps> = ({
  sets = [],
  intersectionLabel,
  universeLabel = 'Ω',
  highlightIntersection = true,
  theme,
  edition,
  progress,
  width = 520,
  height = 340,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const padT = title ? 52 : 20;
  const boxX = 24;
  const boxY = padT;
  const boxW = width - 48;
  const boxH = height - padT - 20;
  const cx = boxX + boxW / 2;
  const cy = boxY + boxH / 2 + 6;
  const isThree = sets.length >= 3;
  const r = Math.min(boxW, boxH) * (isThree ? 0.28 : 0.33);
  const offset = r * 0.56;
  const palette = t.colors.series;

  const centers = isThree
    ? [
        { x: cx - offset * 0.9, y: cy - offset * 0.45 },
        { x: cx + offset * 0.9, y: cy - offset * 0.45 },
        { x: cx, y: cy + offset * 0.85 },
      ]
    : [
        { x: cx - offset * 0.95, y: cy },
        { x: cx + offset * 0.95, y: cy },
      ];
  const interPillW = intersectionLabel ? computeLabelPillWidth(intersectionLabel, 12, 24) : 0;

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Venn probability diagram"
      className={className}
    >
      <rect
        x={boxX}
        y={boxY}
        width={boxW}
        height={boxH}
        rx={12}
        fill={t.colors.surface}
        stroke={t.colors.grid}
        strokeWidth={1.5}
      />
      <SvgMathLabel
        x={boxX + 18}
        y={boxY + 20}
        text={universeLabel === 'Ω' ? '\\Omega' : universeLabel}
        textAnchor="start"
        dominantBaseline="middle"
        fill={t.colors.textSecondary}
        fontSize={13.5}
        fontWeight={700}
        latexMode={latexMode}
      />
      {centers.map((c, i) => {
        const spec = sets[i];
        if (!spec) return null;
        const color = spec.color ?? palette[i % palette.length];
        const lx = c.x + (i === 0 ? -r * 0.42 : i === 1 ? r * 0.42 : 0);
        const ly = c.y + (isThree && i === 2 ? r * 0.42 : -r * 0.22);
        return (
          <g key={`venn-${i}`} opacity={p}>
            <circle
              cx={c.x}
              cy={c.y}
              r={r * p}
              fill={color}
              fillOpacity={highlightIntersection ? 0.18 : 0.12}
              stroke={color}
              strokeWidth={2.2}
            />
            <SvgMathLabel
              x={lx}
              y={ly}
              text={spec.label}
              fill={color}
              fontSize={14}
              fontWeight={800}
              dominantBaseline="middle"
              latexMode={latexMode}
              haloColor={t.colors.surface}
            />
            {spec.value ? (
              <SvgMathLabel
                x={lx}
                y={c.y + (isThree && i === 2 ? r * 0.66 : 6)}
                text={spec.value}
                fill={t.colors.textPrimary}
                fontSize={12.5}
                fontWeight={600}
                dominantBaseline="middle"
                latexMode={latexMode}
                haloColor={t.colors.surface}
              />
            ) : null}
          </g>
        );
      })}
      {intersectionLabel ? (
        <g opacity={p > 0.4 ? 1 : 0}>
          <rect
            x={cx - interPillW / 2}
            y={cy - 14}
            width={interPillW}
            height={28}
            rx={7}
            fill={t.colors.background}
            stroke={t.colors.highlight}
            strokeWidth={1.6}
          />
          <SvgMathLabel
            x={cx}
            y={cy}
            text={intersectionLabel}
            fill={t.colors.highlight}
            fontSize={12}
            fontWeight={800}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.colors.background}
          />
        </g>
      ) : null}
    </SvgFrame>
  );
};
