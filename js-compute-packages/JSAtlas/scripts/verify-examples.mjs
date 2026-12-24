import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { FASTCALC_MWES } from './mwe-registry/fastcalc.mjs';
import { FASTGEO_MWES } from './mwe-registry/fastgeo.mjs';
import { FASTGRAPH_MWES } from './mwe-registry/fastgraph.mjs';
import { FASTSTAT_MWES } from './mwe-registry/faststat.mjs';
import { FASTMECHANICDYNAMICS_MWES } from './mwe-registry/fastmechanicdynamics.mjs';
import { FASTTHERMODYNAMICS_MWES } from './mwe-registry/fastthermodynamics.mjs';
import { FASTELECTROMAGNETICS_MWES } from './mwe-registry/fastelectromagnetics.mjs';
import { FASTNUCLEARQUANTUM_MWES } from './mwe-registry/fastnuclearquantum.mjs';
import { FASTGENERALCHEMISTRY_MWES } from './mwe-registry/fastgeneralchemistry.mjs';
import { FASTINORGANICCHEMISTRY_MWES } from './mwe-registry/fastinorganicchemistry.mjs';
import { FASTORGANICCHEMISTRY_MWES } from './mwe-registry/fastorganicchemistry.mjs';
import { FASTAPPLIEDCHEMISTRY_MWES } from './mwe-registry/fastappliedchemistry.mjs';
import { LIBRARY_EXAMPLES_MAP } from './library-examples/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = path.resolve(__dirname, '../..');

