var e=`import React from 'react';
import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {LIGHT_THEME, StaticFrameProvider, VideoThemeProvider} from '@lib/core';
import {VariationTable, type VariationTableProps} from '@lib/math';
import {buildVariationModel, createFunction} from 'fastcalc';
import {fromFastCalcVariation} from '../../adapters/jsCompute';

interface Box2D {
  x: number;
  y: number;
  width: number;
  height: number;
}

function parseSvgBoxes(html: string): Box2D[] {
  const boxes: Box2D[] = [];
  const re = /<foreignObject\\b([^>]*)>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1];
    const num = (name: string): number => {
      const am = new RegExp(\`\${name}="([^"]+)"\`).exec(attrs);
      return am ? Number(am[1]) : NaN;
    };
    boxes.push({
      x: num('x'),
      y: num('y'),
      width: num('width'),
      height: num('height'),
    });
  }
  return boxes;
}

function renderTable(props: VariationTableProps, frame = 300, light = false): string {
  return renderToStaticMarkup(
    <VideoThemeProvider theme={light ? LIGHT_THEME : undefined}>
      <StaticFrameProvider frame={frame}>
        <VariationTable revealMode="all" {...props} />
      </StaticFrameProvider>
    </VideoThemeProvider>,
  );
}

function countPolygons(html: string): number {
  return (html.match(/<polygon\\b/g) ?? []).length;
}

function countForbiddenRects(html: string): number {
  return (html.match(/fill="url\\(#[^)]*bbt-forbidden[^)]*\\)"/g) ?? []).length;
}

function parseArrows(html: string): Array<{x1: number; y1: number; x2: number; y2: number; len: number}> {
  const arrows: Array<{x1: number; y1: number; x2: number; y2: number; len: number}> = [];
  const re = /<line\\b([^>]*stroke-linecap="round"[^>]*)>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1];
    const num = (name: string): number => {
      const am = new RegExp(\`\${name}="([^"]+)"\`).exec(attrs);
      return am ? Number(am[1]) : NaN;
    };
    const x1 = num('x1');
    const y1 = num('y1');
    const x2 = num('x2');
    const y2 = num('y2');
    arrows.push({x1, y1, x2, y2, len: Math.hypot(x2 - x1, y2 - y1)});
  }
  return arrows;
}

function assertTableGeometry(props: VariationTableProps, label: string) {
  const headerColWidth = props.headerColWidth ?? 96;
  const html = renderTable(props, 300);
  const vbMatch = /viewBox="0 0 ([\\d.]+) [\\d.]+"/.exec(html);
  const effectiveWidth = vbMatch ? Number(vbMatch[1]) : (props.width ?? 980);

  const expectedArrows = props.intervals.filter((iv) => !iv.shadeForbidden).length;
  const actualArrows = countPolygons(html);
  expect(actualArrows, \`[\${label}] arrow count mismatch\`).toBe(expectedArrows);

  const arrows = parseArrows(html);
  for (const arr of arrows) {
    expect(arr.len, \`[\${label}] arrow too short (\${arr.len.toFixed(1)}px)\`).toBeGreaterThanOrEqual(24);
  }

  const expectedForbidden = props.intervals.filter((iv) => iv.shadeForbidden).length;
  expect(countForbiddenRects(html), \`[\${label}] forbidden hatch count mismatch\`).toBe(expectedForbidden);

  expect(html, \`[\${label}] VariationTable labels must enforce white-space:nowrap\`).toContain('white-space:nowrap');

  const boxes = parseSvgBoxes(html);
  // Skip the 3 left-header boxes (x < headerColWidth)
  const dataBoxes = boxes.filter((b) => b.x + b.width / 2 >= headerColWidth);
  for (const box of dataBoxes) {
    expect(box.x, \`[\${label}] foreignObject overflows left header (\${box.x} < \${headerColWidth})\`).toBeGreaterThanOrEqual(
      headerColWidth - 1,
    );
    expect(
      box.x + box.width,
      \`[\${label}] foreignObject overflows right edge (\${box.x + box.width} > \${effectiveWidth})\`,
    ).toBeLessThanOrEqual(effectiveWidth + 1);
  }

  // Check horizontal overlap on Row 1 (y < 64)
  const row1Boxes = dataBoxes.filter((b) => b.y < 64).sort((a, b) => a.x - b.x);
  for (let i = 0; i + 1 < row1Boxes.length; i++) {
    expect(
      row1Boxes[i].x + row1Boxes[i].width,
      \`[\${label}] Row 1 box \${i} overlaps box \${i + 1}\`,
    ).toBeLessThanOrEqual(row1Boxes[i + 1].x + 2);
  }
}

describe('VariationTable Visual & Geometry Audit across 10 Function Families', () => {
  it('1. Linear & constant functions (y = 2x - 1, y = 3)', () => {
    assertTableGeometry(
      {
        width: 760,
        nodes: [
          {x: '-\\\\infty', derivativeMark: 'none', yValue: '-\\\\infty', yPosition: 'bottom'},
          {x: '+\\\\infty', derivativeMark: 'none', yValue: '+\\\\infty', yPosition: 'top'},
        ],
        intervals: [{sign: '+', trend: 'up'}],
      },
      'linear',
    );
    assertTableGeometry(
      {
        width: 760,
        nodes: [
          {x: '-\\\\infty', derivativeMark: 'none', yValue: '3', yPosition: 'middle'},
          {x: '+\\\\infty', derivativeMark: 'none', yValue: '3', yPosition: 'middle'},
        ],
        intervals: [{sign: 'none', trend: 'flat'}],
      },
      'constant',
    );
  });

  it('2. Quadratic function (y = x^2 - 4x + 3)', () => {
    const f = createFunction('x^2 - 4*x + 3', {id: 'audit-quad'});
    const ui = fromFastCalcVariation(buildVariationModel(f, [-2, 6]));
    assertTableGeometry({width: 760, ...ui}, 'quadratic');
  });

  it('3. Cubic function with 2 extrema & inflection point (y = x^3 - 3x + 1, y = x^3)', () => {
    const f1 = createFunction('x^3 - 3*x + 1', {id: 'audit-cubic-2ext'});
    const ui1 = fromFastCalcVariation(buildVariationModel(f1, [-3, 3]));
    assertTableGeometry({width: 760, ...ui1}, 'cubic-2-extrema');

    assertTableGeometry(
      {
        width: 760,
        nodes: [
          {x: '-\\\\infty', derivativeMark: 'none', yValue: '-\\\\infty', yPosition: 'bottom'},
          {x: '0', derivativeMark: '0', yValue: '0', yPosition: 'middle'},
          {x: '+\\\\infty', derivativeMark: 'none', yValue: '+\\\\infty', yPosition: 'top'},
        ],
        intervals: [
          {sign: '+', trend: 'up'},
          {sign: '+', trend: 'up'},
        ],
      },
      'cubic-inflection',
    );
  });

  it('4. Biquadratic quartic with 3 extrema (5 columns) at width=760 & fraction vertical padding', () => {
    const f = createFunction('x^4 - 2*x^2', {id: 'audit-quartic'});
    const ui = fromFastCalcVariation(buildVariationModel(f, [-2.5, 2.5]));
    assertTableGeometry({width: 760, ...ui}, 'quartic-760');
    const html = renderTable({width: 1120, ...ui}, 300);
    const vbMatch = /viewBox="0 0 [\\d.]+ ([\\d.]+)"/.exec(html);
    const totalH = vbMatch ? Number(vbMatch[1]) : 0;
    expect(totalH, 'Table with fractions in x & y must expand height above default 296').toBeGreaterThan(310);
  });

  it('5. Rational 1/1 function (y = (2x + 1)/(x - 1))', () => {
    assertTableGeometry(
      {
        width: 760,
        nodes: [
          {x: '-\\\\infty', derivativeMark: 'none', yValue: '2', yPosition: 'top'},
          {
            x: '1',
            derivativeMark: 'double-bar',
            yDoubleBar: true,
            yLeft: '-\\\\infty',
            yLeftPosition: 'bottom',
            yRight: '+\\\\infty',
            yRightPosition: 'top',
          },
          {x: '+\\\\infty', derivativeMark: 'none', yValue: '2', yPosition: 'bottom'},
        ],
        intervals: [
          {sign: '-', trend: 'down'},
          {sign: '-', trend: 'down'},
        ],
      },
      'rational-1-1',
    );
  });

  it('6. Rational 2/1 function with 2 extrema + 1 vertical asymptote (5 columns)', () => {
    const f = createFunction('(x^2 + 1) / (x - 1)', {id: 'audit-rat-2-1'});
    const ui = fromFastCalcVariation(buildVariationModel(f, [-3, 5]));
    assertTableGeometry({width: 760, ...ui}, 'rational-2-1-760');
    const ratHtml = renderTable({width: 760, ...ui}, 300);
    for (const arr of parseArrows(ratHtml)) {
      expect(Math.abs(arr.y2 - arr.y1), 'Rational 2/1 arrows must not be horizontal').toBeGreaterThan(20);
    }
  });

  it('7. Rational with 2 vertical asymptotes (y = x / (x^2 - 1)) at width=760', () => {
    assertTableGeometry(
      {
        width: 760,
        nodes: [
          {x: '-\\\\infty', derivativeMark: 'none', yValue: '0', yPosition: 'top'},
          {
            x: '-1',
            derivativeMark: 'double-bar',
            yDoubleBar: true,
            yLeft: '-\\\\infty',
            yLeftPosition: 'bottom',
            yRight: '+\\\\infty',
            yRightPosition: 'top',
          },
          {
            x: '1',
            derivativeMark: 'double-bar',
            yDoubleBar: true,
            yLeft: '-\\\\infty',
            yLeftPosition: 'bottom',
            yRight: '+\\\\infty',
            yRightPosition: 'top',
          },
          {x: '+\\\\infty', derivativeMark: 'none', yValue: '0', yPosition: 'bottom'},
        ],
        intervals: [
          {sign: '-', trend: 'down'},
          {sign: '-', trend: 'down'},
          {sign: '-', trend: 'down'},
        ],
      },
      'rational-2-asymptotes-760',
    );
  });

  it('8. Radical function with forbidden region & non-differentiable boundary (y = sqrt(x^2 - 4))', () => {
    assertTableGeometry(
      {
        width: 980,
        nodes: [
          {x: '-\\\\infty', derivativeMark: 'none', yValue: '+\\\\infty', yPosition: 'top'},
          {x: '-2', derivativeMark: 'double-bar', yDoubleBar: false, yValue: '0', yPosition: 'bottom'},
          {x: '2', derivativeMark: 'double-bar', yDoubleBar: false, yValue: '0', yPosition: 'bottom'},
          {x: '+\\\\infty', derivativeMark: 'none', yValue: '+\\\\infty', yPosition: 'top'},
        ],
        intervals: [
          {sign: '-', trend: 'down'},
          {sign: 'none', trend: 'flat', shadeForbidden: true},
          {sign: '+', trend: 'up'},
        ],
      },
      'radical-forbidden',
    );
  });

  it('9. Exponential & logarithmic functions (y = x*e^-x, y = x*ln(x))', () => {
    assertTableGeometry(
      {
        width: 760,
        nodes: [
          {
            x: '0',
            derivativeMark: 'double-bar',
            yDoubleBar: true,
            yRight: '0',
            yRightPosition: 'top',
          },
          {x: 'e^{-1}', derivativeMark: '0', yValue: '-e^{-1}', yPosition: 'bottom'},
          {x: '+\\\\infty', derivativeMark: 'none', yValue: '+\\\\infty', yPosition: 'top'},
        ],
        intervals: [
          {sign: '-', trend: 'down'},
          {sign: '+', trend: 'up'},
        ],
      },
      'log-xlnx',
    );
  });

  it('10. Trigonometric function with long LaTeX labels on [0, 2pi] & LIGHT_THEME', () => {
    const props: VariationTableProps = {
      width: 980,
      nodes: [
        {x: '0', derivativeMark: 'none', yValue: '1', yPosition: 'middle'},
        {x: '\\\\frac{\\\\pi}{4}', derivativeMark: '0', yValue: '\\\\sqrt{2}', yPosition: 'top'},
        {x: '\\\\frac{5\\\\pi}{4}', derivativeMark: '0', yValue: '-\\\\sqrt{2}', yPosition: 'bottom'},
        {x: '2\\\\pi', derivativeMark: 'none', yValue: '1', yPosition: 'middle'},
      ],
      intervals: [
        {sign: '+', trend: 'up'},
        {sign: '-', trend: 'down'},
        {sign: '+', trend: 'up'},
      ],
    };
    assertTableGeometry(props, 'trig-long-latex-980');
    assertTableGeometry({...props, width: 760}, 'trig-long-latex-760');
    const lightHtml = renderTable(props, 300, true);
    expect(lightHtml).toContain('<svg');
    const seqHtml = renderToStaticMarkup(
      <VideoThemeProvider>
        <StaticFrameProvider frame={120}>
          <VariationTable revealMode="sequential" {...props} />
        </StaticFrameProvider>
      </VideoThemeProvider>,
    );
    expect(seqHtml).toContain('<svg');
    expect(countPolygons(seqHtml)).toBe(3);
  });
});
`;export{e as default};