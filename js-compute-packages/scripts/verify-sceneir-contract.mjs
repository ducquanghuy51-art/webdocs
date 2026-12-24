import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';
import ts from 'typescript';

const root = fileURLToPath(new URL('..', import.meta.url));
const packages = ['fastgeo', 'fastcalc', 'fastgraph', 'faststats', 'fastmechanicdynamics', 'fastthermodynamics', 'fastelectromagnetics', 'fastnuclearquantum', 'fastgeneralchemistry', 'fastinorganicchemistry', 'fastorganicchemistry', 'fastappliedchemistry'];
const keys = ['kind', 'schemaVersion', 'packageId', 'width', 'height', 'themeId', 'viewport', 'layers', 'title', 'metadata'].sort();

function checkDeclarations(directory) {
  const file = join(directory, 'dist/types/index.d.ts');
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const interfaces = new Map(source.statements.filter(ts.isInterfaceDeclaration).map((item) => [item.name.text, item]));
  const fields = (name) => {
    const declaration = interfaces.get(name);
    assert.ok(declaration, `Missing ${name} declaration`);
    return Object.fromEntries(declaration.members.map((member) => {
      assert.ok(ts.isPropertySignature(member) && !member.questionToken, `${name} must have required properties`);
      assert.ok(member.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ReadonlyKeyword), `${name} must be readonly`);
      return [member.name.getText(source), member.type.getText(source).replace(/\s+/g, '')];
    }));
  };
  assert.deepEqual(fields('SceneIR'), {
    kind: "'scene-ir'", schemaVersion: '1', packageId: 'PackageId', width: 'number', height: 'number',
    themeId: 'string', viewport: 'SceneViewport', layers: 'readonlySceneLayer[]', title: 'string|null',
    metadata: 'Readonly<Record<string,SceneMetadataValue>>',
  });
  assert.deepEqual(fields('CanvasRenderSummary'), { width: 'number', height: 'number', drawCalls: 'number', layersRendered: 'number' });
}

function checkSource(directory) {
  const forbidden = /\b(?:isSceneIR|normalizeSceneInput|RenderSvgOptions|RenderCanvasOptions|CanvasContext2DLike|Canvas2DLike|CanvasLikeContext|CanvasLike2DContext|CanvasLikeContext2D)\b/;
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const file = join(dir, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (entry.name.endsWith('.ts')) assert.doesNotMatch(readFileSync(file, 'utf8'), forbidden, file);
    }
  };
  walk(join(directory, 'src'));
}

function assertFrozen(value, seen = new WeakSet()) {
  if (value === null || typeof value !== 'object' || seen.has(value)) return;
  seen.add(value);
  assert.ok(Object.isFrozen(value), 'Scene contains mutable data');
  for (const child of Object.values(value)) assertFrozen(child, seen);
}

function createContext() {
  return new Proxy({}, {
    get(target, key) {
      if (key === 'getContext') return undefined;
      if (key in target) return target[key];
      return () => {};
    },
    set(target, key, value) { target[key] = value; return true; },
  });
}

