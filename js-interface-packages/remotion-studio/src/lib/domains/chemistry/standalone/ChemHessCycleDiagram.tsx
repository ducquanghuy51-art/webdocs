import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  mapDomainToSvg,
  Point2D,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface HessStateNode {
  id: string;
  latex: string;
  /** Normalized coordinate in [0..100] */
  x: number;
  /** Normalized coordinate in [0..100] */
  y: number;
  role?: 'initial' | 'intermediate' | 'final';
  boxWidth?: number;
}

export interface HessStepEdge {
  from: string;
  to: string;
  labelLatex: string;
  deltaHKJ?: number;
  route?: 'direct' | 'indirect';
  color?: string;
}

export interface ChemHessCycleDiagramProps {
  variant?: 'hess' | 'born-haber';
  titleLatex?: string;
  states?: HessStateNode[];
  steps?: HessStepEdge[];
  summaryFormulaLatex?: string;
  highlightRoute?: 'auto' | 'direct' | 'indirect' | 'both';
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const HESS_PRESET: {
  titleLatex: string;
  states: HessStateNode[];
  steps: HessStepEdge[];
  summaryFormulaLatex: string;
} = {
  titleLatex: '\\text{Định luật Hess: Biến thiên enthalpy không phụ thuộc vào đường đi}',
  states: [
    {id: 'A', latex: '\\text{C}(s) + \\text{O}_2(g)', x: 20, y: 26, role: 'initial', boxWidth: 230},
    {id: 'B', latex: '\\text{CO}(g) + \\tfrac{1}{2}\\text{O}_2(g)', x: 50, y: 78, role: 'intermediate', boxWidth: 250},
    {id: 'C', latex: '\\text{CO}_2(g)', x: 82, y: 26, role: 'final', boxWidth: 180},
  ],
  steps: [
    {
      from: 'A',
      to: 'C',
      labelLatex: '\\Delta_r H = -393.5\\text{ kJ}',
      deltaHKJ: -393.5,
      route: 'direct',
    },
    {
      from: 'A',
      to: 'B',
      labelLatex: '\\Delta H_1 = -110.5\\text{ kJ}',
      deltaHKJ: -110.5,
      route: 'indirect',
    },
    {
      from: 'B',
      to: 'C',
      labelLatex: '\\Delta H_2 = -283.0\\text{ kJ}',
      deltaHKJ: -283.0,
      route: 'indirect',
    },
  ],
  summaryFormulaLatex:
    '\\Delta_r H = \\Delta H_1 + \\Delta H_2 = -110.5 + (-283.0) = -393.5\\text{ kJ}',
};

const BORN_HABER_PRESET: {
  titleLatex: string;
  states: HessStateNode[];
  steps: HessStepEdge[];
  summaryFormulaLatex: string;
} = {
  titleLatex: '\\text{Chu trình Born–Haber cho tinh thể ion } \\text{NaCl}(s)',
  states: [
    {id: 'S0', latex: '\\text{Na}(s) + \\tfrac{1}{2}\\text{Cl}_2(g)', x: 19, y: 56, role: 'initial', boxWidth: 240},
    {id: 'S1', latex: '\\text{Na}(g) + \\text{Cl}(g)', x: 19, y: 18, role: 'intermediate', boxWidth: 220},
    {id: 'S2', latex: '\\text{Na}^+(g) + e^- + \\text{Cl}(g)', x: 56, y: 18, role: 'intermediate', boxWidth: 265},
    {id: 'S3', latex: '\\text{Na}^+(g) + \\text{Cl}^-(g)', x: 84, y: 48, role: 'intermediate', boxWidth: 225},
    {id: 'S4', latex: '\\text{NaCl}(s)', x: 52, y: 84, role: 'final', boxWidth: 185},
  ],
  steps: [
    {
      from: 'S0',
      to: 'S4',
      labelLatex: '\\Delta_f H^\\circ = -411\\text{ kJ}',
      deltaHKJ: -411,
      route: 'direct',
    },
    {
      from: 'S0',
      to: 'S1',
      labelLatex: '\\Delta H_{\\text{th}} + \\tfrac{1}{2}E = +229',
      deltaHKJ: 229,
      route: 'indirect',
    },
    {
      from: 'S1',
      to: 'S2',
      labelLatex: 'I_1(\\text{Na}) = +496',
      deltaHKJ: 496,
      route: 'indirect',
    },
    {
      from: 'S2',
      to: 'S3',
      labelLatex: 'EA(\\text{Cl}) = -349',
      deltaHKJ: -349,
      route: 'indirect',
    },
    {
      from: 'S3',
      to: 'S4',
      labelLatex: 'U_{\\text{mạng}} = -787\\text{ kJ}',
      deltaHKJ: -787,
      route: 'indirect',
    },
  ],
  summaryFormulaLatex:
    '\\Delta_f H^\\circ = 229 + 496 - 349 - 787 = -411\\text{ kJ/mol}',
};

const clipSegmentToBoxPerimeter = (
  p1: Point2D,
  p2: Point2D,
  w1: number,
  h1: number,
  w2: number,
  h2: number
): [Point2D, Point2D] => {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const dist = Math.hypot(dx, dy);
  if (dist < 1e-3) return [p1, p2];

  const tEnter = (hw: number, hh: number): number => {
    const tx = Math.abs(dx) > 1e-6 ? hw / Math.abs(dx) : 1;
    const ty = Math.abs(dy) > 1e-6 ? hh / Math.abs(dy) : 1;
    return Math.min(0.42, Math.min(tx, ty) + 10 / dist);
  };

  const t1 = tEnter(w1 * 0.5, h1 * 0.5);
  const t2 = tEnter(w2 * 0.5, h2 * 0.5);

  return [
    {x: p1.x + dx * t1, y: p1.y + dy * t1},
    {x: p2.x - dx * t2, y: p2.y - dy * t2},
  ];
};

export const ChemHessCycleDiagram: React.FC<ChemHessCycleDiagramProps> = ({
  variant = 'hess',
  titleLatex,
  states,
  steps,
  summaryFormulaLatex,
  highlightRoute = 'auto',
  halo = true,
  delayFrames = 0,
  width = 1080,
  height = 640,
  ariaLabel = 'Thermochemical Hess and Born-Haber cycle diagram',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const localFrame = Math.max(0, frame - delayFrames);

  const preset = variant === 'born-haber' ? BORN_HABER_PRESET : HESS_PRESET;
  const effStates = states ?? preset.states;
  const effSteps = steps ?? preset.steps;
  const effTitle = titleLatex ?? preset.titleLatex;
  const effSummary = summaryFormulaLatex ?? preset.summaryFormulaLatex;

  const areaLeft = 72;
  const areaRight = width - 72;
  const areaTop = 94;
  const areaBottom = height - 104;

  const toX = (nx: number) => mapDomainToSvg(nx, [0, 100], [areaLeft, areaRight]);
  const toY = (ny: number) => mapDomainToSvg(ny, [0, 100], [areaTop, areaBottom]);

  const boxHeight = 58;

  const stateMap = useMemo(() => {
    const m = new Map<string, HessStateNode & {svgX: number; svgY: number; boxW: number}>();
    for (const st of effStates) {
      m.set(st.id, {
        ...st,
        svgX: toX(st.x),
        svgY: toY(st.y),
        boxW: st.boxWidth ?? 210,
      });
    }
    return m;
  }, [effStates, areaLeft, areaRight, areaTop, areaBottom]);

  // Animation phases:
  // 0..24: states appear
  // 24..54: direct route traces
  // 54..96: indirect route traces
  const baseReveal = interpolate(localFrame, [0, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const directPhase = interpolate(localFrame, [18, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const indirectPhase = interpolate(localFrame, [46, 94], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const directOpacity =
    highlightRoute === 'indirect' ? 0.35 : 1;
  const indirectOpacity =
    highlightRoute === 'direct' ? 0.35 : 1;

  const indirectSteps = effSteps.filter((s) => s.route !== 'direct');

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
      {/* Title Banner */}
      <g transform="translate(56, 20)">
        <rect
          x={0}
          y={0}
          width={width - 112}
          height={46}
          rx={11}
          fill={theme.colors.surfaceOverlay}
          stroke={theme.colors.border}
          strokeWidth={1.6}
        />
        <SvgLatex
          latex={effTitle}
          x={(width - 112) / 2}
          y={23}
          fontSize={21}
          color={theme.colors.textPrimary}
          boxWidth={width - 140}
        />
      </g>

      {/* Route Legend Pills (top-right inside stage) */}
      <g transform={`translate(${width - 314}, 78)`}>
        <line x1={0} y1={10} x2={28} y2={10} stroke={theme.colors.accent} strokeWidth={3.6} />
        <text x={36} y={14} fontSize={14} fontWeight={600} fill={theme.colors.accent}>
          Đường trực tiếp
        </text>
        <line
          x1={144}
          y1={10}
          x2={172}
          y2={10}
          stroke={theme.colors.tones.warning.ink}
          strokeWidth={3.6}
          strokeDasharray="6 4"
        />
        <text x={180} y={14} fontSize={14} fontWeight={600} fill={theme.colors.tones.warning.ink}>
          Đường gián tiếp
        </text>
      </g>

      {/* Cycle Step Arrows */}
      {effSteps.map((step, idx) => {
        const sFrom = stateMap.get(step.from);
        const sTo = stateMap.get(step.to);
        if (!sFrom || !sTo) return null;

        const isDirect = step.route === 'direct';
        const [pStart, pEnd] = clipSegmentToBoxPerimeter(
          {x: sFrom.svgX, y: sFrom.svgY},
          {x: sTo.svgX, y: sTo.svgY},
          sFrom.boxW,
          boxHeight,
          sTo.boxW,
          boxHeight
        );

        let segProgress = 1;
        if (isDirect) {
          segProgress = Math.max(0.15, directPhase);
        } else {
          const indIdx = Math.max(0, indirectSteps.indexOf(step));
          const count = Math.max(1, indirectSteps.length);
          const localStart = indIdx / count;
          const localEnd = (indIdx + 1) / count;
          segProgress = Math.max(
            0.12,
            interpolate(indirectPhase, [localStart, localEnd], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          );
        }

        const curEndX = pStart.x + (pEnd.x - pStart.x) * segProgress;
        const curEndY = pStart.y + (pEnd.y - pStart.y) * segProgress;
        const angleDeg =
          (Math.atan2(pEnd.y - pStart.y, pEnd.x - pStart.x) * 180) / Math.PI;
        const color =
          step.color ?? (isDirect ? theme.colors.accent : theme.colors.tones.warning.ink);
        const midX = 0.5 * (pStart.x + pEnd.x);
        const midY = 0.5 * (pStart.y + pEnd.y);
        const dx = pEnd.x - pStart.x;
        const dy = pEnd.y - pStart.y;
        const len = Math.max(1, Math.hypot(dx, dy));
        const nx = -dy / len;
        const ny = dx / len;
        const labelOffset = isDirect ? -24 : 24;

        return (
          <g
            key={`step-${idx}`}
            opacity={isDirect ? directOpacity : indirectOpacity}
          >
            <line
              x1={pStart.x}
              y1={pStart.y}
              x2={curEndX}
              y2={curEndY}
              stroke={color}
              strokeWidth={isDirect ? 4 : 3.4}
              strokeDasharray={isDirect ? undefined : '8 5'}
              strokeLinecap="round"
            />
            <polygon
              points="10,0 -6,-5.5 -6,5.5"
              fill={color}
              transform={`translate(${curEndX.toFixed(1)}, ${curEndY.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`}
            />
            <SvgLatex
              latex={step.labelLatex}
              x={midX + nx * labelOffset}
              y={midY + ny * labelOffset}
              fontSize={17}
              color={color}
              halo={halo}
              boxWidth={230}
            />
          </g>
        );
      })}

      {/* State Node Cards */}
      {effStates.map((st) => {
        const node = stateMap.get(st.id)!;
        const roleColor =
          st.role === 'initial'
            ? theme.colors.accent
            : st.role === 'final'
              ? theme.colors.tones.success.ink
              : theme.colors.border;

        return (
          <g
            key={`node-${st.id}`}
            transform={`translate(${node.svgX}, ${node.svgY})`}
            opacity={0.35 + 0.65 * baseReveal}
          >
            <rect
              x={-node.boxW / 2}
              y={-boxHeight / 2}
              width={node.boxW}
              height={boxHeight}
              rx={12}
              fill={theme.colors.surface}
              stroke={roleColor}
              strokeWidth={st.role === 'intermediate' ? 2 : 2.8}
            />
            <SvgLatex
              latex={st.latex}
              x={0}
              y={0}
              fontSize={20}
              color={theme.colors.textPrimary}
              boxWidth={node.boxW - 18}
            />
          </g>
        );
      })}

      {/* Bottom Hess Summary Equality Card */}
      <g transform={`translate(96, ${height - 76})`}>
        <rect
          x={0}
          y={0}
          width={width - 192}
          height={54}
          rx={12}
          fill={theme.colors.surfaceOverlay}
          stroke={theme.colors.tones.success.ink}
          strokeWidth={2}
        />
        <SvgLatex
          latex={effSummary}
          x={(width - 192) / 2}
          y={27}
          fontSize={21}
          color={theme.colors.tones.success.ink}
          boxWidth={width - 220}
        />
      </g>
    </svg>
  );
};
