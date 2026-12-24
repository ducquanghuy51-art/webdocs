import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const projects = [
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
];

// Danh sách gói đúng bằng 12: thư mục fast* lạ hoặc thiếu đều là lỗi.
const found = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name.startsWith('fast') && existsSync(join(root, entry.name, 'package.json')))
  .map((entry) => entry.name);
const unlisted = found.filter((name) => !projects.includes(name));
const missing = projects.filter((name) => !found.includes(name));
if (projects.length !== 12 || unlisted.length > 0 || missing.length > 0) {
  console.error(`[FAIL] package list: ngoài danh sách [${unlisted}], thiếu [${missing}]`);
  process.exit(1);
}

const requiredSubpaths = [
  '.',
  './ir',
  './svg',
  './canvas',
  './themes',
  './errors',
  './serialization',
  './types',
];

const requiredSrcFiles = [
  'tsconfig.json',
  'tsconfig.test.json',
  'src/index.ts',
  'src/core/config.ts',
  'src/core/context.ts',
  'src/core/factories.ts',
  'src/compute/index.ts',
  'src/ir/index.ts',
  'src/drivers/svg/index.ts',
  'src/drivers/canvas/index.ts',
  'src/themes/index.ts',
  'src/errors/index.ts',
  'src/serialization/index.ts',
  'src/types/index.ts',
  'src/internal/utils/freeze.ts',
  'src/internal/validation/index.ts',
];

const requiredThemes = [
  'sgk-vietnam',
  'nordic-textbook',
  'ams-classic',
  'swiss-editorial',
  'architect-sketch',
  'manuscript-parchment',
  'exam-universal',
  'blueprint-cad',
  'chalkboard-atelier',
  'cinema-dark',
  'obsidian-glass',
  'risograph-studio',
];

const requiredThemeSymbols = [
  'THEMES',
  'THEME_IDS',
  'getTheme',
  'resolveTheme',
  'defineTheme',
  'withTheme',
  'toThemeCssVars',
  'relativeLuminance',
  'contrastRatio',
  'resolveContrastSafeColor',
];

const requiredErrorCodes = [
  'INVALID_OPTION',
  'INVALID_ID',
  'MISSING_FIELD',
  'NOT_FOUND',
  'DUPLICATE_ID',
  'WRONG_KIND',
  'INVALID_INPUT',
  'PARSE_ERROR',
  'COMPUTATION_FAILED',
  'LIMIT_EXCEEDED',
  'ABORTED',
  'IO_ERROR',
];

const requiredIrHelpers = [
  'createSceneBuilder',
  'buildScene',
  'fitViewport',
  'toViewportPoint',
  'niceTicks',
  'axesLayer',
  'legendLayer',
  'hitTestScene',
  'getSceneLatexLabels',
];

const requiredLifecycleSymbols = [
  'VERSION',
  'VERSION_DATE',
  'requireVersion',
  'configureGlobal',
  'getGlobalSetup',
  'createContext',
  'defaultContext',
];

const docSpecRx = /^(api|plan|design|rev|guide)-\d{3}_\d{4}-\d{2}-\d{2}_(from-rev-\d{3}_)?[a-z0-9-]+\.md$/;

function walkEntries(dir, cb) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    cb(full, e);
    if (e.isDirectory()) walkEntries(full, cb);
  }
}

let totalFailures = 0;

// 1. Check workspace-level docs & structure
{
  const wsFailures = [];
  if (!existsSync(join(root, 'AGENTS.md'))) wsFailures.push('Missing workspace AGENTS.md');
  if (existsSync(join(root, 'plans'))) wsFailures.push('Legacy workspace plans/ is forbidden (moved to docs/plans/)');
  for (const sub of ['docs', 'docs/plans', 'docs/reviews', 'docs/design']) {
    if (!existsSync(join(root, sub))) wsFailures.push(`Missing workspace ${sub}/`);
  }
  const wsDocsDir = join(root, 'docs');
  if (existsSync(wsDocsDir)) {
    walkEntries(wsDocsDir, (full, e) => {
      if (e.isFile() && e.name !== 'README.md' && !docSpecRx.test(e.name)) {
        wsFailures.push(`Invalid workspace docs/ filename: ${full.slice(root.length + 1)}`);
      }
    });
  }
  if (wsFailures.length === 0) {
    console.log('[PASS] workspace: docs & root structure compliant');
  } else {
    totalFailures += wsFailures.length;
    console.log(`[FAIL] workspace (${wsFailures.length} issues):`);
    for (const msg of wsFailures) console.log(`  - ${msg}`);
  }
}