const SPECIFIER_PATHS = {
  fastgeo: 'fastgeo/dist/index.js',
  'fastgeo/ir': 'fastgeo/dist/ir/index.js',
  'fastgeo/svg': 'fastgeo/dist/drivers/svg/index.js',
  'fastgeo/canvas': 'fastgeo/dist/drivers/canvas/index.js',
  'fastgeo/themes': 'fastgeo/dist/themes/index.js',
  'fastgeo/errors': 'fastgeo/dist/errors/index.js',
  'fastgeo/serialization': 'fastgeo/dist/serialization/index.js',
  'fastgeo/types': 'fastgeo/dist/types/index.js',

  fastcalc: 'fastcalc/dist/index.js',
  'fastcalc/ir': 'fastcalc/dist/ir/index.js',
  'fastcalc/svg': 'fastcalc/dist/drivers/svg/index.js',
  'fastcalc/canvas': 'fastcalc/dist/drivers/canvas/index.js',
  'fastcalc/themes': 'fastcalc/dist/themes/index.js',
  'fastcalc/errors': 'fastcalc/dist/errors/index.js',
  'fastcalc/serialization': 'fastcalc/dist/serialization/index.js',
  'fastcalc/types': 'fastcalc/dist/types/index.js',

  fastgraph: 'fastgraph/dist/index.js',
  'fastgraph/ir': 'fastgraph/dist/ir/index.js',
  'fastgraph/svg': 'fastgraph/dist/drivers/svg/index.js',
  'fastgraph/canvas': 'fastgraph/dist/drivers/canvas/index.js',
  'fastgraph/themes': 'fastgraph/dist/themes/index.js',
  'fastgraph/errors': 'fastgraph/dist/errors/index.js',
  'fastgraph/serialization': 'fastgraph/dist/serialization/index.js',
  'fastgraph/types': 'fastgraph/dist/types/index.js',

  faststats: 'faststats/dist/index.js',
  'faststats/ir': 'faststats/dist/ir/index.js',
  'faststats/svg': 'faststats/dist/drivers/svg/index.js',
  'faststats/canvas': 'faststats/dist/drivers/canvas/index.js',
  'faststats/themes': 'faststats/dist/themes/index.js',
  'faststats/errors': 'faststats/dist/errors/index.js',
  'faststats/serialization': 'faststats/dist/serialization/index.js',
  'faststats/types': 'faststats/dist/types/index.js',

  fastmechanicdynamics: 'fastmechanicdynamics/dist/index.js',
  'fastmechanicdynamics/ir': 'fastmechanicdynamics/dist/ir/index.js',
  'fastmechanicdynamics/svg': 'fastmechanicdynamics/dist/drivers/svg/index.js',
  'fastmechanicdynamics/canvas': 'fastmechanicdynamics/dist/drivers/canvas/index.js',
  'fastmechanicdynamics/themes': 'fastmechanicdynamics/dist/themes/index.js',
  'fastmechanicdynamics/errors': 'fastmechanicdynamics/dist/errors/index.js',
  'fastmechanicdynamics/serialization': 'fastmechanicdynamics/dist/serialization/index.js',
  'fastmechanicdynamics/types': 'fastmechanicdynamics/dist/types/index.js',

  fastthermodynamics: 'fastthermodynamics/dist/index.js',
  'fastthermodynamics/ir': 'fastthermodynamics/dist/ir/index.js',
  'fastthermodynamics/svg': 'fastthermodynamics/dist/drivers/svg/index.js',
  'fastthermodynamics/canvas': 'fastthermodynamics/dist/drivers/canvas/index.js',
  'fastthermodynamics/themes': 'fastthermodynamics/dist/themes/index.js',
  'fastthermodynamics/errors': 'fastthermodynamics/dist/errors/index.js',
  'fastthermodynamics/serialization': 'fastthermodynamics/dist/serialization/index.js',
  'fastthermodynamics/types': 'fastthermodynamics/dist/types/index.js',

  fastelectromagnetics: 'fastelectromagnetics/dist/index.js',
  'fastelectromagnetics/ir': 'fastelectromagnetics/dist/ir/index.js',
  'fastelectromagnetics/svg': 'fastelectromagnetics/dist/drivers/svg/index.js',
  'fastelectromagnetics/canvas': 'fastelectromagnetics/dist/drivers/canvas/index.js',
  'fastelectromagnetics/themes': 'fastelectromagnetics/dist/themes/index.js',
  'fastelectromagnetics/errors': 'fastelectromagnetics/dist/errors/index.js',
  'fastelectromagnetics/serialization': 'fastelectromagnetics/dist/serialization/index.js',
  'fastelectromagnetics/types': 'fastelectromagnetics/dist/types/index.js',
  'fastnuclearquantum': 'fastnuclearquantum/dist/index.js',
  'fastnuclearquantum/ir': 'fastnuclearquantum/dist/ir/index.js',
  'fastnuclearquantum/svg': 'fastnuclearquantum/dist/drivers/svg/index.js',
  'fastnuclearquantum/canvas': 'fastnuclearquantum/dist/drivers/canvas/index.js',
  'fastnuclearquantum/themes': 'fastnuclearquantum/dist/themes/index.js',
  'fastnuclearquantum/errors': 'fastnuclearquantum/dist/errors/index.js',
  'fastnuclearquantum/serialization': 'fastnuclearquantum/dist/serialization/index.js',
  'fastnuclearquantum/types': 'fastnuclearquantum/dist/types/index.js',

  fastgeneralchemistry: 'fastgeneralchemistry/dist/index.js',
  'fastgeneralchemistry/ir': 'fastgeneralchemistry/dist/ir/index.js',
  'fastgeneralchemistry/svg': 'fastgeneralchemistry/dist/drivers/svg/index.js',
  'fastgeneralchemistry/canvas': 'fastgeneralchemistry/dist/drivers/canvas/index.js',
  'fastgeneralchemistry/themes': 'fastgeneralchemistry/dist/themes/index.js',
  'fastgeneralchemistry/errors': 'fastgeneralchemistry/dist/errors/index.js',
  'fastgeneralchemistry/serialization': 'fastgeneralchemistry/dist/serialization/index.js',
  'fastgeneralchemistry/types': 'fastgeneralchemistry/dist/types/index.js',

  fastinorganicchemistry: 'fastinorganicchemistry/dist/index.js',
  'fastinorganicchemistry/ir': 'fastinorganicchemistry/dist/ir/index.js',
  'fastinorganicchemistry/svg': 'fastinorganicchemistry/dist/drivers/svg/index.js',
  'fastinorganicchemistry/canvas': 'fastinorganicchemistry/dist/drivers/canvas/index.js',
  'fastinorganicchemistry/themes': 'fastinorganicchemistry/dist/themes/index.js',
  'fastinorganicchemistry/errors': 'fastinorganicchemistry/dist/errors/index.js',
  'fastinorganicchemistry/serialization': 'fastinorganicchemistry/dist/serialization/index.js',
  'fastinorganicchemistry/types': 'fastinorganicchemistry/dist/types/index.js',

  fastorganicchemistry: 'fastorganicchemistry/dist/index.js',
  'fastorganicchemistry/ir': 'fastorganicchemistry/dist/ir/index.js',
  'fastorganicchemistry/svg': 'fastorganicchemistry/dist/drivers/svg/index.js',
  'fastorganicchemistry/canvas': 'fastorganicchemistry/dist/drivers/canvas/index.js',
  'fastorganicchemistry/themes': 'fastorganicchemistry/dist/themes/index.js',
  'fastorganicchemistry/errors': 'fastorganicchemistry/dist/errors/index.js',
  'fastorganicchemistry/serialization': 'fastorganicchemistry/dist/serialization/index.js',
  'fastorganicchemistry/types': 'fastorganicchemistry/dist/types/index.js',

  fastappliedchemistry: 'fastappliedchemistry/dist/index.js',
  'fastappliedchemistry/ir': 'fastappliedchemistry/dist/ir/index.js',
  'fastappliedchemistry/svg': 'fastappliedchemistry/dist/drivers/svg/index.js',
  'fastappliedchemistry/canvas': 'fastappliedchemistry/dist/drivers/canvas/index.js',
  'fastappliedchemistry/themes': 'fastappliedchemistry/dist/themes/index.js',
  'fastappliedchemistry/errors': 'fastappliedchemistry/dist/errors/index.js',
  'fastappliedchemistry/serialization': 'fastappliedchemistry/dist/serialization/index.js',
  'fastappliedchemistry/types': 'fastappliedchemistry/dist/types/index.js',
};

