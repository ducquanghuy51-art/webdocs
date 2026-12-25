import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { compileMdxDeck } from '../../../src/lib/slide/compiler/parser/compileMdxDeck';
import { buildMdxDeckDocument, serializeComponentToMdx } from '../../../src/app/data/deck-mdx';
import {
  LIVE_DECK_EXAMPLES,
  LIVE_DECK_SUBJECT_LABELS,
  getLiveDeckById,
  getLiveDeckMdxData,
  type LiveDeckExample,
} from '../../../src/app/data/live-decks';
import { STEM_DEMO_DECKS, getStemDeckById } from '../../../src/app/data/stem-decks';
import { computeIntegralGaussDeckData } from '../../../examples/decks/tich-phan-gauss/tich-phan-gauss.compute';
import { computeDijkstraDeckData } from '../../../examples/decks/dijkstra-fastgraph/dijkstra-fastgraph.compute';
import { computeImo2025P2DeckData } from '../../../examples/decks/imo-2025-p2/imo-2025-p2.compute';
import { computeNemXienCoHocDeckData } from '../../../examples/decks/nem-xien-co-hoc/nem-xien-co-hoc.compute';
import { computeChuTrinhCarnotDeckData } from '../../../examples/decks/chu-trinh-carnot/chu-trinh-carnot.compute';
import { computeSongDienTuDeckData } from '../../../examples/decks/song-dien-tu/song-dien-tu.compute';
import { computePhucChatBatDienDeckData } from '../../../examples/decks/phuc-chat-bat-dien/phuc-chat-bat-dien.compute';
import { computeEsteEtylAxetatDeckData } from '../../../examples/decks/este-etyl-axetat/este-etyl-axetat.compute';
import { computeChuanDoVaPinDienHoaDeckData } from '../../../examples/decks/chuan-do-va-pin-dien-hoa/chuan-do-va-pin-dien-hoa.compute';
import { computeFastComputeShowcaseEnvelopes } from '../../../examples/fast-compute-showcase/fast-compute-showcase.compute';

const EXAMPLES_DIR = path.resolve(import.meta.dirname, '../../../examples');

test('serializeComponentToMdx preserves LaTeX backslashes, quotes, and multi-line strings losslessly', () => {
  const mdx = serializeComponentToMdx('ConceptDefinitionEditorial', {
    key: 'should-be-omitted',
    title: 'Tích phân Xác định',
    formula: String.raw`\int_{a}^{b} f(x)\,dx = F(b) - F(a)`,
    code: 'line1\nline2',
    highlighted: true,
    count: 3,
  });

  assert.ok(!mdx.includes('should-be-omitted'));
  assert.ok(mdx.includes('title="Tích phân Xác định"'));
  assert.ok(mdx.includes('formula={"\\\\int_{a}^{b} f(x)\\\\,dx = F(b) - F(a)"}'));
  assert.ok(mdx.includes('code={`line1\nline2`}'));
  assert.ok(mdx.includes('  highlighted\n'));
  assert.ok(mdx.includes('count={3}'));
});

test('buildMdxDeckDocument formats YAML frontmatter and --- separators cleanly', () => {
  const doc = buildMdxDeckDocument(
    {
      title: 'Demo "Quotes"',
      deckId: 'demo',
      subject: 'Toán',
      transition: 'fade-scale',
    },
    ['<SlideA />', '<SlideB />'],
  );

  assert.ok(doc.startsWith('---\ntitle: "Demo \\"Quotes\\""\ndeck: "demo"'));
  assert.ok(doc.includes('<SlideA />\n\n---\n\n<SlideB />'));
});

test('LIVE_DECK_EXAMPLES and STEM_DEMO_DECKS remain empty base arrays', () => {
  assert.equal(LIVE_DECK_EXAMPLES.length, 0);
  assert.equal(STEM_DEMO_DECKS.length, 0);
  assert.equal(getLiveDeckById('tich-phan'), undefined);
  assert.equal(getStemDeckById('tich-phan'), undefined);
  assert.equal(LIVE_DECK_SUBJECT_LABELS.math, 'Toán');
});