// 2. Check all 12 fast* packages against guide-003
for (const project of projects) {
  const base = join(root, project);
  const failures = [];

  if (!existsSync(base)) {
    totalFailures += 1;
    console.log(`[FAIL] ${project}: package directory missing`);
    continue;
  }

  for (const rel of requiredSrcFiles) {
    if (!existsSync(join(base, rel))) failures.push(`Missing file: ${rel}`);
  }

  // tests/*.test.ts
  const testsDir = join(base, 'tests');
  if (!existsSync(testsDir)) {
    failures.push('Missing tests/ directory');
  } else {
    const testFiles = readdirSync(testsDir).filter((f) => f.endsWith('.test.ts'));
    if (testFiles.length === 0) failures.push('No *.test.ts files in tests/');
  }

  // package.json contract
  let pkg = {};
  try {
    pkg = JSON.parse(readFileSync(join(base, 'package.json'), 'utf8'));
  } catch (err) {
    failures.push(`Invalid package.json: ${err.message}`);
  }

  if (pkg.type !== 'module') failures.push(`Expected "type": "module", got ${pkg.type}`);
  if (pkg.sideEffects !== false) failures.push(`Expected "sideEffects": false, got ${pkg.sideEffects}`);
  if (pkg.engines?.node !== '>=20.11.0') failures.push(`Expected engines.node >=20.11.0, got ${pkg.engines?.node}`);
  if (pkg.dependencies && Object.keys(pkg.dependencies).length > 0) {
    failures.push(`Expected 0 runtime dependencies, found: ${Object.keys(pkg.dependencies).join(', ')}`);
  }

  for (const sp of requiredSubpaths) {
    if (!(sp in (pkg.exports ?? {}))) {
      failures.push(`Missing export subpath: ${sp}`);
    }
  }
  for (const [subpath, val] of Object.entries(pkg.exports ?? {})) {
    const targets = typeof val === 'string' ? [val] : Object.values(val ?? {});
    for (const target of targets) {
      if (typeof target === 'string' && !existsSync(resolve(base, target))) {
        failures.push(`Missing export target for "${subpath}": ${target}`);
      }
    }
  }

  // tsconfig.json strict JSON + strict compilerOptions
  try {
    const ts = JSON.parse(readFileSync(join(base, 'tsconfig.json'), 'utf8'));
    const co = ts.compilerOptions ?? {};
    if (co.strict !== true) failures.push('tsconfig.json: strict must be true');
    if (co.noUncheckedIndexedAccess !== true) failures.push('tsconfig.json: noUncheckedIndexedAccess must be true');
    if (co.exactOptionalPropertyTypes !== true) failures.push('tsconfig.json: exactOptionalPropertyTypes must be true');
    if (co.module !== 'NodeNext') failures.push(`tsconfig.json: module must be NodeNext (got ${co.module})`);
    if (co.moduleResolution !== 'NodeNext') failures.push(`tsconfig.json: moduleResolution must be NodeNext (got ${co.moduleResolution})`);
  } catch (err) {
    failures.push(`Invalid tsconfig.json: ${err.message}`);
  }

  // Themes (12 ThemeIds)
  const themesFile = join(base, 'src/themes/index.ts');
  if (existsSync(themesFile)) {
    const text = readFileSync(themesFile, 'utf8');
    for (const id of requiredThemes) {
      if (!text.includes(id)) failures.push(`Missing ThemeId: ${id}`);
    }
  }

  // Errors (12 ErrorCodes)
  const errorsFile = join(base, 'src/errors/index.ts');
  if (existsSync(errorsFile)) {
    const text = readFileSync(errorsFile, 'utf8');
    for (const code of requiredErrorCodes) {
      if (!text.includes(code)) failures.push(`Missing ErrorCode: ${code}`);
    }
  }

  // IR (9 required helpers)
  const irFile = join(base, 'src/ir/index.ts');
  if (existsSync(irFile)) {
    const text = readFileSync(irFile, 'utf8');
    for (const fn of requiredIrHelpers) {
      if (!new RegExp(`\\b${fn}\\b`).test(text)) failures.push(`Missing IR helper: ${fn}`);
    }
  }

  // Runtime export checks for '.' and './themes'
  const rootEntryRel = typeof pkg.exports?.['.'] === 'string' ? pkg.exports['.'] : pkg.exports?.['.']?.import;
  if (typeof rootEntryRel === 'string' && existsSync(resolve(base, rootEntryRel))) {
    const mod = await import(pathToFileURL(resolve(base, rootEntryRel)).href);
    for (const sym of requiredLifecycleSymbols) {
      if (!(sym in mod)) failures.push(`Missing root lifecycle export: ${sym}`);
    }
  }

  const themesEntryRel = typeof pkg.exports?.['./themes'] === 'string' ? pkg.exports['./themes'] : pkg.exports?.['./themes']?.import;
  if (typeof themesEntryRel === 'string' && existsSync(resolve(base, themesEntryRel))) {
    const mod = await import(pathToFileURL(resolve(base, themesEntryRel)).href);
    for (const sym of requiredThemeSymbols) {
      if (!(sym in mod)) failures.push(`Missing ./themes export: ${sym}`);
    }
  }

  // Runtime signature checks for ./serialization (decodeJson -> unwrapped payload) & ./ir (hitTestScene Point2D)
  const serEntryRel = typeof pkg.exports?.['./serialization'] === 'string' ? pkg.exports['./serialization'] : pkg.exports?.['./serialization']?.import;
  if (typeof serEntryRel === 'string' && existsSync(resolve(base, serEntryRel))) {
    const serMod = await import(pathToFileURL(resolve(base, serEntryRel)).href);
    if (typeof serMod.encodeJson === 'function' && typeof serMod.decodeJson === 'function') {
      const roundTrip = serMod.decodeJson(serMod.encodeJson({ ok: true, big: 42n }));
      if (!roundTrip || roundTrip.ok !== true || roundTrip.big !== 42n) {
        failures.push('./serialization decodeJson must return unwrapped payload with BigInt preserved');
      }
    }
  }

  const irEntryRel = typeof pkg.exports?.['./ir'] === 'string' ? pkg.exports['./ir'] : pkg.exports?.['./ir']?.import;
  if (typeof irEntryRel === 'string' && existsSync(resolve(base, irEntryRel))) {
    const irMod = await import(pathToFileURL(resolve(base, irEntryRel)).href);
    if (typeof irMod.createSceneBuilder === 'function' && typeof irMod.hitTestScene === 'function') {
      try {
        const scene = irMod.createSceneBuilder({ width: 320, height: 200, theme: 'sgk-vietnam' }).build();
        irMod.hitTestScene(scene, [100, 100]);
      } catch (err) {
        failures.push(`./ir hitTestScene(scene, [x, y]) failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  }

  if (failures.length === 0) {
    console.log(`[PASS] ${project}: guide-003 compliant (8 subpaths, 12 themes, 12 errors, 9 IR)`);
  } else {
    totalFailures += failures.length;
    console.log(`[FAIL] ${project} (${failures.length} issues):`);
    for (const msg of failures) console.log(`  - ${msg}`);
  }
}

// Generated public API manifests and JSAtlas ordering are part of package structure.
for (const [label, script, args] of [
  ['public API surface manifests', join(root, 'scripts', 'api-surface.mjs'), ['--check']],
  ['JSAtlas guide-006 ordering', join(root, 'JSAtlas', 'scripts', 'sync-js-libraries.mjs'), ['--check']],
]) {
  const result = spawnSync(process.execPath, [script, ...args], { cwd: root, encoding: 'utf8' });
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error || result.status !== 0) {
    totalFailures += 1;
    console.error(`[FAIL] ${label}: ${result.error?.message ?? `exit ${result.status ?? result.signal}`}`);
  } else {
    console.log(`[PASS] ${label}: generated source is current and valid.`);
  }
}

if (totalFailures > 0) {
  console.error(`\nStructure verification failed with ${totalFailures} issue(s).`);
  process.exit(1);
}
console.log(`\nAll ${projects.length}/12 js-compute packages passed guide-003 structure verification.`);