function transformImports(rawCode) {
  const specifiers = new Set();
  let body = rawCode.replace(
    /^\s*import\s+\{([\s\S]*?)\}\s+from\s+['"]([^'"]+)['"]\s*;?/gm,
    (_full, rawBindings, spec) => {
      specifiers.add(spec);
      const bindings = rawBindings.replace(/\s+/g, ' ').trim().replace(/\s+as\s+/g, ': ');
      return `const { ${bindings} } = __modules[${JSON.stringify(spec)}];`;
    }
  );
  body = body.replace(
    /^\s*import\s+\*\s+as\s+([A-Za-z_$][A-Za-z0-9_$]*)\s+from\s+['"]([^'"]+)['"]\s*;?/gm,
    (_full, alias, spec) => {
      specifiers.add(spec);
      return `const ${alias} = __modules[${JSON.stringify(spec)}];`;
    }
  );
  return { specifiers: [...specifiers], body };
}

const ALL_REGISTRIES = [
  ['fastgeo', FASTGEO_MWES],
  ['fastcalc', FASTCALC_MWES],
  ['fastgraph', FASTGRAPH_MWES],
  ['faststats', FASTSTAT_MWES],
  ['fastmechanicdynamics', FASTMECHANICDYNAMICS_MWES],
  ['fastthermodynamics', FASTTHERMODYNAMICS_MWES],
  ['fastelectromagnetics', FASTELECTROMAGNETICS_MWES],
  ['fastnuclearquantum', FASTNUCLEARQUANTUM_MWES],
  ['fastgeneralchemistry', FASTGENERALCHEMISTRY_MWES],
  ['fastinorganicchemistry', FASTINORGANICCHEMISTRY_MWES],
  ['fastorganicchemistry', FASTORGANICCHEMISTRY_MWES],
  ['fastappliedchemistry', FASTAPPLIEDCHEMISTRY_MWES],
];

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
let passed = 0;
let failed = 0;

