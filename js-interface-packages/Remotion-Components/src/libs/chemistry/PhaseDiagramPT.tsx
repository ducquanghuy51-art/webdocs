import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  mapDomainToSvg,
  niceTickValues,
  Point2D,
  SvgLatex,
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useVideoTheme,
} from '@lib/core';

export interface PhaseStatePoint {
  /** Pressure in atm */
  p: number;
  /** Temperature in Kelvin */
  t: number;
  /** Optional LaTeX state label (e.g. 'A', 'B') */
  label?: string;
}

export interface PhaseDiagramPTProps {
  substance?: 'H2O' | 'CO2' | 'custom';
  triplePoint?: {t: number; p: number; label?: string};
  criticalPoint?: {t: number; p: number; label?: string};
  solidLiquidSlope?: 'negative' | 'positive';
  tDomain?: [number, number];
  pDomain?: [number, number];
  showRegions?: boolean;
  showSpecialPoints?: boolean;
  showReferenceLine1Atm?: boolean;
  stateTrajectory?: PhaseStatePoint[];
  animateTracer?: boolean;
  cyclePeriodSec?: number;
  /** @deprecated Use cyclePeriodSec instead. */
  cyclePeriodSeconds?: number;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

interface SubstancePreset {
  formulaLatex: string;
  tDomain: [number, number];
  pDomain: [number, number];
  triple: {t: number; p: number};
  critical: {t: number; p: number};
  /** Visual solid-liquid top endpoint temperature at top of pDomain */
  meltTopT: number;
  /** Mid-point on vapor-liquid curve (e.g. normal boiling point) */
  vaporMid?: {t: number; p: number};
  slope: 'negative' | 'positive';
  noteLatex: string;
  pTicks: number[];
}

const PRESETS: Record<'H2O' | 'CO2' | 'custom', SubstancePreset> = {
  H2O: {
    formulaLatex: '\\text{H}_2\\text{O}',
    tDomain: [190, 720],
    pDomain: [0.001, 500],
    triple: {t: 273.16, p: 0.006},
    critical: {t: 647.1, p: 217.7},
    meltTopT: 248,
    vaporMid: {t: 373.15, p: 1.0},
    slope: 'negative',
    noteLatex: '\\text{Nước: Đường nóng chảy nghiêng trái } (dp/dT < 0)',
    pTicks: [0.001, 0.01, 0.1, 1, 10, 100],
  },
  CO2: {
    formulaLatex: '\\text{CO}_2',
    tDomain: [150, 350],
    pDomain: [0.2, 160],
    triple: {t: 216.6, p: 5.11},
    critical: {t: 304.1, p: 72.8},
    meltTopT: 238,
    vaporMid: {t: 255, p: 21},
    slope: 'positive',
    noteLatex: '\\text{CO}_2\\text{: } 1\\text{ atm thấp hơn điểm ba} \\rightarrow \\text{Thăng hoa trực tiếp}',
    pTicks: [0.5, 1, 5, 20, 100],
  },
  custom: {
    formulaLatex: '\\text{Chất X}',
    tDomain: [150, 550],
    pDomain: [0.01, 200],
    triple: {t: 260, p: 0.5},
    critical: {t: 470, p: 80},
    meltTopT: 286,
    vaporMid: {t: 350, p: 10},
    slope: 'positive',
    noteLatex: '\\text{Giản đồ pha } p\\text{--}T \\text{ tổng quát}',
    pTicks: [0.01, 0.1, 1, 10, 100],
  },
};

const formatPressureTick = (p: number): string => {
  if (p >= 1) return String(p);
  if (p >= 0.01) return String(p);
  return '10^{-3}';
};

export const PhaseDiagramPT: React.FC<PhaseDiagramPTProps> = ({
  substance = 'H2O',
  triplePoint,
  criticalPoint,
  solidLiquidSlope,
  tDomain,
  pDomain,
  showRegions = true,
  showSpecialPoints = true,
  showReferenceLine1Atm = true,
  stateTrajectory,
  animateTracer = true,
  cyclePeriodSec,
  cyclePeriodSeconds,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 640,
  ariaLabel = 'Pressure-temperature phase diagram',
  style,
}) => {
  const effCyclePeriodSec = cyclePeriodSec ?? cyclePeriodSeconds ?? 4;
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const clipId = useSvgId('phase-clip');

  const preset = PRESETS[substance];
  const effTDomain = tDomain ?? preset.tDomain;
  const effPDomain = pDomain ?? preset.pDomain;
  const triple = triplePoint ?? preset.triple;
  const critical = criticalPoint ?? preset.critical;
  const slope = solidLiquidSlope ?? preset.slope;
  const meltTopT =
    substance === 'custom'
      ? slope === 'negative'
        ? triple.t - 28
        : triple.t + 28
      : preset.meltTopT;

  const padLeft = 112;
  const padRight = 54;
  const padTop = 76;
  const padBottom = 86;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const logMin = Math.log10(Math.max(1e-6, effPDomain[0]));
  const logMax = Math.log10(Math.max(1e-5, effPDomain[1]));

  const toX = (tempK: number) => mapDomainToSvg(tempK, effTDomain, [padLeft, padLeft + plotW]);
  const toY = (pressAtm: number) => {
    const lp = Math.log10(Math.max(effPDomain[0] * 0.5, pressAtm));
    return mapDomainToSvg(lp, [logMin, logMax], [padTop + plotH, padTop]);
  };

  const revealProgress = interpolate(frame - delayFrames, [0, 26], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const {
    sublimationPts,
    vaporizationPts,
    meltingPts,
    solidRegionD,
    liquidRegionD,
    gasRegionD,
    supercriticalRect,
    tTicks,
  } = useMemo(() => {
    const subLeftT = effTDomain[0];
    const subLeftP = Math.max(effPDomain[0], triple.p * 0.08);
    const subPts: Point2D[] = [];
    const subSteps = 28;
    for (let i = 0; i <= subSteps; i++) {
      const u = i / subSteps;
      const tVal = subLeftT + (triple.t - subLeftT) * u;
      // Smooth Clausius-Clapeyron interpolation in log(P) vs u
      const lp =
        Math.log10(subLeftP) +
        (Math.log10(triple.p) - Math.log10(subLeftP)) * Math.pow(u, 1.15);
      subPts.push({x: toX(tVal), y: toY(Math.pow(10, lp))});
    }

    const vapPts: Point2D[] = [];
    const vapSteps = 42;
    const lpTr = Math.log10(triple.p);
    const lpCr = Math.log10(critical.p);
    const mid = preset.vaporMid;
    for (let i = 0; i <= vapSteps; i++) {
      const u = i / vapSteps;
      const tVal = triple.t + (critical.t - triple.t) * u;
      let lp: number;
      if (mid && mid.t > triple.t && mid.t < critical.t) {
        // Quadratic Lagrange interpolation in log10(p) through (triple, mid, critical)
        const uMid = (mid.t - triple.t) / (critical.t - triple.t);
        const lpMid = Math.log10(mid.p);
        const l0 = ((u - uMid) * (u - 1)) / ((0 - uMid) * (0 - 1));
        const l1 = (u * (u - 1)) / (uMid * (uMid - 1));
        const l2 = (u * (u - uMid)) / ((1 - 0) * (1 - uMid));
        lp = lpTr * l0 + lpMid * l1 + lpCr * l2;
      } else {
        lp = lpTr + (lpCr - lpTr) * Math.pow(u, 0.85);
      }
      vapPts.push({x: toX(tVal), y: toY(Math.pow(10, lp))});
    }

    const meltPts: Point2D[] = [];
    const meltSteps = 24;
    const lpTop = logMax;
    for (let i = 0; i <= meltSteps; i++) {
      const u = i / meltSteps;
      const lp = lpTr + (lpTop - lpTr) * u;
      const tVal = triple.t + (meltTopT - triple.t) * Math.pow(u, 1.15);
      meltPts.push({x: toX(tVal), y: toY(Math.pow(10, lp))});
    }

    const ptListToSegs = (pts: Point2D[]) =>
      pts.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');

    const xLeft = padLeft;
    const xRight = padLeft + plotW;
    const yTop = padTop;
    const yBottom = padTop + plotH;

    // Region polygons clipped inside plot area
    const solidD = [
      `M ${xLeft} ${yTop}`,
      `L ${meltPts[meltPts.length - 1].x.toFixed(1)} ${yTop}`,
      ...meltPts
        .slice()
        .reverse()
        .map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      ...subPts
        .slice()
        .reverse()
        .map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      `L ${xLeft} ${yTop}`,
      'Z',
    ].join(' ');

    const critX = toX(critical.t);
    const critY = toY(critical.p);

    const liquidD = [
      `M ${meltPts[meltPts.length - 1].x.toFixed(1)} ${yTop}`,
      `L ${critX.toFixed(1)} ${yTop}`,
      `L ${critX.toFixed(1)} ${critY.toFixed(1)}`,
      ...vapPts
        .slice()
        .reverse()
        .map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      ...meltPts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      'Z',
    ].join(' ');

    const gasD = [
      `M ${xLeft} ${yBottom}`,
      `L ${xLeft} ${subPts[0].y.toFixed(1)}`,
      ...subPts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      ...vapPts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
      `L ${xRight} ${critY.toFixed(1)}`,
      `L ${xRight} ${yBottom}`,
      'Z',
    ].join(' ');

    void ptListToSegs;

    return {
      sublimationPts: subPts,
      vaporizationPts: vapPts,
      meltingPts: meltPts,
      solidRegionD: solidD,
      liquidRegionD: liquidD,
      gasRegionD: gasD,
      supercriticalRect: {
        x: critX,
        y: yTop,
        w: Math.max(0, xRight - critX),
        h: Math.max(0, critY - yTop),
      },
      tTicks: niceTickValues(effTDomain, 6),
    };
  }, [effTDomain, effPDomain, triple, critical, meltTopT, preset.vaporMid, logMin, logMax, plotW, plotH]);

  const toPolylineD = (pts: Point2D[]) =>
    pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');

  const tripleSvg = {x: toX(triple.t), y: toY(triple.p)};
  const critSvg = {x: toX(critical.t), y: toY(critical.p)};
  const ref1AtmY = toY(1.0);
  const show1Atm =
    showReferenceLine1Atm && 1.0 >= effPDomain[0] && 1.0 <= effPDomain[1];

  // Trajectory animation
  const trajSvgPts = useMemo(() => {
    if (!stateTrajectory || stateTrajectory.length === 0) return [];
    return stateTrajectory.map((st) => ({
      ...st,
      svg: {x: toX(st.t), y: toY(st.p)},
    }));
  }, [stateTrajectory, effTDomain, logMin, logMax]);

  let tracerPos: Point2D | null = null;
  let tracerData: {t: number; p: number} | null = null;
  if (animateTracer && trajSvgPts.length >= 2) {
    const tSec = Math.max(0, frame - delayFrames) / fps;
    const progress =
      frame >= 90
        ? Math.min(1, (tSec / Math.max(0.5, effCyclePeriodSec)) % 1.0)
        : tSec / Math.max(0.5, effCyclePeriodSec);
    const clampedProg = Math.min(1, progress);
    const segCount = trajSvgPts.length - 1;
    const scaled = clampedProg * segCount;
    const segIdx = Math.min(segCount - 1, Math.floor(scaled));
    const localU = scaled - segIdx;
    const pA = trajSvgPts[segIdx];
    const pB = trajSvgPts[segIdx + 1];
    tracerPos = {
      x: pA.svg.x + (pB.svg.x - pA.svg.x) * localU,
      y: pA.svg.y + (pB.svg.y - pA.svg.y) * localU,
    };
    tracerData = {
      t: pA.t + (pB.t - pA.t) * localU,
      p: Math.pow(
        10,
        Math.log10(pA.p) + (Math.log10(pB.p) - Math.log10(pA.p)) * localU
      ),
    };
  } else if (trajSvgPts.length === 1) {
    tracerPos = trajSvgPts[0].svg;
    tracerData = {t: trajSvgPts[0].t, p: trajSvgPts[0].p};
  }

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
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={padLeft} y={padTop} width={plotW} height={plotH} />
        </clipPath>
      </defs>

      {/* Title & Substance Banner */}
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
          latex={`\\text{Giản đồ pha } (p - T)\\text{ của } ${preset.formulaLatex}`}
          x={18}
          y={21}
          fontSize={20}
          color={theme.colors.textPrimary}
          anchor="start"
          boxWidth={360}
        />
        <SvgLatex
          latex={preset.noteLatex}
          x={plotW - 16}
          y={21}
          fontSize={15}
          color={theme.colors.accent}
          anchor="end"
          boxWidth={Math.max(240, plotW - 386)}
        />
      </g>

      {/* Clipped Phase Regions & Curves */}
      <g clipPath={`url(#${clipId})`}>
        {showRegions && (
          <g>
            <path
              d={solidRegionD}
              fill={theme.colors.seriesPalette[1] ?? theme.colors.accent}
              fillOpacity={0.14}
            />
            <path d={liquidRegionD} fill={theme.colors.accent} fillOpacity={0.16} />
            <path d={gasRegionD} fill={theme.colors.warning} fillOpacity={0.12} />
            {supercriticalRect.w > 8 && supercriticalRect.h > 8 && (
              <rect
                x={supercriticalRect.x}
                y={supercriticalRect.y}
                width={supercriticalRect.w}
                height={supercriticalRect.h}
                fill={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}
                fillOpacity={0.16}
              />
            )}
          </g>
        )}

        {/* Grid lines */}
        {tTicks.map((tv) => (
          <line
            key={`gx-${tv}`}
            x1={toX(tv)}
            y1={padTop}
            x2={toX(tv)}
            y2={padTop + plotH}
            stroke={theme.colors.grid}
            strokeWidth={1.2}
          />
        ))}
        {preset.pTicks.map((pv) => {
          if (pv < effPDomain[0] || pv > effPDomain[1]) return null;
          return (
            <line
              key={`gy-${pv}`}
              x1={padLeft}
              y1={toY(pv)}
              x2={padLeft + plotW}
              y2={toY(pv)}
              stroke={theme.colors.grid}
              strokeWidth={1.2}
            />
          );
        })}

        {/* Normal 1 atm reference line */}
        {show1Atm && (
          <g>
            <line
              x1={padLeft}
              y1={ref1AtmY}
              x2={padLeft + plotW}
              y2={ref1AtmY}
              stroke={theme.colors.success}
              strokeWidth={1.8}
              strokeDasharray="7 5"
              opacity={0.75}
            />
            <text
              x={padLeft + plotW - 12}
              y={ref1AtmY - 8}
              textAnchor="end"
              fontSize={14}
              fontWeight={700}
              fill={theme.colors.success}
              fontFamily={theme.typography.fontFamily}
            >
              p = 1 atm
            </text>
          </g>
        )}

        {/* Supercritical dashed guide lines from Critical point C */}
        <line
          x1={critSvg.x}
          y1={critSvg.y}
          x2={critSvg.x}
          y2={padTop}
          stroke={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}
          strokeWidth={1.8}
          strokeDasharray="5 5"
        />
        <line
          x1={critSvg.x}
          y1={critSvg.y}
          x2={padLeft + plotW}
          y2={critSvg.y}
          stroke={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}
          strokeWidth={1.8}
          strokeDasharray="5 5"
        />

        {/* Phase boundary curves */}
        <g opacity={0.25 + 0.75 * revealProgress}>
          <path
            d={toPolylineD(sublimationPts)}
            fill="none"
            stroke={theme.colors.seriesPalette[1] ?? theme.colors.accent}
            strokeWidth={3.6}
            strokeLinecap="round"
          />
          <path
            d={toPolylineD(vaporizationPts)}
            fill="none"
            stroke={theme.colors.warning}
            strokeWidth={3.8}
            strokeLinecap="round"
          />
          <path
            d={toPolylineD(meltingPts)}
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={3.8}
            strokeLinecap="round"
          />
        </g>

        {/* Region labels */}
        {showRegions && (
          <g>
            <text
              x={padLeft + (tripleSvg.x - padLeft) * 0.48}
              y={padTop + plotH * 0.36}
              textAnchor="middle"
              fontSize={22}
              fontWeight={700}
              fill={theme.colors.textPrimary}
              fontFamily={theme.typography.fontFamily}
            >
              RẮN (Solid)
            </text>
            <text
              x={(tripleSvg.x + critSvg.x) * 0.46}
              y={padTop + plotH * 0.28}
              textAnchor="middle"
              fontSize={22}
              fontWeight={700}
              fill={theme.colors.accent}
              fontFamily={theme.typography.fontFamily}
            >
              LỎNG (Liquid)
            </text>
            <text
              x={padLeft + plotW * 0.64}
              y={padTop + plotH * 0.76}
              textAnchor="middle"
              fontSize={22}
              fontWeight={700}
              fill={theme.colors.warning}
              fontFamily={theme.typography.fontFamily}
            >
              KHÍ / HƠI (Gas)
            </text>
            {supercriticalRect.w > 90 && supercriticalRect.h > 45 && (
              <text
                x={critSvg.x + supercriticalRect.w * 0.5}
                y={padTop + supercriticalRect.h * 0.52}
                textAnchor="middle"
                fontSize={16}
                fontWeight={700}
                fill={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}
                fontFamily={theme.typography.fontFamily}
              >
                Siêu tới hạn
              </text>
            )}
          </g>
        )}

        {/* Trajectory path & points */}
        {trajSvgPts.length >= 2 && (
          <path
            d={toPolylineD(trajSvgPts.map((pt) => pt.svg))}
            fill="none"
            stroke={theme.colors.danger}
            strokeWidth={2.8}
            strokeDasharray="6 4"
          />
        )}
        {trajSvgPts.map((st, idx) => (
          <g key={`traj-${idx}`}>
            <circle
              cx={st.svg.x}
              cy={st.svg.y}
              r={5.5}
              fill={theme.colors.danger}
              stroke={theme.colors.background}
              strokeWidth={2}
            />
            {st.label && (
              <SvgLatex
                latex={st.label}
                x={st.svg.x + 14}
                y={st.svg.y - 16}
                fontSize={18}
                color={theme.colors.danger}
                halo={halo}
              />
            )}
          </g>
        ))}

        {/* Special points: Triple point O & Critical point C */}
        {showSpecialPoints && (
          <g>
            <circle
              cx={tripleSvg.x}
              cy={tripleSvg.y}
              r={7.5}
              fill={theme.colors.success}
              stroke={theme.colors.background}
              strokeWidth={2.5}
            />
            <SvgLatex
              latex={
                triplePoint?.label ??
                `O\\,(\\text{Điểm ba}: ${triple.t.toFixed(1)}\\text{ K},\\,${triple.p}\\text{ atm})`
              }
              x={tripleSvg.x + 14}
              y={tripleSvg.y + 22}
              fontSize={16}
              color={theme.colors.success}
              anchor="start"
              boxWidth={300}
              halo={halo}
            />

            <circle
              cx={critSvg.x}
              cy={critSvg.y}
              r={7.5}
              fill={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}
              stroke={theme.colors.background}
              strokeWidth={2.5}
            />
            <SvgLatex
              latex={
                criticalPoint?.label ??
                `C\\,(\\text{Tới hạn}: ${critical.t.toFixed(0)}\\text{ K},\\,${critical.p}\\text{ atm})`
              }
              x={critSvg.x - 14}
              y={critSvg.y - 22}
              fontSize={16}
              color={theme.colors.seriesPalette[4] ?? theme.colors.seriesPalette[1] ?? theme.colors.accent}
              anchor="end"
              boxWidth={280}
              halo={halo}
            />
          </g>
        )}

        {/* Animated state tracer dot */}
        {tracerPos && (
          <circle
            cx={tracerPos.x}
            cy={tracerPos.y}
            r={8.5}
            fill={theme.colors.warning}
            stroke={theme.colors.textPrimary}
            strokeWidth={2.5}
          />
        )}
      </g>

      {/* Plot box border & axes */}
      <line
        x1={padLeft}
        y1={padTop + plotH}
        x2={padLeft + plotW + 14}
        y2={padTop + plotH}
        stroke={theme.colors.axis}
        strokeWidth={2.6}
      />
      <polygon
        points={`${padLeft + plotW + 24},${padTop + plotH} ${padLeft + plotW + 10},${padTop + plotH - 6} ${padLeft + plotW + 10},${padTop + plotH + 6}`}
        fill={theme.colors.axis}
      />
      <line
        x1={padLeft}
        y1={padTop + plotH}
        x2={padLeft}
        y2={padTop - 12}
        stroke={theme.colors.axis}
        strokeWidth={2.6}
      />
      <polygon
        points={`${padLeft},${padTop - 22} ${padLeft - 6},${padTop - 8} ${padLeft + 6},${padTop - 8}`}
        fill={theme.colors.axis}
      />

      {/* Axis ticks & labels */}
      {tTicks.map((tv) => (
        <g key={`tx-${tv}`}>
          <line
            x1={toX(tv)}
            y1={padTop + plotH}
            x2={toX(tv)}
            y2={padTop + plotH + 7}
            stroke={theme.colors.axis}
            strokeWidth={2}
          />
          <SvgLatex
            latex={String(tv)}
            x={toX(tv)}
            y={padTop + plotH + 24}
            fontSize={16}
            color={theme.colors.textMuted}
          />
        </g>
      ))}
      {preset.pTicks.map((pv) => {
        if (pv < effPDomain[0] || pv > effPDomain[1]) return null;
        return (
          <g key={`py-${pv}`}>
            <line
              x1={padLeft - 7}
              y1={toY(pv)}
              x2={padLeft}
              y2={toY(pv)}
              stroke={theme.colors.axis}
              strokeWidth={2}
            />
            <SvgLatex
              latex={formatPressureTick(pv)}
              x={padLeft - 14}
              y={toY(pv)}
              fontSize={16}
              color={theme.colors.textMuted}
              anchor="end"
            />
          </g>
        );
      })}

      <SvgLatex
        latex="T\,(\text{K})"
        x={padLeft + plotW / 2}
        y={padTop + plotH + 54}
        fontSize={20}
        color={theme.colors.textPrimary}
      />
      <SvgLatex
        latex="p\,(\text{atm})"
        x={padLeft - 14}
        y={padTop - 18}
        fontSize={20}
        color={theme.colors.textPrimary}
        anchor="end"
      />

      {/* Live Tracer HUD if trajectory exists */}
      {tracerData && (
        <g transform={`translate(${padLeft + 16}, ${padTop + 14})`}>
          <rect
            x={0}
            y={0}
            width={250}
            height={36}
            rx={8}
            fill={theme.colors.surfaceOverlay}
            stroke={theme.colors.border}
            strokeWidth={1.4}
          />
          <SvgLatex
            latex={`T = ${tracerData.t.toFixed(0)}\\text{ K},\\; p = ${tracerData.p < 0.1 ? tracerData.p.toFixed(3) : tracerData.p.toFixed(2)}\\text{ atm}`}
            x={125}
            y={18}
            fontSize={16}
            color={theme.colors.textPrimary}
            boxWidth={236}
          />
        </g>
      )}
    </svg>
  );
};
