import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { SvgFrame } from '../../svg-frame.js';
import type { ForceVectorViewProps } from './types.js';

/**
 * Pure SVG free-body force vector diagram with optional resultant vector.
 */
export const ForceVectorView: FC<ForceVectorViewProps> = ({
  vectors,
  bodyLabel = 'm',
  showResultant = true,
  theme,
  edition,
  progress,
  width = 460,
  height = 320,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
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
  const palette = t.colors.series;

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
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Force vector diagram"
      className={className}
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

      <line x1={32} y1={cy} x2={width - 32} y2={cy} stroke={t.colors.grid} strokeDasharray="4 4" strokeWidth={1} />
      <line x1={cx} y1={title ? 46 : 24} x2={cx} y2={height - 24} stroke={t.colors.grid} strokeDasharray="4 4" strokeWidth={1} />

      {/* Parallelogram construction lines for 2 vectors */}
      {showResultant && vecEndpoints.length === 2 && resMag > 1e-4 && p > 0.25 ? (
        <g stroke={t.colors.textSecondary} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.75 * p}>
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
        fill={t.colors.surface}
        stroke={t.colors.axis}
        strokeWidth={2}
      />
      <SvgMathLabel
        x={cx}
        y={cy}
        text={bodyLabel}
        fill={t.colors.textPrimary}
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
                haloColor={t.colors.background}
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
            stroke={t.colors.tones.danger.ink}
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
            fill={t.colors.tones.danger.ink}
            fontSize={13}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.colors.background}
          />
        </g>
      ) : null}
    </SvgFrame>
  );
};
