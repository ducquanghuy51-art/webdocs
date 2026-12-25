import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BohrAtomView } from '../../src/index.js';
import { BohrAtomRenderer } from '../../src/renderers/index.js';
import { bohrAtomProfile } from '../../src/chemistry/bohr-atom/index.js';
import { ELEMENT_SYMBOLS, elementPosition, groundConfig, shellCounts } from '../../src/chemistry/shared/elements.js';
import { checkDrawnFigure } from '../../src/contracts/domain-visual.js';
import { computeElectronConfiguration, locateInPeriodicTable } from '../../../../js-compute-packages/fastgeneralchemistry/dist/index.js';
import { assertProfileHolds, drawFigure, rejectedPaths } from './drawn-figure.js';

const h = React.createElement;

test('BohrAtomView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(BohrAtomView, {
      symbol: 'Mg',
      atomicNumber: 12,
      shells: [2, 8, 2],
      condensedNotation: '[Ne] 3s2',
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'BohrAtomView rendered empty markup');
});

test('BohrAtomRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(BohrAtomRenderer, {
        progress,
        symbol: 'C',
        atomicNumber: 6,
        shells: [2, 4],
      }),
    );
    assert.match(html, /<(svg|div|table)/, `BohrAtomRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `BohrAtomRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('Phase 5: BohrAtomView renders cleanly in SvgFrame', () => {
  const html = renderToStaticMarkup(
    React.createElement(BohrAtomView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      symbol: 'C',
      atomicNumber: 6,
      shells: [2, 4],
      condensedNotation: '1s2 2s2 2p2',
    }),
  );
  assert.ok(html.includes('data-design-spec="design-001-v2"'), 'BohrAtomView must use SvgFrame');
  assert.ok(!html.includes('NaN'), 'BohrAtomView must not contain NaN');
  assert.ok(!html.includes('undefined'), 'BohrAtomView must not contain undefined');
  assert.ok(html.includes('dv-katex'), 'BohrAtomView must render KaTeX');
});

const checkedZ = Array.from({ length: 118 }, (_, index) => index + 1);

test('Bảng nguyên tố dùng để kiểm khớp fastgeneralchemistry với mọi Z từ 1 đến 118', () => {
  for (const z of checkedZ) {
    const element = locateInPeriodicTable(z);
    assert.equal(ELEMENT_SYMBOLS[z - 1], element.symbol);
    const { group, period } = elementPosition(z);
    assert.deepEqual({ z, group, period }, { z, group: element.group, period: element.period });
    const config = computeElectronConfiguration(z);
    assert.deepEqual({ z, shells: shellCounts(groundConfig(z)) }, { z, shells: config.shells });
    for (const { subshell, electrons } of config.subshells) assert.equal(groundConfig(z).get(subshell) ?? 0, electrons, `Z = ${z}, ${subshell}`);
  }
});

test('Cation mất electron lớp ngoài cùng trước, anion có cấu hình khí hiếm', () => {
  for (const [z, charge] of [[11, 1], [12, 2], [26, 2], [26, 3], [29, 2], [30, 2], [9, -1], [16, -2]] as const) {
    assert.deepEqual(shellCounts(groundConfig(z, charge)), computeElectronConfiguration(z, charge).shells, `Z = ${z}, điện tích ${charge}`);
  }
});

test('BohrAtom đạt hồ sơ, cỡ chữ và các mốc tiến trình', () => assertProfileHolds(BohrAtomView, bohrAtomProfile));

test('BohrAtom vẽ đúng số electron của mọi nguyên tố', () => {
  for (const z of checkedZ) {
    const { symbol, shells } = computeElectronConfiguration(z);
    const data = { symbol, atomicNumber: z, shells };
    const drawing = drawFigure(BohrAtomView, data);
    assert.equal(drawing.boxes.filter(({ part }) => part === 'electron').length, z, symbol);
    assert.deepEqual(checkDrawnFigure(bohrAtomProfile, data, drawing), [], symbol);
  }
});

test('BohrAtom từ chối cấu hình, ký hiệu và ion sai', () => {
  assert.deepEqual(rejectedPaths(bohrAtomProfile, { symbol: 'Cr', atomicNumber: 24, shells: [2, 8, 12, 2] }), ['shells[2]', 'shells[3]']);
  assert.deepEqual(rejectedPaths(bohrAtomProfile, { symbol: 'Cr', atomicNumber: 24, shells: [2, 8, 13, 1] }), []);
  assert.deepEqual(rejectedPaths(bohrAtomProfile, { symbol: 'Ma', atomicNumber: 12, shells: [2, 8, 2] }), ['symbol']);
  assert.deepEqual(rejectedPaths(bohrAtomProfile, { symbol: 'Na', atomicNumber: 11, charge: 1, shells: [2, 8] }), []);
  assert.ok(rejectedPaths(bohrAtomProfile, { symbol: 'Na', atomicNumber: 11, shells: [2, 8] }).length > 0);
});
