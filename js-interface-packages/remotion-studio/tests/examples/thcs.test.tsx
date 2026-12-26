import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {Thumbnail} from '@remotion/player';
import {describe, expect, it} from 'vitest';
import * as examples from '../../examples';

const NAMES = [
  'ThcsTriangleQuadrilateral',
  'ThcsTriangleAngleSum',
  'ThcsThalesTheorem',
  'ThcsFourCenters',
  'ThcsTriangleInequality',
  'ThcsSimilarTriangles',
  'ThcsRightTriangleMetrics',
  'ThcsMidsegment',
  'ThcsAngleBisector',
  'ThcsCircleTheorems',
  'ThcsDiameterChord',
  'ThcsTangentChordAngle',
  'ThcsInteriorExteriorAngles',
  'ThcsTwoTangents',
  'ThcsCyclicQuadrilateral',
  'ThcsSecantTangentPower',
  'VerticalPythagoreShorts',
] as const;

const render = (name: (typeof NAMES)[number]) =>
  renderToStaticMarkup(
    <Thumbnail
      component={examples[name]}
      frameToDisplay={175}
      durationInFrames={240}
      fps={30}
      compositionWidth={name.startsWith('Vertical') ? 1080 : 1920}
      compositionHeight={name.startsWith('Vertical') ? 1920 : 1080}
      errorFallback={({error}) => <p>LỖI: {error.message}</p>}
    />,
  );

describe('Video ví dụ THCS', () => {
  it.each(NAMES)('%s có hình và công thức dựng được (F-10, F-11)', (name) => {
    const html = render(name);
    expect(html).toContain('<svg');
    expect(html).not.toContain('LỖI:');
    // KaTeX tô đỏ lệnh không hỗ trợ thay vì ném lỗi.
    expect(html).not.toMatch(/katex-error|mathcolor="#cc0000"|color:#cc0000/);
  });

  it('chân phân giác trong nằm đúng cạnh: DB/DC = AB/AC', () => {
    const html = render('ThcsAngleBisector');
    const match = html.match(/DB\/DC = ([\d.]+) = AB\/AC \(([\d.]+)\)/);
    expect(match?.[1]).toBe(match?.[2]);
  });
});
