import React from 'react';
import {
  interpolate} from 'remotion';
import {
  type MotionTimingProps,
  toRgba,
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {CoordinateContext, useCoordinateSystem} from '../contexts/CoordinateContext';

export interface CalcComplexPlaneProps {
  /** Real axis domain (default `[-4, 4]`). */
  reDomain?: [number, number];
  /** Imaginary axis domain (default `[-3, 3]`). */
  imDomain?: [number, number];
  /** Draw the unit circle $|z| = 1$. */
  showUnitCircle?: boolean;
  /** Draw coordinate grid lines. */
  showGrid?: boolean;
  width?: number;
  height?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const CalcComplexPlane: React.FC<CalcComplexPlaneProps> = ({
  reDomain = [-4, 4],
  imDomain = [-3, 3],
  showUnitCircle = true,
  showGrid = true,
  width = 880,
  height = 660,
  children,
  style,
}) => {
  const theme = useVideoTheme();
  const clipId = useSvgId('cplx-clip');
  const pad = 64;
  const plotLeft = pad;
  const plotRight = width - pad;
  const plotTop = pad;
  const plotBottom = height - pad;
  const plotW = plotRight - plotLeft;
  const plotH = plotBottom - plotTop;

  const spanX = reDomain[1] - reDomain[0] || 1;
  const spanY = imDomain[1] - imDomain[0] || 1;
  const pxPerUnit = Math.min(plotW / spanX, plotH / spanY);
  const cx = (plotLeft + plotRight) / 2;
  const cy = (plotTop + plotBottom) / 2;
  const midX = (reDomain[0] + reDomain[1]) / 2;
  const midY = (imDomain[0] + imDomain[1]) / 2;

  const toSvgX = (x: number) => cx + (x - midX) * pxPerUnit;
  const toSvgY = (y: number) => cy - (y - midY) * pxPerUnit;

  const ox = toSvgX(0);
  const oy = toSvgY(0);

  const xTicks: number[] = [];
  for (let x = Math.ceil(reDomain[0]); x <= Math.floor(reDomain[1]); x++) {
    xTicks.push(x);
  }
  const yTicks: number[] = [];
  for (let y = Math.ceil(imDomain[0]); y <= Math.floor(imDomain[1]); y++) {
    yTicks.push(y);
  }

  return (
    <CoordinateContext.Provider
      value={{
        xDomain: reDomain,
        yDomain: imDomain,
        viewBoxWidth: width,
        viewBoxHeight: height,
        aspectRatio: 'equal',
        plotClipId: clipId,
        plotBounds: {
          left: plotLeft,
          right: plotRight,
          top: plotTop,
          bottom: plotBottom,
        },
        toSvgX,
        toSvgY,
      }}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        role="img"
        aria-label="Complex plane"
        style={{
          display: 'block',
          maxWidth: '100%',
          height: 'auto',
          ...style,
        }}
      >
        <defs>
          <clipPath id={clipId}>
            <rect
              x={plotLeft}
              y={plotTop}
              width={plotW}
              height={plotH}
            />
          </clipPath>
        </defs>

        {showGrid && (
          <g stroke={toRgba(theme.colors.grid, 0.45)} strokeWidth={1}>
            {xTicks.map((x) => (
              <line
                key={`gx-${x}`}
                x1={toSvgX(x)}
                y1={plotTop}
                x2={toSvgX(x)}
                y2={plotBottom}
              />
            ))}
            {yTicks.map((y) => (
              <line
                key={`gy-${y}`}
                x1={plotLeft}
                y1={toSvgY(y)}
                x2={plotRight}
                y2={toSvgY(y)}
              />
            ))}
          </g>
        )}

        {showUnitCircle && (
          <circle
            cx={ox}
            cy={oy}
            r={pxPerUnit}
            fill="none"
            stroke={toRgba(theme.colors.textSecondary, 0.5)}
            strokeWidth={1.6}
            strokeDasharray="6 5"
          />
        )}

        {/* Re & Im Axes */}
        <line
          x1={plotLeft}
          y1={oy}
          x2={plotRight}
          y2={oy}
          stroke={theme.colors.axis}
          strokeWidth={2}
        />
        <line
          x1={ox}
          y1={plotBottom}
          x2={ox}
          y2={plotTop}
          stroke={theme.colors.axis}
          strokeWidth={2}
        />

        <SvgLatex
          latex="\operatorname{Re}"
          x={plotRight - 14}
          y={oy - 20}
          fontSize={20}
          color={theme.colors.textSecondary}
        />
        <SvgLatex
          latex="\operatorname{Im}"
          x={ox + 26}
          y={plotTop + 16}
          fontSize={20}
          color={theme.colors.textSecondary}
        />

        {children}
      </svg>
    </CoordinateContext.Provider>
  );
};

export interface CalcComplexVectorProps extends MotionTimingProps {
  /** Complex number `(re, im)`. */
  z: {re: number; im: number} | readonly [number, number];
  /** Optional tail `(re, im)` (defaults to origin `(0, 0)`). */
  origin?: {re: number; im: number} | readonly [number, number];
  /** Draw dashed projections onto Re and Im axes. */
  showProjections?: boolean;
  /** Draw argument angle arc $\varphi$. */
  showArgument?: boolean;
  /** Optional LaTeX label at the tip. */
  label?: string;
  color?: string;
  strokeWidth?: number;
}

const toPair = (
  val: {re: number; im: number} | readonly [number, number],
): [number, number] => (Array.isArray(val) ? [val[0], val[1]] : [(val as {re: number; im: number}).re, (val as {re: number; im: number}).im]);

export const CalcComplexVector: React.FC<CalcComplexVectorProps> = ({
  z,
  origin = [0, 0],
  showProjections = true,
  showArgument = false,
  label,
  color,
  strokeWidth = 3,
  delayFrames = 0,
  durationFrames = 28,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.accent;
  const frame = useSafeFrame();
  const markerId = useSvgId('cplx-vec');
  const {toSvgX, toSvgY} = useCoordinateSystem();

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

  if (progress <= 0.002) {
    return null;
  }

  const [re0, im0] = toPair(origin);
  const [re1, im1] = toPair(z);
  const sx1 = toSvgX(re0);
  const sy1 = toSvgY(im0);
  const sx2 = toSvgX(re1);
  const sy2 = toSvgY(im1);
  const curX = sx1 + (sx2 - sx1) * progress;
  const curY = sy1 + (sy2 - sy1) * progress;

  const ox = toSvgX(0);
  const oy = toSvgY(0);
  const argRad = Math.atan2(im1 - im0, re1 - re0);
  const arcR = 32;
  const arcEndX = sx1 + arcR * Math.cos(argRad);
  const arcEndY = sy1 - arcR * Math.sin(argRad);
  const largeArc = Math.abs(argRad) > Math.PI ? 1 : 0;
  const sweepFlag = argRad >= 0 ? 0 : 1;

  return (
    <g>
      <defs>
        <marker
          id={markerId}
          markerWidth="10"
          markerHeight="10"
          refX="7"
          refY="5"
          orient="auto"
        >
          <path d="M 1 1 L 8 5 L 1 9 z" fill={resolvedColor} />
        </marker>
      </defs>

      {showProjections && progress > 0.6 && (
        <g
          stroke={theme.colors.textSecondary}
          strokeWidth={1.5}
          strokeDasharray="4 4"
          opacity={Math.min(0.85, (progress - 0.6) * 2.5)}
        >
          <line x1={sx2} y1={sy2} x2={sx2} y2={oy} />
          <line x1={sx2} y1={sy2} x2={ox} y2={sy2} />
        </g>
      )}

      {showArgument && progress > 0.4 && Math.abs(argRad) > 0.05 && (
        <path
          d={`M ${sx1 + arcR} ${sy1} A ${arcR} ${arcR} 0 ${largeArc} ${sweepFlag} ${arcEndX.toFixed(2)} ${arcEndY.toFixed(2)}`}
          fill="none"
          stroke={theme.colors.tones.warning.ink}
          strokeWidth={2}
          opacity={Math.min(1, (progress - 0.4) * 2)}
        />
      )}

      <line
        x1={sx1}
        y1={sy1}
        x2={curX}
        y2={curY}
        stroke={resolvedColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        markerEnd={`url(#${markerId})`}
      />

      {label && progress > 0.65 && (
        <SvgLatex
          latex={label}
          x={sx2 + 18}
          y={sy2 - 18}
          fontSize={22}
          color={resolvedColor}
          opacity={Math.min(1, (progress - 0.65) * 2.85)}
        />
      )}
    </g>
  );
};
