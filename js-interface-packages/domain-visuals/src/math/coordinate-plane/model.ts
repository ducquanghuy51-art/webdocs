import type { PlotPoint } from '../../contracts/science.js';
import { compileMath } from '../shared/math-text.js';
import type { CoordinateCurveItem, CoordinatePlaneData } from './types.js';

/** Số khoảng khi lấy mẫu một công thức; mỗi khoảng chừng hai điểm ảnh. */
const SAMPLE_STEPS = 240;

/** Hàm của x viết ở vế phải của `y = …`, `f(x) = …`, hoặc viết trần. */
export function functionOf(text: string): ((x: number) => number) | undefined {
  const compiled = compileMath(text.slice(text.lastIndexOf('=') + 1));
  if (!compiled || compiled.variables.some((name) => name !== 'x')) return undefined;
  return (x) => compiled.evaluate({ x });
}

/** Giới hạn hai phía tại `x` khi hàm không xác định ở đó nhưng hai bên tiến về cùng một giá trị. */
function limitAt(valueAt: (x: number) => number, x: number, { yMin, yMax }: CoordinatePlaneData): number | undefined {
  if (Number.isFinite(valueAt(x))) return undefined;
  const step = 1e-7 * Math.max(1, Math.abs(x));
  const [left, right] = [valueAt(x - step), valueAt(x + step)];
  const y = (left + right) / 2;
  return Math.abs(left - right) <= (yMax - yMin) * 1e-4 && y >= yMin && y <= yMax ? y : undefined;
}

export function pointsOf(curve: CoordinateCurveItem, data: CoordinatePlaneData): readonly PlotPoint[] {
  if (curve.expression === undefined) return curve.points;
  const { xMin, xMax } = data;
  const valueAt = functionOf(curve.expression)!;
  return Array.from({ length: SAMPLE_STEPS + 1 }, (_, step) => {
    const x = xMin + ((xMax - xMin) * step) / SAMPLE_STEPS;
    // Ở chỗ khuyết, nét vẽ đi liền tới chấm rỗng đánh dấu chỗ đó.
    return { x, y: limitAt(valueAt, x, data) ?? valueAt(x) };
  });
}

/** Mẫu số thường triệt tiêu ở số đẹp: bội của 1/12 và của π/12. */
const HOLE_STEPS = [1 / 12, Math.PI / 12];

/** Các điểm khuyết của đồ thị, ví dụ (1; 2) của `y = (x^2-1)/(x-1)`. */
export function holesOf(curve: CoordinateCurveItem, data: CoordinatePlaneData): readonly PlotPoint[] {
  if (curve.expression === undefined) return [];
  const { xMin, xMax } = data;
  const valueAt = functionOf(curve.expression)!;
  const holes: PlotPoint[] = [];
  for (const unit of HOLE_STEPS) {
    const [from, to] = [Math.ceil(xMin / unit), Math.floor(xMax / unit)];
    if (to - from > 2000) continue;
    for (let k = from; k <= to; k += 1) {
      const x = unit < 0.1 ? k / 12 : k * unit;
      const y = limitAt(valueAt, x, data);
      if (y !== undefined && !holes.some((hole) => Math.abs(hole.x - x) < 1e-9)) holes.push({ x, y });
    }
  }
  return holes;
}

/** Phần của đoạn thẳng nằm trong khung nhìn (cắt theo Liang–Barsky). */
function clipToFrame(from: PlotPoint, to: PlotPoint, { xMin, xMax, yMin, yMax }: CoordinatePlaneData): readonly [PlotPoint, PlotPoint] | undefined {
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  let [enter, exit] = [0, 1];
  for (const [direction, distance] of [
    [-dx, from.x - xMin],
    [dx, xMax - from.x],
    [-dy, from.y - yMin],
    [dy, yMax - from.y],
  ]) {
    if (direction === 0 && distance < 0) return undefined;
    if (direction < 0) enter = Math.max(enter, distance / direction);
    if (direction > 0) exit = Math.min(exit, distance / direction);
  }
  const at = (ratio: number) => (ratio === 0 ? from : ratio === 1 ? to : { x: from.x + dx * ratio, y: from.y + dy * ratio });
  return exit > enter ? [at(enter), at(exit)] : undefined;
}

/** Tách đường thành các nhánh nằm trong khung; ngắt ở chỗ không xác định và ở tiệm cận đứng. */
export function branchesOf(points: readonly PlotPoint[], data: CoordinatePlaneData): readonly (readonly PlotPoint[])[] {
  const { yMin, yMax } = data;
  const branches: PlotPoint[][] = [];
  points.slice(1).forEach((to, index) => {
    const from = points[index];
    if (!Number.isFinite(from.y) || !Number.isFinite(to.y)) return;
    if ((from.y > yMax && to.y < yMin) || (from.y < yMin && to.y > yMax)) return;
    const part = clipToFrame(from, to, data);
    if (!part) return;
    const last = branches[branches.length - 1];
    if (last && last[last.length - 1] === part[0]) last.push(part[1]);
    else branches.push([...part]);
  });
  return branches;
}

export const isInside = ({ x, y }: PlotPoint, { xMin, xMax, yMin, yMax }: CoordinatePlaneData) =>
  x >= xMin && x <= xMax && y >= yMin && y <= yMax;
