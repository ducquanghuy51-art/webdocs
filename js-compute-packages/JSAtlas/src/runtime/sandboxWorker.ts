/// <reference lib="webworker" />

import {
  ContractError,
  assertCanvasSummary,
  assertSceneIr,
  assertSvgDocument,
  previewOfResult,
} from './outputContract.mjs';

type ModuleLoader = () => Promise<Record<string, unknown>>;

const MODULE_LOADERS: Record<string, ModuleLoader> = {
  fastgeo: () => import('fastgeo') as Promise<Record<string, unknown>>,
  'fastgeo/ir': () => import('fastgeo/ir') as Promise<Record<string, unknown>>,
  'fastgeo/svg': () => import('fastgeo/svg') as Promise<Record<string, unknown>>,
  'fastgeo/canvas': () => import('fastgeo/canvas') as Promise<Record<string, unknown>>,
  'fastgeo/themes': () => import('fastgeo/themes') as Promise<Record<string, unknown>>,
  'fastgeo/errors': () => import('fastgeo/errors') as Promise<Record<string, unknown>>,
  'fastgeo/serialization': () => import('fastgeo/serialization') as Promise<Record<string, unknown>>,

  fastcalc: () => import('fastcalc') as Promise<Record<string, unknown>>,
  'fastcalc/ir': () => import('fastcalc/ir') as Promise<Record<string, unknown>>,
  'fastcalc/svg': () => import('fastcalc/svg') as Promise<Record<string, unknown>>,
  'fastcalc/canvas': () => import('fastcalc/canvas') as Promise<Record<string, unknown>>,
  'fastcalc/themes': () => import('fastcalc/themes') as Promise<Record<string, unknown>>,
  'fastcalc/errors': () => import('fastcalc/errors') as Promise<Record<string, unknown>>,
  'fastcalc/serialization': () => import('fastcalc/serialization') as Promise<Record<string, unknown>>,

  fastgraph: () => import('fastgraph') as Promise<Record<string, unknown>>,
  'fastgraph/ir': () => import('fastgraph/ir') as Promise<Record<string, unknown>>,
  'fastgraph/svg': () => import('fastgraph/svg') as Promise<Record<string, unknown>>,
  'fastgraph/canvas': () => import('fastgraph/canvas') as Promise<Record<string, unknown>>,
  'fastgraph/themes': () => import('fastgraph/themes') as Promise<Record<string, unknown>>,
  'fastgraph/errors': () => import('fastgraph/errors') as Promise<Record<string, unknown>>,
  'fastgraph/serialization': () => import('fastgraph/serialization') as Promise<Record<string, unknown>>,

  faststats: () => import('faststats') as Promise<Record<string, unknown>>,
  'faststats/ir': () => import('faststats/ir') as Promise<Record<string, unknown>>,
  'faststats/svg': () => import('faststats/svg') as Promise<Record<string, unknown>>,
  'faststats/canvas': () => import('faststats/canvas') as Promise<Record<string, unknown>>,
  'faststats/themes': () => import('faststats/themes') as Promise<Record<string, unknown>>,
  'faststats/errors': () => import('faststats/errors') as Promise<Record<string, unknown>>,
  'faststats/serialization': () => import('faststats/serialization') as Promise<Record<string, unknown>>,

  fastmechanicdynamics: () => import('fastmechanicdynamics') as Promise<Record<string, unknown>>,
  'fastmechanicdynamics/ir': () => import('fastmechanicdynamics/ir') as Promise<Record<string, unknown>>,
  'fastmechanicdynamics/svg': () => import('fastmechanicdynamics/svg') as Promise<Record<string, unknown>>,
  'fastmechanicdynamics/canvas': () => import('fastmechanicdynamics/canvas') as Promise<Record<string, unknown>>,
  'fastmechanicdynamics/themes': () => import('fastmechanicdynamics/themes') as Promise<Record<string, unknown>>,
  'fastmechanicdynamics/errors': () => import('fastmechanicdynamics/errors') as Promise<Record<string, unknown>>,
  'fastmechanicdynamics/serialization': () => import('fastmechanicdynamics/serialization') as Promise<Record<string, unknown>>,

  fastthermodynamics: () => import('fastthermodynamics') as Promise<Record<string, unknown>>,
  'fastthermodynamics/ir': () => import('fastthermodynamics/ir') as Promise<Record<string, unknown>>,
  'fastthermodynamics/svg': () => import('fastthermodynamics/svg') as Promise<Record<string, unknown>>,
  'fastthermodynamics/canvas': () => import('fastthermodynamics/canvas') as Promise<Record<string, unknown>>,
  'fastthermodynamics/themes': () => import('fastthermodynamics/themes') as Promise<Record<string, unknown>>,
  'fastthermodynamics/errors': () => import('fastthermodynamics/errors') as Promise<Record<string, unknown>>,
  'fastthermodynamics/serialization': () => import('fastthermodynamics/serialization') as Promise<Record<string, unknown>>,

  fastelectromagnetics: () => import('fastelectromagnetics') as Promise<Record<string, unknown>>,
  'fastelectromagnetics/ir': () => import('fastelectromagnetics/ir') as Promise<Record<string, unknown>>,
  'fastelectromagnetics/svg': () => import('fastelectromagnetics/svg') as Promise<Record<string, unknown>>,
  'fastelectromagnetics/canvas': () => import('fastelectromagnetics/canvas') as Promise<Record<string, unknown>>,
  'fastelectromagnetics/themes': () => import('fastelectromagnetics/themes') as Promise<Record<string, unknown>>,
  'fastelectromagnetics/errors': () => import('fastelectromagnetics/errors') as Promise<Record<string, unknown>>,
  'fastelectromagnetics/serialization': () => import('fastelectromagnetics/serialization') as Promise<Record<string, unknown>>,
  'fastnuclearquantum': () => import('fastnuclearquantum') as Promise<Record<string, unknown>>,
  'fastnuclearquantum/ir': () => import('fastnuclearquantum/ir') as Promise<Record<string, unknown>>,
  'fastnuclearquantum/svg': () => import('fastnuclearquantum/svg') as Promise<Record<string, unknown>>,
  'fastnuclearquantum/canvas': () => import('fastnuclearquantum/canvas') as Promise<Record<string, unknown>>,
  'fastnuclearquantum/themes': () => import('fastnuclearquantum/themes') as Promise<Record<string, unknown>>,
  'fastnuclearquantum/errors': () => import('fastnuclearquantum/errors') as Promise<Record<string, unknown>>,
  'fastnuclearquantum/serialization': () => import('fastnuclearquantum/serialization') as Promise<Record<string, unknown>>,

  fastgeneralchemistry: () => import('fastgeneralchemistry') as Promise<Record<string, unknown>>,
  'fastgeneralchemistry/ir': () => import('fastgeneralchemistry/ir') as Promise<Record<string, unknown>>,
  'fastgeneralchemistry/svg': () => import('fastgeneralchemistry/svg') as Promise<Record<string, unknown>>,
  'fastgeneralchemistry/canvas': () => import('fastgeneralchemistry/canvas') as Promise<Record<string, unknown>>,
  'fastgeneralchemistry/themes': () => import('fastgeneralchemistry/themes') as Promise<Record<string, unknown>>,
  'fastgeneralchemistry/errors': () => import('fastgeneralchemistry/errors') as Promise<Record<string, unknown>>,
  'fastgeneralchemistry/serialization': () => import('fastgeneralchemistry/serialization') as Promise<Record<string, unknown>>,

  fastinorganicchemistry: () => import('fastinorganicchemistry') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/ir': () => import('fastinorganicchemistry/ir') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/svg': () => import('fastinorganicchemistry/svg') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/canvas': () => import('fastinorganicchemistry/canvas') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/themes': () => import('fastinorganicchemistry/themes') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/errors': () => import('fastinorganicchemistry/errors') as Promise<Record<string, unknown>>,
  'fastinorganicchemistry/serialization': () => import('fastinorganicchemistry/serialization') as Promise<Record<string, unknown>>,

  fastorganicchemistry: () => import('fastorganicchemistry') as Promise<Record<string, unknown>>,
  'fastorganicchemistry/ir': () => import('fastorganicchemistry/ir') as Promise<Record<string, unknown>>,
  'fastorganicchemistry/svg': () => import('fastorganicchemistry/svg') as Promise<Record<string, unknown>>,
  'fastorganicchemistry/canvas': () => import('fastorganicchemistry/canvas') as Promise<Record<string, unknown>>,
  'fastorganicchemistry/themes': () => import('fastorganicchemistry/themes') as Promise<Record<string, unknown>>,
  'fastorganicchemistry/errors': () => import('fastorganicchemistry/errors') as Promise<Record<string, unknown>>,
  'fastorganicchemistry/serialization': () => import('fastorganicchemistry/serialization') as Promise<Record<string, unknown>>,

  fastappliedchemistry: () => import('fastappliedchemistry') as Promise<Record<string, unknown>>,
  'fastappliedchemistry/ir': () => import('fastappliedchemistry/ir') as Promise<Record<string, unknown>>,
  'fastappliedchemistry/svg': () => import('fastappliedchemistry/svg') as Promise<Record<string, unknown>>,
  'fastappliedchemistry/canvas': () => import('fastappliedchemistry/canvas') as Promise<Record<string, unknown>>,
  'fastappliedchemistry/themes': () => import('fastappliedchemistry/themes') as Promise<Record<string, unknown>>,
  'fastappliedchemistry/errors': () => import('fastappliedchemistry/errors') as Promise<Record<string, unknown>>,
  'fastappliedchemistry/serialization': () => import('fastappliedchemistry/serialization') as Promise<Record<string, unknown>>,
};

