import type { ResolvedTheme } from '../../theme.js';
import { measureLabel } from '../shared/quantity-label.js';
import { formatNumberVi } from '../shared/quantity-text.js';
import type { SpringOscillatorData } from './types.js';

export interface Placed {
  readonly text: string;
  readonly x: number;
  readonly y: number;
}

export function layoutSpringOscillator(data: SpringOscillatorData, theme: ResolvedTheme, width: number, height: number, hasTitle: boolean) {
  const fontSize = theme.textSizes.figureLabel;
  const row = fontSize * 1.5;
  const widthOf = (text: string) => measureLabel(theme, text).width;
  const { massLabel = 'm', springConstantLabel = 'k', period } = data;

  const blockSize = Math.max(40, fontSize * 2.1);
  // Nhãn dài đưa lên dòng thông số; trên hình chỉ còn ký hiệu.
  const onBlock = widthOf(massLabel) <= blockSize - 6 ? massLabel : 'm';
  const onSpring = widthOf(springConstantLabel) <= 72 ? springConstantLabel : 'k';
  const parameters = [
    ...(onSpring === springConstantLabel ? [] : [springConstantLabel]),
    ...(onBlock === massLabel ? [] : [massLabel]),
    `T = ${formatNumberVi(period, 3)} s`,
  ];
  let [x, y] = [16, (hasTitle ? 40 : 4) + row / 2];
  const header: Placed[] = parameters.map((text) => {
    const size = widthOf(text);
    if (x > 16 && x + size > width - 16) [x, y] = [16, y + row];
    const spot = { text, x, y };
    x += size + fontSize * 1.4;
    return spot;
  });

  const top = y + row / 2 + 2;
  const readoutY = height - row / 2 - 4;
  const bottom = height - row - 6;
  const middle = (top + bottom) / 2;

  // Con lắc ở nửa trái, đồ thị ở nửa phải.
  const panel = Math.round(width * 0.52);
  const wallX = 22;
  const minSpring = 36;
  const reach = Math.max(20, Math.min(100, (panel - wallX - minSpring - blockSize - 8) / 2));
  const equilibriumX = wallX + minSpring + reach + blockSize / 2;
  const springGroup = row + blockSize + row;
  const railY = middle - springGroup / 2 + row + blockSize;

  const graphLeft = panel + widthOf('−A') + 12;
  const graphRight = width - widthOf('t') - 22;
  const axisY = (top + row + bottom - row) / 2;
  const half = Math.max(12, Math.min(100, (bottom - top - 2 * row) / 2));

  return {
    header,
    blockSize,
    onBlock,
    onSpring,
    wallX,
    equilibriumX,
    reach,
    restLength: equilibriumX - blockSize / 2 - wallX,
    railY,
    markY: railY + row / 2 + 4,
    readoutY,
    graph: { left: graphLeft, right: graphRight, axisY, half },
    row,
    widthOf,
  };
}