test('LiveDeckExample contract supports separated sources, runtime output, and MDX bundle generation', () => {
  const sampleDeck: LiveDeckExample = {
    id: 'sample-calc',
    shortLabel: 'Sample Calc',
    title: 'Ví dụ Kiểm thử Contract',
    subject: 'math',
    subjectLabel: 'Toán · Giải tích',
    packagesUsed: ['fastcalc', 'lib'],
    summary: 'Kiểm thử hợp đồng LiveDeckExample.',
    stepHint: 'Nhấn → để chuyển bước',
    slideCount: 1,
    slideMeta: [{ id: 's1', label: 'Slide 1', purpose: 'function-analysis' }],
    createSlides: () => [createElement('div', { key: 's1' }, 'Slide 1')],
    sources: {
      computeTs: 'export const area = 5.476;',
      interfaceTsx: 'export function Demo() { return null; }',
      mdxDocument: '',
      slideMdxBlocks: ['<FunctionAnalysisEditorial title="Demo" />'],
    },
    getRuntimeOutput: (slideIndex) => ({ slideIndex, area: 5.476 }),
  };

  const mdxBundle = getLiveDeckMdxData(sampleDeck, 'directional-slide');
  assert.equal(mdxBundle.slideBlocks.length, 1);
  assert.ok(mdxBundle.fullDocument.includes('deck: "sample-calc"'));
  assert.ok(mdxBundle.fullDocument.includes('<FunctionAnalysisEditorial title="Demo" />'));
  assert.deepEqual(sampleDeck.getRuntimeOutput(0), { slideIndex: 0, area: 5.476 });
});

test('tich-phan-gauss compute module calls fastcalc & faststats and returns real values', () => {
  const computeSource = fs.readFileSync(
    path.join(EXAMPLES_DIR, 'decks', 'tich-phan-gauss', 'tich-phan-gauss.compute.ts'),
    'utf8',
  );
  assert.ok(computeSource.includes("from 'fastcalc'"));
  assert.ok(computeSource.includes("from 'faststats'"));

  const runtime = computeIntegralGaussDeckData();
  assert.equal(runtime.integralValue, 5.476);
  assert.equal(runtime.meanHeight, 2.651);
  assert.equal(runtime.samplePointsCount, 10);
  assert.ok(runtime.svgLength > 100);
});

test('dijkstra-fastgraph compute module calls fastgraph adapter and returns shortest path', () => {
  const computeSource = fs.readFileSync(
    path.join(EXAMPLES_DIR, 'decks', 'dijkstra-fastgraph', 'dijkstra-fastgraph.compute.ts'),
    'utf8',
  );
  assert.ok(computeSource.includes('computeFastGraphTrace'));

  const runtime = computeDijkstraDeckData();
  assert.equal(runtime.distance, 10);
  assert.deepEqual(runtime.path, ['A', 'C', 'B', 'D', 'E']);
  assert.equal(runtime.framesCount, 3);
  assert.ok(runtime.svgLength > 100);
});

test('imo-2025-p2 compute module constructs IMO 2025 Problem 2 via fastgeo and verifies tangency', () => {
  const computeSource = fs.readFileSync(
    path.join(EXAMPLES_DIR, 'decks', 'imo-2025-p2', 'imo-2025-p2.compute.ts'),
    'utf8',
  );
  assert.ok(computeSource.includes("from 'fastgeo'"));
  assert.ok(computeSource.includes('isTangent'));

  const runtime = computeImo2025P2DeckData();
  assert.equal(runtime.isTangentVerified, true);
  assert.ok(runtime.svg.startsWith('<svg'));
  assert.ok(runtime.svgLength > 500);
  assert.ok(runtime.circumradiusBEF > 0);
});

