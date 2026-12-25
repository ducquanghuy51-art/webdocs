import { ArrowMarker } from '../../svg-frame.js';
import { estimateTextWidth } from '../../label-layout.js';
import type { ResolvedTheme } from '../../theme.js';
import { formatNumber } from './number.js';

/** Vùng vẽ của đồ thị, tính bằng tọa độ SVG. */
export interface PlotArea {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

export interface PlotAxesProps {
  readonly theme: ResolvedTheme;
  readonly area: PlotArea;
  readonly arrowId: string;
  readonly xLabel: string;
  /** Tên trục đứng: đặt trên đầu trục, hoặc xoay dọc bên trái khi `yLabelRotated`. */
  readonly yLabel: string;
  readonly yLabelRotated?: boolean;
  readonly toX?: (value: number) => number;
  readonly toY?: (value: number) => number;
  readonly xTicks?: readonly number[];
  readonly yTicks?: readonly number[];
}

/** Bề rộng cần chừa bên trái cho số trên trục đứng và tên trục xoay dọc. */
export function axisGutter(theme: ResolvedTheme, yTicks: readonly number[], rotated = false): number {
  const { figureLabel } = theme.textSizes;
  const ticks = Math.max(0, ...yTicks.map((tick) => estimateTextWidth(formatNumber(tick, 4), figureLabel)));
  return 10 + (ticks > 0 ? ticks + 8 : 0) + (rotated ? figureLabel * 1.4 : 0);
}

/** Phần cần chừa bên dưới cho số trên trục ngang và tên trục. */
export const axisFooter = (theme: ResolvedTheme, hasTicks: boolean): number =>
  theme.textSizes.figureLabel * (hasTicks ? 3.1 : 1.9);

/** Lưới, trục có mũi tên, số và tên trục của các đồ thị Hóa học. */
export function PlotAxes({ theme, area, arrowId, xLabel, yLabel, yLabelRotated, toX, toY, xTicks = [], yTicks = [] }: PlotAxesProps) {
  const { colors, stroke, textSizes } = theme;
  const size = textSizes.figureLabel;
  const middle = { x: (area.left + area.right) / 2, y: (area.top + area.bottom) / 2 };
  const labelX = 8 + size * 0.6;
  const axis = { stroke: colors.axis, strokeWidth: stroke.axis, markerEnd: `url(#${arrowId})` };
  return (
    <g data-part="axes" fill={colors.textSecondary} fontSize={size}>
      <defs>
        <ArrowMarker id={arrowId} />
      </defs>
      {yTicks.map((tick) => (
        <g key={`y${tick}`}>
          <line data-part="grid" x1={area.left} y1={toY!(tick)} x2={area.right} y2={toY!(tick)} stroke={colors.grid} strokeWidth={stroke.grid} />
          <text x={area.left - 7} y={toY!(tick) + size * 0.34} textAnchor="end">
            {formatNumber(tick, 4)}
          </text>
        </g>
      ))}
      {xTicks.map((tick) => (
        <g key={`x${tick}`}>
          <line x1={toX!(tick)} y1={area.bottom} x2={toX!(tick)} y2={area.bottom + 4} stroke={colors.axis} strokeWidth={stroke.grid} />
          <text x={toX!(tick)} y={area.bottom + 5 + size} textAnchor="middle">
            {formatNumber(tick, 4)}
          </text>
        </g>
      ))}
      <line x1={area.left} y1={area.bottom} x2={area.left} y2={area.top - 12} {...axis} />
      <line x1={area.left} y1={area.bottom} x2={area.right + 12} y2={area.bottom} {...axis} />
      <text x={middle.x} y={area.bottom + size * (xTicks.length > 0 ? 2.65 : 1.45)} textAnchor="middle">
        {xLabel}
      </text>
      {yLabelRotated ? (
        <text x={labelX} y={middle.y} dominantBaseline="middle" transform={`rotate(-90 ${labelX} ${middle.y})`} textAnchor="middle">
          {yLabel}
        </text>
      ) : (
        <text x={area.left} y={area.top - 18} textAnchor="middle" fontWeight={600}>
          {yLabel}
        </text>
      )}
    </g>
  );
}
