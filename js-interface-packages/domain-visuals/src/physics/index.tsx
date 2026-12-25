import { useId, type FC } from 'react';
import {
  clampProgress,
  resolveVisualTokens,
  type DomainVisualBaseProps,
} from '../theme.js';
import { SvgMathLabel } from '../math-label.js';
import { formatScientificText, trimEndpoint } from '../geometry-utils.js';
import { SvgFrame, fmtNum } from '../svg-frame.js';

export interface ForceVectorItem {
  readonly label: string;
  readonly angleDeg: number;
  readonly magnitude: number;
  readonly color?: string;
}

export interface ForceVectorViewProps extends DomainVisualBaseProps {
  readonly vectors: readonly ForceVectorItem[];
  readonly bodyLabel?: string;
  readonly showResultant?: boolean;
}

/**
 * Pure SVG free-body force vector diagram with optional resultant vector.
 */
export const ForceVectorView: FC<ForceVectorViewProps> = ({
  vectors,
  bodyLabel = 'm',
  showResultant = true,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 460,
  height = 320,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'fv'}-arrow-${reactId}`;

  const halfW = 24;
  const halfH = 19;
  const cx = width / 2;
  const cy = (title ? height + 24 : height) / 2;
  const sumX = vectors.reduce(
    (acc, v) => acc + v.magnitude * Math.cos((v.angleDeg * Math.PI) / 180),
    0,
  );
  const sumY = vectors.reduce(
    (acc, v) => acc + v.magnitude * Math.sin((v.angleDeg * Math.PI) / 180),
    0,
  );
  const resMag = Math.hypot(sumX, sumY);
  const maxMag = Math.max(
    1,
    showResultant ? resMag : 0,
    ...vectors.map((v) => Math.abs(v.magnitude)),
  );
  const maxRadius = Math.min(width - 96, height - (title ? 108 : 84)) * 0.44;
  const palette = [t.primary, t.secondary, t.accent, t.highlight];

  // Point on the rectangular body boundary along direction (ux, uySvg)
  const boundaryStart = (ux: number, uySvg: number, gap = 2) => {
    const tx = Math.abs(ux) > 1e-5 ? halfW / Math.abs(ux) : Infinity;
    const ty = Math.abs(uySvg) > 1e-5 ? halfH / Math.abs(uySvg) : Infinity;
    const dist = Math.min(tx, ty) + gap;
    return { x: cx + ux * dist, y: cy + uySvg * dist };
  };

  const scaleLen = (mag: number) => Math.max(30, (Math.abs(mag) / maxMag) * maxRadius) * p;
  const vecEndpoints = vectors.map((vec, idx) => {
    const rad = (vec.angleDeg * Math.PI) / 180;
    const ux = Math.cos(rad);
    const uySvg = -Math.sin(rad);
    const start = boundaryStart(ux, uySvg, 2);
    const len = scaleLen(vec.magnitude);
    const ex = cx + ux * (Math.hypot(start.x - cx, start.y - cy) + len);
    const ey = cy + uySvg * (Math.hypot(start.x - cx, start.y - cy) + len);
    return {
      vec,
      ux,
      uySvg,
      start,
      ex,
      ey,
      dx: ex - cx,
      dy: ey - cy,
      color: vec.color ?? palette[idx % palette.length],
    };
  });

  const resEnd = {
    x: cx + (sumX / maxMag) * maxRadius * p,
    y: cy - (sumY / maxMag) * maxRadius * p,
  };
  const resDir = resMag > 1e-4 ? { ux: sumX / resMag, uySvg: -sumY / resMag } : { ux: 1, uySvg: 0 };
  const resStart = boundaryStart(resDir.ux, resDir.uySvg, 2);

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Force vector diagram"
      className={className}
      medium={medium}
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>

      <line x1={32} y1={cy} x2={width - 32} y2={cy} stroke={t.grid} strokeDasharray="4 4" strokeWidth={1} />
      <line x1={cx} y1={title ? 46 : 24} x2={cx} y2={height - 24} stroke={t.grid} strokeDasharray="4 4" strokeWidth={1} />

      {/* Parallelogram construction lines for 2 vectors */}
      {showResultant && vecEndpoints.length === 2 && resMag > 1e-4 && p > 0.25 ? (
        <g stroke={t.muted} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.75 * p}>
          <line
            x1={vecEndpoints[0].ex}
            y1={vecEndpoints[0].ey}
            x2={cx + vecEndpoints[0].dx + vecEndpoints[1].dx}
            y2={cy + vecEndpoints[0].dy + vecEndpoints[1].dy}
          />
          <line
            x1={vecEndpoints[1].ex}
            y1={vecEndpoints[1].ey}
            x2={cx + vecEndpoints[0].dx + vecEndpoints[1].dx}
            y2={cy + vecEndpoints[0].dy + vecEndpoints[1].dy}
          />
        </g>
      ) : null}

      {/* Body block */}
      <rect
        x={cx - halfW}
        y={cy - halfH}
        width={halfW * 2}
        height={halfH * 2}
        rx={7}
        fill={t.surface}
        stroke={t.axis}
        strokeWidth={2}
      />
      <SvgMathLabel
        x={cx}
        y={cy}
        text={bodyLabel}
        fill={t.ink}
        fontSize={14}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode}
      />

      {vecEndpoints.map((item, idx) => {
        const lx = item.ex + item.ux * 20;
        const ly = item.ey + item.uySvg * 20;
        return (
          <g key={`fv-${idx}`}>
            <line
              x1={item.start.x}
              y1={item.start.y}
              x2={item.ex}
              y2={item.ey}
              stroke={item.color}
              strokeWidth={2.8}
              strokeLinecap="round"
              markerEnd={`url(#${arrowId})`}
            />
            {p > 0.15 ? (
              <SvgMathLabel
                x={lx}
                y={ly}
                text={item.vec.label}
                fill={item.color}
                fontSize={13}
                fontWeight={700}
                dominantBaseline="middle"
                latexMode={latexMode}
                haloColor={t.canvas}
              />
            ) : null}
          </g>
        );
      })}

      {showResultant && resMag > 1e-4 && p > 0.25 ? (
        <g>
          <line
            x1={resStart.x}
            y1={resStart.y}
            x2={
              vecEndpoints.length === 2
                ? cx + vecEndpoints[0].dx + vecEndpoints[1].dx
                : resEnd.x
            }
            y2={
              vecEndpoints.length === 2
                ? cy + vecEndpoints[0].dy + vecEndpoints[1].dy
                : resEnd.y
            }
            stroke={t.highlight}
            strokeWidth={2.6}
            strokeDasharray="6 4"
            markerEnd={`url(#${arrowId})`}
          />
          <SvgMathLabel
            x={
              (vecEndpoints.length === 2
                ? cx + vecEndpoints[0].dx + vecEndpoints[1].dx
                : resEnd.x) +
              resDir.ux * 20
            }
            y={
              (vecEndpoints.length === 2
                ? cy + vecEndpoints[0].dy + vecEndpoints[1].dy
                : resEnd.y) +
              resDir.uySvg * 20
            }
            text={'\\vec{R}'}
            fill={t.highlight}
            fontSize={13}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.canvas}
          />
        </g>
      ) : null}
    </SvgFrame>
  );
};

