import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  mapDomainToSvg,
  niceTickValues,
  sampleSpectralCurve,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export type SpectrumMode = 'ir' | 'ms' | 'atomic-line';

export interface SpectralPeak {
  /** Wavenumber (cm^-1) for IR, m/z for MS, or wavelength (nm) for atomic-line */
  position: number;
  /** Intensity 0..100 (%) */
  intensity: number;
  /** Peak width (cm^-1 in IR, nm in atomic-line) */
  width?: number;
  /** Optional LaTeX annotation (e.g. "\\text{O-H}\\,(3300)", "M^+ = 60", "H_\\alpha") */
  labelLatex?: string;
  highlight?: boolean;
  color?: string;
}

export interface SpectralRegionBand {
  from: number;
  to: number;
  labelLatex: string;
  color?: string;
}

export interface ChemSpectrumAnalyzerProps {
  mode: SpectrumMode;
  peaks: SpectralPeak[];
  titleLatex?: string;
  xDomain?: [number, number];
  highlightBands?: SpectralRegionBand[];
  lineKind?: 'emission' | 'absorption';
  molecularIonMz?: number;
  showGrid?: boolean;
  showPeakLabels?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const wavelengthToRgb = (nm: number): [number, number, number] => {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / (440 - 380);
    b = 1;
  } else if (nm >= 440 && nm < 490) {
    g = (nm - 440) / (490 - 440);
    b = 1;
  } else if (nm >= 490 && nm < 510) {
    g = 1;
    b = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / (580 - 510);
    g = 1;
  } else if (nm >= 580 && nm < 645) {
    r = 1;
    g = -(nm - 645) / (645 - 580);
  } else if (nm >= 645 && nm <= 760) {
    r = 1;
  }
  const factor =
    nm < 420
      ? 0.45 + (0.55 * (nm - 380)) / 40
      : nm > 700
        ? 0.45 + (0.55 * (760 - nm)) / 60
        : 1;
  return [
    Math.round(255 * Math.pow(r * factor, 0.85)),
    Math.round(255 * Math.pow(g * factor, 0.85)),
    Math.round(255 * Math.pow(b * factor, 0.85)),
  ];
};

const DEFAULT_IR_BANDS: SpectralRegionBand[] = [
  {from: 3600, to: 3200, labelLatex: '\\text{O-H / N-H}'},
  {from: 1760, to: 1680, labelLatex: '\\text{C=O}'},
  {from: 1260, to: 1020, labelLatex: '\\text{C-O}'},
];

