import { useId, type FC } from 'react';
import {
  clampProgress,
  resolveVisualTokens,
  type DomainVisualBaseProps,
} from '../theme.js';
import { SvgMathLabel } from '../math-label.js';
import { computeLabelPillWidth, fitBoundsToViewport, formatScientificText, trimEndpoint } from '../geometry-utils.js';
import { SvgFrame, fmtNum } from '../svg-frame.js';

export type VariationSign = '+' | '-' | '0' | '||';

export interface VariationExtrema {
  readonly index: number;
  readonly value: string;
  readonly kind?: 'max' | 'min' | 'asymptote' | 'point';
}

export interface VariationTableViewProps extends DomainVisualBaseProps {
  readonly xValues: readonly string[];
  readonly derivativeSigns: readonly VariationSign[];
  readonly yValues: readonly string[];
  readonly variableLabel?: string;
  readonly derivativeLabel?: string;
  readonly functionLabel?: string;
  readonly extrema?: readonly VariationExtrema[];
  readonly highlightColumn?: number;
}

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
  tokens: tokenOverrides,
  progress,
  width = 720,
  height = 280,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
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
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Variation table"
      className={className}
      medium={medium}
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
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.primary} />
        </marker>
      </defs>

      <rect
        x={padX}
        y={yRow0}
        width={width - padX * 2}
        height={yBottom - yRow0}
        fill={t.surface}
        stroke={t.axis}
        strokeWidth={1.5}
        rx={8}
      />

      <line x1={padX + labelColW} y1={yRow0} x2={padX + labelColW} y2={yBottom} stroke={t.axis} strokeWidth={1.5} />
      <line x1={padX} y1={yRow1} x2={width - padX} y2={yRow1} stroke={t.axis} strokeWidth={1.25} />
      <line x1={padX} y1={yRow2} x2={width - padX} y2={yRow2} stroke={t.axis} strokeWidth={1.25} />

      {typeof highlightColumn === 'number' && highlightColumn >= 0 && highlightColumn < count ? (
        <rect
          x={xPos(highlightColumn) - Math.min(stepX * 0.72, 64) / 2}
          y={yRow0}
          width={Math.min(stepX * 0.72, 64)}
          height={yBottom - yRow0}
          fill={t.accent}
          fillOpacity={0.12}
          rx={4}
        />
      ) : null}

      <SvgMathLabel x={padX + labelColW / 2} y={yRow0 + rowX / 2 + 5} text={variableLabel} fill={t.ink} fontSize={14} fontWeight={600} latexMode={latexMode} boxWidth={labelColW - 8} />
      <SvgMathLabel x={padX + labelColW / 2} y={yRow1 + rowDeriv / 2 + 5} text={derivativeLabel} fill={t.ink} fontSize={14} fontWeight={600} latexMode={latexMode} boxWidth={labelColW - 8} />
      <SvgMathLabel x={padX + labelColW / 2} y={yRow2 + rowY / 2 + 5} text={functionLabel} fill={t.ink} fontSize={14} fontWeight={600} latexMode={latexMode} boxWidth={labelColW - 8} />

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
                <g stroke={t.axis} strokeWidth={1.5}>
                  <line x1={cx - 2} y1={yRow1} x2={cx - 2} y2={yBottom} />
                  <line x1={cx + 2} y1={yRow1} x2={cx + 2} y2={yBottom} />
                </g>
              ) : (
                <line
                  x1={cx}
                  y1={yRow1}
                  x2={cx}
                  y2={yBottom}
                  stroke={t.grid}
                  strokeDasharray="4 4"
                  strokeWidth={1}
                />
              )
            ) : null}
            <SvgMathLabel x={cx} y={yRow0 + rowX / 2 + 5} text={xv} fill={t.ink} fontSize={13} fontWeight={600} latexMode={latexMode} />
            {isDivider ? (
              <text x={cx} y={yRow1 + rowDeriv / 2 + 5} textAnchor="middle" fill={t.muted} fontSize={13} fontWeight={700}>
                {divSign}
              </text>
            ) : null}
            <SvgMathLabel x={cx} y={cy} text={yText} fill={t.ink} fontSize={13} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.surface} />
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
        const signColor = sign === '+' ? t.primary : sign === '-' ? t.secondary : t.muted;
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
                stroke={t.primary}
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

