/** Trục, chú giải và nhãn dùng chung của các biểu đồ có hệ trục. Mọi cỡ chữ và nét lấy từ theme. */
import type { ReactNode } from 'react';
import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import type { HexColor } from '@webdocs/scene-renderer/theme';
import { estimateTextWidth } from '../../label-layout.js';
import { niceTicks } from '../../svg-frame.js';
import type { ResolvedTheme } from '../../theme.js';
import { formatVi } from './vi-number.js';

// ── Chữ ──────────────────────────────────────────────────────────────────

/** Khoảng cách dòng so với cỡ chữ của nhãn trong hình. */
export const LINE_HEIGHT = 1.25;
/** Chỗ dành cho tiêu đề của `SvgFrame`, đủ cả khi tiêu đề xuống hai dòng. */
export const TITLE_SPACE = 50;
export const FRAME_PADDING = 16;

const MIN_PLOT_HEIGHT = 120;

/** Khung cao thêm khi chữ cần nhiều chỗ, để vùng vẽ không bị ép xuống dưới `minPlot`. */
export function frameHeight(height: number, top: number, below: number, minPlot = MIN_PLOT_HEIGHT): number {
  return Math.max(height, Math.ceil(top + minPlot + below));
}

export const labelFloor = (theme: ResolvedTheme) => MEDIUM_TUNING_LIMITS[theme.medium].minTextPx.figureLabel;

export function textWidth(theme: ResolvedTheme, text: string, size: number, font: 'body' | 'mono' = 'body'): number {
  return estimateTextWidth(text, size, font === 'mono' || theme.fonts.body === theme.fonts.mono);
}

/** Ngắt dòng theo từ; từ dài hơn cả dòng thì ngắt giữa từ, không để chữ tràn ra ngoài. */
export function wrapText(theme: ResolvedTheme, text: string, maxWidth: number, size: number): readonly string[] {
  const fits = (line: string) => textWidth(theme, line, size) <= maxWidth;
  const lines: string[] = [];
  let line = '';
  for (const word of text.normalize('NFC').trim().split(/\s+/)) {
    const joined = line ? `${line} ${word}` : word;
    if (fits(joined)) {
      line = joined;
      continue;
    }
    if (line) lines.push(line);
    line = '';
    for (const char of word) {
      if (line && !fits(line + char)) {
        lines.push(line);
        line = '';
      }
      line += char;
    }
  }
  return line ? [...lines, line] : lines;
}

const longestWord = (theme: ResolvedTheme, text: string, size: number) =>
  Math.max(...text.normalize('NFC').trim().split(/\s+/).map((word) => textWidth(theme, word, size)));

export interface TextLinesProps {
  readonly part: string;
  readonly lines: readonly string[];
  readonly x: number;
  /** Tâm của khối chữ theo chiều dọc. */
  readonly y: number;
  readonly size: number;
  readonly fill: string;
  readonly anchor?: 'start' | 'middle' | 'end';
  readonly weight?: number;
  readonly font?: string;
  /** Viền tách chữ khỏi nét vẽ bên dưới. */
  readonly halo?: string;
}

export function TextLines({ part, lines, x, y, size, fill, anchor = 'middle', weight, font, halo }: TextLinesProps) {
  return lines.map((line, index) => (
    <text
      key={index}
      data-part={part}
      x={x}
      y={y + (index - (lines.length - 1) / 2) * size * LINE_HEIGHT}
      textAnchor={anchor}
      dominantBaseline="central"
      fill={fill}
      fontSize={size}
      fontWeight={weight}
      fontFamily={font}
      {...(halo ? { paintOrder: 'stroke fill', stroke: halo, strokeWidth: size * 0.28, strokeLinejoin: 'round' as const } : {})}
    >
      {line}
    </text>
  ));
}

// ── Trục số ──────────────────────────────────────────────────────────────

export interface NumberAxis {
  readonly min: number;
  readonly max: number;
  readonly ticks: readonly number[];
  /** Mọi vạch ghi cùng số chữ số thập phân. */
  readonly digits: number;
}

