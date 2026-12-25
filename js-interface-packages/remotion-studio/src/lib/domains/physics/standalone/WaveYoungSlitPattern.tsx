import React, {useMemo} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';

export interface WaveYoungSlitPatternProps {
  mode?: 'monochromatic' | 'white-light';
  /** Wavelength in nanometers (380..750 nm) used when mode === 'monochromatic' */
  wavelengthNm?: number;
  /** Slit separation a in mm (display value) */
  slitSeparationMm?: number;
  /** Screen distance D in meters (display value) */
  screenDistanceM?: number;
  /** Probe coordinate on screen expressed in fringe spacing units x / i (default 1.5 -> dark/bright contrast) */
  probeFringeOrder?: number | ((t: number) => number);
  probeLabel?: string;
  showFormulaCard?: boolean;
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
      ? 0.4 + (0.6 * (nm - 380)) / 40
      : nm > 700
        ? 0.4 + (0.6 * (760 - nm)) / 60
        : 1;
  return [
    Math.round(255 * Math.pow(r * factor, 0.85)),
    Math.round(255 * Math.pow(g * factor, 0.85)),
    Math.round(255 * Math.pow(b * factor, 0.85)),
  ];
};

const WHITE_BANDS = [670, 610, 575, 532, 485, 450, 415];