export interface SignTableRow {
  readonly label: string;
  readonly signs: readonly VariationSign[];
  readonly boundaries?: readonly ('0' | '||' | '')[];
}

export interface SignTableViewProps extends DomainVisualBaseProps {
  readonly xValues: readonly string[];
  readonly rows: readonly SignTableRow[];
  readonly variableLabel?: string;
}

/**
 * Pure SVG sign table (Bang xet dau) for expressions and inequalities.
 */
export const SignTableView: FC<SignTableViewProps> = ({
  xValues,
  rows,
  variableLabel = 'x',
  theme,
  tokens: tokenOverrides,
  progress,
  width = 700,
  height = 240,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);

  const longestLabel = Math.max(
    variableLabel.length,
    ...rows.map((r) => r.label.length),
  );
  const labelColW = Math.max(110, Math.min(180, Math.ceil(longestLabel * 8.2 + 28)));
  const padX = 20;
  const edgePadX = 28;
  const padY = title ? 44 : 20;
  const totalRows = Math.max(1, rows.length) + 1;
  const rowH = Math.max(38, (height - padY - 20) / totalRows);
  const innerW = Math.max(180, width - padX * 2 - labelColW - edgePadX * 2);
  const count = Math.max(2, xValues.length);
  const stepX = innerW / Math.max(1, count - 1);
  const xPos = (idx: number) => padX + labelColW + edgePadX + idx * stepX;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Sign table"
      className={className}
      medium={medium}
    >
      <rect
        x={padX}
        y={padY}
        width={width - padX * 2}
        height={rowH * totalRows}
        fill={t.surface}
        stroke={t.axis}
        strokeWidth={1.5}
        rx={8}
      />

      <line x1={padX + labelColW} y1={padY} x2={padX + labelColW} y2={padY + rowH * totalRows} stroke={t.axis} strokeWidth={1.5} />

      <SvgMathLabel x={padX + labelColW / 2} y={padY + rowH / 2} text={variableLabel} fill={t.ink} fontSize={14} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} boxWidth={labelColW - 12} />

      {xValues.map((xv, i) => (
        <SvgMathLabel
          key={`st-x-${i}`}
          x={xPos(i)}
          y={padY + rowH / 2}
          text={xv}
          fill={t.ink}
          fontSize={13}
          fontWeight={600}
          dominantBaseline="middle"
          latexMode={latexMode}
        />
      ))}

      {rows.map((row, rIdx) => {
        const yTop = padY + (rIdx + 1) * rowH;
        const yMid = yTop + rowH / 2;
        const visibleRatio = Math.min(1, Math.max(0, p * rows.length - rIdx));
        return (
          <g key={`st-r-${rIdx}`} opacity={0.25 + 0.75 * visibleRatio}>
            <line x1={padX} y1={yTop} x2={width - padX} y2={yTop} stroke={t.axis} strokeWidth={1.2} />
            <SvgMathLabel x={padX + labelColW / 2} y={yMid} text={row.label} fill={t.ink} fontSize={13} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} boxWidth={labelColW - 12} />
            {row.signs.map((sign, sIdx) => {
              const mx = (xPos(sIdx) + xPos(sIdx + 1)) / 2;
              const color = sign === '+' ? t.primary : sign === '-' ? t.secondary : t.muted;
              return (
                <text key={`st-s-${rIdx}-${sIdx}`} x={mx} y={yMid + 5} textAnchor="middle" fill={color} fontSize={16} fontWeight={700}>
                  {sign === '-' ? '−' : sign}
                </text>
              );
            })}
            {row.boundaries?.map((b, bIdx) => {
              if (!b) return null;
              const bx = xPos(bIdx + 1);
              if (b === '||') {
                return (
                  <g key={`st-b-${rIdx}-${bIdx}`} stroke={t.axis} strokeWidth={1.4}>
                    <line x1={bx - 2} y1={yTop} x2={bx - 2} y2={yTop + rowH} />
                    <line x1={bx + 2} y1={yTop} x2={bx + 2} y2={yTop + rowH} />
                  </g>
                );
              }
              return (
                <text
                  key={`st-b-${rIdx}-${bIdx}`}
                  x={bx}
                  y={yMid + 5}
                  textAnchor="middle"
                  fill={t.muted}
                  fontSize={13}
                  fontWeight={700}
                >
                  {b}
                </text>
              );
            })}
          </g>
        );
      })}
    </SvgFrame>
  );
};

