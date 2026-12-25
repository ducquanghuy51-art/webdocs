import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const TEMPLATES_DIR = join(ROOT, 'src/lib/slide/templates');

/** Các import tĩnh có giá trị khi chạy; bỏ `import type` và `import()`. */
function readStaticImports(file: string): string[] {
  const source = readFileSync(file, 'utf8');
  const specifiers: string[] = [];
  for (const [, clause, specifier] of source.matchAll(
    /^(?:import|export)\s+((?:[^'";]*?\sfrom\s+)?)['"]([^'"]+)['"]/gm,
  )) {
    if (/^type\s/.test(clause)) continue;
    const named = clause.match(/^\{([^}]*)\}\s+from\s+$/)?.[1];
    const names = named?.split(',').map((name) => name.trim()).filter(Boolean);
    if (names && names.length > 0 && names.every((name) => name.startsWith('type '))) continue;
    if (specifier.startsWith('.')) specifiers.push(specifier);
  }
  return specifiers;
}

function resolveModule(fromFile: string, specifier: string): string | undefined {
  const base = resolve(dirname(fromFile), specifier.replace(/\?raw$/, ''));
  return [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts')].find(
    (candidate) => existsSync(candidate) && statSync(candidate).isFile(),
  );
}

function collectStaticGraph(entryFile: string): string[] {
  const seen = new Set<string>();
  const pending = [entryFile];
  while (pending.length > 0) {
    const file = pending.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    if (!/\.tsx?$/.test(file)) continue;
    for (const specifier of readStaticImports(file)) {
      const target = resolveModule(file, specifier);
      assert.ok(target, `Không tìm thấy "${specifier}" được import trong ${relative(ROOT, file)}`);
      pending.push(target);
    }
  }
  return [...seen].map((file) => relative(ROOT, file).replaceAll('\\', '/')).sort();
}

test('khung app không kéo theo barrel thư viện, template, hình xem trước hay gói tính toán', () => {
  const graph = collectStaticGraph(join(ROOT, 'src/main.tsx'));
  assert.ok(graph.includes('src/app/CatalogApp.tsx'));

  const heavy = graph.filter(
    (file) =>
      file === 'src/lib/index.ts' ||
      file === 'src/lib/slide/index.ts' ||
      file === 'src/lib/primitives/index.ts' ||
      file.startsWith('src/lib/compute/') ||
      file.startsWith('src/lib/domains/') ||
      file.startsWith('examples/') ||
      /\/(entries\.ts|Slide\w+Template\.tsx)$/.test(file) ||
      file === 'src/app/data/live-deck-registry.ts',
  );
  assert.deepEqual(heavy, []);
});

test('mỗi template có meta.ts và entries.ts cạnh component, meta.ts không kéo theo component', () => {
  let templateCount = 0;
  for (const group of ['opening', 'theory', 'analysis', 'practice', 'stem']) {
    const groupDir = join(TEMPLATES_DIR, group);
    for (const entry of readdirSync(groupDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      templateCount += 1;
      const metaFile = join(groupDir, entry.name, 'meta.ts');
      assert.ok(existsSync(join(groupDir, entry.name, 'entries.ts')), `${entry.name} thiếu entries.ts`);
      for (const file of collectStaticGraph(metaFile)) {
        assert.match(file, /\/meta\.ts$/, `${entry.name}/meta.ts kéo theo ${file}`);
      }
    }
  }
  assert.equal(templateCount, 28);
});
