/** Mô tả dạng dữ liệu để kiểm khi chạy: khóa lạ, trường thiếu, chữ và công thức viết lẫn nhau. */
import { validateDomainVisualData } from '../schemas/index.js';
import { expectKnownKeys, expectList, expectNumber, expectOneOf, expectRecord, expectText, type IssueList } from './checks.js';

export type ValueShape = {
  /**
   * - `text`: chữ thường, được xen `$…$`.
   * - `latex`: chỉ có mã LaTeX, không có dấu `$`.
   * - `raw`: chữ giữ nguyên từng ký tự, ví dụ mã nguồn, tên tệp.
   * - `node`: nội dung React, không kiểm.
   */
  readonly type: 'text' | 'latex' | 'raw' | 'number' | 'boolean' | 'textOrNumber' | 'node';
} | {
  /** Số nguyên từ 1 đến `max`. */
  readonly type: 'ordinal';
  readonly max: number;
} | {
  readonly type: 'option';
  readonly options: readonly string[];
} | {
  readonly type: 'list';
  readonly of: ValueShape;
  /** Khóa được bỏ khi danh sách chỉ có một mục, vì không cần phân biệt. */
  readonly singleMayOmit?: string;
} | {
  readonly type: 'object';
  readonly fields: Readonly<Record<string, FieldShape>>;
  /** Phải có ít nhất một trong các khóa này. */
  readonly anyOf?: readonly string[];
  /** Cho phép viết gọn cả mục bằng một chuỗi. */
  readonly allowText?: boolean;
} | {
  /** Đối tượng có khóa tùy ý, giá trị cùng một dạng. */
  readonly type: 'record';
  readonly of: ValueShape;
} | {
  /** Dữ liệu của một hình trong danh mục, kiểm bằng schema của hình đó. */
  readonly type: 'figure';
  readonly id: string;
};

export type FieldShape = ValueShape & { readonly optional?: boolean };

/** Khóa phải trùng khớp với kiểu `T`; khóa tùy chọn trong `T` phải bọc bằng `optional()`. */
type FieldsOf<T, Keys extends keyof T = keyof T> = {
  readonly [K in Keys]-?: undefined extends T[K]
    ? ValueShape & { readonly optional: true }
    : ValueShape & { readonly optional?: never };
};

export const optional = <S extends ValueShape>(shape: S): S & { readonly optional: true } => ({ ...shape, optional: true });

export const objectOf = <T extends object>(
  fields: FieldsOf<T>,
  rules: { readonly anyOf?: readonly (keyof T & string)[]; readonly allowText?: boolean } = {},
): ValueShape => ({ type: 'object', fields: fields as Readonly<Record<string, FieldShape>>, ...rules });

export const listOf = (of: ValueShape, rules: { readonly singleMayOmit?: string } = {}): ValueShape => ({
  type: 'list',
  of,
  ...rules,
});

/** Dạng này có chữ cho người học đọc hay không; dùng để biết trường nào cần sức chứa ký tự. */
export function hasReadableText(shape: ValueShape): boolean {
  switch (shape.type) {
    case 'text':
      return true;
    case 'list':
    case 'record':
      return hasReadableText(shape.of);
    case 'object':
      return shape.allowText === true || Object.values(shape.fields).some(hasReadableText);
    default:
      return false;
  }
}

/** Dấu `%` chưa thoát: KaTeX coi là chú thích và nuốt phần còn lại của dòng. */
const BARE_PERCENT = /(?<!\\)%/;
/** Lệnh nhận chữ thường làm tham số; phần trong ngoặc không phải công thức. */
const TEXT_ARGUMENT =
  /\\(?:text\w*|math(?:rm|bf|it|sf|tt)|operatorname\*?|ce|pu|begin|end|color|textcolor|htmlClass|class|tag\*?|label)\s*\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\}/g;
/** Khai báo cột của bảng, ví dụ `\begin{array}{ccc}`. */
const ARRAY_COLUMNS = /\\begin\{array\}\s*\{[^{}]*\}/g;
/** Chữ có dấu tiếng Việt. Ký tự Hy Lạp và dấu `×`, `÷` là công thức hợp lệ. */
const VIETNAMESE_LETTER = /(?![A-Za-z])\p{Script=Latin}/u;
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

