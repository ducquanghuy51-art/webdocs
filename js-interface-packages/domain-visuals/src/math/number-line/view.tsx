import type { FC } from 'react';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkFromColor } from '../../figure-colors.js';
import { SvgFrame, niceTicks } from '../../svg-frame.js';
import type { ResolvedTheme } from '../../theme.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { formatNumberVi, measureMath } from '../shared/math-text.js';
import { numberLineProfile } from './catalog.js';
import type { NumberLineData, NumberLineViewProps } from './types.js';

/** Phần trục thò ra ngoài hai số đầu cuối; khoảng vô hạn được tô hết phần này. */
const OVERHANG = 18;
const DOT = 6;
/** Nửa chiều cao của ngoặc ở đầu mút. */
const BRACKET = 11;
/** Nửa chiều cao và bước của nét gạch bỏ. */
const HATCH = 6;
const HATCH_STEP = 7;
const HATCH_RUN = 5;
/** Hai ngoặc tròn cùng một chỗ, quay lưng vào nhau, lùi mỗi bên chừng này để đọc ra ")(" chứ không thành dấu X. */
const BACK_GAP = 2.5;

type BracketMark = '[' | ']' | '(' | ')';

/** Đường nét của một ngoặc có lưng đứng đúng tại hoành độ `x`, bụng quay vào tập. */
function bracketPath(mark: BracketMark, x: number, y: number): string {
  const side = mark === '[' || mark === '(' ? 1 : -1;
  const [top, bottom] = [y - BRACKET, y + BRACKET];
  return mark === '[' || mark === ']'
    ? `M ${x + side * 5} ${top} H ${x} V ${bottom} H ${x + side * 5}`
    : `M ${x + side * 6} ${top} Q ${x - side * 6} ${y} ${x + side * 6} ${bottom}`;
}

/** Nét gạch chéo phủ đoạn [from; to] của trục. */
function hatchPath(from: number, to: number, y: number): string {
  const strokes: string[] = [];
  const count = Math.max(2, Math.floor((to - from - HATCH_RUN) / HATCH_STEP) + 1);
  const run = Math.min(HATCH_RUN, (to - from) / 2);
  for (let i = 0; i < count; i += 1) {
    const x = from + ((to - from - run) * i) / (count - 1);
    strokes.push(`M ${x} ${y + HATCH} L ${x + run} ${y - HATCH}`);
  }
  return strokes.join(' ');
}

/** Các đoạn của [left; right] không thuộc khoảng nào: phần bị loại, sẽ gạch bỏ. */
function excludedSpans(covered: readonly (readonly [number, number])[], left: number, right: number): readonly (readonly [number, number])[] {
  const spans: [number, number][] = [];
  let reached = left;
  for (const [from, to] of [...covered].sort((a, b) => a[0] - b[0])) {
    if (from - reached > 0.5) spans.push([reached, from]);
    reached = Math.max(reached, to);
  }
  if (right - reached > 0.5) spans.push([reached, right]);
  return spans;
}

interface LayoutInput {
  readonly data: NumberLineData;
  readonly theme: ResolvedTheme;
  readonly width: number;
  readonly latex: boolean;
}

