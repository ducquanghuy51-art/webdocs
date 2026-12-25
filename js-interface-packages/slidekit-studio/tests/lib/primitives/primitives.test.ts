import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRIMITIVE_REGISTRY,
  getPrimitiveById,
  getPrimitiveCategoryCounts,
  getPrimitivesByCategory,
} from '../../../src/lib/primitives/shared/registry';
import {
  PRIMITIVE_SURFACE_LIST,
  PRIMITIVE_SURFACE_TOKENS,
  getEffectivePrimitiveTokens,
  resolvePrimitiveTokens,
} from '../../../src/lib/primitives/shared/tokens';
import {
  buildAreaPath,
  buildLinearPath,
  buildMonotoneSplinePath,
  computeLinearRegression,
  computeNiceTicks,
  formatMetricValue,
} from '../../../src/lib/primitives/shared/charts/utils';
import {
  buildBracePath,
  buildConnectorCurve,
  computeRadialNodes,
  computeVennLayout,
  layoutHierarchyTree,
} from '../../../src/lib/primitives/diagrams/utils';
import { buildSumiInkPath } from '../../../src/lib/primitives/overlays/utils';
import {
  computeCodeDiffLines,
  parseHighlightLines,
  resolveStepHighlightLines,
  tokenizeCodeLine,
} from '../../../src/lib/primitives/code/utils';
import {
  describeSvgArc,
  renderKatexToHtml,
  resolveAspectRatioValue,
} from '../../../src/lib/primitives/shared/utils';
import {
  layoutArchitectureDag,
  resolveBentoCellSpans,
} from '../../../src/lib/primitives/signatures/utils';
import { resolveSpotlightCallout } from '../../../src/lib/primitives/effects/utils';

test('parseHighlightLines parses ranges, single numbers, and arrays', () => {
  assert.deepEqual([...parseHighlightLines('1, 3-5, 8')].sort((a, b) => a - b), [1, 3, 4, 5, 8]);
  assert.deepEqual([...parseHighlightLines('5-3')].sort((a, b) => a - b), [3, 4, 5]);
  assert.deepEqual([...parseHighlightLines([2, 4, 4, -1, 0])].sort((a, b) => a - b), [2, 4]);
  assert.equal(parseHighlightLines('').size, 0);
  assert.equal(parseHighlightLines(undefined).size, 0);
});

test('resolveStepHighlightLines switches by step and respects printMode', () => {
  const stepMap = { 1: '2', 2: '4-6' };

  assert.deepEqual([...resolveStepHighlightLines(1, '1', stepMap, false)], [2]);
  assert.deepEqual([...resolveStepHighlightLines(2, '1', stepMap, false)].sort((a, b) => a - b), [
    4, 5, 6,
  ]);
  // Falls back to static highlight when step has no entry
  assert.deepEqual([...resolveStepHighlightLines(0, '1', stepMap, false)], [1]);
  // Print mode ignores transient step highlight and uses static highlight
  assert.deepEqual([...resolveStepHighlightLines(2, '1-2', stepMap, true)].sort((a, b) => a - b), [
    1, 2,
  ]);
});

test('renderKatexToHtml renders valid inline & display math and handles invalid LaTeX safely', () => {
  const display = renderKatexToHtml(String.raw`\frac{n(n+1)}{2}`, true);
  assert.equal(display.hasError, false);
  assert.match(display.html, /katex-display/);

  const inline = renderKatexToHtml(String.raw`O(\log n)`, false);
  assert.equal(inline.hasError, false);
  assert.doesNotMatch(inline.html, /katex-display/);
  assert.match(inline.html, /katex/);

  const invalid = renderKatexToHtml(String.raw`\unknownmacro{123}`, true);
  assert.equal(invalid.hasError, true);
  assert.ok(invalid.html.length > 0);

  const empty = renderKatexToHtml('   ', true);
  assert.equal(empty.hasError, false);
  assert.equal(empty.html, '');
});