export interface NumberLineInterval {
  readonly start: number;
  readonly end: number;
  readonly startInclusive?: boolean;
  readonly endInclusive?: boolean;
  readonly label?: string;
}

export interface NumberLineViewProps extends DomainVisualBaseProps {
  readonly min: number;
  readonly max: number;
  readonly ticks?: readonly number[];
  readonly intervals?: readonly NumberLineInterval[];
  readonly points?: readonly { readonly value: number; readonly label?: string; readonly hollow?: boolean }[];
}

/**
 * Pure SVG real number line with intervals and highlighted points.
 */
export const NumberLineView: FC<NumberLineViewProps> = ({
  min,
  max,
  ticks,
  intervals = [],
  points = [],
  theme,
  tokens: tokenOverrides,
  progress,
  width = 680,
  height = 140,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);

  const padX = 42;
  const lineY = title ? 86 : 70;
  const span = max - min || 1;
  const toX = (val: number) => padX + ((val - min) / span) * (width - padX * 2);
  const resolvedTicks =
    ticks ??
    Array.from({ length: 7 }, (_, i) => Number((min + (span * i) / 6).toFixed(2)));

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Number line"
      className={className}
      medium={medium}
    >
      <line x1={padX - 14} y1={lineY} x2={width - padX + 14} y2={lineY} stroke={t.axis} strokeWidth={2} />
      <polygon
        points={`${width - padX + 18},${lineY} ${width - padX + 10},${lineY - 5} ${width - padX + 10},${lineY + 5}`}
        fill={t.axis}
      />

      {resolvedTicks.map((tick, idx) => {
        const cx = toX(tick);
        return (
          <g key={`tick-${idx}`}>
            <line x1={cx} y1={lineY - 6} x2={cx} y2={lineY + 6} stroke={t.axis} strokeWidth={1.5} />
            <text x={cx} y={lineY + 24} textAnchor="middle" fill={t.muted} fontSize={12}>
              {formatScientificText(String(tick))}
            </text>
          </g>
        );
      })}

      {intervals.map((iv, idx) => {
        const x1 = toX(Math.max(min, iv.start));
        const x2 = toX(Math.min(max, iv.end));
        const curX2 = x1 + (x2 - x1) * p;
        return (
          <g key={`iv-${idx}`}>
            <line x1={x1} y1={lineY} x2={curX2} y2={lineY} stroke={t.primary} strokeWidth={6} strokeLinecap="round" />
            <circle
              cx={x1}
              cy={lineY}
              r={6}
              fill={iv.startInclusive ? t.primary : t.canvas}
              stroke={t.primary}
              strokeWidth={2.5}
            />
            {p > 0.2 ? (
              <circle
                cx={curX2}
                cy={lineY}
                r={6}
                fill={iv.endInclusive ? t.primary : t.canvas}
                stroke={t.primary}
                strokeWidth={2.5}
              />
            ) : null}
            {iv.label ? (
              <SvgMathLabel
                x={(x1 + curX2) / 2}
                y={lineY - 22}
                text={iv.label}
                fill={t.primary}
                fontSize={12.5}
                fontWeight={700}
                dominantBaseline="middle"
                latexMode={latexMode}
                haloColor={t.canvas}
              />
            ) : null}
          </g>
        );
      })}

      {points.map((pt, idx) => {
        const cx = toX(pt.value);
        return (
          <g key={`pt-${idx}`} opacity={p > 0.1 ? 1 : 0}>
            <circle
              cx={cx}
              cy={lineY}
              r={6.5}
              fill={pt.hollow ? t.canvas : t.accent}
              stroke={t.accent}
              strokeWidth={2.5}
            />
            {pt.label ? (
              <SvgMathLabel
                x={cx}
                y={lineY - 22}
                text={pt.label}
                fill={t.accent}
                fontSize={12.5}
                fontWeight={700}
                dominantBaseline="middle"
                latexMode={latexMode}
                haloColor={t.canvas}
              />
            ) : null}
          </g>
        );
      })}
    </SvgFrame>
  );
};

export interface CoordinateCurveItem {
  readonly points: readonly { readonly x: number; readonly y: number }[];
  readonly color?: string;
  readonly label?: string;
}