export interface CircuitElement {
  readonly id: string;
  readonly kind: 'source' | 'resistor' | 'capacitor' | 'inductor' | 'switch';
  readonly label: string;
  readonly value?: string;
}

export interface ElectricCircuitViewProps extends DomainVisualBaseProps {
  readonly elements: readonly CircuitElement[];
  readonly currentLabel?: string;
}

/**
 * Pure SVG rectangular series loop circuit diagram.
 */
export const ElectricCircuitView: FC<ElectricCircuitViewProps> = ({
  elements,
  currentLabel = 'I',
  theme,
  tokens: tokenOverrides,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'ec'}-arrow-${reactId}`;

  const left = 64;
  const right = width - 64;
  const top = title ? 82 : 64;
  const bottom = height - 62;

  const topElements = elements.slice(0, Math.max(1, Math.ceil(elements.length / 2)));
  const bottomElements = elements.slice(topElements.length);

  const renderIecSymbol = (el: CircuitElement, cx: number, cy: number, color: string) => {
    switch (el.kind) {
      case 'source':
        return (
          <g>
            {/* Long thin positive plate */}
            <line x1={cx - 6} y1={cy - 18} x2={cx - 6} y2={cy + 18} stroke={color} strokeWidth={2.2} />
            {/* Short thick negative plate */}
            <line x1={cx + 6} y1={cy - 10} x2={cx + 6} y2={cy + 10} stroke={color} strokeWidth={4.2} />
            {/* Wire stubs into plates */}
            <line x1={cx - 28} y1={cy} x2={cx - 6} y2={cy} stroke={t.axis} strokeWidth={2.2} />
            <line x1={cx + 6} y1={cy} x2={cx + 28} y2={cy} stroke={t.axis} strokeWidth={2.2} />
            <text x={cx - 14} y={cy - 10} textAnchor="middle" fill={color} fontSize={11} fontWeight={800}>+</text>
            <text x={cx + 15} y={cy - 10} textAnchor="middle" fill={t.muted} fontSize={11} fontWeight={800}>−</text>
          </g>
        );
      case 'capacitor':
        return (
          <g>
            <line x1={cx - 5} y1={cy - 16} x2={cx - 5} y2={cy + 16} stroke={color} strokeWidth={2.8} />
            <line x1={cx + 5} y1={cy - 16} x2={cx + 5} y2={cy + 16} stroke={color} strokeWidth={2.8} />
            <line x1={cx - 28} y1={cy} x2={cx - 5} y2={cy} stroke={t.axis} strokeWidth={2.2} />
            <line x1={cx + 5} y1={cy} x2={cx + 28} y2={cy} stroke={t.axis} strokeWidth={2.2} />
          </g>
        );
      case 'inductor':
        return (
          <g>
            <line x1={cx - 28} y1={cy} x2={cx - 24} y2={cy} stroke={t.axis} strokeWidth={2.2} />
            <path
              d={`M ${cx - 24} ${cy} A 6 7 0 0 1 ${cx - 12} ${cy} A 6 7 0 0 1 ${cx} ${cy} A 6 7 0 0 1 ${cx + 12} ${cy} A 6 7 0 0 1 ${cx + 24} ${cy}`}
              fill="none"
              stroke={color}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
            <line x1={cx + 24} y1={cy} x2={cx + 28} y2={cy} stroke={t.axis} strokeWidth={2.2} />
          </g>
        );
      case 'switch':
        return (
          <g>
            <line x1={cx - 28} y1={cy} x2={cx - 14} y2={cy} stroke={t.axis} strokeWidth={2.2} />
            <line x1={cx + 14} y1={cy} x2={cx + 28} y2={cy} stroke={t.axis} strokeWidth={2.2} />
            <line x1={cx - 12} y1={cy} x2={cx + 11} y2={cy - 13} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
            <circle cx={cx - 14} cy={cy} r={3.5} fill={t.canvas} stroke={color} strokeWidth={2} />
            <circle cx={cx + 14} cy={cy} r={3.5} fill={t.canvas} stroke={color} strokeWidth={2} />
          </g>
        );
      case 'resistor':
      default:
        return (
          <g>
            <line x1={cx - 28} y1={cy} x2={cx - 20} y2={cy} stroke={t.axis} strokeWidth={2.2} />
            <rect x={cx - 20} y={cy - 8} width={40} height={16} rx={2} fill={t.surface} stroke={color} strokeWidth={2.2} />
            <line x1={cx + 20} y1={cy} x2={cx + 28} y2={cy} stroke={t.axis} strokeWidth={2.2} />
          </g>
        );
    }
  };

  const renderElement = (el: CircuitElement, cx: number, cy: number, isTop: boolean, color: string) => {
    const labelY = isTop ? cy - 28 : cy + 28;
    const valueY = isTop ? cy + 28 : cy - 28;
    return (
      <g key={el.id} opacity={0.3 + 0.7 * p}>
        {/* Wire knockout mask so loop wire never slices through symbols */}
        <rect x={cx - 28} y={cy - 20} width={56} height={40} fill={t.canvas} stroke="none" />
        {renderIecSymbol(el, cx, cy, color)}
        <SvgMathLabel
          x={cx}
          y={labelY}
          text={el.label}
          fill={t.ink}
          fontSize={13}
          fontWeight={700}
          dominantBaseline="middle"
          latexMode={latexMode}
          haloColor={t.canvas}
        />
        {el.value ? (
          <SvgMathLabel
            x={cx}
            y={valueY}
            text={el.value}
            fill={t.muted}
            fontSize={11.5}
            fontWeight={600}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.canvas}
          />
        ) : null}
      </g>
    );
  };

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Electric circuit"
      className={className}
      medium={medium}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.primary} />
        </marker>
      </defs>

      <rect
        x={left}
        y={top}
        width={right - left}
        height={bottom - top}
        fill="none"
        stroke={t.axis}
        strokeWidth={2.2}
        rx={8}
      />

      {/* Current direction arrow on top-left wire */}
      <line
        x1={left + 20}
        y1={top}
        x2={left + 58}
        y2={top}
        stroke={t.primary}
        strokeWidth={2.6}
        markerEnd={`url(#${arrowId})`}
      />
      <SvgMathLabel
        x={left + 38}
        y={top - 18}
        text={currentLabel}
        fill={t.primary}
        fontSize={13}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode}
        haloColor={t.canvas}
      />

      {topElements.map((el, i) => {
        const segW = (right - left) / (topElements.length + 1);
        const cx = left + segW * (i + 1);
        return renderElement(el, cx, top, true, t.primary);
      })}

      {bottomElements.map((el, i) => {
        const segW = (right - left) / (bottomElements.length + 1);
        const cx = left + segW * (i + 1);
        return renderElement(el, cx, bottom, false, t.secondary);
      })}
    </SvgFrame>
  );
};

