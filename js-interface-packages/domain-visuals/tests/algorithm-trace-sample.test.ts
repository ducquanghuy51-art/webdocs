import assert from 'node:assert/strict';
import test from 'node:test';
import { CANONICAL_TEMPLATE_SAMPLES } from '../src/templates/index.js';
import type { TraceTableData } from '../src/code/trace-table/types.js';

test('algorithm-trace: bảng vết mẫu khớp kết quả chạy lại tìm kiếm nhị phân', () => {
  const sorted = [2, 5, 8, 12, 16, 24, 31, 40];
  const target = 31;
  const expected: { step: number; values: Record<string, number> }[] = [];
  for (let lo = 0, hi = sorted.length - 1; lo <= hi; ) {
    const mid = Math.floor((lo + hi) / 2);
    expected.push({ step: expected.length + 1, values: { lo, mid, hi, 'arr[mid]': sorted[mid] } });
    if (sorted[mid] === target) break;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  const { columns, steps } = CANONICAL_TEMPLATE_SAMPLES['algorithm-trace'].domainPayload as unknown as TraceTableData;
  assert.deepEqual(columns, ['lo', 'mid', 'hi', 'arr[mid]']);
  assert.deepEqual(steps, expected);
});