export interface CoordinatePlaneViewProps extends DomainVisualBaseProps {
  readonly xMin: number;
  readonly xMax: number;
  readonly yMin: number;
  readonly yMax: number;
  readonly curves: readonly CoordinateCurveItem[];
  readonly points?: readonly { readonly x: number; readonly y: number; readonly label?: string }[];
}

/**
 * Pure SVG 2D Cartesian coordinate plane with curves and labeled points.
 */
export const CoordinatePlaneView: FC<CoordinatePlaneViewProps> = ({
  xMin,
  xMax,
  yMin,
  yMax,
  curves,
  points = [],
  theme,
  tokens: tokenOverrides,
  progress,
  width = 560,
  height = 340,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'cp'}-arrow-${reactId}`;
  const padL = 48;
  const padR = 32;
  const padT = title ? 48 : 28;
  const padB = 38;
  const spanX = xMax - xMin || 1;
  const spanY = yMax - yMin || 1;
  const toX = (x: number) => padL + ((x - xMin) / spanX) * (width - padL - padR);
  const toY = (y: number) => padT + ((yMax - y) / spanY) * (height - padT - padB);
  const axisY = yMin <= 0 && yMax >= 0 ? toY(0) : height - padB;
  const axisX = xMin <= 0 && xMax >= 0 ? toX(0) : padL;
  const palette = [t.primary, t.secondary, t.accent, t.highlight];
  const xTicks = Array.from({ length: 5 }, (_, i) => Number((xMin + (spanX * i) / 4).toFixed(2)));
  const yTicks = Array.from({ length: 5 }, (_, i) => Number((yMin + (spanY * i) / 4).toFixed(2)));

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Coordinate plane"
      className={className}
      medium={medium}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.axis} />
        </marker>
      </defs>
      <rect x={padL} y={padT} width={width - padL - padR} height={height - padT - padB} fill={t.surface} stroke={t.grid} />
      {xTicks.map((tx, idx) => (
        <g key={`cpx-${idx}`}>
          <line x1={toX(tx)} y1={padT} x2={toX(tx)} y2={height - padB} stroke={t.grid} strokeWidth={1} />
          <text x={toX(tx)} y={height - padB + 16} textAnchor="middle" fill={t.muted} fontSize={11}>
            {formatScientificText(fmtNum(tx, 1))}
          </text>
        </g>
      ))}
      {yTicks.map((ty, idx) => (
        <g key={`cpy-${idx}`}>
          <line x1={padL} y1={toY(ty)} x2={width - padR} y2={toY(ty)} stroke={t.grid} strokeWidth={1} />
          <text x={padL - 8} y={toY(ty) + 4} textAnchor="end" fill={t.muted} fontSize={11}>
            {formatScientificText(fmtNum(ty, 1))}
          </text>
        </g>
      ))}
      <line x1={padL} y1={axisY} x2={width - padR + 8} y2={axisY} stroke={t.axis} strokeWidth={1.7} markerEnd={`url(#${arrowId})`} />
      <line x1={axisX} y1={height - padB} x2={axisX} y2={padT - 8} stroke={t.axis} strokeWidth={1.7} markerEnd={`url(#${arrowId})`} />
      <SvgMathLabel x={width - padR + 16} y={axisY} text="x" fill={t.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />
      <SvgMathLabel x={axisX} y={padT - 16} text="y" fill={t.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />
      {xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0 ? (
        <SvgMathLabel x={axisX - 10} y={axisY + 13} text="O" fill={t.muted} fontSize={11.5} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.surface} />
      ) : null}
      {curves.map((curve, idx) => {
        const count = Math.max(1, Math.round(curve.points.length * p));
        const visiblePts = curve.points.slice(0, count);
        const d = visiblePts
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.x).toFixed(1)} ${toY(pt.y).toFixed(1)}`)
          .join(' ');
        const color = curve.color ?? palette[idx % palette.length];
        const last = visiblePts[visiblePts.length - 1];
        return d ? (
          <g key={`cp-${idx}`}>
            <path d={d} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            {curve.label && last && p > 0.7 ? (
              <SvgMathLabel
                x={Math.min(width - padR - 4, toX(last.x) - 4)}
                y={Math.max(padT + 14, Math.min(height - padB - 14, toY(last.y) - 14))}
                text={curve.label}
                fill={color}
                fontSize={12}
                fontWeight={700}
                textAnchor="end"
                dominantBaseline="middle"
                latexMode={latexMode}
                haloColor={t.surface}
              />
            ) : null}
          </g>
        ) : null;
      })}
      {points.map((pt, idx) => (
        <g key={`cpt-${idx}`} opacity={p > 0.1 ? 1 : 0}>
          <circle cx={toX(pt.x)} cy={toY(pt.y)} r={4.5} fill={t.accent} stroke={t.canvas} strokeWidth={1.6} />
          {pt.label ? (
            <SvgMathLabel
              x={toX(pt.x) + 8}
              y={toY(pt.y) - 10}
              text={pt.label}
              fill={t.ink}
              fontSize={11.5}
              fontWeight={600}
              textAnchor="start"
              dominantBaseline="middle"
              latexMode={latexMode}
              haloColor={t.surface}
            />
          ) : null}
        </g>
      ))}
    </SvgFrame>
  );
};

export interface GeometryPoint {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly label?: string;
}

export interface GeometryCanvasViewProps extends DomainVisualBaseProps {
  readonly points: readonly GeometryPoint[];
  readonly segments?: readonly { readonly from: string; readonly to: string; readonly dashed?: boolean }[];
  readonly circles?: readonly { readonly cx: number; readonly cy: number; readonly r: number }[];
  readonly polygons?: readonly { readonly points: readonly string[]; readonly fill?: string }[];
}

/**
 * Pure SVG Euclidean geometry canvas for points, segments, circles, and polygons.
 */
export const GeometryCanvasView: FC<GeometryCanvasViewProps> = ({
  points,
  segments = [],
  circles = [],
  polygons = [],
  theme,
  tokens: tokenOverrides,
  progress,
  width = 480,
  height = 320,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);

  const worldPts: { x: number; y: number }[] = points.map((pt) => ({ x: pt.x, y: pt.y }));
  for (const c of circles) {
    worldPts.push(
      { x: c.cx - c.r, y: c.cy },
      { x: c.cx + c.r, y: c.cy },
      { x: c.cx, y: c.cy - c.r },
      { x: c.cx, y: c.cy + c.r },
    );
  }

  const fit = fitBoundsToViewport(
    worldPts,
    {
      x: 24,
      y: title ? 48 : 20,
      width: width - 48,
      height: height - (title ? 68 : 40),
    },
    0.16,
    true,
  );

  const mappedById = new Map(
    points.map((pt) => [pt.id, { ...pt, svg: fit.toSvg({ x: pt.x, y: pt.y }) }]),
  );
  const mappedPoints = Array.from(mappedById.values());
  const centroid =
    mappedPoints.length > 0
      ? {
          x: mappedPoints.reduce((s, pt) => s + pt.svg.x, 0) / mappedPoints.length,
          y: mappedPoints.reduce((s, pt) => s + pt.svg.y, 0) / mappedPoints.length,
        }
      : { x: width / 2, y: height / 2 };

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Geometry canvas"
      className={className}
      medium={medium}
    >
      {polygons.map((poly, idx) => {
        const coords = poly.points
          .map((id) => mappedById.get(id))
          .filter((pt): pt is NonNullable<typeof pt> => Boolean(pt))
          .map((pt) => `${pt.svg.x.toFixed(1)},${pt.svg.y.toFixed(1)}`)
          .join(' ');
        return coords ? (
          <polygon
            key={`gpoly-${idx}`}
            points={coords}
            fill={poly.fill ?? t.primary}
            fillOpacity={0.14}
            stroke={t.primary}
            strokeWidth={2}
            strokeLinejoin="round"
            opacity={p}
          />
        ) : null;
      })}
      {circles.map((c, idx) => {
        const center = fit.toSvg({ x: c.cx, y: c.cy });
        return (
          <circle
            key={`gcir-${idx}`}
            cx={center.x}
            cy={center.y}
            r={Math.max(0, c.r * fit.scale * p)}
            fill="none"
            stroke={t.secondary}
            strokeWidth={2}
          />
        );
      })}
      {segments.map((seg, idx) => {
        const a = mappedById.get(seg.from);
        const b = mappedById.get(seg.to);
        if (!a || !b) return null;
        const trimmed = trimEndpoint(a.svg, b.svg, 4.5, 4.5);
        return (
          <line
            key={`gseg-${idx}`}
            x1={trimmed.start.x}
            y1={trimmed.start.y}
            x2={trimmed.start.x + (trimmed.end.x - trimmed.start.x) * p}
            y2={trimmed.start.y + (trimmed.end.y - trimmed.start.y) * p}
            stroke={t.axis}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeDasharray={seg.dashed ? '6 4' : undefined}
          />
        );
      })}
      {mappedPoints.map((pt) => {
        const dx = pt.svg.x - centroid.x;
        const dy = pt.svg.y - centroid.y;
        const dist = Math.hypot(dx, dy);
        const nx = dist > 1e-3 ? dx / dist : 0;
        const ny = dist > 1e-3 ? dy / dist : -1;
        const lx = pt.svg.x + nx * 18;
        const ly = pt.svg.y + ny * 18;
        return (
          <g key={`gpt-${pt.id}`}>
            <circle
              cx={pt.svg.x}
              cy={pt.svg.y}
              r={4.5}
              fill={t.primary}
              stroke={t.canvas}
              strokeWidth={2}
            />
            <SvgMathLabel
              x={lx}
              y={ly}
              text={pt.label ?? pt.id}
              fill={t.ink}
              fontSize={13}
              fontWeight={700}
              dominantBaseline="middle"
              latexMode={latexMode}
              haloColor={t.canvas}
            />
          </g>
        );
      })}
    </SvgFrame>
  );
};

export interface GraphNodeItem {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly label?: string;
  readonly highlight?: boolean;
}

export interface GraphEdgeItem {
  readonly from: string;
  readonly to: string;
  readonly weight?: string | number;
  readonly directed?: boolean;
  readonly highlight?: boolean;
}

export interface GraphCanvasViewProps extends DomainVisualBaseProps {
  readonly nodes: readonly GraphNodeItem[];
  readonly edges: readonly GraphEdgeItem[];
}

/**
 * Pure SVG node-link graph diagram with optional edge weights and highlights.
 */
export const GraphCanvasView: FC<GraphCanvasViewProps> = ({
  nodes,
  edges,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 520,
  height = 300,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'gc'}-arrow-${reactId}`;
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Graph canvas"
      className={className}
      medium={medium}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>
      {edges.map((edge, idx) => {
        const a = byId.get(edge.from);
        const b = byId.get(edge.to);
        if (!a || !b) return null;
        const stroke = edge.highlight ? t.accent : t.axis;
        const seg = trimEndpoint(a, b, 19, edge.directed ? 21 : 19);
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const nx = -dy / dist;
        const ny = dx / dist;
        const mx = (a.x + b.x) / 2 + nx * 10;
        const my = (a.y + b.y) / 2 + ny * 10;
        const weightStr = edge.weight !== undefined ? String(edge.weight) : '';
        const pillW = weightStr ? computeLabelPillWidth(weightStr, 11, 14) : 0;
        return (
          <g key={`gedge-${idx}`} opacity={0.25 + 0.75 * p}>
            <line
              x1={seg.start.x}
              y1={seg.start.y}
              x2={seg.end.x}
              y2={seg.end.y}
              stroke={stroke}
              strokeWidth={edge.highlight ? 3 : 1.9}
              strokeLinecap="round"
              markerEnd={edge.directed ? `url(#${arrowId})` : undefined}
            />
            {weightStr ? (
              <g>
                <rect
                  x={mx - pillW / 2}
                  y={my - 10}
                  width={pillW}
                  height={20}
                  rx={6}
                  fill={t.canvas}
                  stroke={edge.highlight ? t.accent : t.grid}
                  strokeWidth={1}
                />
                <SvgMathLabel
                  x={mx}
                  y={my}
                  text={weightStr}
                  fill={edge.highlight ? t.accent : t.muted}
                  fontSize={11.5}
                  fontWeight={700}
                  dominantBaseline="middle"
                  latexMode={latexMode}
                  haloColor={t.canvas}
                />
              </g>
            ) : null}
          </g>
        );
      })}
      {nodes.map((node) => (
        <g key={`gnode-${node.id}`}>
          <circle
            cx={node.x}
            cy={node.y}
            r={18}
            fill={node.highlight ? t.primary : t.surface}
            stroke={node.highlight ? t.primary : t.axis}
            strokeWidth={2}
          />
          <SvgMathLabel
            x={node.x}
            y={node.y}
            text={node.label ?? node.id}
            fill={node.highlight ? t.canvas : t.ink}
            fontSize={13}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
          />
        </g>
      ))}
    </SvgFrame>
  );
};

export * from './extra-visuals.js';
