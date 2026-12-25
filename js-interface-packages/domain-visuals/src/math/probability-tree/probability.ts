/** Đọc xác suất viết bằng chữ và tính xác suất đồng thời theo từng đường đi. */
import { compileMath, formatNumberVi, type MathExpression } from '../shared/math-text.js';
import type { ProbabilityTreeNode } from './types.js';

export interface Probability {
  readonly expression: MathExpression;
  /** Sai số cho phép do làm tròn: nửa đơn vị ở chữ số thập phân cuối đã viết. */
  readonly slack: number;
}

export function readProbability(text: string): Probability | undefined {
  const percent = text.trim().endsWith('%');
  const body = percent ? text.trim().slice(0, -1) : text.trim();
  const expression = compileMath(percent ? `(${body})/100` : body);
  if (!expression) return undefined;
  const decimals = /^\d+[.,](\d+)$/.exec(body)?.[1].length;
  // Số có từ ba chữ số thập phân (0,333) được coi là làm tròn; ít hơn phải đúng tuyệt đối.
  const rounded = decimals !== undefined && decimals >= 3 ? 0.5 * 10 ** -(decimals + (percent ? 2 : 0)) : 0;
  return { expression, slack: rounded + 1e-9 };
}

/** Giá trị số, `undefined` khi còn tham số. */
export function numericValue(text: string | undefined): number | undefined {
  const found = text === undefined ? undefined : readProbability(text);
  return found && found.expression.variables.length === 0 ? found.expression.evaluate({}) : undefined;
}

export interface Leaf {
  readonly node: ProbabilityTreeNode;
  readonly path: string;
  readonly names: readonly string[];
  /** `undefined` khi trên đường đi có nhánh không ghi số. */
  readonly joint?: number;
}

export function leavesOf(node: ProbabilityTreeNode, path = 'root', names: readonly string[] = [], joint: number | undefined = 1): readonly Leaf[] {
  if (!node.children?.length) return [{ node, path, names, joint }];
  return node.children.flatMap((child, i) => {
    const value = numericValue(child.probability);
    return leavesOf(child, `${path}.children[${i}]`, [...names, child.label], joint === undefined || value === undefined ? undefined : joint * value);
  });
}

/** Con số mà nhãn lá nêu ra: phần sau dấu `=`, hoặc cả nhãn khi là số thập phân, phân số, phần trăm. */
export function claimedJoint(label: string): Probability | undefined {
  const tail = label.includes('=') ? label.slice(label.lastIndexOf('=') + 1) : /^\s*\d+\s*([.,/]\s*\d+|%)\s*%?\s*$/.test(label) ? label : undefined;
  const found = tail === undefined ? undefined : readProbability(tail);
  return found && found.expression.variables.length === 0 ? found : undefined;
}

export const probabilityText = (value: number) => formatNumberVi(value, 4);
