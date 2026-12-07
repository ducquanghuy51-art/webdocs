var e=`import React from 'react';
import {describe, expect, it} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {StaticFrameProvider, VideoThemeProvider} from '@lib/core';
import {computeGeoDomains, GeoCircle, GeometryCanvas, GeoPoint, GeoPolygon} from '@lib/math';
import {createPoint, createSpecialCircle, createTriangle} from 'fastgeo';

describe('computeGeoDomains & GeometryCanvas auto-bounds', () => {
  it('computes domains including circle extent (center ± radius) with padding', () => {
    const A = createPoint('A', -2, -1);
    const B = createPoint('B', 4, -1);
    const C = createPoint('C', 1, 3);
    const tri = createTriangle('ABC', A, B, C);
    const circum = createSpecialCircle('circum', tri, 'circumcircle');

    const {xDomain, yDomain} = computeGeoDomains([tri, circum], {paddingRatio: 0.1});
    expect(xDomain[0]).toBeLessThan(circum.center.x - circum.radius);
    expect(xDomain[1]).toBeGreaterThan(circum.center.x + circum.radius);
    expect(yDomain[0]).toBeLessThan(circum.center.y - circum.radius);
    expect(yDomain[1]).toBeGreaterThan(circum.center.y + circum.radius);
  });

  it('computes union bounding box across nested frame snapshots', () => {
    const frame0 = [createPoint('P0', -1, -2), createPoint('Q0', 2, 1)];
    const frameN = [createPoint('Pn', 8, 5)];
    const {xDomain, yDomain} = computeGeoDomains([frame0, frameN], {paddingRatio: 0});
    expect(xDomain).toEqual([-1, 8]);
    expect(yDomain).toEqual([-2, 5]);
  });

  it('renders GeometryCanvas with fastgeo entities and no manual xDomain/yDomain', () => {
    const A = createPoint('A', 0, 0);
    const B = createPoint('B', 6, 0);
    const C = createPoint('C', 2, 4);
    const tri = createTriangle('ABC', A, B, C);
    const circum = createSpecialCircle('O', tri, 'circumcircle');

    const html = renderToStaticMarkup(
      <VideoThemeProvider>
        <StaticFrameProvider frame={60}>
          <GeometryCanvas entities={[tri, circum]} width={800} height={600}>
            <GeoCircle circle={circum} />
            <GeoPolygon triangle={tri} />
            <GeoPoint at={A} label="A" />
          </GeometryCanvas>
        </StaticFrameProvider>
      </VideoThemeProvider>,
    );
    expect(html).toContain('<svg');
    expect(html).toContain('<circle');
    expect(html).toContain('<path');
  });
});
`;export{e as default};