import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectRecord,
  expectText,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import type { GraphCanvasData } from './types.js';

export const graphCanvasSchema: readonly DomainFieldSpec[] = [
  { name: 'nodes', kind: 'array', required: true },
  { name: 'edges', kind: 'array', required: true },
];

export const MAX_NODES = 16;
export const MAX_EDGES = 40;

function expectFlag(issues: IssueList, value: unknown, path: string): void {
  if (value !== undefined && typeof value !== 'boolean') issues.push({ path, message: 'Chỉ nhận true hoặc false.' });
}

export function validateGraphCanvas(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['nodes', 'edges']);
  const { nodes, edges } = input;
  const ids: string[] = [];
  if (expectList(issues, nodes, 'nodes', { max: MAX_NODES })) {
    nodes.forEach((node, index) => {
      const path = `nodes[${index}]`;
      if (!expectRecord(issues, node, path)) return;
      expectKnownKeys(issues, node, path, ['id', 'x', 'y', 'label', 'emphasis']);
      if (expectText(issues, node.id, `${path}.id`)) {
        if (ids.includes(node.id)) issues.push({ path: `${path}.id`, message: `Đã có đỉnh "${node.id}".` });
        ids.push(node.id);
      }
      expectNumber(issues, node.x, `${path}.x`);
      expectNumber(issues, node.y, `${path}.y`);
      if (node.label !== undefined) expectText(issues, node.label, `${path}.label`);
      expectFlag(issues, node.emphasis, `${path}.emphasis`);
    });
  }
  if (expectList(issues, edges, 'edges', { min: 0, max: MAX_EDGES })) {
    edges.forEach((edge, index) => {
      const path = `edges[${index}]`;
      if (!expectRecord(issues, edge, path)) return;
      expectKnownKeys(issues, edge, path, ['from', 'to', 'weight', 'directed', 'emphasis']);
      for (const side of ['from', 'to'] as const) {
        const id = edge[side];
        if (expectText(issues, id, `${path}.${side}`) && !ids.includes(id)) {
          issues.push({ path: `${path}.${side}`, message: `Không có đỉnh "${id}".` });
        }
      }
      if (edge.from !== undefined && edge.from === edge.to) {
        issues.push({ path: `${path}.to`, message: 'Hình này chưa vẽ khuyên (cạnh nối một đỉnh với chính nó).' });
      }
      if (typeof edge.weight === 'number') expectNumber(issues, edge.weight, `${path}.weight`);
      else if (edge.weight !== undefined) expectText(issues, edge.weight, `${path}.weight`);
      expectFlag(issues, edge.directed, `${path}.directed`);
      expectFlag(issues, edge.emphasis, `${path}.emphasis`);
    });
  }
  return issues;
}

const checkDistinct: ScienceRule<GraphCanvasData>['check'] = ({ nodes }) =>
  nodes.flatMap((node, index) => {
    const twin = nodes.slice(0, index).find(({ x, y }) => x === node.x && y === node.y);
    return twin ? [{ path: `nodes[${index}]`, message: `Đỉnh "${node.id}" trùng vị trí với "${twin.id}".` }] : [];
  });

/** Giữa hai đỉnh chỉ có một cạnh vô hướng, hoặc mỗi chiều một cung. */
const checkSimple: ScienceRule<GraphCanvasData>['check'] = ({ edges }) =>
  edges.flatMap((edge, index) => {
    const twin = edges.slice(0, index).findIndex((other) => {
      const same = other.from === edge.from && other.to === edge.to;
      const reversed = other.from === edge.to && other.to === edge.from;
      return same || (reversed && !(other.directed && edge.directed));
    });
    return twin < 0 ? [] : [{ path: `edges[${index}]`, message: `Trùng với edges[${twin}]: hai đỉnh ${edge.from}, ${edge.to} đã được nối.` }];
  });

/** Cạnh thẳng nào cũng dừng ở viền đỉnh, không cắt qua tên đỉnh. */
const checkEdgeEnds: ScienceRule<GraphCanvasData>['checkDrawing'] = ({ segments, boxes }) =>
  segments
    .filter(({ part }) => part === 'edge')
    .flatMap(({ x1, y1, x2, y2 }, index) =>
      boxes
        .filter(({ part }) => part === 'node-label')
        .flatMap((box) => {
          const hit = Array.from({ length: 101 }, (_, i) => i / 100).some((part) => {
            const [x, y] = [x1 + (x2 - x1) * part, y1 + (y2 - y1) * part];
            return x > box.x && x < box.x + box.width && y > box.y && y < box.y + box.height;
          });
          return hit ? [{ path: `edge[${index}]`, message: `Cạnh cắt qua tên đỉnh "${box.text}".` }] : [];
        }),
    );

export const graphCanvasRules: readonly ScienceRule<GraphCanvasData>[] = [
  { id: 'distinct-nodes', statementVi: 'Hai đỉnh khác tên nằm ở hai vị trí khác nhau.', check: checkDistinct },
  { id: 'simple-graph', statementVi: 'Hai đỉnh được nối bằng nhiều nhất một cạnh, hoặc hai cung ngược chiều.', check: checkSimple },
  { id: 'edge-ends', statementVi: 'Cạnh dừng ở viền đỉnh, không cắt qua tên đỉnh.', checkDrawing: checkEdgeEnds },
];