function transformImports(rawCode: string): { specifiers: string[]; body: string } {
  const specifiers = new Set<string>();

  let body = rawCode.replace(
    /^\s*import\s+\{([\s\S]*?)\}\s+from\s+['"]([^'"]+)['"]\s*;?/gm,
    (_full, rawBindings: string, spec: string) => {
      specifiers.add(spec);
      const bindings = rawBindings
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/\s+as\s+/g, ': ');
      return `const { ${bindings} } = __modules[${JSON.stringify(spec)}];`;
    }
  );

  body = body.replace(
    /^\s*import\s+\*\s+as\s+([A-Za-z_$][A-Za-z0-9_$]*)\s+from\s+['"]([^'"]+)['"]\s*;?/gm,
    (_full, alias: string, spec: string) => {
      specifiers.add(spec);
      return `const ${alias} = __modules[${JSON.stringify(spec)}];`;
    }
  );

  return { specifiers: [...specifiers], body };
}

function safeJsonStringify(value: unknown): string {
  return JSON.stringify(
    value,
    (_key, val) => (typeof val === 'bigint' ? `${val.toString()}n` : val),
    2
  );
}

const COLOR_VALUE_RX = /^(#[0-9a-fA-F]{3,8}|rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)|rgba\([^)]+\))$/;

function formatScalarValue(val: unknown): string | undefined {
  if (val === null || val === undefined) return undefined;
  if (typeof val === 'number') {
    if (!Number.isFinite(val)) return String(val);
    return Number.isInteger(val) ? String(val) : String(Math.round(val * 1e6) / 1e6);
  }
  if (typeof val === 'bigint') return val.toString();
  if (typeof val === 'boolean') return val ? 'true' : 'false';
  if (typeof val === 'string') return val.length <= 80 ? val : undefined;
  if (typeof val === 'object' && 'num' in val && 'den' in val) {
    const r = val as { num: unknown; den: unknown };
    if ((typeof r.num === 'bigint' || typeof r.num === 'number') && (typeof r.den === 'bigint' || typeof r.den === 'number')) {
      return String(r.den) === '1' ? String(r.num) : `${r.num}/${r.den}`;
    }
  }
  if (Array.isArray(val) && val.length <= 12) {
    const parts = val.map((item) => formatScalarValue(item));
    if (parts.every((p) => p !== undefined)) {
      return `[${parts.join(', ')}]`;
    }
  }
  return undefined;
}

function parseMarkdownTable(text: string): { headers: string[]; rows: string[][] } | undefined {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.startsWith('|') && l.endsWith('|'));
  if (lines.length < 2) return undefined;
  const sepCells = lines[1]
    .slice(1, -1)
    .split('|')
    .map((c) => c.trim());
  if (!sepCells.every((c) => /^:?-{2,}:?$/.test(c))) return undefined;
  const parseRow = (line: string) =>
    line
      .slice(1, -1)
      .split('|')
      .map((c) => c.replace(/\\\|/g, '|').trim());
  const headers = parseRow(lines[0]);
  const rows = lines.slice(2).map(parseRow);
  return { headers, rows };
}

