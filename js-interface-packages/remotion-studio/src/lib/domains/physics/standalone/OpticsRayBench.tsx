import React, {useContext} from 'react';
import {useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface OpticsRayBenchProps {
  lensType?: 'converging' | 'diverging';
  /** Magnitude of focal length f in arbitrary optical units (default 2.0) */
  focalLength?: number;
  /** Object distance d > 0 from lens on left side; static or function of time t */
  objectDistance?: number | ((t: number) => number);
  /** Object height AB (default 1.3) */
  objectHeight?: number;
  objectLabels?: [string, string];
  imageLabels?: [string, string];
  showRays?: boolean;
  showFocalLabels?: boolean;
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  pixelsPerUnit?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const OpticsRayBench: React.FC<OpticsRayBenchProps> = ({
  lensType = 'converging',
  focalLength = 2.0,
  objectDistance = 3.2,
  objectHeight = 1.35,
  objectLabels = ['A', 'B'],
  imageLabels = ["A'", "B'"],
  showRays = true,
  showFocalLabels = true,
  halo = true,
  delayFrames = 0,
  width = 1040,
  height = 600,
  pixelsPerUnit = 92,
  ariaLabel = 'Thin lens geometric ray optics bench',
  style,
}) => {
  const theme = useVideoTheme();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const timeScale = stageCtx ? stageCtx.timeScale : 1;
  const t = (Math.max(0, frame - delayFrames) / fps) * timeScale;

  const fMag = Math.max(0.4, Math.abs(focalLength));
  const fSigned = lensType === 'converging' ? fMag : -fMag;
  const dRaw = typeof objectDistance === 'function' ? objectDistance(t) : objectDistance;
  const d = Math.max(0.35, dRaw);
  const h = objectHeight;

  const ox = width * 0.5;
  const oy = height * 0.54;
  const toX = (ux: number) => ox + ux * pixelsPerUnit;
  const toY = (uy: number) => oy - uy * pixelsPerUnit;

  // Object at (-d, h)
  const objA = {x: -d, y: 0};
  const objB = {x: -d, y: h};

  // Thin lens equation 1/d + 1/d' = 1/f
  const denom = d - fSigned;
  const isAtFocus = Math.abs(denom) < 0.06;
  const dPrime = isAtFocus ? (denom >= 0 ? 40 : -40) : (d * fSigned) / denom;
  const hPrime = (-dPrime / d) * h;
  const isVirtualImage = dPrime < 0;

  // Focal coordinates along axis: for converging F on left (-f), F' on right (+f); for diverging reversed
  const fLeftX = -fMag;
  const fRightX = fMag;

  const lensHalfH = height * 0.36;
  const minDomainX = -(ox - 30) / pixelsPerUnit;
  const maxDomainX = (width - ox - 30) / pixelsPerUnit;

  // Compute exit lines on right of lens for rays exiting (0, yHit) with direction towards/away from image B'
  const ray1Exit = {
    x1: 0,
    y1: h,
    x2: maxDomainX,
    y2:
      lensType === 'converging'
        ? h + ((-h) / fMag) * maxDomainX
        : h + (h / fMag) * maxDomainX,
  };
  const ray2Slope = -h / d;
  const ray2Exit = {
    x1: 0,
    y1: 0,
    x2: maxDomainX,
    y2: ray2Slope * maxDomainX,
  };

  // Ray 3: passes through focal point F (at -f for converging, aimed at +f for diverging) -> exits parallel at y = hPrime!
  const ray3HitY = !isAtFocus ? hPrime : lensType === 'converging' ? -h : h * (fMag / (d + fMag));
  const clampedRay3HitY = Math.max(-lensHalfH / pixelsPerUnit, Math.min(lensHalfH / pixelsPerUnit, ray3HitY));

  const renderMidArrow = (x1: number, y1: number, x2: number, y2: number, color: string) => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const ang = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    return (
      <polygon
        points="8,0 -6,-4.5 -6,4.5"
        fill={color}
        transform={`translate(${mx.toFixed(1)}, ${my.toFixed(1)}) rotate(${ang.toFixed(1)})`}
      />
    );
  };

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
      {/* Principal optical axis Delta */}
      <line
        x1={28}
        y1={oy}
        x2={width - 28}
        y2={oy}
        stroke={theme.colors.axis}
        strokeWidth={2.2}
      />
      <polygon
        points={`${width - 18},${oy} ${width - 30},${oy - 6} ${width - 30},${oy + 6}`}
        fill={theme.colors.axis}
      />
      <SvgLatex
        latex="\Delta"
        x={width - 34}
        y={oy + 24}
        fontSize={21}
        color={theme.colors.textSecondary}
      />

      {/* Thin lens schematic line with outward (converging) or inward (diverging) arrowheads */}
      <line
        x1={ox}
        y1={oy - lensHalfH}
        x2={ox}
        y2={oy + lensHalfH}
        stroke={theme.colors.accent}
        strokeWidth={4}
      />
      {lensType === 'converging' ? (
        <>
          <polyline
            points={`${ox - 11},${oy - lensHalfH + 16} ${ox},${oy - lensHalfH} ${ox + 11},${oy - lensHalfH + 16}`}
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <polyline
            points={`${ox - 11},${oy + lensHalfH - 16} ${ox},${oy + lensHalfH} ${ox + 11},${oy + lensHalfH - 16}`}
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <polyline
            points={`${ox - 12},${oy - lensHalfH - 10} ${ox},${oy - lensHalfH + 6} ${ox + 12},${oy - lensHalfH - 10}`}
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <polyline
            points={`${ox - 12},${oy + lensHalfH + 10} ${ox},${oy + lensHalfH - 6} ${ox + 12},${oy + lensHalfH + 10}`}
            fill="none"
            stroke={theme.colors.accent}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
        </>
      )}

      {/* Optical center O and Focal points F, F' */}
      <circle cx={ox} cy={oy} r={4.5} fill={theme.colors.textPrimary} />
      <SvgLatex latex="O" x={ox + 14} y={oy + 22} fontSize={20} color={theme.colors.textSecondary} halo={halo} />

      <circle cx={toX(fLeftX)} cy={oy} r={4.5} fill={theme.colors.accent} />
      <circle cx={toX(fRightX)} cy={oy} r={4.5} fill={theme.colors.accent} />
      {showFocalLabels && (
        <>
          <SvgLatex
            latex={lensType === 'converging' ? 'F' : "F'"}
            x={toX(fLeftX)}
            y={oy + 24}
            fontSize={20}
            color={theme.colors.accent}
            halo={halo}
          />
          <SvgLatex
            latex={lensType === 'converging' ? "F'" : 'F'}
            x={toX(fRightX)}
            y={oy + 24}
            fontSize={20}
            color={theme.colors.accent}
            halo={halo}
          />
        </>
      )}

      {/* Three principal light rays */}
      {showRays && (
        <g>
          {/* Ray 1: Parallel to axis -> through F' (converging) or diverging from F' (diverging) */}
          <line
            x1={toX(objB.x)}
            y1={toY(objB.y)}
            x2={ox}
            y2={toY(h)}
            stroke={theme.colors.tones.warning.ink}
            strokeWidth={2.5}
          />
          {renderMidArrow(toX(objB.x), toY(objB.y), ox, toY(h), theme.colors.tones.warning.ink)}
          <line
            x1={ox}
            y1={toY(ray1Exit.y1)}
            x2={toX(ray1Exit.x2)}
            y2={toY(ray1Exit.y2)}
            stroke={theme.colors.tones.warning.ink}
            strokeWidth={2.5}
          />
          {renderMidArrow(ox, toY(ray1Exit.y1), toX(maxDomainX * 0.6), toY(h + (lensType === 'converging' ? (-h / fMag) * maxDomainX * 0.6 : (h / fMag) * maxDomainX * 0.6)), theme.colors.tones.warning.ink)}

          {/* Ray 2: Through optical center O undeviated */}
          <line
            x1={toX(objB.x)}
            y1={toY(objB.y)}
            x2={toX(ray2Exit.x2)}
            y2={toY(ray2Exit.y2)}
            stroke={theme.colors.tones.success.ink}
            strokeWidth={2.5}
          />
          {renderMidArrow(toX(objB.x), toY(objB.y), ox, oy, theme.colors.tones.success.ink)}

          {/* Ray 3: Through F (converging) or aimed at F (diverging) -> exits parallel */}
          {Math.abs(clampedRay3HitY) <= lensHalfH / pixelsPerUnit && !isAtFocus && (
            <>
              <line
                x1={toX(objB.x)}
                y1={toY(objB.y)}
                x2={ox}
                y2={toY(clampedRay3HitY)}
                stroke={theme.colors.series[1] ?? theme.colors.accent}
                strokeWidth={2.3}
              />
              <line
                x1={ox}
                y1={toY(clampedRay3HitY)}
                x2={toX(maxDomainX)}
                y2={toY(clampedRay3HitY)}
                stroke={theme.colors.series[1] ?? theme.colors.accent}
                strokeWidth={2.3}
              />
            </>
          )}

          {/* Virtual backward dashed extensions when virtual image forms (d' < 0) */}
          {!isAtFocus && isVirtualImage && dPrime > minDomainX * 1.4 && (
            <g opacity={0.78}>
              <line
                x1={ox}
                y1={toY(h)}
                x2={toX(dPrime)}
                y2={toY(hPrime)}
                stroke={theme.colors.tones.warning.ink}
                strokeWidth={2}
                strokeDasharray="6 5"
              />
              <line
                x1={ox}
                y1={oy}
                x2={toX(dPrime)}
                y2={toY(hPrime)}
                stroke={theme.colors.tones.success.ink}
                strokeWidth={2}
                strokeDasharray="6 5"
              />
              {Math.abs(clampedRay3HitY) <= lensHalfH / pixelsPerUnit && (
                <line
                  x1={ox}
                  y1={toY(clampedRay3HitY)}
                  x2={toX(dPrime)}
                  y2={toY(hPrime)}
                  stroke={theme.colors.series[1] ?? theme.colors.accent}
                  strokeWidth={2}
                  strokeDasharray="6 5"
                />
              )}
            </g>
          )}
        </g>
      )}

      {/* Object AB */}
      <g>
        <line
          x1={toX(objA.x)}
          y1={oy}
          x2={toX(objB.x)}
          y2={toY(objB.y)}
          stroke={theme.colors.textPrimary}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <polygon
          points={`${toX(objB.x)},${toY(objB.y) - 6} ${toX(objB.x) - 7},${toY(objB.y) + 9} ${toX(objB.x) + 7},${toY(objB.y) + 9}`}
          fill={theme.colors.textPrimary}
        />
        <SvgLatex
          latex={objectLabels[0]}
          x={toX(objA.x)}
          y={oy + 24}
          fontSize={21}
          color={theme.colors.textPrimary}
          halo={halo}
        />
        <SvgLatex
          latex={objectLabels[1]}
          x={toX(objB.x)}
          y={toY(objB.y) - 24}
          fontSize={21}
          color={theme.colors.textPrimary}
          halo={halo}
        />
      </g>

      {/* Formed image A'B' (solid if real, dashed if virtual) */}
      {!isAtFocus && dPrime >= minDomainX * 1.1 && dPrime <= maxDomainX * 1.1 && (
        <g>
          <line
            x1={toX(dPrime)}
            y1={oy}
            x2={toX(dPrime)}
            y2={toY(hPrime)}
            stroke={theme.colors.tones.danger.ink}
            strokeWidth={4.5}
            strokeDasharray={isVirtualImage ? '7 5' : undefined}
            strokeLinecap="round"
          />
          {hPrime >= 0 ? (
            <polygon
              points={`${toX(dPrime)},${toY(hPrime) - 6} ${toX(dPrime) - 7},${toY(hPrime) + 9} ${toX(dPrime) + 7},${toY(hPrime) + 9}`}
              fill={theme.colors.tones.danger.ink}
            />
          ) : (
            <polygon
              points={`${toX(dPrime)},${toY(hPrime) + 6} ${toX(dPrime) - 7},${toY(hPrime) - 9} ${toX(dPrime) + 7},${toY(hPrime) - 9}`}
              fill={theme.colors.tones.danger.ink}
            />
          )}
          <SvgLatex
            latex={imageLabels[0]}
            x={toX(dPrime)}
            y={oy + (hPrime >= 0 ? 24 : -22)}
            fontSize={21}
            color={theme.colors.tones.danger.ink}
            halo={halo}
          />
          <SvgLatex
            latex={imageLabels[1]}
            x={toX(dPrime)}
            y={toY(hPrime) + (hPrime >= 0 ? -24 : 26)}
            fontSize={21}
            color={theme.colors.tones.danger.ink}
            halo={halo}
          />
        </g>
      )}
    </svg>
  );
};
