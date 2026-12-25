import type { DomainFieldSpec } from '../../schemas/index.js';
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
import { formatNumber } from '../shared/number.js';
import { equivalenceVolumeMl, slopesAround, titrationPh } from './model.js';
import { TITRATION_KINDS, type TitrationBenchData } from './types.js';

export const titrationBenchFieldSpecs: readonly DomainFieldSpec[] = [
  { name: 'setup', kind: 'object', required: false },
  { name: 'points', kind: 'array', required: false },
  { name: 'equivalencePoint', kind: 'object', required: false },
];

function validateSetup(issues: IssueList, setup: unknown): void {
  if (!expectRecord(issues, setup, 'setup')) return;
  expectKnownKeys(issues, setup, 'setup', [
    'kind',
    'analyteVolumeMl',
    'analyteConcentrationM',
    'titrantConcentrationM',
    'pKa',
    'maxTitrantVolumeMl',
  ]);
  const hasKind = expectOneOf(issues, setup.kind, 'setup.kind', TITRATION_KINDS);
  const amounts = [
    expectNumber(issues, setup.analyteVolumeMl, 'setup.analyteVolumeMl', { min: 0.1, max: 10000 }),
    expectNumber(issues, setup.analyteConcentrationM, 'setup.analyteConcentrationM', { min: 1e-4, max: 1 }),
    expectNumber(issues, setup.titrantConcentrationM, 'setup.titrantConcentrationM', { min: 1e-4, max: 1 }),
  ];
  if (hasKind) {
    if ((setup.kind as string).startsWith('weak')) {
      expectNumber(issues, setup.pKa, 'setup.pKa', { min: 1, max: 13 });
    } else if (setup.pKa !== undefined) {
      issues.push({ path: 'setup.pKa', message: 'Chỉ dùng khi chuẩn độ acid yếu hoặc base yếu.' });
    }
  }
  if (setup.maxTitrantVolumeMl !== undefined && amounts.every(Boolean)) {
    const equivalence = equivalenceVolumeMl(setup as unknown as Parameters<typeof equivalenceVolumeMl>[0]);
    if (expectNumber(issues, setup.maxTitrantVolumeMl, 'setup.maxTitrantVolumeMl') && setup.maxTitrantVolumeMl <= equivalence) {
      issues.push({
        path: 'setup.maxTitrantVolumeMl',
        message: `Phải lớn hơn thể tích tương đương ${formatNumber(equivalence)} mL, nếu không đường chưa tới bước nhảy pH.`,
      });
    }
  }
}

export function validateTitrationBench(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['setup', 'points', 'equivalencePoint']);
  const { setup, points, equivalencePoint } = input;
  if (setup === undefined && points === undefined) {
    issues.push({ path: 'points', message: 'Cần số liệu "points", hoặc nồng độ và thể tích trong "setup" để tính đường cong.' });
  }
  if (setup !== undefined && points !== undefined) {
    issues.push({ path: 'points', message: 'Đã có "setup" thì đường cong được tính sẵn; bỏ một trong hai.' });
  }
  if (setup !== undefined) validateSetup(issues, setup);
  if (points !== undefined && expectList(issues, points, 'points', { min: 2 })) {
    points.forEach((point, index) => {
      const path = `points[${index}]`;
      if (!expectRecord(issues, point, path)) return;
      expectKnownKeys(issues, point, path, ['volumeMl', 'ph']);
      expectNumber(issues, point.volumeMl, `${path}.volumeMl`, { min: 0 });
      expectNumber(issues, point.ph, `${path}.ph`, { min: 0, max: 14 });
    });
  }
  if (equivalencePoint !== undefined && expectRecord(issues, equivalencePoint, 'equivalencePoint')) {
    expectKnownKeys(issues, equivalencePoint, 'equivalencePoint', ['volumeMl', 'ph', 'label']);
    expectNumber(issues, equivalencePoint.volumeMl, 'equivalencePoint.volumeMl', { min: 0 });
    expectNumber(issues, equivalencePoint.ph, 'equivalencePoint.ph', { min: 0, max: 14 });
    if (equivalencePoint.label !== undefined) expectText(issues, equivalencePoint.label, 'equivalencePoint.label');
  }
  return issues;
}

/** Sai số đọc của máy đo pH. */
const PH_TOLERANCE = 0.1;
/** Bước nhảy phải dốc hơn mức trung bình của cả đường ít nhất chừng này lần thì mắt mới thấy. */
const MIN_JUMP_RATIO = 3;