export interface EnergyLevelItem {
  readonly label: string;
  readonly energyEv: number;
}

export interface EnergyLevelTransition {
  readonly fromIndex: number;
  readonly toIndex: number;
  readonly label?: string;
}

export interface EnergyLevelViewProps extends DomainVisualBaseProps {
  readonly levels: readonly EnergyLevelItem[];
  readonly transitions?: readonly EnergyLevelTransition[];
}

/**
 * Pure SVG quantized energy level diagram with optional transition arrows.
 */
export const EnergyLevelView: FC<EnergyLevelViewProps> = ({
  levels,
  transitions = [],
  theme,
  tokens: tokenOverrides,
  progress,
  width = 480,
  height = 320,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'el'}-arrow-${reactId}`;

  const padTop = title ? 48 : 28;
  const padBottom = 28;
  const lineLeft = 104;
  const lineRight = width - 96;

  const energies = levels.map((l) => l.energyEv);
  const minE = energies.length ? Math.min(...energies) : -13.6;
  const maxE = energies.length ? Math.max(...energies) : 0;
  const span = maxE - minE || 1;
  const toY = (e: number) =>
    padTop + ((maxE - e) / span) * Math.max(60, height - padTop - padBottom);

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Energy level diagram"
      className={className}
      medium={medium}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>

      {levels.map((lvl, idx) => {
        const y = toY(lvl.energyEv);
        return (
          <g key={`lvl-${idx}`}>
            <line x1={lineLeft} y1={y} x2={lineRight} y2={y} stroke={t.primary} strokeWidth={2.4} strokeLinecap="round" />
            <SvgMathLabel
              x={lineLeft - 12}
              y={y}
              text={lvl.label}
              textAnchor="end"
              dominantBaseline="middle"
              fill={t.ink}
              fontSize={12.5}
              fontWeight={700}
              latexMode={latexMode}
              haloColor={t.canvas}
            />
            <text x={lineRight + 12} y={y + 4} textAnchor="start" fill={t.muted} fontSize={12} fontFamily={t.fontMono}>
              {formatScientificText(`${lvl.energyEv} eV`)}
            </text>
          </g>
        );
      })}

      {transitions.map((tr, idx) => {
        const from = levels[tr.fromIndex];
        const to = levels[tr.toIndex];
        if (!from || !to) return null;
        const x = lineLeft + ((idx + 1) / (transitions.length + 1)) * (lineRight - lineLeft);
        const y1Raw = toY(from.energyEv);
        const y2Raw = toY(to.energyEv);
        const goingDown = y2Raw > y1Raw;
        const y1 = y1Raw + (goingDown ? 3 : -3);
        const y2 = y2Raw + (goingDown ? -3 : 3);
        const curY2 = y1 + (y2 - y1) * p;
        const color = goingDown ? t.accent : t.secondary;
        return (
          <g key={`tr-${idx}`}>
            <line x1={x} y1={y1} x2={x} y2={curY2} stroke={color} strokeWidth={2.2} markerEnd={`url(#${arrowId})`} />
            {tr.label && p > 0.3 ? (
              <SvgMathLabel
                x={x + 10}
                y={(y1 + curY2) / 2}
                text={tr.label}
                textAnchor="start"
                dominantBaseline="middle"
                fill={color}
                fontSize={11.5}
                fontWeight={700}
                latexMode={latexMode}
                haloColor={t.canvas}
              />
            ) : null}
          </g>
        );
      })}
    </SvgFrame>
  );
};

