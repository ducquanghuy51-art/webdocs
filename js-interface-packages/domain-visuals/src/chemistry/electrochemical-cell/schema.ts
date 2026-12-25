import type { DomainFieldSpec } from '../../schemas/index.js';
import { expectKnownKeys, expectNumber, expectRecord, expectText, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import { formatNumber, parenthesizeNegative } from '../shared/number.js';
import { cellPotential, standardPotential } from './model.js';
import type { ElectrochemicalCellData } from './types.js';

export const electrochemicalCellFieldSpecs: readonly DomainFieldSpec[] = [
  { name: 'anodeLabel', kind: 'string', required: true },
  { name: 'cathodeLabel', kind: 'string', required: true },
  { name: 'electrolyteLeft', kind: 'string', required: false },
  { name: 'electrolyteRight', kind: 'string', required: false },
  { name: 'anodePotentialV', kind: 'number', required: false },
  { name: 'cathodePotentialV', kind: 'number', required: false },
  { name: 'cellPotentialV', kind: 'number', required: false },
  { name: 'saltBridgeLabel', kind: 'string', required: false },
];

export function validateElectrochemicalCell(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', electrochemicalCellFieldSpecs.map(({ name }) => name));
  for (const { name, kind, required } of electrochemicalCellFieldSpecs) {
    if (input[name] === undefined && !required) continue;
    if (kind === 'number') expectNumber(issues, input[name], name, { min: -5, max: 6 });
    else expectText(issues, input[name], name);
  }
  if ((input.anodePotentialV === undefined) !== (input.cathodePotentialV === undefined)) {
    const missing = input.anodePotentialV === undefined ? 'anodePotentialV' : 'cathodePotentialV';
    issues.push({ path: missing, message: 'Cần thế điện cực của cả hai cực, hoặc bỏ trống cả hai.' });
  }
  return issues;
}

/** Các bảng thế điện cực chuẩn lệch nhau tới vài phần trăm vôn. */
const TABLE_TOLERANCE = 0.06;
const ROUNDING = 0.011;
/** Hai điện cực có E° gần nhau hơn mức này có thể đổi cực khi nồng độ khác 1 M. */
const CLEAR_GAP = 0.2;

const volts = (value: number) => `${formatNumber(value, 3)} V`;

export const electrochemicalCellRules: readonly ScienceRule<ElectrochemicalCellData>[] = [
  {
    id: 'cell-potential-from-electrodes',
    statementVi: 'Suất điện động chuẩn của pin bằng E° cực dương trừ E° cực âm.',
    check: ({ anodePotentialV, cathodePotentialV, cellPotentialV }) => {
      if (anodePotentialV === undefined || cathodePotentialV === undefined || cellPotentialV === undefined) return [];
      const expected = cathodePotentialV - anodePotentialV;
      return Math.abs(cellPotentialV - expected) <= ROUNDING
        ? []
        : [
            {
              path: 'cellPotentialV',
              message: `${formatNumber(cathodePotentialV, 3)} − ${parenthesizeNegative(formatNumber(anodePotentialV, 3))} = ${volts(expected)}, đang ghi ${volts(cellPotentialV)}.`,
            },
          ];
    },
  },
  {
    id: 'galvanic-cell-is-spontaneous',
    statementVi: 'Pin điện hóa tự phát sinh dòng điện nên suất điện động dương, cực dương có thế điện cực lớn hơn cực âm.',
    check: (data) => {
      const potential = cellPotential(data);
      if (potential !== undefined && potential <= 0) {
        return [
          {
            path: data.cellPotentialV === undefined ? 'cathodePotentialV' : 'cellPotentialV',
            message: `Suất điện động ${volts(potential)} không dương nên pin không tự hoạt động; đổi chỗ hai cực.`,
          },
        ];
      }
      const [anode, cathode] = [standardPotential(data.anodeLabel), standardPotential(data.cathodeLabel)];
      return anode !== undefined && cathode !== undefined && anode - cathode > CLEAR_GAP
        ? [{ path: 'anodeLabel', message: `Cực âm phải là điện cực có E° nhỏ hơn: "${data.anodeLabel}" có E° = ${volts(anode)}, "${data.cathodeLabel}" có E° = ${volts(cathode)}.` }]
        : [];
    },
  },
  {
    id: 'potentials-match-metals',
    statementVi: 'Thế điện cực chuẩn khớp với kim loại ghi trên nhãn.',
    check: (data) =>
      (['anode', 'cathode'] as const).flatMap((side) => {
        const known = standardPotential(data[`${side}Label`]);
        const written = data[`${side}PotentialV`];
        return known === undefined || written === undefined || Math.abs(known - written) <= TABLE_TOLERANCE
          ? []
          : [{ path: `${side}PotentialV`, message: `E° của điện cực "${data[`${side}Label`]}" là ${volts(known)}, đang ghi ${volts(written)}.` }];
      }),
  },
  {
    id: 'electrons-leave-the-anode',
    statementVi: 'Ở mạch ngoài, electron đi từ cực âm (anot) sang cực dương (catot).',
    checkDrawing: ({ boxes, segments }) => {
      const [anode, cathode] = ['anode', 'cathode'].map((name) => boxes.find(({ part }) => part === name));
      const flow = segments.filter(({ part }) => part === 'electron-flow');
      if (!anode || !cathode) return [{ path: 'anodeLabel', message: 'Không thấy đủ hai điện cực trên hình.' }];
      const direction = Math.sign(cathode.x - anode.x);
      return flow.every(({ x1, x2 }) => (x2 - x1) * direction > 0) ? [] : [{ path: 'electron-flow', message: 'Mũi tên electron đang đi ngược từ cực dương về cực âm.' }];
    },
  },
];
