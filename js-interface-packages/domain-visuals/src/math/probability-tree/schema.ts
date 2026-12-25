import { expectKnownKeys, expectList, expectOneOf, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DrawnSegment } from '../../contracts/science.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { claimedJoint, leavesOf, probabilityText, readProbability } from './probability.js';
import type { ProbabilityTreeData, ProbabilityTreeNode } from './types.js';
import { MAX_DEPTH, MAX_LEAVES } from './limits.js';

export const probabilityTreeSchema: readonly DomainFieldSpec[] = [{ name: 'root', kind: 'object', required: true }];

export function validateProbabilityTree(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['root', 'orientation']);
  if (input.orientation !== undefined) expectOneOf(issues, input.orientation, 'orientation', ['horizontal', 'vertical']);
  const ids = new Set<string>();
  let leaves = 0;
  const visit = (node: unknown, path: string, depth: number): void => {
    if (!expectRecord(issues, node, path)) return;
    expectKnownKeys(issues, node, path, ['id', 'label', 'outcome', 'probability', 'children', 'emphasis']);
    if (expectText(issues, node.id, `${path}.id`)) {
      if (ids.has(node.id)) issues.push({ path: `${path}.id`, message: `Mã nút "${node.id}" bị trùng.` });
      ids.add(node.id);
    }
    expectText(issues, node.label, `${path}.label`);
    if (node.outcome !== undefined) expectText(issues, node.outcome, `${path}.outcome`);
    if (node.probability !== undefined) expectText(issues, node.probability, `${path}.probability`);
    if (node.emphasis !== undefined && typeof node.emphasis !== 'boolean') issues.push({ path: `${path}.emphasis`, message: 'Chỉ nhận true hoặc false.' });
    if (node.children !== undefined && expectList(issues, node.children, `${path}.children`, { min: 0, max: 8 }) && node.children.length > 0) {
      if (depth >= MAX_DEPTH) issues.push({ path: `${path}.children`, message: `Cây chỉ vẽ được ${MAX_DEPTH} tầng nhánh.` });
      else node.children.forEach((child, i) => visit(child, `${path}.children[${i}]`, depth + 1));
    } else {
      leaves += 1;
    }
  };
  visit(input.root, 'root', 0);
  if (leaves > MAX_LEAVES) issues.push({ path: 'root', message: `Cây có ${leaves} kết cục; chỉ vẽ được ${MAX_LEAVES}.` });
  return issues;
}

/** Mọi nút có nhánh con, kèm đường dẫn. */
function branchings(node: ProbabilityTreeNode, path = 'root'): readonly (readonly [readonly ProbabilityTreeNode[], string])[] {
  if (!node.children?.length) return [];
  return [[node.children, path], ...node.children.flatMap((child, i) => branchings(child, `${path}.children[${i}]`))];
}

function distance(x: number, y: number, { x1, y1, x2, y2 }: DrawnSegment): number {
  const t = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / ((x2 - x1) ** 2 + (y2 - y1) ** 2 || 1)));
  return Math.hypot(x - x1 - t * (x2 - x1), y - y1 - t * (y2 - y1));
}

/** Nhãn chỉ nêu một xác suất (`0,4`, `40%`, `P(A∩B)=0,42`) thì không cho biết nhánh là biến cố nào. */
const NOT_AN_EVENT = /^\s*(?:P\s*\(.*=.*|\d+(?:[.,/]\d+)\s*%?|\d+\s*%)\s*$/;

export const probabilityTreeRules: readonly ScienceRule<ProbabilityTreeData>[] = [
  {
    id: 'every-branch-names-its-event',
    statementVi: 'Mỗi nhánh ghi tên biến cố; xác suất đồng thời ở lá ghi riêng ở outcome.',
    check: ({ root }) =>
      branchings(root).flatMap(([children, path]) =>
        children.flatMap((child, i) =>
          NOT_AN_EVENT.test(child.label)
            ? [{ path: `${path}.children[${i}].label`, message: `"${child.label}" không phải tên biến cố; hãy ghi tên ở label, xác suất đồng thời ở outcome.` }]
            : [],
        ),
      ),
  },
  {
    id: 'probability-between-zero-and-one',
    statementVi: 'Mỗi xác suất là một số từ 0 đến 1.',
    check: ({ root }) =>
      branchings(root).flatMap(([children, path]) =>
        children.flatMap((child, i) => {
          if (child.probability === undefined) return [];
          const found = readProbability(child.probability);
          const at = `${path}.children[${i}].probability`;
          if (!found) return [{ path: at, message: `Không đọc được xác suất "${child.probability}".` }];
          if (found.expression.variables.length) return [];
          const value = found.expression.evaluate({});
          return value >= 0 && value <= 1 ? [] : [{ path: at, message: `Xác suất ${child.probability} nằm ngoài đoạn [0; 1].` }];
        }),
      ),
  },
  {
    id: 'branches-sum-to-one',
    statementVi: 'Tổng xác suất các nhánh đi ra từ một nút bằng 1.',
    check: ({ root }) =>
      branchings(root).flatMap(([children, path]) => {
        if (children.every((child) => child.probability === undefined)) return [];
        const found = children.map((child) => (child.probability === undefined ? undefined : readProbability(child.probability)));
        if (found.some((item) => !item)) return [{ path: `${path}.children`, message: 'Mọi nhánh cùng gốc phải ghi xác suất đọc được.' }];
        const slack = found.reduce((sum, item) => sum + item!.slack, 0);
        // Xác suất theo tham số được thử ở hai giá trị của tham số.
        const totals = [0.3, 0.7].map((probe) =>
          found.reduce((sum, item) => sum + item!.expression.evaluate(Object.fromEntries(item!.expression.variables.map((name) => [name, probe]))), 0),
        );
        const wrong = totals.find((total) => Math.abs(total - 1) > slack);
        return wrong === undefined ? [] : [{ path: `${path}.children`, message: `Tổng xác suất các nhánh là ${probabilityText(wrong)}, phải bằng 1.` }];
      }),
  },
  {
    id: 'joint-probability-is-the-product',
    statementVi: 'Xác suất đồng thời ghi ở lá bằng tích các xác suất trên đường đi.',
    check: ({ root }) =>
      leavesOf(root).flatMap(({ node, path, joint }) => {
        const claimed = node.outcome === undefined ? undefined : claimedJoint(node.outcome);
        if (!claimed || joint === undefined) return [];
        const value = claimed.expression.evaluate({});
        return Math.abs(value - joint) <= claimed.slack
          ? []
          : [{ path: `${path}.outcome`, message: `Tích trên đường đi là ${probabilityText(joint)}, kết cục đang ghi ${probabilityText(value)}.` }];
      }),
  },
  {
    id: 'probability-sits-on-its-branch',
    statementVi: 'Mỗi xác suất nằm trên đúng nhánh của nó.',
    checkDrawing: ({ boxes, segments }) => {
      const branches = segments.filter((segment) => segment.part.startsWith('branch-'));
      return boxes
        .filter((box) => box.part.startsWith('probability-'))
        .flatMap((box) => {
          const own = branches.find((segment) => segment.part.slice(7) === box.part.slice(12));
          return own && distance(box.x + box.width / 2, box.y + box.height / 2, own) < 2
            ? []
            : [{ path: box.part, message: `Xác suất "${box.text}" không nằm trên nhánh của nó.` }];
        });
    },
  },
];