export interface RayOpticsBenchViewProps extends DomainVisualBaseProps {
  readonly focalLength: number;
  readonly objectDistance: number;
  readonly objectHeight: number;
  readonly lensKind?: 'converging' | 'diverging';
}

/**
 * Pure SVG thin-lens geometric ray optics diagram.
 */
export const RayOpticsBenchView: FC<RayOpticsBenchViewProps> = ({
  focalLength,
  objectDistance,
  objectHeight,
  lensKind = 'converging',
  theme,
  tokens: tokenOverrides,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'ro'}-arrow-${reactId}`;

  const absF = Math.max(10, Math.abs(focalLength));
  const f = (lensKind === 'converging' ? 1 : -1) * absF;
  const safeD = Math.max(10, Math.abs(objectDistance));
  const isAtFocus = Math.abs(safeD - f) < 0.5;
  const di = isAtFocus ? 999 : (safeD * f) / (safeD - f);
  const imgH = isAtFocus ? 0 : (-di / safeD) * objectHeight;
  const isVirtual = di < 0;

  const usableW = width * 0.78;
  const usableH = (height - (title ? 72 : 44)) * 0.76;
  const clampedDi = Math.min(Math.abs(di), absF * 3.5);
  const maxXWorld = Math.max(safeD, absF * 1.15, isAtFocus ? absF * 1.5 : clampedDi);
  const maxYWorld = Math.max(Math.abs(objectHeight), isAtFocus ? Math.abs(objectHeight) : Math.abs(imgH), 1);
  const scaleX = usableW / 2 / maxXWorld;
  const scaleY = usableH / 2 / maxYWorld;
  const scale = Math.max(0.25, Math.min(scaleX, scaleY));

  const cx = width / 2;
  const cy = (title ? height + 16 : height - 8) / 2;
  const lensHalfH = Math.min(92, Math.max(64, maxYWorld * scale + 24));

  const fLeftX = cx - absF * scale;
  const fRightX = cx + absF * scale;
  const objX = cx - safeD * scale;
  const objTopY = cy - objectHeight * scale;
  const imgX = cx + Math.max(-usableW / 2, Math.min(usableW / 2, di * scale));
  const imgTopY = cy - imgH * scale;
  const rayHitRightX = width - 34;

  const midRay = (x1: number, y1: number, x2: number, y2: number, color: string, key: string) => {
    const seg = trimEndpoint({ x: x1, y: y1 }, { x: x2, y: y2 }, 0, 0);
    const mx = (seg.start.x + seg.end.x) / 2;
    const my = (seg.start.y + seg.end.y) / 2;
    return (
      <g key={key}>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.8} />
        <line
          x1={mx - (x2 - x1) * 0.04}
          y1={my - (y2 - y1) * 0.04}
          x2={mx + (x2 - x1) * 0.04}
          y2={my + (y2 - y1) * 0.04}
          stroke={color}
          strokeWidth={1.8}
          markerEnd={`url(#${arrowId})`}
        />
      </g>
    );
  };

  // Lens head arrows: outward for converging, inward for diverging
  const dir = lensKind === 'converging' ? 1 : -1;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Ray optics bench"
      className={className}
      medium={medium}
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>

      {/* Principal optical axis */}
      <line x1={22} y1={cy} x2={width - 22} y2={cy} stroke={t.axis} strokeWidth={1.5} markerEnd={`url(#${arrowId})`} />

      {/* Lens vertical body & optical arrowheads */}
      {lensKind === 'converging' ? (
        <path
          d={`M ${cx} ${cy - lensHalfH} Q ${cx + 12} ${cy} ${cx} ${cy + lensHalfH} Q ${cx - 12} ${cy} ${cx} ${cy - lensHalfH} Z`}
          fill={t.primary}
          fillOpacity={0.08}
          stroke="none"
        />
      ) : null}
      <line x1={cx} y1={cy - lensHalfH} x2={cx} y2={cy + lensHalfH} stroke={t.primary} strokeWidth={2.8} />
      <polyline
        points={`${cx - 8},${cy - lensHalfH + 10 * dir} ${cx},${cy - lensHalfH} ${cx + 8},${cy - lensHalfH + 10 * dir}`}
        fill="none"
        stroke={t.primary}
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <polyline
        points={`${cx - 8},${cy + lensHalfH - 10 * dir} ${cx},${cy + lensHalfH} ${cx + 8},${cy + lensHalfH - 10 * dir}`}
        fill="none"
        stroke={t.primary}
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Focal points F, F' and optical center O */}
      {[
        { x: fLeftX, label: 'F' },
        { x: fRightX, label: "F'" },
      ].map((fp) => (
        <g key={fp.label}>
          <line x1={fp.x} y1={cy - 4} x2={fp.x} y2={cy + 4} stroke={t.axis} strokeWidth={1.8} />
          <circle cx={fp.x} cy={cy} r={3.2} fill={t.primary} />
          <SvgMathLabel
            x={fp.x}
            y={cy + 18}
            text={fp.label}
            fill={t.ink}
            fontSize={12}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.canvas}
          />
        </g>
      ))}
      <circle cx={cx} cy={cy} r={3} fill={t.axis} />
      <SvgMathLabel
        x={cx - 10}
        y={cy + 16}
        text="O"
        fill={t.muted}
        fontSize={11.5}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode}
        haloColor={t.canvas}
      />

      {/* Object AB */}
      <line
        x1={objX}
        y1={cy}
        x2={objX}
        y2={objTopY}
        stroke={t.secondary}
        strokeWidth={2.8}
        markerEnd={`url(#${arrowId})`}
      />
      <SvgMathLabel x={objX} y={cy + (objectHeight >= 0 ? 18 : -18)} text="A" fill={t.secondary} fontSize={12} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />
      <SvgMathLabel x={objX} y={objTopY + (objectHeight >= 0 ? -15 : 15)} text="B" fill={t.secondary} fontSize={12} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />

      {/* Principal rays with propagation arrows */}
      <g opacity={p}>
        {midRay(objX, objTopY, cx, objTopY, t.accent, 'ray1-in')}
        {!isAtFocus && !isVirtual ? (
          <>
            {midRay(cx, objTopY, imgX, imgTopY, t.accent, 'ray1-out')}
            {midRay(objX, objTopY, imgX, imgTopY, t.highlight, 'ray2-center')}
          </>
        ) : (
          <>
            {/* Virtual or diverging outgoing rays + dashed extensions */}
            <line
              x1={cx}
              y1={objTopY}
              x2={rayHitRightX}
              y2={objTopY + ((objTopY - cy) / Math.max(1, absF * scale)) * (rayHitRightX - cx) * (lensKind === 'converging' ? -1 : 1)}
              stroke={t.accent}
              strokeWidth={1.8}
              markerEnd={`url(#${arrowId})`}
            />
            {!isAtFocus ? (
              <>
                <line x1={cx} y1={objTopY} x2={imgX} y2={imgTopY} stroke={t.accent} strokeWidth={1.4} strokeDasharray="4 4" />
                <line x1={objX} y1={objTopY} x2={imgX} y2={imgTopY} stroke={t.highlight} strokeWidth={1.4} strokeDasharray="4 4" />
              </>
            ) : null}
          </>
        )}
      </g>

      {/* Image A'B' */}
      {!isAtFocus ? (
        <g opacity={p}>
          <line
            x1={imgX}
            y1={cy}
            x2={imgX}
            y2={imgTopY}
            stroke={t.primary}
            strokeWidth={2.8}
            strokeDasharray={isVirtual ? '5 4' : undefined}
            markerEnd={`url(#${arrowId})`}
          />
          <SvgMathLabel x={imgX} y={cy + (imgH >= 0 ? 18 : -18)} text="A'" fill={t.primary} fontSize={12} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />
          <SvgMathLabel x={imgX} y={imgTopY + (imgH >= 0 ? -15 : 15)} text="B'" fill={t.primary} fontSize={12} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />
        </g>
      ) : null}

      {/* Compact optical readout */}
      <text
        x={width - 18}
        y={height - 12}
        textAnchor="end"
        fill={t.muted}
        fontSize={11}
        fontFamily={t.fontMono}
      >
        {formatScientificText(`f = ${fmtNum(f, 0)} · d = ${fmtNum(safeD, 0)} · d' = ${isAtFocus ? '∞' : fmtNum(di, 1)}`)}
      </text>
    </SvgFrame>
  );
};

