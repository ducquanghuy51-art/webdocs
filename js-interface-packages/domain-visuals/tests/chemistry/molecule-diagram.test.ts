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

const water = (o?: 'delta+' | 'delta-', h?: 'delta+' | 'delta-') => ({
  atoms: [
    { id: 'o', element: 'O', x: 0, y: 0, polarity: o },
    { id: 'h1', element: 'H', x: -80, y: 60, polarity: h },
    { id: 'h2', element: 'H', x: 80, y: 60 },
  ],
  bonds: [{ from: 'o', to: 'h1' }, { from: 'o', to: 'h2' }],
});

test('K2-15: δ+ đặt trên nguyên tử âm điện hơn bị báo', () => {
  assert.deepEqual(rejectedPaths(moleculeDiagramProfile, water('delta+', 'delta-')), ['atoms[0].polarity', 'atoms[1].polarity']);
  assert.deepEqual(rejectedPaths(moleculeDiagramProfile, water('delta-', 'delta+')), []);
});

test('K2-15: CO₂, HCN, ethyne vẽ gấp khúc bị báo', () => {
  const atoms = (left: string, center: string, right: string, y: number) => [
    { id: 'a', element: left, x: -80, y },
    { id: 'c', element: center, x: 0, y: 0 },
    { id: 'b', element: right, x: 80, y },
  ];
  const bonds = (first: 1 | 2 | 3, second: 1 | 2 | 3) => [{ from: 'c', to: 'a', order: first }, { from: 'c', to: 'b', order: second }];
  assert.deepEqual(rejectedPaths(moleculeDiagramProfile, { atoms: atoms('O', 'C', 'O', 60), bonds: bonds(2, 2) }), ['atoms[1]']);
  assert.deepEqual(rejectedPaths(moleculeDiagramProfile, { atoms: atoms('H', 'C', 'N', 40), bonds: bonds(1, 3) }), ['atoms[1]']);
  assert.deepEqual(rejectedPaths(moleculeDiagramProfile, { atoms: atoms('O', 'C', 'O', 0), bonds: bonds(2, 2) }), []);
  assert.deepEqual(rejectedPaths(moleculeDiagramProfile, { atoms: atoms('O', 'S', 'O', 60), bonds: bonds(2, 2) }), []);
});

test('K2-15: trong mẫu biên ethanol, góc C–O–H đo trên tọa độ gần 109°', () => {
  const { atoms } = moleculeDiagramProfile.samples.edge;
  const at = (id: string) => atoms.find((atom) => atom.id === id)!;
  const angle = (a: string, center: string, b: string) => {
    const [p, c, q] = [at(a), at(center), at(b)];
    const u = [p.x - c.x, p.y - c.y];
    const v = [q.x - c.x, q.y - c.y];
    return (Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(u[0], u[1]) / Math.hypot(v[0], v[1])) * 180) / Math.PI;
  };
  assert.ok(Math.abs(angle('c2', 'o1', 'h3') - 109) < 3, `C–O–H = ${angle('c2', 'o1', 'h3')}`);
  assert.ok(Math.abs(angle('c1', 'c2', 'o1') - 109.5) < 3, `C–C–O = ${angle('c1', 'c2', 'o1')}`);
  assert.ok(angle('o1', 'h3', 'o2') > 170, 'liên kết hydrogen O–H···O gần thẳng');
  assert.ok(Math.abs(angle('h4', 'o2', 'h5') - 104.5) < 2);
});