function layoutNumberLine({ data, theme, width: requested, latex }: LayoutInput) {
  const { min, max, ticks: chosen, intervals = [], points = [] } = data;
  const tickSize = theme.textSizes.figureLabel;
  const labelSize = theme.textSizes.label;
  const padX = OVERHANG + 14 + Math.max(...[min, max].map((value) => measureMath(formatNumberVi(value, 3), tickSize, latex).width / 2));

  const tickWidth = (value: number) => measureMath(formatNumberVi(value, 3), tickSize, latex).width + tickSize * 0.8;
  const fits = (values: readonly number[], width: number) =>
    values.every((value, i) => i === 0 || ((value - values[i - 1]) / (max - min)) * (width - padX * 2) >= (tickWidth(value) + tickWidth(values[i - 1])) / 2);
  let width = requested;
  let ticks = chosen ?? [];
  if (chosen) {
    // Vạch do người soạn chọn thì giữ đủ; thiếu chỗ thì hình rộng ra.
    while (!fits(ticks, width)) width += 20;
  } else {
    ticks = [12, 9, 6, 4, 2, 1].map((target) => niceTicks(min, max, target)).find((values) => fits(values, width)) ?? [];
  }
  const toX = (value: number) => padX + ((value - min) / (max - min)) * (width - padX * 2);

  // Khoảng chồng lên khoảng khác thì nằm ở tầng trên; hai khoảng chung một đầu mút vẫn cùng tầng.
  const lanes: number[] = [];
  const bands = intervals.map((interval) => {
    const { start = -Infinity, end = Infinity } = interval;
    let lane = 0;
    while (intervals.some((other, j) => lanes[j] === lane && start < (other.end ?? Infinity) && end > (other.start ?? -Infinity))) lane += 1;
    lanes.push(lane);
    return {
      interval,
      lane,
      x1: interval.start === undefined ? toX(min) - OVERHANG : toX(interval.start),
      x2: interval.end === undefined ? toX(max) + OVERHANG - 8 : toX(interval.end),
    };
  });

  // Nhãn xếp thành hàng từ dưới lên; điểm được chọn chỗ trước vì cần đứng sát chấm của nó.
  const rows: { readonly from: number; readonly to: number }[][] = [];
  const rowHeights: number[] = [];
  const place = (text: string, center: number) => {
    const box = measureMath(text, labelSize, latex);
    const half = box.width / 2 + labelSize * 0.35;
    const x = Math.min(width - half, Math.max(half, center));
    let row = 0;
    while (rows[row]?.some((box) => x - half < box.to && x + half > box.from)) row += 1;
    (rows[row] ??= []).push({ from: x - half, to: x + half });
    rowHeights[row] = Math.max(rowHeights[row] ?? 0, box.height + labelSize * 0.4);
    return { x, row };
  };
  const pointLabels = points.map(({ value, label }) => {
    if (!label) return undefined;
    // Nhường chỗ cho đường dóng của điểm ngay cạnh, nếu nhãn vẫn còn ở trên điểm của nó.
    const x = toX(value);
    const half = measureMath(label, labelSize, latex).width / 2 + labelSize * 0.35;
    const others = points.map((other) => toX(other.value)).filter((other) => other !== x);
    const right = Math.min(...others.filter((other) => other > x)) - half;
    const left = Math.max(...others.filter((other) => other < x)) + half;
    const shifted = left <= right ? Math.min(right, Math.max(left, x)) : x;
    return place(label, Math.abs(shifted - x) <= half ? shifted : x);
  });
  const bandLabels = bands.map(({ interval, x1, x2 }) => (interval.label ? place(interval.label, (x1 + x2) / 2) : undefined));

  return {
    width,
    ticks,
    toX,
    bands,
    pointLabels,
    bandLabels,
    tickSize,
    labelSize,
    laneHeight: BRACKET * 2 + 6,
    laneCount: Math.max(0, ...lanes),
    rowHeights,
  };
}

