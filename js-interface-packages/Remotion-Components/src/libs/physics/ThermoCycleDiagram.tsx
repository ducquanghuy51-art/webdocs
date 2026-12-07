import React, {useContext, useMemo} from 'react';
import {
  niceTickValues,
  Point2D,
  SvgLatex,
  useSafeFrame,
  useSafeVideoConfig,
  useVideoTheme,
} from '@lib/core';
import {PhysicsContext} from './PhysicsContext';

export interface ThermoStateNode {
  id: string;
  label: string;
  /** Horizontal coordinate (V for p-V, T for p-T and V-T) */
  x: number;
  /** Vertical coordinate (p for p-V and p-T, V for V-T) */
  y: number;
}

export type ThermoProcessKind = 'isothermal' | 'adiabatic' | 'isobaric' | 'isochoric' | 'linear';

export interface ThermoProcessEdge {
  from: string;
  to: string;
  kind: ThermoProcessKind;
  gamma?: number;
  label?: string;
  color?: string;
}

export interface ThermoCycleDiagramProps {
  diagramType?: 'pV' | 'pT' | 'VT';
  states: ThermoStateNode[];
  processes: ThermoProcessEdge[];
  xDomain?: [number, number];
  yDomain?: [number, number];
  xLabel?: string;
  yLabel?: string;
  showWorkArea?: boolean;
  workLabel?: string;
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

const sampleProcessPoints = (
  s1: ThermoStateNode,
  s2: ThermoStateNode,
  kind: ThermoProcessKind,
  gamma = 1.4,
  samples = 36
): Point2D[] => {
  if (kind === 'isobaric' || kind === 'isochoric' || kind === 'linear') {
    const pts: Point2D[] = [];
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      pts.push({
        x: s1.x + (s2.x - s1.x) * u,
        y: s1.y + (s2.y - s1.y) * u,
      });
    }
    return pts;
  }

  const power = kind === 'adiabatic' ? gamma : 1;
  const invX1 = Math.pow(Math.max(1e-4, s1.x), -power);
  const invX2 = Math.pow(Math.max(1e-4, s2.x), -power);
  const denom = invX1 - invX2;

  const pts: Point2D[] = [];
  if (Math.abs(denom) < 1e-6) {
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      pts.push({x: s1.x + (s2.x - s1.x) * u, y: s1.y + (s2.y - s1.y) * u});
    }
    return pts;
  }

  const a = (s1.y - s2.y) / denom;
  const b = s1.y - a * invX1;

  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const x = s1.x + (s2.x - s1.x) * u;
    const y = a * Math.pow(Math.max(1e-4, x), -power) + b;
    pts.push({x, y});
  }
  return pts;
};

