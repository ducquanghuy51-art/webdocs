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
import type { DomainFieldSpec } from '../../schemas/index.js';
import { parseMathValue, toPlainMath } from '../shared/math-text.js';
import type { VariationSign } from '../shared/variation-sign.js';
import { isInterleaved, readVariationTable } from './model.js';
import type { VariationTableData } from './types.js';

export const variationTableSchema: readonly DomainFieldSpec[] = [
  { name: 'xValues', kind: 'array', required: true },
  { name: 'derivativeSigns', kind: 'array', required: true },
  { name: 'yValues', kind: 'array', required: true },
];

/** Nhiều mốc hơn thì mũi tên ngắn đến mức không còn thấy chiều biến thiên. */
export const MAX_COLUMNS = 8;

const SIGNS: readonly VariationSign[] = ['+', '-', '0', '||'];
const KEYS: readonly (keyof VariationTableData)[] = [
  'xValues',
  'derivativeSigns',
  'yValues',
  'variableLabel',
  'derivativeLabel',
  'functionLabel',
  'highlightColumn',
];

export function validateVariationTable(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, 'data')) return issues;
  expectKnownKeys(issues, input, '', KEYS);
  const { xValues, derivativeSigns, yValues, highlightColumn } = input;
  for (const name of ['variableLabel', 'derivativeLabel', 'functionLabel'] as const) {
    if (input[name] !== undefined) expectText(issues, input[name], name);
  }
  if (expectList(issues, yValues, 'yValues', { min: 2 })) {
    yValues.forEach((value, index) => expectText(issues, value, `yValues[${index}]`));
  }
  if (expectList(issues, derivativeSigns, 'derivativeSigns')) {
    derivativeSigns.forEach((sign, index) => expectOneOf(issues, sign, `derivativeSigns[${index}]`, SIGNS));
  }
  if (!expectList(issues, xValues, 'xValues', { min: 2, max: MAX_COLUMNS })) return issues;
  xValues.forEach((value, index) => expectText(issues, value, `xValues[${index}]`));

  const count = xValues.length;
  if (highlightColumn !== undefined) {
    expectNumber(issues, highlightColumn, 'highlightColumn', { min: 0, max: count - 1, integer: true });
  }
  if (Array.isArray(yValues) && yValues.length !== count) {
    issues.push({ path: 'yValues', message: `Cần ${count} giá trị, ứng với ${count} mốc của x; đang có ${yValues.length}.` });
  }
  if (Array.isArray(derivativeSigns) && derivativeSigns.length !== count - 1 && derivativeSigns.length !== 2 * count - 3) {
    issues.push({
      path: 'derivativeSigns',
      message:
        `Với ${count} mốc cần ${count - 1} dấu cho các khoảng` +
        `${count > 2 ? `, hoặc ${2 * count - 3} dấu xen kẽ khoảng và mốc` : ''}; đang có ${derivativeSigns.length}.`,
    });
  }
  return issues;
}

const show = (text: string | undefined) => `"${toPlainMath(text ?? '')}"`;
const numberOf = (text: string | undefined) => (text === undefined ? undefined : parseMathValue(text));

const checkOrder: ScienceRule<VariationTableData>['check'] = ({ xValues }) => {
  const numbers = xValues.map(numberOf);
  return numbers.flatMap((value, index) => {
    const path = `xValues[${index}]`;
    const last = numbers.length - 1;
    if ((value === -Infinity && index > 0) || (value === Infinity && index < last)) {
      return [{ path, message: '−∞ chỉ đứng ở mốc đầu, +∞ chỉ đứng ở mốc cuối.' }];
    }
    const before = numbers[index - 1];
    return value !== undefined && before !== undefined && value <= before
      ? [{ path, message: `Các mốc phải tăng dần: ${show(xValues[index])} không lớn hơn ${show(xValues[index - 1])}.` }]
      : [];
  });
};

const checkPointSigns: ScienceRule<VariationTableData>['check'] = (data) => {
  if (!isInterleaved(data)) return [];
  const { columns } = readVariationTable(data);
  return data.derivativeSigns.flatMap((sign, index) => {
    if (index % 2 === 0) return [];
    const path = `derivativeSigns[${index}]`;
    const column = columns[(index + 1) / 2];
    if (sign !== '0' && sign !== '||') {
      return [{ path, message: `Tại mốc x = ${toPlainMath(column.x)}, đạo hàm bằng 0 hoặc không xác định: ghi "0" hoặc "||".` }];
    }
    return sign === '0' && column.split
      ? [{ path, message: `Hàm số không xác định tại x = ${toPlainMath(column.x)} nên đạo hàm cũng không xác định: ghi "||".` }]
      : [];
  });
};

