import type { ContractIssue } from '../../contracts/checks.js';
import type { DrawnBox, DrawnFigure } from '../../contracts/science.js';

/** Một giá trị trong dữ liệu và chỗ nó được vẽ, tính bằng px trên một trục. */
export interface DrawnValue {
  readonly path: string;
  readonly value: number;
  readonly at: number;
}

const TOLERANCE_PX = 1;

export const centerX = (box: DrawnBox) => box.x + box.width / 2;
export const centerY = (box: DrawnBox) => box.y + box.height / 2;
export const boxesOf = ({ boxes }: DrawnFigure, part: string) => boxes.filter((box) => box.part === part);
export const segmentsOf = ({ segments }: DrawnFigure, part: string) => segments.filter((segment) => segment.part === part);

export function checkCount(part: string, found: number, expected: number): readonly ContractIssue[] {
  return found === expected ? [] : [{ path: part, message: `Hình phải có ${expected} phần "${part}", đang có ${found}.` }];
}

/**
 * Mọi giá trị phải nằm trên cùng một trục tuyến tính, tăng về phía `direction`.
 * Tỉ lệ suy ra từ hai giá trị xa nhau nhất, nên một phần vẽ lệch sẽ lộ ra.
 */
export function checkLinearScale(values: readonly DrawnValue[], direction: 'right' | 'up'): readonly ContractIssue[] {
  if (values.length < 2) return [];
  const low = values.reduce((best, item) => (item.value < best.value ? item : best));
  const high = values.reduce((best, item) => (item.value > best.value ? item : best));
  const span = high.value - low.value;
  const slope = span > 0 ? (high.at - low.at) / span : 0;
  if (span > 0 && (direction === 'right' ? slope <= 0 : slope >= 0)) {
    return [{ path: high.path, message: `Giá trị ${high.value} vẽ ngược chiều trục so với ${low.value}.` }];
  }
  return values.flatMap(({ path, value, at }) => {
    const expected = low.at + slope * (value - low.value);
    return Math.abs(at - expected) <= TOLERANCE_PX
      ? []
      : [{ path, message: `Giá trị ${value} vẽ ở ${at.toFixed(1)}px, đúng tỉ lệ phải ở ${expected.toFixed(1)}px.` }];
  });
}
