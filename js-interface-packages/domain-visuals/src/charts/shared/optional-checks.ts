import { expectNumber, expectText, type IssueList, type NumberBounds } from '../../contracts/checks.js';

/** Các phép kiểm cho trường tùy chọn: bỏ trống là hợp lệ, có ghi thì phải đúng. */
export function optionalNumber(issues: IssueList, value: unknown, path: string, bounds?: NumberBounds): value is number {
  return value !== undefined && expectNumber(issues, value, path, bounds);
}

export function optionalText(issues: IssueList, value: unknown, path: string): void {
  if (value !== undefined) expectText(issues, value, path);
}

export function optionalBoolean(issues: IssueList, value: unknown, path: string): void {
  if (value !== undefined && typeof value !== 'boolean') issues.push({ path, message: 'Chỉ nhận true hoặc false.' });
}

/** Miền trục do người soạn chọn: đúng hai số, số sau lớn hơn số trước. */
export function optionalDomain(issues: IssueList, value: unknown, path: string): void {
  if (value === undefined) return;
  if (!Array.isArray(value) || value.length !== 2) {
    issues.push({ path, message: 'Cần đúng hai số: đầu trục và cuối trục.' });
    return;
  }
  const valid = value.map((end, index) => expectNumber(issues, end, `${path}[${index}]`)).every(Boolean);
  if (valid && value[1] <= value[0]) issues.push({ path, message: `Cuối trục (${value[1]}) phải lớn hơn đầu trục (${value[0]}).` });
}

/** Tên trùng nhau thì người đọc không biết phần nào của hình ứng với tên nào. */
export function uniqueLabels(issues: IssueList, items: readonly unknown[], path: string): void {
  const labels = items.map((item) => (item as { label?: unknown } | null)?.label);
  labels.forEach((label, index) => {
    if (typeof label === 'string' && labels.indexOf(label) !== index) {
      issues.push({ path: `${path}[${index}].label`, message: `Tên "${label}" đã dùng ở mục khác.` });
    }
  });
}
