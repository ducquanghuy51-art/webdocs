import type { FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { fitBoundsToViewport, trimEndpoint } from '../../geometry-utils.js';
import { SvgFrame } from '../../svg-frame.js';
import type { GeometryCanvasViewProps } from './types.js';

/**
 * Pure SVG Euclidean geometry canvas for points, segments, circles, and polygons.
 */
export const GeometryCanvasView: FC<GeometryCanvasViewProps> = ({
  points,
  segments = [],
  circles = [],
  polygons = [],
  theme,
  edition,
  progress,
  width = 480,
  height = 320,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
  const p = clampProgress(progress);

  const worldPts: { x: number; y: number }[] = points.map((pt) => ({ x: pt.x, y: pt.y }));
  for (const c of circles) {
    worldPts.push(
      { x: c.cx - c.r, y: c.cy },
      { x: c.cx + c.r, y: c.cy },
      { x: c.cx, y: c.cy - c.r },
      { x: c.cx, y: c.cy + c.r },
    );
  }

  const fit = fitBoundsToViewport(
    worldPts,
    {
      x: 24,
      y: title ? 48 : 20,
      width: width - 48,
      height: height - (title ? 68 : 40),
    },
    0.16,
    true,
  );

  const mappedById = new Map(
    points.map((pt) => [pt.id, { ...pt, svg: fit.toSvg({ x: pt.x, y: pt.y }) }]),
  );
  const mappedPoints = Array.from(mappedById.values());
  const centroid =
    mappedPoints.length > 0
      ? {
          x: mappedPoints.reduce((s, pt) => s + pt.svg.x, 0) / mappedPoints.length,
          y: mappedPoints.reduce((s, pt) => s + pt.svg.y, 0) / mappedPoints.length,
        }
      : { x: width / 2, y: height / 2 };

  return (
    <SvgFrame
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Geometry canvas"
      className={className}
    >
      {polygons.map((poly, idx) => {
        const coords = poly.points
          .map((id) => mappedById.get(id))
          .filter((pt): pt is NonNullable<typeof pt> => Boolean(pt))
          .map((pt) => `${pt.svg.x.toFixed(1)},${pt.svg.y.toFixed(1)}`)
          .join(' ');
        return coords ? (
          <polygon
            key={`gpoly-${idx}`}
            points={coords}
            fill={poly.fill ?? t.colors.accent}
            fillOpacity={0.14}
            stroke={t.colors.accent}
            strokeWidth={2}
            strokeLinejoin="round"
            opacity={p}
          />
        ) : null;
      })}
      {circles.map((c, idx) => {
        const center = fit.toSvg({ x: c.cx, y: c.cy });
        return (
          <circle
            key={`gcir-${idx}`}
            cx={center.x}
            cy={center.y}
            r={Math.max(0, c.r * fit.scale * p)}
            fill="none"
            stroke={t.colors.secondary}
            strokeWidth={2}
          />
        );
      })}
      {segments.map((seg, idx) => {
        const a = mappedById.get(seg.from);
        const b = mappedById.get(seg.to);
        if (!a || !b) return null;
        const trimmed = trimEndpoint(a.svg, b.svg, 4.5, 4.5);
        return (
          <line
            key={`gseg-${idx}`}
            x1={trimmed.start.x}
            y1={trimmed.start.y}
            x2={trimmed.start.x + (trimmed.end.x - trimmed.start.x) * p}
            y2={trimmed.start.y + (trimmed.end.y - trimmed.start.y) * p}
            stroke={t.colors.axis}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeDasharray={seg.dashed ? '6 4' : undefined}
          />
        );
      })}
      {mappedPoints.map((pt) => {
        const dx = pt.svg.x - centroid.x;
        const dy = pt.svg.y - centroid.y;
        const dist = Math.hypot(dx, dy);
        const nx = dist > 1e-3 ? dx / dist : 0;
        const ny = dist > 1e-3 ? dy / dist : -1;
        const lx = pt.svg.x + nx * 18;
        const ly = pt.svg.y + ny * 18;
        return (
          <g key={`gpt-${pt.id}`}>
            <circle
              cx={pt.svg.x}
              cy={pt.svg.y}
              r={4.5}
              fill={t.colors.accent}
              stroke={t.colors.background}
              strokeWidth={2}
            />
            <SvgMathLabel
              x={lx}
              y={ly}
              text={pt.label ?? pt.id}
              fill={t.colors.textPrimary}
              fontSize={13}
              fontWeight={700}
              dominantBaseline="middle"
              latexMode={latexMode}
              haloColor={t.colors.background}
            />
          </g>
        );
      })}
    </SvgFrame>
  );
};
