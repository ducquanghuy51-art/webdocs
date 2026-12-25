import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { ThermoCycleDiagramViewProps } from './types.js';

/**
 * Pure SVG p-V thermodynamic cycle diagram.
 */
export const ThermoCycleDiagramView: FC<ThermoCycleDiagramViewProps> = ({
  states,
  cycleLabel,
  theme,
  edition,
  progress,
  width = 520,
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
  const arrowId = `${idPrefix ?? 'tc'}-arrow-${reactId}`;
  const padL = 56;
  const padR = 32;
  const padT = title ? 48 : 30;
  const padB = 42;
  const vs = states.map((s) => s.volume);
  const ps = states.map((s) => s.pressure);
  const minV = vs.length ? Math.min(...vs) * 0.78 : 0;
  const maxV = vs.length ? Math.max(...vs) * 1.18 : 10;
  const minP = ps.length ? Math.min(...ps) * 0.78 : 0;
  const maxP = ps.length ? Math.max(...ps) * 1.18 : 10;
  const toX = (v: number) => padL + ((v - minV) / (maxV - minV || 1)) * (width - padL - padR);
  const toY = (pr: number) => padT + ((maxP - pr) / (maxP - minP || 1)) * (height - padT - padB);
  const mapped = states.map((s) => ({ s, x: toX(s.volume), y: toY(s.pressure) }));
  const pts = mapped.map((m) => `${m.x.toFixed(1)},${m.y.toFixed(1)}`).join(' ');
  const centroid =
    mapped.length > 0
      ? {
          x: mapped.reduce((sum, m) => sum + m.x, 0) / mapped.length,
          y: mapped.reduce((sum, m) => sum + m.y, 0) / mapped.length,
        }
      : { x: width / 2, y: height / 2 };

  const vTicks = Array.from({ length: 4 }, (_, i) => Number((minV + ((maxV - minV) * i) / 3).toFixed(1)));
  const pTicks = Array.from({ length: 4 }, (_, i) => Number((minP + ((maxP - minP) * i) / 3).toFixed(1)));

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Thermodynamic cycle"
      className={className}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>

      {vTicks.map((vt, i) => (
        <g key={`vt-${i}`}>
          <line x1={toX(vt)} y1={padT} x2={toX(vt)} y2={height - padB} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={toX(vt)} y={height - padB + 16} textAnchor="middle" fill={t.colors.textSecondary} fontSize={11} fontFamily={t.fonts.mono}>
            {fmtNum(vt, 1)}
          </text>
        </g>
      ))}
      {pTicks.map((pt, i) => (
        <g key={`pt-${i}`}>
          <line x1={padL} y1={toY(pt)} x2={width - padR} y2={toY(pt)} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={padL - 8} y={toY(pt) + 4} textAnchor="end" fill={t.colors.textSecondary} fontSize={11} fontFamily={t.fonts.mono}>
            {fmtNum(pt, 1)}
          </text>
        </g>
      ))}

      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 10} stroke={t.colors.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={width - padR + 10} y2={height - padB} stroke={t.colors.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <SvgMathLabel x={padL - 22} y={padT + 2} text="P" fill={t.colors.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />
      <SvgMathLabel x={width - padR + 18} y={height - padB} text="V" fill={t.colors.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />

      {pts ? (
        <polygon points={pts} fill={t.colors.accent} fillOpacity={0.14} stroke={t.colors.accent} strokeWidth={2.4} strokeLinejoin="round" opacity={p} />
      ) : null}

      {/* Mid-edge cycle direction arrows */}
      {mapped.length >= 2 && p > 0.35
        ? mapped.map((m, i) => {
            const next = mapped[(i + 1) % mapped.length];
            const mx = (m.x + next.x) / 2;
            const my = (m.y + next.y) / 2;
            const dx = next.x - m.x;
            const dy = next.y - m.y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < 28) return null;
            return (
              <line
                key={`tdir-${i}`}
                x1={mx - (dx / dist) * 6}
                y1={my - (dy / dist) * 6}
                x2={mx + (dx / dist) * 6}
                y2={my + (dy / dist) * 6}
                stroke={t.colors.accent}
                strokeWidth={2.2}
                markerEnd={`url(#${arrowId})`}
              />
            );
          })
        : null}

      {mapped.length >= 3 && p > 0.5 ? (
        <SvgMathLabel
          x={centroid.x}
          y={centroid.y}
          text="W"
          fill={t.colors.accent}
          fontSize={13.5}
          fontWeight={700}
          dominantBaseline="middle"
          latexMode={latexMode}
          haloColor={t.colors.background}
        />
      ) : null}

      {mapped.map((m, idx) => (
        <g key={`ts-${idx}`}>
          <circle cx={m.x} cy={m.y} r={4.5} fill={t.colors.highlight} stroke={t.colors.background} strokeWidth={1.6} />
          <SvgMathLabel
            x={m.x + (m.x >= centroid.x ? 10 : -10)}
            y={m.y + (m.y <= centroid.y ? -12 : 14)}
            text={m.s.label}
            textAnchor={m.x >= centroid.x ? 'start' : 'end'}
            dominantBaseline="middle"
            fill={t.colors.textPrimary}
            fontSize={12}
            fontWeight={700}
            latexMode={latexMode}
            haloColor={t.colors.background}
          />
        </g>
      ))}
      {cycleLabel ? (
        <text x={width - padR} y={padT + 12} textAnchor="end" fill={t.colors.textSecondary} fontSize={12}>
          {cycleLabel}
        </text>
      ) : null}
    </SvgFrame>
  );
};