const tickDigits = (step: number) => Math.max(0, -Math.floor(Math.log10(step) + 1e-9));

/** Trục mở rộng tới vạch tròn gần nhất ở hai đầu, nên dữ liệu không dính mép. */
export function niceAxis(min: number, max: number, target = 5): NumberAxis {
  if (!(max > min)) {
    const pad = Math.abs(min) * 0.1 || 1;
    return niceAxis(min - pad, max + pad, target);
  }
  const step = niceTicks(0, max - min, Math.max(3, target))[1];
  const digits = tickDigits(step);
  const first = Math.floor(min / step + 1e-9);
  const last = Math.ceil(max / step - 1e-9);
  const ticks = Array.from({ length: last - first + 1 }, (_, index) => Number(((first + index) * step).toFixed(digits)) + 0);
  return { min: ticks[0], max: ticks[ticks.length - 1], ticks, digits };
}

/** Trục có hai đầu do người soạn chọn; vạch chia vẫn tròn số. */
export function fixedAxis([min, max]: readonly [number, number], target = 5): NumberAxis {
  const ticks = niceTicks(min, max, Math.max(3, target));
  return { min, max, ticks, digits: tickDigits(niceTicks(0, max - min, Math.max(3, target))[1]) };
}

export const tickText = (axis: NumberAxis, value: number, suffix = '') => formatVi(value, axis.digits) + suffix;

