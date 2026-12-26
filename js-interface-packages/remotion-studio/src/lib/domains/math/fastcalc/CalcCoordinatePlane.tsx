import React, {useMemo} from 'react';
import {
  mapDomainToSvg,
  niceTickValues,
  piTickValues,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {
  computeMathDomains,
  ComputeMathDomainsOptions,
  CoordinateContext,
  CoordinateContextValue,
  MathBoundTarget,
} from '../contexts/CoordinateContext';

export type TickFormatPreset = 'number' | 'pi' | ((value: number) => string);

export interface CalcCoordinatePlaneProps {
  children?: React.ReactNode;
  xDomain?: [number, number];
  yDomain?: [number, number];
  targets?: MathBoundTarget | ReadonlyArray<MathBoundTarget>;
  domainOptions?: ComputeMathDomainsOptions;
  width?: number;
  height?: number;
  padding?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
  aspectRatio?: 'auto' | 'equal';
  showGrid?: boolean;
  showMinorGrid?: boolean;
  showArrows?: boolean;
  originLabel?: string | false;
  clipPlot?: boolean;
  xTicks?: number[];
  yTicks?: number[];
  xStep?: number;
  yStep?: number;
  xTickFormat?: TickFormatPreset;
  yTickFormat?: TickFormatPreset;
  xLabel?: string;
  yLabel?: string;
  axisColor?: string;
  gridColor?: string;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

interface ResolvedTick {
  value: number;
  latex: string;
}

const formatNumberTick = (v: number): string => {
  const rounded = Number(v.toPrecision(10));
  return String(rounded);
};

const resolveTicks = (
  domain: [number, number],
  explicitTicks: number[] | undefined,
  step: number | undefined,
  format: TickFormatPreset
): ResolvedTick[] => {
  if (explicitTicks) {
    return explicitTicks.map((value) => ({
      value,
      latex:
        typeof format === 'function'
          ? format(value)
          : format === 'pi'
            ? String(value)
            : formatNumberTick(value),
    }));
  }

  if (format === 'pi') {
    return piTickValues(domain, step ?? 0.5);
  }

  const values = niceTickValues(domain, 7, step);
  return values.map((value) => ({
    value,
    latex: typeof format === 'function' ? format(value) : formatNumberTick(value),
  }));
};

export const CalcCoordinatePlane: React.FC<CalcCoordinatePlaneProps> = ({
  children,
  xDomain: xDomainProp,
  yDomain: yDomainProp,
  targets,
  domainOptions,
  width = 920,
  height = 680,
  padding,
  aspectRatio = 'auto',
  showGrid = true,
  showMinorGrid = false,
  showArrows = true,
  originLabel = 'O',
  clipPlot = true,
  xTicks,
  yTicks,
  xStep,
  yStep,
  xTickFormat = 'number',
  yTickFormat = 'number',
  xLabel = 'x',
  yLabel = 'y',
  axisColor,
  gridColor,
  ariaLabel = 'Coordinate plane',
  style,
}) => {
  const theme = useVideoTheme();
  const plotClipId = useSvgId('coord-plot-clip');
  const resolvedAxisColor = axisColor ?? theme.colors.axis;
  const resolvedGridColor = gridColor ?? theme.colors.grid;
  const padLeft = padding?.left ?? 88;
  const padRight = padding?.right ?? 64;
  const padTop = padding?.top ?? 54;
  const padBottom = padding?.bottom ?? 72;

  const {xDomain, yDomain} = useMemo(() => {
    if (xDomainProp && yDomainProp) {
      return {xDomain: xDomainProp, yDomain: yDomainProp};
    }
    const auto = targets
      ? computeMathDomains(targets, {
          ...domainOptions,
          ...(xDomainProp ? {xDomain: xDomainProp} : {}),
        })
      : {
          xDomain: xDomainProp ?? ([-5, 5] as [number, number]),
          yDomain: yDomainProp ?? ([-5, 5] as [number, number]),
        };
    return {
      xDomain: xDomainProp ?? auto.xDomain,
      yDomain: yDomainProp ?? auto.yDomain,
    };
  }, [xDomainProp, yDomainProp, targets, domainOptions]);

  const plotBounds = useMemo(() => {
    const availW = Math.max(40, width - padLeft - padRight);
    const availH = Math.max(40, height - padTop - padBottom);

    if (aspectRatio === 'equal') {
      const xSpan = Math.max(1e-6, Math.abs(xDomain[1] - xDomain[0]));
      const ySpan = Math.max(1e-6, Math.abs(yDomain[1] - yDomain[0]));
      const pxPerUnit = Math.min(availW / xSpan, availH / ySpan);
      const usedW = xSpan * pxPerUnit;
      const usedH = ySpan * pxPerUnit;
      const offsetX = padLeft + (availW - usedW) / 2;
      const offsetY = padTop + (availH - usedH) / 2;
      return {
        left: offsetX,
        right: offsetX + usedW,
        top: offsetY,
        bottom: offsetY + usedH,
      };
    }

    return {
      left: padLeft,
      right: width - padRight,
      top: padTop,
      bottom: height - padBottom,
    };
  }, [padLeft, padRight, padTop, padBottom, width, height, aspectRatio, xDomain, yDomain]);

  const contextValue = useMemo<CoordinateContextValue>(() => {
    const toSvgX = (x: number) => mapDomainToSvg(x, xDomain, [plotBounds.left, plotBounds.right]);
    const toSvgY = (y: number) => mapDomainToSvg(y, yDomain, [plotBounds.bottom, plotBounds.top]);
    return {
      xDomain,
      yDomain,
      viewBoxWidth: width,
      viewBoxHeight: height,
      aspectRatio,
      plotClipId,
      plotBounds,
      toSvgX,
      toSvgY,
    };
  }, [xDomain, yDomain, width, height, aspectRatio, plotClipId, plotBounds]);

  const {toSvgX, toSvgY} = contextValue;
  const resolvedXTicks = useMemo(
    () => resolveTicks(xDomain, xTicks, xStep, xTickFormat),
    [xDomain, xTicks, xStep, xTickFormat]
  );
  const resolvedYTicks = useMemo(
    () => resolveTicks(yDomain, yTicks, yStep, yTickFormat),
    [yDomain, yTicks, yStep, yTickFormat]
  );

  // Minor grid midpoints between consecutive ticks
  const minorXPositions = useMemo(() => {
    if (!showMinorGrid || resolvedXTicks.length < 2) {
      return [];
    }
    const pts: number[] = [];
    for (let i = 1; i < resolvedXTicks.length; i++) {
      pts.push((resolvedXTicks[i - 1].value + resolvedXTicks[i].value) / 2);
    }
    return pts;
  }, [showMinorGrid, resolvedXTicks]);

  const minorYPositions = useMemo(() => {
    if (!showMinorGrid || resolvedYTicks.length < 2) {
      return [];
    }
    const pts: number[] = [];
    for (let i = 1; i < resolvedYTicks.length; i++) {
      pts.push((resolvedYTicks[i - 1].value + resolvedYTicks[i].value) / 2);
    }
    return pts;
  }, [showMinorGrid, resolvedYTicks]);

  // Clamp axis lines inside plot bounds if 0 is outside domain
  const originSvgX = Math.min(plotBounds.right, Math.max(plotBounds.left, toSvgX(0)));
  const originSvgY = Math.min(plotBounds.bottom, Math.max(plotBounds.top, toSvgY(0)));
  const hasOrigin =
    xDomain[0] <= 0 && xDomain[1] >= 0 && yDomain[0] <= 0 && yDomain[1] >= 0;

  // Số vạch trên trục tung rơi vào chỗ ghi gốc tọa độ thì chỉ giữ vạch, bỏ chữ.
  const coversOrigin = (tickY: number) => hasOrigin && originLabel !== false && Math.abs(tickY - (originSvgY + 24)) < 24;

  const plotW = Math.max(0, plotBounds.right - plotBounds.left);
  const plotH = Math.max(0, plotBounds.bottom - plotBounds.top);
  const arrowLen = 12;
  const arrowHalf = 5.5;

  return (
    <CoordinateContext.Provider value={contextValue}>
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
        <defs>
          <clipPath id={plotClipId}>
            <rect x={plotBounds.left} y={plotBounds.top} width={plotW} height={plotH} />
          </clipPath>
        </defs>

        {/* Minor Grid lines */}
        {showGrid &&
          showMinorGrid &&
          minorXPositions.map((mx) => (
            <line
              key={`mgx-${mx}`}
              x1={toSvgX(mx)}
              y1={plotBounds.top}
              x2={toSvgX(mx)}
              y2={plotBounds.bottom}
              stroke={resolvedGridColor}
              strokeWidth={1}
              opacity={0.55}
            />
          ))}
        {showGrid &&
          showMinorGrid &&
          minorYPositions.map((my) => (
            <line
              key={`mgy-${my}`}
              x1={plotBounds.left}
              y1={toSvgY(my)}
              x2={plotBounds.right}
              y2={toSvgY(my)}
              stroke={resolvedGridColor}
              strokeWidth={1}
              opacity={0.55}
            />
          ))}

        {/* Major Grid lines */}
        {showGrid &&
          resolvedXTicks.map((tx) => (
            <line
              key={`gx-${tx.value}`}
              x1={toSvgX(tx.value)}
              y1={plotBounds.top}
              x2={toSvgX(tx.value)}
              y2={plotBounds.bottom}
              stroke={resolvedGridColor}
              strokeWidth={1.75}
            />
          ))}
        {showGrid &&
          resolvedYTicks.map((ty) => (
            <line
              key={`gy-${ty.value}`}
              x1={plotBounds.left}
              y1={toSvgY(ty.value)}
              x2={plotBounds.right}
              y2={toSvgY(ty.value)}
              stroke={resolvedGridColor}
              strokeWidth={1.75}
            />
          ))}

        {/* Layers clipped to plotBounds when clipPlot=true */}
        {clipPlot ? <g clipPath={`url(#${plotClipId})`}>{children}</g> : children}

        {/* X and Y Axes */}
        <line
          x1={plotBounds.left}
          y1={originSvgY}
          x2={plotBounds.right}
          y2={originSvgY}
          stroke={resolvedAxisColor}
          strokeWidth={2.75}
        />
        <line
          x1={originSvgX}
          y1={plotBounds.bottom}
          x2={originSvgX}
          y2={plotBounds.top}
          stroke={resolvedAxisColor}
          strokeWidth={2.75}
        />

        {/* Positive axis arrowheads */}
        {showArrows && (
          <>
            <polygon
              points={`${plotBounds.right + 4},${originSvgY} ${plotBounds.right - arrowLen + 2},${originSvgY - arrowHalf} ${plotBounds.right - arrowLen + 2},${originSvgY + arrowHalf}`}
              fill={resolvedAxisColor}
            />
            <polygon
              points={`${originSvgX},${plotBounds.top - 4} ${originSvgX - arrowHalf},${plotBounds.top + arrowLen - 2} ${originSvgX + arrowHalf},${plotBounds.top + arrowLen - 2}`}
              fill={resolvedAxisColor}
            />
          </>
        )}

        {/* X ticks */}
        {resolvedXTicks.map((tx) => (
          <g key={`tx-${tx.value}`}>
            <line
              x1={toSvgX(tx.value)}
              y1={originSvgY - 6}
              x2={toSvgX(tx.value)}
              y2={originSvgY + 6}
              stroke={resolvedAxisColor}
              strokeWidth={2}
            />
            <SvgLatex
              latex={tx.latex}
              x={toSvgX(tx.value)}
              y={originSvgY + 26}
              fontSize={21}
              color={resolvedAxisColor}
              anchor="center"
              boxWidth={72}
              boxHeight={36}
              halo={showGrid}
            />
          </g>
        ))}

        {/* Y ticks */}
        {resolvedYTicks.map((ty) => (
          <g key={`ty-${ty.value}`}>
            <line
              x1={originSvgX - 6}
              y1={toSvgY(ty.value)}
              x2={originSvgX + 6}
              y2={toSvgY(ty.value)}
              stroke={resolvedAxisColor}
              strokeWidth={2}
            />
            {!coversOrigin(toSvgY(ty.value)) && (
              <SvgLatex
                latex={ty.latex}
                x={originSvgX - 16}
                y={toSvgY(ty.value)}
                fontSize={21}
                color={resolvedAxisColor}
                anchor="end"
                boxWidth={72}
                boxHeight={36}
                halo={showGrid}
              />
            )}
          </g>
        ))}

        {hasOrigin && originLabel !== false && (
          <SvgLatex
            latex={originLabel}
            x={originSvgX - 14}
            y={originSvgY + 24}
            fontSize={22}
            color={resolvedAxisColor}
            anchor="end"
            boxWidth={48}
            boxHeight={36}
            halo={showGrid}
          />
        )}

        <SvgLatex
          latex={xLabel}
          x={plotBounds.right + 16}
          y={originSvgY}
          fontSize={24}
          color={theme.colors.textSecondary}
          anchor="start"
          boxWidth={80}
          boxHeight={40}
        />
        <SvgLatex
          latex={yLabel}
          x={originSvgX}
          y={plotBounds.top - 26}
          fontSize={24}
          color={theme.colors.textSecondary}
          anchor="center"
          boxWidth={80}
          boxHeight={40}
        />
      </svg>
    </CoordinateContext.Provider>
  );
};
