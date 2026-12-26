import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import type { ResolvedTheme } from '../../theme.js';
import { measureMath, type MathTextBox } from '../shared/math-text.js';
import type { TrendSign, VariationColumn, VariationModel } from './model.js';

export interface VariationLayoutInput {
  readonly model: VariationModel;
  readonly rowLabels: readonly [string, string, string];
  readonly theme: ResolvedTheme;
  readonly width: number;
  readonly height?: number;
  readonly top: number;
  readonly latex: boolean;
}

/** Giá trị trên hàng f(x), đã có chỗ đứng. */
export interface PlacedValue extends MathTextBox {
  readonly column: number;
  readonly text: string;
  /** Tâm chữ. */
  readonly x: number;
  readonly y: number;
}

export interface PlacedArrow {
  readonly interval: number;
  readonly trend: Exclude<TrendSign, '||'>;
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
}

export interface VariationLayout {
  readonly width: number;
  readonly height: number;
  readonly fontSize: number;
  readonly table: { readonly x: number; readonly width: number; readonly labelRight: number };
  /** Mép trên hàng x, hàng đạo hàm, hàng hàm số và mép dưới bảng. */
  readonly rows: readonly [number, number, number, number];
  readonly centers: readonly number[];
  readonly columnBoxes: readonly { readonly left: number; readonly right: number }[];
  readonly barHalf: number;
  readonly values: readonly PlacedValue[];
  readonly arrows: readonly PlacedArrow[];
  /** Khoảng mà hàm số không xác định, tô gạch chéo. */
  readonly gaps: readonly { readonly interval: number; readonly left: number; readonly right: number }[];
}

const OUTER = 20;
/** Lề và khoảng cách giữa các mốc: bình thường, và khi khung hẹp đã ở cỡ chữ sàn mà vẫn không vừa. */
const ROOMY = { outer: OUTER, edge: 0.9, interval: 2.8, leastInterval: 36 };
const TIGHT = { outer: 2, edge: 0.4, interval: 2.1, leastInterval: 24 };

/**
 * Độ cao của giá trị ở hai phía mỗi mốc: 0 là đáy, 1 là đỉnh. Theo cách trình bày của SGK, mỗi đoạn
 * tăng đi từ đáy lên đỉnh và mỗi đoạn giảm đi từ đỉnh xuống đáy; mốc giữa đoạn chia đều độ cao.
 */
export function valueLevels({ columns, trends }: VariationModel): readonly { readonly left: number; readonly right: number }[] {
  const levels = columns.map(() => ({ left: 0.5, right: 0.5 }));
  let start = 0;
  while (start < trends.length) {
    if (trends[start] === '||') {
      start += 1;
      continue;
    }
    let end = start;
    let heading: TrendSign = trends[start];
    while (end + 1 < trends.length && !columns[end + 1].split) {
      const next = trends[end + 1];
      if (next === '||' || (next !== '0' && heading !== '0' && next !== heading)) break;
      if (heading === '0') heading = next;
      end += 1;
    }
    const run = trends.slice(start, end + 1);
    const steps = run.filter((sign) => sign !== '0').length;
    const joined = start > 0 && !columns[start].split && trends[start - 1] !== '||';
    const up = heading === '+';
    let done = 0;
    const levelAt = () => (steps === 0 ? (joined ? levels[start].left : 0.5) : up ? done / steps : 1 - done / steps);
    levels[start].right = levelAt();
    if (!columns[start].split) levels[start].left = levels[start].right;
    run.forEach((sign, offset) => {
      if (sign !== '0') done += 1;
      const column = start + offset + 1;
      levels[column].left = levelAt();
      if (!columns[column].split) levels[column].right = levels[column].left;
    });
    start = end + 1;
  }
  return levels;
}

