// Chạy một snippet MWE trên dist thật, ghi lại mọi giá trị mà API mục tiêu trả về,
// rồi đối chiếu với output contract của chính API đó.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  ContractError,
  assertCanvasSummary,
  assertSceneIr,
  assertShape,
  assertSvgDocument,
  claimsToBeScene,
  isCanvasSummary,
  previewOfResult,
} from '../../src/runtime/outputContract.mjs';

export { previewOfResult };

const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const moduleCache = new Map();
const exportCache = new Map();
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

export async function loadSpecifier(spec) {
  if (moduleCache.has(spec)) return moduleCache.get(spec);
  const [pkg, ...rest] = spec.split('/');
  if (!exportCache.has(pkg)) {
    const file = path.join(workspaceRoot, pkg, 'package.json');
    if (!fs.existsSync(file)) throw new Error(`Unknown specifier: ${spec}`);
    exportCache.set(pkg, JSON.parse(fs.readFileSync(file, 'utf8')).exports ?? {});
  }
  const entry = exportCache.get(pkg)[rest.length ? `./${rest.join('/')}` : '.'];
  if (!entry?.import) throw new Error(`Unknown specifier: ${spec}`);
  const mod = await import(pathToFileURL(path.join(workspaceRoot, pkg, entry.import)).href);
  moduleCache.set(spec, mod);
  return mod;
}

