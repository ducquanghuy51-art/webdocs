import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import type { VariationSign } from '../shared/variation-sign.js';
import type { VariationTableViewProps } from './types.js';

function normalizeVariationSigns(
  derivativeSigns: readonly VariationSign[],
  pointCount: number,
): {
  readonly intervalSigns: readonly VariationSign[];
  readonly dividerSigns: readonly ('0' | '||')[];
} {
  const intervalCount = Math.max(0, pointCount - 1);
  const dividerCount = Math.max(0, pointCount - 2);
  const isInterleaved =
    pointCount >= 3 && derivativeSigns.length === 2 * pointCount - 3;

  const intervalSigns = isInterleaved
    ? Array.from({ length: intervalCount }, (_, i) => derivativeSigns[i * 2] ?? '0')
    : derivativeSigns.slice(0, intervalCount);

  const dividerSigns: ('0' | '||')[] = Array.from({ length: dividerCount }, (_, i) => {
    if (isInterleaved) {
      return derivativeSigns[i * 2 + 1] === '||' ? '||' : '0';
    }
    return intervalSigns[i] === '||' || intervalSigns[i + 1] === '||' ? '||' : '0';
  });

  return { intervalSigns, dividerSigns };
}

/**
 * Pure SVG variation table (Bang bien thien) for calculus functions.
 */
