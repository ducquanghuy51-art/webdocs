/**
 * Ký hiệu, vị trí và cấu hình electron cơ bản của 118 nguyên tố, chỉ dùng để kiểm dữ liệu người soạn nhập.
 * Số liệu trong bài lấy từ `fastgeneralchemistry`; test đối chiếu bảng này với gói đó cho mọi Z.
 */
export const ELEMENT_SYMBOLS: readonly string[] = (
  'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr ' +
  'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu ' +
  'Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr ' +
  'Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'
).split(' ');

export const MAX_ATOMIC_NUMBER = ELEMENT_SYMBOLS.length;
/** Tên lớp electron, từ trong ra ngoài. */
export const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'] as const;
export const NOBLE_GASES = { He: 2, Ne: 10, Ar: 18, Kr: 36, Xe: 54, Rn: 86 } as const;
export type NobleGas = keyof typeof NOBLE_GASES;

export interface ElementPosition {
  readonly group: number;
  readonly period: number;
  /** Lanthanide (57–71) và actinide (89–103), xếp ở hai hàng riêng dưới bảng. */
  readonly inFSeries: boolean;
}

export function elementPosition(atomicNumber: number): ElementPosition {
  const ends = [0, ...Object.values(NOBLE_GASES), MAX_ATOMIC_NUMBER];
  const period = ends.findIndex((end) => atomicNumber <= end);
  const order = atomicNumber - ends[period - 1];
  const length = ends[period] - ends[period - 1];
  const inFSeries = length === 32 && order >= 3 && order <= 17;
  if (inFSeries) return { group: 3, period, inFSeries };
  const group = order <= (length === 2 ? 1 : 2) ? order : order + 18 - length;
  return { group, period, inFSeries };
}

/** Phân lớp theo thứ tự điền electron (quy tắc Klechkowski). */
export const SUBSHELL_ORDER = (
  '1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p'
).split(' ') as readonly string[];

/** Số ô lượng tử của phân lớp: s 1, p 3, d 5, f 7. */
export const orbitalCount = (subshell: string): number => 'spdf'.indexOf(subshell[1]) * 2 + 1;

/** Nguyên tử có cấu hình thật khác thứ tự điền; ghi số electron của các phân lớp bị đổi. */
const FILLING_EXCEPTIONS: Readonly<Record<number, Readonly<Record<string, number>>>> = {
  24: { '4s': 1, '3d': 5 },
  29: { '4s': 1, '3d': 10 },
  41: { '5s': 1, '4d': 4 },
  42: { '5s': 1, '4d': 5 },
  44: { '5s': 1, '4d': 7 },
  45: { '5s': 1, '4d': 8 },
  46: { '5s': 0, '4d': 10 },
  47: { '5s': 1, '4d': 10 },
  57: { '4f': 0, '5d': 1 },
  58: { '4f': 1, '5d': 1 },
  64: { '4f': 7, '5d': 1 },
  78: { '6s': 1, '5d': 9 },
  79: { '6s': 1, '5d': 10 },
  89: { '5f': 0, '6d': 1 },
  90: { '5f': 0, '6d': 2 },
  91: { '5f': 2, '6d': 1 },
  92: { '5f': 3, '6d': 1 },
  93: { '5f': 4, '6d': 1 },
  96: { '5f': 7, '6d': 1 },
  103: { '6d': 0, '7p': 1 },
};

/** Số electron của từng phân lớp; phân lớp trống không có mặt. */
export type ElectronConfig = ReadonlyMap<string, number>;

/**
 * Cấu hình ở trạng thái cơ bản. Cation mất electron ở lớp ngoài cùng trước (Fe²⁺ là 3d⁶, không phải 3d⁴4s²);
 * anion nhận thêm electron theo thứ tự điền.
 */
export function groundConfig(atomicNumber: number, charge = 0): ElectronConfig {
  const filled = charge < 0 ? atomicNumber - charge : atomicNumber;
  const config = new Map<string, number>();
  let left = filled;
  for (const subshell of SUBSHELL_ORDER) {
    const count = Math.min(left, orbitalCount(subshell) * 2);
    config.set(subshell, count);
    left -= count;
  }
  for (const [subshell, count] of Object.entries(FILLING_EXCEPTIONS[filled] ?? {})) config.set(subshell, count);

  let toRemove = Math.max(0, charge);
  const outerFirst = [...SUBSHELL_ORDER].sort((a, b) => Number(b[0]) - Number(a[0]) || orbitalCount(b) - orbitalCount(a));
  for (const subshell of outerFirst) {
    const taken = Math.min(toRemove, config.get(subshell)!);
    config.set(subshell, config.get(subshell)! - taken);
    toRemove -= taken;
  }
  return new Map([...config].filter(([, count]) => count > 0));
}

/** Số electron trên từng lớp K, L, M…, tính từ trong ra. */
export function shellCounts(config: ElectronConfig): readonly number[] {
  const shells: number[] = [];
  for (const [subshell, count] of config) {
    const index = Number(subshell[0]) - 1;
    while (shells.length <= index) shells.push(0);
    shells[index] += count;
  }
  return shells;
}

export const sumElectrons = (config: ElectronConfig): number => [...config.values()].reduce((sum, count) => sum + count, 0);

/** Viết cấu hình theo lớp tăng dần: `1s2 2s2 2p6 3s2 3p6 3d5 4s1`. */
export function configNotation(config: ElectronConfig): string {
  return [...config]
    .sort(([a], [b]) => Number(a[0]) - Number(b[0]) || orbitalCount(a) - orbitalCount(b))
    .map(([subshell, count]) => `${subshell}${count}`)
    .join(' ');
}

/** `2` → `2+`, `-1` → `−`; điện tích 0 trả về chuỗi rỗng. */
export function chargeText(charge: number): string {
  if (charge === 0) return '';
  return `${Math.abs(charge) === 1 ? '' : Math.abs(charge)}${charge > 0 ? '+' : '−'}`;
}