const checkValues: ScienceRule<VariationTableData>['check'] = (data) => {
  const { columns, trends } = readVariationTable(data);
  const last = columns.length - 1;
  return columns.flatMap((column, index): ContractIssue[] => {
    const { left, right, split, xNumber } = column;
    const path = `yValues[${index}]`;
    const at = `x = ${toPlainMath(column.x)}`;
    if (split) {
      if ((xNumber === Infinity || xNumber === -Infinity) && (left ?? right) !== undefined) {
        return [{ path, message: 'Tại vô cực chỉ có một giới hạn, không ghi hai gạch.' }];
      }
      const issues: ContractIssue[] = [];
      const sides = [
        { value: left, trend: trends[index - 1], name: 'trái' },
        { value: right, trend: trends[index], name: 'phải' },
      ];
      for (const { value, trend, name } of sides) {
        const defined = trend !== undefined && trend !== '||';
        if (defined && value === undefined) issues.push({ path, message: `Thiếu giới hạn bên ${name} tại ${at}.` });
        if (!defined && value !== undefined) issues.push({ path, message: `Hàm số không có giới hạn bên ${name} tại ${at}.` });
      }
      return issues;
    }
    const value = numberOf(left);
    if ((value === Infinity || value === -Infinity) && xNumber !== Infinity && xNumber !== -Infinity) {
      const sign = toPlainMath(left!);
      const fix = index === 0 ? `|| ${sign}` : index === last ? `${sign} ||` : `${sign} || ${sign}`;
      return [{ path, message: `Hàm số không nhận giá trị vô cực tại ${at}. Nếu đó là giới hạn, ghi "${fix}".` }];
    }
    return [];
  });
};

const checkTrends: ScienceRule<VariationTableData>['check'] = (data) => {
  const { columns, trends } = readVariationTable(data);
  return trends.flatMap((trend, index) => {
    const from = columns[index].right;
    const to = columns[index + 1].left;
    const [a, b] = [numberOf(from), numberOf(to)];
    if (trend === '||' || a === undefined || b === undefined) return [];
    const right = trend === '+' ? b > a : trend === '-' ? b < a : Math.abs(b - a) <= 1e-9 * Math.max(1, Math.abs(a));
    const need = { '+': 'phải tăng', '-': 'phải giảm', '0': 'không đổi' }[trend];
    return right
      ? []
      : [
          {
            path: `yValues[${index + 1}]`,
            message:
              `Trên khoảng (${toPlainMath(columns[index].x)}; ${toPlainMath(columns[index + 1].x)}) dấu đạo hàm là "${trend}" ` +
              `nên hàm số ${need}, nhưng giá trị đi từ ${show(from)} đến ${show(to)}.`,
          },
        ];
  });
};

/** Mũi tên đã vẽ: đủ số, đúng chiều, nối đúng hai mốc và không chạm chữ nào. */
const checkArrows: ScienceRule<VariationTableData>['checkDrawing'] = ({ segments, boxes }, data) => {
  const { trends } = readVariationTable(data);
  const drawn = trends.flatMap((trend, index) => (trend === '||' ? [] : [{ trend, index }]));
  const arrows = segments.filter(({ part }) => part === 'arrow');
  const marks = boxes.filter(({ part }) => part === 'x-value');
  const texts = boxes.filter(({ text }) => text !== undefined);
  if (arrows.length !== drawn.length) {
    return [{ path: 'arrow', message: `Cần ${drawn.length} mũi tên, hình có ${arrows.length}.` }];
  }
  return arrows.flatMap(({ x1, y1, x2, y2 }, order) => {
    const { trend, index } = drawn[order];
    const path = `arrow[${index}]`;
    // Trục y của SVG hướng xuống: đi lên là y giảm.
    const heading = Math.abs(y2 - y1) < 0.5 ? '0' : y2 < y1 ? '+' : '-';
    const centers = marks.map((box) => box.x + box.width / 2);
    const between = x1 < x2 && x1 >= centers[index] - 1 && x2 <= centers[index + 1] + 1;
    const steps = Array.from({ length: 41 }, (_, step) => step / 40);
    const touched = texts.find((box) =>
      steps.some((ratio) => {
        const x = x1 + (x2 - x1) * ratio;
        const y = y1 + (y2 - y1) * ratio;
        return x > box.x && x < box.x + box.width && y > box.y && y < box.y + box.height;
      }),
    );
    return [
      ...(heading === trend ? [] : [{ path, message: `Dấu "${trend}" nhưng mũi tên đi theo chiều "${heading}".` }]),
      ...(between ? [] : [{ path, message: 'Mũi tên không nằm giữa hai mốc của khoảng.' }]),
      ...(touched ? [{ path, message: `Mũi tên chạm chữ "${touched.text}".` }] : []),
    ];
  });
};

export const variationTableRules: readonly ScienceRule<VariationTableData>[] = [
  { id: 'x-increasing', statementVi: 'Các mốc của x tăng dần; vô cực chỉ ở hai đầu.', check: checkOrder },
  { id: 'point-signs', statementVi: 'Tại mỗi mốc bên trong, đạo hàm bằng 0 hoặc không xác định.', check: checkPointSigns },
  { id: 'limits', statementVi: 'Nơi hàm số không xác định phải ghi giới hạn ở những bên hàm số tồn tại.', check: checkValues },
  {
    id: 'trend',
    statementVi: 'Đạo hàm dương thì hàm số tăng, âm thì giảm; mũi tên vẽ đúng chiều đó.',
    check: checkTrends,
    checkDrawing: checkArrows,
  },
];