export const ThermoCycleDiagram: React.FC<ThermoCycleDiagramProps> = ({
  diagramType = 'pV',
  states,
  processes,
  xDomain,
  yDomain,
  xLabel,
  yLabel,
  showWorkArea = true,
  workLabel = 'A',
  animateTracer = true,
  cyclePeriodSec,
  cyclePeriodSeconds,
  halo = true,
  delayFrames = 0,
  width = 920,
  height = 620,
  ariaLabel = 'Thermodynamic cycle diagram',
  style,
}) => {
  const effCyclePeriodSec = cyclePeriodSec ?? cyclePeriodSeconds ?? 4;
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const resolvedXLabel =
    xLabel ?? (diagramType === 'pV' ? 'V\\,(\\text{lít})' : 'T\\,(\\text{K})');
  const resolvedYLabel =
    yLabel ?? (diagramType === 'VT' ? 'V\\,(\\text{lít})' : 'p\\,(\\text{atm})');

  const padLeft = 104;
  const padRight = 64;
  const padTop = 58;
  const padBottom = 86;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const {effXDomain, effYDomain} = useMemo(() => {
    const xs = states.map((s) => s.x);
    const ys = states.map((s) => s.y);
    const maxX = Math.max(1, ...xs) * 1.2;
    const maxY = Math.max(1, ...ys) * 1.2;
    return {
      effXDomain: xDomain ?? ([0, Number(maxX.toFixed(2))] as [number, number]),
      effYDomain: yDomain ?? ([0, Number(maxY.toFixed(2))] as [number, number]),
    };
  }, [states, xDomain, yDomain]);

  const toX = (mx: number) =>
    padLeft + ((mx - effXDomain[0]) / Math.max(1e-6, effXDomain[1] - effXDomain[0])) * plotW;
  const toY = (my: number) =>
    padTop + plotH - ((my - effYDomain[0]) / Math.max(1e-6, effYDomain[1] - effYDomain[0])) * plotH;

  const stateMap = useMemo(() => new Map(states.map((s) => [s.id, s])), [states]);

  const palette = [
    theme.colors.danger,
    theme.colors.accent,
    theme.colors.warning,
    theme.colors.success,
  ];

  const {edgesData, polygonPath, centroidSvg, allTracePts} = useMemo(() => {
    const edges: Array<{
      edge: ThermoProcessEdge;
      d: string;
      ptsSvg: Point2D[];
      arrow: {x: number; y: number; angleDeg: number};
      color: string;
    }> = [];
    const loopPts: Point2D[] = [];

    processes.forEach((edge, idx) => {
      const s1 = stateMap.get(edge.from);
      const s2 = stateMap.get(edge.to);
      if (!s1 || !s2) return;

      const ptsDomain = sampleProcessPoints(s1, s2, edge.kind, edge.gamma ?? 1.4, 34);
      const ptsSvg = ptsDomain.map((pt) => ({x: toX(pt.x), y: toY(pt.y)}));
      const d = ptsSvg
        .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
        .join(' ');
      const mid = Math.floor(ptsSvg.length / 2);
      const pA = ptsSvg[Math.max(0, mid - 1)];
      const pB = ptsSvg[Math.min(ptsSvg.length - 1, mid + 1)];
      const angleDeg = (Math.atan2(pB.y - pA.y, pB.x - pA.x) * 180) / Math.PI;
      const color = edge.color ?? palette[idx % palette.length];

      edges.push({edge, d, ptsSvg, arrow: {x: ptsSvg[mid].x, y: ptsSvg[mid].y, angleDeg}, color});
      loopPts.push(...ptsSvg.slice(0, -1));
    });

    const polyD =
      loopPts.length >= 3
        ? `${loopPts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(' ')} Z`
        : '';

    let cx = padLeft + plotW / 2;
    let cy = padTop + plotH / 2;
    if (loopPts.length > 0) {
      cx = loopPts.reduce((acc, p) => acc + p.x, 0) / loopPts.length;
      cy = loopPts.reduce((acc, p) => acc + p.y, 0) / loopPts.length;
    }

    return {edgesData: edges, polygonPath: polyD, centroidSvg: {x: cx, y: cy}, allTracePts: loopPts};
  }, [processes, stateMap, plotW, plotH, padLeft, padTop, effXDomain, effYDomain]);

  const xTicks = useMemo(() => niceTickValues(effXDomain, 5).filter((v) => v > effXDomain[0]), [effXDomain]);
  const yTicks = useMemo(() => niceTickValues(effYDomain, 5).filter((v) => v > effYDomain[0]), [effYDomain]);

  const ox = toX(effXDomain[0]);
  const oy = toY(effYDomain[0]);

  let tracerSvg: Point2D | null = null;
  if (animateTracer && allTracePts.length > 1) {
    const cycleFrac = ((t / Math.max(0.5, effCyclePeriodSec)) % 1 + 1) % 1;
    const idxFloat = cycleFrac * allTracePts.length;
    const i0 = Math.floor(idxFloat) % allTracePts.length;
    const i1 = (i0 + 1) % allTracePts.length;
    const f = idxFloat - Math.floor(idxFloat);
    tracerSvg = {
      x: allTracePts[i0].x + (allTracePts[i1].x - allTracePts[i0].x) * f,
      y: allTracePts[i0].y + (allTracePts[i1].y - allTracePts[i0].y) * f,
    };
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
      {/* Subtle grid */}
      {xTicks.map((vx) => (
        <line
          key={`tx-${vx}`}
          x1={toX(vx)}
          y1={padTop}
          x2={toX(vx)}
          y2={oy}
          stroke={theme.colors.grid}
          strokeWidth={1.4}
        />
      ))}
      {yTicks.map((vy) => (
        <line
          key={`ty-${vy}`}
          x1={ox}
          y1={toY(vy)}
          x2={padLeft + plotW}
          y2={toY(vy)}
          stroke={theme.colors.grid}
          strokeWidth={1.4}
        />
      ))}

      {/* Axes */}
      <line x1={ox} y1={oy} x2={padLeft + plotW + 18} y2={oy} stroke={theme.colors.axis} strokeWidth={2.6} />
      <polygon
        points={`${padLeft + plotW + 28},${oy} ${padLeft + plotW + 14},${oy - 6.5} ${padLeft + plotW + 14},${oy + 6.5}`}
        fill={theme.colors.axis}
      />
      <line x1={ox} y1={oy} x2={ox} y2={padTop - 16} stroke={theme.colors.axis} strokeWidth={2.6} />
      <polygon
        points={`${ox},${padTop - 26} ${ox - 6.5},${padTop - 12} ${ox + 6.5},${padTop - 12}`}
        fill={theme.colors.axis}
      />

      <SvgLatex latex="O" x={ox - 16} y={oy + 22} fontSize={20} color={theme.colors.textMuted} />
      <SvgLatex
        latex={resolvedXLabel}
        x={padLeft + plotW + 10}
        y={oy + 34}
        fontSize={22}
        color={theme.colors.textPrimary}
        anchor="end"
        boxWidth={140}
      />
      <SvgLatex
        latex={resolvedYLabel}
        x={ox + 18}
        y={padTop - 10}
        fontSize={22}
        color={theme.colors.textPrimary}
        anchor="start"
        boxWidth={140}
      />

      {xTicks.map((vx) => (
        <SvgLatex
          key={`txl-${vx}`}
          latex={String(vx)}
          x={toX(vx)}
          y={oy + 22}
          fontSize={17}
          color={theme.colors.textMuted}
        />
      ))}
      {yTicks.map((vy) => (
        <SvgLatex
          key={`tyl-${vy}`}
          latex={String(vy)}
          x={ox - 14}
          y={toY(vy)}
          fontSize={17}
          color={theme.colors.textMuted}
          anchor="end"
        />
      ))}

      {/* Shaded thermodynamic work area */}
      {showWorkArea && polygonPath && (
        <g>
          <path d={polygonPath} fill={theme.colors.accent} fillOpacity={0.14} />
          {workLabel && (
            <SvgLatex
              latex={workLabel}
              x={centroidSvg.x}
              y={centroidSvg.y}
              fontSize={24}
              color={theme.colors.accent}
              halo={halo}
            />
          )}
        </g>
      )}

      {/* Dashed state projections */}
      {states.map((st) => (
        <g key={`proj-${st.id}`} opacity={0.45}>
          <line
            x1={toX(st.x)}
            y1={toY(st.y)}
            x2={toX(st.x)}
            y2={oy}
            stroke={theme.colors.textMuted}
            strokeWidth={1.4}
            strokeDasharray="4 4"
          />
          <line
            x1={toX(st.x)}
            y1={toY(st.y)}
            x2={ox}
            y2={toY(st.y)}
            stroke={theme.colors.textMuted}
            strokeWidth={1.4}
            strokeDasharray="4 4"
          />
        </g>
      ))}

      {/* Cycle curve branches & mid-arrows */}
      {edgesData.map((ed, idx) => (
        <g key={`edge-${idx}`}>
          <path
            d={ed.d}
            fill="none"
            stroke={ed.color}
            strokeWidth={3.8}
            strokeLinecap="round"
          />
          <polygon
            points="9,0 -6,-5.2 -6,5.2"
            fill={ed.color}
            transform={`translate(${ed.arrow.x.toFixed(1)}, ${ed.arrow.y.toFixed(1)}) rotate(${ed.arrow.angleDeg.toFixed(1)})`}
          />
          {ed.edge.label && (
            <SvgLatex
              latex={ed.edge.label}
              x={ed.arrow.x + (ed.arrow.x >= centroidSvg.x ? 26 : -26)}
              y={ed.arrow.y + (ed.arrow.y >= centroidSvg.y ? 22 : -22)}
              fontSize={19}
              color={ed.color}
              halo={halo}
            />
          )}
        </g>
      ))}

      {/* State corner nodes */}
      {states.map((st) => {
        const sx = toX(st.x);
        const sy = toY(st.y);
        const outDx = sx >= centroidSvg.x ? 18 : -18;
        const outDy = sy >= centroidSvg.y ? 20 : -20;
        return (
          <g key={`st-${st.id}`}>
            <circle
              cx={sx}
              cy={sy}
              r={6.5}
              fill={theme.colors.background}
              stroke={theme.colors.textPrimary}
              strokeWidth={3}
            />
            <SvgLatex
              latex={st.label}
              x={sx + outDx}
              y={sy + outDy}
              fontSize={22}
              color={theme.colors.textPrimary}
              halo={halo}
            />
          </g>
        );
      })}

      {/* Animated cycling tracer dot */}
      {tracerSvg && (
        <circle
          cx={tracerSvg.x}
          cy={tracerSvg.y}
          r={7.5}
          fill={theme.colors.warning}
          stroke={theme.colors.background}
          strokeWidth={2.5}
        />
      )}
    </svg>
  );
};
