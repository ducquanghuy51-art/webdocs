import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Thumbnail} from '@remotion/player';
import {describe, expect, it} from 'vitest';
import * as examples from '../../examples';

const render = (name: keyof typeof examples) =>
  renderToStaticMarkup(
    <Thumbnail
      component={examples[name] as React.FC}
      frameToDisplay={210}
      durationInFrames={300}
      fps={30}
      compositionWidth={1920}
      compositionHeight={1080}
      errorFallback={({error}) => <p>LỖI: {error.message}</p>}
    />,
  );

const formulas = (html: string) =>
  [...html.matchAll(/<annotation encoding="application\/x-tex">([^<]*)<\/annotation>/g)].map((m) => m[1]!);

describe('Video ví dụ toán (rev-122 H2, H3, H4)', () => {
  it('IMO 2024: các mệnh đề có dấu ngăn, không in số rác', () => {
    const html = render('IMO2024Geometry');
    const tex = formulas(html).join('\n');
    expect(tex).toContain('AB&lt;AC&lt;BC ;');
    expect(tex).toContain('d_X\\parallel AC');
    expect(html).not.toMatch(/\d\.\d+e-\d+/);
  });

  it('IMO 2025: cấu hình không suy biến, công thức không dính nhau', () => {
    const html = render('IMO2025Geometry');
    const tex = formulas(html).join('\n');
    expect(tex).toContain('MN=4');
    expect(tex).toContain('E,F\\in AP ;');
    expect(html).not.toMatch(/\d\.\d+e-\d+/);
    const centers = [...html.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="(?:4\.9|5|6\.9|7)[\d.]*"/g)].map((m) => [+m[1]!, +m[2]!]);
    expect(centers.length).toBeGreaterThan(8);
    centers.forEach(([x, y], i) => {
      for (const [u, v] of centers.slice(i + 1)) expect(Math.hypot(x! - u!, y! - v!)).toBeGreaterThan(4);
    });
  });

  it.each(['TangentSlopeFastCalc', 'TangentAtPointFastCalc'] as const)('%s: tiếp tuyến đủ dài để thấy', (name) => {
    const html = render(name);
    const lines = [...html.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="[^"]*" stroke-width="3\.5"/g)];
    expect(lines.length).toBeGreaterThan(0);
    for (const m of lines) expect(Math.hypot(+m[3]! - +m[1]!, +m[4]! - +m[2]!)).toBeGreaterThan(200);
    expect(formulas(html).join('\n')).not.toContain('3x \\parallel d');
  });
});
