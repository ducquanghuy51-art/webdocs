import type { TraceTableData } from './types.js';

export function describeTraceTable({ columns, steps }: TraceTableData): string {
  const last = steps[steps.length - 1];
  const state = columns.map((column) => `${column} = ${String(last.values[column]) || 'trống'}`).join('; ');
  return `Bảng vết ${steps.length} bước theo dõi ${columns.join(', ')}. Sau bước ${last.step}: ${state}.`;
}
