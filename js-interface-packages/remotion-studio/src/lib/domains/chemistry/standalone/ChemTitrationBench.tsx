import React, {useMemo} from 'react';
import {
  interpolateColors} from 'remotion';
import {
  mapDomainToSvg,
  niceTickValues,
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface ChemTitrationBenchProps {
  analyteFormula?: string;
  titrantFormula?: string;
  analyteVolumeMl?: number;
  analyteMolarity?: number;
  titrantMolarity?: number;
  mode?: 'strong-acid-strong-base' | 'weak-acid-strong-base';
  pKa?: number;
  indicator?: 'phenolphthalein' | 'methyl-orange' | 'bromothymol-blue';
  volumeAddedAt?: number | ((t: number) => number);
  width?: number;
  height?: number;
  delayFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const computeTitrationPh = (
  vb: number,
  va: number,
  ca: number,
  cb: number,
  mode: 'strong-acid-strong-base' | 'weak-acid-strong-base',
  pKa: number
): number => {
  const kw = 1e-14;
  const vTot = Math.max(1e-6, va + Math.max(0, vb));
  const cNa = (cb * Math.max(0, vb)) / vTot;
  const cAcid = (ca * va) / vTot;

  if (mode === 'strong-acid-strong-base') {
    const delta = cAcid - cNa;
    const hPlus = 0.5 * (delta + Math.sqrt(delta * delta + 4 * kw));
    return Math.max(0, Math.min(14, -Math.log10(Math.max(1e-14, hPlus))));
  }

  // Exact charge balance for weak monoprotic acid HA + strong base NaOH via deterministic bisection
  const ka = Math.pow(10, -pKa);
  let lo = 0;
  let hi = 14;
  for (let i = 0; i < 28; i++) {
    const mid = 0.5 * (lo + hi);
    const h = Math.pow(10, -mid);
    const f = h + cNa - kw / h - (cAcid * ka) / (ka + h);
    if (f > 0) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return 0.5 * (lo + hi);
};

const getIndicatorColors = (
  indicator: 'phenolphthalein' | 'methyl-orange' | 'bromothymol-blue',
  ph: number
): {color: string; range: [number, number]; label: string} => {
  if (indicator === 'methyl-orange') {
    return {
      color: interpolateColors(ph, [3.1, 4.4], ['#ef4444', '#facc15']),
      range: [3.1, 4.4],
      label: 'Methyl da cam (3.1–4.4)',
    };
  }
  if (indicator === 'bromothymol-blue') {
    return {
      color: interpolateColors(ph, [6.0, 7.6], ['#facc15', '#2563eb']),
      range: [6.0, 7.6],
      label: 'Bromothymol xanh (6.0–7.6)',
    };
  }
  return {
    color: interpolateColors(ph, [8.2, 10.0], ['#bae6fd', '#ec4899']),
    range: [8.2, 10.0],
    label: 'Phenolphtalein (8.2–10.0)',
  };
};

export const ChemTitrationBench: React.FC<ChemTitrationBenchProps> = ({
  analyteFormula = '\\text{HCl}',
  titrantFormula = '\\text{NaOH}',
  analyteVolumeMl = 25,
  analyteMolarity = 0.1,
  titrantMolarity = 0.1,
  mode = 'strong-acid-strong-base',
  pKa = 4.76,
  indicator = 'phenolphthalein',
  volumeAddedAt = (t) => Math.min(45, t * 11),
  width = 1080,
  height = 640,
  delayFrames = 0,
  ariaLabel = 'Acid-base titration bench and pH curve simulation',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const flaskClipId = useSvgId('flask-clip');

  const t = Math.max(0, frame - delayFrames) / fps;
  const maxVol = Math.max(30, ((analyteVolumeMl * analyteMolarity) / Math.max(0.01, titrantMolarity)) * 1.8);
  const vAdded = Math.max(
    0,
    Math.min(maxVol, typeof volumeAddedAt === 'function' ? volumeAddedAt(t) : volumeAddedAt)
  );

  const vEq = (analyteVolumeMl * analyteMolarity) / Math.max(0.01, titrantMolarity);
  const phEq = computeTitrationPh(vEq, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa);
  const curPh = computeTitrationPh(vAdded, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa);
  const indInfo = getIndicatorColors(indicator, curPh);

  // Burette & Erlenmeyer flask layout (left panel)
  const benchCx = 230;
  const bTop = 64;
  const bBottom = 266;
  const bFillRatio = Math.max(0.08, 1 - vAdded / maxVol);
  const bLiquidTop = bBottom - (bBottom - bTop - 16) * bFillRatio;
  const dropPhase = (t * 2.4) % 1;
  const isDripping = typeof volumeAddedAt === 'function' && vAdded < maxVol - 0.1;

  // Titration plot layout (right panel)
  const plotLeft = 490;
  const plotRight = width - 58;
  const plotTop = 76;
  const plotBottom = height - 92;

  const toX = (v: number) => mapDomainToSvg(v, [0, maxVol], [plotLeft, plotRight]);
  const toY = (p: number) => mapDomainToSvg(p, [0, 14], [plotBottom, plotTop]);

  const {curvePts, eqX, eqY, xTicks} = useMemo(() => {
    const pts: string[] = [];
    const steps = 110;
    for (let i = 0; i <= steps; i++) {
      const v = (maxVol * i) / steps;
      const p = computeTitrationPh(v, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa);
      pts.push(`${toX(v).toFixed(1)},${toY(p).toFixed(1)}`);
    }
    return {
      curvePts: pts,
      eqX: toX(vEq),
      eqY: toY(phEq),
      xTicks: niceTickValues([0, maxVol], 5),
    };
  }, [maxVol, analyteVolumeMl, analyteMolarity, titrantMolarity, mode, pKa, vEq, phEq]);

  const curDotX = toX(vAdded);
  const curDotY = toY(curPh);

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
      <defs>
        <clipPath id={flaskClipId}>
          <path d={`M ${benchCx - 22} 335 L ${benchCx - 22} 388 L ${benchCx - 92} 510 Q ${benchCx - 98} 524 ${benchCx - 80} 524 L ${benchCx + 80} 524 Q ${benchCx + 98} 524 ${benchCx + 92} 510 L ${benchCx + 22} 388 L ${benchCx + 22} 335 Z`} />
        </clipPath>
      </defs>

      {/* Stand rod & clamp */}
      <rect x={82} y={56} width={12} height={496} rx={4} fill={theme.colors.surfaceElevated} stroke={theme.colors.border} strokeWidth={1.6} />
      <rect x={58} y={548} width={250} height={16} rx={5} fill={theme.colors.surfaceElevated} stroke={theme.colors.border} strokeWidth={1.6} />
      <line x1={94} y1={142} x2={benchCx - 16} y2={142} stroke={theme.colors.textSecondary} strokeWidth={6} />

      {/* Burette glass tube + titrant */}
      <rect
        x={benchCx - 15}
        y={bLiquidTop}
        width={30}
        height={bBottom - bLiquidTop}
        fill={theme.colors.accent}
        fillOpacity={0.35}
      />
      <rect
        x={benchCx - 15}
        y={bTop}
        width={30}
        height={bBottom - bTop}
        fill="none"
        stroke={theme.colors.textSecondary}
        strokeWidth={3}
        rx={3}
      />
      {[0.2, 0.4, 0.6, 0.8].map((r) => (
        <line
          key={`bt-${r}`}
          x1={benchCx - 14}
          y1={bTop + (bBottom - bTop) * r}
          x2={benchCx - 2}
          y2={bTop + (bBottom - bTop) * r}
          stroke={theme.colors.textSecondary}
          strokeWidth={1.6}
        />
      ))}
      {/* Stopcock & nozzle */}
      <polygon
        points={`${benchCx - 10},${bBottom} ${benchCx + 10},${bBottom} ${benchCx + 3},${bBottom + 44} ${benchCx - 3},${bBottom + 44}`}
        fill="none"
        stroke={theme.colors.textSecondary}
        strokeWidth={2.5}
      />
      <rect x={benchCx - 22} y={bBottom + 14} width={44} height={9} rx={3} fill={theme.colors.tones.warning.ink} />
      <SvgLatex
        latex={titrantFormula}
        x={benchCx + 42}
        y={104}
        fontSize={21}
        color={theme.colors.accent}
        anchor="start"
      />

      {/* Falling titrant drop */}
      {isDripping && (
        <circle
          cx={benchCx}
          cy={bBottom + 48 + dropPhase * 92}
          r={4.2}
          fill={theme.colors.accent}
        />
      )}

      {/* Erlenmeyer Flask liquid + glass outline */}
      <g clipPath={`url(#${flaskClipId})`}>
        <rect
          x={benchCx - 100}
          y={442 - Math.min(34, (vAdded / maxVol) * 34)}
          width={200}
          height={120}
          fill={indInfo.color}
          fillOpacity={0.78}
        />
      </g>
      <path
        d={`M ${benchCx - 28} 325 L ${benchCx - 22} 335 L ${benchCx - 22} 388 L ${benchCx - 92} 510 Q ${benchCx - 98} 524 ${benchCx - 80} 524 L ${benchCx + 80} 524 Q ${benchCx + 98} 524 ${benchCx + 92} 510 L ${benchCx + 22} 388 L ${benchCx + 22} 335 L ${benchCx + 28} 325`}
        fill="none"
        stroke={theme.colors.textSecondary}
        strokeWidth={3.6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <SvgLatex
        latex={analyteFormula}
        x={benchCx}
        y={484}
        fontSize={22}
        color={theme.colors.textPrimary}
        halo
      />

      {/* Live readout HUD */}
      <g transform="translate(52, 574)">
        <rect x={0} y={0} width={356} height={46} rx={10} fill={theme.colors.surfaceOverlay} stroke={theme.colors.border} strokeWidth={1.6} />
        <SvgLatex
          latex={`V = ${vAdded.toFixed(1)}\\,\\text{mL},\\;\\; \\text{pH} = ${curPh.toFixed(2)}`}
          x={178}
          y={23}
          fontSize={20}
          color={theme.colors.textPrimary}
        />
      </g>

      {/* Right panel: pH = f(V) titration curve */}
      <rect
        x={plotLeft}
        y={toY(indInfo.range[1])}
        width={plotRight - plotLeft}
        height={toY(indInfo.range[0]) - toY(indInfo.range[1])}
        fill={theme.colors.tones.warning.ink}
        fillOpacity={0.12}
      />
      <text
        x={plotRight - 8}
        y={toY(indInfo.range[1]) + 18}
        textAnchor="end"
        fontSize={14}
        fontWeight={600}
        fill={theme.colors.tones.warning.ink}
        fontFamily={theme.fonts.body}
      >
        {indInfo.label}
      </text>

      {/* pH grid lines (pH 7 neutral) */}
      {[2, 4, 7, 10, 12].map((pv) => (
        <g key={`phg-${pv}`}>
          <line
            x1={plotLeft}
            y1={toY(pv)}
            x2={plotRight}
            y2={toY(pv)}
            stroke={pv === 7 ? theme.colors.border : theme.colors.borderSubtle}
            strokeWidth={pv === 7 ? 1.8 : 1.2}
            strokeDasharray="5 5"
          />
          <SvgLatex latex={`${pv}`} x={plotLeft - 22} y={toY(pv)} fontSize={16} color={theme.colors.textSecondary} />
        </g>
      ))}

      {xTicks.map((tv) => (
        <g key={`vt-${tv}`}>
          <line x1={toX(tv)} y1={plotBottom} x2={toX(tv)} y2={plotBottom + 7} stroke={theme.colors.axis} strokeWidth={2} />
          <SvgLatex latex={`${tv}`} x={toX(tv)} y={plotBottom + 24} fontSize={16} color={theme.colors.textSecondary} />
        </g>
      ))}

      {/* Axes */}
      <line x1={plotLeft} y1={plotBottom} x2={plotRight + 16} y2={plotBottom} stroke={theme.colors.axis} strokeWidth={2.6} />
      <line x1={plotLeft} y1={plotBottom} x2={plotLeft} y2={plotTop - 16} stroke={theme.colors.axis} strokeWidth={2.6} />
      <SvgLatex latex="\text{pH}" x={plotLeft - 26} y={plotTop - 22} fontSize={20} color={theme.colors.textPrimary} />
      <SvgLatex latex="V_{\text{NaOH}}\,(\text{mL})" x={(plotLeft + plotRight) / 2} y={plotBottom + 52} fontSize={19} color={theme.colors.textPrimary} />

      {/* Titration curve */}
      <polyline
        points={curvePts.join(' ')}
        fill="none"
        stroke={theme.colors.accent}
        strokeWidth={3.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Equivalence point crosshair */}
      <line x1={eqX} y1={plotBottom} x2={eqX} y2={eqY} stroke={theme.colors.tones.success.ink} strokeWidth={1.6} strokeDasharray="5 5" />
      <circle cx={eqX} cy={eqY} r={6} fill={theme.colors.tones.success.ink} />
      <SvgLatex
        latex={`E(${vEq.toFixed(1)};\\,${phEq.toFixed(1)})`}
        x={eqX + 54}
        y={eqY - 16}
        fontSize={17}
        color={theme.colors.tones.success.ink}
        halo
      />

      {/* Live synced point */}
      <circle
        cx={curDotX}
        cy={curDotY}
        r={8.5}
        fill={indInfo.color}
        stroke={theme.colors.textPrimary}
        strokeWidth={2.5}
      />
    </svg>
  );
};