test('All Phase 4 .mdx example files compile cleanly via @mdx-js/mdx with zero errors', async () => {
  const mdxFiles = [
    path.join(EXAMPLES_DIR, 'decks', 'tich-phan-gauss', 'tich-phan-gauss.mdx'),
    path.join(EXAMPLES_DIR, 'decks', 'dijkstra-fastgraph', 'dijkstra-fastgraph.mdx'),
    path.join(EXAMPLES_DIR, 'decks', 'imo-2025-p2', 'imo-2025-p2.mdx'),
    path.join(EXAMPLES_DIR, 'decks', 'quang-dien-bohr', 'quang-dien-bohr.mdx'),
    path.join(EXAMPLES_DIR, 'decks', 'cau-tao-nguyen-tu-bohr', 'cau-tao-nguyen-tu-bohr.mdx'),
    path.join(EXAMPLES_DIR, 'decks', 'nem-xien-co-hoc', 'nem-xien-co-hoc.mdx'),
    path.join(EXAMPLES_DIR, 'decks', 'chu-trinh-carnot', 'chu-trinh-carnot.mdx'),
    path.join(EXAMPLES_DIR, 'decks', 'song-dien-tu', 'song-dien-tu.mdx'),
    path.join(EXAMPLES_DIR, 'decks', 'phuc-chat-bat-dien', 'phuc-chat-bat-dien.mdx'),
    path.join(EXAMPLES_DIR, 'decks', 'este-etyl-axetat', 'este-etyl-axetat.mdx'),
    path.join(EXAMPLES_DIR, 'decks', 'chuan-do-va-pin-dien-hoa', 'chuan-do-va-pin-dien-hoa.mdx'),
    path.join(EXAMPLES_DIR, 'fast-compute-showcase', 'fast-compute-showcase.mdx'),
  ];

  for (const filePath of mdxFiles) {
    const mdxContent = fs.readFileSync(filePath, 'utf8');
    const compiled = await compileMdxDeck(mdxContent);
    assert.equal(compiled.errors.length, 0, `${filePath}: ${JSON.stringify(compiled.errors)}`);
    assert.equal(compiled.slides.length, 1);
    assert.equal(compiled.slides[0].isProseSlide, false);
    assert.equal(typeof compiled.slides[0].Component, 'function');
  }
});

test('6 Physics & Chemistry live-deck compute modules return valid SceneIR, SVG, and metrics', () => {
  const mech = computeNemXienCoHocDeckData();
  assert.ok(mech.svg.startsWith('<svg'));
  assert.ok(mech.range > 60 && mech.maxHeight > 15);

  const thermo = computeChuTrinhCarnotDeckData();
  assert.ok(thermo.svg.startsWith('<svg'));
  assert.ok(Math.abs(thermo.efficiency - 0.5) < 1e-4);

  const em = computeSongDienTuDeckData();
  assert.ok(em.svg.startsWith('<svg'));
  assert.ok(em.wavelengthM > 2.9 && em.wavelengthM < 3.1);

  const inorg = computePhucChatBatDienDeckData();
  assert.ok(inorg.svg.startsWith('<svg'));
  assert.equal(inorg.geometry, 'octahedral');

  const org = computeEsteEtylAxetatDeckData();
  assert.ok(org.svg.startsWith('<svg'));
  assert.ok(org.molarMass > 87 && org.molarMass < 89);

  const app = computeChuanDoVaPinDienHoaDeckData();
  assert.ok(app.svg.startsWith('<svg'));
  assert.equal(app.spinState, 'low-spin');
  assert.equal(app.unpairedElectrons, 0);
});

test('examples/fast-compute-showcase returns 12 ComputeResultEnvelope items in canonical order', () => {
  const envs = computeFastComputeShowcaseEnvelopes();
  assert.equal(envs.length, 12);
  assert.deepEqual(
    envs.map((e) => e.engine),
    [
      'fastcalc',
      'fastgeo',
      'fastgraph',
      'faststats',
      'fastmechanicdynamics',
      'fastthermodynamics',
      'fastelectromagnetics',
      'fastnuclearquantum',
      'fastgeneralchemistry',
      'fastinorganicchemistry',
      'fastorganicchemistry',
      'fastappliedchemistry',
    ],
  );
  for (const env of envs) {
    assert.ok(env.scene && env.svg?.startsWith('<svg'));
  }
});
