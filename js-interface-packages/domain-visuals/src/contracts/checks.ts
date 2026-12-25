import type { ContractIssue } from '@webdocs/scene-renderer/theme';

export type { ContractIssue };

/** Danh sách lỗi đang gom; các hàm `expect…` ghi thêm vào đây và trả về `true` khi giá trị hợp lệ. */
export type IssueList = ContractIssue[];

export interface NumberBounds {
  readonly min?: number;
  readonly max?: number;
  readonly integer?: boolean;
}

export interface CountBounds {
  readonly min?: number;
  readonly max?: number;
}

function describeValue(value: unknown): string {
  if (value === undefined) return 'đang thiếu';
  if (typeof value === 'number') return `đang là ${value}`;
  if (value === null) return 'đang là null';
  if (Array.isArray(value)) return 'đang là danh sách';
  return `đang có kiểu ${typeof value}`;
}

export function expectRecord(
  issues: IssueList,
  value: unknown,
  path: string,
): value is Readonly<Record<string, unknown>> {
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) return true;
  issues.push({ path, message: `Cần một đối tượng dữ liệu, ${describeValue(value)}.` });
  return false;
}

export function expectNumber(
  issues: IssueList,
  value: unknown,
  path: string,
  { min = -Infinity, max = Infinity, integer = false }: NumberBounds = {},
): value is number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    issues.push({ path, message: `Cần một số hữu hạn, ${describeValue(value)}.` });
    return false;
  }
  if (integer && !Number.isInteger(value)) {
    issues.push({ path, message: `Cần số nguyên, đang là ${value}.` });
    return false;
  }
  if (value < min || value > max) {
    const range =
      min === -Infinity ? `không quá ${max}` : max === Infinity ? `từ ${min} trở lên` : `từ ${min} đến ${max}`;
    issues.push({ path, message: `Cần giá trị ${range}, đang là ${value}.` });
    return false;
  }
  return true;
}

export function expectText(issues: IssueList, value: unknown, path: string): value is string {
  if (typeof value === 'string' && value.trim() !== '') return true;
  issues.push({
    path,
    message: value === '' ? 'Nội dung chữ đang trống.' : `Cần nội dung chữ, ${describeValue(value)}.`,
  });
  return false;
}

export function expectOneOf<T extends string>(
  issues: IssueList,
  value: unknown,
  path: string,
  options: readonly T[],
): value is T {
  if ((options as readonly unknown[]).includes(value)) return true;
  issues.push({ path, message: `Chỉ nhận một trong: ${options.join(', ')}.` });
  return false;
}

export function expectList(
  issues: IssueList,
  value: unknown,
  path: string,
  { min = 1, max = Infinity }: CountBounds = {},
): value is readonly unknown[] {
  if (!Array.isArray(value)) {
    issues.push({ path, message: `Cần một danh sách, ${describeValue(value)}.` });
    return false;
  }
  if (value.length < min || value.length > max) {
    const range = max === Infinity ? `ít nhất ${min}` : min === max ? `đúng ${min}` : `từ ${min} đến ${max}`;
    issues.push({ path, message: `Cần ${range} mục, đang có ${value.length}.` });
    return false;
  }
  return true;
}

/** Khóa lạ thường là tên cũ hoặc gõ nhầm; nếu bỏ qua thì dữ liệu mất mà không ai biết. */
export function expectKnownKeys(
  issues: IssueList,
  value: Readonly<Record<string, unknown>>,
  path: string,
  known: readonly string[],
): boolean {
  const unknown = Object.keys(value).filter((key) => !known.includes(key));
  issues.push(
    ...unknown.map((key) => ({
      path: path ? `${path}.${key}` : key,
      message: `Không có thuộc tính này. Các thuộc tính nhận: ${known.join(', ')}.`,
    })),
  );
  return unknown.length === 0;
}
