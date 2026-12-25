import type { DomainFieldSpec } from '../../schemas/index.js';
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
import { ELEMENT_SYMBOLS, MAX_ATOMIC_NUMBER, elementPosition } from '../shared/elements.js';
import type { PeriodicTableHighlightData } from './types.js';

export const periodicTableHighlightFieldSpecs: readonly DomainFieldSpec[] = [{ name: 'highlighted', kind: 'array', required: true }];

/** Phần chú giải nằm ở khoảng trống phía trên bảng, chỉ đủ chỗ cho bấy nhiêu ghi chú. */
export const periodicTableLimits = { labels: 6, labelLength: 32 } as const;

export function validatePeriodicTableHighlight(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['highlighted']);
  if (!expectList(issues, input.highlighted, 'highlighted', { min: 1, max: MAX_ATOMIC_NUMBER })) return issues;
  let labels = 0;
  input.highlighted.forEach((item, index) => {
    const path = `highlighted[${index}]`;
    if (!expectRecord(issues, item, path)) return;
    expectKnownKeys(issues, item, path, ['symbol', 'atomicNumber', 'group', 'period', 'label']);
    expectText(issues, item.symbol, `${path}.symbol`);
    expectNumber(issues, item.atomicNumber, `${path}.atomicNumber`, { min: 1, max: MAX_ATOMIC_NUMBER, integer: true });
    expectNumber(issues, item.group, `${path}.group`, { min: 1, max: 18, integer: true });
    expectNumber(issues, item.period, `${path}.period`, { min: 1, max: 7, integer: true });
    if (item.label === undefined || !expectText(issues, item.label, `${path}.label`)) return;
    labels += 1;
    if (item.label.length > periodicTableLimits.labelLength) {
      issues.push({ path: `${path}.label`, message: `Ghi chú dài ${item.label.length} ký tự, tối đa ${periodicTableLimits.labelLength}.` });
    }
  });
  if (labels > periodicTableLimits.labels) issues.push({ path: 'highlighted', message: `Có ${labels} ghi chú, phần chú giải chỉ đủ chỗ cho ${periodicTableLimits.labels}.` });
  return issues;
}

export const periodicTableHighlightRules: readonly ScienceRule<PeriodicTableHighlightData>[] = [
  {
    id: 'element-identity',
    statementVi: 'Ký hiệu, nhóm và chu kỳ của mỗi nguyên tố phải đúng với số hiệu nguyên tử Z.',
    check: ({ highlighted }) =>
      highlighted.flatMap(({ symbol, atomicNumber, group, period }, index) => {
        const path = `highlighted[${index}]`;
        const expected = { symbol: ELEMENT_SYMBOLS[atomicNumber - 1], ...elementPosition(atomicNumber) };
        const name = `Nguyên tố Z = ${atomicNumber}`;
        const issues: ContractIssue[] = [];
        if (symbol !== expected.symbol) issues.push({ path: `${path}.symbol`, message: `${name} là ${expected.symbol}, đang ghi "${symbol}".` });
        if (group !== expected.group) issues.push({ path: `${path}.group`, message: `${name} (${expected.symbol}) ở nhóm ${expected.group}, đang ghi ${group}.` });
        if (period !== expected.period) issues.push({ path: `${path}.period`, message: `${name} (${expected.symbol}) ở chu kỳ ${expected.period}, đang ghi ${period}.` });
        return issues;
      }),
  },
  {
    id: 'no-repeated-element',
    statementVi: 'Mỗi nguyên tố chỉ được đánh dấu một lần.',
    check: ({ highlighted }) =>
      highlighted.flatMap(({ atomicNumber, symbol }, index) =>
        highlighted.findIndex((item) => item.atomicNumber === atomicNumber) === index ? [] : [{ path: `highlighted[${index}]`, message: `${symbol} đã được đánh dấu ở mục trước.` }],
      ),
  },
  {
    id: 'cells-in-order',
    statementVi: 'Trên hình, ô được đánh dấu nằm đúng cột của nhóm và đúng hàng của chu kỳ.',
    checkDrawing: ({ boxes }, { highlighted }) => {
      const drawn = boxes.filter(({ part }) => part === 'highlighted-cell');
      if (drawn.length !== highlighted.length) {
        return [{ path: 'highlighted', message: `Hình đánh dấu ${drawn.length} ô thay vì ${highlighted.length}.` }];
      }
      const cell = boxes.find(({ part }) => part === 'cell');
      const first = boxes.filter(({ part }) => part === 'cell' || part === 'highlighted-cell');
      const left = Math.min(...first.map(({ x }) => x));
      const top = Math.min(...first.map(({ y }) => y));
      const pitch = (cell ?? drawn[0]).width + 2;
      const rowPitch = (cell ?? drawn[0]).height + 2;
      return highlighted.flatMap(({ atomicNumber, symbol, group, period }, index) => {
        if (elementPosition(atomicNumber).inFSeries) return [];
        const found = drawn.some((box) => Math.round((box.x - left) / pitch) === group - 1 && Math.round((box.y - top) / rowPitch) === period - 1);
        return found ? [] : [{ path: `highlighted[${index}]`, message: `Trên hình, ${symbol} không nằm ở nhóm ${group}, chu kỳ ${period}.` }];
      });
    },
  },
];