export interface PlotRect {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

export const scaleX = (axis: NumberAxis, { left, right }: PlotRect) => (value: number) =>
  left + ((value - axis.min) / (axis.max - axis.min)) * (right - left);
export const scaleY = (axis: NumberAxis, { top, bottom }: PlotRect) => (value: number) =>
  bottom - ((value - axis.min) / (axis.max - axis.min)) * (bottom - top);

/** Bề rộng cột số của trục đứng, tính cả khoảng hở và tên trục. */
export function yAxisSpace(theme: ResolvedTheme, axis: NumberAxis, title?: string, suffix = ''): number {
  const size = theme.textSizes.figureLabel;
  const numbers = Math.max(...axis.ticks.map((tick) => textWidth(theme, tickText(axis, tick, suffix), size, 'mono')));
  return numbers + 8 + (title ? size * 1.5 : 0) + 6;
}

/** Bề cao hàng số của trục ngang, tính cả tên trục. */
export function xAxisSpace(theme: ResolvedTheme, title?: string): number {
  const size = theme.textSizes.figureLabel;
  return size * (title ? 3 : 1.6) + 6;
}

/** Số vạch vừa bề ngang sao cho nhãn không chạm nhau. */
export function xTickTarget(theme: ResolvedTheme, sample: readonly number[], width: number, count = 6): number {
  const size = theme.textSizes.figureLabel;
  const longest = Math.max(...sample.map((value) => textWidth(theme, formatVi(Number(value.toPrecision(3))), size, 'mono')));
  return Math.max(3, Math.min(count, Math.floor(width / (longest + size * 2.5))));
}

/**
 * Chỗ cần chừa thêm ngoài đầu trục cho nhãn dài `label` đặt sát giá trị `value`.
 * Phần trục trống giữa giá trị và đầu trục được trừ đi, tính theo vùng vẽ thấp nhất.
 */
export function overhang(axis: NumberAxis, value: number, label: number): number {
  const free = Math.min(Math.abs(axis.max - value), Math.abs(value - axis.min)) / (axis.max - axis.min);
  return Math.max(0, label - free * MIN_PLOT_HEIGHT);
}

const GRID_DASH = '3 3';

interface AxisProps {
  readonly theme: ResolvedTheme;
  readonly axis: NumberAxis;
  readonly rect: PlotRect;
  readonly title?: string;
}

export interface YAxisProps extends AxisProps {
  readonly side?: 'left' | 'right';
  readonly suffix?: string;
}

/** Trục đứng: lưới ngang (chỉ ở trục trái), số và tên trục. */
export function YAxis({ theme, axis, rect, title, side = 'left', suffix }: YAxisProps) {
  const { colors, stroke, fonts } = theme;
  const size = theme.textSizes.figureLabel;
  const toY = scaleY(axis, rect);
  const left = side === 'left';
  const x = left ? rect.left : rect.right;
  const middle = (rect.top + rect.bottom) / 2;
  const titleX = left
    ? rect.left - yAxisSpace(theme, axis, title, suffix) + size * 0.7 + 2
    : rect.right + yAxisSpace(theme, axis, title, suffix) - size * 0.7 - 2;
  return (
    <g>
      {axis.ticks.map((tick) => (
        <g key={tick}>
          {left ? (
            <line x1={rect.left} y1={toY(tick)} x2={rect.right} y2={toY(tick)} stroke={colors.grid} strokeWidth={stroke.grid} strokeDasharray={GRID_DASH} />
          ) : (
            <line x1={x} y1={toY(tick)} x2={x + 5} y2={toY(tick)} stroke={colors.axis} strokeWidth={stroke.axis} />
          )}
          <TextLines
            part="tick"
            lines={[tickText(axis, tick, suffix)]}
            x={x + (left ? -8 : 8)}
            y={toY(tick)}
            size={size}
            anchor={left ? 'end' : 'start'}
            fill={colors.textSecondary}
            font={fonts.mono}
          />
        </g>
      ))}
      <line data-part="axis" x1={x} y1={rect.top} x2={x} y2={rect.bottom} stroke={colors.axis} strokeWidth={stroke.axis} />
      {title ? (
        <text
          data-part="axis-title"
          x={titleX}
          y={middle}
          transform={`rotate(-90 ${titleX} ${middle})`}
          textAnchor="middle"
          dominantBaseline="central"
          fill={colors.textSecondary}
          fontSize={size}
        >
          {title}
        </text>
      ) : null}
    </g>
  );
}

export interface XAxisProps extends AxisProps {
  /** Tắt khi vạch đứng làm rối hình, ví dụ biểu đồ đường. */
  readonly grid?: boolean;
  /** Bỏ số ở những vạch đã có nhãn khác đứng cùng chỗ. */
  readonly skipTick?: (x: number, halfWidth: number) => boolean;
}

/** Trục ngang: lưới đứng, số và tên trục. */
export function XAxis({ theme, axis, rect, title, grid = true, skipTick }: XAxisProps) {
  const { colors, stroke, fonts } = theme;
  const size = theme.textSizes.figureLabel;
  const toX = scaleX(axis, rect);
  return (
    <g>
      {axis.ticks.map((tick) => {
        const x = toX(tick);
        const text = tickText(axis, tick);
        return (
          <g key={tick}>
            {grid ? (
              <line x1={x} y1={rect.top} x2={x} y2={rect.bottom} stroke={colors.grid} strokeWidth={stroke.grid} strokeDasharray={GRID_DASH} />
            ) : (
              <line x1={x} y1={rect.bottom} x2={x} y2={rect.bottom + 4} stroke={colors.axis} strokeWidth={stroke.axis} />
            )}
            {skipTick?.(x, textWidth(theme, text, size, 'mono') / 2) ? null : (
              <TextLines
                part="tick"
                lines={[text]}
                x={x}
                y={rect.bottom + 6 + size * 0.7}
                size={size}
                fill={colors.textSecondary}
                font={fonts.mono}
              />
            )}
          </g>
        );
      })}
      <line data-part="axis" x1={rect.left} y1={rect.bottom} x2={rect.right} y2={rect.bottom} stroke={colors.axis} strokeWidth={stroke.axis} />
      {title ? (
        <TextLines
          part="axis-title"
          lines={[title]}
          x={(rect.left + rect.right) / 2}
          y={rect.bottom + 6 + size * 2.1}
          size={size}
          fill={colors.textSecondary}
        />
      ) : null}
    </g>
  );
}

// ── Trục hạng mục ────────────────────────────────────────────────────────

export interface CategoryLabels {
  readonly size: number;
  readonly vertical: boolean;
  readonly lines: readonly (readonly string[])[];
  /** Bề cao cần dành dưới trục. */
  readonly space: number;
}

/** Bề dài mong muốn của tên hạng mục khi phải viết dọc. */
const VERTICAL_LENGTH = 110;

/** Tên hạng mục dưới trục ngang: ngắt dòng, rồi mới giảm về cỡ sàn, cuối cùng mới viết dọc. */
export function layoutCategories(theme: ResolvedTheme, labels: readonly string[], slotWidth: number): CategoryLabels {
  const room = slotWidth - 8;
  const floor = labelFloor(theme);
  for (const [size, maxRows] of [
    [theme.textSizes.figureLabel, 3],
    [floor, 5],
  ]) {
    const lines = labels.map((label) => wrapText(theme, label, room, size));
    const wordsWhole = labels.every((label) => longestWord(theme, label, size) <= room);
    if (wordsWhole && lines.every((item) => item.length <= maxRows)) {
      const rows = Math.max(...lines.map((item) => item.length));
      return { size, vertical: false, lines, space: rows * size * LINE_HEIGHT + 12 };
    }
  }
  const rows = Math.max(1, Math.floor(slotWidth / (floor * LINE_HEIGHT)));
  const lines = labels.map((label) => {
    let room = VERTICAL_LENGTH;
    while (wrapText(theme, label, room, floor).length > rows) room *= 1.1;
    return wrapText(theme, label, room, floor);
  });
  const length = Math.max(...lines.flat().map((line) => textWidth(theme, line, floor)));
  return { size: floor, vertical: true, lines, space: length + 14 };
}

export interface CategoryAxisProps {
  readonly theme: ResolvedTheme;
  readonly labels: CategoryLabels;
  readonly centers: readonly number[];
  /** Mép trên của vùng chữ. */
  readonly top: number;
  readonly fill: string;
  readonly weight?: number;
  readonly part?: string;
}

export function CategoryAxis({ labels, centers, top, fill, weight, part = 'category' }: CategoryAxisProps) {
  const { size, vertical } = labels;
  return labels.lines.map((lines, index) =>
    vertical ? (
      lines.map((line, row) => {
        const x = centers[index] + (row - (lines.length - 1) / 2) * size * LINE_HEIGHT;
        return (
          <text
            key={`${index}-${row}`}
            data-part={part}
            transform={`translate(${x} ${top + 8}) rotate(-90)`}
            textAnchor="end"
            dominantBaseline="central"
            fill={fill}
            fontSize={size}
            fontWeight={weight}
          >
            {line}
          </text>
        );
      })
    ) : (
      <TextLines
        key={index}
        part={part}
        lines={lines}
        x={centers[index]}
        y={top + 8 + (lines.length * size * LINE_HEIGHT) / 2}
        size={size}
        fill={fill}
        weight={weight}
      />
    ),
  );
}

/** Tên hàng đứng bên trái trục, dùng cho biểu đồ nằm ngang. */
export function layoutRowLabels(theme: ResolvedTheme, labels: readonly string[], maxWidth: number) {
  const size = theme.textSizes.figureLabel;
  const lines = labels.map((label) => wrapText(theme, label, maxWidth, size));
  return {
    size,
    lines,
    width: Math.max(...lines.flat().map((line) => textWidth(theme, line, size))) * 1.05,
    /** Bề cao tối thiểu của một hàng để tên hàng không chạm nhau. */
    rowHeight: Math.max(...lines.map((item) => item.length)) * size * LINE_HEIGHT + 6,
  };
}

/** Số theo từng hạng mục có tên riêng dùng chung một màu khi nhiều hơn số màu chuỗi, thay vì lặp màu. */
export function categoryColor(theme: ResolvedTheme, index: number, count: number): HexColor {
  const { series, accent } = theme.colors;
  return count <= series.length ? series[index] : accent;
}

// ── Ký hiệu và chú giải ──────────────────────────────────────────────────

type Corner = readonly [x: number, y: number];

/** Đỉnh của năm ký hiệu sau hình tròn, tâm ở (0; 0), cỡ 1; diện tích các ký hiệu gần bằng nhau. */
const MARKER_CORNERS: readonly (readonly Corner[])[] = [
  [[-0.9, -0.9], [0.9, -0.9], [0.9, 0.9], [-0.9, 0.9]],
  [[0, -1.05], [1.15, 1.05], [-1.15, 1.05]],
  [[0, -1.3], [1.3, 0], [0, 1.3], [-1.3, 0]],
  [[0, 1.05], [1.15, -1.05], [-1.15, -1.05]],
  [[-0.4, -1.2], [0.4, -1.2], [0.4, -0.4], [1.2, -0.4], [1.2, 0.4], [0.4, 0.4], [0.4, 1.2], [-0.4, 1.2], [-0.4, 0.4], [-1.2, 0.4], [-1.2, -0.4], [-0.4, -0.4]],
];

export interface MarkerProps {
  readonly part?: string;
  /** Chuỗi thứ mấy, từ 0 đến 5. */
  readonly index: number;
  readonly x: number;
  readonly y: number;
  readonly radius: number;
  readonly fill: string;
  readonly outline: string;
}

/** Ký hiệu điểm khác hình theo chuỗi, để in đen trắng vẫn phân biệt được. */
export function Marker({ part, index, x, y, radius, fill, outline }: MarkerProps) {
  const paint = { 'data-part': part, fill, stroke: outline, strokeWidth: 1.2 };
  if (index === 0) return <circle {...paint} cx={x} cy={y} r={radius} />;
  const points = MARKER_CORNERS[index - 1].map(([dx, dy]) => `${(x + dx * radius).toFixed(2)},${(y + dy * radius).toFixed(2)}`);
  return <polygon {...paint} points={points.join(' ')} strokeLinejoin="round" />;
}

export interface LegendItem {
  readonly label: string;
  /** Vẽ mẫu rộng 26 bắt đầu từ `x`, giữa hàng ở `y`. */
  readonly sample: (x: number, y: number) => ReactNode;
}

export const SAMPLE_WIDTH = 26;

/** Xếp chú giải thành các hàng vừa bề ngang. */
export function layoutLegend(theme: ResolvedTheme, labels: readonly string[], width: number) {
  const size = theme.textSizes.figureLabel;
  let x = 0;
  let y = 0;
  let rowHeight = 0;
  const places = labels.map((label) => {
    const lines = wrapText(theme, label, width - SAMPLE_WIDTH - 8, size);
    const itemWidth = SAMPLE_WIDTH + 8 + Math.max(...lines.map((line) => textWidth(theme, line, size))) + 18;
    if (x > 0 && x + itemWidth - 18 > width) {
      x = 0;
      y += rowHeight;
      rowHeight = 0;
    }
    rowHeight = Math.max(rowHeight, lines.length * size * LINE_HEIGHT + 4);
    const place = { x, y: y + rowHeight / 2, lines };
    x += itemWidth;
    return place;
  });
  return { size, places, height: labels.length > 0 ? y + rowHeight : 0 };
}

export interface LegendProps {
  readonly theme: ResolvedTheme;
  readonly items: readonly LegendItem[];
  readonly layout: ReturnType<typeof layoutLegend>;
  readonly x: number;
  readonly y: number;
}

export function Legend({ theme, items, layout, x, y }: LegendProps) {
  return items.map(({ sample }, index) => {
    const place = layout.places[index];
    return (
      <g key={index}>
        {sample(x + place.x, y + place.y)}
        <TextLines
          part="legend"
          lines={place.lines}
          x={x + place.x + SAMPLE_WIDTH + 8}
          y={y + place.y}
          size={layout.size}
          anchor="start"
          fill={theme.colors.textPrimary}
        />
      </g>
    );
  });
}