test('resolveAspectRatioValue converts ratio tokens cleanly', () => {
  assert.equal(resolveAspectRatioValue('16/9'), '16 / 9');
  assert.equal(resolveAspectRatioValue('4/3'), '4 / 3');
  assert.equal(resolveAspectRatioValue(1.5), '1.5');
  assert.equal(resolveAspectRatioValue('auto'), undefined);
});

test('surface tokens define complete WCAG palettes for editorial, kinetic, and blueprint', () => {
  assert.deepEqual(PRIMITIVE_SURFACE_LIST, ['editorial', 'kinetic', 'blueprint']);
  assert.equal(resolvePrimitiveTokens('inherit'), null);
  assert.equal(resolvePrimitiveTokens(undefined), null);

  for (const surface of PRIMITIVE_SURFACE_LIST) {
    const tokens = resolvePrimitiveTokens(surface);
    assert.ok(tokens, `Expected tokens for ${surface}`);
    assert.equal(tokens.surface, surface);
    assert.equal(tokens.seriesPalette.length, 5);
    assert.ok(tokens.inkPrimary.length > 0);
    assert.ok(tokens.accent.length > 0);
    assert.ok(tokens.syntax.keyword.length > 0);
    assert.ok(tokens.radiusPx >= 2);
  }

  assert.equal(PRIMITIVE_SURFACE_TOKENS.kinetic.isDark, true);
  assert.equal(PRIMITIVE_SURFACE_TOKENS.editorial.isDark, false);
  assert.equal(PRIMITIVE_SURFACE_TOKENS.blueprint.isDark, false);
  assert.equal(getEffectivePrimitiveTokens('inherit', 'blueprint').surface, 'blueprint');
});

test('tokenizeCodeLine classifies TypeScript, Python, SQL, and Vietnamese UTF-8 text accurately', () => {
  const tsLine = `const mid: number = calcMid(lo, 42); // Tìm kiếm nhị phân`;
  const tsTokens = tokenizeCodeLine(tsLine, 'typescript');
  assert.equal(tsTokens.map((t) => t.value).join(''), tsLine);
  assert.ok(tsTokens.some((t) => t.type === 'keyword' && t.value === 'const'));
  assert.ok(tsTokens.some((t) => t.type === 'type' && t.value === 'number'));
  assert.ok(tsTokens.some((t) => t.type === 'function' && t.value === 'calcMid'));
  assert.ok(tsTokens.some((t) => t.type === 'number' && t.value === '42'));
  assert.ok(tsTokens.some((t) => t.type === 'comment' && t.value.includes('Tìm kiếm nhị phân')));

  const pyLine = `def solve(msg="Xin chào tiếng Việt"): # Ghi chú`;
  const pyTokens = tokenizeCodeLine(pyLine, 'python');
  assert.equal(pyTokens.map((t) => t.value).join(''), pyLine);
  assert.ok(pyTokens.some((t) => t.type === 'keyword' && t.value === 'def'));
  assert.ok(pyTokens.some((t) => t.type === 'string' && t.value === '"Xin chào tiếng Việt"'));
  assert.ok(pyTokens.some((t) => t.type === 'comment' && t.value === '# Ghi chú'));

  const sqlLine = `SELECT count(*) FROM metrics WHERE latency_ms < 50;`;
  const sqlTokens = tokenizeCodeLine(sqlLine, 'sql');
  assert.equal(sqlTokens.map((t) => t.value).join(''), sqlLine);
  assert.ok(sqlTokens.some((t) => t.type === 'keyword' && t.value === 'SELECT'));
  assert.ok(sqlTokens.some((t) => t.type === 'keyword' && t.value === 'WHERE'));

  assert.deepEqual(tokenizeCodeLine('', 'ts'), []);
});

