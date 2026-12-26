import {describe, expect, it} from 'vitest';
import {buildSignTable, createFunction} from 'fastcalc';
import {fromFastCalcSignTable} from '../../../src/lib/compute/engines/math/fastcalc';

describe('fromFastCalcSignTable', () => {
  it('xét dấu đúng x^2 - 4x + 3: + 0 - 0 +', () => {
    const table = buildSignTable(createFunction('x^2 - 4*x + 3'), [-2, 6]);
    const {xValues, rows} = fromFastCalcSignTable(table);
    expect(xValues).toHaveLength(4);
    expect(rows[0]!.signs).toEqual(['+', '-', '+']);
    expect(rows[0]!.marks).toEqual(['none', '0', '0', 'none']);
  });
});
