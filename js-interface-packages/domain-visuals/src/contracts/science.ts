/** Kiểu và phép kiểm khoa học dùng chung giữa nhiều hình. */
import type { ContractIssue } from './checks.js';

// ── Đường trên đồ thị ────────────────────────────────────────────────────

export interface PlotPoint {
  readonly x: number;
  readonly y: number;
}

/**
 * - `curve`: đồ thị của một hàm trơn. Các điểm là mẫu lấy trên hàm, vẽ thành đường cong.
 * - `data`: số đo hoặc đường gấp khúc như `y = |x|`. Các điểm là chính dữ liệu, nối bằng đoạn thẳng.
 */
export interface PlotSeries {
  readonly kind: 'curve' | 'data';
  readonly label?: string;
  readonly points: readonly PlotPoint[];
}

/** Ít hơn số điểm này thì đường cong vẽ ra nhìn thấy gãy. */
export const MIN_CURVE_POINTS = 24;

export function checkPlotSeries({ kind, points }: PlotSeries, path: string): readonly ContractIssue[] {
  if (kind === 'data') {
    return points.length > 0 ? [] : [{ path: `${path}.points`, message: 'Chưa có điểm nào.' }];
  }
  return points.length >= MIN_CURVE_POINTS
    ? []
    : [
        {
          path: `${path}.points`,
          message: `Đường cong cần từ ${MIN_CURVE_POINTS} điểm, đang có ${points.length}. Nếu là số đo hoặc đường gấp khúc, đặt kind là "data".`,
        },
      ];
}

// ── Dấu của biểu thức ────────────────────────────────────────────────────

export type IntervalSign = '+' | '-';
/** `||`: biểu thức không xác định tại điểm đó. */
export type PointSign = IntervalSign | '0' | '||';

/** Tích và thương các đa thức; `[1, 0, -2]` là `x² − 2`. Biểu thức dạng khác thì tính dấu bằng `fastcalc`. */
export interface FactoredExpression {
  readonly factors: readonly { readonly coefficients: readonly number[]; readonly inDenominator?: boolean }[];
}

export interface SignPattern {
  /** Dấu trên từng khoảng, từ −∞ đến +∞. */
  readonly intervals: readonly IntervalSign[];
  /** Dấu tại từng mốc. */
  readonly points: readonly PointSign[];
}

/** Sai số tương đối còn coi là 0, để mốc vô tỉ như √2 không bị coi là khác 0. */
const ZERO_TOLERANCE = 1e-9;
const SAMPLES_PER_INTERVAL = 64;

export function signAt({ factors }: FactoredExpression, x: number): PointSign {
  let positive = true;
  let zero = false;
  for (const { coefficients, inDenominator } of factors) {
    const terms = coefficients.map((value, index) => value * x ** (coefficients.length - 1 - index));
    const total = terms.reduce((sum, term) => sum + term, 0);
    const scale = terms.reduce((sum, term) => sum + Math.abs(term), 0);
    if (Math.abs(total) <= scale * ZERO_TOLERANCE) {
      if (inDenominator) return '||';
      zero = true;
    } else if (total < 0) {
      positive = !positive;
    }
  }
  if (zero) return '0';
  return positive ? '+' : '-';
}

/** Mọi nghiệm thực của các nhân tử đều nằm trong khoảng (−R, R), R là số trả về (chặn Cauchy). */
function rootBound({ factors }: FactoredExpression): number {
  return Math.max(
    1,
    ...factors.map(({ coefficients }) => {
      const lead = coefficients.find((value) => value !== 0) ?? 1;
      return 1 + Math.max(...coefficients.map((value) => Math.abs(value / lead)));
    }),
  );
}

/** Tính lại dấu từ biểu thức rồi so với dấu đã khai. `marks` là các mốc hữu hạn, tăng dần. */
export function checkSigns(
  expression: FactoredExpression,
  marks: readonly number[],
  { intervals, points }: SignPattern,
  path: string,
): readonly ContractIssue[] {
  const issues: ContractIssue[] = [];
  if (intervals.length !== marks.length + 1) {
    issues.push({ path: `${path}.intervals`, message: `Cần ${marks.length + 1} dấu, đang có ${intervals.length}.` });
  }
  if (points.length !== marks.length) {
    issues.push({ path: `${path}.points`, message: `Cần ${marks.length} dấu, đang có ${points.length}.` });
  }
  if (issues.length > 0) return issues;

  const reach = Math.max(rootBound(expression), ...marks.map(Math.abs)) + 1;
  const ends = [-reach, ...marks, reach];
  intervals.forEach((declared, index) => {
    const [from, to] = [ends[index], ends[index + 1]];
    const found = new Set(
      Array.from({ length: SAMPLES_PER_INTERVAL }, (_, step) =>
        signAt(expression, from + ((to - from) * (step + 0.5)) / SAMPLES_PER_INTERVAL),
      ),
    );
    if (found.has('+') && found.has('-')) {
      issues.push({ path: `${path}.intervals[${index}]`, message: 'Dấu đổi bên trong khoảng này: đang thiếu một mốc.' });
    } else if (!found.has(declared)) {
      issues.push({ path: `${path}.intervals[${index}]`, message: `Dấu đúng là "${[...found][0]}", đang ghi "${declared}".` });
    }
  });
  marks.forEach((mark, index) => {
    const actual = signAt(expression, mark);
    if (actual !== points[index]) {
      issues.push({ path: `${path}.points[${index}]`, message: `Tại ${mark}, dấu đúng là "${actual}", đang ghi "${points[index]}".` });
    }
  });
  return issues;
}

// ── Hình đã vẽ ───────────────────────────────────────────────────────────

export interface DrawnBox {
  /** Giá trị `data-part` của phần tử. */
  readonly part: string;
  readonly text?: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface DrawnSegment {
  readonly part: string;
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
}

/**
 * Số đo của hình sau khi trình duyệt vẽ, theo tọa độ của `viewBox` (trục y hướng xuống).
 * Cổng kiểm đo bằng `getBBox` rồi truyền vào đây; `domain-visuals` không tự mở trình duyệt.
 */
export interface DrawnFigure {
  readonly width: number;
  readonly height: number;
  readonly svg: string;
  readonly boxes: readonly DrawnBox[];
  readonly segments: readonly DrawnSegment[];
}

/** Lề cho sai số làm tròn khi đo chữ. */
const CLIP_TOLERANCE = 1;

/** Chữ nằm ngoài khung sẽ bị cắt mất khi hiện lên. */
export function checkLabelsInFrame({ width, height, boxes }: DrawnFigure): readonly ContractIssue[] {
  return boxes
    .filter(
      (box) =>
        box.text !== undefined &&
        (box.x < -CLIP_TOLERANCE ||
          box.y < -CLIP_TOLERANCE ||
          box.x + box.width > width + CLIP_TOLERANCE ||
          box.y + box.height > height + CLIP_TOLERANCE),
    )
    .map((box) => ({ path: box.part, message: `Nhãn "${box.text}" bị cắt ở mép hình.` }));
}
