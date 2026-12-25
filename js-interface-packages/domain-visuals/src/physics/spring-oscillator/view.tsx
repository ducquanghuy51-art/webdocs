import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText } from '../../geometry-utils.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { SpringOscillatorViewProps } from './types.js';

/** Con lắc lò xo ngang: vị trí vật, lò xo co giãn và đồ thị x(t) song song. */
export const SpringOscillatorView: FC<SpringOscillatorViewProps> = ({
  amplitude,
  period,
  time,
  massLabel = 'm',
  springConstantLabel = 'k',
  theme,
  edition,
  progress,
  width = 560,
  height = 300,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'sp'}-arrow-${reactId}`;
  const T = Math.max(0.0001, period);
  const now = time ?? p * 2 * T;
  const omega = (2 * Math.PI) / T;
  const safeAmp = Math.max(0.0001, Math.abs(amplitude));
  const x = amplitude * Math.cos(omega * now);
  const padT = title ? 52 : 28;
  const wallX = 36;
  const railY = padT + 52;
  const eqX = 178;
  const scale = 88 / safeAmp;
  const massX = eqX + x * scale;
  const massW = 44;
  const turns = 10;
  const sx0 = wallX;
  const sx1 = massX - massW / 2;
  const springPts = Array.from({ length: turns * 2 + 1 }, (_, i) => {
    const px = sx0 + ((sx1 - sx0) * i) / (turns * 2);
    const py = i === 0 || i === turns * 2 ? railY : railY + (i % 2 === 0 ? -11 : 11);
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(' ');
  const gx0 = 316;
  const gx1 = width - 28;
  const gy0 = padT + 132;
  const gh = 54;
  const curve = Array.from({ length: 100 }, (_, i) => {
    const tt = (i / 99) * 2 * T;
    if (tt > now) return null;
    const px = gx0 + ((gx1 - gx0) * i) / 99;
    const py = gy0 - ((amplitude * Math.cos(omega * tt)) / safeAmp) * gh;
    return `${px.toFixed(1)} ${py.toFixed(1)}`;
  })
    .filter((v): v is string => v !== null)
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${v}`)
    .join(' ');
  const curDotX = gx0 + Math.min(1, now / (2 * T)) * (gx1 - gx0);
  const curDotY = gy0 - (x / safeAmp) * gh;

  return (
    <SvgFrame theme={t} width={width} height={height} title={title} ariaLabel="Spring oscillator" className={className}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.colors.axis} />
        </marker>
      </defs>
      {/* Hatched fixed wall */}
      <line x1={wallX} y1={railY - 44} x2={wallX} y2={railY + 38} stroke={t.colors.axis} strokeWidth={3.5} />
      {Array.from({ length: 8 }, (_, i) => {
        const hy = railY - 40 + i * 10;
        return <line key={`wh-${i}`} x1={wallX} y1={hy} x2={wallX - 9} y2={hy + 7} stroke={t.colors.textSecondary} strokeWidth={1.3} />;
      })}
      <line x1={wallX} y1={railY + 24} x2={gx0 - 24} y2={railY + 24} stroke={t.colors.grid} strokeWidth={2} />
      <line x1={eqX} y1={railY - 40} x2={eqX} y2={railY + 42} stroke={t.colors.textSecondary} strokeWidth={1.3} strokeDasharray="5 4" />
      <SvgMathLabel
        x={eqX}
        y={railY + 56}
        text="x = 0"
        fill={t.colors.textSecondary}
        fontSize={11.5}
        fontWeight={600}
        dominantBaseline="middle"
        latexMode={latexMode}
        haloColor={t.colors.background}
      />
      <polyline points={springPts} fill="none" stroke={t.colors.secondary} strokeWidth={2.3} strokeLinejoin="round" />
      <rect x={massX - massW / 2} y={railY - 22} width={massW} height={44} rx={8} fill={t.colors.accent} />
      <SvgMathLabel x={massX} y={railY} text={massLabel} fill={t.colors.textOnAccent} fontSize={14} fontWeight={800} dominantBaseline="middle" latexMode={latexMode} />
      <SvgMathLabel x={(wallX + sx1) / 2} y={railY - 22} text={springConstantLabel} fill={t.colors.secondary} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />
      <text x={24} y={padT + 148} fill={t.colors.textSecondary} fontSize={11.5} fontFamily={t.fonts.mono}>
        {formatScientificText(`x = ${fmtNum(x, 2)} · T = ${fmtNum(T, 2)} s`)}
      </text>

      {/* Synchronized x(t) plot */}
      <line x1={gx0} y1={gy0 - gh} x2={gx1} y2={gy0 - gh} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={gx0} y1={gy0 + gh} x2={gx1} y2={gy0 + gh} stroke={t.colors.grid} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={gx0} y1={gy0} x2={gx1 + 8} y2={gy0} stroke={t.colors.axis} strokeWidth={1.6} markerEnd={`url(#${arrowId})`} />
      <line x1={gx0} y1={gy0 + gh + 8} x2={gx0} y2={gy0 - gh - 12} stroke={t.colors.axis} strokeWidth={1.6} markerEnd={`url(#${arrowId})`} />
      <SvgMathLabel x={gx0 - 10} y={gy0 - gh} text="A" textAnchor="end" dominantBaseline="middle" fill={t.colors.textSecondary} fontSize={11} fontWeight={600} latexMode={latexMode} />
      <SvgMathLabel x={gx0 - 10} y={gy0 + gh} text="-A" textAnchor="end" dominantBaseline="middle" fill={t.colors.textSecondary} fontSize={11} fontWeight={600} latexMode={latexMode} />
      <SvgMathLabel x={gx0 - 10} y={gy0 - gh - 18} text="x" textAnchor="end" dominantBaseline="middle" fill={t.colors.axis} fontSize={12} fontWeight={700} latexMode={latexMode} />
      <SvgMathLabel x={gx1 + 14} y={gy0} text="t" textAnchor="start" dominantBaseline="middle" fill={t.colors.axis} fontSize={12} fontWeight={700} latexMode={latexMode} />
      {curve ? <path d={curve} fill="none" stroke={t.colors.highlight} strokeWidth={2.6} strokeLinecap="round" /> : null}
      <circle cx={curDotX} cy={curDotY} r={4} fill={t.colors.highlight} stroke={t.colors.background} strokeWidth={1.5} />
    </SvgFrame>
  );
};
