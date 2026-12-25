import { expectKnownKeys, expectNumber, expectRecord, type ContractIssue, type IssueList } from '../../contracts/checks.js';
import type { ScienceRule } from '../../contracts/domain-visual.js';
import type { DomainFieldSpec } from '../../schemas/index.js';
import { formatNumberVi } from '../shared/math-text.js';
import { domainOf, sampleField, toField } from './sample.js';
import type { VectorField2DData } from './types.js';

export const VECTOR_FIELD_2D_FIELDS: readonly DomainFieldSpec[] = [];

export const DENSITY = { min: 3, max: 30 } as const;

export function validateVectorField2D(input: unknown): readonly ContractIssue[] {
  const issues: IssueList = [];
  if (!expectRecord(issues, input, '')) return issues;
  expectKnownKeys(issues, input, '', ['field', 'xMin', 'xMax', 'yMin', 'yMax', 'density']);
  const { field } = input;
  if (Array.isArray(field)) {
    if (field.length !== 2 || !field.every((text) => typeof text === 'string') || !toField(field as unknown as [string, string])) {
      issues.push({ path: 'field', message: 'Cần đúng hai biểu thức theo x, y, ví dụ ["-y", "x"].' });
    }
  } else if (typeof field !== 'function') {
    issues.push({ path: 'field', message: 'Cần hàm trường vectơ hoặc hai biểu thức, ví dụ ["-y", "x"].' });
  }
  for (const name of ['xMin', 'xMax', 'yMin', 'yMax'] as const) if (input[name] !== undefined) expectNumber(issues, input[name], name);
  if (input.density !== undefined) expectNumber(issues, input.density, 'density', { ...DENSITY, integer: true });
  if (issues.length) return issues;
  const domain = domainOf(input as unknown as VectorField2DData);
  if (domain.xMax <= domain.xMin) issues.push({ path: 'xMax', message: 'xMax phải lớn hơn xMin.' });
  if (domain.yMax <= domain.yMin) issues.push({ path: 'yMax', message: 'yMax phải lớn hơn yMin.' });
  return issues;
}

export const vectorField2DRules: readonly ScienceRule<VectorField2DData>[] = [
  {
    id: 'field-defined-on-grid',
    statementVi: 'Trường vectơ phải xác định và hữu hạn tại mọi điểm lấy mẫu.',
    check: (data) => {
      try {
        const bad = sampleField(data).samples.find((sample) => !Number.isFinite(sample.magnitude));
        return bad ? [{ path: 'field', message: `F không xác định tại (${formatNumberVi(bad.x, 3)}; ${formatNumberVi(bad.y, 3)}).` }] : [];
      } catch {
        return [{ path: 'field', message: 'Hàm trường vectơ báo lỗi khi tính.' }];
      }
    },
  },
  {
    id: 'arrows-follow-field',
    statementVi: 'Mỗi mũi tên đặt tâm tại điểm lấy mẫu, chỉ theo hướng của F và dài tỉ lệ |F|.',
    checkDrawing: ({ segments }, data) => {
      const xSpan = segments.find((segment) => segment.part === 'x-span');
      const ySpan = segments.find((segment) => segment.part === 'y-span');
      if (!xSpan || !ySpan) return [{ path: 'field', message: 'Không thấy khung tọa độ trên hình.' }];
      const { xMin, xMax, yMin, yMax } = domainOf(data);
      const sx = (xSpan.x2 - xSpan.x1) / (xMax - xMin);
      const sy = (ySpan.y1 - ySpan.y2) / (yMax - yMin);
      const { samples } = sampleField(data);
      const arrows = segments.filter((segment) => segment.part === 'vector');
      let ratio: number | undefined;
      for (const [index, arrow] of arrows.entries()) {
        const x = xMin + ((arrow.x1 + arrow.x2) / 2 - xSpan.x1) / sx;
        const y = yMin + (ySpan.y1 - (arrow.y1 + arrow.y2) / 2) / sy;
        const sample = samples.find((item) => Math.abs(item.x - x) * sx < 0.5 && Math.abs(item.y - y) * sy < 0.5);
        const length = Math.hypot(arrow.x2 - arrow.x1, arrow.y2 - arrow.y1);
        const path = `field[${index}]`;
        if (!sample) return [{ path, message: 'Mũi tên không nằm tại điểm lấy mẫu nào.' }];
        ratio ??= length / sample.magnitude;
        if (Math.abs(length - ratio * sample.magnitude) > 0.5) return [{ path, message: 'Độ dài mũi tên không tỉ lệ độ lớn.' }];
        const expected = Math.atan2(-sample.fy * sy, sample.fx * sx);
        const drawn = Math.atan2(arrow.y2 - arrow.y1, arrow.x2 - arrow.x1);
        if (Math.abs(Math.atan2(Math.sin(drawn - expected), Math.cos(drawn - expected))) > 0.02) {
          return [{ path, message: 'Mũi tên chỉ sai hướng.' }];
        }
      }
      return [];
    },
  },
];
