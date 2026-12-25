import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectOneOf,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { boxesOf, checkCount } from '../shared/drawing-checks.js';
import { optionalNumber, optionalText, uniqueLabels } from '../shared/optional-checks.js';
import { formatVi, roundingTolerance } from '../shared/vi-number.js';
import { MEASURES, computeMeasure, hasSpread, measureOf } from './measures.js';
import { MAX_STATS } from './limits.js';
import type { SummaryStatsPanelData } from './types.js';

export const summaryStatsPanelSchema: readonly DomainFieldSpec[] = [{ name: 'stats', kind: 'array', required: true }];

export function validateSummaryStatsPanel(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['stats', 'data', 'divisor', 'columns', 'subtitle']);
  optionalNumber(issues, input.columns, 'columns', { min: 1, max: 6, integer: true });
  optionalText(issues, input.subtitle, 'subtitle');
  if (input.divisor !== undefined) expectOneOf(issues, input.divisor, 'divisor', ['n', 'n-1']);
  if (input.data !== undefined && expectList(issues, input.data, 'data')) {
    input.data.forEach((value, index) => expectNumber(issues, value, `data[${index}]`));
  }
  if (!expectList(issues, input.stats, 'stats', { max: MAX_STATS })) return issues;
  input.stats.forEach((item, index) => {
    const path = `stats[${index}]`;
    if (!expectRecord(issues, item, path)) return;
    expectKnownKeys(issues, item, path, ['label', 'value', 'unit', 'measure']);
    expectText(issues, item.label, `${path}.label`);
    if (typeof item.value === 'number') expectNumber(issues, item.value, `${path}.value`);
    else expectText(issues, item.value, `${path}.value`);
    optionalText(issues, item.unit, `${path}.unit`);
    if (item.measure !== undefined) expectOneOf(issues, item.measure, `${path}.measure`, MEASURES);
  });
  uniqueLabels(issues, input.stats, 'stats');
  return issues;
}

/** Đối chiếu với số liệu gốc nếu có; không có thì kiểm những điều mọi bộ số liệu đều thỏa. */
const checkValues = (panel: SummaryStatsPanelData): readonly ContractIssue[] => {
  const { stats, data, divisor } = panel;
  if (hasSpread(panel) && divisor === undefined) {
    return [{ path: 'divisor', message: 'Cần ghi phương sai, độ lệch chuẩn chia cho "n" hay "n-1".' }];
  }
  if (data && divisor === 'n-1' && data.length < 2 && hasSpread(panel)) {
    return [{ path: 'data', message: 'Chia cho n − 1 cần ít nhất hai số liệu.' }];
  }
  const issues: ContractIssue[] = [];
  const found = new Map<string, number>();
  stats.forEach((item, index) => {
    const measure = measureOf(item);
    if (measure === 'other') return;
    if (!measure) {
      if (data && typeof item.value === 'number') {
        issues.push({
          path: `stats[${index}].measure`,
          message: `Không nhận ra "${item.label}" là đại lượng nào: ghi measure, hoặc measure "other" nếu nó không tính từ số liệu.`,
        });
      }
      return;
    }
    const path = `stats[${index}].value`;
    const { value } = item;
    if (typeof value !== 'number') {
      issues.push({ path, message: 'Đại lượng thống kê này phải là số để kiểm được.' });
      return;
    }
    found.set(measure, value);
    if (measure === 'count' && (!Number.isInteger(value) || value < 1)) {
      issues.push({ path, message: `Cỡ mẫu phải là số nguyên dương, đang là ${formatVi(value)}.` });
    } else if ((measure === 'stdDev' || measure === 'variance') && value < 0) {
      issues.push({ path, message: 'Độ phân tán không thể âm.' });
    } else if (data) {
      const actual = computeMeasure(measure, data, divisor);
      const tolerance = measure === 'count' ? 0 : roundingTolerance(value, Math.max(0.005, Math.abs(actual) * 0.005));
      if (Math.abs(value - actual) > tolerance) {
        issues.push({ path, message: `Tính từ số liệu được ${formatVi(actual)}, đang ghi ${formatVi(value)}.` });
      }
    }
  });
  if (issues.length > 0 || data) return issues;

  const [min, max, stdDev, variance] = ['min', 'max', 'stdDev', 'variance'].map((name) => found.get(name));
  stats.forEach((item, index) => {
    const measure = measureOf(item);
    const value = item.value as number;
    if ((measure === 'mean' || measure === 'median') && ((min !== undefined && value < min) || (max !== undefined && value > max))) {
      issues.push({ path: `stats[${index}].value`, message: 'Trung bình và trung vị phải nằm giữa giá trị nhỏ nhất và lớn nhất.' });
    }
    if (measure === 'variance' && stdDev !== undefined && variance !== undefined) {
      // Cả hai số đều đã làm tròn nên cho lệch 2%.
      if (Math.abs(stdDev ** 2 - variance) > Math.max(0.02 * variance, 0.01)) {
        issues.push({ path: `stats[${index}].value`, message: `Phương sai phải bằng bình phương độ lệch chuẩn (${formatVi(stdDev ** 2)}).` });
      }
    }
  });
  if (min !== undefined && max !== undefined && min > max) issues.push({ path: 'stats', message: 'Giá trị nhỏ nhất lớn hơn giá trị lớn nhất.' });
  return issues;
};

export const summaryStatsPanelScienceRules: readonly ScienceRule<SummaryStatsPanelData>[] = [
  {
    id: 'statistics-match-data',
    statementVi: 'Các đại lượng khớp số liệu gốc; độ phân tán ghi rõ chia n hay n − 1.',
    check: checkValues,
    checkDrawing: (drawing, { stats }) => {
      const cards = boxesOf(drawing, 'card');
      return cards.length === 0 ? [] : checkCount('card', cards.length, stats.length);
    },
  },
];