test('computeCodeDiffLines computes accurate LCS diff rows and line numbers', () => {
  const before = ['const a = 1;', 'const mid = (lo + hi) / 2;', 'return mid;'].join('\n');
  const after = ['const a = 1;', 'const mid = lo + ((hi - lo) >>> 1);', 'return mid;'].join('\n');

  const diff = computeCodeDiffLines(before, after, 10);
  assert.equal(diff.unchangedCount, 2);
  assert.equal(diff.removedCount, 1);
  assert.equal(diff.addedCount, 1);
  assert.equal(diff.lines.length, 4);

  assert.deepEqual(diff.lines[0], {
    kind: 'context',
    oldLineNumber: 10,
    newLineNumber: 10,
    text: 'const a = 1;',
  });
  assert.equal(diff.lines[1].kind, 'removed');
  assert.equal(diff.lines[1].oldLineNumber, 11);
  assert.equal(diff.lines[1].newLineNumber, null);
  assert.equal(diff.lines[2].kind, 'added');
  assert.equal(diff.lines[2].oldLineNumber, null);
  assert.equal(diff.lines[2].newLineNumber, 11);
  assert.deepEqual(diff.lines[3], {
    kind: 'context',
    oldLineNumber: 12,
    newLineNumber: 12,
    text: 'return mid;',
  });

  const identical = computeCodeDiffLines('a\nb', 'a\nb');
  assert.equal(identical.addedCount, 0);
  assert.equal(identical.removedCount, 0);
  assert.equal(identical.unchangedCount, 2);

  const emptyDiff = computeCodeDiffLines('', '');
  assert.equal(emptyDiff.lines.length, 0);
});

test('PRIMITIVE_REGISTRY registers all 7 P1 core primitives with unique IDs and valid snippets', () => {
  const corePrimitives = getPrimitivesByCategory('core');
  assert.equal(corePrimitives.length, 7);

  const expectedIds = [
    'math-block',
    'equation-derivation',
    'code-block',
    'diff-code-block',
    'terminal-block',
    'step-item',
    'diagram-frame',
  ];
  const ids = PRIMITIVE_REGISTRY.map((entry) => entry.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of expectedIds) {
    const entry = getPrimitiveById(id);
    assert.ok(entry, `Missing registry entry for ${id}`);
    assert.ok(entry.title.length > 0);
    assert.ok(entry.summary.length > 0);
    const jsx = entry.buildJsxSnippet(entry.defaultProps);
    const mdx = entry.buildMdxSnippet(entry.defaultProps);
    assert.ok(jsx.includes(`<${entry.componentName}`), `JSX snippet should render <${entry.componentName}`);
    assert.ok(mdx.includes(`<${entry.componentName}`), `MDX snippet should render <${entry.componentName}`);
  }

  const counts = getPrimitiveCategoryCounts();
  assert.equal(counts.core, 7);
  assert.equal(counts.data, 7);
  assert.equal(counts.diagrams, 7);
  assert.equal(counts.media, 6);
  assert.equal(counts.signature, 9);
  assert.equal(PRIMITIVE_REGISTRY.length, 36);
});

test('computeNiceTicks produces clean axis ticks and safely handles edge bounds', () => {
  const std = computeNiceTicks(0, 94, 5);
  assert.equal(std.min, 0);
  assert.ok(std.max >= 94);
  assert.ok(std.step > 0);
  assert.ok(std.ticks.length >= 3 && std.ticks.length <= 8);

  const flat = computeNiceTicks(50, 50, 4);
  assert.ok(flat.min < 50 && flat.max > 50);

  const inverted = computeNiceTicks(100, 20, 4);
  assert.ok(inverted.min <= 20 && inverted.max >= 100);
});

test('buildLinearPath, buildMonotoneSplinePath, and buildAreaPath generate valid SVG geometry', () => {
  const pts = [
    { x: 0, y: 100 },
    { x: 50, y: 60 },
    { x: 100, y: 40 },
    { x: 150, y: 20 },
  ];

  assert.equal(buildLinearPath([]), '');
  assert.equal(buildLinearPath(pts), 'M 0 100 L 50 60 L 100 40 L 150 20');

  assert.equal(buildMonotoneSplinePath([]), '');
  assert.equal(buildMonotoneSplinePath([pts[0]]), 'M 0 100');
  const spline = buildMonotoneSplinePath(pts);
  assert.match(spline, /^M 0 100 C .* 150 20$/);

  const area = buildAreaPath(pts, 120, true);
  assert.match(area, /^M 0 100 C .* L 150 120 L 0 120 Z$/);
  assert.equal(buildAreaPath([pts[0]], 120, true), '');
});

