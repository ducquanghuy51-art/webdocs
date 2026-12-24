import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTokens, type DomainVisualBaseProps } from '../theme.js';
import { SvgFrame, fmtNum } from '../svg-frame.js';
import { SvgMathLabel } from '../math-label.js';
import { formatScientificText } from '../geometry-utils.js';

/* ───────────── ConfidenceIntervalPlotView ───────────── */

export interface ConfidenceIntervalItem {
  readonly label: string;
  readonly estimate: number;
  readonly lower: number;
  readonly upper: number;
}

export interface ConfidenceIntervalPlotViewProps extends DomainVisualBaseProps {
  readonly intervals: readonly ConfidenceIntervalItem[];
  /** Giá trị tham chiếu (vd. giá trị H0 hoặc tham số thật). */
  readonly referenceValue?: number;
  readonly confidenceLabel?: string;
  readonly domain?: readonly [number, number];
}

/** Khoảng tin cậy nằm ngang (forest plot) cho một hoặc nhiều nhóm. */
export const ConfidenceIntervalPlotView: FC<ConfidenceIntervalPlotViewProps> = ({
  intervals,
  referenceValue,
  confidenceLabel = '95% CI',
  domain,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padL = 116;
  const rightColW = 136;
  const padR = rightColW + 16;
  const padT = title ? 52 : 30;
  const padB = 40;
  const vals = intervals.flatMap((i) => [i.lower, i.upper, i.estimate]);
  if (typeof referenceValue === 'number') vals.push(referenceValue);
  const minV = domain ? domain[0] : vals.length ? Math.min(...vals) : 0;
  const maxV = domain ? domain[1] : vals.length ? Math.max(...vals) : 1;
  const span = maxV - minV || 1;
  const toX = (v: number) => padL + ((v - minV) / span) * Math.max(80, width - padL - padR);
  const rowH = (height - padT - padB) / Math.max(1, intervals.length);
  const palette = [t.primary, t.secondary, t.accent, t.highlight];

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Confidence interval plot" className={className} medium={medium}>
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.axis} strokeWidth={1.8} />
      {typeof referenceValue === 'number' ? (
        <g>
          <line x1={toX(referenceValue)} y1={padT - 6} x2={toX(referenceValue)} y2={height - padB} stroke={t.muted} strokeWidth={1.5} strokeDasharray="6 4" />
          <SvgMathLabel
            x={toX(referenceValue)}
            y={padT - 16}
            text="H_0"
            fill={t.muted}
            fontSize={11}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
          />
          <text x={toX(referenceValue)} y={height - padB + 16} textAnchor="middle" fill={t.muted} fontSize={11} fontFamily={t.fontMono}>
            {formatScientificText(fmtNum(referenceValue))}
          </text>
        </g>
      ) : null}
      {intervals.map((it, idx) => {
        const cy = padT + rowH * (idx + 0.5);
        const color = palette[idx % palette.length];
        const x1 = toX(it.lower);
        const x2 = toX(it.estimate) + (toX(it.upper) - toX(it.estimate)) * p;
        const xs = toX(it.estimate) - (toX(it.estimate) - toX(it.lower)) * p;
        return (
          <g key={`ci-${idx}`}>
            <text x={padL - 12} y={cy + 4} textAnchor="end" fill={t.ink} fontSize={12} fontWeight={600}>
              {it.label}
            </text>
            <line x1={xs} y1={cy} x2={x2} y2={cy} stroke={color} strokeWidth={3} strokeLinecap="round" />
            <line x1={x1} y1={cy - 7} x2={x1} y2={cy + 7} stroke={color} strokeWidth={2} opacity={p > 0.6 ? 1 : 0} />
            <line x1={toX(it.upper)} y1={cy - 7} x2={toX(it.upper)} y2={cy + 7} stroke={color} strokeWidth={2} opacity={p > 0.6 ? 1 : 0} />
            <circle cx={toX(it.estimate)} cy={cy} r={5.5} fill={color} stroke={t.canvas} strokeWidth={1.4} />
            <text x={width - 16} y={cy + 4} textAnchor="end" fill={t.muted} fontSize={11} fontFamily={t.fontMono} opacity={p > 0.6 ? 1 : 0}>
              {formatScientificText(`${fmtNum(it.estimate)} [${fmtNum(it.lower)}; ${fmtNum(it.upper)}]`)}
            </text>
          </g>
        );
      })}
      <text x={width - 16} y={padT - 10} textAnchor="end" fill={t.muted} fontSize={11} fontWeight={600}>
        {confidenceLabel}
      </text>
    </SvgFrame>
  );
};

