// Kiểm chứng toàn bộ 12 catalog đã sinh: mọi API runtime phải chạy được và đúng output contract.
// Mã thoát khác 0 khi có lỗi, có mục bị bỏ qua hoặc độ phủ dưới 100%.
//   node scripts/verify-examples.mjs [--package=<id>] [--json=<file>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkItem, loadCatalog, publicItems } from './lib/check-catalog.mjs';
import { readPackageDeclarations } from './lib/declarations.mjs';
import { crossMediumRenders, previewOfResult, runExample } from './lib/run-example.mjs';
import { assertCanvasSummary, assertSceneIr, assertSvgDocument } from '../src/runtime/outputContract.mjs';
import { LIBRARY_EXAMPLES_MAP } from './library-examples/index.mjs';
import { composeFullExampleCode } from './library-examples/helpers.mjs';

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = path.resolve(scriptsDir, '../..');
const catalogDir = path.resolve(scriptsDir, '../src/data/libraries');

const PACKAGE_IDS = [
  'fastgeo',
  'fastcalc',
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
];

const option = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const only = option('package');
const report = { packages: {}, libraryExamples: { total: 0, pass: 0, fail: 0, skipped: 0 } };
const failureLines = [];
const emptyCount = () => ({ total: 0, pass: 0, fail: 0, skipped: 0 });

for (const id of PACKAGE_IDS.filter((p) => !only || p === only)) {
  const library = loadCatalog(catalogDir, id);
  const declarations = readPackageDeclarations(path.join(workspaceRoot, id));
  const items = publicItems(library);

  const summary = {
    types: 0,
    byKind: {},
    checks: { 'export-smoke': emptyCount(), execution: emptyCount(), 'contract-match': emptyCount(), 'visual-render': emptyCount() },
    coverage: { declared: 0, catalog: 0, missing: [] },
    scenarios: 0,
  };
  report.packages[id] = summary;

  const declaredRuntime = new Set(
    [...declarations.values()].flatMap((symbols) => [...symbols].filter(([, d]) => d.kind !== 'type').map(([n]) => n))
  );
  const catalogNames = new Set(items.filter((i) => i.kind !== 'type').map((i) => i.name));
  summary.coverage = {
    declared: declaredRuntime.size,
    catalog: [...declaredRuntime].filter((n) => catalogNames.has(n)).length,
    missing: [...declaredRuntime].filter((n) => !catalogNames.has(n)),
  };
  for (const name of summary.coverage.missing) failureLines.push(`${id}/${name}: [COVERAGE] thiếu trong catalog`);

  for (const item of items) {
    const failures = await checkItem(item, id, declarations);
    for (const f of failures) failureLines.push(`${id}/${f.label}: ${f.message}`);
    if (item.kind === 'type') {
      summary.types += 1;
      continue;
    }
    summary.scenarios += item.scenarios?.length ?? 0;
    const kind = item.outputContract?.kind ?? 'missing';
    summary.byKind[kind] ??= emptyCount();
    summary.byKind[kind].total += 1;
    summary.byKind[kind][failures.length ? 'fail' : 'pass'] += 1;

    const failed = new Set(failures.map((f) => f.category));
    const visual = ['svg', 'scene-ir', 'canvas'].includes(kind) || ['svg', 'scene-ir', 'canvas'].includes(item.exampleOutput);
    const tally = (check, ok) => {
      summary.checks[check].total += 1;
      summary.checks[check][ok ? 'pass' : 'fail'] += 1;
    };
    tally('execution', !failed.has('execution'));
    // Chạy lỗi thì hai tầng sau chưa được chứng minh, không tính là đạt.
    tally('contract-match', !failed.has('execution') && !failed.has('contract'));
    if (visual) tally('visual-render', failures.length === 0);
  }
}

for (const [libId, examples] of Object.entries(LIBRARY_EXAMPLES_MAP)) {
  if (only && libId !== only) continue;
  for (const example of examples) {
    const { sections } = example;
    const variants = {
      full: composeFullExampleCode(sections),
      'with-lib': [sections.importsLib, sections.computeWithLib].map((s) => s.trim()).filter(Boolean).join('\n\n'),
      'without-lib': sections.computeWithoutLib.trim(),
    };
    for (const [variant, code] of Object.entries(variants)) {
      report.libraryExamples.total += 1;
      try {
        const { result } = await runExample(code);
        const preview = previewOfResult(result);
        if (preview.scene) assertSceneIr(preview.scene, libId);
        if (preview.svg !== undefined) assertSvgDocument(preview.svg, 'return.svg');
        if (preview.summary) assertCanvasSummary(preview.summary);
        report.libraryExamples.pass += 1;
      } catch (error) {
        report.libraryExamples.fail += 1;
        failureLines.push(`example:${libId}/${example.id}#${variant}: ${error.message}`);
      }
    }
  }
}

report.crossMedium = Object.fromEntries(crossMediumRenders);
for (const id of PACKAGE_IDS.filter((p) => !only || p === only)) {
  if (!report.crossMedium[id]) failureLines.push(`${id}: [RENDER] không có scene nào được render ở cả SVG và Canvas`);
}
console.log(`\nScene render cả SVG và Canvas: ${Object.entries(report.crossMedium).map(([k, v]) => `${k} ${v}`).join(', ')}`);

const cell = (c) => `${c.pass}/${c.total}` + (c.fail ? ` (fail ${c.fail})` : '') + (c.skipped ? ` (skipped ${c.skipped})` : '');
for (const [id, s] of Object.entries(report.packages)) {
  console.log(`\n${id}: coverage ${s.coverage.catalog}/${s.coverage.declared}, ${s.types} type, ${s.scenarios} scenario`);
  console.log('  ' + Object.entries(s.checks).map(([k, c]) => `${k} ${cell(c)}`).join(' · '));
  console.log('  ' + Object.entries(s.byKind).sort().map(([k, c]) => `${k} ${cell(c)}`).join(' · '));
}
console.log(`\nLibrary examples: ${cell(report.libraryExamples)}`);
if (failureLines.length) {
  console.error(`\n${failureLines.length} lỗi:`);
  for (const line of failureLines) console.error(`  - ${line}`);
  process.exitCode = 1;
}
if (option('json')) fs.writeFileSync(option('json'), JSON.stringify({ ...report, failures: failureLines }, null, 2) + '\n');
