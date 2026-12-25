import React, {useMemo} from 'react';
import {niceTickValues, useSvgId, useVideoTheme} from '@lib/core';
import {SvgLatex} from '@lib/primitives';
import {PhysicsContext, PhysicsContextValue} from '../contexts/PhysicsContext';

export interface PhysicsStageProps {
  children?: React.ReactNode;
  width?: number;
  height?: number;
  pixelsPerMeter?: number;
  origin?: [number, number];
  showGrid?: boolean;
  showAxes?: boolean;
  showArrows?: boolean;
  showOriginLabel?: boolean;
  showTicks?: boolean;
  unitScale?: number;
  clipStage?: boolean;
  groundY?: number;
  wallX?: number;
  timeScale?: number;
  xLabel?: string;
  yLabel?: string;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const PhysicsStage: React.FC<PhysicsStageProps> = ({
  children,
  width = 1200,
  height = 720,
  pixelsPerMeter = 100,
  origin,
  showGrid = true,
  showAxes = true,
  showArrows = true,
  showOriginLabel = true,
  showTicks = false,
  unitScale,
  clipStage = true,
  groundY,
  wallX,
  timeScale = 1,
  xLabel = 'x\\ (\\text{m})',
  yLabel = 'y\\ (\\text{m})',
  ariaLabel = 'Physics simulation stage',
  style,
}) => {
  const theme = useVideoTheme();
  const stageClipId = useSvgId('physics-stage-clip');
  const hatchId = useSvgId('physics-ground-hatch');

  const resolvedOrigin: [number, number] = useMemo(
    () => origin ?? [width * 0.2, height * 0.78],
    [origin, width, height]
  );

  const contextValue = useMemo<PhysicsContextValue>(() => {
    const [ox, oy] = resolvedOrigin;
    return {
      width,
      height,
      pixelsPerMeter,
      origin: resolvedOrigin,
      timeScale,
      stageClipId: clipStage ? stageClipId : undefined,
      toSvgX: (mx: number) => ox + mx * pixelsPerMeter,
      toSvgY: (my: number) => oy - my * pixelsPerMeter,
    };
  }, [width, height, pixelsPerMeter, resolvedOrigin, timeScale, clipStage, stageClipId]);

  const {toSvgX, toSvgY} = contextValue;
  const [ox, oy] = resolvedOrigin;

  const minDomainX = -ox / pixelsPerMeter;
  const maxDomainX = (width - ox) / pixelsPerMeter;
  const minDomainY = -(height - oy) / pixelsPerMeter;
  const maxDomainY = oy / pixelsPerMeter;

  const xGridLines = useMemo(() => {
    if (unitScale && unitScale > 0) {
      const start = Math.ceil(minDomainX / unitScale) * unitScale;
      const out: number[] = [];
      for (let v = start; v <= maxDomainX + 1e-9 && out.length < 120; v += unitScale) {
        out.push(Number(v.toFixed(6)));
      }
      return out;
    }
    return niceTickValues([minDomainX, maxDomainX], Math.max(4, Math.round(width / 120)));
  }, [unitScale, minDomainX, maxDomainX, width]);

  const yGridLines = useMemo(() => {
    if (unitScale && unitScale > 0) {
      const start = Math.ceil(minDomainY / unitScale) * unitScale;
      const out: number[] = [];
      for (let v = start; v <= maxDomainY + 1e-9 && out.length < 120; v += unitScale) {
        out.push(Number(v.toFixed(6)));
      }
      return out;
    }
    return niceTickValues([minDomainY, maxDomainY], Math.max(4, Math.round(height / 120)));
  }, [unitScale, minDomainY, maxDomainY, height]);

  const axisOriginVisible = ox >= 24 && ox <= width - 24 && oy >= 24 && oy <= height - 24;

  return (
    <PhysicsContext.Provider value={contextValue}>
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
          {clipStage && (
            <clipPath id={stageClipId}>
              <rect x={0} y={0} width={width} height={height} />
            </clipPath>
          )}
          <pattern
            id={hatchId}
            width={12}
            height={12}
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1={0} y1={0} x2={0} y2={12} stroke={theme.colors.textSecondary} strokeWidth={1.6} strokeOpacity={0.45} />
          </pattern>
        </defs>

        {showGrid &&
          xGridLines.map((gx) => (
            <line
              key={`pgx-${gx}`}
              x1={toSvgX(gx)}
              y1={0}
              x2={toSvgX(gx)}
              y2={height}
              stroke={theme.colors.grid}
              strokeWidth={1.5}
            />
          ))}
        {showGrid &&
          yGridLines.map((gy) => (
            <line
              key={`pgy-${gy}`}
              x1={0}
              y1={toSvgY(gy)}
              x2={width}
              y2={toSvgY(gy)}
              stroke={theme.colors.grid}
              strokeWidth={1.5}
            />
          ))}

        {/* Optional Ground / Wall physical surfaces */}
        {groundY !== undefined && (
          <g>
            <rect
              x={0}
              y={toSvgY(groundY)}
              width={width}
              height={14}
              fill={`url(#${hatchId})`}
            />
            <line
              x1={0}
              y1={toSvgY(groundY)}
              x2={width}
              y2={toSvgY(groundY)}
              stroke={theme.colors.textSecondary}
              strokeWidth={3}
            />
          </g>
        )}

        {wallX !== undefined && (
          <g>
            <rect
              x={toSvgX(wallX) - 14}
              y={0}
              width={14}
              height={height}
              fill={`url(#${hatchId})`}
            />
            <line
              x1={toSvgX(wallX)}
              y1={0}
              x2={toSvgX(wallX)}
              y2={height}
              stroke={theme.colors.textSecondary}
              strokeWidth={3}
            />
          </g>
        )}

        {showAxes && (
          <g>
            <line
              x1={24}
              y1={oy}
              x2={width - 24}
              y2={oy}
              stroke={theme.colors.axis}
              strokeWidth={2.5}
            />
            <line
              x1={ox}
              y1={height - 24}
              x2={ox}
              y2={24}
              stroke={theme.colors.axis}
              strokeWidth={2.5}
            />

            {showArrows && (
              <>
                <polygon
                  points={`${width - 14},${oy} ${width - 28},${oy - 7} ${width - 28},${oy + 7}`}
                  fill={theme.colors.axis}
                />
                <polygon
                  points={`${ox},14 ${ox - 7},28 ${ox + 7},28`}
                  fill={theme.colors.axis}
                />
              </>
            )}

            {showTicks &&
              xGridLines
                .filter((v) => Math.abs(v) > 1e-6)
                .map((gx) => {
                  const sx = toSvgX(gx);
                  if (sx < 40 || sx > width - 60) return null;
                  return (
                    <g key={`ptx-${gx}`}>
                      <line x1={sx} y1={oy - 5} x2={sx} y2={oy + 5} stroke={theme.colors.axis} strokeWidth={2} />
                      <SvgLatex latex={String(gx)} x={sx} y={oy + 22} fontSize={18} color={theme.colors.textSecondary} halo />
                    </g>
                  );
                })}

            {showTicks &&
              yGridLines
                .filter((v) => Math.abs(v) > 1e-6)
                .map((gy) => {
                  const sy = toSvgY(gy);
                  if (sy < 45 || sy > height - 35) return null;
                  return (
                    <g key={`pty-${gy}`}>
                      <line x1={ox - 5} y1={sy} x2={ox + 5} y2={sy} stroke={theme.colors.axis} strokeWidth={2} />
                      <SvgLatex latex={String(gy)} x={ox - 16} y={sy} fontSize={18} color={theme.colors.textSecondary} anchor="end" halo />
                    </g>
                  );
                })}

            {showOriginLabel && axisOriginVisible && (
              <SvgLatex
                latex="O"
                x={ox - 14}
                y={oy + 20}
                fontSize={20}
                color={theme.colors.textSecondary}
                anchor="end"
                halo
              />
            )}

            <SvgLatex
              latex={xLabel}
              x={width - 36}
              y={oy + 28}
              fontSize={22}
              color={theme.colors.textSecondary}
              anchor="end"
              boxWidth={140}
              halo
            />
            <SvgLatex
              latex={yLabel}
              x={ox + 16}
              y={38}
              fontSize={22}
              color={theme.colors.textSecondary}
              anchor="start"
              boxWidth={140}
              halo
            />
          </g>
        )}

        <g clipPath={clipStage ? `url(#${stageClipId})` : undefined}>{children}</g>
      </svg>
    </PhysicsContext.Provider>
  );
};