test('describeSvgArc builds valid circular arc commands and clamps full 360° sweeps', () => {
  const quarter = describeSvgArc(100, 100, 50, 0, 90);
  assert.match(quarter, /^M 100 50 A 50 50 0 0 1 150 100$/);

  const full = describeSvgArc(100, 100, 50, 0, 360);
  assert.match(full, /^M 100 50 A 50 50 0 1 1 /);

  assert.equal(describeSvgArc(100, 100, 0, 0, 90), '');
  assert.equal(describeSvgArc(100, 100, 50, 45, 45), '');
});

test('computeLinearRegression solves exact OLS slope, intercept, and R²', () => {
  const exact = computeLinearRegression([
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 3, y: 7 },
    { x: 4, y: 9 },
  ]);
  assert.ok(exact);
  assert.ok(Math.abs(exact.slope - 2) < 1e-9);
  assert.ok(Math.abs(exact.intercept - 1) < 1e-9);
  assert.ok(Math.abs(exact.r2 - 1) < 1e-9);

  assert.equal(computeLinearRegression([{ x: 1, y: 2 }]), null);
  assert.equal(
    computeLinearRegression([
      { x: 5, y: 1 },
      { x: 5, y: 9 },
    ]),
    null,
  );
});

test('formatMetricValue formats units, magnitudes, precision, and invalid values cleanly', () => {
  assert.equal(formatMetricValue(94.6, '%'), '94.6%');
  assert.equal(formatMetricValue(42, 'ms'), '42 ms');
  assert.equal(formatMetricValue(14500), '14.5k');
  assert.equal(formatMetricValue(2_400_000), '2.4M');
  assert.equal(formatMetricValue(3.14159, 's', 2), '3.14 s');
  assert.equal(formatMetricValue(Number.NaN, '%'), '—');
});

test('PRIMITIVE_REGISTRY registers all 7 P2 data visualization primitives with valid snippets', () => {
  const dataPrimitives = getPrimitivesByCategory('data');
  assert.equal(dataPrimitives.length, 7);

  const expectedDataIds = [
    'bar-chart-block',
    'line-area-chart',
    'donut-gauge-ring',
    'scatter-plot-matrix',
    'data-table-block',
    'kpi-metric-tile',
    'progress-benchmark-bar',
  ];

  for (const id of expectedDataIds) {
    const entry = getPrimitiveById(id);
    assert.ok(entry, `Missing registry entry for ${id}`);
    assert.equal(entry.category, 'data');
    assert.ok(entry.title.length > 0);
    assert.ok(entry.summary.length > 0);
    const jsx = entry.buildJsxSnippet(entry.defaultProps);
    const mdx = entry.buildMdxSnippet(entry.defaultProps);
    assert.ok(jsx.includes(`<${entry.componentName}`), `JSX snippet should render <${entry.componentName}`);
    assert.ok(mdx.includes(`<${entry.componentName}`), `MDX snippet should render <${entry.componentName}`);
  }
});

test('layoutHierarchyTree produces non-overlapping depth-ordered coordinates and valid edges', () => {
  const layout = layoutHierarchyTree(
    {
      id: 'root',
      label: 'Root',
      children: [
        {
          id: 'a',
          label: 'A',
          children: [
            { id: 'a1', label: 'A1' },
            { id: 'a2', label: 'A2' },
          ],
        },
        {
          id: 'b',
          label: 'B',
          children: [{ id: 'b1', label: 'B1' }],
        },
      ],
    },
    600,
    240,
  );

  assert.equal(layout.nodes.length, 6);
  assert.equal(layout.edges.length, 5);
  assert.equal(layout.maxDepth, 2);

  // Siblings on the same depth must have strictly separated X coordinates
  const depth2 = layout.nodes.filter((n) => n.depth === 2).sort((x, y) => x.x - y.x);
  assert.equal(depth2.length, 3);
  assert.ok(depth2[1].x - depth2[0].x > 50);
  assert.ok(depth2[2].x - depth2[1].x > 50);

  // Deeper levels must sit strictly below parent levels
  const rootNode = layout.nodes.find((n) => n.id === 'root')!;
  assert.ok(rootNode.y < depth2[0].y);
});

