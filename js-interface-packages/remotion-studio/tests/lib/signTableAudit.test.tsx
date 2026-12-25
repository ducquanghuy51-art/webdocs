import React from 'react';
import {
  describe,
  expect,
  it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {
  StaticFrameProvider,
  VideoThemeProvider,
} from '@lib/core';
import {
  measureLatexWidthPx,
} from '@lib/primitives';
import {CalcSignTable, type CalcSignTableProps} from '@lib/math';

function renderSignTable(props: CalcSignTableProps, frame = 200): string {
  return renderToStaticMarkup(
    <VideoThemeProvider>
      <StaticFrameProvider frame={frame}>
        <CalcSignTable {...props} />
      </StaticFrameProvider>
    </VideoThemeProvider>,
  );
}

function assertSignTableGeometry(props: CalcSignTableProps, label: string) {
  const html = renderSignTable(props);
  expect(html, `[${label}] CalcSignTable must enforce white-space:nowrap`).toContain('white-space:nowrap');
  const vbMatch = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(html);
  const vbW = vbMatch ? Number(vbMatch[1]) : (props.width ?? 980);

  const boxes: Array<{x: number; y: number; width: number}> = [];
  const re = /<foreignObject\b([^>]*)>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1];
    const num = (n: string) => Number(new RegExp(`${n}="([^"]+)"`).exec(attrs)?.[1] ?? NaN);
    boxes.push({x: num('x'), y: num('y'), width: num('width')});
  }

  for (const box of boxes) {
    expect(box.x, `[${label}] box x < 0`).toBeGreaterThanOrEqual(-1);
    expect(box.x + box.width, `[${label}] box overflows viewBox`).toBeLessThanOrEqual(vbW + 1);
  }

  // Row 0 x-values must not overlap horizontally
  const row0 = boxes
    .filter((b) => b.y < 30 && b.x > 100)
    .sort((a, b) => a.x - b.x);
  for (let i = 0; i + 1 < row0.length; i++) {
    expect(row0[i].x + row0[i].width, `[${label}] x-value ${i} overlaps ${i + 1}`).toBeLessThanOrEqual(
      row0[i + 1].x + 2,
    );
  }
}

describe('CalcSignTable 2D Constraint Layout Audit', () => {
  it('1. Linear & quadratic with irrational roots (1 ± sqrt(2))', () => {
    assertSignTableGeometry(
      {
        width: 760,
        xValues: ['-\\infty', '1 - \\sqrt{2}', '1 + \\sqrt{2}', '+\\infty'],
        rows: [
          {label: 'x^2 - 2x - 1', marks: ['0', '0'], signs: ['+', '-', '+']},
        ],
      },
      'quadratic-irrationals',
    );
  });

  it('2. Multi-factor rational with double-bar and fraction row label', () => {
    const props: CalcSignTableProps = {
      width: 760,
      xValues: ['-\\infty', '-2', '1', '2', '+\\infty'],
      highlightSigns: '+',
      rows: [
        {label: 'x^2 - 4', marks: ['0', '|', '0'], signs: ['+', '-', '-', '+']},
        {label: 'x - 1', marks: ['|', '0', '|'], signs: ['-', '-', '+', '+']},
        {label: 'f(x) = \\frac{x^2 - 4}{x - 1}', marks: ['0', 'double-bar', '0'], signs: ['-', '+', '-', '+']},
      ],
    };
    assertSignTableGeometry(props, 'rational-fraction-label');
    const html = renderSignTable(props);
    const vbMatch = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(html);
    const vbH = vbMatch ? Number(vbMatch[2]) : 0;
    // 4 rows * 64 = 256; fraction row label must expand height above 256
    expect(vbH, 'CalcSignTable with fraction label must expand vertical height').toBeGreaterThan(260);

    const longHeaderW = measureLatexWidthPx('f(x) = \\frac{(x^2-4)(2x-5)}{(x-1)(x+3)}', 23, 'display');
    expect(longHeaderW, 'Display fraction width must account for scale=1.0 & operator spacing').toBeGreaterThanOrEqual(275);
  });

  it('3. Radical inequality with forbidden region & fraction boundaries', () => {
    assertSignTableGeometry(
      {
        width: 760,
        xValues: ['-\\infty', '-\\frac{5}{2}', '\\frac{5}{2}', '+\\infty'],
        rows: [
          {label: '\\sqrt{4x^2 - 25}', marks: ['double-bar', 'double-bar'], signs: ['+', 'forbidden', '+']},
        ],
      },
      'radical-forbidden-fractions',
    );
  });
});