/* ───────────── HypothesisTestStageView ───────────── */

export interface HypothesisTestStageViewProps extends DomainVisualBaseProps {
  readonly h0?: string;
  readonly h1?: string;
  readonly statisticLabel?: string;
  readonly statisticValue: number;
  /** Giá trị tới hạn dương (kiểm định hai phía dùng ±critical). */
  readonly criticalValue: number;
  readonly pValue?: number;
  readonly alpha?: number;
  readonly tails?: 'two' | 'right' | 'left' | 'two-tailed' | 'right-tailed' | 'left-tailed';
}

/** Đường cong chuẩn với miền bác bỏ, thống kê kiểm định và kết luận bác bỏ/không bác bỏ H0. */
export const HypothesisTestStageView: FC<HypothesisTestStageViewProps> = ({
  h0,
  h1,
  statisticLabel = 'z',
  statisticValue,
  criticalValue,
  pValue,
  alpha = 0.05,
  tails = 'two',
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 320,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padL = 30;
  const padR = 30;
  const padT = title ? 82 : 62;
  const padB = 58;
  const xr = 4;
  const toX = (x: number) => padL + ((x + xr) / (2 * xr)) * (width - padL - padR);
  const pdf = (x: number) => Math.exp(-(x * x) / 2);
  const baseY = height - padB;
  const peak = height - padB - padT;
  const toY = (x: number) => baseY - pdf(x) * peak;
  const steps = 80;
  const xsAll = Array.from({ length: steps + 1 }, (_, i) => -xr + (2 * xr * i) / steps);
  const curve = xsAll.map((x, i) => `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(x).toFixed(1)}`).join(' ');
  const region = (from: number, to: number) => {
    const pts = xsAll.filter((x) => x >= from && x <= to);
    if (pts.length < 2) return '';
    return `M ${toX(pts[0]).toFixed(1)} ${baseY} ${pts.map((x) => `L ${toX(x).toFixed(1)} ${toY(x).toFixed(1)}`).join(' ')} L ${toX(pts[pts.length - 1]).toFixed(1)} ${baseY} Z`;
  };
  const normTails =
    tails === 'two-tailed'
      ? 'two'
      : tails === 'right-tailed'
        ? 'right'
        : tails === 'left-tailed'
          ? 'left'
          : tails;
  const c = Math.abs(criticalValue);
  const regions: string[] = [];
  if (normTails !== 'left') regions.push(region(c, xr));
  if (normTails !== 'right') regions.push(region(-xr, -c));
  const reject =
    normTails === 'two' ? Math.abs(statisticValue) > c : normTails === 'right' ? statisticValue > c : statisticValue < -c;
  const sx = toX(Math.max(-xr, Math.min(xr, statisticValue)));

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Hypothesis test" className={className} medium={medium}>
      {h0 ? (
        <SvgMathLabel x={padL} y={padT - 34} text={`H_0:\\; ${h0}`} textAnchor="start" dominantBaseline="middle" fill={t.ink} fontSize={12.5} fontWeight={600} latexMode={latexMode} />
      ) : null}
      {h1 ? (
        <SvgMathLabel x={padL} y={padT - 14} text={`H_1:\\; ${h1}`} textAnchor="start" dominantBaseline="middle" fill={t.muted} fontSize={12} fontWeight={600} latexMode={latexMode} />
      ) : null}
      {regions.map((d, i) => (
        <path key={`rej-${i}`} d={d} fill={t.accent} fillOpacity={0.35 * p} />
      ))}
      <path d={curve} fill="none" stroke={t.primary} strokeWidth={2.6} />
      <line x1={padL} y1={baseY} x2={width - padR} y2={baseY} stroke={t.axis} strokeWidth={1.8} />
      <line x1={sx} y1={baseY} x2={sx} y2={toY(statisticValue) - 6} stroke={t.highlight} strokeWidth={2.6} opacity={p > 0.3 ? 1 : 0} />
      <SvgMathLabel
        x={sx}
        y={baseY + 18}
        text={`${statisticLabel} = ${fmtNum(statisticValue)}`}
        fill={t.highlight}
        fontSize={12}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode}
      />
      <text x={width - padR} y={baseY + 42} textAnchor="end" fill={reject ? t.accent : t.secondary} fontSize={12.5} fontWeight={700} opacity={p > 0.7 ? 1 : 0}>
        {reject ? 'Bác bỏ H₀' : 'Không bác bỏ H₀'}
        {typeof pValue === 'number' ? formatScientificText(` · p = ${fmtNum(pValue, 4)} ${pValue < alpha ? '<' : '≥'} α = ${fmtNum(alpha, 3)}`) : ''}
      </text>
    </SvgFrame>
  );
};

