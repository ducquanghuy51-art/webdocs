var e=`import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {
  type MotionTimingProps,
  SvgLatex,
  toRgba,
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  type GeoCircleInput,
  type GeoPointInput,
  normalizeGeoPoint,
  useGeometryCanvas,
} from './GeometryContext';

export type GeoSectorVariant = 'sector' | 'segment' | 'annulus';

export interface GeoSectorProps extends MotionTimingProps {
  /** Center of the sector in math coordinates. */
  center?: GeoPointInput;
  /** Outer radius in math units. */
  radius?: number;
  /** Inner radius in math units (used when \`variant === 'annulus'\`). */
  innerRadius?: number;
  /** Optional \`fastgeo\` sector/circle entity (\`createSector\`). */
  sector?: GeoCircleInput;
  /** Visual shape mode: \`'sector'\` (quạt), \`'segment'\` (viên phân), \`'annulus'\` (vành khăn). */
  variant?: GeoSectorVariant;
  /** Start angle in degrees (counter-clockwise from +X). */
  startAngleDeg?: number;
  /** End angle in degrees (counter-clockwise from +X). */
  endAngleDeg?: number;
  /** Start angle in radians (overrides \`startAngleDeg\`). */
  startAngleRad?: number;
  /** End angle in radians (overrides \`endAngleDeg\`). */
  endAngleRad?: number;
  fill?: string;
  fillOpacity?: number;
  stroke?: string;
  strokeWidth?: number;
  /** Optional LaTeX label placed inside the region. */
  label?: string;
}

export const GeoSector: React.FC<GeoSectorProps> = ({
  center,
  radius,
  innerRadius = 0.5,
  sector,
  variant = 'sector',
  startAngleDeg = 0,
  endAngleDeg = 90,
  startAngleRad,
  endAngleRad,
  fill,
  fillOpacity = 0.28,
  stroke,
  strokeWidth = 2.5,
  label,
  delayFrames = 0,
  durationFrames = 30,
}) => {
  const theme = useVideoTheme();
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedFill = fill ?? resolvedStroke;
  const frame = useSafeFrame();
  const {pxPerUnit, toSvgX, toSvgY} = useGeometryCanvas();

  const resolvedCenter = center ?? sector?.center ?? [0, 0];
  const resolvedRadius = radius ?? sector?.radius ?? 1;
  const [cxMath, cyMath] = normalizeGeoPoint(resolvedCenter);
  const cx = toSvgX(cxMath);
  const cy = toSvgY(cyMath);
  const rOuter = Math.max(2, resolvedRadius * pxPerUnit);
  const rInner = Math.max(0, Math.min(rOuter - 2, innerRadius * pxPerUnit));

  const effStartRad = startAngleRad ?? sector?.startAngle;
  const effEndRad = endAngleRad ?? sector?.endAngle;
  const resolvedStartDeg =
    effStartRad !== undefined ? (effStartRad * 180) / Math.PI : startAngleDeg;
  const resolvedEndDeg =
    effEndRad !== undefined ? (effEndRad * 180) / Math.PI : endAngleDeg;

  const localFrame = frame - delayFrames;
  const progress =
    durationFrames > 0
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : localFrame >= 0
        ? 1
        : 0;

  const currentEndDeg =
    resolvedStartDeg + (resolvedEndDeg - resolvedStartDeg) * progress;

  const {pathD, labelPos} = useMemo(() => {
    const steps = 64;
    const outerPts: Array<{x: number; y: number}> = [];
    for (let i = 0; i <= steps; i++) {
      const deg =
        resolvedStartDeg + ((currentEndDeg - resolvedStartDeg) * i) / steps;
      const rad = (deg * Math.PI) / 180;
      outerPts.push({
        x: cx + rOuter * Math.cos(rad),
        y: cy - rOuter * Math.sin(rad),
      });
    }

    let d = '';
    if (variant === 'annulus' && rInner > 0) {
      const innerPts: Array<{x: number; y: number}> = [];
      for (let i = steps; i >= 0; i--) {
        const deg =
          resolvedStartDeg + ((currentEndDeg - resolvedStartDeg) * i) / steps;
        const rad = (deg * Math.PI) / 180;
        innerPts.push({
          x: cx + rInner * Math.cos(rad),
          y: cy - rInner * Math.sin(rad),
        });
      }
      const outerCmd = outerPts
        .map(
          (p, idx) =>
            \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`,
        )
        .join(' ');
      const innerCmd = innerPts
        .map((p) => \`L \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)
        .join(' ');
      d = \`\${outerCmd} \${innerCmd} Z\`;
    } else if (variant === 'segment') {
      d =
        outerPts
          .map(
            (p, idx) =>
              \`\${idx === 0 ? 'M' : 'L'} \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`,
          )
          .join(' ') + ' Z';
    } else {
      const arcCmd = outerPts
        .map((p) => \`L \${p.x.toFixed(2)} \${p.y.toFixed(2)}\`)
        .join(' ');
      d = \`M \${cx.toFixed(2)} \${cy.toFixed(2)} \${arcCmd} Z\`;
    }

    const midRad = (((resolvedStartDeg + resolvedEndDeg) / 2) * Math.PI) / 180;
    const labelRadius =
      variant === 'annulus'
        ? (rOuter + rInner) / 2
        : variant === 'segment'
          ? rOuter * 0.72
          : rOuter * 0.56;

    return {
      pathD: d,
      labelPos: {
        x: cx + labelRadius * Math.cos(midRad),
        y: cy - labelRadius * Math.sin(midRad),
      },
    };
  }, [
    cx,
    cy,
    rOuter,
    rInner,
    variant,
    resolvedStartDeg,
    resolvedEndDeg,
    currentEndDeg,
  ]);

  if (progress <= 0.002) {
    return null;
  }

  return (
    <g>
      <path
        d={pathD}
        fill={toRgba(resolvedFill, fillOpacity * progress)}
        stroke={resolvedStroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {label && progress > 0.7 && (
        <SvgLatex
          latex={label}
          x={labelPos.x}
          y={labelPos.y}
          fontSize={22}
          color={theme.colors.textPrimary}
          opacity={Math.min(1, (progress - 0.7) * 3.33)}
        />
      )}
    </g>
  );
};
`;export{e as default};