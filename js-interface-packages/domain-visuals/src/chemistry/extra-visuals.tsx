import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTokens, type DomainVisualBaseProps } from '../theme.js';
import { SvgFrame, fmtNum } from '../svg-frame.js';
import { SvgMathLabel } from '../math-label.js';
import { computeLabelPillWidth, formatScientificText, trimEndpoint } from '../geometry-utils.js';

/* ───────────── PhaseDiagramPTView ───────────── */

export interface PhaseDiagramPTViewProps extends DomainVisualBaseProps {
  /** Điểm ba (T, P) theo thang chuẩn hóa 0..1. */
  readonly triplePoint: { readonly t: number; readonly p: number; readonly label?: string };
  /** Điểm tới hạn (T, P) theo thang chuẩn hóa 0..1. */
  readonly criticalPoint: { readonly t: number; readonly p: number; readonly label?: string };
  /** Nhiệt độ nóng chảy ở áp suất p=1 (chuẩn hóa), tạo độ nghiêng đường nóng chảy. */
  readonly meltingTopT?: number;
  readonly substance?: string;
  /** Điểm trạng thái đang xét (chuẩn hóa 0..1). */
  readonly state?: { readonly t: number; readonly p: number; readonly label?: string };
}

/** Giản đồ pha P–T: vùng rắn/lỏng/khí, điểm ba, điểm tới hạn và một điểm trạng thái. */
export const PhaseDiagramPTView: FC<PhaseDiagramPTViewProps> = ({
  triplePoint,
  criticalPoint,
  meltingTopT,
  substance,
  state,
  theme,
  tokens: overrides,
  progress,
  width = 520,
  height = 360,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const prog = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'pd'}-arrow-${reactId}`;
  const padL = 56;
  const padR = 32;
  const padT = title ? 54 : 32;
  const padB = 46;
  const toX = (v: number) => padL + v * (width - padL - padR);
  const toY = (v: number) => height - padB - v * (height - padT - padB);
  const tp = triplePoint;
  const cp = criticalPoint;
  const topT = meltingTopT ?? tp.t - 0.04;
  const sublimation = `M ${toX(0)} ${toY(0)} Q ${toX(tp.t * 0.55)} ${toY(tp.p * 0.12)} ${toX(tp.t)} ${toY(tp.p)}`;
  const vapor = `M ${toX(tp.t)} ${toY(tp.p)} Q ${toX((tp.t + cp.t) / 2)} ${toY(tp.p + (cp.p - tp.p) * 0.2)} ${toX(cp.t)} ${toY(cp.p)}`;
  const melting = `M ${toX(tp.t)} ${toY(tp.p)} L ${toX(topT)} ${toY(1)}`;

  // Soft shaded phase regions
  const solidFill = `M ${toX(0)} ${toY(0)} Q ${toX(tp.t * 0.55)} ${toY(tp.p * 0.12)} ${toX(tp.t)} ${toY(tp.p)} L ${toX(topT)} ${toY(1)} L ${toX(0)} ${toY(1)} Z`;
  const liquidFill = `M ${toX(topT)} ${toY(1)} L ${toX(tp.t)} ${toY(tp.p)} Q ${toX((tp.t + cp.t) / 2)} ${toY(tp.p + (cp.p - tp.p) * 0.2)} ${toX(cp.t)} ${toY(cp.p)} L ${toX(1)} ${toY(cp.p)} L ${toX(1)} ${toY(1)} Z`;
  const gasFill = `M ${toX(0)} ${toY(0)} Q ${toX(tp.t * 0.55)} ${toY(tp.p * 0.12)} ${toX(tp.t)} ${toY(tp.p)} Q ${toX((tp.t + cp.t) / 2)} ${toY(tp.p + (cp.p - tp.p) * 0.2)} ${toX(cp.t)} ${toY(cp.p)} L ${toX(1)} ${toY(cp.p)} L ${toX(1)} ${toY(0)} Z`;

  const reveal = (op: number) => Math.max(0, Math.min(1, prog * 3 - op));
  const L = (x: number, y: number, text: string, c: string) => (
    <text x={toX(x)} y={toY(y)} textAnchor="middle" fill={c} fontSize={14.5} fontWeight={800} opacity={reveal(2)}>
      {text}
    </text>
  );

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="P–T phase diagram" className={className} medium={medium}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.axis} />
        </marker>
      </defs>
      <path d={solidFill} fill={t.primary} fillOpacity={0.09} opacity={reveal(0.5)} />
      <path d={liquidFill} fill={t.accent} fillOpacity={0.09} opacity={reveal(0.8)} />
      <path d={gasFill} fill={t.secondary} fillOpacity={0.09} opacity={reveal(0.8)} />

      {/* Dashed axis guides for TP & CP */}
      <line x1={toX(tp.t)} y1={toY(tp.p)} x2={toX(tp.t)} y2={height - padB} stroke={t.muted} strokeWidth={1.1} strokeDasharray="4 3" opacity={reveal(1.5)} />
      <line x1={padL} y1={toY(tp.p)} x2={toX(tp.t)} y2={toY(tp.p)} stroke={t.muted} strokeWidth={1.1} strokeDasharray="4 3" opacity={reveal(1.5)} />
      <line x1={toX(cp.t)} y1={toY(cp.p)} x2={toX(cp.t)} y2={height - padB} stroke={t.highlight} strokeWidth={1.1} strokeDasharray="4 3" opacity={0.6 * reveal(1.5)} />
      <line x1={padL} y1={toY(cp.p)} x2={toX(cp.t)} y2={toY(cp.p)} stroke={t.highlight} strokeWidth={1.1} strokeDasharray="4 3" opacity={0.6 * reveal(1.5)} />

      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 10} stroke={t.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={width - padR + 10} y2={height - padB} stroke={t.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <text x={(padL + width - padR) / 2} y={height - 12} textAnchor="middle" fill={t.muted} fontSize={12}>
        Nhiệt độ T
      </text>
      <text x={18} y={(padT + height - padB) / 2} transform={`rotate(-90 18 ${(padT + height - padB) / 2})`} textAnchor="middle" fill={t.muted} fontSize={12}>
        Áp suất P
      </text>
      <path d={sublimation} fill="none" stroke={t.secondary} strokeWidth={2.6} strokeLinecap="round" opacity={reveal(0)} />
      <path d={melting} fill="none" stroke={t.primary} strokeWidth={2.6} strokeLinecap="round" opacity={reveal(0.5)} />
      <path d={vapor} fill="none" stroke={t.accent} strokeWidth={2.6} strokeLinecap="round" opacity={reveal(1)} />
      {L(tp.t * 0.35, Math.max(0.55, tp.p + 0.3), 'Rắn', t.primary)}
      {L((tp.t + 1) / 2 + 0.08, Math.max(0.65, cp.p + 0.12), 'Lỏng', t.accent)}
      {L(Math.min(0.9, (tp.t + cp.t) / 2 + 0.18), Math.max(0.12, tp.p * 0.55), 'Khí', t.secondary)}
      <circle cx={toX(tp.t)} cy={toY(tp.p)} r={5.5} fill={t.ink} stroke={t.canvas} strokeWidth={1.5} opacity={reveal(1.5)} />
      <SvgMathLabel x={toX(tp.t) + 10} y={toY(tp.p) + 16} text={tp.label ?? 'TP'} textAnchor="start" dominantBaseline="middle" fill={t.ink} fontSize={11.5} fontWeight={700} latexMode={latexMode} haloColor={t.canvas} />
      <circle cx={toX(cp.t)} cy={toY(cp.p)} r={5.5} fill={t.highlight} stroke={t.canvas} strokeWidth={1.5} opacity={reveal(1.5)} />
      <SvgMathLabel x={toX(cp.t) - 8} y={toY(cp.p) - 14} text={cp.label ?? 'CP'} textAnchor="end" dominantBaseline="middle" fill={t.highlight} fontSize={11.5} fontWeight={700} latexMode={latexMode} haloColor={t.canvas} />
      {state ? (
        <g opacity={reveal(2)}>
          <circle cx={toX(state.t)} cy={toY(state.p)} r={7} fill="none" stroke={t.accent} strokeWidth={2.4} />
          <circle cx={toX(state.t)} cy={toY(state.p)} r={2.6} fill={t.accent} />
          {state.label ? (
            <SvgMathLabel x={toX(state.t) + 12} y={toY(state.p)} text={state.label} textAnchor="start" dominantBaseline="middle" fill={t.accent} fontSize={12} fontWeight={700} latexMode={latexMode} haloColor={t.canvas} />
          ) : null}
        </g>
      ) : null}
      {substance ? (
        <SvgMathLabel x={width - padR} y={padT - 12} text={substance} textAnchor="end" dominantBaseline="middle" fill={t.muted} fontSize={12.5} fontWeight={700} latexMode={latexMode} haloColor={t.canvas} />
      ) : null}
    </SvgFrame>
  );
};

/* ───────────── ReactionKineticsPlotView ───────────── */

export interface KineticsSeries {
  readonly label: string;
  readonly points: readonly { readonly time: number; readonly concentration: number }[];
}

export interface ReactionKineticsPlotViewProps extends DomainVisualBaseProps {
  readonly series: readonly KineticsSeries[];
  readonly rateConstantLabel?: string;
  readonly order?: 0 | 1 | 2;
  readonly halfLife?: number;
  readonly timeUnit?: string;
}

/** Đồ thị nồng độ theo thời gian của các chất trong phản ứng, kèm bậc phản ứng và thời gian bán hủy. */
export const ReactionKineticsPlotView: FC<ReactionKineticsPlotViewProps> = ({
  series,
  rateConstantLabel,
  order,
  halfLife,
  timeUnit = 's',
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 300,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'rk'}-arrow-${reactId}`;
  const padL = 60;
  const padR = 34;
  const padT = title ? 54 : 32;
  const padB = 48;
  const all = series.flatMap((s) => s.points);
  const maxT = Math.max(0.0001, ...all.map((pt) => pt.time));
  const maxC = Math.max(0.0001, ...all.map((pt) => pt.concentration));
  const toX = (v: number) => padL + (v / maxT) * (width - padL - padR);
  const toY = (v: number) => padT + ((maxC - v) / maxC) * (height - padT - padB);
  const palette = [t.primary, t.accent, t.secondary, t.highlight];

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Reaction kinetics plot" className={className} medium={medium}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.axis} />
        </marker>
      </defs>
      {[0, maxC / 2, maxC].map((cVal, i) => (
        <g key={`rkc-${i}`}>
          <line x1={padL} y1={toY(cVal)} x2={width - padR} y2={toY(cVal)} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={padL - 8} y={toY(cVal) + 4} textAnchor="end" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
            {fmtNum(cVal, 2)}
          </text>
        </g>
      ))}
      {[0, maxT / 2, maxT].map((tVal, i) => (
        <text key={`rkt-${i}`} x={toX(tVal)} y={height - padB + 15} textAnchor="middle" fill={t.muted} fontSize={10.5} fontFamily={t.fontMono}>
          {fmtNum(tVal, 1)}
        </text>
      ))}
      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 10} stroke={t.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={width - padR + 10} y2={height - padB} stroke={t.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      {series.map((s, si) => {
        const count = Math.max(2, Math.round(s.points.length * p));
        const d = s.points
          .slice(0, count)
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.time).toFixed(1)} ${toY(pt.concentration).toFixed(1)}`)
          .join(' ');
        const last = s.points[Math.min(count, s.points.length) - 1];
        const color = palette[si % palette.length];
        return (
          <g key={`rk-${si}`}>
            <path d={d} fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
            {last ? (
              <SvgMathLabel
                x={Math.min(width - padR - 4, toX(last.time) + 4)}
                y={toY(last.concentration) - 10}
                text={s.label}
                textAnchor="end"
                dominantBaseline="middle"
                fill={color}
                fontSize={11.5}
                fontWeight={700}
                latexMode={latexMode}
                haloColor={t.canvas}
              />
            ) : null}
          </g>
        );
      })}
      {typeof halfLife === 'number' && halfLife > 0 && halfLife <= maxT ? (
        <g opacity={p > 0.6 ? 1 : 0}>
          <line x1={toX(halfLife)} y1={padT} x2={toX(halfLife)} y2={height - padB} stroke={t.muted} strokeWidth={1.4} strokeDasharray="5 4" />
          <SvgMathLabel
            x={toX(halfLife) + 8}
            y={padT + 14}
            text={`t_{1/2} = ${fmtNum(halfLife)}\\,${timeUnit}`}
            textAnchor="start"
            dominantBaseline="middle"
            fill={t.muted}
            fontSize={11.5}
            fontWeight={600}
            latexMode={latexMode}
            haloColor={t.canvas}
          />
        </g>
      ) : null}
      <text x={(padL + width - padR) / 2} y={height - 10} textAnchor="middle" fill={t.muted} fontSize={11.5}>
        Thời gian ({timeUnit})
      </text>
      <text x={16} y={(padT + height - padB) / 2} transform={`rotate(-90 16 ${(padT + height - padB) / 2})`} textAnchor="middle" fill={t.muted} fontSize={11.5}>
        [C] (mol/L)
      </text>
      {(rateConstantLabel || order !== undefined) ? (
        <SvgMathLabel
          x={width - padR}
          y={padT - 12}
          text={[order !== undefined ? `\\text{bậc } ${order}` : '', rateConstantLabel ?? ''].filter(Boolean).join(',\\; ')}
          textAnchor="end"
          dominantBaseline="middle"
          fill={t.ink}
          fontSize={12}
          fontWeight={600}
          latexMode={latexMode}
        />
      ) : null}
    </SvgFrame>
  );
};

/* ───────────── HessCycleDiagramView ───────────── */

export interface HessStepArrow {
  readonly from: number;
  readonly to: number;
  readonly label: string;
  readonly enthalpy?: string;
  readonly highlight?: boolean;
}

export interface HessCycleDiagramViewProps extends DomainVisualBaseProps {
  readonly states: readonly string[];
  readonly steps: readonly HessStepArrow[];
}

/** Chu trình định luật Hess thể hiện tổng biến thiên enthalpy độc lập với đường đi. */
export const HessCycleDiagramView: FC<HessCycleDiagramViewProps> = ({
  states = [],
  steps = [],
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 340,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'hc'}-arrow-${reactId}`;
  const padT = title ? 56 : 28;
  const cx = width / 2;
  const cy = padT + (height - padT - 28) / 2;
  const n = Math.max(2, states.length);

  const boxWidths = states.map((st) => Math.max(116, Math.min(200, computeLabelPillWidth(st, 12.5, 28))));
  const boxH = 42;

  const pos = states.map((_, i) => {
    if (n === 3) {
      if (i === 0) return { x: 118, y: padT + 46 };
      if (i === 1) return { x: width - 118, y: padT + 46 };
      return { x: cx, y: height - 56 };
    }
    const ang = -Math.PI / 2 + (i / n) * Math.PI * 2;
    const rx = width * 0.32;
    const ry = (height - padT - 80) * 0.42;
    return { x: cx + Math.cos(ang) * rx, y: cy + Math.sin(ang) * ry };
  });

  const rectEdgeOffset = (dx: number, dy: number, halfW: number, halfH: number) => {
    const dist = Math.hypot(dx, dy) || 1;
    const ux = Math.abs(dx / dist);
    const uy = Math.abs(dy / dist);
    const tx = ux > 1e-4 ? halfW / ux : Infinity;
    const ty = uy > 1e-4 ? halfH / uy : Infinity;
    return Math.min(tx, ty) + 4;
  };

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Hess law thermodynamic cycle"
      className={className}
      medium={medium}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>
      {steps.map((s, idx) => {
        const a = pos[s.from];
        const b = pos[s.to];
        if (!a || !b) return null;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const trimA = rectEdgeOffset(dx, dy, boxWidths[s.from] / 2, boxH / 2);
        const trimB = rectEdgeOffset(dx, dy, boxWidths[s.to] / 2, boxH / 2);
        const seg = trimEndpoint(a, b, trimA, trimB);
        const curEnd = {
          x: seg.start.x + (seg.end.x - seg.start.x) * p,
          y: seg.start.y + (seg.end.y - seg.start.y) * p,
        };
        const color = s.highlight ? t.accent : t.primary;
        const mx = (seg.start.x + seg.end.x) / 2;
        const my = (seg.start.y + seg.end.y) / 2;
        const labelText = s.enthalpy ? `${s.label} (${formatScientificText(s.enthalpy)})` : s.label;
        const pillW = computeLabelPillWidth(labelText, 11.5, 18);
        return (
          <g key={`hess-step-${idx}`}>
            <line
              x1={seg.start.x}
              y1={seg.start.y}
              x2={curEnd.x}
              y2={curEnd.y}
              stroke={color}
              strokeWidth={s.highlight ? 2.6 : 2}
              strokeLinecap="round"
              markerEnd={p > 0.25 ? `url(#${arrowId})` : undefined}
            />
            <rect x={mx - pillW / 2} y={my - 11} width={pillW} height={22} rx={6} fill={t.canvas} stroke={color} strokeWidth={0.8} strokeOpacity={0.35} />
            <SvgMathLabel
              x={mx}
              y={my}
              text={s.enthalpy ? `${s.label}\\;(${s.enthalpy})` : s.label}
              fill={color}
              fontSize={11.5}
              fontWeight={700}
              dominantBaseline="middle"
              latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}Δ]/.test(labelText) ? latexMode : 'none'}
              haloColor={t.canvas}
            />
          </g>
        );
      })}
      {states.map((st, i) => {
        const pt = pos[i];
        const w = boxWidths[i];
        return (
          <g key={`hess-state-${i}`}>
            <rect
              x={pt.x - w / 2}
              y={pt.y - boxH / 2}
              width={w}
              height={boxH}
              rx={10}
              fill={t.surface}
              stroke={i === 0 ? t.primary : t.axis}
              strokeWidth={i === 0 ? 2 : 1.4}
            />
            <SvgMathLabel
              x={pt.x}
              y={pt.y}
              text={st}
              fill={t.ink}
              fontSize={12.5}
              fontWeight={700}
              dominantBaseline="middle"
              latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}]/.test(st) ? latexMode : 'none'}
            />
          </g>
        );
      })}
    </SvgFrame>
  );
};