export const titrationBenchRules: readonly ScienceRule<TitrationBenchData>[] = [
  {
    id: 'ph-changes-one-way',
    statementVi: 'Khi thêm dung dịch chuẩn, thể tích tăng dần và pH chỉ đi theo một chiều: tăng khi thêm base, giảm khi thêm acid.',
    check: ({ points = [] }) => {
      const direction = Math.sign((points.at(-1)?.ph ?? 0) - (points[0]?.ph ?? 0)) || 1;
      return points.slice(1).flatMap((point, i) => [
        ...(point.volumeMl > points[i].volumeMl
          ? []
          : [{ path: `points[${i + 1}].volumeMl`, message: `Phải lớn hơn ${formatNumber(points[i].volumeMl)} mL của điểm trước.` }]),
        ...((point.ph - points[i].ph) * direction >= -PH_TOLERANCE
          ? []
          : [{ path: `points[${i + 1}].ph`, message: `pH đang đi ngược chiều cả đường: từ ${formatNumber(points[i].ph)} sang ${formatNumber(point.ph)}.` }]),
      ]);
    },
  },
  {
    id: 'equivalence-from-amounts',
    statementVi: 'Ở điểm tương đương, C₁V₁ = C₂V₂ và pH bằng giá trị giải từ cân bằng điện tích.',
    check: ({ setup, equivalencePoint }) => {
      if (!setup || !equivalencePoint) return [];
      const volume = equivalenceVolumeMl(setup);
      const ph = titrationPh(setup, volume);
      return [
        ...(Math.abs(equivalencePoint.volumeMl - volume) <= volume * 0.01
          ? []
          : [{ path: 'equivalencePoint.volumeMl', message: `Tính từ nồng độ được ${formatNumber(volume)} mL, đang ghi ${formatNumber(equivalencePoint.volumeMl)} mL.` }]),
        ...(Math.abs(equivalencePoint.ph - ph) <= PH_TOLERANCE
          ? []
          : [{ path: 'equivalencePoint.ph', message: `Tính từ nồng độ được pH = ${formatNumber(ph)}, đang ghi ${formatNumber(equivalencePoint.ph)}.` }]),
      ];
    },
  },
  {
    id: 'equivalence-on-curve',
    statementVi: 'Điểm tương đương nằm trên đường chuẩn độ, tức là pH của nó ở giữa hai số liệu liền kề.',
    check: ({ points, equivalencePoint }) => {
      if (!points || !equivalencePoint) return [];
      const { volumeMl, ph } = equivalencePoint;
      const next = points.findIndex((point) => point.volumeMl >= volumeMl);
      if (next < 0 || volumeMl < points[0].volumeMl) {
        return [{ path: 'equivalencePoint.volumeMl', message: `Nằm ngoài số liệu, từ ${formatNumber(points[0].volumeMl)} đến ${formatNumber(points.at(-1)!.volumeMl)} mL.` }];
      }
      const around = points[next].volumeMl === volumeMl ? [points[next].ph] : [points[next - 1].ph, points[next].ph];
      const [low, high] = [Math.min(...around), Math.max(...around)];
      return ph >= low - PH_TOLERANCE && ph <= high + PH_TOLERANCE
        ? []
        : [{ path: 'equivalencePoint.ph', message: `Tại ${formatNumber(volumeMl)} mL, số liệu cho pH ${low === high ? formatNumber(low) : `từ ${formatNumber(low)} đến ${formatNumber(high)}`}, đang ghi ${formatNumber(ph)}.` }];
    },
  },
  {
    id: 'jump-at-equivalence',
    statementVi: 'pH nhảy vọt quanh điểm tương đương: đoạn đó dốc hơn hẳn mức trung bình của cả đường.',
    check: ({ points, equivalencePoint }) => {
      if (!points || !equivalencePoint) return [];
      const { volumeMl } = equivalencePoint;
      // Số liệu dừng ngay tại điểm tương đương thì chưa có phần sau để so.
      if (volumeMl <= points[0].volumeMl || volumeMl >= points[points.length - 1].volumeMl) return [];
      const { mean, local } = slopesAround(points, volumeMl);
      return local >= mean * MIN_JUMP_RATIO
        ? []
        : [
            {
              path: 'points',
              message: `Chưa thấy bước nhảy pH quanh ${formatNumber(volumeMl)} mL. Thêm số liệu sát điểm tương đương, hoặc dùng "setup" để hình tự tính.`,
            },
          ];
    },
    checkDrawing: ({ boxes, segments }) => {
      const marker = boxes.find(({ part }) => part === 'equivalence');
      const curve = segments.filter(({ part }) => part === 'curve');
      if (!marker || curve.length === 0) return [];
      const [x, y] = [marker.x + marker.width / 2, marker.y + marker.height / 2];
      const onCurve = curve.some(({ x1, y1, x2, y2 }) => {
        const inside = x >= Math.min(x1, x2) - 1 && x <= Math.max(x1, x2) + 1 && y >= Math.min(y1, y2) - 1 && y <= Math.max(y1, y2) + 1;
        const length = Math.hypot(x2 - x1, y2 - y1) || 1;
        return inside && Math.abs((x2 - x1) * (y - y1) - (y2 - y1) * (x - x1)) / length <= 1;
      });
      return onCurve ? [] : [{ path: 'equivalencePoint', message: 'Trên hình, điểm tương đương không nằm trên đường chuẩn độ.' }];
    },
  },
];
