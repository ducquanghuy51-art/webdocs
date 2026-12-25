import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTheme } from '../../theme.js';
import { SvgMathLabel } from '../../math-label.js';
import { formatScientificText, trimEndpoint } from '../../geometry-utils.js';
import { SvgFrame, fmtNum } from '../../svg-frame.js';
import type { RayOpticsBenchViewProps } from './types.js';

/**
 * Pure SVG thin-lens geometric ray optics diagram.
 */
export const RayOpticsBenchView: FC<RayOpticsBenchViewProps> = ({
  focalLength,
  objectDistance,
  objectHeight,
  lensKind = 'converging',
  theme,
  edition,
  progress,
  width = 560,
  height = 280,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTheme({ theme, edition, medium });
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
      theme={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Ray optics bench"
      className={className}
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
      <line x1={22} y1={cy} x2={width - 22} y2={cy} stroke={t.colors.axis} strokeWidth={1.5} markerEnd={`url(#${arrowId})`} />

      {/* Lens vertical body & optical arrowheads */}
      {lensKind === 'converging' ? (
        <path
          d={`M ${cx} ${cy - lensHalfH} Q ${cx + 12} ${cy} ${cx} ${cy + lensHalfH} Q ${cx - 12} ${cy} ${cx} ${cy - lensHalfH} Z`}
          fill={t.colors.accent}
          fillOpacity={0.08}
          stroke="none"
        />
      ) : null}
      <line x1={cx} y1={cy - lensHalfH} x2={cx} y2={cy + lensHalfH} stroke={t.colors.accent} strokeWidth={2.8} />
      <polyline
        points={`${cx - 8},${cy - lensHalfH + 10 * dir} ${cx},${cy - lensHalfH} ${cx + 8},${cy - lensHalfH + 10 * dir}`}
        fill="none"
        stroke={t.colors.accent}
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <polyline
        points={`${cx - 8},${cy + lensHalfH - 10 * dir} ${cx},${cy + lensHalfH} ${cx + 8},${cy + lensHalfH - 10 * dir}`}
        fill="none"
        stroke={t.colors.accent}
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
          <line x1={fp.x} y1={cy - 4} x2={fp.x} y2={cy + 4} stroke={t.colors.axis} strokeWidth={1.8} />
          <circle cx={fp.x} cy={cy} r={3.2} fill={t.colors.accent} />
          <SvgMathLabel
            x={fp.x}
            y={cy + 18}
            text={fp.label}
            fill={t.colors.textPrimary}
            fontSize={12}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.colors.background}
          />
        </g>
      ))}
      <circle cx={cx} cy={cy} r={3} fill={t.colors.axis} />
      <SvgMathLabel
        x={cx - 10}
        y={cy + 16}
        text="O"
        fill={t.colors.textSecondary}
        fontSize={11.5}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode}
        haloColor={t.colors.background}
      />

      {/* Object AB */}
      <line
        x1={objX}
        y1={cy}
        x2={objX}
        y2={objTopY}
        stroke={t.colors.secondary}
        strokeWidth={2.8}
        markerEnd={`url(#${arrowId})`}
      />
      <SvgMathLabel x={objX} y={cy + (objectHeight >= 0 ? 18 : -18)} text="A" fill={t.colors.secondary} fontSize={12} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />
      <SvgMathLabel x={objX} y={objTopY + (objectHeight >= 0 ? -15 : 15)} text="B" fill={t.colors.secondary} fontSize={12} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />

      {/* Principal rays with propagation arrows */}
      <g opacity={p}>
        {midRay(objX, objTopY, cx, objTopY, t.colors.highlight, 'ray1-in')}
        {!isAtFocus && !isVirtual ? (
          <>
            {midRay(cx, objTopY, imgX, imgTopY, t.colors.highlight, 'ray1-out')}
            {midRay(objX, objTopY, imgX, imgTopY, t.colors.tones.danger.ink, 'ray2-center')}
          </>
        ) : (
          <>
            {/* Virtual or diverging outgoing rays + dashed extensions */}
            <line
              x1={cx}
              y1={objTopY}
              x2={rayHitRightX}
              y2={objTopY + ((objTopY - cy) / Math.max(1, absF * scale)) * (rayHitRightX - cx) * (lensKind === 'converging' ? -1 : 1)}
              stroke={t.colors.highlight}
              strokeWidth={1.8}
              markerEnd={`url(#${arrowId})`}
            />
            {!isAtFocus ? (
              <>
                <line x1={cx} y1={objTopY} x2={imgX} y2={imgTopY} stroke={t.colors.highlight} strokeWidth={1.4} strokeDasharray="4 4" />
                <line x1={objX} y1={objTopY} x2={imgX} y2={imgTopY} stroke={t.colors.tones.danger.ink} strokeWidth={1.4} strokeDasharray="4 4" />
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
            stroke={t.colors.accent}
            strokeWidth={2.8}
            strokeDasharray={isVirtual ? '5 4' : undefined}
            markerEnd={`url(#${arrowId})`}
          />
          <SvgMathLabel x={imgX} y={cy + (imgH >= 0 ? 18 : -18)} text="A'" fill={t.colors.accent} fontSize={12} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />
          <SvgMathLabel x={imgX} y={imgTopY + (imgH >= 0 ? -15 : 15)} text="B'" fill={t.colors.accent} fontSize={12} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.colors.background} />
        </g>
      ) : null}

      {/* Compact optical readout */}
      <text
        x={width - 18}
        y={height - 12}
        textAnchor="end"
        fill={t.colors.textSecondary}
        fontSize={11}
        fontFamily={t.fonts.mono}
      >
        {formatScientificText(`f = ${fmtNum(f, 0)} · d = ${fmtNum(safeD, 0)} · d' = ${isAtFocus ? '∞' : fmtNum(di, 1)}`)}
      </text>
    </SvgFrame>
  );
};