/** Tích các biến liền nhau như `abc`, `xyz` viết trần là đúng; từ như `mol`, `max` thì không. */
function findBareWord(latex: string): string | undefined {
  const bare = latex.replace(ARRAY_COLUMNS, ' ').replace(TEXT_ARGUMENT, ' ').replace(/\\[A-Za-z]+/g, ' ');
  return bare
    .match(/\p{Script=Latin}+/gu)
    ?.find((word) => VIETNAMESE_LETTER.test(word) || (/[a-z]{3}/.test(word) && !ALPHABET.includes(word)));
}

export function checkLatex(issues: IssueList, latex: string, path: string): void {
  if (latex.includes('$')) {
    issues.push({ path, message: 'Trường LaTeX không được chứa dấu "$".' });
    return;
  }
  if (BARE_PERCENT.test(latex)) {
    issues.push({ path, message: 'Dấu % phải viết là \\%, nếu không phần sau nó sẽ mất.' });
  }
  const word = findBareWord(latex);
  if (word) {
    issues.push({ path, message: `"${word}" là chữ thường; đặt trong \\text{…} hoặc chuyển sang trường chữ.` });
  }
}

export function checkRichText(issues: IssueList, text: string, path: string): void {
  const segments = text.split(/(?<!\\)\$\$?/);
  if (segments.length % 2 === 0) {
    issues.push({ path, message: 'Thiếu một dấu "$" để đóng hoặc mở công thức.' });
    return;
  }
  const command = segments.filter((_, index) => index % 2 === 0).join(' ').match(/\\[A-Za-z]+/)?.[0];
  if (command) issues.push({ path, message: `Lệnh LaTeX "${command}" phải nằm trong $…$.` });
  if (segments.some((segment, index) => index % 2 === 1 && BARE_PERCENT.test(segment))) {
    issues.push({ path, message: 'Dấu % trong công thức phải viết là \\%, nếu không phần sau nó sẽ mất.' });
  }
}

export function checkShape(issues: IssueList, value: unknown, shape: ValueShape, path: string): void {
  switch (shape.type) {
    case 'node':
      return;
    case 'raw':
      expectText(issues, value, path);
      return;
    case 'text':
      if (expectText(issues, value, path)) checkRichText(issues, value, path);
      return;
    case 'latex':
      if (expectText(issues, value, path)) checkLatex(issues, value, path);
      return;
    case 'number':
      expectNumber(issues, value, path);
      return;
    case 'ordinal':
      if (!Number.isInteger(value) || (value as number) < 1 || (value as number) > shape.max) {
        issues.push({ path, message: `Cần số nguyên từ 1 đến ${shape.max}.` });
      }
      return;
    case 'textOrNumber':
      if (typeof value === 'number') expectNumber(issues, value, path);
      else expectText(issues, value, path);
      return;
    case 'boolean':
      if (typeof value !== 'boolean') issues.push({ path, message: 'Chỉ nhận true hoặc false.' });
      return;
    case 'option':
      expectOneOf(issues, value, path, shape.options);
      return;
    case 'list': {
      if (!expectList(issues, value, path, { min: 0 })) return;
      const omit = value.length === 1 ? shape.singleMayOmit : undefined;
      value.forEach((item, index) => checkItem(issues, item, shape.of, `${path}[${index}]`, omit));
      return;
    }
    case 'record':
      if (expectRecord(issues, value, path)) {
        for (const [key, item] of Object.entries(value)) checkShape(issues, item, shape.of, `${path}.${key}`);
      }
      return;
    case 'figure':
      if (expectRecord(issues, value, path)) {
        const { errors } = validateDomainVisualData(shape.id, value);
        issues.push(...errors.map((message) => ({ path, message: `Dữ liệu hình: ${message}.` })));
      }
      return;
    case 'object':
      checkItem(issues, value, shape, path);
  }
}

function checkItem(issues: IssueList, value: unknown, shape: ValueShape, path: string, omit?: string): void {
  if (shape.type !== 'object') return checkShape(issues, value, shape, path);
  if (shape.allowText && typeof value === 'string') return checkShape(issues, value, { type: 'text' }, path);
  if (!expectRecord(issues, value, path)) return;
  expectKnownKeys(issues, value, path, Object.keys(shape.fields));
  for (const [key, field] of Object.entries(shape.fields)) {
    const item = value[key];
    if (item === undefined && (field.optional || key === omit)) continue;
    checkShape(issues, item, field, `${path}.${key}`);
  }
  if (shape.anyOf?.every((key) => value[key] === undefined)) {
    issues.push({ path, message: `Cần ít nhất một trong: ${shape.anyOf.join(', ')}.` });
  }
}