/* ───────────── DiscretePMFChartView ───────────── */

export interface PmfPoint {
  readonly k: number | string;
  readonly probability: number;
}

export interface DiscretePMFChartViewProps extends DomainVisualBaseProps {
  readonly points: readonly PmfPoint[];
  /** Các k được tô nhấn (vd. biến cố cần tính xác suất). */
  readonly highlightKs?: readonly (number | string)[];
  readonly showCumulative?: boolean;
  readonly expectedValue?: number;
  readonly accentColor?: string;
}

/** Biểu đồ hàm khối xác suất (PMF) dạng lollipop, tùy chọn đường CDF tích lũy. */
export const DiscretePMFChartView: FC<DiscretePMFChartViewProps> = ({
  points,
  highlightKs = [],
  showCumulative = false,
  expectedValue,
  accentColor,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 290,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padL = 56;
  const padR = 28;
  const padT = title ? 52 : 30;
  const padB = 44;
  const plotH = height - padT - padB;
  const plotW = width - padL - padR;
  const maxP = Math.max(0.0001, ...points.map((pt) => pt.probability));
  const yTicks = [0, maxP / 2, maxP];
  const slotW = plotW / Math.max(1, points.length);
  let acc = 0;
  const cum = points.map((pt) => (acc += pt.probability));
  const cdfPath = cum
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${(padL + slotW * (i + 0.5)).toFixed(1)} ${(height - padB - Math.min(1, c) * plotH * p).toFixed(1)}`)
    .join(' ');
  const numericKs = points.map((pt) => Number(pt.k));
  const allNumericK = points.length > 0 && numericKs.every((v) => Number.isFinite(v));
  const exX = (() => {
    if (typeof expectedValue !== 'number') return null;
    if (allNumericK && points.length >= 2) {
      const minK = numericKs[0];
      const maxK = numericKs[numericKs.length - 1];
      const spanK = maxK - minK;
      if (spanK !== 0) {
        const firstCx = padL + slotW * 0.5;
        const lastCx = padL + slotW * (points.length - 0.5);
        return firstCx + ((expectedValue - minK) / spanK) * (lastCx - firstCx);
      }
    }
    return padL + plotW * 0.5;
  })();

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Discrete PMF chart" className={className} medium={medium}>
      {yTicks.map((yt, i) => {
        const y = height - padB - (yt / maxP) * plotH;
        return (
          <g key={`pmfyt-${i}`}>
            <line x1={padL} y1={y} x2={width - padR} y2={y} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
            <text x={padL - 8} y={y + 4} textAnchor="end" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
              {fmtNum(yt, 2)}
            </text>
          </g>
        );
      })}
      <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke={t.axis} strokeWidth={1.8} />
      <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke={t.axis} strokeWidth={1.8} />
      {points.map((pt, i) => {
        const cx = padL + slotW * (i + 0.5);
        const h = (pt.probability / maxP) * plotH * p;
        const hi = highlightKs.some((k) => String(k) === String(pt.k));
        const color = hi ? t.accent : (accentColor ?? t.primary);
        return (
          <g key={`pmf-${i}`}>
            <line x1={cx} y1={height - padB} x2={cx} y2={height - padB - h} stroke={color} strokeWidth={Math.min(8, Math.max(3, slotW * 0.28))} strokeLinecap="round" />
            <circle cx={cx} cy={height - padB - h} r={4.5} fill={color} />
            <text x={cx} y={height - padB - h - 9} textAnchor="middle" fill={t.ink} fontSize={10.5} fontFamily={t.fontMono} opacity={p > 0.6 ? 1 : 0}>
              {fmtNum(pt.probability, 3)}
            </text>
            <text x={cx} y={height - 18} textAnchor="middle" fill={t.muted} fontSize={11}>
              {pt.k}
            </text>
          </g>
        );
      })}
      {showCumulative ? <path d={cdfPath} fill="none" stroke={t.secondary} strokeWidth={2} strokeDasharray="5 4" /> : null}
      {exX !== null && typeof expectedValue === 'number' ? (
        <g opacity={p > 0.5 ? 1 : 0}>
          <line x1={exX} y1={padT} x2={exX} y2={height - padB} stroke={t.highlight} strokeWidth={2} strokeDasharray="5 4" />
          <SvgMathLabel
            x={exX}
            y={padT - 12}
            text={`E[X] = ${fmtNum(expectedValue, 2)}`}
            fill={t.highlight}
            fontSize={11.5}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.canvas}
          />
        </g>
      ) : null}
      <text x={16} y={(padT + height - padB) / 2} transform={`rotate(-90 16 ${(padT + height - padB) / 2})`} textAnchor="middle" fill={t.muted} fontSize={11}>
        P(X = k)
      </text>
    </SvgFrame>
  );
};

/* ───────────── SummaryStatsPanelView ───────────── */

export interface SummaryStatItem {
  readonly label: string;
  readonly value: number | string;
  readonly unit?: string;
}

export interface SummaryStatsPanelViewProps extends DomainVisualBaseProps {
  readonly stats: readonly SummaryStatItem[];
  readonly columns?: number;
  readonly subtitle?: string;
}

/** Bảng chỉ số thống kê mô tả (n, trung bình, độ lệch chuẩn, ...) dạng lưới thẻ. */
export const SummaryStatsPanelView: FC<SummaryStatsPanelViewProps> = ({
  stats,
  columns = 3,
  subtitle,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const cols = Math.max(1, Math.min(columns, stats.length || 1));
  const rows = Math.ceil(stats.length / cols);
  const padX = 20;
  const gap = 12;
  const padT = (title ? 46 : 20) + (subtitle ? 18 : 0);
  const cellH = 74;
  const h = height ?? padT + rows * (cellH + gap) + 8;
  const cellW = (width - padX * 2 - gap * (cols - 1)) / cols;
  const palette = [t.primary, t.secondary, t.accent, t.highlight];

  return (
    <SvgFrame tokens={t} width={width} height={h} title={title} ariaLabel="Summary statistics panel" className={className} medium={medium}>
      {subtitle ? (
        <text x={padX} y={title ? 44 : 24} fill={t.muted} fontSize={12}>
          {subtitle}
        </text>
      ) : null}
      {stats.map((s, i) => {
        const x = padX + (i % cols) * (cellW + gap);
        const y = padT + Math.floor(i / cols) * (cellH + gap);
        const color = palette[i % palette.length];
        const stagger = Math.max(0, Math.min(1, p * (stats.length + 1) - i));
        const hasTex = /[\\^_{}]/.test(s.label);
        return (
          <g key={`ss-${i}`} opacity={stagger}>
            <rect x={x} y={y} width={cellW} height={cellH} rx={8} fill={t.surface} stroke={t.grid} strokeWidth={0.9} />
            <rect x={x} y={y + 12} width={3.5} height={cellH - 24} rx={2} fill={color} />
            {hasTex ? (
              <SvgMathLabel x={x + 16} y={y + 21} text={s.label} textAnchor="start" dominantBaseline="middle" fill={t.muted} fontSize={11.5} fontWeight={600} latexMode={latexMode} />
            ) : (
              <text x={x + 16} y={y + 24} fill={t.muted} fontSize={11.5}>
                {s.label}
              </text>
            )}
            <text x={x + 16} y={y + 54} fill={t.ink} fontSize={23} fontWeight={700} fontFamily={t.fontMono} style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatScientificText(typeof s.value === 'number' ? fmtNum(s.value, 3) : String(s.value))}
              {s.unit ? (
                <tspan fill={t.muted} fontSize={12} dx={4}>
                  {s.unit}
                </tspan>
              ) : null}
            </text>
          </g>
        );
      })}
    </SvgFrame>
  );
};

/* ───────────── ContingencyTableView ───────────── */

export interface ContingencyTableViewProps extends DomainVisualBaseProps {
  readonly rowLabels: readonly string[];
  readonly columnLabels: readonly string[];
  /** counts[r][c] — tần số quan sát. */
  readonly counts: readonly (readonly number[])[];
  readonly expected?: readonly (readonly number[])[];
  readonly showMarginals?: boolean;
  readonly highlightCell?: readonly [number, number];
}

/** Bảng tần số chéo (contingency) với tổng lề, nền nhiệt và tần số kỳ vọng tùy chọn. */
export const ContingencyTableView: FC<ContingencyTableViewProps> = ({
  rowLabels,
  columnLabels,
  counts,
  expected,
  showMarginals = true,
  highlightCell,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const nR = rowLabels.length;
  const nC = columnLabels.length;
  const rowSum = counts.map((r) => r.reduce((a, b) => a + b, 0));
  const colSum = columnLabels.map((_, c) => counts.reduce((a, r) => a + (r[c] ?? 0), 0));
  const total = rowSum.reduce((a, b) => a + b, 0);
  const maxCell = Math.max(1, ...counts.flat());
  const padL = 110;
  const padR = 20;
  const padT = title ? 50 : 24;
  const headH = 34;
  const cellH = expected ? 50 : 40;
  const totCols = nC + (showMarginals ? 1 : 0);
  const totRows = nR + (showMarginals ? 1 : 0);
  const h = height ?? padT + headH + totRows * cellH + 16;
  const cellW = (width - padL - padR) / Math.max(1, totCols);
  const tableBottom = padT + headH + totRows * cellH;

  return (
    <SvgFrame tokens={t} width={width} height={h} title={title} ariaLabel="Contingency table" className={className} medium={medium}>
      {/* Booktabs horizontal rules */}
      <line x1={20} y1={padT} x2={width - padR} y2={padT} stroke={t.axis} strokeWidth={1.8} />
      <line x1={20} y1={padT + headH} x2={width - padR} y2={padT + headH} stroke={t.axis} strokeWidth={1.2} />
      {showMarginals ? (
        <line x1={20} y1={padT + headH + nR * cellH} x2={width - padR} y2={padT + headH + nR * cellH} stroke={t.muted} strokeWidth={1} />
      ) : null}
      <line x1={20} y1={tableBottom} x2={width - padR} y2={tableBottom} stroke={t.axis} strokeWidth={1.8} />

      {columnLabels.map((c, ci) => (
        <text key={`ch-${ci}`} x={padL + cellW * (ci + 0.5)} y={padT + 22} textAnchor="middle" fill={t.ink} fontSize={12} fontWeight={700}>
          {c}
        </text>
      ))}
      {showMarginals ? (
        <text x={padL + cellW * (nC + 0.5)} y={padT + 22} textAnchor="middle" fill={t.muted} fontSize={12} fontWeight={700}>
          Tổng
        </text>
      ) : null}
      {rowLabels.map((rl, ri) => {
        const y = padT + headH + ri * cellH;
        return (
          <g key={`cr-${ri}`}>
            <text x={padL - 12} y={y + cellH / 2 + 4} textAnchor="end" fill={t.ink} fontSize={12} fontWeight={700}>
              {rl}
            </text>
            {columnLabels.map((_, ci) => {
              const v = counts[ri]?.[ci] ?? 0;
              const x = padL + ci * cellW;
              const isHighlighted = highlightCell && highlightCell[0] === ri && highlightCell[1] === ci;
              return (
                <g key={`cc-${ri}-${ci}`} opacity={Math.max(0, Math.min(1, p * 1.5 - (ri + ci) * 0.05))}>
                  <rect
                    x={x + 2}
                    y={y + 2}
                    width={cellW - 4}
                    height={cellH - 4}
                    rx={6}
                    fill={isHighlighted ? t.accent : t.primary}
                    fillOpacity={isHighlighted ? 0.24 : 0.08 + 0.36 * (v / maxCell)}
                    stroke={isHighlighted ? t.accent : 'none'}
                    strokeWidth={isHighlighted ? 2.4 : 0}
                  />
                  <text x={x + cellW / 2} y={y + (expected ? 22 : cellH / 2 + 5)} textAnchor="middle" fill={t.ink} fontSize={15} fontWeight={700} fontFamily={t.fontMono}>
                    {v}
                  </text>
                  {expected ? (
                    <text x={x + cellW / 2} y={y + 40} textAnchor="middle" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
                      E = {fmtNum(expected[ri]?.[ci] ?? 0)}
                    </text>
                  ) : null}
                </g>
              );
            })}
            {showMarginals ? (
              <text x={padL + cellW * (nC + 0.5)} y={y + cellH / 2 + 5} textAnchor="middle" fill={t.secondary} fontSize={14} fontWeight={700} fontFamily={t.fontMono}>
                {rowSum[ri]}
              </text>
            ) : null}
          </g>
        );
      })}
      {showMarginals ? (
        <g>
          <text x={padL - 12} y={padT + headH + nR * cellH + cellH / 2 + 4} textAnchor="end" fill={t.muted} fontSize={12} fontWeight={700}>
            Tổng
          </text>
          {colSum.map((s, ci) => (
            <text key={`cs-${ci}`} x={padL + cellW * (ci + 0.5)} y={padT + headH + nR * cellH + cellH / 2 + 5} textAnchor="middle" fill={t.secondary} fontSize={14} fontWeight={700} fontFamily={t.fontMono}>
              {s}
            </text>
          ))}
          <text x={padL + cellW * (nC + 0.5)} y={padT + headH + nR * cellH + cellH / 2 + 5} textAnchor="middle" fill={t.accent} fontSize={14} fontWeight={700} fontFamily={t.fontMono}>
            {total}
          </text>
        </g>
      ) : null}
    </SvgFrame>
  );
};

/* ───────────── HeatmapMatrixView ───────────── */

export interface HeatmapMatrixViewProps extends DomainVisualBaseProps {
  readonly rowLabels: readonly string[];
  readonly columnLabels: readonly string[];
  readonly values: readonly (readonly number[])[];
  readonly min?: number;
  readonly max?: number;
}

/** Bản đồ nhiệt ma trận 2D biểu diễn cường độ giá trị theo màu sắc và số liệu trong ô. */
export const HeatmapMatrixView: FC<HeatmapMatrixViewProps> = ({
  rowLabels = [],
  columnLabels = [],
  values = [],
  min,
  max,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 360,
  title,
  className,
  idPrefix,
  medium,
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradId = `${idPrefix ?? 'hm'}-grad-${reactId}`;
  const padL = 86;
  const barW = 14;
  const padR = 64;
  const padT = title ? 64 : 38;
  const padB = 24;
  const nR = Math.max(1, rowLabels.length);
  const nC = Math.max(1, columnLabels.length);
  const cellW = (width - padL - padR) / nC;
  const cellH = (height - padT - padB) / nR;
  const flat = values.flat();
  const lo = min ?? (flat.length ? Math.min(...flat) : 0);
  const hi = max ?? (flat.length ? Math.max(...flat) : 1);
  const span = hi - lo || 1;
  const barX = width - padR + 14;
  const barH = height - padT - padB;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Heatmap matrix"
      className={className}
      medium={medium}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={t.primary} stopOpacity="0.12" />
          <stop offset="100%" stopColor={t.primary} stopOpacity="0.90" />
        </linearGradient>
      </defs>
      {columnLabels.map((col, ci) => (
        <text
          key={`hm-c-${ci}`}
          x={padL + (ci + 0.5) * cellW}
          y={padT - 10}
          textAnchor="middle"
          fill={t.muted}
          fontSize={11.5}
          fontWeight={700}
        >
          {col}
        </text>
      ))}
      {rowLabels.map((row, ri) => (
        <g key={`hm-r-${ri}`}>
          <text
            x={padL - 10}
            y={padT + (ri + 0.5) * cellH + 4}
            textAnchor="end"
            fill={t.muted}
            fontSize={11.5}
            fontWeight={700}
          >
            {row}
          </text>
          {columnLabels.map((_, ci) => {
            const val = values[ri]?.[ci] ?? 0;
            const norm = Math.max(0, Math.min(1, (val - lo) / span));
            const opacity = (0.12 + norm * 0.78) * p;
            const x = padL + ci * cellW + 2;
            const y = padT + ri * cellH + 2;
            const textColor =
              t.mode === 'dark'
                ? norm > 0.65
                  ? t.canvas
                  : t.ink
                : norm > 0.52
                  ? t.canvas
                  : t.ink;
            return (
              <g key={`hm-cell-${ri}-${ci}`}>
                <rect
                  x={x}
                  y={y}
                  width={Math.max(4, cellW - 4)}
                  height={Math.max(4, cellH - 4)}
                  rx={6}
                  fill={t.primary}
                  fillOpacity={opacity}
                  stroke={t.grid}
                />
                <text
                  x={padL + (ci + 0.5) * cellW}
                  y={padT + (ri + 0.5) * cellH + 4}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize={12}
                  fontWeight={700}
                  fontFamily={t.fontMono}
                >
                  {formatScientificText(fmtNum(val, 2))}
                </text>
              </g>
            );
          })}
        </g>
      ))}
      {/* Colorbar */}
      <g>
        <rect x={barX} y={padT + 2} width={barW} height={Math.max(20, barH - 4)} rx={4} fill={`url(#${gradId})`} stroke={t.grid} strokeWidth={0.8} />
        <text x={barX + barW + 6} y={padT + 10} fill={t.muted} fontSize={10} fontFamily={t.fontMono}>
          {formatScientificText(fmtNum(hi, 1))}
        </text>
        <text x={barX + barW + 6} y={height - padB - 4} fill={t.muted} fontSize={10} fontFamily={t.fontMono}>
          {formatScientificText(fmtNum(lo, 1))}
        </text>
      </g>
    </SvgFrame>
  );
};

/* ───────────── RadarChartView ───────────── */

export interface RadarSeriesSpec {
  readonly label: string;
  readonly values: readonly number[];
  readonly color?: string;
}

export interface RadarChartViewProps extends DomainVisualBaseProps {
  readonly axes: readonly string[];
  readonly series: readonly RadarSeriesSpec[];
  readonly maxValue?: number;
}

/** Biểu đồ mạng nhện đa trục so sánh nhiều chiều dữ liệu định lượng. */
export const RadarChartView: FC<RadarChartViewProps> = ({
  axes = ['A', 'B', 'C'],
  series = [],
  maxValue = 100,
  theme,
  tokens: overrides,
  progress,
  width = 500,
  height = 380,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padT = title ? 48 : 20;
  const cx = width / 2;
  const cy = padT + (height - padT - (series.length >= 2 ? 40 : 20)) / 2;
  const r = Math.min(width - 130, height - padT - (series.length >= 2 ? 64 : 44)) * 0.42;
  const n = Math.max(3, axes.length);
  const palette = [t.primary, t.accent, t.secondary, t.highlight];

  const ptAt = (idx: number, ratio: number) => {
    const ang = -Math.PI / 2 + (idx / n) * Math.PI * 2;
    return { x: cx + Math.cos(ang) * r * ratio, y: cy + Math.sin(ang) * r * ratio, ang };
  };

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Radar chart"
      className={className}
      medium={medium}
    >
      {[0.25, 0.5, 0.75, 1].map((ring) => {
        const d = axes
          .map((_, i) => {
            const pt = ptAt(i, ring);
            return `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
          })
          .join(' ') + ' Z';
        return <path key={`ring-${ring}`} d={d} fill="none" stroke={t.grid} />;
      })}
      {axes.map((ax, i) => {
        const end = ptAt(i, 1);
        const lbl = ptAt(i, 1.18);
        const cosA = Math.cos(end.ang);
        const anchor = cosA > 0.25 ? 'start' : cosA < -0.25 ? 'end' : 'middle';
        return (
          <g key={`ax-${i}`}>
            <line x1={cx} y1={cy} x2={end.x} y2={end.y} stroke={t.grid} />
            <text
              x={lbl.x}
              y={lbl.y + 4}
              textAnchor={anchor}
              fill={t.ink}
              fontSize={11.5}
              fontWeight={600}
            >
              {ax}
            </text>
          </g>
        );
      })}
      {series.map((s, si) => {
        const col = s.color ?? palette[si % palette.length];
        const d =
          axes
            .map((_, i) => {
              const ratio = Math.max(0, Math.min(1, (s.values[i] ?? 0) / (maxValue || 1))) * p;
              const pt = ptAt(i, ratio);
              return `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
            })
            .join(' ') + ' Z';
        return (
          <path
            key={`rs-${si}`}
            d={d}
            fill={col}
            fillOpacity={0.2}
            stroke={col}
            strokeWidth={2.4}
          />
        );
      })}
      {series.length >= 2 ? (
        <g>
          {series.map((s, si) => {
            const col = s.color ?? palette[si % palette.length];
            const spacing = Math.min(110, (width - 60) / series.length);
            const lx = width / 2 - ((series.length - 1) * spacing) / 2 + si * spacing;
            const ly = height - 14;
            return (
              <g key={`rleg-${si}`}>
                <rect x={lx - 26} y={ly - 6} width={10} height={10} rx={2} fill={col} />
                <text x={lx - 12} y={ly + 3} fill={t.ink} fontSize={11} fontWeight={600}>
                  {s.label}
                </text>
              </g>
            );
          })}
        </g>
      ) : null}
    </SvgFrame>
  );
};

/* ───────────── PieDonutChartView ───────────── */

export interface PieDonutSlice {
  readonly label: string;
  readonly value: number;
  readonly color?: string;
}

export interface PieDonutChartViewProps extends DomainVisualBaseProps {
  readonly slices: readonly PieDonutSlice[];
  readonly innerRadiusRatio?: number;
  readonly centerLabel?: string;
}

/** Biểu đồ tròn / vành khuyên (Donut) minh họa cơ cấu tỷ trọng phần trăm. */
export const PieDonutChartView: FC<PieDonutChartViewProps> = ({
  slices = [],
  innerRadiusRatio = 0.52,
  centerLabel,
  theme,
  tokens: overrides,
  progress,
  width = 520,
  height = 340,
  title,
  className,
  medium,
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padT = title ? 48 : 20;
  const stacked = width < 380;
  const cx = stacked ? width / 2 : width * 0.34;
  const cy = stacked ? padT + (height - padT - 90) / 2 : padT + (height - padT - 20) / 2;
  const rOut = stacked
    ? Math.min(width * 0.34, (height - padT - 100) * 0.44)
    : Math.min(width * 0.26, (height - padT - 30) * 0.44);
  const rIn = rOut * Math.max(0, Math.min(0.85, innerRadiusRatio));
  const total = Math.max(1e-6, slices.reduce((sum, s) => sum + Math.max(0, s.value), 0));
  const palette = [t.primary, t.secondary, t.accent, t.highlight];

  const legendBaseX = stacked ? 24 : cx + rOut + 26;
  const legendCols = slices.length > 6 || stacked ? 2 : 1;
  const colStep = Math.max(110, (width - legendBaseX - 16) / legendCols);

  let angleCursor = -Math.PI / 2;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Pie and donut chart"
      className={className}
      medium={medium}
    >
      {slices.map((sl, i) => {
        const frac = Math.max(0, sl.value) / total;
        const sweep = frac * Math.PI * 2 * p;
        const a0 = angleCursor;
        const a1 = angleCursor + sweep;
        angleCursor += frac * Math.PI * 2;
        if (sweep <= 0.001) return null;
        const large = sweep > Math.PI ? 1 : 0;
        const x0 = cx + Math.cos(a0) * rOut;
        const y0 = cy + Math.sin(a0) * rOut;
        const x1 = cx + Math.cos(a1) * rOut;
        const y1 = cy + Math.sin(a1) * rOut;
        const ix1 = cx + Math.cos(a1) * rIn;
        const iy1 = cy + Math.sin(a1) * rIn;
        const ix0 = cx + Math.cos(a0) * rIn;
        const iy0 = cy + Math.sin(a0) * rIn;
        const d =
          rIn > 0
            ? `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${rOut} ${rOut} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${rIn} ${rIn} 0 ${large} 0 ${ix0.toFixed(1)} ${iy0.toFixed(1)} Z`
            : `M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${rOut} ${rOut} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`;
        const col = sl.color ?? palette[i % palette.length];
        return <path key={`slice-${i}`} d={d} fill={col} stroke={t.canvas} strokeWidth={1.6} />;
      })}
      {centerLabel && rIn > 20 ? (
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          fill={t.ink}
          fontSize={14}
          fontWeight={800}
        >
          {centerLabel}
        </text>
      ) : null}
      {slices.map((sl, i) => {
        const col = sl.color ?? palette[i % palette.length];
        const colIdx = i % legendCols;
        const rowIdx = Math.floor(i / legendCols);
        const lx = legendBaseX + colIdx * colStep;
        const ly = stacked ? cy + rOut + 24 + rowIdx * 22 : padT + 26 + rowIdx * 26;
        const pct = ((Math.max(0, sl.value) / total) * 100).toFixed(1);
        return (
          <g key={`leg-${i}`}>
            <rect x={lx} y={ly - 10} width={11} height={11} rx={3} fill={col} />
            <text x={lx + 17} y={ly} fill={t.ink} fontSize={11.5} fontWeight={600}>
              {sl.label} ({pct}%)
            </text>
          </g>
        );
      })}
    </SvgFrame>
  );
};