export const VariationTableView: FC<VariationTableViewProps> = ({
  xValues,
  derivativeSigns,
  yValues,
  variableLabel = 'x',
  derivativeLabel = "f'(x)",
  functionLabel = 'f(x)',
  highlightColumn,
  theme,
  edition,
  progress,
  width = 720,
  height = 280,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'vt'}-arrow-${reactId}`;

  const labelColW = 84;
  const padX = 20;
  const edgePadX = 34;
  const padY = title ? 44 : 20;
  const innerW = Math.max(200, width - padX * 2 - labelColW);
  const innerH = Math.max(150, height - padY - 20);
  const rowX = 44;
  const rowDeriv = 44;
  const rowY = Math.max(62, innerH - rowX - rowDeriv);

  const count = Math.max(2, xValues.length);
  const usableW = Math.max(80, innerW - edgePadX * 2);
  const stepX = usableW / Math.max(1, count - 1);
  const xPos = (idx: number) => padX + labelColW + edgePadX + idx * stepX;
  const { intervalSigns, dividerSigns } = normalizeVariationSigns(derivativeSigns, count);

  const yRow0 = padY;
  const yRow1 = yRow0 + rowX;
  const yRow2 = yRow1 + rowDeriv;
  const yBottom = yRow2 + rowY;

  const yNumeric = yValues.map((v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  });
  const finiteVals = yNumeric.filter((v): v is number => v !== null);
  const minVal = finiteVals.length ? Math.min(...finiteVals) : 0;
  const maxVal = finiteVals.length ? Math.max(...finiteVals) : 1;
  const span = maxVal - minVal || 1;

  const computeYCoord = (idx: number): number => {
    const raw = yValues[idx] ?? '';
    if (raw.includes('+∞') || raw.includes('+\\infty')) return yRow2 + 22;
    if (raw.includes('-∞') || raw.includes('−∞') || raw.includes('-\\infty')) return yBottom - 18;
    const num = yNumeric[idx];
    if (num !== null) {
      const norm = (num - minVal) / span;
      return yBottom - 20 - norm * Math.max(24, rowY - 40);
    }
    const signLeft = idx > 0 ? intervalSigns[idx - 1] : undefined;
    const signRight = idx < intervalSigns.length ? intervalSigns[idx] : undefined;
    if (signLeft === '+' && signRight === '-') return yRow2 + 22;
    if (signLeft === '-' && signRight === '+') return yBottom - 18;
    return yRow2 + rowY / 2;
  };

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Variation table"
      className={className}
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
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.accent} />
        </marker>
      </defs>

      <rect
        x={padX}
        y={yRow0}
        width={width - padX * 2}
        height={yBottom - yRow0}
        fill={t.colors.surface}
        stroke={t.colors.axis}
        strokeWidth={1.5}
        rx={8}
      />

      <line x1={padX + labelColW} y1={yRow0} x2={padX + labelColW} y2={yBottom} stroke={t.colors.axis} strokeWidth={1.5} />
      <line x1={padX} y1={yRow1} x2={width - padX} y2={yRow1} stroke={t.colors.axis} strokeWidth={1.25} />
      <line x1={padX} y1={yRow2} x2={width - padX} y2={yRow2} stroke={t.colors.axis} strokeWidth={1.25} />

      {typeof highlightColumn === 'number' && highlightColumn >= 0 && highlightColumn < count ? (
        <rect
          x={xPos(highlightColumn) - Math.min(stepX * 0.72, 64) / 2}
          y={yRow0}
          width={Math.min(stepX * 0.72, 64)}
          height={yBottom - yRow0}
          fill={t.colors.highlight}
          fillOpacity={0.12}
          rx={4}
        />
      ) : null}

      <SvgMathLabel x={padX + labelColW / 2} y={yRow0 + rowX / 2 + 5} text={variableLabel} fill={t.colors.textPrimary} fontSize={14} fontWeight={600} latexMode={latexMode} boxWidth={labelColW - 8} />
      <SvgMathLabel x={padX + labelColW / 2} y={yRow1 + rowDeriv / 2 + 5} text={derivativeLabel} fill={t.colors.textPrimary} fontSize={14} fontWeight={600} latexMode={latexMode} boxWidth={labelColW - 8} />
      <SvgMathLabel x={padX + labelColW / 2} y={yRow2 + rowY / 2 + 5} text={functionLabel} fill={t.colors.textPrimary} fontSize={14} fontWeight={600} latexMode={latexMode} boxWidth={labelColW - 8} />

      {xValues.map((xv, i) => {
        const cx = xPos(i);
        const yText = yValues[i] ?? '';
        const cy = computeYCoord(i);
        const isDivider = i > 0 && i < count - 1;
        const divSign = dividerSigns[i - 1] ?? '0';
        return (
          <g key={`col-${i}`} opacity={p > 0.05 ? 1 : 0}>
            {isDivider ? (
              divSign === '||' ? (
                <g stroke={t.colors.axis} strokeWidth={1.5}>
                  <line x1={cx - 2} y1={yRow1} x2={cx - 2} y2={yBottom} />
                  <line x1={cx + 2} y1={yRow1} x2={cx + 2} y2={yBottom} />
                </g>
              ) : (
                <line
                  x1={cx}
                  y1={yRow1}
                  x2={cx}
                  y2={yBottom}
                  stroke={t.colors.grid}
                  strokeDasharray="4 4"
                  strokeWidth={1}
                />
              )
            ) : null}
            <SvgMathLabel x={cx} y={yRow0 + rowX / 2 + 5} text={xv} fill={t.colors.textPrimary} fontSize={13} fontWeight={600} latexMode={latexMode} />
            {isDivider ? (
              <text x={cx} y={yRow1 + rowDeriv / 2 + 5} textAnchor="middle" fill={t.colors.textSecondary} fontSize={13} fontWeight={700}>
                {divSign}
              </text>
            ) : null}
            <SvgMathLabel x={cx} y={cy} text={yText} fill={t.colors.textPrimary} fontSize={13} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.surface} />
          </g>
        );
      })}

      {intervalSigns.map((sign, i) => {
        const x1 = xPos(i);
        const x2 = xPos(i + 1);
        const mx = (x1 + x2) / 2;
        const y1 = computeYCoord(i);
        const y2 = computeYCoord(i + 1);
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const trim = 22;
        const ax1 = x1 + (dx / len) * trim;
        const ay1 = y1 + (dy / len) * trim;
        const ax2 = x1 + (dx / len) * (trim + Math.max(0, len - trim * 2) * p);
        const ay2 = y1 + (dy / len) * (trim + Math.max(0, len - trim * 2) * p);
        const signColor = sign === '+' ? t.colors.accent : sign === '-' ? t.colors.secondary : t.colors.textSecondary;
        const displaySign = sign === '-' ? '−' : sign;

        return (
          <g key={`seg-${i}`}>
            <text
              x={mx}
              y={yRow1 + rowDeriv / 2 + 5}
              textAnchor="middle"
              fill={signColor}
              fontSize={16}
              fontWeight={700}
            >
              {displaySign}
            </text>
            {len > trim * 2 && p > 0.05 ? (
              <line
                x1={ax1}
                y1={ay1}
                x2={ax2}
                y2={ay2}
                stroke={t.colors.accent}
                strokeWidth={2.2}
                markerEnd={`url(#${arrowId})`}
              />
            ) : null}
          </g>
        );
      })}
    </SvgFrame>
  );
};
