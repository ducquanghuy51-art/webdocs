// Fixture âm: mỗi trường hợp sai PHẢI bị bộ kiểm chứng từ chối với đúng mã lỗi.
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertDeclared, loadCatalog, publicItems } from './lib/check-catalog.mjs';
import { readPackageDeclarations } from './lib/declarations.mjs';
import { verifyExample } from './lib/run-example.mjs';
import { assertSceneIr } from '../src/runtime/outputContract.mjs';

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));
const catalogDir = path.resolve(scriptsDir, '../src/data/libraries');
const PACKAGE = 'fastmechanicdynamics';

const items = new Map(publicItems(loadCatalog(catalogDir, PACKAGE)).map((i) => [i.name, i]));
const declarations = readPackageDeclarations(path.resolve(scriptsDir, '../..', PACKAGE));

const target = (name, symbolKind = 'function') => ({
  packageId: PACKAGE,
  name,
  symbolKind,
  contract: items.get(name).outputContract,
});
const sceneSetup = `import { solvePulleySystem } from '${PACKAGE}';
import { buildPulleyScene } from '${PACKAGE}/ir';
const scene = buildPulleyScene(solvePulleySystem({ mode: 'atwood', m1: 3, m2: 2 }));
`;
const validScene = (await verifyExample(items.get('buildPulleyScene').exampleCode, target('buildPulleyScene'))).result;

const rejects = (code) => (error) => {
  assert.equal(error.code, code, error.message);
  return true;
};

const cases = {
  'typeof thay cho SceneIR': () =>
    assert.rejects(
      verifyExample(`import { buildPulleyScene } from '${PACKAGE}/ir';\nreturn { type: typeof buildPulleyScene };`, target('buildPulleyScene')),
      rejects('TARGET_NOT_CALLED')
    ),
  'typeof thay cho SVG': () =>
    assert.rejects(
      verifyExample(`import { renderSvg } from '${PACKAGE}/svg';\nreturn typeof renderSvg;`, target('renderSvg')),
      rejects('TARGET_NOT_CALLED')
    ),
  'SceneIR shape cũ': () =>
    assert.throws(
      () => assertSceneIr({ kind: 'scene', version: '2.0', layers: [], theme: 'sgk-vietnam' }, PACKAGE),
      rejects('INVALID_SCENE')
    ),
  'sai package': () =>
    assert.throws(() => assertSceneIr({ ...validScene, packageId: 'fastgeo' }, PACKAGE), rejects('PACKAGE_ID_MISMATCH')),
  'schema lạ': () =>
    assert.throws(() => assertSceneIr({ ...validScene, schemaVersion: 2 }, PACKAGE), rejects('SCHEMA_VERSION_UNSUPPORTED')),
  'thiếu trường': () => {
    const { viewport: _viewport, ...partial } = validScene;
    assert.throws(() => assertSceneIr(partial, PACKAGE), (error) => error.field === 'scene.viewport');
  },
  'scene không dựng hình được': () =>
    assert.rejects(
      verifyExample(
        `${sceneSetup}return { ...scene, layers: [{ id: 'x', kind: 'hologram', visible: true }] };`,
        target('buildPulleyScene')
      )
    ),
  'Canvas không có lệnh vẽ': () =>
    assert.rejects(
      verifyExample(
        `import { renderCanvas } from '${PACKAGE}/canvas';
import { createSceneBuilder } from '${PACKAGE}/ir';
const ctx = new Proxy({}, { get: () => () => {}, set: () => true });
return renderCanvas(createSceneBuilder().build(), ctx, { clear: false, background: null });`,
        target('renderCanvas')
      ),
      rejects('CANVAS_NO_DRAW')
    ),
  'typeName sai': () => {
    const item = items.get('buildPulleyScene');
    assert.throws(
      () => assertDeclared({ ...item, outputContract: { ...item.outputContract, typeName: 'Object' } }, PACKAGE, declarations),
      rejects('TYPE_NAME_MISMATCH')
    );
  },
  'typeName unknown': () => {
    const item = items.get('buildPulleyScene');
    assert.throws(
      () => assertDeclared({ ...item, outputContract: { ...item.outputContract, typeName: 'unknown' } }, PACKAGE, declarations),
      rejects('UNKNOWN_TYPE')
    );
  },
};

let failed = 0;
for (const [name, run] of Object.entries(cases)) {
  try {
    await run();
    console.log(`[PASS] ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`[FAIL] ${name}: ${error.message}`);
  }
}
console.log(`\nFixture âm: ${Object.keys(cases).length - failed}/${Object.keys(cases).length} bị từ chối đúng.`);
if (failed) process.exitCode = 1;
