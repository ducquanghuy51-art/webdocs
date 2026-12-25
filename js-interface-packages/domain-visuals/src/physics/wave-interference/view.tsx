import type { FC } from 'react';
import { clampProgress, resolveVisualTokens } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { WaveInterferenceViewProps } from './types.js';

/** Chồng chất hai sóng hình sin: hai sóng thành phần và sóng tổng hợp. */
export const WaveInterferenceView: FC<WaveInterferenceViewProps> = ({
  amplitude1 = 1,
  amplitude2 = 1,
  wavelength1 = 1,
  wavelength2 = 1,
  phaseShift = 0,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 340,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padL = 28;
  const padR = 24;
  const padT = title ? 54 : 34;
  const padB = 26;
  const periods = 3;
  const bandH = (height - padT - padB) / 3;
  const maxA = Math.max(0.0001, amplitude1 + amplitude2);
  const y1 = (x: number) => amplitude1 * Math.sin((2 * Math.PI * x) / wavelength1);
  const y2 = (x: number) => amplitude2 * Math.sin((2 * Math.PI * x) / wavelength2 + phaseShift);
  const N = 160;
  const path = (fn: (x: number) => number, band: number) => {
    const cy = padT + bandH * (band + 0.5);
    const count = Math.max(2, Math.round(N * p));
    return Array.from({ length: count }, (_, i) => {
      const x = (periods * Math.max(wavelength1, wavelength2) * i) / N;
      const px = padL + (i / N) * (width - padL - padR);
      const py = cy - (fn(x) / maxA) * (bandH * 0.42);
      return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
    }).join(' ');
  };
  const tags = ['Sóng 1', 'Sóng 2', 'Tổng hợp'];
  const colors = [t.primary, t.secondary, t.accent];

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Wave interference" className={className} medium={medium}>
      {[0, 1, 2].map((b) => (
        <g key={`wi-${b}`}>
          <line x1={padL} y1={padT + bandH * (b + 0.5)} x2={width - padR} y2={padT + bandH * (b + 0.5)} stroke={t.grid} strokeWidth={1.1} strokeDasharray="4 4" />
          <text x={padL + 4} y={padT + bandH * b + 14} fill={colors[b]} fontSize={11.5} fontWeight={700}>
            {tags[b]}
          </text>
        </g>
      ))}
      <path d={path(y1, 0)} fill="none" stroke={colors[0]} strokeWidth={2.2} strokeLinecap="round" />
      <path d={path(y2, 1)} fill="none" stroke={colors[1]} strokeWidth={2.2} strokeLinecap="round" />
      <path d={path((x) => y1(x) + y2(x), 2)} fill="none" stroke={colors[2]} strokeWidth={3.2} strokeLinecap="round" />
      <SvgMathLabel
        x={width - padR}
        y={padT - 14}
        text={`\\Delta\\varphi = ${fmtNum(phaseShift, 2)}\\,\\mathrm{rad}`}
        textAnchor="end"
        dominantBaseline="middle"
        fill={t.muted}
        fontSize={12}
        fontWeight={600}
        latexMode={latexMode}
        haloColor={t.canvas}
      />
    </SvgFrame>
  );
};
