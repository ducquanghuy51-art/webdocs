import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { UnitCircleViewProps } from './types.js';

/** Đường tròn đơn vị: điểm (cos θ, sin θ), cung góc và các đoạn sin/cos/tan. */
export const UnitCircleView: FC<UnitCircleViewProps> = ({
  angleDeg,
  showSin = true,
  showCos = true,
  showTan = false,
  showCotAxis = false,
  angleLabel,
  pointLabel,
  specialAngles = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330],
  theme,
  edition,
  progress,
  width = 480,
  height = 400,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'uc'}-arrow-${reactId}`;
  const bottomBarH = 44;
  const topPad = title ? 46 : 24;
  const cx = width / 2;
  const cy = topPad + (height - topPad - bottomBarH) / 2;
  const R = Math.max(56, Math.min(width - 92, height - topPad - bottomBarH - 36) / 2);
  const a = (angleDeg * p * Math.PI) / 180;
  const px = cx + R * Math.cos(a);
  const py = cy - R * Math.sin(a);
  const arcR = R * 0.24;
  const large = Math.abs(angleDeg * p) % 360 > 180 ? 1 : 0;
  const ax = cx + arcR * Math.cos(a);
  const ay = cy - arcR * Math.sin(a);
  const rawTanY = cy - R * Math.tan(a);
  const tanY = Math.max(topPad + 6, Math.min(height - bottomBarH - 6, rawTanY));
  const tanOk = showTan && Math.abs(Math.cos(a)) > 0.12;
  const cotOk = showCotAxis && Math.abs(Math.sin(a)) > 0.12;
  const cotX = cotOk ? Math.max(16, Math.min(width - 16, cx + R / Math.tan(a))) : cx;

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Unit circle" className={className}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.axis} />
        </marker>
      </defs>
      <line x1={cx - R - 20} y1={cy} x2={cx + R + 24} y2={cy} stroke={t.colors.axis} strokeWidth={1.6} markerEnd={`url(#${arrowId})`} />
      <line x1={cx} y1={cy + R + 20} x2={cx} y2={cy - R - 24} stroke={t.colors.axis} strokeWidth={1.6} markerEnd={`url(#${arrowId})`} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={t.colors.textSecondary} strokeWidth={1.8} />
      {specialAngles.map((deg) => {
        const r = (deg * Math.PI) / 180;
        return <circle key={`sa-${deg}`} cx={cx + R * Math.cos(r)} cy={cy - R * Math.sin(r)} r={2.4} fill={t.colors.textSecondary} />;
      })}
      {/* Cardinal π markers */}
      <SvgMathLabel x={cx + R + 12} y={cy + 14} text="0" fill={t.colors.textSecondary} fontSize={11} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />
      <SvgMathLabel x={cx + 14} y={cy - R - 10} text={'\\frac{\\pi}{2}'} fill={t.colors.textSecondary} fontSize={11} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />
      <SvgMathLabel x={cx - R - 14} y={cy + 14} text={'\\pi'} fill={t.colors.textSecondary} fontSize={11} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />
      <SvgMathLabel x={cx + 16} y={cy + R + 10} text={'\\frac{3\\pi}{2}'} fill={t.colors.textSecondary} fontSize={11} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />

      {showCos ? <line x1={cx} y1={cy} x2={px} y2={cy} stroke={t.colors.secondary} strokeWidth={3.2} /> : null}
      {showSin ? <line x1={px} y1={cy} x2={px} y2={py} stroke={t.colors.highlight} strokeWidth={3.2} /> : null}
      {tanOk ? <line x1={cx + R} y1={cy} x2={cx + R} y2={tanY} stroke={t.colors.tones.danger.ink} strokeWidth={2.8} /> : null}
      {cotOk ? (
        <g>
          <line x1={cx - R - 16} y1={cy - R} x2={cx + R + 16} y2={cy - R} stroke={t.colors.grid} strokeWidth={1.2} strokeDasharray="4 4" />
          <line x1={cx} y1={cy - R} x2={cotX} y2={cy - R} stroke={t.colors.secondary} strokeWidth={2.8} />
        </g>
      ) : null}
      <line x1={cx} y1={cy} x2={px} y2={py} stroke={t.colors.accent} strokeWidth={2.8} />
      <path d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${large} 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`} fill="none" stroke={t.colors.accent} strokeWidth={2} />
      <circle cx={px} cy={py} r={5.5} fill={t.colors.accent} stroke={t.colors.background} strokeWidth={1.8} />
      {pointLabel ? (
        <SvgMathLabel x={px + 10} y={py - 12} text={pointLabel} fill={t.colors.textPrimary} fontSize={12} fontWeight={700} textAnchor="start" dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />
      ) : null}
      <SvgMathLabel
        x={cx + arcR + 10}
        y={cy - 10}
        text={angleLabel ?? `\\theta = ${fmtNum(angleDeg * p, 0)}^\\circ`}
        fill={t.colors.accent}
        fontSize={12}
        fontWeight={700}
        textAnchor="start"
        dominantBaseline="middle"
        latexMode={latexMode}
        haloColor={t.colors.background}
      />

      {/* Clean bottom readout bar with zero clipping */}
      <line x1={16} y1={height - bottomBarH + 4} x2={width - 16} y2={height - bottomBarH + 4} stroke={t.colors.grid} strokeWidth={1} />
      {showCos ? (
        <text x={20} y={height - 22} fill={t.colors.secondary} fontSize={11.5} fontWeight={600} fontFamily={t.fonts.mono}>
          {formatScientificText(`cos θ = ${fmtNum(Math.cos(a), 3)}`)}
        </text>
      ) : null}
      {showSin ? (
        <text x={width / 2} y={height - 22} textAnchor="middle" fill={t.colors.highlight} fontSize={11.5} fontWeight={600} fontFamily={t.fonts.mono}>
          {formatScientificText(`sin θ = ${fmtNum(Math.sin(a), 3)}`)}
        </text>
      ) : null}
      {tanOk ? (
        <text x={width - 20} y={height - 22} textAnchor="end" fill={t.colors.tones.danger.ink} fontSize={11.5} fontWeight={600} fontFamily={t.fonts.mono}>
          {formatScientificText(`tan θ = ${fmtNum(Math.tan(a), 3)}`)}
        </text>
      ) : null}
      {cotOk ? (
        <text x={width - 20} y={height - 8} textAnchor="end" fill={t.colors.secondary} fontSize={11} fontWeight={600} fontFamily={t.fonts.mono}>
          {formatScientificText(`cot θ = ${fmtNum(1 / Math.tan(a), 3)}`)}
        </text>
      ) : null}
    </SvgFrame>
  );
};