let failures = 0;
for (const packageId of packages) {
  try {
    const directory = join(root, packageId);
    checkDeclarations(directory);
    checkSource(directory);
    const manifest = JSON.parse(readFileSync(join(directory, 'package.json'), 'utf8'));
    const load = (subpath) => import(pathToFileURL(join(directory, manifest.exports[subpath].import)).href);
    const [ir, svg, canvas] = await Promise.all([load('./ir'), load('./svg'), load('./canvas')]);
    const scene = ir.createSceneBuilder().build();
    assert.deepEqual(Object.keys(scene).sort(), keys);
    assert.equal(scene.kind, 'scene-ir');
    assert.equal(scene.schemaVersion, 1);
    assert.equal(scene.packageId, packageId);
    assert.ok(Number.isFinite(scene.width) && scene.width > 0 && Number.isFinite(scene.height) && scene.height > 0);
    assert.deepEqual(Object.keys(scene.viewport).sort(), ['padding', 'x', 'y']);
    assert.ok(scene.layers.every((layer) => typeof layer.id === 'string' && typeof layer.kind === 'string' && typeof layer.visible === 'boolean'));
    assertFrozen(scene);
    if (['fastgeo', 'fastcalc', 'fastgraph', 'faststats'].includes(packageId)) {
      const annotated = { ...scene, metadata: { source: 'contract' } };
      assert.deepEqual(ir.buildScene(annotated).metadata, annotated.metadata);
      assert.throws(() => ir.buildScene({ ...scene, kind: 'scene' }));
    }
    const markup = svg.renderSvg(scene, { scale: 2, title: 'Contract', description: 'Scene contract' });
    assert.match(markup, /<svg[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
    assert.match(markup, /<title>Contract<\/title>/);
    assert.match(markup, /<desc>Scene contract<\/desc>/);
    assert.equal(new svg.SvgDriver({ scale: 2 }).renderToString(scene, { title: 'Contract', description: 'Scene contract' }), markup);
    assert.equal(typeof svg.SvgDriver.prototype.render, 'undefined');
    const summary = canvas.renderCanvas(scene, createContext(), { scale: 2 });
    assert.deepEqual(Object.keys(summary).sort(), ['drawCalls', 'height', 'layersRendered', 'width']);
    assert.equal(summary.width, scene.width * 2);
    assert.equal(summary.height, scene.height * 2);
    assert.ok(Object.isFrozen(summary));
    assert.deepEqual(new canvas.CanvasDriver({ scale: 2 }).render(scene, createContext()), summary);
    assert.deepEqual(canvas.renderCanvas(scene, { width: scene.width, height: scene.height, getContext: () => createContext() }, { scale: 2 }), summary);
    const blank = { ...scene, layers: [] };
    assert.deepEqual(canvas.renderCanvas(blank, createContext()), { width: scene.width, height: scene.height, drawCalls: 0, layersRendered: 0 });
    const kind = ['fastgeo', 'fastcalc', 'fastgraph', 'faststats'].includes(packageId) ? 'layer' : 'primitives';
    const text = (value) => ({ kind: 'text', type: 'text', id: value, at: [0, 0], text: value });
    const populated = { ...scene, layers: [
      { id: 'visible', kind, visible: true, primitives: [text('VisibleParity')] },
      { id: 'hidden', kind, visible: false, primitives: [text('HiddenParity')] },
    ] };
    const markupWithText = svg.renderSvg(populated);
    assert.ok(markupWithText.includes('VisibleParity') && !markupWithText.includes('HiddenParity'));
    const painted = [];
    const recording = createContext();
    recording.fillText = (value) => painted.push(value);
    const populatedSummary = canvas.renderCanvas(populated, recording);
    assert.deepEqual(painted, ['VisibleParity']);
    assert.equal(populatedSummary.layersRendered, 1);
    assert.equal(populatedSummary.drawCalls, 1);
    const cyclic = {}; cyclic.self = cyclic;
    const invalidScenes = [
      [{ ...scene, kind: 'SceneIR' }, 'INVALID_SCENE'],
      [{ ...scene, schemaVersion: 2 }, 'SCHEMA_VERSION_UNSUPPORTED'],
      [{ ...scene, packageId: 'other' }, 'PACKAGE_ID_MISMATCH'],
      [{ ...scene, extra: true }, 'INVALID_SCENE'],
      [{ ...scene, metadata: cyclic }, 'INVALID_SCENE'],
      [{ ...scene, viewport: { ...scene.viewport, x: [1, 0] } }, 'INVALID_SCENE'],
      [{ ...scene, layers: [{ id: 'future', kind: 'future', visible: true, primitives: [] }] }, 'UNSUPPORTED_LAYER'],
    ];
    // Các dạng SceneIR cũ liệt kê ở rev-110: phải bị từ chối, không được đoán shape.
    const { kind: _kind, ...noKind } = scene;
    const { schemaVersion: _schemaVersion, ...noVersion } = scene;
    const { packageId: _packageId, themeId: _themeId, ...anonymous } = scene;
    const legacyScenes = [
      { ...scene, kind: 'scene' },
      noKind,
      { ...noVersion, version: '2.0' },
      noVersion,
      { ...anonymous, themeId: scene.themeId, package: packageId },
      { ...anonymous, packageId, theme: 'sgk-vietnam' },
      { ...anonymous, packageId, theme: { id: 'sgk-vietnam' } },
      { ...scene, latexLabels: [] },
      { ...scene, meta: {} },
      { ...scene, viewport: { width: 640, height: 400, bounds: { x: [0, 1], y: [0, 1] } } },
    ];
    for (const legacy of legacyScenes) {
      const rejected = (error) => typeof error.code === 'string' && error.code !== 'RENDER_FAILED';
      assert.throws(() => svg.renderSvg(legacy), rejected);
      assert.throws(() => canvas.renderCanvas(legacy, createContext()), rejected);
    }
    for (const [invalid, code] of invalidScenes) {
      assert.throws(() => svg.renderSvg(invalid), (error) => error.code === code);
      assert.throws(() => canvas.renderCanvas(invalid, createContext()), (error) => error.code === code);
    }
    assert.throws(() => svg.renderSvg(scene, { unknown: true }), (error) => error.code === 'INVALID_OPTION');
    assert.throws(() => canvas.renderCanvas(scene, createContext(), { scale: 0 }), (error) => error.code === 'INVALID_OPTION');
    assert.throws(() => canvas.renderCanvas(scene, null), (error) => error.code === 'INVALID_CANVAS_TARGET');
    assert.throws(() => new svg.SvgDriver({ unknown: true }), (error) => error.code === 'INVALID_OPTION');
    const failing = createContext();
    let depth = 0;
    failing.save = () => { depth += 1; };
    failing.restore = () => { depth -= 1; };
    failing.fillRect = () => { throw new Error('draw failed'); };
    assert.throws(() => canvas.renderCanvas(scene, failing, { background: '#fff' }), (error) => error.code === 'RENDER_FAILED' && error.details?.cause?.message === 'draw failed');
    assert.equal(depth, 0, 'Canvas state must be restored after failure');
    console.log(`[PASS] ${packageId}`);
  } catch (error) {
    failures += 1;
    console.error(`[FAIL] ${packageId}: ${error.stack ?? error}`);
  }
}
console.log(`SceneIR contract ${packages.length - failures}/${packages.length}`);
if (failures) process.exitCode = 1;
