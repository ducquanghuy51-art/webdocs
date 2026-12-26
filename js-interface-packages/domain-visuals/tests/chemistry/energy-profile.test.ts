import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { EnergyProfileView } from '../../src/index.js';
import { EnergyProfileRenderer } from '../../src/renderers/index.js';
import { energyProfileProfile } from '../../src/chemistry/energy-profile/index.js';
import { assertProfileHolds, drawFigure, rejectedPaths } from './drawn-figure.js';

const h = React.createElement;

test('Phase 2 Top-6 rescue: EnergyProfileView renders Ea and Delta H measurement arrows with KaTeX', () => {
  const html = renderToStaticMarkup(
    React.createElement(EnergyProfileView, {
      theme: 'editorial',
      latexMode: 'svg-foreign-object',
      reactantsEnergy: 40,
      activationEnergy: 85,
      productsEnergy: 20,
    }),
  );
  assert.ok(html.includes('marker-start="url(#ep-arrow-'), 'Expected double-headed Ea measurement arrow');
  assert.ok(html.includes('dv-katex'), 'Expected KaTeX labels for Ea and ΔH');
  assert.ok(html.includes('Tiến trình phản ứng'), 'Expected Vietnamese axis label');
});

test('EnergyProfileView renders safely via SSR renderToStaticMarkup (Wave 1)', () => {
  const html = renderToStaticMarkup(
    React.createElement(EnergyProfileView, {
      reactantsEnergy: 40,
      activationEnergy: 55,
      productsEnergy: 15,
      deltaHLabel: 'ΔH = -25 kJ',
      progress: 0.5,
    }),
  );
  assert.ok(html.length > 40, 'EnergyProfileView rendered empty markup');
});

