import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { OrbitalBoxView } from '../../src/index.js';
import { orbitalBoxProfile, type OrbitalBoxItem, type OrbitalOccupancy } from '../../src/chemistry/orbital-box/index.js';
import { computeElectronConfiguration } from '../../../../js-compute-packages/fastgeneralchemistry/dist/index.js';
import { assertProfileHolds, drawFigure, rejectedPaths } from './drawn-figure.js';

test('OrbitalBoxView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(OrbitalBoxView, {
      orbitals: [
        { subshell: '1s', boxes: ['both'] },
        { subshell: '2s', boxes: ['both'] },
        { subshell: '2p', boxes: ['up', 'up', 'empty'] },
      ],
      progress: 1,
    }),
  );
  assert.ok(html.length > 40, 'OrbitalBoxView rendered empty markup');
});

test('Phase 5: OrbitalBoxView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(OrbitalBoxView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      orbitals: [
        { subshell: '1s', boxes: ['both'] },
        { subshell: '2s', boxes: ['both'] },
        { subshell: '2p', boxes: ['up', 'up', 'empty'] },
      ],
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'OrbitalBoxView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'OrbitalBoxView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'OrbitalBoxView must not contain undefined');
  assert.ok(/<path data-part="electron" d="M /.test(html), 'OrbitalBoxView must render IUPAC SVG half-harpoon arrows');
});

const count = (svg: string, part: string) => svg.split(`data-part="${part}"`).length - 1;
const box = (subshell: string, ...boxes: OrbitalOccupancy[]): OrbitalBoxItem => ({ subshell, boxes });
const paths = (orbitals: readonly OrbitalBoxItem[], rest: object = {}) => rejectedPaths(orbitalBoxProfile, { orbitals, ...rest });

test('OrbitalBox đạt hồ sơ, cỡ chữ và các mốc tiến trình', () => assertProfileHolds(OrbitalBoxView, orbitalBoxProfile));

test('OrbitalBox nhận cấu hình fastgeneralchemistry của mọi nguyên tố và vẽ đủ Z electron', () => {
  for (let z = 1; z <= 118; z += 1) {
    const orbitals = computeElectronConfiguration(z).subshells.map(({ subshell, orbitals: cells }) => ({
      subshell,
      boxes: cells.map((spins): OrbitalOccupancy => (spins.length === 2 ? 'both' : spins.length === 0 ? 'empty' : spins[0] === 'up' ? 'up' : 'down')),
    }));
    assert.deepEqual(paths(orbitals, { atomicNumber: z }), [], `Z = ${z}`);
    assert.equal(count(drawFigure(OrbitalBoxView, { orbitals, atomicNumber: z }).svg, 'electron'), z);
  }
});

test('Aufbau: Cr và Cu theo cấu hình thật, không theo thứ tự điền máy móc', () => {
  const four = box('3d', 'up', 'up', 'up', 'up', 'empty');
  const five = box('3d', 'up', 'up', 'up', 'up', 'up');
  const nine = box('3d', 'both', 'both', 'both', 'both', 'up');
  const ten = box('3d', 'both', 'both', 'both', 'both', 'both');
  const [one, two] = [box('4s', 'up'), box('4s', 'both')];
  for (const rest of [{ core: 'Ar' }, {}]) {
    assert.ok(paths([four, two], rest).length > 0, '3d4 4s2');
    assert.ok(paths([nine, two], rest).length > 0, '3d9 4s2');
    assert.deepEqual(paths([five, one], rest), [], '3d5 4s1');
    assert.deepEqual(paths([ten, one], rest), [], '3d10 4s1');
  }
  // Fe²⁺ là 3d⁶ và không còn electron 4s.
  const six = box('3d', 'both', 'up', 'up', 'up', 'up');
  assert.deepEqual(paths([six], { core: 'Ar', atomicNumber: 26, charge: 2 }), []);
  assert.ok(paths([four, two], { core: 'Ar', atomicNumber: 26, charge: 2 }).length > 0);
});

test('Hund, Pauli, số ô và phân lớp thiếu', () => {
  const inner = [box('1s', 'both'), box('2s', 'both')];
  assert.deepEqual(paths([...inner, box('2p', 'both', 'empty', 'empty')]), ['orbitals[2].boxes']);
  assert.deepEqual(paths([...inner, box('2p', 'up', 'down', 'empty')]), ['orbitals[2].boxes']);
  assert.deepEqual(paths([...inner, box('2p', 'up', 'up')]), ['orbitals[2].boxes']);
  assert.ok(paths([box('1s', 'both'), box('2p', 'up', 'up', 'empty')]).length > 0, 'thiếu 2s');
  assert.ok(paths([box('2d', 'up')]).length > 0);
});