export function layoutVariationTable(input: VariationLayoutInput): VariationLayout {
  const { model, rowLabels, theme, top, latex } = input;
  const { columns, trends } = model;
  const floor = MEDIUM_TUNING_LIMITS[theme.medium].minTextPx.figureLabel;

  /** Đặt cột với một cỡ chữ; `spare` là phần bề rộng còn dư cho mỗi khoảng. */
  const fit = (fontSize: number, space = ROOMY) => {
    const measure = (text: string | undefined) =>
      text === undefined ? { width: 0, height: 0 } : measureMath(text, fontSize, latex);
    const gap = fontSize * 0.45;
    const barHalf = Math.max(2.5, fontSize * 0.15);
    const labelWidth = Math.max(fontSize * 4, ...rowLabels.map((text) => measure(text).width + fontSize * 1.6));
    const sides = columns.map((column, index) => {
      const x = measure(column.x).width / 2;
      const [left, right] = [measure(column.left).width, measure(column.right).width];
      const lean = leanOf(column, trends[index - 1], trends[index]);
      if (column.split) return { left: Math.max(x, left ? barHalf + gap + left : 0), right: Math.max(x, right ? barHalf + gap + right : 0) };
      if (lean) return { left: Math.max(x, lean < 0 ? gap + left : 0), right: Math.max(x, lean > 0 ? gap + right : 0) };
      return { left: Math.max(x, left / 2), right: Math.max(x, left / 2) };
    });
    const content = sides.reduce((sum, side) => sum + side.left + side.right, 0);
    const edge = fontSize * space.edge;
    const least = labelWidth + edge * 2 + content + trends.length * Math.max(space.leastInterval, fontSize * space.interval);
    return { fontSize, measure, gap, barHalf, labelWidth, sides, content, edge, least, outer: space.outer };
  };

  let room = input.width - OUTER * 2;
  let plan = fit(theme.textSizes.label);
  while (plan.least > room && plan.fontSize > floor) plan = fit(Math.max(floor, plan.fontSize - 0.5));
  if (plan.least > room) {
    plan = fit(plan.fontSize, TIGHT);
    room = input.width - TIGHT.outer * 2;
  }
  const { outer, fontSize, measure, gap, barHalf, labelWidth, sides, content, edge } = plan;
  // Chữ đã ở cỡ nhỏ nhất mà vẫn không vừa: hình rộng ra, không để chữ đè nhau.
  const tableWidth = Math.max(room, plan.least);
  const labelRight = outer + labelWidth;
  const between = (tableWidth - labelWidth - edge * 2 - content) / trends.length;

  const centers: number[] = [];
  let cursor = labelRight + edge;
  for (const side of sides) {
    centers.push(cursor + side.left);
    cursor += side.left + side.right + between;
  }

  const tallest = (texts: readonly (string | undefined)[]) => Math.max(fontSize, ...texts.map((text) => measure(text).height));
  const valueHeight = tallest(columns.flatMap(({ left, right }) => [left, right]));
  const rowX = Math.max(fontSize * 2.4, tallest([...columns.map(({ x }) => x), rowLabels[0]]) + fontSize);
  const rowSign = Math.max(fontSize * 2.4, measure(rowLabels[1]).height + fontSize);
  const padding = fontSize * 0.6;
  const leastRow = valueHeight * 2 + padding * 2 + fontSize * 1.9;
  const wanted = (input.height ?? 0) - top - OUTER - rowX - rowSign;
  const natural = Math.max(leastRow, fontSize * 7.5);
  const rowValue = input.height === undefined ? natural : Math.max(leastRow, wanted);
  const rows = [top, top + rowX, top + rowX + rowSign, top + rowX + rowSign + rowValue] as const;

  const levels = valueLevels(model);
  const highest = rows[2] + padding + valueHeight / 2;
  const lowest = rows[3] - padding - valueHeight / 2;
  const yOf = (level: number) => lowest + (highest - lowest) * level;

  const place = (index: number, side: 'left' | 'right'): PlacedValue | undefined => {
    const column = columns[index];
    const text = column[side];
    if (text === undefined) return undefined;
    const box = measure(text);
    const lean = column.split ? (side === 'left' ? -1 : 1) : leanOf(column, trends[index - 1], trends[index]);
    const offset = lean * ((column.split ? barHalf : 0) + gap + box.width / 2);
    return { ...box, column: index, text, x: centers[index] + offset, y: yOf(levels[index][side]) };
  };
  const placed = columns.map((_, index) => ({ left: place(index, 'left'), right: place(index, 'right') }));

  const arrows = trends.flatMap((trend, interval): PlacedArrow[] => {
    const from = placed[interval].right;
    const to = placed[interval + 1].left;
    if (trend === '||' || !from || !to) return [];
    // Mũi tên đi từ cạnh phải của giá trị này tới cạnh trái của giá trị kia nên không bao giờ qua chữ.
    const x1 = from.x + from.width / 2 + gap;
    const x2 = to.x - to.width / 2 - gap;
    const lift = trend === '0' ? 0 : Math.sign(to.y - from.y) * fontSize * 0.25;
    return [{ interval, trend, x1, y1: from.y + lift, x2, y2: to.y - lift }];
  });

  return {
    width: Math.max(input.width, tableWidth + outer * 2),
    height: Math.max(input.height ?? 0, rows[3] + OUTER),
    fontSize,
    table: { x: outer, width: tableWidth, labelRight },
    rows,
    centers,
    columnBoxes: centers.map((center, index) => ({ left: center - sides[index].left, right: center + sides[index].right })),
    barHalf,
    values: placed.flatMap(({ left, right }, index) =>
      columns[index].split ? [left, right].filter((value) => value !== undefined) : left ? [left] : [],
    ),
    arrows,
    gaps: trends.flatMap((trend, interval) =>
      trend === '||' ? [{ interval, left: centers[interval] + barHalf, right: centers[interval + 1] - barHalf }] : [],
    ),
  };
}

/** Giá trị cạnh vùng không xác định đứng lệch về phía hàm số tồn tại: -1 trái, 1 phải, 0 giữa mốc. */
function leanOf(column: VariationColumn, before: TrendSign | undefined, after: TrendSign | undefined): -1 | 0 | 1 {
  if (column.split) return 0;
  if (after === '||' && before !== '||') return -1;
  if (before === '||' && after !== '||') return 1;
  return 0;
}