function assertRealFastgeoSvg(libId, label, result) {
  if (libId !== 'fastgeo') return;
  const svg =
    typeof result === 'string' && result.trim().startsWith('<svg')
      ? result
      : result && typeof result === 'object' && typeof result.svg === 'string'
        ? result.svg
        : null;
  if (svg && svg.includes('data-layer="entities"')) {
    throw new Error(`${label} rendered 1D fallback data-layer="entities" instead of real geometry`);
  }
}

for (const [libId, mwes] of ALL_REGISTRIES) {
  for (const [name, entry] of Object.entries(mwes)) {
    try {
      const { specifiers, body } = transformImports(entry.exampleCode);
      const modules = {};
      for (const spec of specifiers) {
        const rel = SPECIFIER_PATHS[spec];
        if (!rel) throw new Error(`Unknown specifier: ${spec}`);
        modules[spec] = await import(pathToFileURL(path.join(workspaceRoot, rel)).href);
      }
      const fn = new AsyncFunction('__modules', body);
      const result = await fn(modules);
      if (result === undefined) {
        throw new Error('MWE returned undefined');
      }
      assertRealFastgeoSvg(libId, `${libId}/${name}`, result);
      passed++;
      console.log(`[PASS] ${libId}/${name}`);

      if (Array.isArray(entry.scenarios)) {
        for (const sc of entry.scenarios) {
          try {
            const scParsed = transformImports(sc.code);
            const scModules = {};
            for (const spec of scParsed.specifiers) {
              const rel = SPECIFIER_PATHS[spec];
              if (!rel) throw new Error(`Unknown specifier: ${spec}`);
              scModules[spec] = await import(pathToFileURL(path.join(workspaceRoot, rel)).href);
            }
            const scFn = new AsyncFunction('__modules', scParsed.body);
            const scResult = await scFn(scModules);
            if (scResult === undefined) {
              throw new Error('Scenario MWE returned undefined');
            }
            passed++;
            console.log(`[PASS] ${libId}/${name}#${sc.id}`);
          } catch (scErr) {
            failed++;
            console.error(
              `[FAIL] ${libId}/${name}#${sc.id}: ${scErr instanceof Error ? scErr.message : String(scErr)}`
            );
          }
        }
      }
    } catch (err) {
      failed++;
      console.error(`[FAIL] ${libId}/${name}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
}

console.log(`\nRegistry MWE verification summary: ${passed} passed, ${failed} failed.`);

// Also verify all non-stub generated MWEs in src/data/libraries/*.ts
let genPassed = 0;
let genFailed = 0;
let stubCount = 0;
const libDir = path.resolve(__dirname, '../src/data/libraries');
const moduleCache = new Map();

async function loadSpec(spec) {
  if (moduleCache.has(spec)) return moduleCache.get(spec);
  const rel = SPECIFIER_PATHS[spec];
  if (!rel) throw new Error(`Unknown specifier: ${spec}`);
  const mod = await import(pathToFileURL(path.join(workspaceRoot, rel)).href);
  moduleCache.set(spec, mod);
  return mod;
}

for (const libId of ['fastgeo', 'fastcalc', 'fastgraph', 'faststats']) {
  const src = fs.readFileSync(path.join(libDir, `${libId}.ts`), 'utf8');
  const itemRe = /"name":\s*"([^"]+)",[\s\S]*?"kind":\s*"([^"]+)",[\s\S]*?"subpath":\s*"([^"]+)",[\s\S]*?"exampleCode":\s*"((?:[^"\\]|\\.)*)"/g;
  let m;
  while ((m = itemRe.exec(src)) !== null) {
    const [, name, kind, subpath, rawCode] = m;
    if (kind === 'type' || subpath === 'src/internal') continue;
    const code = JSON.parse('"' + rawCode + '"');
    if (/exported:\s*typeof|method:\s*'[^']+',\s*type:\s*typeof/.test(code)) {
      stubCount++;
      continue;
    }
    try {
      const { specifiers, body } = transformImports(code);
      const modules = {};
      for (const spec of specifiers) modules[spec] = await loadSpec(spec);
      const fn = new AsyncFunction('__modules', body);
      const result = await fn(modules);
      if (result === undefined) throw new Error('Returned undefined');
      genPassed++;
    } catch (err) {
      genFailed++;
      console.error(`[FAIL] ${libId}/${name}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
}

console.log(`All non-stub MWE verification: ${genPassed} passed, ${genFailed} failed (remaining typeof stubs: ${stubCount}).`);

// Check exampleCaption coverage across all 12 generated library files
let zeroCaptionLibs = [];
for (const [libId] of ALL_REGISTRIES) {
  const tsPath = path.join(__dirname, '..', 'src', 'data', 'libraries', `${libId}.ts`);
  if (!fs.existsSync(tsPath)) continue;
  const tsSrc = fs.readFileSync(tsPath, 'utf8');
  const captionCount = (tsSrc.match(/"exampleCaption":/g) || []).length;
  if (captionCount === 0) {
    zeroCaptionLibs.push(libId);
  }
}
if (zeroCaptionLibs.length > 0) {
  console.error(`[FAIL] Libraries with 0 exampleCaption entries: ${zeroCaptionLibs.join(', ')}`);
  failed += zeroCaptionLibs.length;
} else {
  console.log('[PASS] exampleCaption coverage: 0 libraries with captions === 0.');
}

// Verify multi-view Library Examples (fullCode, computeWithLib, computeWithoutLib)
let libExPassed = 0;
let libExFailed = 0;
for (const [libId, examples] of Object.entries(LIBRARY_EXAMPLES_MAP)) {
  for (const ex of examples) {
    const fullCode =
      ex.sections.fullCode?.trim() ||
      [ex.sections.importsLib, ex.sections.computeWithLib, ex.sections.renderBrowser]
        .map((s) => s.trim())
        .filter(Boolean)
        .join('\n\n');
    const withLibCode = [ex.sections.importsLib, ex.sections.computeWithLib]
      .map((s) => s.trim())
      .filter(Boolean)
      .join('\n\n');
    const withoutLibCode = ex.sections.computeWithoutLib.trim();

    for (const [variant, code] of [
      ['full', fullCode],
      ['with-lib', withLibCode],
      ['without-lib', withoutLibCode],
    ]) {
      try {
        const { specifiers, body } = transformImports(code);
        const modules = {};
        for (const spec of specifiers) modules[spec] = await loadSpec(spec);
        const fn = new AsyncFunction('__modules', body);
        const result = await fn(modules);
        if (result === undefined) {
          throw new Error(`Example variant "${variant}" returned undefined`);
        }
        assertRealFastgeoSvg(libId, `example:${libId}/${ex.id}#${variant}`, result);
        libExPassed++;
        console.log(`[PASS] example:${libId}/${ex.id}#${variant}`);
      } catch (err) {
        libExFailed++;
        console.error(
          `[FAIL] example:${libId}/${ex.id}#${variant}: ${err instanceof Error ? err.message : String(err)}`
        );
      }
    }
  }
}
console.log(`Library Examples verification summary: ${libExPassed} passed, ${libExFailed} failed.`);

if (failed > 0 || genFailed > 0 || stubCount > 0 || libExFailed > 0) process.exitCode = 1;