test('computeRadialNodes, buildConnectorCurve, buildBracePath, and computeVennLayout generate valid geometry', () => {
  const radial = computeRadialNodes(4, 150, 150, 80, 0);
  assert.equal(radial.length, 4);
  assert.equal(radial[0].x, 150);
  assert.equal(radial[0].y, 70);
  assert.equal(radial[1].x, 230);
  assert.equal(radial[1].y, 150);
  assert.equal(computeRadialNodes(0, 100, 100, 50).length, 0);

  const straight = buildConnectorCurve({ x: 0, y: 0 }, { x: 100, y: 0 }, 'straight');
  assert.equal(straight.path, 'M 0 0 L 100 0');
  assert.equal(straight.endAngleDeg, 0);

  const elbow = buildConnectorCurve({ x: 10, y: 20 }, { x: 110, y: 80 }, 'elbow');
  assert.match(elbow.path, /^M 10 20 L 60 20 L 60 80 L 110 80$/);

  const curved = buildConnectorCurve({ x: 0, y: 0 }, { x: 100, y: 50 }, 'curved');
  assert.match(curved.path, /^M 0 0 Q .* 100 50$/);

  const brace = buildBracePath({ x: 20, y: 100 }, { x: 220, y: 100 }, 16);
  assert.match(brace.path, /^M 20 100 Q .* 220 100$/);
  assert.equal(Math.round(brace.tip.x), 120);
  assert.equal(Math.round(brace.tip.y), 116);

  const venn2 = computeVennLayout(2, 540, 224);
  assert.equal(venn2.circles.length, 2);
  assert.ok(venn2.circles[0].cx < venn2.circles[1].cx);

  const venn3 = computeVennLayout(3, 540, 224);
  assert.equal(venn3.circles.length, 3);
  assert.ok(venn3.circles[0].cy < venn3.circles[1].cy);
});

test('PRIMITIVE_REGISTRY registers all 7 P3 diagram and 6 P3 media primitives with valid snippets', () => {
  const diagramPrimitives = getPrimitivesByCategory('diagrams');
  const mediaPrimitives = getPrimitivesByCategory('media');
  assert.equal(diagramPrimitives.length, 7);
  assert.equal(mediaPrimitives.length, 6);

  const expectedP3Ids = [
    'process-chevron-flow',
    'hierarchy-tree-graph',
    'cycle-radial-diagram',
    'matrix-quadrant-2x2',
    'venn-overlap-diagram',
    'timeline-rail',
    'connector-annotation',
    'media-mask-frame',
    'device-mockup-frame',
    'before-after-compare',
    'callout-box',
    'quote-pull-block',
    'footnote-reference-bar',
  ];

  for (const id of expectedP3Ids) {
    const entry = getPrimitiveById(id);
    assert.ok(entry, `Missing registry entry for ${id}`);
    assert.ok(entry.category === 'diagrams' || entry.category === 'media');
    const jsx = entry.buildJsxSnippet(entry.defaultProps);
    const mdx = entry.buildMdxSnippet(entry.defaultProps);
    assert.ok(jsx.includes(`<${entry.componentName}`), `JSX snippet should render <${entry.componentName}`);
    assert.ok(mdx.includes(`<${entry.componentName}`), `MDX snippet should render <${entry.componentName}`);
  }
});

