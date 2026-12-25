import React, {useMemo} from 'react';
import {
  mapDomainToSvg,
  niceTickValues,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {
  computeGeoDomains,
  GeoBoundableInput,
  GeometryContext,
  GeometryContextValue,
} from '../contexts/GeometryContext';

export interface GeometryCanvasProps {
  children?: React.ReactNode;
  xDomain?: [number, number];
  yDomain?: [number, number];
  /** Optional list of entities/points (supports fastgeo entities & nested frame arrays for union bounds) used to auto-compute `xDomain`/`yDomain` when omitted. */
  entities?: ReadonlyArray<GeoBoundableInput>;
  /** Extra margin ratio when auto-computing bounds from `entities` (default: 0.15). */
  paddingRatio?: number;
  width?: number;
  height?: number;
  padding?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
  showGrid?: boolean;
  showAxes?: boolean;
  clipPlot?: boolean;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const GeometryCanvas: React.FC<GeometryCanvasProps> = ({
  children,
  xDomain,
  yDomain,
  entities,
  paddingRatio = 0.15,
  width = 860,
  height = 700,
  padding,
  showGrid = false,
  showAxes = false,
  clipPlot = false,
  ariaLabel = 'Euclidean geometry canvas',
  style,
}) => {
  const theme = useVideoTheme();
  const clipId = useSvgId('geo-clip');

  const padLeft = padding?.left ?? 48;
  const padRight = padding?.right ?? 48;
  const padTop = padding?.top ?? 48;
  const padBottom = padding?.bottom ?? 48;

  const {resolvedXDomain, resolvedYDomain} = useMemo(() => {
    if (xDomain && yDomain) {
      return {resolvedXDomain: xDomain, resolvedYDomain: yDomain};
    }
    const auto = computeGeoDomains(entities ?? [], {paddingRatio});
    return {
      resolvedXDomain: xDomain ?? auto.xDomain,
      resolvedYDomain: yDomain ?? auto.yDomain,
    };
  }, [xDomain, yDomain, entities, paddingRatio]);

  const {plotBounds, pxPerUnit} = useMemo(() => {
    const availW = Math.max(40, width - padLeft - padRight);
    const availH = Math.max(40, height - padTop - padBottom);
    const xSpan = Math.max(1e-6, Math.abs(resolvedXDomain[1] - resolvedXDomain[0]));
    const ySpan = Math.max(1e-6, Math.abs(resolvedYDomain[1] - resolvedYDomain[0]));
    const unitScale = Math.min(availW / xSpan, availH / ySpan);
    const usedW = xSpan * unitScale;
    const usedH = ySpan * unitScale;
    const ox = padLeft + (availW - usedW) / 2;
    const oy = padTop + (availH - usedH) / 2;

    return {
      pxPerUnit: unitScale,
      plotBounds: {
        left: ox,
        right: ox + usedW,
        top: oy,
        bottom: oy + usedH,
      },
    };
  }, [width, height, padLeft, padRight, padTop, padBottom, resolvedXDomain, resolvedYDomain]);

  const contextValue = useMemo<GeometryContextValue>(() => {
    const toSvgX = (x: number) => mapDomainToSvg(x, resolvedXDomain, [plotBounds.left, plotBounds.right]);
    const toSvgY = (y: number) => mapDomainToSvg(y, resolvedYDomain, [plotBounds.bottom, plotBounds.top]);
    return {
      xDomain: resolvedXDomain,
      yDomain: resolvedYDomain,
      viewBoxWidth: width,
      viewBoxHeight: height,
      pxPerUnit,
      plotBounds,
      toSvgX,
      toSvgY,
    };
  }, [resolvedXDomain, resolvedYDomain, width, height, pxPerUnit, plotBounds]);

  const {toSvgX, toSvgY} = contextValue;
  const xTicks = useMemo(() => (showGrid ? niceTickValues(resolvedXDomain, 7) : []), [showGrid, resolvedXDomain]);
  const yTicks = useMemo(() => (showGrid ? niceTickValues(resolvedYDomain, 7) : []), [showGrid, resolvedYDomain]);
  const originSvgX = Math.min(plotBounds.right, Math.max(plotBounds.left, toSvgX(0)));
  const originSvgY = Math.min(plotBounds.bottom, Math.max(plotBounds.top, toSvgY(0)));

  return (
    <GeometryContext.Provider value={contextValue}>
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
        <defs>
          <clipPath id={clipId}>
            <rect
              x={plotBounds.left}
              y={plotBounds.top}
              width={Math.max(0, plotBounds.right - plotBounds.left)}
              height={Math.max(0, plotBounds.bottom - plotBounds.top)}
            />
          </clipPath>
        </defs>

        {showGrid &&
          xTicks.map((tx) => (
            <line
              key={`ggx-${tx}`}
              x1={toSvgX(tx)}
              y1={plotBounds.top}
              x2={toSvgX(tx)}
              y2={plotBounds.bottom}
              stroke={theme.colors.grid}
              strokeWidth={1.5}
            />
          ))}
        {showGrid &&
          yTicks.map((ty) => (
            <line
              key={`ggy-${ty}`}
              x1={plotBounds.left}
              y1={toSvgY(ty)}
              x2={plotBounds.right}
              y2={toSvgY(ty)}
              stroke={theme.colors.grid}
              strokeWidth={1.5}
            />
          ))}

        {showAxes && (
          <g opacity={0.65}>
            <line
              x1={plotBounds.left}
              y1={originSvgY}
              x2={plotBounds.right}
              y2={originSvgY}
              stroke={theme.colors.axis}
              strokeWidth={2}
            />
            <line
              x1={originSvgX}
              y1={plotBounds.bottom}
              x2={originSvgX}
              y2={plotBounds.top}
              stroke={theme.colors.axis}
              strokeWidth={2}
            />
            <SvgLatex latex="x" x={plotBounds.right + 12} y={originSvgY} fontSize={20} color={theme.colors.textMuted} anchor="start" />
            <SvgLatex latex="y" x={originSvgX} y={plotBounds.top - 18} fontSize={20} color={theme.colors.textMuted} anchor="center" />
          </g>
        )}

        {clipPlot ? <g clipPath={`url(#${clipId})`}>{children}</g> : children}
      </svg>
    </GeometryContext.Provider>
  );
};
