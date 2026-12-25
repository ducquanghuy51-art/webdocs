/** Phân phối chuẩn tắc và Student, dùng để tính lại giá trị tới hạn, p-value và khoảng tin cậy khi kiểm dữ liệu. */

/** Bỏ trống bậc tự do nghĩa là phân phối chuẩn tắc. */
export type DegreesOfFreedom = number | undefined;

const LANCZOS = [
  676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905,
  -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
];

function logGamma(z: number): number {
  const x = z - 1;
  const base = x + LANCZOS.length - 0.5;
  const series = LANCZOS.reduce((sum, coefficient, index) => sum + coefficient / (x + index + 1), 0.99999999999980993);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(base) - base + Math.log(series);
}

/** Phân số liên tục của hàm beta không đầy đủ (thuật toán Lentz). */
function betaFraction(a: number, b: number, x: number): number {
  const guard = (value: number) => (Math.abs(value) < 1e-300 ? 1e-300 : value);
  let c = 1;
  let d = 1 / guard(1 - ((a + b) * x) / (a + 1));
  let result = d;
  for (let m = 1; m <= 500; m += 1) {
    const even = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m));
    const odd = (-(a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1));
    let step = 1;
    for (const term of [even, odd]) {
      d = 1 / guard(1 + term * d);
      c = guard(1 + term / c);
      step = d * c;
      result *= step;
    }
    if (Math.abs(step - 1) < 1e-15) break;
  }
  return result;
}

function regularizedBeta(a: number, b: number, x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const front = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (front * betaFraction(a, b, x)) / a : 1 - (front * betaFraction(b, a, 1 - x)) / b;
}

/** Xác suất đuôi P(Z > |x|) của phân phối chuẩn tắc: chuỗi lũy thừa ở gần 0, phân số liên tục ở xa. */
function normalTail(x: number): number {
  const z = Math.abs(x);
  const density = Math.exp(-(z * z) / 2) / Math.sqrt(2 * Math.PI);
  if (z < 3) {
    let term = z;
    let sum = z;
    for (let k = 1; Math.abs(term) > 1e-17; k += 1) {
      term *= (z * z) / (2 * k + 1);
      sum += term;
    }
    return 0.5 - density * sum;
  }
  let fraction = 0;
  for (let k = 80; k > 0; k -= 1) fraction = k / (z + fraction);
  return density / (z + fraction);
}

/** P(X > x). */
export function upperTail(x: number, df: DegreesOfFreedom): number {
  const tail = df === undefined ? normalTail(x) : regularizedBeta(df / 2, 0.5, df / (df + x * x)) / 2;
  return x >= 0 ? tail : 1 - tail;
}

/** Số x có P(X > x) = `probability`, với `probability` trong (0; 1). */
export function upperQuantile(probability: number, df: DegreesOfFreedom): number {
  if (probability > 0.5) return -upperQuantile(1 - probability, df);
  let low = 0;
  let high = 1;
  while (upperTail(high, df) > probability) high *= 2;
  for (let i = 0; i < 200 && high - low > 1e-13 * high; i += 1) {
    const middle = (low + high) / 2;
    if (upperTail(middle, df) > probability) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

/** Mật độ xác suất chia cho giá trị lớn nhất, nên luôn bằng 1 tại x = 0. */
export function relativeDensity(x: number, df: DegreesOfFreedom): number {
  return df === undefined ? Math.exp(-(x * x) / 2) : (1 + (x * x) / df) ** (-(df + 1) / 2);
}