test('EnergyProfileRenderer renders cleanly at progress 0, 0.5, 1', () => {
  for (const progress of [0, 0.5, 1]) {
    const html = renderToStaticMarkup(
      h(EnergyProfileRenderer, {
        progress,
        reactantsEnergy: 40,
        activationEnergy: 80,
        productsEnergy: 20,
      }),
    );
    assert.match(html, /<(svg|div|table)/, `EnergyProfileRenderer@${progress} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `EnergyProfileRenderer@${progress} must not contain NaN/Infinity/undefined`);
  }
});

test('latexMode="svg-foreign-object" renders KaTeX markup in EnergyProfileView', () => {
  const html = renderToStaticMarkup(
    React.createElement(EnergyProfileView, {
      reactantsEnergy: 50,
      activationEnergy: 60,
      productsEnergy: 20,
      deltaHLabel: '\\Delta H = -30\\text{ kJ}',
      latexMode: 'svg-foreign-object',
    }),
  );
  assert.ok(html.includes('class="katex"'));
});

test('EnergyProfile đạt hồ sơ, cỡ chữ và các mốc tiến trình', () => assertProfileHolds(EnergyProfileView, energyProfileProfile));

test('Đỉnh nằm đúng mức chất đầu cộng Ea, kể cả khi thu nhiệt và khi có xúc tác', () => {
  for (const data of [
    { reactantsEnergy: 75, activationEnergy: 83, productsEnergy: 22, catalyzedActivationEnergy: 47 },
    { reactantsEnergy: 20, activationEnergy: 90, productsEnergy: 70, catalyzedActivationEnergy: 60 },
    { reactantsEnergy: -10, activationEnergy: 40, productsEnergy: -10, catalyzedActivationEnergy: 5 },
  ]) {
    const { svg, segments } = drawFigure(EnergyProfileView, data);
    const level = (part: string) => segments.find((segment) => segment.part === part)!.y1;
    const reactants = level('reactants-level');
    const scale = (reactants - level('peak-level')) / data.activationEnergy;
    assert.ok(Math.abs((reactants - level('products-level')) / scale - (data.productsEnergy - data.reactantsEnergy)) < 1e-6);
    assert.ok(Math.abs((reactants - level('catalyzed-peak-level')) / scale - data.catalyzedActivationEnergy) < 1e-6);
    // Đường cong thật sự đi qua các mức đã gióng, không chỉ đường gióng đúng.
    const curve = svg.match(/data-part="curve" d="([^"]+)"/)![1].match(/-?[\d.]+/g)!.map(Number);
    const ys = curve.filter((_, index) => index % 2 === 1);
    assert.equal(ys[0], reactants);
    assert.equal(Math.min(...ys), level('peak-level'));
    assert.equal(ys.at(-1), level('products-level'));
  }
});

test('Mũi tên Ea đo từ chất đầu tới đỉnh, mũi tên ΔH đo từ chất đầu tới sản phẩm', () => {
  const { segments } = drawFigure(EnergyProfileView, { reactantsEnergy: 20, activationEnergy: 90, productsEnergy: 70 });
  const find = (part: string) => segments.find((segment) => segment.part === part)!;
  const near = (a: number, b: number) => assert.ok(Math.abs(a - b) <= 2, `${a} ≠ ${b}`);
  near(find('activation-arrow').y1, find('reactants-level').y1);
  near(find('activation-arrow').y2, find('peak-level').y1);
  near(find('enthalpy-arrow').y1, find('reactants-level').y1);
  near(find('enthalpy-arrow').y2, find('products-level').y1);
});

test('EnergyProfile từ chối Ea, xúc tác và nhãn mâu thuẫn', () => {
  const base = { reactantsEnergy: 20, activationEnergy: 90, productsEnergy: 70 };
  const paths = (change: object) => rejectedPaths(energyProfileProfile, { ...base, ...change });
  assert.deepEqual(paths({}), []);
  assert.deepEqual(paths({ activationEnergy: 45 }), ['activationEnergy'], 'đỉnh thấp hơn sản phẩm');
  assert.deepEqual(paths({ activationEnergy: -5 }), ['activationEnergy']);
  assert.deepEqual(paths({ catalyzedActivationEnergy: 95 }), ['catalyzedActivationEnergy']);
  assert.deepEqual(paths({ catalyzedActivationEnergy: 45 }), ['catalyzedActivationEnergy']);
  assert.deepEqual(paths({ deltaHLabel: 'ΔH < 0' }), ['deltaHLabel']);
  assert.deepEqual(paths({ deltaHLabel: '\\Delta H = -50\\text{ kJ}' }), ['deltaHLabel']);
  assert.deepEqual(paths({ deltaHLabel: 'ΔH = +50 kJ', activationLabel: 'Ea = 90 kJ' }), []);
  assert.deepEqual(paths({ activationEnergy: Number.NaN }), ['activationEnergy']);
});

test('K2-05: trạng thái chuyển tiếp của SN2 giữ điện tích âm; thiếu điện tích bị báo', () => {
  const { typical } = energyProfileProfile.samples;
  assert.equal(typical.transitionLabel, '[HO···CH₃···Br]⁻‡');
  assert.deepEqual(rejectedPaths(energyProfileProfile, { ...typical, transitionLabel: '[HO···CH₃···Br]‡' }), ['transitionLabel']);
  assert.deepEqual(rejectedPaths(energyProfileProfile, { ...typical, productsLabel: 'CH₃OH + Br' }), ['productsLabel']);
});

test('K2-07: nhãn không có dấu "=" hoặc chỉ ghi chữ vẫn được đối chiếu với số liệu', () => {
  const base = { reactantsEnergy: 0, activationEnergy: 80, productsEnergy: -40 };
  const rejected = (extra: object) => rejectedPaths(energyProfileProfile, { ...base, ...extra });
  assert.deepEqual(rejected({ activationLabel: 'Eₐ: 200 kJ/mol' }), ['activationLabel']);
  assert.deepEqual(rejected({ deltaHLabel: 'ΔH: +40 kJ/mol' }), ['deltaHLabel']);
  assert.deepEqual(rejected({ deltaHLabel: 'ΔH +40 kJ/mol' }), ['deltaHLabel']);
  assert.deepEqual(rejected({ activationLabel: 'Ea khoảng 200 kJ' }), ['activationLabel']);
  assert.deepEqual(rejected({ deltaHLabel: 'Phản ứng thu nhiệt' }), ['deltaHLabel']);
  assert.deepEqual(rejected({ deltaHLabel: 'ΔH > 0' }), ['deltaHLabel']);
  assert.deepEqual(rejected({ unit: 'kcal/mol', deltaHLabel: 'ΔH = −40 kJ/mol' }), ['deltaHLabel']);
  assert.deepEqual(rejected({ activationLabel: 'Eₐ: 80 kJ/mol', deltaHLabel: 'Phản ứng tỏa nhiệt' }), []);
  assert.deepEqual(rejected({ unit: 'kJ/mol', deltaHLabel: 'ΔH° (298 K): −40 kJ' }), []);
  assert.deepEqual(rejected({ activationLabel: 'Ea', deltaHLabel: 'ΔH < 0, toả nhiệt' }), []);
});

test('Khung hẹp: nhãn Ea đứng trên mức đỉnh để không đè đường cong, khung rộng giữ cạnh mũi tên', () => {
  const y = (width: number, part: string) => {
    const html = renderToStaticMarkup(h(EnergyProfileView, { theme: 'editorial', latexMode: 'none', width, reactantsEnergy: 0, activationEnergy: 184, productsEnergy: 9 }));
    return Number(new RegExp(`data-part="${part}"[^>]*? y1?="([\\d.]+)"`).exec(html)?.[1]);
  };
  assert.ok(y(300, 'activation-label') < y(300, 'peak-level'), 'khung hẹp: nhãn Ea phải ở trên mức đỉnh');
  assert.ok(y(520, 'activation-label') > y(520, 'peak-level'), 'khung rộng: nhãn Ea cạnh mũi tên như cũ');
});

test('Khung quá thấp thì hình cao thêm, rào năng lượng không bị ép dẹt', () => {
  const { segments } = drawFigure(EnergyProfileView, {
    theme: 'editorial',
    width: 420,
    height: 200,
    reactantsEnergy: 0,
    activationEnergy: 75,
    productsEnergy: -98,
    catalyzedActivationEnergy: 56,
    reactantsLabel: 'H2O2',
    productsLabel: 'H2O + ½O2',
  });
  const level = (part: string) => segments.find((segment) => segment.part === part)!.y1;
  const span = level('products-level') - level('peak-level');
  assert.ok(span >= 90, `vùng vẽ chỉ cao ${span}`);
});
