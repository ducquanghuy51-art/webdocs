import type { SummaryMeasure, SummaryStatItem, SummaryStatsPanelData } from './types.js';

export const MEASURES: readonly SummaryMeasure[] = ['count', 'mean', 'median', 'stdDev', 'variance', 'min', 'max', 'other'];

/** Các cách viết thường gặp của mỗi đại lượng, so sau khi đã chuẩn hóa tên. */
const NAME_PATTERNS: readonly (readonly [SummaryMeasure, RegExp])[] = [
  ['count', /^(n|cỡ mẫu|kích thước mẫu|số quan sát)$/],
  ['mean', /^(x̄|mean|(số |giá trị )?trung bình( cộng)?( mẫu| của mẫu( số liệu)?)?)$/],
  ['median', /^(me|median|(số )?trung vị( mẫu| của mẫu( số liệu)?)?)$/],
  ['stdDev', /^(s|σ|sd|độ lệch chuẩn( .*)?)$/],
  ['variance', /^(s²|σ²|variance|phương sai( .*)?)$/],
  ['min', /^(min|(giá trị )?(nhỏ|bé) nhất)$/],
  ['max', /^(max|(giá trị )?lớn nhất)$/],
];

/** Bỏ khác biệt về cách gõ: công thức TeX, chỉ số dưới, ký hiệu nhắc lại trong ngoặc. */
const plainName = (label: string) =>
  label
    .normalize('NFC')
    .toLowerCase()
    .replace(/\\(?:overline|bar)\s*\{?\s*x\s*\}?/g, 'x̄')
    .replace(/x\u0305/g, 'x̄')
    .replace(/\\sigma/g, 'σ')
    .replace(/[$\\{}]/g, '')
    .replace(/\^\s*2/g, '²')
    .replace(/\bm_e\b/g, 'me')
    .replace(/([sσ])_[a-z0-9]/g, '$1')
    .replace(/\s*\((x̄|me|n|[sσ]²?)\)$/, '')
    .trim();

export const measureOf = ({ label, measure }: SummaryStatItem): SummaryMeasure | undefined => {
  if (measure) return measure;
  const name = plainName(label);
  return NAME_PATTERNS.find(([, pattern]) => pattern.test(name))?.[0];
};

export const hasSpread = ({ stats }: SummaryStatsPanelData) =>
  stats.some((item) => measureOf(item) === 'stdDev' || measureOf(item) === 'variance');

/** Giá trị đúng của đại lượng tính từ số liệu gốc. */
export function computeMeasure(measure: Exclude<SummaryMeasure, 'other'>, data: readonly number[], divisor: 'n' | 'n-1' = 'n'): number {
  const n = data.length;
  const sorted = [...data].sort((a, b) => a - b);
  const mean = data.reduce((sum, value) => sum + value, 0) / n;
  const variance = () => data.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (divisor === 'n' ? n : n - 1);
  switch (measure) {
    case 'count':
      return n;
    case 'mean':
      return mean;
    case 'median':
      return (sorted[Math.floor((n - 1) / 2)] + sorted[Math.floor(n / 2)]) / 2;
    case 'stdDev':
      return Math.sqrt(variance());
    case 'variance':
      return variance();
    case 'min':
      return sorted[0];
    case 'max':
      return sorted[n - 1];
  }
}

export const DIVISOR_NOTE = {
  n: 'Phương sai, độ lệch chuẩn chia cho n.',
  'n-1': 'Phương sai, độ lệch chuẩn chia cho n − 1 (mẫu hiệu chỉnh).',
} as const;