test('P4 pure geometry helpers produce valid Sumi-e paths, Bento spans, Spotlight anchors, and layered DAG buses', () => {
  const underline = buildSumiInkPath('underline', 200, 44);
  assert.match(underline.primary, /^M /);
  assert.ok(underline.secondary && underline.secondary.startsWith('M '));
  assert.match(buildSumiInkPath('circle', 200, 44).primary, /^M .* C /);
  assert.match(buildSumiInkPath('bracket', 200, 44).primary, /^M .* Q /);
  assert.match(buildSumiInkPath('highlight', 200, 44).primary, /^M .* Q /);

  const heroSpans = resolveBentoCellSpans('hero-left', 3);
  assert.equal(heroSpans.length, 3);
  assert.deepEqual(heroSpans[0], { colSpan: 7, rowSpan: 2 });
  assert.equal(heroSpans[1].colSpan, 5);

  const asymSpans = resolveBentoCellSpans('asymmetric-5', 5);
  assert.equal(asymSpans[0].colSpan + asymSpans[1].colSpan + asymSpans[2].colSpan, 12);
  assert.equal(asymSpans[3].colSpan + asymSpans[4].colSpan, 12);

  const spot = resolveSpotlightCallout({
    id: 's1',
    x: 10,
    y: 12,
    width: 35,
    height: 30,
    label: 'Zone A',
  });
  assert.equal(spot.calloutSide, 'bottom');
  assert.ok(spot.anchorY > spot.clamped.y + spot.clamped.height);

  const dag = layoutArchitectureDag(
    [
      { id: 'c', label: 'Client', layer: 0 },
      { id: 'e', label: 'Edge', layer: 1 },
      { id: 'w1', label: 'Worker A', layer: 2 },
      { id: 'w2', label: 'Worker B', layer: 2 },
      { id: 'db', label: 'Storage', layer: 3 },
    ],
    [
      { id: 'e1', from: 'c', to: 'e', label: 'HTTPS' },
      { id: 'e2', from: 'e', to: 'w1', label: 'gRPC' },
      { id: 'e3', from: 'e', to: 'w2', label: 'Stream' },
      { id: 'e4', from: 'w1', to: 'db', label: 'SQL' },
    ],
    600,
    230,
  );
  assert.equal(dag.nodes.length, 5);
  assert.equal(dag.edges.length, 4);
  assert.equal(dag.layerHeaders.length, 4);
  // Layers must progress strictly left-to-right
  for (let i = 1; i < dag.layerHeaders.length; i += 1) {
    assert.ok(dag.layerHeaders[i].x > dag.layerHeaders[i - 1].x);
  }
  // Workers on the same layer must be vertically separated without overlap
  const w1 = dag.nodes.find((n) => n.id === 'w1')!;
  const w2 = dag.nodes.find((n) => n.id === 'w2')!;
  assert.ok(w2.y >= w1.y + w1.height);
});

test('PRIMITIVE_REGISTRY registers all 9 P4 Ultra-Aesthetic Signature primitives (36 total) with valid snippets', () => {
  const sigPrimitives = getPrimitivesByCategory('signature');
  assert.equal(sigPrimitives.length, 9);

  const expectedSignatureIds = [
    'editorial-theorem-card',
    'marginalia-layout',
    'sumi-ink-annotation',
    'liquid-glass-panel',
    'bento-showcase-grid',
    'focus-spotlight-lens',
    'blueprint-spec-sheet',
    'architecture-node-canvas',
    'live-formula-inspector',
  ];

  for (const id of expectedSignatureIds) {
    const entry = getPrimitiveById(id);
    assert.ok(entry, `Missing registry entry for ${id}`);
    assert.equal(entry.category, 'signature');
    const jsx = entry.buildJsxSnippet(entry.defaultProps);
    const mdx = entry.buildMdxSnippet(entry.defaultProps);
    assert.ok(jsx.includes(`<${entry.componentName}`), `JSX snippet should render <${entry.componentName}`);
    assert.ok(mdx.includes(`<${entry.componentName}`), `MDX snippet should render <${entry.componentName}`);
  }

  // Verify every segmented KaTeX fragment in LiveFormulaInspector parses cleanly without red error spans
  const formulaEntry = getPrimitiveById('live-formula-inspector')!;
  const formulaParts = (formulaEntry.defaultProps as { parts: Array<{ latex: string }> }).parts;
  assert.ok(formulaParts.length >= 4);
  for (const part of formulaParts) {
    const rendered = renderKatexToHtml(part.latex, false);
    assert.equal(rendered.hasError, false, `Formula fragment failed KaTeX: ${part.latex}`);
    assert.ok(!rendered.html.includes('katex-error'), `Fragment produced katex-error: ${part.latex}`);
  }
});



