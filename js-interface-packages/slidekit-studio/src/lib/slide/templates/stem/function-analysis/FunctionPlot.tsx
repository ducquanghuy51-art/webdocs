'use client';

import type { FunctionPlotData } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { sampleFunctionCurve } from '../../shared/stem-geometry';

/** Đồ thị của một hàm mẫu trong `plot.preset`, kèm miền tích phân và các điểm đánh dấu. */
export function FunctionPlot({ plot, width, height, label }: { readonly plot: FunctionPlotData; readonly width: number; readonly height: number; readonly label: string }) {
  const theme = useSlideTheme();
  const { colors, textSizes } = theme;
  const box = { width, height, padLeft: 44, padRight: 24, padTop: 24, padBottom: 36 };
  const geom = sampleFunctionCurve({ ...plot, integralRange: plot.integralRange ? [...plot.integralRange] : undefined, keyPoints: [...plot.points] }, box);
  const text = { fontSize: textSizes.label, fill: colors.textSecondary };

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={label} style={{ overflow: 'visible' }}>
      {geom.xTicks.map((tick) => (
        <line key={`x${tick.value}`} x1={tick.pos} x2={tick.pos} y1={box.padTop} y2={height - box.padBottom} stroke={colors.border} strokeWidth={theme.stroke.grid} />
      ))}
      {geom.yTicks.map((tick) => (
        <line key={`y${tick.value}`} y1={tick.pos} y2={tick.pos} x1={box.padLeft} x2={width - box.padRight} stroke={colors.border} strokeWidth={theme.stroke.grid} />
      ))}
      {geom.integralAreaPath ? <path d={geom.integralAreaPath} fill={colors.accent} opacity={0.14} /> : null}
      {geom.asymptoteX !== null ? (
        <line x1={geom.asymptoteX} x2={geom.asymptoteX} y1={box.padTop} y2={height - box.padBottom} stroke={colors.textSecondary} strokeDasharray="6 4" />
      ) : null}
      <path d={geom.axisXPath} stroke={colors.textSecondary} strokeWidth={theme.stroke.axis} />
      <path d={geom.axisYPath} stroke={colors.textSecondary} strokeWidth={theme.stroke.axis} />
      {geom.xTicks.map((tick) => (
        <text key={`tx${tick.value}`} x={tick.pos} y={height - 12} textAnchor="middle" {...text}>{tick.value}</text>
      ))}
      {geom.yTicks.map((tick) => (
        <text key={`ty${tick.value}`} x={box.padLeft - 8} y={tick.pos + 5} textAnchor="end" {...text}>{tick.value}</text>
      ))}
      <text x={width - 8} y={geom.origin.y - 8} textAnchor="end" {...text}>{plot.xLabel ?? 'x'}</text>
      <text x={geom.origin.x + 8} y={box.padTop - 8} {...text}>{plot.yLabel ?? 'y'}</text>
      <path d={geom.curvePath} fill="none" stroke={colors.accent} strokeWidth={theme.stroke.emphasis} strokeLinecap="round" />
      {geom.keyPoints.map((point) => (
        <g key={point.id}>
          <circle cx={point.x} cy={point.y} r={5} fill={colors.background} stroke={colors.textPrimary} strokeWidth={2} />
          <text x={point.x} y={point.y < height / 2 ? point.y - 12 : point.y + 22} textAnchor="middle" fontSize={textSizes.label} fill={colors.textPrimary}>
            {point.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