export function transformImports(rawCode) {
  const specifiers = new Set();
  const imports = [];
  let body = rawCode.replace(
    /^\s*import\s+\{([\s\S]*?)\}\s+from\s+['"]([^'"]+)['"]\s*;?/gm,
    (_full, rawBindings, spec) => {
      specifiers.add(spec);
      for (const part of rawBindings.split(',')) {
        const [imported, local] = part.trim().split(/\s+as\s+/);
        if (imported) imports.push({ imported, local: local ?? imported, spec });
      }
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
  return { specifiers: [...specifiers], body, imports };
}

/** Bọc export mục tiêu để bắt giá trị trả về / instance / lỗi của mỗi lần gọi. */
function spyOn(value, calls, wrapMethods) {
  if (typeof value !== 'function') return value;
  const record = (run) => {
    try {
      const out = run();
      calls.push({ ok: true, value: out });
      return out;
    } catch (error) {
      calls.push({ ok: false, error });
      throw error;
    }
  };
  return new Proxy(value, {
    apply: (target, self, args) => record(() => Reflect.apply(target, self, args)),
    construct: (target, args, newTarget) =>
      record(() => {
        const instance = Reflect.construct(target, args, newTarget);
        for (const method of wrapMethods) {
          if (typeof instance[method] === 'function' && !Object.isFrozen(instance)) {
            const original = instance[method].bind(instance);
            instance[method] = (...methodArgs) => {
              const out = original(...methodArgs);
              calls.push({ ok: true, value: out, method });
              return out;
            };
          }
        }
        return instance;
      }),
  });
}

export async function runExample(code, target) {
  const { specifiers, body, imports } = transformImports(code);
  const calls = [];
  const modules = {};
  for (const spec of specifiers) {
    const mod = await loadSpecifier(spec);
    const wrapped = { ...mod };
    if (target && target.name in wrapped && spec.split('/')[0] === target.packageId) {
      wrapped[target.name] = spyOn(wrapped[target.name], calls, ['renderToString', 'render']);
    }
    modules[spec] = wrapped;
  }
  const result = await new AsyncFunction('__modules', body)(modules);
  if (result === undefined) throw new Error('MWE returned undefined');
  const imported = target
    ? imports.find((i) => i.imported === target.name && i.spec.split('/')[0] === target.packageId)
    : undefined;
  return { result, calls, imported, body, modules };
}

async function assertRenderable(scene, packageId) {
  assertSceneIr(scene, packageId);
  const { renderSvg } = await loadSpecifier(`${packageId}/svg`);
  assertSvgDocument(renderSvg(scene), 'renderSvg(scene)');
  // Cùng một scene phải vẽ được ở cả hai môi trường.
  const { renderCanvas } = await loadSpecifier(`${packageId}/canvas`);
  const summary = renderCanvas(scene, recordingContext());
  assertCanvasSummary(summary, 'renderCanvas(scene)');
  if (scene.layers.some((layer) => layer.visible && layer.primitives?.length) && !(summary.drawCalls > 0)) {
    throw new ContractError('CANVAS_NO_DRAW', 'renderCanvas(scene)', 'SVG dựng được nhưng Canvas không vẽ gì');
  }
  crossMediumRenders.set(packageId, (crossMediumRenders.get(packageId) ?? 0) + 1);
}

/** Số scene đã render cả SVG và Canvas, theo gói. */
export const crossMediumRenders = new Map();

function recordingContext() {
  return new Proxy({}, {
    get: (target, key) => (key === 'getContext' ? undefined : key in target ? target[key] : () => {}),
    set: (target, key, value) => { target[key] = value; return true; },
  });
}

/**
 * @param target { packageId, name, symbolKind: 'function'|'class'|'const', contract }
 */
export async function verifyExample(code, target) {
  const run = await runExample(code, target);
  const { result, calls, imported } = run;
  const { contract, packageId, name, symbolKind } = target;
  if (!imported) {
    throw new ContractError('TARGET_NOT_IMPORTED', name, `snippet không import ${name} từ ${packageId}`);
  }

  const values = [];
  if (symbolKind === 'const') {
    const uses = run.body.match(new RegExp(`(?<![\\w$])(?<!(?<!\\.\\.)\\.)${imported.local}(?![\\w$])`, 'g'))?.length ?? 0;
    if (uses < 2) throw new ContractError('TARGET_UNUSED', name, 'import nhưng không dùng tới');
    const mod = await loadSpecifier(imported.spec);
    assertShape(mod[name], contract.runtime, name);
  } else {
    if (calls.length === 0) throw new ContractError('TARGET_NOT_CALLED', name, 'snippet không gọi API mục tiêu');
    values.push(...calls.filter((c) => c.ok));
    if (values.length === 0) {
      // API mà mọi lần gọi đều ném lỗi chỉ hợp lệ khi đó là lỗi có mã của package.
      const branded = calls.every((c) => typeof c.error?.code === 'string');
      if (!branded) throw new ContractError('TARGET_ONLY_THREW', name, String(calls[0].error?.message));
    }
  }

  for (const call of values) {
    const { value, method } = call;
    if (contract.kind === 'svg') {
      if (symbolKind !== 'class' || method) assertSvgDocument(value, `${name}()`);
    } else if (contract.kind === 'canvas') {
      if (symbolKind !== 'class' || method) assertCanvasSummary(value, `${name}()`);
    } else {
      assertShape(value, contract.runtime, `${name}()`);
      if (contract.kind === 'scene-ir' && claimsToBeScene(value)) await assertRenderable(value, packageId);
    }
  }

  const preview = previewOfResult(result);
  if (preview.scene) await assertRenderable(preview.scene, packageId);
  if (preview.svg !== undefined) assertSvgDocument(preview.svg, 'return.svg');

  // API đồ họa phải trả đúng thứ nhìn thấy được.
  if (contract.kind === 'svg' && preview.kind !== 'svg') {
    throw new ContractError('NO_VISUAL_OUTPUT', name, 'snippet không trả chuỗi SVG');
  }
  if (contract.kind === 'scene-ir' && !['svg', 'scene-ir'].includes(preview.kind)) {
    throw new ContractError('NO_VISUAL_OUTPUT', name, 'snippet không trả SceneIR hoặc SVG');
  }
  if (contract.kind === 'canvas') {
    if (preview.kind !== 'canvas') {
      throw new ContractError('NO_VISUAL_OUTPUT', name, 'snippet không trả Canvas summary');
    }
    assertCanvasSummary(preview.summary);
    if (!(preview.summary.drawCalls > 0)) {
      throw new ContractError('CANVAS_NO_DRAW', name, 'drawCalls = 0');
    }
  }
  return { preview: preview.kind, result };
}