export const WaveYoungSlitPattern: React.FC<WaveYoungSlitPatternProps> = ({
  mode = 'monochromatic',
  wavelengthNm = 632,
  slitSeparationMm = 1.0,
  screenDistanceM = 2.0,
  probeFringeOrder = 2.0,
  probeLabel = 'M',
  showFormulaCard = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 620,
  ariaLabel = 'Young double-slit light interference pattern',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const t = Math.max(0, frame - delayFrames) / fps;

  const slitX = width * 0.2;
  const screenX = width * 0.68;
  const midY = height * 0.5;
  const halfSlitPx = 68;
  const s1Y = midY - halfSlitPx;
  const s2Y = midY + halfSlitPx;

  const fringePx = 56;
  const probeOrder =
    typeof probeFringeOrder === 'function' ? probeFringeOrder(t) : probeFringeOrder;
  const clampedOrder = Math.max(-3.2, Math.min(3.2, probeOrder));
  const probeY = midY - clampedOrder * fringePx;

  const bandLeft = screenX + 46;
  const bandW = 154;
  const bandTop = 64;
  const bandH = height - 128;

  const monoRgb = wavelengthToRgb(wavelengthNm);

  // Sample crisp horizontal interference strips on magnified screen panel
  const strips = useMemo(() => {
    const count = 92;
    const stepH = bandH / count;
    const refNm = Math.max(380, Math.min(750, wavelengthNm));
    const items: Array<{y: number; h: number; fill: string}> = [];

    for (let i = 0; i < count; i++) {
      const cy = bandTop + (i + 0.5) * stepH;
      const orderCoord = (midY - cy) / fringePx; // signed k

      if (mode === 'monochromatic') {
        const intensity = Math.pow(Math.cos(Math.PI * orderCoord), 2);
        const [r, g, b] = monoRgb;
        items.push({
          y: bandTop + i * stepH,
          h: stepH + 0.8,
          fill: `rgba(${r}, ${g}, ${b}, ${(0.06 + 0.92 * intensity).toFixed(3)})`,
        });
      } else {
        let sumR = 0;
        let sumG = 0;
        let sumB = 0;
        for (const nm of WHITE_BANDS) {
          const localOrder = orderCoord * (550 / nm);
          const inten = Math.pow(Math.cos(Math.PI * localOrder), 2);
          const [r, g, b] = wavelengthToRgb(nm);
          sumR += r * inten;
          sumG += g * inten;
          sumB += b * inten;
        }
        const norm = 2.6;
        const rr = Math.min(255, Math.round(sumR / norm));
        const gg = Math.min(255, Math.round(sumG / norm));
        const bb = Math.min(255, Math.round(sumB / norm));
        items.push({
          y: bandTop + i * stepH,
          h: stepH + 0.8,
          fill: `rgb(${rr}, ${gg}, ${bb})`,
        });
      }
    }
    return {items, refNm};
  }, [mode, wavelengthNm, monoRgb, bandTop, bandH, midY, fringePx]);

  const rayColor =
    mode === 'monochromatic'
      ? `rgb(${monoRgb[0]}, ${monoRgb[1]}, ${monoRgb[2]})`
      : theme.colors.tones.warning.ink;

  const isBright = Math.abs(clampedOrder - Math.round(clampedOrder)) < 0.18;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {/* Principal optical centerline S1S2 -> O */}
      <line
        x1={slitX - 90}
        y1={midY}
        x2={screenX}
        y2={midY}
        stroke={theme.colors.border}
        strokeWidth={2}
        strokeDasharray="6 6"
      />

      {/* Double-slit barrier screen */}
      <line x1={slitX} y1={72} x2={slitX} y2={s1Y - 11} stroke={theme.colors.textSecondary} strokeWidth={6} strokeLinecap="round" />
      <line x1={slitX} y1={s1Y + 11} x2={slitX} y2={s2Y - 11} stroke={theme.colors.textSecondary} strokeWidth={6} strokeLinecap="round" />
      <line x1={slitX} y1={s2Y + 11} x2={slitX} y2={height - 72} stroke={theme.colors.textSecondary} strokeWidth={6} strokeLinecap="round" />

      <SvgLatex latex="S_1" x={slitX - 28} y={s1Y} fontSize={21} color={theme.colors.textPrimary} halo={halo} />
      <SvgLatex latex="S_2" x={slitX - 28} y={s2Y} fontSize={21} color={theme.colors.textPrimary} halo={halo} />

      {/* Slit separation bracket a */}
      <line x1={slitX - 66} y1={s1Y} x2={slitX - 66} y2={s2Y} stroke={theme.colors.textSecondary} strokeWidth={1.8} />
      <line x1={slitX - 73} y1={s1Y} x2={slitX - 59} y2={s1Y} stroke={theme.colors.textSecondary} strokeWidth={1.8} />
      <line x1={slitX - 73} y1={s2Y} x2={slitX - 59} y2={s2Y} stroke={theme.colors.textSecondary} strokeWidth={1.8} />
      <SvgLatex latex="a" x={slitX - 84} y={midY} fontSize={21} color={theme.colors.textSecondary} halo={halo} />

      {/* Distance D bracket */}
      <line x1={slitX} y1={height - 46} x2={screenX} y2={height - 46} stroke={theme.colors.textSecondary} strokeWidth={1.8} />
      <line x1={slitX} y1={height - 54} x2={slitX} y2={height - 38} stroke={theme.colors.textSecondary} strokeWidth={1.8} />
      <line x1={screenX} y1={height - 54} x2={screenX} y2={height - 38} stroke={theme.colors.textSecondary} strokeWidth={1.8} />
      <SvgLatex
        latex={`D = ${screenDistanceM.toFixed(1)}\\,\\text{m}`}
        x={(slitX + screenX) / 2}
        y={height - 26}
        fontSize={20}
        color={theme.colors.textSecondary}
        halo={halo}
      />

      {/* Observation screen axis E */}
      <line x1={screenX} y1={bandTop} x2={screenX} y2={bandTop + bandH} stroke={theme.colors.axis} strokeWidth={3} />
      <SvgLatex latex="O" x={screenX - 18} y={midY + 20} fontSize={20} color={theme.colors.textSecondary} halo={halo} />
      <SvgLatex latex="E" x={screenX} y={bandTop - 22} fontSize={22} color={theme.colors.textPrimary} />

      {/* Coherent rays S1->M and S2->M */}
      <line x1={slitX} y1={s1Y} x2={screenX} y2={probeY} stroke={rayColor} strokeWidth={2.5} />
      <line x1={slitX} y1={s2Y} x2={screenX} y2={probeY} stroke={rayColor} strokeWidth={2.5} />

      {/* Horizontal dashed link from screen point M to fringe band */}
      <line
        x1={screenX}
        y1={probeY}
        x2={bandLeft + bandW}
        y2={probeY}
        stroke={theme.colors.accent}
        strokeWidth={1.8}
        strokeDasharray="5 4"
      />
      <circle
        cx={screenX}
        cy={probeY}
        r={6.5}
        fill={isBright ? theme.colors.tones.success.ink : theme.colors.tones.warning.ink}
        stroke={theme.colors.background}
        strokeWidth={2}
      />
      <SvgLatex
        latex={probeLabel}
        x={screenX - 22}
        y={probeY - 14}
        fontSize={22}
        color={theme.colors.textPrimary}
        halo={halo}
      />

      {/* Magnified Interference Fringe Panel */}
      <rect
        x={bandLeft}
        y={bandTop}
        width={bandW}
        height={bandH}
        rx={8}
        fill={theme.colors.codeBackground}
        stroke={theme.colors.border}
        strokeWidth={2}
      />
      {strips.items.map((st, idx) => (
        <rect key={`fr-${idx}`} x={bandLeft + 2} y={st.y} width={bandW - 4} height={st.h} fill={st.fill} />
      ))}

      {/* Bright fringe order ticks along right side of fringe panel */}
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => {
        const yk = midY - k * fringePx;
        if (yk < bandTop + 12 || yk > bandTop + bandH - 12) return null;
        return (
          <g key={`k-${k}`}>
            <line
              x1={bandLeft + bandW}
              y1={yk}
              x2={bandLeft + bandW + 10}
              y2={yk}
              stroke={theme.colors.textSecondary}
              strokeWidth={1.8}
            />
            <SvgLatex
              latex={k === 0 ? '0' : `${k > 0 ? '+' : ''}${k}`}
              x={bandLeft + bandW + 28}
              y={yk}
              fontSize={18}
              color={k === 0 ? theme.colors.textPrimary : theme.colors.textSecondary}
            />
          </g>
        );
      })}

      {/* Formula & parameters card */}
      {showFormulaCard && (
        <g transform={`translate(28, 28)`}>
          <rect
            x={0}
            y={0}
            width={340}
            height={92}
            rx={10}
            fill={theme.colors.surfaceOverlay}
            stroke={theme.colors.border}
            strokeWidth={1.6}
          />
          <SvgLatex
            latex={`i = \\frac{\\lambda D}{a}\\quad(\\lambda = ${mode === 'white-light' ? '\\text{trắng}' : `${wavelengthNm}\\,\\text{nm}`})`}
            x={170}
            y={30}
            fontSize={19}
            color={theme.colors.textPrimary}
            boxWidth={320}
          />
          <SvgLatex
            latex={`a = ${slitSeparationMm.toFixed(1)}\\,\\text{mm},\\quad x_M = ${clampedOrder.toFixed(2)}\\,i`}
            x={170}
            y={66}
            fontSize={18}
            color={theme.colors.accent}
            boxWidth={320}
          />
        </g>
      )}
    </svg>
  );
};
