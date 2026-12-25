import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import type { PhaseDiagramPTViewProps } from './types.js';

/** Giản đồ pha P–T: vùng rắn/lỏng/khí, điểm ba, điểm tới hạn và một điểm trạng thái. */
export const PhaseDiagramPTView: FC<PhaseDiagramPTViewProps> = ({
  triplePoint,
  criticalPoint,
  meltingTopT,
  substance,
  state,
  theme,
  edition,
  progress,
  width = 520,
  height = 360,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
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
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="P–T phase diagram" className={className}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.axis} />
        </marker>
      </defs>
      <path d={solidFill} fill={t.colors.accent} fillOpacity={0.09} opacity={reveal(0.5)} />
      <path d={liquidFill} fill={t.colors.highlight} fillOpacity={0.09} opacity={reveal(0.8)} />
      <path d={gasFill} fill={t.colors.secondary} fillOpacity={0.09} opacity={reveal(0.8)} />

      {/* Dashed axis guides for TP & CP */}
      <line x1={toX(tp.t)} y1={toY(tp.p)} x2={toX(tp.t)} y2={height - padB} stroke={t.colors.textSecondary} strokeWidth={1.1} strokeDasharray="4 3" opacity={reveal(1.5)} />
      <line x1={padL} y1={toY(tp.p)} x2={toX(tp.t)} y2={toY(tp.p)} stroke={t.colors.textSecondary} strokeWidth={1.1} strokeDasharray="4 3" opacity={reveal(1.5)} />
      <line x1={toX(cp.t)} y1={toY(cp.p)} x2={toX(cp.t)} y2={height - padB} stroke={t.colors.tones.danger.ink} strokeWidth={1.1} strokeDasharray="4 3" opacity={0.6 * reveal(1.5)} />
      <line x1={padL} y1={toY(cp.p)} x2={toX(cp.t)} y2={toY(cp.p)} stroke={t.colors.tones.danger.ink} strokeWidth={1.1} strokeDasharray="4 3" opacity={0.6 * reveal(1.5)} />

      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 10} stroke={t.colors.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={width - padR + 10} y2={height - padB} stroke={t.colors.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <text x={(padL + width - padR) / 2} y={height - 12} textAnchor="middle" fill={t.colors.textSecondary} fontSize={12}>
        Nhiệt độ T
      </text>
      <text x={18} y={(padT + height - padB) / 2} transform={`rotate(-90 18 ${(padT + height - padB) / 2})`} textAnchor="middle" fill={t.colors.textSecondary} fontSize={12}>
        Áp suất P
      </text>
      <path d={sublimation} fill="none" stroke={t.colors.secondary} strokeWidth={2.6} strokeLinecap="round" opacity={reveal(0)} />
      <path d={melting} fill="none" stroke={t.colors.accent} strokeWidth={2.6} strokeLinecap="round" opacity={reveal(0.5)} />
      <path d={vapor} fill="none" stroke={t.colors.highlight} strokeWidth={2.6} strokeLinecap="round" opacity={reveal(1)} />
      {L(tp.t * 0.35, Math.max(0.55, tp.p + 0.3), 'Rắn', t.colors.accent)}
      {L((tp.t + 1) / 2 + 0.08, Math.max(0.65, cp.p + 0.12), 'Lỏng', t.colors.highlight)}
      {L(Math.min(0.9, (tp.t + cp.t) / 2 + 0.18), Math.max(0.12, tp.p * 0.55), 'Khí', t.colors.secondary)}
      <circle cx={toX(tp.t)} cy={toY(tp.p)} r={5.5} fill={t.colors.textPrimary} stroke={t.colors.background} strokeWidth={1.5} opacity={reveal(1.5)} />
      <SvgMathLabel x={toX(tp.t) + 10} y={toY(tp.p) + 16} text={tp.label ?? 'TP'} textAnchor="start" dominantBaseline="middle" fill={t.colors.textPrimary} fontSize={11.5} fontWeight={700} latexMode={latexMode} haloColor={t.colors.background} />
      <circle cx={toX(cp.t)} cy={toY(cp.p)} r={5.5} fill={t.colors.tones.danger.ink} stroke={t.colors.background} strokeWidth={1.5} opacity={reveal(1.5)} />
      <SvgMathLabel x={toX(cp.t) - 8} y={toY(cp.p) - 14} text={cp.label ?? 'CP'} textAnchor="end" dominantBaseline="middle" fill={t.colors.tones.danger.ink} fontSize={11.5} fontWeight={700} latexMode={latexMode} haloColor={t.colors.background} />
      {state ? (
        <g opacity={reveal(2)}>
          <circle cx={toX(state.t)} cy={toY(state.p)} r={7} fill="none" stroke={t.colors.highlight} strokeWidth={2.4} />
          <circle cx={toX(state.t)} cy={toY(state.p)} r={2.6} fill={t.colors.highlight} />
          {state.label ? (
            <SvgMathLabel x={toX(state.t) + 12} y={toY(state.p)} text={state.label} textAnchor="start" dominantBaseline="middle" fill={t.colors.highlight} fontSize={12} fontWeight={700} latexMode={latexMode} haloColor={t.colors.background} />
          ) : null}
        </g>
      ) : null}
      {substance ? (
        <SvgMathLabel x={width - padR} y={padT - 12} text={substance} textAnchor="end" dominantBaseline="middle" fill={t.colors.textSecondary} fontSize={12.5} fontWeight={700} latexMode={latexMode} haloColor={t.colors.background} />
      ) : null}
    </SvgFrame>
  );
};
