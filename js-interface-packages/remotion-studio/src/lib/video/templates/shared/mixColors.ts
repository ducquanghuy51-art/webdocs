import {interpolateColors} from 'remotion';

/** Màu nằm giữa hai màu, viết dạng `#rrggbb` vì KaTeX không đọc được `rgba()`. */
export function mixColors(from: string, to: string, amount: number): string {
  const mixed = interpolateColors(Math.max(0, Math.min(1, amount)), [0, 1], [from, to]);
  const channels = mixed.match(/[\d.]+/g) ?? [];
  return `#${channels
    .slice(0, 3)
    .map((channel) => Math.round(Number(channel)).toString(16).padStart(2, '0'))
    .join('')}`;
}
