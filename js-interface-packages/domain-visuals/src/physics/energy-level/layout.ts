import type { ResolvedTheme } from '../../theme.js';
import { measureLabel } from '../shared/quantity-label.js';
import { energyText } from './model.js';
import type { EnergyLevelData } from './types.js';

export interface EnergyLayout {
  readonly left: number;
  readonly right: number;
  readonly levels: readonly { readonly y: number; readonly labelY: number }[];
  readonly arrows: readonly { readonly x: number; readonly text?: string; readonly labelY: number }[];
  /** Nhiều chuyển dời quá thì mũi tên chỉ mang số thứ tự, nội dung nằm ở chú giải. */
  readonly legend: readonly { readonly x: number; readonly y: number; readonly text: string }[];
  readonly noteY?: number;
}

/** Đẩy các nhãn ra cách nhau ít nhất `gap`, lệch khỏi chỗ gốc ít nhất có thể. */
function spread(ys: readonly number[], gap: number, min: number, max: number): number[] {
  const order = ys.map((y, index) => ({ y, index })).sort((a, b) => a.y - b.y);
  const groups: { middle: number; items: typeof order }[] = [];
  for (const item of order) {
    let group = { middle: item.y, items: [item] };
    for (let previous = groups[groups.length - 1]; previous; previous = groups[groups.length - 1]) {
      const room = ((previous.items.length + group.items.length) * gap) / 2;
      if (group.middle - previous.middle >= room) break;
      groups.pop();
      const items = [...previous.items, ...group.items];
      group = { items, middle: items.reduce((sum, { y }) => sum + y, 0) / items.length };
    }
    const half = ((group.items.length - 1) * gap) / 2;
    groups.push({ ...group, middle: Math.min(max - half, Math.max(min + half, group.middle)) });
  }
  const result = [...ys];
  for (const { middle, items } of groups) {
    items.forEach(({ index }, i) => {
      result[index] = middle + (i - (items.length - 1) / 2) * gap;
    });
  }
  return result;
}

export function layoutEnergyLevel(
  { levels, transitions = [] }: EnergyLevelData,
  theme: ResolvedTheme,
  width: number,
  height: number,
  hasTitle: boolean,
): EnergyLayout {
  const fontSize = theme.textSizes.figureLabel;
  const row = fontSize * 1.3;
  const widthOf = (text: string) => measureLabel(theme, text).width;
  const elbow = 22;
  const left = 10 + Math.max(...levels.map(({ label }) => widthOf(label))) + elbow;
  const right = width - 10 - Math.max(...levels.map(({ energyEv }) => widthOf(energyText(energyEv)))) - elbow;

  const texts = transitions.map(({ label }) => label);
  const pad = 8;
  const needed = texts.reduce((sum, text) => sum + (text ? widthOf(text) + 2 * pad + fontSize * 0.5 : fontSize * 1.6), 0);
  const useLegend = needed > right - left;
  const entries = useLegend ? texts.flatMap((text, index) => (text ? [`(${index + 1}) ${text}`] : [])) : [];

  // Chú giải xếp thành hàng, canh giữa.
  const rows: string[][] = [];
  const rowWidth = (items: readonly string[]) => items.reduce((sum, text) => sum + widthOf(text) + 18, -18);
  for (const entry of entries) {
    const last = rows[rows.length - 1];
    if (last && rowWidth([...last, entry]) <= width - 24) last.push(entry);
    else rows.push([entry]);
  }

  const top = (hasTitle ? 42 : 8) + row / 2;
  const bottomWith = (note: boolean) => height - 8 - row / 2 - (rows.length + (note ? 1 : 0)) * row;
  const order = levels.map((_, index) => index).sort((a, b) => levels[b].energyEv - levels[a].energyEv);
  const gaps = order.slice(1).map((index, i) => levels[order[i]].energyEv - levels[index].energyEv);
  const span = gaps.reduce((sum, gap) => sum + gap, 0);

  // Đúng thang khi mọi vạch còn tách nhau; không thì nới các khoảng quá hẹp và ghi chú.
  const lineGap = theme.stroke.primary + 3;
  const toScale = gaps.every((gap) => (gap / (span || 1)) * (bottomWith(false) - top) >= lineGap);
  const bottom = bottomWith(!toScale);
  const least = toScale ? 0 : Math.min(row, (bottom - top) / gaps.length);
  let factor = (bottom - top) / (span || 1);
  if (!toScale) {
    let low = 0;
    for (let high = factor, i = 0; i < 40; i += 1) {
      factor = (low + high) / 2;
      if (gaps.reduce((sum, gap) => sum + Math.max(least, gap * factor), 0) > bottom - top) high = factor;
      else low = factor;
    }
    factor = low;
  }
  const ys: number[] = [];
  let y = levels.length === 1 ? (top + bottom) / 2 : top;
  order.forEach((index, i) => {
    if (i > 0) y += Math.max(least, gaps[i - 1] * factor);
    ys[index] = y;
  });
  const labelYs = spread(ys, row, top, bottom);

  const room = (right - left - (useLegend ? 0 : needed)) / Math.max(1, transitions.length);
  let cursor = left;
  const arrows = transitions.map(({ fromIndex, toIndex }, index) => {
    const own = useLegend ? 0 : texts[index] ? widthOf(texts[index]) + 2 * pad + fontSize * 0.5 : fontSize * 1.6;
    const x = useLegend ? cursor + room / 2 - fontSize * 0.5 : cursor + room / 2 + fontSize * 0.25 + (texts[index] ? 0 : fontSize * 0.55);
    cursor += own + room;
    // Nhãn nằm trong khoảng trống rộng nhất mà mũi tên đi qua, để không vạch mức nào cắt chữ.
    const [from, to] = [ys[fromIndex], ys[toIndex]].sort((a, b) => a - b);
    const stops = ys.filter((value) => value >= from && value <= to).sort((a, b) => a - b);
    const widest = stops.slice(1).reduce((best, value, i) => (value - stops[i] >= best[1] - best[0] - 0.5 ? [stops[i], value] : best), [from, from]);
    return {
      x,
      text: texts[index] && useLegend ? `(${index + 1})` : texts[index],
      labelY: (widest[0] + widest[1]) / 2,
    };
  });

  const legend = rows.flatMap((items, index) => {
    let x = (width - rowWidth(items)) / 2;
    return items.map((text) => {
      const start = x;
      x += widthOf(text) + 18;
      return { x: start, y: height - 8 - row / 2 - (rows.length - 1 - index) * row, text };
    });
  });
  return {
    left,
    right,
    levels: ys.map((value, index) => ({ y: value, labelY: labelYs[index] })),
    arrows,
    legend,
    noteY: toScale ? undefined : height - 8 - row / 2 - rows.length * row,
  };
}