export interface ThermoStatePoint {
  readonly label: string;
  readonly volume: number;
  readonly pressure: number;
}

export interface ThermoCycleDiagramViewProps extends DomainVisualBaseProps {
  readonly states: readonly ThermoStatePoint[];
  readonly cycleLabel?: string;
}

/**
 * Pure SVG p-V thermodynamic cycle diagram.
 */
export const ThermoCycleDiagramView: FC<ThermoCycleDiagramViewProps> = ({
  states,
  cycleLabel,
  theme,
  tokens: tokenOverrides,
  progress,
  width = 520,
  height = 280,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, tokenOverrides);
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
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Thermodynamic cycle"
      className={className}
      medium={medium}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="context-stroke" />
        </marker>
      </defs>

      {vTicks.map((vt, i) => (
        <g key={`vt-${i}`}>
          <line x1={toX(vt)} y1={padT} x2={toX(vt)} y2={height - padB} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={toX(vt)} y={height - padB + 16} textAnchor="middle" fill={t.muted} fontSize={11} fontFamily={t.fontMono}>
            {fmtNum(vt, 1)}
          </text>
        </g>
      ))}
      {pTicks.map((pt, i) => (
        <g key={`pt-${i}`}>
          <line x1={padL} y1={toY(pt)} x2={width - padR} y2={toY(pt)} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={padL - 8} y={toY(pt) + 4} textAnchor="end" fill={t.muted} fontSize={11} fontFamily={t.fontMono}>
            {fmtNum(pt, 1)}
          </text>
        </g>
      ))}

      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 10} stroke={t.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={width - padR + 10} y2={height - padB} stroke={t.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <SvgMathLabel x={padL - 22} y={padT + 2} text="P" fill={t.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />
      <SvgMathLabel x={width - padR + 18} y={height - padB} text="V" fill={t.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />

      {pts ? (
        <polygon points={pts} fill={t.primary} fillOpacity={0.14} stroke={t.primary} strokeWidth={2.4} strokeLinejoin="round" opacity={p} />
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
                stroke={t.primary}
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
          fill={t.primary}
          fontSize={13.5}
          fontWeight={700}
          dominantBaseline="middle"
          latexMode={latexMode}
          haloColor={t.canvas}
        />
      ) : null}

      {mapped.map((m, idx) => (
        <g key={`ts-${idx}`}>
          <circle cx={m.x} cy={m.y} r={4.5} fill={t.accent} stroke={t.canvas} strokeWidth={1.6} />
          <SvgMathLabel
            x={m.x + (m.x >= centroid.x ? 10 : -10)}
            y={m.y + (m.y <= centroid.y ? -12 : 14)}
            text={m.s.label}
            textAnchor={m.x >= centroid.x ? 'start' : 'end'}
            dominantBaseline="middle"
            fill={t.ink}
            fontSize={12}
            fontWeight={700}
            latexMode={latexMode}
            haloColor={t.canvas}
          />
        </g>
      ))}
      {cycleLabel ? (
        <text x={width - padR} y={padT + 12} textAnchor="end" fill={t.muted} fontSize={12}>
          {cycleLabel}
        </text>
      ) : null}
    </SvgFrame>
  );
};

export * from './extra-visuals.js';