function extractSwatches(value: unknown, prefix = '', out: Array<{ label: string; color: string }> = [], depth = 0): Array<{ label: string; color: string }> {
  if (depth > 3 || out.length >= 24 || !value || typeof value !== 'object') return out;
  if (Array.isArray(value)) return out;
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (out.length >= 24) break;
    const label = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string' && COLOR_VALUE_RX.test(v.trim())) {
      out.push({ label, color: v.trim() });
    } else if (v && typeof v === 'object') {
      extractSwatches(v, label, out, depth + 1);
    }
  }
  return out;
}

function extractMetrics(value: unknown): Array<{ label: string; value: string }> | undefined {
  const direct = formatScalarValue(value);
  if (direct !== undefined) {
    return [{ label: 'Kết quả', value: direct }];
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  const rec = value as Record<string, unknown>;
  const keys = Object.keys(rec);
  const metrics: Array<{ label: string; value: string }> = [];
  for (const [k, v] of Object.entries(rec)) {
    if (k === 'svg' || k === 'html' || k === 'table' || k === 'markdown') continue;
    const formatted = formatScalarValue(v);
    if (formatted !== undefined) {
      metrics.push({ label: k, value: formatted });
    }
    if (metrics.length >= 16) break;
  }
  return metrics.length > 0 ? metrics : undefined;
}

/** Kết quả chỉ chứng minh export tồn tại (chuỗi `typeof`), không phải một phép tính. */
function isExportSmoke(value: unknown): boolean {
  if (value === 'function') return true;
  if (!value || typeof value !== 'object') return false;
  const values = Object.values(value as Record<string, unknown>);
  return values.length > 0 && values.every((v) => v === 'function');
}

async function renderScene(scene: unknown, packageId: string, themeId: string | undefined): Promise<string> {
  const svgMod = await MODULE_LOADERS[`${packageId}/svg`]();
  const renderSvg = svgMod.renderSvg as (s: unknown, options?: { themeId: string }) => string;
  let svg: string;
  try {
    svg = renderSvg(scene, themeId ? { themeId } : undefined);
  } catch (error) {
    // Envelope đã hợp lệ nên renderer từ chối do nội dung layer: chỉ rõ các kind để chẩn đoán.
    const kinds = [...new Set((scene as { layers: { kind: string }[] }).layers.map((layer) => layer.kind))];
    throw new ContractError(
      'UNSUPPORTED_LAYER',
      'scene.layers',
      `${packageId}/svg không vẽ được scene có layer [${kinds.join(', ')}]: ${error instanceof Error ? error.message : String(error)}`
    );
  }
  assertSvgDocument(svg, 'renderSvg(scene)');
  return svg;
}

self.onmessage = async (
  event: MessageEvent<{ id: number; code: string; packageId: string; theme?: string }>
) => {
  const { id, code, packageId, theme } = event.data;
  const start = performance.now();

  try {
    if (!MODULE_LOADERS[packageId]) {
      throw new ContractError('UNKNOWN_PACKAGE', 'packageId', `không có package '${packageId}'`);
    }

    const { specifiers, body } = transformImports(code);
    const modules: Record<string, Record<string, unknown>> = {};

    for (const spec of specifiers) {
      const loader = MODULE_LOADERS[spec];
      if (!loader) {
        throw new Error(`Unsupported import specifier in sandbox: "${spec}"`);
      }
      modules[spec] = await loader();
    }

    const logs: unknown[][] = [];
    const sandboxConsole = {
      ...self.console,
      log: (...args: unknown[]) => {
        logs.push(args);
      },
      info: (...args: unknown[]) => {
        logs.push(args);
      },
    };

    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor as new (
      arg1: string,
      arg2: string,
      fnBody: string
    ) => (mods: Record<string, Record<string, unknown>>, consoleObj: Console) => Promise<unknown>;

    const fn = new AsyncFunction('__modules', 'console', body);
    const rawResult = await fn(modules, sandboxConsole as Console);
    const result =
      rawResult === undefined && logs.length > 0
        ? { logs: logs.map((entry) => (entry.length === 1 ? entry[0] : entry)) }
        : rawResult;
    const durationMs = Math.round((performance.now() - start) * 100) / 100;

    // Chỉ nhận SceneIR v1 chuẩn tắc của đúng package; shape khác là lỗi, không đoán.
    const preview = previewOfResult(result);
    let svg: string | undefined;
    let sceneIr: unknown;
    let table: { headers: string[]; rows: string[][] } | undefined;

    if (preview.scene !== undefined) {
      assertSceneIr(preview.scene, packageId);
      sceneIr = preview.scene;
    }
    if (preview.summary !== undefined) assertCanvasSummary(preview.summary);
    if (preview.svg !== undefined) {
      assertSvgDocument(preview.svg, 'return.svg');
      svg = preview.svg;
    }
    if (sceneIr !== undefined && (svg === undefined || theme)) {
      svg = await renderScene(sceneIr, packageId, theme);
    }

    const text =
      typeof result === 'string'
        ? result
        : ((result as { table?: unknown; markdown?: unknown } | null | undefined)?.table ??
          (result as { markdown?: unknown } | null | undefined)?.markdown);
    if (typeof text === 'string') table = parseMarkdownTable(text.trim());

    const swatchesList = extractSwatches(result);
    const swatches = swatchesList.length > 0 ? swatchesList : undefined;
    const metrics = extractMetrics(result);
    const sceneIrJson = sceneIr ? safeJsonStringify(sceneIr) : undefined;

    self.postMessage({
      id,
      ok: true,
      durationMs,
      previewKind: isExportSmoke(result) ? 'export-smoke' : preview.kind,
      svg,
      sceneIr,
      sceneIrJson,
      metrics,
      table,
      swatches,
      json: result === undefined ? 'undefined' : safeJsonStringify(result),
    });
  } catch (err) {
    const durationMs = Math.round((performance.now() - start) * 100) / 100;
    const errorObj = err as { code?: string; field?: string; operation?: string; message?: string; name?: string };
    self.postMessage({
      id,
      ok: false,
      durationMs,
      errorCode: errorObj?.code,
      errorField: errorObj?.field ?? errorObj?.operation,
      errorName: errorObj?.name ?? 'Error',
      errorMessage: errorObj?.message ?? String(err),
    });
  }
};
