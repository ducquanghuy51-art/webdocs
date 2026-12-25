import {
  expectKnownKeys,
  expectList,
  expectNumber,
  expectRecord,
  type ContractIssue,
  type IssueList,
} from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { boxesOf, checkCount } from '../shared/drawing-checks.js';
import { optionalBoolean, optionalText } from '../shared/optional-checks.js';
import { MAX_BINS, isAdjacent, widthOf } from './model.js';
import type { HistogramData } from './types.js';

export const histogramSchema: readonly DomainFieldSpec[] = [{ name: 'bins', kind: 'array', required: true }];

export function validateHistogram(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', ['xLabel', 'yLabel', 'bins', 'showPolygon', 'showOgive', 'highlightBins']);
  for (const name of ['xLabel', 'yLabel'] as const) optionalText(issues, input[name], name);
  optionalBoolean(issues, input.showPolygon, 'showPolygon');
  optionalBoolean(issues, input.showOgive, 'showOgive');
  const { bins, highlightBins } = input;
  if (!expectList(issues, bins, 'bins', { max: MAX_BINS })) return issues;
  bins.forEach((bin, index) => {
    const path = `bins[${index}]`;
    if (!expectRecord(issues, bin, path)) return;
    expectKnownKeys(issues, bin, path, ['from', 'to', 'count', 'label']);
    const ends = [expectNumber(issues, bin.from, `${path}.from`), expectNumber(issues, bin.to, `${path}.to`)];
    if (ends.every(Boolean) && (bin.to as number) <= (bin.from as number)) {
      issues.push({ path: `${path}.to`, message: `Đầu mút phải (${bin.to}) phải lớn hơn đầu mút trái (${bin.from}).` });
    }
    expectNumber(issues, bin.count, `${path}.count`, { min: 0 });
    optionalText(issues, bin.label, `${path}.label`);
  });
  const unnamed = bins.findIndex((bin) => (bin as { label?: unknown } | null)?.label === undefined);
  if (unnamed >= 0 && bins.some((bin) => (bin as { label?: unknown } | null)?.label !== undefined)) {
    issues.push({ path: `bins[${unnamed}].label`, message: 'Đặt tên cho mọi lớp hoặc không đặt tên lớp nào.' });
  }
  if (highlightBins !== undefined && expectList(issues, highlightBins, 'highlightBins', { min: 0 })) {
    highlightBins.forEach((order, index) =>
      expectNumber(issues, order, `highlightBins[${index}]`, { min: 0, max: bins.length - 1, integer: true }),
    );
  }
  return issues;
}

const checkAdjacent: ScienceRule<HistogramData>['check'] = ({ bins }) =>
  bins.flatMap((bin, index) => {
    const before = bins[index - 1];
    return !before || isAdjacent(before, bin)
      ? []
      : [
          {
            path: `bins[${index}].from`,
            message: `Các lớp phải liền nhau: lớp trước kết thúc ở ${before.to}, lớp này bắt đầu từ ${bin.from}. Lớp không có số liệu thì ghi count là 0.`,
          },
        ];
  });

const checkTotal: ScienceRule<HistogramData>['check'] = ({ bins }) =>
  bins.some((bin) => bin.count > 0) ? [] : [{ path: 'bins', message: 'Mọi lớp đều có tần số 0, không có gì để vẽ.' }];

/** Cột rộng tỉ lệ với lớp, liền nhau; diện tích chia tần số là một hằng số. */
const checkAreas: ScienceRule<HistogramData>['checkDrawing'] = (drawing, { bins }) => {
  const boxes = boxesOf(drawing, 'bin');
  const counts = checkCount('bin', boxes.length, bins.length);
  if (counts.length > 0) return counts;
  const pixels = boxes.reduce((sum, box) => sum + box.width, 0) / bins.reduce((sum, bin) => sum + widthOf(bin), 0);
  const area = boxes.reduce((sum, box) => sum + box.width * box.height, 0) / bins.reduce((sum, bin) => sum + bin.count, 0);
  return boxes.flatMap((box, index) => {
    const path = `bins[${index}]`;
    const before = boxes[index - 1];
    return [
      ...(Math.abs(box.width - widthOf(bins[index]) * pixels) <= 1 ? [] : [{ path, message: 'Bề rộng cột không tỉ lệ với độ rộng lớp.' }]),
      ...(!before || Math.abs(before.x + before.width - box.x) <= 1 ? [] : [{ path, message: 'Cột không liền với cột trước.' }]),
      ...(Math.abs(box.height - (bins[index].count * area) / box.width) <= 1
        ? []
        : [{ path: `${path}.count`, message: 'Diện tích cột không tỉ lệ với tần số.' }]),
    ];
  });
};

export const histogramScienceRules: readonly ScienceRule<HistogramData>[] = [
  { id: 'adjacent-bins', statementVi: 'Các lớp liền nhau, tăng dần, không hở và không chồng.', check: checkAdjacent },
  { id: 'has-data', statementVi: 'Mẫu có ít nhất một số liệu.', check: checkTotal },
  { id: 'area', statementVi: 'Diện tích mỗi cột tỉ lệ với tần số của lớp, kể cả khi các lớp rộng khác nhau.', checkDrawing: checkAreas },
];
