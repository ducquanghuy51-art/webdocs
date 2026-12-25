import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MoleculeDiagramView } from '../../src/index.js';
import { moleculeDiagramProfile } from '../../src/chemistry/molecule-diagram/index.js';
import { adaptInorganicComplexToMoleculeProps } from '../../src/adapters/index.js';
import { assertProfileHolds, drawFigure, rejectedPaths } from './drawn-figure.js';

test('MoleculeDiagramView renders safely via SSR renderToStaticMarkup (Wave 2)', () => {
  const html = renderToStaticMarkup(
    React.createElement(MoleculeDiagramView, {
      atoms: [
        { id: 'c', element: 'C', x: 160, y: 140 },
        { id: 'o', element: 'O', x: 280, y: 140, emphasis: true },
      ],
      bonds: [{ from: 'c', to: 'o', order: 2 }],
    }),
  );
  assert.ok(html.length > 40, 'MoleculeDiagramView rendered empty markup');
});

test('Phase 5: MoleculeDiagramView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(MoleculeDiagramView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      atoms: [
        { id: 'n', element: 'N', x: 180, y: 140, charge: '+' },
        { id: 'h', element: 'H', x: 280, y: 140 },
      ],
      bonds: [{ from: 'n', to: 'h', order: 1 }],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'MoleculeDiagramView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'MoleculeDiagramView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'MoleculeDiagramView must not contain undefined');
  assert.ok(html.includes('dv-katex'), 'MoleculeDiagramView must render KaTeX');
});

test('MoleculeDiagram đạt hồ sơ, cỡ chữ và các mốc tiến trình', () => assertProfileHolds(MoleculeDiagramView, moleculeDiagramProfile));

test('Góc H–O–H trên hình đã vẽ là 104,5°, kể cả khi bị thu phóng', () => {
  const { typical } = moleculeDiagramProfile.samples;
  for (const scale of [1, 3, 0.2]) {
    const data = { ...typical, atoms: typical.atoms.map((atom) => ({ ...atom, x: atom.x * scale, y: atom.y * scale })) };
    const [o, a, b] = drawFigure(MoleculeDiagramView, data).boxes.filter(({ part }) => part === 'atom').map((box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 }));
    const angle = Math.abs(Math.atan2(a.y - o.y, a.x - o.x) - Math.atan2(b.y - o.y, b.x - o.x)) * (180 / Math.PI);
    assert.ok(Math.abs(angle - 104.5) < 0.1, `Tỉ lệ ${scale}: ${angle.toFixed(2)}°`);
  }
});

test('Phân cực, nhãn liên kết, nét đứt và nét nêm đều có trên hình', () => {
  const { svg, boxes, segments } = drawFigure(MoleculeDiagramView, moleculeDiagramProfile.samples.edge);
  assert.equal(boxes.filter(({ part }) => part === 'atom-mark').length, 5);
  assert.deepEqual(boxes.filter(({ part }) => part === 'bond-label').map(({ text }) => text), ['154 pm', '143 pm', '≈ 180 pm']);
  assert.match(svg, /<polygon data-part="bond"/);
  assert.match(svg, /data-part="bond"[^>]*stroke-dasharray/);
  assert.ok(segments.filter(({ part }) => part === 'bond').length > 8, 'nét nêm gạch gồm nhiều vạch ngắn');
});

const atom = (id: string, element: string, x: number, rest: object = {}) => ({ id, element, x, y: 140, ...rest });
const paths = (atoms: readonly object[], bonds: readonly object[]) => rejectedPaths(moleculeDiagramProfile, { atoms, bonds });

test('MoleculeDiagram từ chối nguyên tố, liên kết và hóa trị sai', () => {
  const [c, o] = [atom('c', 'C', 100), atom('o', 'O', 200)];
  assert.deepEqual(paths([atom('q', 'Qz', 100)], []), ['atoms[0].element']);
  assert.deepEqual(paths([c, o], [{ from: 'c', to: 'x' }]), ['bonds[0].to']);
  assert.deepEqual(paths([c, atom('c', 'O', 200)], []), ['atoms[1].id']);
  assert.deepEqual(paths([c, o], [{ from: 'c', to: 'o' }, { from: 'o', to: 'c' }]), ['bonds[1]']);
  assert.deepEqual(paths([atom('a', 'CH3', 100), o], [{ from: 'a', to: 'o', order: 2 }]), ['atoms[0]']);
  assert.deepEqual(paths([c, atom('o', 'O', 200, { polarity: 'delta-' })], [{ from: 'c', to: 'o', order: 2 }]), ['atoms[1].polarity']);
  const water = atom('o', 'O', 200);
  const three = ['h1', 'h2', 'h3'].map((id, index) => atom(id, 'H', 300 + index * 50));
  const bonds = three.map(({ id }) => ({ from: 'o', to: id }));
  assert.deepEqual(paths([water, ...three], bonds), ['atoms[0]']);
  assert.deepEqual(paths([{ ...water, charge: '+' }, ...three], bonds), [], 'H₃O⁺ hợp lệ');
});

test('Phức chất: phối tử mang điện tách riêng điện tích, liên kết phối trí không tính vào hóa trị', () => {
  const props = adaptInorganicComplexToMoleculeProps({ centralMetal: 'Co', ligands: [{ formula: 'NH3', count: 4 }, { formula: 'Cl-', count: 2 }] } as never);
  assert.deepEqual(rejectedPaths(moleculeDiagramProfile, props), []);
  assert.deepEqual(props.atoms.filter(({ charge }) => charge).map(({ element, charge }) => [element, charge]), [['Cl', '-'], ['Cl', '-']]);
  assert.match(drawFigure(MoleculeDiagramView, props).svg, /<svg/);
});
