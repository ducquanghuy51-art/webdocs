import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const projects = ['fastgeo.js', 'fastcalc.js', 'fastgraph.js', 'faststat.js'];

const requiredRootFiles = [
  '.gitignore',
  '.size-limit.json',
  'CHANGELOG.md',
  'LICENSE',
  'llms.txt',
  'MIGRATION.md',
  'package.json',
  'README.md',
];

const requiredRootDirs = [
  '.changeset',
  '.github',
  'api',
  'docs',
  'examples',
  'scripts',
  'src',
  'tests',
];

const requiredDocs = [
  '01-getting-started.md',
  '02-core-concepts.md',
  '03-tutorials.md',
  '04-recipes-integrations.md',
  '05-api-reference.md',
  '06-theming-extensibility.md',
  '07-errors-troubleshooting.md',
  '08-performance-security-ssr.md',
  'README.md',
];

const requiredSrcDirs = ['core', 'drivers', 'errors', 'internal', 'themes'];
const allowedTestDirs = new Set(['_helpers', 'unit', 'types', 'property', 'parity', 'runtime', 'browser']);
const docSpecRx = /^(api|plan|design|rev|guide)-\d{3}_\d{4}-\d{2}-\d{2}_(from-rev-\d{3}_)?[a-z0-9-]+\.md$/;
const kebabNameRx = /^[a-z0-9-]+(\.[a-z0-9-]+)*$/;
const mdLinkRx = /\[[^\]]*\]\(([^)]+)\)/g;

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

const forbiddenThemeAliases = [
  'getGeoTheme',
  'withStyleScope',
  'toGeoThemeCssVars',
  'buildLatexCssVars',
  'GEO_THEMES',
  'GEO_THEME_IDS',
  'GEO_THEME_LIST',
  'BUILTIN_THEMES',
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

const canonicalContextClass = {
  'fastgeo.js': 'FastGeoContext',
  'fastcalc.js': 'FastCalcContext',
  'fastgraph.js': 'FastGraphContext',
  'faststat.js': 'FastStatContext',
};

const forbiddenLifecycleAliases = [
  'createWorkspace',
  'defaultWorkspace',
  'GeoWorkspace',
  'FastCalc',
  'GraphStore',
  'FastStatsRegistry',
];

function walkEntries(dir, cb) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    cb(full, e);
    if (e.isDirectory()) walkEntries(full, cb);
  }
}

let totalFailures = 0;

// Check workspace-level rules (AGENTS.md, docs/plans, docs/reviews, docs/design)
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
      if (e.isFile() && !docSpecRx.test(e.name)) {
        wsFailures.push(`Invalid workspace docs/ filename: ${full.slice(root.length + 1)}`);
      }
    });
  }
  if (wsFailures.length === 0) {
    console.log('[PASS] workspace: 100% docs & root structure compliant');
  } else {
    totalFailures += wsFailures.length;
    console.log(`[FAIL] workspace (${wsFailures.length} issues):`);
    for (const msg of wsFailures) console.log(`  - ${msg}`);
  }
}

