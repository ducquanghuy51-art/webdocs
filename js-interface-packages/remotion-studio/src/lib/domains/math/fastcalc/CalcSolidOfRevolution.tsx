import React, {useMemo} from 'react';
import {
  interpolate} from 'remotion';
import {
  MotionTimingProps,
  Point2D,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {useCoordinateSystem} from '../contexts/CoordinateContext';
import {normalizeScalarFn, ScalarFnInput} from '../contexts/fastcalcTypes';

export interface CalcSolidOfRevolutionProps extends MotionTimingProps {
  fn: ScalarFnInput;
  lowerFn?: ScalarFnInput;
  fromX: number;
  toX: number;
  samples?: number;
  ringCount?: number;
  ellipseAspect?: number;
  sliceAtX?: number | ((progress: number) => number);
  sliceThickness?: number;
  sliceLabel?: string;
  showMirrorCurve?: boolean;
  fill?: string;
  stroke?: string;
  sliceColor?: string;
}

export const CalcSolidOfRevolution: React.FC<CalcSolidOfRevolutionProps> = ({
  fn,
  lowerFn,
  fromX,
  toX,
  samples = 64,
  ringCount = 5,
  ellipseAspect = 0.28,
  sliceAtX,
  sliceThickness,
  sliceLabel = 'R = f(x)',
  showMirrorCurve = true,
  fill,
  stroke,
  sliceColor,
  delayFrames = 0,
  durationFrames = 48,
}) => {
  const theme = useVideoTheme();
  const resolvedFill = fill ?? theme.colors.accentSoft;
  const resolvedStroke = stroke ?? theme.colors.accent;
  const resolvedSlice = sliceColor ?? theme.colors.tones.warning.ink;
  const frame = useSafeFrame();
  const {viewBoxHeight, toSvgX, toSvgY} = useCoordinateSystem();
  const clipId = useSvgId('solid-rev-clip');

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

  const minX = Math.min(fromX, toX);
  const maxX = Math.max(fromX, toX);
  const spanX = Math.max(1e-6, maxX - minX);
  const resolvedFn = useMemo(() => normalizeScalarFn(fn), [fn]);
  const resolvedLowerFn = useMemo(
    () => (lowerFn ? normalizeScalarFn(lowerFn) : undefined),
    [lowerFn]
  );

  const {envelopePath, mirrorPath, upperPath, rings} = useMemo(() => {
    const count = Math.max(16, samples);
    const upperPts: Point2D[] = [];
    const lowerMirrorPts: Point2D[] = [];
    const innerTopPts: Point2D[] = [];
    const innerBotPts: Point2D[] = [];

    for (let i = 0; i <= count; i++) {
      const x = minX + (spanX * i) / count;
      const y1 = Math.abs(resolvedFn(x));
      const y2 = resolvedLowerFn ? Math.abs(resolvedLowerFn(x)) : 0;
      const rOut = Math.max(y1, y2);
      const rIn = resolvedLowerFn ? Math.min(y1, y2) : 0;
      if (!Number.isFinite(rOut) || !Number.isFinite(rIn)) {
        continue;
      }
      const sx = toSvgX(x);
      upperPts.push({x: sx, y: toSvgY(rOut)});
      lowerMirrorPts.push({x: sx, y: toSvgY(-rOut)});
      if (resolvedLowerFn) {
        innerTopPts.push({x: sx, y: toSvgY(rIn)});
        innerBotPts.push({x: sx, y: toSvgY(-rIn)});
      }
    }

    const toLine = (pts: Point2D[]) =>
      pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ');

    let envPath = '';
    if (upperPts.length >= 2) {
      envPath = `${toLine(upperPts)} ${[...lowerMirrorPts]
        .reverse()
        .map((p) => `L ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
        .join(' ')} Z`;
    }

    const rCount = Math.max(2, ringCount);
    const ringItems = Array.from({length: rCount}).map((_, idx) => {
      const t = rCount === 1 ? 0.5 : idx / (rCount - 1);
      const x = minX + spanX * t;
      const y1 = Math.abs(resolvedFn(x));
      const y2 = resolvedLowerFn ? Math.abs(resolvedLowerFn(x)) : 0;
      const rOut = Math.max(y1, y2);
      const rIn = resolvedLowerFn ? Math.min(y1, y2) : 0;
      const cx = toSvgX(x);
      const cy = toSvgY(0);
      const ryOut = Math.abs(toSvgY(rOut) - cy);
      const rxOut = ryOut * ellipseAspect;
      const ryIn = Math.abs(toSvgY(rIn) - cy);
      const rxIn = ryIn * ellipseAspect;
      return {
        x,
        cx,
        cy,
        rxOut,
        ryOut,
        rxIn,
        ryIn,
        isEndpoint: idx === 0 || idx === rCount - 1,
      };
    });

    return {
      envelopePath: envPath,
      upperPath: toLine(upperPts),
      mirrorPath: toLine(lowerMirrorPts),
      rings: ringItems,
    };
  }, [resolvedFn, resolvedLowerFn, minX, spanX, samples, ringCount, ellipseAspect, toSvgX, toSvgY]);

  if (progress <= 0.01) {
    return null;
  }

  const svgFromX = toSvgX(minX);
  const svgToX = toSvgX(maxX);
  const clipLeft = Math.min(svgFromX, svgToX) - 60;
  const clipSpan = Math.abs(svgToX - svgFromX) + 120;

  const renderEllipseHalves = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    keyPrefix: string,
    strokeColor: string,
    width: number,
    solidBack = false
  ) => {
    if (ry < 1) {
      return null;
    }
    const safeRx = Math.max(1.5, rx);
    const backD = `M ${cx.toFixed(2)} ${(cy - ry).toFixed(2)} A ${safeRx.toFixed(2)} ${ry.toFixed(2)} 0 0 0 ${cx.toFixed(2)} ${(cy + ry).toFixed(2)}`;
    const frontD = `M ${cx.toFixed(2)} ${(cy - ry).toFixed(2)} A ${safeRx.toFixed(2)} ${ry.toFixed(2)} 0 0 1 ${cx.toFixed(2)} ${(cy + ry).toFixed(2)}`;
    return (
      <g key={keyPrefix}>
        <path
          d={backD}
          fill="none"
          stroke={strokeColor}
          strokeWidth={width}
          strokeDasharray={solidBack ? undefined : '6 5'}
          strokeOpacity={solidBack ? 0.85 : 0.6}
        />
        <path
          d={frontD}
          fill="none"
          stroke={strokeColor}
          strokeWidth={width}
          strokeOpacity={0.95}
        />
      </g>
    );
  };

  // Optional active disk/washer slice
  const renderSlice = () => {
    if (sliceAtX === undefined) {
      return null;
    }
    const rawSx = typeof sliceAtX === 'function' ? sliceAtX(progress) : sliceAtX;
    const sx = Math.max(minX, Math.min(maxX, rawSx));
    const y1 = Math.abs(resolvedFn(sx));
    const y2 = resolvedLowerFn ? Math.abs(resolvedLowerFn(sx)) : 0;
    const rOut = Math.max(y1, y2);
    const rIn = resolvedLowerFn ? Math.min(y1, y2) : 0;
    if (!Number.isFinite(rOut)) {
      return null;
    }

    const cx = toSvgX(sx);
    const cy = toSvgY(0);
    const topY = toSvgY(rOut);
    const ryOut = Math.abs(topY - cy);
    const rxOut = Math.max(2, ryOut * ellipseAspect);
    const ryIn = Math.abs(toSvgY(rIn) - cy);
    const rxIn = Math.max(1, ryIn * ellipseAspect);

    const dxWidth = Math.abs(toSvgX(sx + (sliceThickness ?? spanX * 0.03)) - cx);
    const bandW = Math.max(4, dxWidth);

    const sliceReveal = interpolate(progress, [0.35, 0.85], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    if (sliceReveal <= 0.01) {
      return null;
    }

    return (
      <g opacity={sliceReveal}>
        {/* Cylindrical thickness band */}
        <path
          d={`M ${cx.toFixed(2)} ${(cy - ryOut).toFixed(2)} L ${(cx + bandW).toFixed(2)} ${(cy - ryOut).toFixed(2)} A ${rxOut.toFixed(2)} ${ryOut.toFixed(2)} 0 0 1 ${(cx + bandW).toFixed(2)} ${(cy + ryOut).toFixed(2)} L ${cx.toFixed(2)} ${(cy + ryOut).toFixed(2)} Z`}
          fill={resolvedSlice}
          fillOpacity={0.28}
          stroke={resolvedSlice}
          strokeWidth={1.8}
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx={rxOut}
          ry={ryOut}
          fill={resolvedSlice}
          fillOpacity={0.34}
          stroke={resolvedSlice}
          strokeWidth={2.6}
        />
        {lowerFn && ryIn > 2 && (
          <ellipse
            cx={cx}
            cy={cy}
            rx={rxIn}
            ry={ryIn}
            fill={theme.colors.background}
            fillOpacity={0.85}
            stroke={resolvedSlice}
            strokeWidth={2}
          />
        )}
        {/* Radius segment */}
        <line
          x1={cx}
          y1={cy}
          x2={cx}
          y2={topY}
          stroke={resolvedSlice}
          strokeWidth={3}
        />
        <circle cx={cx} cy={cy} r={4} fill={resolvedSlice} />
        <circle cx={cx} cy={topY} r={4.5} fill={resolvedSlice} />
        {sliceLabel && (
          <SvgLatex
            latex={sliceLabel}
            x={cx + Math.max(18, rxOut + 14)}
            y={(cy + topY) / 2}
            anchor="start"
            fontSize={22}
            color={resolvedSlice}
            halo
          />
        )}
      </g>
    );
  };

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect
            x={clipLeft}
            y={0}
            width={clipSpan * progress}
            height={viewBoxHeight}
          />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {envelopePath && (
          <path d={envelopePath} fill={resolvedFill} fillOpacity={0.36} stroke="none" />
        )}

        {upperPath && (
          <path
            d={upperPath}
            fill="none"
            stroke={resolvedStroke}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
        )}

        {showMirrorCurve && mirrorPath && (
          <path
            d={mirrorPath}
            fill="none"
            stroke={resolvedStroke}
            strokeWidth={2.4}
            strokeDasharray="7 5"
            strokeOpacity={0.8}
          />
        )}

        {rings.map((ring, idx) => (
          <g key={`ring-${idx}`}>
            {renderEllipseHalves(
              ring.cx,
              ring.cy,
              ring.rxOut,
              ring.ryOut,
              `out-${idx}`,
              resolvedStroke,
              ring.isEndpoint ? 2.6 : 1.8,
              idx === 0
            )}
            {lowerFn &&
              renderEllipseHalves(
                ring.cx,
                ring.cy,
                ring.rxIn,
                ring.ryIn,
                `in-${idx}`,
                theme.colors.textSecondary,
                1.6
              )}
          </g>
        ))}
      </g>

      {renderSlice()}
    </g>
  );
};