export const ChemSpectrumAnalyzer: React.FC<ChemSpectrumAnalyzerProps> = ({
  mode,
  peaks,
  titleLatex,
  xDomain,
  highlightBands,
  lineKind = 'emission',
  molecularIonMz,
  showGrid = true,
  showPeakLabels = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 600,
  ariaLabel,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const sweepClipId = useSvgId('spec-sweep');
  const rainbowGradId = useSvgId('spec-rainbow');

  const resolvedAriaLabel =
    ariaLabel ??
    (mode === 'ir'
      ? 'Infrared spectroscopy analyzer'
      : mode === 'ms'
        ? 'Mass spectrometry analyzer'
        : 'Atomic optical line spectrum analyzer');

  const padLeft = 96;
  const padRight = 48;
  const padTop = 84;
  const padBottom = 88;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const plotBottom = padTop + plotH;

  const sweepProgress = interpolate(frame - delayFrames, [0, 32], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const revealFactor = Math.max(0.08, sweepProgress);

  const effXDomain: [number, number] = useMemo(() => {
    if (xDomain) return xDomain;
    if (mode === 'ir') return [4000, 400];
    if (mode === 'atomic-line') return [380, 760];
    const maxPos = Math.max(40, ...peaks.map((p) => p.position));
    return [0, Math.ceil((maxPos + 12) / 10) * 10];
  }, [xDomain, mode, peaks]);

  const toX = (val: number) => mapDomainToSvg(val, effXDomain, [padLeft, padLeft + plotW]);
  const toY = (pct: number) => mapDomainToSvg(pct, [0, 100], [plotBottom, padTop]);

  const xTicks = useMemo(() => {
    if (mode === 'ir') {
      return [4000, 3500, 3000, 2500, 2000, 1500, 1000, 500].filter(
        (v) => v <= Math.max(...effXDomain) && v >= Math.min(...effXDomain)
      );
    }
    if (mode === 'atomic-line') {
      return [400, 450, 500, 550, 600, 650, 700, 750].filter(
        (v) => v >= effXDomain[0] && v <= effXDomain[1]
      );
    }
    return niceTickValues(effXDomain, 6);
  }, [mode, effXDomain]);

  // IR Curve synthesis
  const irCurveD = useMemo(() => {
    if (mode !== 'ir') return '';
    const minW = Math.min(effXDomain[0], effXDomain[1]);
    const maxW = Math.max(effXDomain[0], effXDomain[1]);
    const sampled = sampleSpectralCurve(
      peaks.map((pk) => ({
        center: pk.position,
        intensity: Math.max(0, Math.min(100, pk.intensity)),
        width: pk.width ?? 75,
      })),
      [minW, maxW],
      260,
      'lorentzian'
    );
    // Reverse order so it plots left-to-right from 4000 -> 400
    const ordered = effXDomain[0] > effXDomain[1] ? sampled.slice().reverse() : sampled;
    return ordered
      .map((pt, idx) => {
        const transmittance = Math.max(4, Math.min(97, 97 - pt.y * 0.9));
        return `${idx === 0 ? 'M' : 'L'} ${toX(pt.x).toFixed(1)} ${toY(transmittance).toFixed(1)}`;
      })
      .join(' ');
  }, [mode, peaks, effXDomain, padLeft, plotW, padTop, plotH]);

  const defaultTitle =
    mode === 'ir'
      ? '\\text{Phổ hồng ngoại (IR)}'
      : mode === 'ms'
        ? '\\text{Phổ khối lượng (MS)}'
        : lineKind === 'emission'
          ? '\\text{Quang phổ vạch phát xạ nguyên tử}'
          : '\\text{Quang phổ vạch hấp thụ nguyên tử}';

  const effBands =
    mode === 'ir' ? (highlightBands ?? DEFAULT_IR_BANDS) : (highlightBands ?? []);

  // MS: find base peak (highest intensity)
  const maxMsIntensity = useMemo(
    () => Math.max(1, ...peaks.map((p) => p.intensity)),
    [peaks]
  );

  // Atomic-line strip geometry
  const stripTop = plotBottom - 124;
  const stripH = 104;
  const upperChartBottom = stripTop - 22;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={resolvedAriaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      <defs>
        <clipPath id={sweepClipId}>
          <rect
            x={padLeft}
            y={padTop - 20}
            width={plotW * revealFactor}
            height={plotH + 40}
          />
        </clipPath>
        <linearGradient id={rainbowGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6d28d9" />
          <stop offset="18%" stopColor="#2563eb" />
          <stop offset="35%" stopColor="#06b6d4" />
          <stop offset="52%" stopColor="#22c55e" />
          <stop offset="68%" stopColor="#eab308" />
          <stop offset="84%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>

      {/* Top Header Banner */}
      <g transform={`translate(${padLeft}, 20)`}>
        <rect
          x={0}
          y={0}
          width={plotW}
          height={42}
          rx={10}
          fill={theme.colors.surfaceOverlay}
          stroke={theme.colors.border}
          strokeWidth={1.5}
        />
        <SvgLatex
          latex={titleLatex ?? defaultTitle}
          x={plotW / 2}
          y={21}
          fontSize={21}
          color={theme.colors.textPrimary}
          boxWidth={plotW - 36}
        />
      </g>

      {/* Grid lines */}
      {showGrid && (
        <g>
          {xTicks.map((xv) => (
            <line
              key={`gx-${xv}`}
              x1={toX(xv)}
              y1={padTop}
              x2={toX(xv)}
              y2={plotBottom}
              stroke={theme.colors.grid}
              strokeWidth={1.2}
            />
          ))}
          {mode !== 'atomic-line' &&
            [20, 40, 60, 80, 100].map((yv) => (
              <line
                key={`gy-${yv}`}
                x1={padLeft}
                y1={toY(yv)}
                x2={padLeft + plotW}
                y2={toY(yv)}
                stroke={theme.colors.grid}
                strokeWidth={1.2}
              />
            ))}
        </g>
      )}

      {/* Mode 1: IR Spectrum */}
      {mode === 'ir' && (
        <g>
          {effBands.map((band, idx) => {
            const x1 = toX(band.from);
            const x2 = toX(band.to);
            const left = Math.min(x1, x2);
            const w = Math.abs(x2 - x1);
            const color = band.color ?? theme.colors.accent;
            return (
              <g key={`band-${idx}`}>
                <rect
                  x={left}
                  y={padTop}
                  width={w}
                  height={plotH}
                  fill={color}
                  fillOpacity={0.11}
                />
                <SvgLatex
                  latex={band.labelLatex}
                  x={left + w / 2}
                  y={padTop + 18}
                  fontSize={14}
                  color={color}
                  boxWidth={Math.max(80, w + 20)}
                  halo={halo}
                />
              </g>
            );
          })}

          <g clipPath={`url(#${sweepClipId})`}>
            <path
              d={irCurveD}
              fill="none"
              stroke={theme.colors.accent}
              strokeWidth={3.2}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>

          {showPeakLabels &&
            peaks.map((pk, idx) => {
              if (!pk.labelLatex) return null;
              const px = toX(pk.position);
              const troughY = toY(Math.max(6, 97 - pk.intensity * 0.9));
              const lblY = Math.min(plotBottom - 16, troughY + 22);
              const col = pk.highlight ? theme.colors.tones.warning.ink : (pk.color ?? theme.colors.textPrimary);
              return (
                <g key={`irlbl-${idx}`} opacity={sweepProgress}>
                  <circle cx={px} cy={troughY} r={4.5} fill={col} />
                  <SvgLatex
                    latex={pk.labelLatex}
                    x={px}
                    y={lblY}
                    fontSize={15}
                    color={col}
                    halo={halo}
                    boxWidth={170}
                  />
                </g>
              );
            })}
        </g>
      )}

      {/* Mode 2: MS Spectrum */}
      {mode === 'ms' && (
        <g>
          {peaks.map((pk, idx) => {
            const px = toX(pk.position);
            const normIntensity = Math.min(100, Math.max(1, pk.intensity));
            const animY = toY(normIntensity * revealFactor);
            const isBase = pk.intensity >= maxMsIntensity - 0.5;
            const isMol = molecularIonMz !== undefined && Math.abs(pk.position - molecularIonMz) < 0.6;
            const col =
              pk.color ??
              (isMol
                ? theme.colors.tones.danger.ink
                : isBase
                  ? theme.colors.tones.success.ink
                  : pk.highlight
                    ? theme.colors.tones.warning.ink
                    : theme.colors.accent);
            return (
              <g key={`ms-${idx}`}>
                <line
                  x1={px}
                  y1={plotBottom}
                  x2={px}
                  y2={animY}
                  stroke={col}
                  strokeWidth={isMol || isBase || pk.highlight ? 4.5 : 3.2}
                  strokeLinecap="round"
                />
                {showPeakLabels && (pk.labelLatex || isMol || isBase) && (
                  <SvgLatex
                    latex={
                      pk.labelLatex ??
                      (isMol ? `M^+ = ${pk.position}` : String(pk.position))
                    }
                    x={px}
                    y={Math.max(padTop + 14, animY - 18)}
                    fontSize={15}
                    color={col}
                    halo={halo}
                    boxWidth={140}
                  />
                )}
              </g>
            );
          })}
        </g>
      )}

      {/* Mode 3: Atomic Optical Line Spectrum */}
      {mode === 'atomic-line' && (
        <g>
          {/* Upper stem intensity reference */}
          {peaks.map((pk, idx) => {
            const px = toX(pk.position);
            const [r, g, b] = wavelengthToRgb(pk.position);
            const lineCol = pk.color ?? `rgb(${r}, ${g}, ${b})`;
            const topY = mapDomainToSvg(
              pk.intensity * revealFactor,
              [0, 100],
              [upperChartBottom, padTop + 16]
            );
            return (
              <g key={`astem-${idx}`}>
                <line
                  x1={px}
                  y1={upperChartBottom}
                  x2={px}
                  y2={topY}
                  stroke={lineCol}
                  strokeWidth={3}
                  strokeDasharray="4 3"
                  opacity={0.85}
                />
                <circle cx={px} cy={topY} r={5} fill={lineCol} />
                {showPeakLabels && (
                  <SvgLatex
                    latex={pk.labelLatex ?? `${pk.position}\\text{ nm}`}
                    x={px}
                    y={Math.max(padTop + 10, topY - 18)}
                    fontSize={16}
                    color={theme.colors.textPrimary}
                    halo={halo}
                    boxWidth={140}
                  />
                )}
              </g>
            );
          })}

          {/* Optical Spectrogram Strip */}
          <rect
            x={padLeft}
            y={stripTop}
            width={plotW}
            height={stripH}
            rx={8}
            fill={lineKind === 'emission' ? theme.colors.codeBackground : `url(#${rainbowGradId})`}
            stroke={theme.colors.border}
            strokeWidth={2}
          />
          {peaks.map((pk, idx) => {
            const px = toX(pk.position);
            const [r, g, b] = wavelengthToRgb(pk.position);
            const glowCol = `rgba(${r}, ${g}, ${b}, 0.38)`;
            const lineCol = lineKind === 'emission' ? `rgb(${r}, ${g}, ${b})` : theme.colors.codeBackground;
            const strokeW = Math.max(2.5, (pk.width ?? 4) * 0.85);
            return (
              <g key={`aline-${idx}`} opacity={revealFactor}>
                {lineKind === 'emission' && (
                  <line
                    x1={px}
                    y1={stripTop + 3}
                    x2={px}
                    y2={stripTop + stripH - 3}
                    stroke={glowCol}
                    strokeWidth={strokeW + 8}
                  />
                )}
                <line
                  x1={px}
                  y1={stripTop + 3}
                  x2={px}
                  y2={stripTop + stripH - 3}
                  stroke={lineCol}
                  strokeWidth={strokeW}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Axes & Ticks */}
      <line
        x1={padLeft}
        y1={plotBottom}
        x2={padLeft + plotW}
        y2={plotBottom}
        stroke={theme.colors.axis}
        strokeWidth={2.5}
      />
      <line
        x1={padLeft}
        y1={plotBottom}
        x2={padLeft}
        y2={padTop - 8}
        stroke={theme.colors.axis}
        strokeWidth={2.5}
      />

      {xTicks.map((xv) => (
        <g key={`xt-${xv}`}>
          <line
            x1={toX(xv)}
            y1={plotBottom}
            x2={toX(xv)}
            y2={plotBottom + 7}
            stroke={theme.colors.axis}
            strokeWidth={2}
          />
          <SvgLatex
            latex={String(xv)}
            x={toX(xv)}
            y={plotBottom + 24}
            fontSize={16}
            color={theme.colors.textSecondary}
          />
        </g>
      ))}

      {mode !== 'atomic-line' &&
        [0, 20, 40, 60, 80, 100].map((yv) => (
          <g key={`yt-${yv}`}>
            <line
              x1={padLeft - 6}
              y1={toY(yv)}
              x2={padLeft}
              y2={toY(yv)}
              stroke={theme.colors.axis}
              strokeWidth={2}
            />
            <SvgLatex
              latex={String(yv)}
              x={padLeft - 14}
              y={toY(yv)}
              fontSize={15}
              color={theme.colors.textSecondary}
              anchor="end"
            />
          </g>
        ))}

      <SvgLatex
        latex={
          mode === 'ir'
            ? '\\tilde{\\nu}\\,(\\text{cm}^{-1})'
            : mode === 'ms'
              ? 'm/z'
              : '\\lambda\\,(\\text{nm})'
        }
        x={padLeft + plotW / 2}
        y={plotBottom + 54}
        fontSize={20}
        color={theme.colors.textPrimary}
      />
      <SvgLatex
        latex={
          mode === 'ir'
            ? '\\%T'
            : mode === 'ms'
              ? 'I\\,(\\%)'
              : 'I_{\\text{rel}}'
        }
        x={padLeft - 16}
        y={padTop - 22}
        fontSize={19}
        color={theme.colors.textPrimary}
        anchor="end"
      />
    </svg>
  );
};