const Draw: FC<NumberLineData & DomainVisualDrawProps> = (props) => {
  const { theme, progress, width: requested = 680, height, title, className, latexMode, description, min, max, points = [] } = props;
  const { colors, stroke } = theme;
  const layout = layoutNumberLine({ data: props, theme, width: requested, latex: latexMode === 'svg-foreign-object' });
  const { width, ticks, toX, bands, tickSize, labelSize, laneHeight, laneCount, rowHeights } = layout;
  const above = (title ? 44 : 16) + rowHeights.reduce((sum, row) => sum + row, 0) + laneCount * laneHeight + BRACKET + 6;
  const below = 12 + tickSize + 18;
  const spare = Math.max(0, (height ?? 0) - above - below);
  const lineY = above + spare / 2;
  const rowBottom = (row: number) => lineY - laneCount * laneHeight - BRACKET - 4 - rowHeights.slice(0, row).reduce((sum, item) => sum + item, 0);
  const labelY = (row: number) => rowBottom(row) - rowHeights[row] / 2;
  const line = { stroke: colors.axis, strokeWidth: stroke.axis };
  const tip = toX(max) + OVERHANG;
  const label = { fontSize: labelSize, latexMode, fontWeight: 700 };
  const pointInk = inkFromColor(theme, colors.highlight);
  const bracket = (mark: BracketMark, x: number, y: number, color: string) => (
    <path data-bracket={mark} d={bracketPath(mark, x, y)} fill="none" stroke={color} strokeWidth={stroke.primary} strokeLinecap="round" strokeLinejoin="round" />
  );
  /** Có khoảng khác cùng tầng mở ở đúng chỗ này, từ phía bên kia. */
  const abuts = (lane: number, x: number, side: 'start' | 'end') =>
    bands.some(
      ({ interval, lane: other, x1, x2 }) =>
        other === lane && Math.abs((side === 'start' ? x2 : x1) - x) < 0.5 && (side === 'start' ? interval.end !== undefined && !interval.endInclusive : interval.start !== undefined && !interval.startInclusive),
    );
  // Mỗi tầng là một trục riêng: phần ngoài mọi khoảng của tầng đó bị gạch bỏ.
  const excluded = Array.from({ length: bands.length ? laneCount + 1 : 0 }, (_, lane) => ({
    lane,
    spans: excludedSpans(
      bands.filter((band) => band.lane === lane).map((band) => [band.x1, band.x2] as const),
      toX(min) - OVERHANG,
      tip - 8,
    ),
  }));

  return (
    <SvgFrame theme={theme} width={width} height={above + below + spare} title={title} ariaLabel={description} className={className}>
      <g data-part="axis">
        <line {...line} x1={toX(min) - OVERHANG} y1={lineY} x2={tip - 6} y2={lineY} />
        <polygon points={`${tip},${lineY} ${tip - 10},${lineY - 5} ${tip - 10},${lineY + 5}`} fill={colors.axis} />
      </g>
      <line {...line} data-part="scale" x1={toX(min)} y1={lineY} x2={toX(max)} y2={lineY} />
      {excluded.map(({ lane, spans }) => (
        <g key={lane}>
          {lane > 0 ? <line {...line} x1={toX(min) - OVERHANG} y1={lineY - lane * laneHeight} x2={tip - 6} y2={lineY - lane * laneHeight} /> : null}
          {spans.map(([from, to]) => (
            <path key={from} data-part="excluded" d={hatchPath(from, to, lineY - lane * laneHeight)} fill="none" stroke={colors.textSecondary} strokeWidth={stroke.grid} />
          ))}
        </g>
      ))}
      {ticks.map((tick) => (
        <g key={tick}>
          <line {...line} x1={toX(tick)} y1={lineY - 6} x2={toX(tick)} y2={lineY + 6} />
          <MathTextLabel
            part="tick-label"
            x={toX(tick)}
            y={lineY + 12 + tickSize * 0.6}
            text={formatNumberVi(tick, 3)}
            fill={colors.textSecondary}
            fontSize={tickSize}
            latexMode={latexMode}
          />
        </g>
      ))}

      {bands.map(({ interval, lane, x1, x2 }, index) => {
        const y = lineY - lane * laneHeight;
        const reached = x1 + (x2 - x1) * progress;
        const ends = [
          { value: interval.start, x: x1, inclusive: interval.startInclusive, side: 'start' as const, mark: ['[', '('] as const, shown: true },
          { value: interval.end, x: reached, inclusive: interval.endInclusive, side: 'end' as const, mark: [']', ')'] as const, shown: progress > 0.2 },
        ].filter((end) => end.shown && end.value !== undefined);
        const placed = layout.bandLabels[index];
        return (
          <g key={index}>
            {progress > 0 ? <line data-part="interval" x1={x1} y1={y} x2={reached} y2={y} stroke={colors.accent} strokeWidth={6} /> : null}
            {ends.map(({ x, side, inclusive, mark }) => (
              <g key={x} data-part="endpoint">
                {lane > 0 ? <line x1={x} y1={y} x2={x} y2={lineY} stroke={colors.accent} strokeWidth={stroke.grid} strokeDasharray="3 3" /> : null}
                {bracket(mark[inclusive ? 0 : 1], x + (inclusive || !abuts(lane, x, side) ? 0 : side === 'start' ? BACK_GAP : -BACK_GAP), y, colors.accent)}
              </g>
            ))}
            {interval.label && placed ? (
              <MathTextLabel {...label} part="interval-label" x={placed.x} y={labelY(placed.row)} text={interval.label} fill={colors.accent} />
            ) : null}
          </g>
        );
      })}

      {progress > 0.1
        ? points.map((point, index) => {
            const x = toX(point.value);
            const placed = layout.pointLabels[index];
            return (
              <g key={index}>
                {placed && placed.row > 0 ? (
                  <line x1={x} y1={lineY} x2={x} y2={rowBottom(placed.row) - 2} stroke={colors.highlight} strokeWidth={stroke.grid} />
                ) : null}
                {point.hollow ? (
                  // Điểm không lấy: hai ngoặc tròn quay lưng vào nhau, mỗi ngoặc quay vào phần còn lấy.
                  <g data-part="point">
                    {bracket(')', x - BACK_GAP, lineY, colors.highlight)}
                    {bracket('(', x + BACK_GAP, lineY, colors.highlight)}
                  </g>
                ) : (
                  <circle data-part="point" cx={x} cy={lineY} r={DOT} fill={colors.highlight} stroke={colors.highlight} strokeWidth={stroke.primary} />
                )}
                {point.label && placed ? (
                  <MathTextLabel {...label} part="point-label" x={placed.x} y={labelY(placed.row)} text={point.label} fill={pointInk} />
                ) : null}
              </g>
            );
          })
        : null}
    </SvgFrame>
  );
};

/** Trục số với khoảng, đoạn, nửa khoảng và điểm đánh dấu. */
export const NumberLineView: FC<NumberLineViewProps> = defineDomainVisualView(numberLineProfile, Draw);