for (const project of projects) {
  const base = join(root, project);
  const failures = [];

  for (const f of requiredRootFiles) {
    if (!existsSync(join(base, f))) failures.push(`Missing root file: ${f}`);
  }
  for (const d of requiredRootDirs) {
    if (!existsSync(join(base, d))) failures.push(`Missing root dir: ${d}/`);
  }

  // Metadata & exports check in package.json
  const pkg = JSON.parse(readFileSync(join(base, 'package.json'), 'utf8'));
  if (pkg.engines?.node !== '>=20.11.0') {
    failures.push(`Invalid engines.node (${pkg.engines?.node}), expected ">=20.11.0"`);
  }
  if (pkg.sideEffects !== false) {
    failures.push(`Invalid sideEffects (${pkg.sideEffects}), expected false`);
  }
  for (const [subpath, val] of Object.entries(pkg.exports ?? {})) {
    const targets = typeof val === 'string' ? [val] : Object.values(val ?? {});
    for (const target of targets) {
      if (typeof target === 'string' && !existsSync(resolve(base, target))) {
        failures.push(`Missing export target for "${subpath}": ${target}`);
      }
    }
  }

  // Canonical 8 config-context lifecycle symbols & zero-alias check
  const rootExport = pkg.exports?.['.'];
  const rootEntryRel = typeof rootExport === 'string' ? rootExport : rootExport?.import;
  if (typeof rootEntryRel === 'string' && existsSync(resolve(base, rootEntryRel))) {
    const mod = await import(pathToFileURL(resolve(base, rootEntryRel)).href);
    const expectedClass = canonicalContextClass[project];
    for (const sym of [...requiredLifecycleSymbols, expectedClass]) {
      if (!(sym in mod)) {
        failures.push(`Missing canonical config-context export: ${sym}`);
      }
    }
    for (const alias of forbiddenLifecycleAliases) {
      if (alias in mod) {
        failures.push(`Forbidden legacy alias exported: ${alias}`);
      }
    }
  }

  // Canonical ./themes subpath & zero-alias check
  const themesExport = pkg.exports?.['./themes'];
  const themesEntryRel = typeof themesExport === 'string' ? themesExport : themesExport?.import;
  if (!themesEntryRel) {
    failures.push('Missing package.json exports["./themes"]');
  } else if (existsSync(resolve(base, themesEntryRel))) {
    const tMod = await import(pathToFileURL(resolve(base, themesEntryRel)).href);
    for (const sym of requiredThemeSymbols) {
      if (!(sym in tMod)) {
        failures.push(`Missing canonical ./themes export: ${sym}`);
      }
    }
    for (const alias of forbiddenThemeAliases) {
      if (alias in tMod) {
        failures.push(`Forbidden legacy theme alias exported in ./themes: ${alias}`);
      }
    }
    const expectedThemeKeys = [...requiredThemeSymbols].sort();
    const actualThemeKeys = Object.keys(tMod).sort();
    const extraThemeKeys = actualThemeKeys.filter((k) => !requiredThemeSymbols.includes(k));
    if (extraThemeKeys.length > 0) {
      failures.push(`Unexpected extra ./themes exports (must be exact 10): ${extraThemeKeys.join(', ')}`);
    }
  }

  // Check api/ and docs/plans/ strict kebab-case slug naming (legacy root plans/ is forbidden)
  if (existsSync(join(base, 'plans'))) {
    failures.push('Legacy package plans/ is forbidden (moved to docs/plans/)');
  }
  if (!existsSync(join(base, 'docs', 'plans'))) {
    failures.push('Missing docs/plans/');
  }
  for (const sub of ['api', 'docs/plans', 'docs/plans/design', 'docs/plans/reviews']) {
    const dp = join(base, sub);
    if (!existsSync(dp)) continue;
    for (const e of readdirSync(dp, { withFileTypes: true })) {
      if (e.isFile() && !docSpecRx.test(e.name)) {
        failures.push(`Invalid ${sub}/ filename: ${e.name}`);
      }
    }
  }

  // Check docs/ (no local .vitepress/, all 8 guides + README.md, no broken markdown links)
  if (existsSync(join(base, 'docs', '.vitepress'))) {
    failures.push('Local docs/.vitepress/ is forbidden (use root docs-portal/)');
  }
  for (const d of requiredDocs) {
    if (!existsSync(join(base, 'docs', d))) failures.push(`Missing docs/${d}`);
  }
  const mdFiles = ['README.md', 'MIGRATION.md'];
  for (const e of readdirSync(join(base, 'docs'), { withFileTypes: true })) {
    if (e.isFile() && e.name.endsWith('.md')) mdFiles.push(join('docs', e.name));
  }
  for (const rf of mdFiles) {
    const fp = join(base, rf);
    if (!existsSync(fp)) continue;
    const clean = readFileSync(fp, 'utf8').replace(/```[\s\S]*?```/g, '');
    for (const m of clean.matchAll(mdLinkRx)) {
      let target = m[1].trim().split('#')[0].split('?')[0];
      if (!target || /^(https?:|mailto:|#)/i.test(target)) continue;
      if (target.startsWith('<') && target.endsWith('>')) target = target.slice(1, -1);
      if (!existsSync(resolve(dirname(fp), target))) {
        failures.push(`Broken markdown link in ${rf}: ${m[1]}`);
      }
    }
  }

  // Check examples/ (must have README.md, _shared/, apps/, no stray files, no 00-* prefix)
  const exDir = join(base, 'examples');
  for (const reqEx of ['README.md', '_shared', 'apps']) {
    if (!existsSync(join(exDir, reqEx))) failures.push(`Missing examples/${reqEx}`);
  }
  for (const e of readdirSync(exDir, { withFileTypes: true })) {
    if (e.isFile() && e.name !== 'README.md') {
      failures.push(`Stray file in examples/: ${e.name}`);
    }
    if (e.isDirectory() && /^00-/.test(e.name)) {
      failures.push(`Forbidden 00-* prefix in examples/: ${e.name}/`);
    }
  }

  // Check scripts/ (must exist with at least 1 .mjs file, all kebab-case .mjs)
  const scriptsDir = join(base, 'scripts');
  if (existsSync(scriptsDir)) {
    const scriptFiles = readdirSync(scriptsDir, { withFileTypes: true }).filter(e => e.isFile());
    if (scriptFiles.length === 0) failures.push('scripts/ directory is empty');
    for (const e of scriptFiles) {
      if (!/^[a-z0-9-]+\.mjs$/.test(e.name)) {
        failures.push(`Invalid scripts/ filename (must be <kebab>.mjs): ${e.name}`);
      }
    }
  }

  // Check src/ (required dirs, no nested drivers/drivers/, strict kebab-case everywhere)
  for (const d of requiredSrcDirs) {
    if (!existsSync(join(base, 'src', d))) failures.push(`Missing src/${d}/`);
  }
  if (existsSync(join(base, 'src', 'drivers', 'drivers'))) {
    failures.push('Nested src/drivers/drivers/ is forbidden');
  }
  walkEntries(join(base, 'src'), (_full, e) => {
    if (!kebabNameRx.test(e.name)) {
      failures.push(`Non-kebab-case entry in src/: ${e.name}`);
    }
  });

  // Check tests/ (allowed dirs, no stray files, no renderer-* names, no runtime/browser/)
  if (existsSync(join(base, 'tests', 'runtime', 'browser'))) {
    failures.push('tests/runtime/browser/ is forbidden (use tests/browser/)');
  }
  if (existsSync(join(base, 'playwright.config.ts')) && !existsSync(join(base, 'tests', 'browser'))) {
    failures.push('playwright.config.ts exists but tests/browser/ is missing');
  }
  for (const e of readdirSync(join(base, 'tests'), { withFileTypes: true })) {
    if (e.isFile()) failures.push(`Stray file in tests/: ${e.name}`);
    else if (!allowedTestDirs.has(e.name)) failures.push(`Unexpected dir in tests/: ${e.name}/`);
  }
  walkEntries(join(base, 'tests'), (_full, e) => {
    if ((e.isFile() && /^renderers?\./i.test(e.name)) || (e.isFile() && /^renderer-/.test(e.name))) {
      failures.push(`Legacy renderer-* test filename: ${e.name}`);
    }
  });

  if (failures.length === 0) {
    console.log(`[PASS] ${project}: 100% ecosystem standard compliant`);
  } else {
    totalFailures += failures.length;
    console.log(`[FAIL] ${project} (${failures.length} issues):`);
    for (const msg of failures) console.log(`  - ${msg}`);
  }
}

if (totalFailures > 0) {
  process.exitCode = 1;
}
