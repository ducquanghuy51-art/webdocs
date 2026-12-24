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
import {CalcAnimatedCurve, computeMathDomains, CalcCoordinatePlane} from '@lib/math';
import {computeAsymptotes, createFunction} from 'fastcalc';

describe('computeMathDomains & CalcCoordinatePlane auto-bounds', () => {
  it('computes padded domains for fastcalc FunctionEntity', () => {
    const f = createFunction('x^2', {id: 'test-quad'});
    const {xDomain, yDomain} = computeMathDomains([f], {
      xDomain: [0, 2],
      paddingRatio: 0.1,
    });
    expect(xDomain).toEqual([0, 2]);
    expect(yDomain[0]).toBeLessThan(0);
    expect(yDomain[1]).toBeGreaterThan(4);
  });

  it('excludes vertical asymptote spikes so rational functions stay well-framed', () => {
    const f = createFunction('(x^2 + 1) / (x - 1)', {id: 'test-rational'});
    const asym = computeAsymptotes(f, {range: [-3, 5]});
    const {yDomain} = computeMathDomains([f], {
      xDomain: [-3, 5],
      asymptotes: asym,
      maxAbsY: 20,
    });
    expect(yDomain[0]).toBeGreaterThan(-25);
    expect(yDomain[1]).toBeLessThan(25);
  });

  it('renders CalcCoordinatePlane with targets and no manual yDomain', () => {
    const f = createFunction('sin(x)', {id: 'test-sin'});
    const html = renderToStaticMarkup(
      <VideoThemeProvider>
        <StaticFrameProvider frame={60}>
          <CalcCoordinatePlane targets={[f]} domainOptions={{xDomain: [0, 6.28]}} width={800} height={600}>
            <CalcAnimatedCurve fn={f} fromX={0} toX={6.28} />
          </CalcCoordinatePlane>
        </StaticFrameProvider>
      </VideoThemeProvider>,
    );
    expect(html).toContain('<svg');
    expect(html).toContain('<path');
  });
});
