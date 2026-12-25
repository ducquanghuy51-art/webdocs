import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import { formatScientificText, trimEndpoint, computeLabelPillWidth } from '../../geometry-utils.js';
import type { HessCycleDiagramViewProps } from './types.js';

/** Chu trình định luật Hess thể hiện tổng biến thiên enthalpy độc lập với đường đi. */
export const HessCycleDiagramView: FC<HessCycleDiagramViewProps> = ({
  states = [],
  steps = [],
  theme,
  edition,
  progress,
  width = 560,
  height = 340,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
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
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Hess law thermodynamic cycle"
      className={className}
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
        const color = s.highlight ? t.colors.highlight : t.colors.accent;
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
            <rect x={mx - pillW / 2} y={my - 11} width={pillW} height={22} rx={6} fill={t.colors.background} stroke={color} strokeWidth={0.8} strokeOpacity={0.35} />
            <SvgMathLabel
              x={mx}
              y={my}
              text={s.enthalpy ? `${s.label}\\;(${s.enthalpy})` : s.label}
              fill={color}
              fontSize={11.5}
              fontWeight={700}
              dominantBaseline="middle"
              latexMode={latexMode === 'svg-foreign-object' && /[\\^_{}Δ]/.test(labelText) ? latexMode : 'none'}
              haloColor={t.colors.background}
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
              fill={t.colors.surface}
              stroke={i === 0 ? t.colors.accent : t.colors.axis}
              strokeWidth={i === 0 ? 2 : 1.4}
            />
            <SvgMathLabel
              x={pt.x}
              y={pt.y}
              text={st}
              fill={t.colors.textPrimary}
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
