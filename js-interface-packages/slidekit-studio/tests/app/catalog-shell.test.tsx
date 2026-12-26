import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CORE_PRIMITIVES, LAYOUT_GROUPS, LAYOUT_GROUP_IDS } from '@webdocs/domain-visuals/contracts';
import { getPrimitiveCategoryCounts } from '../../src/lib/primitives/shared/registry';
import { buildWorkbenchItems } from '../../src/app/screens/components/workbench-items';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

test('mọi tệp trong src/app đều được app nạp tới, không còn thành phần chết', () => {
  const seen = new Set<string>();
  const pending = [join(ROOT, 'src/main.tsx')];
  while (pending.length > 0) {
    const file = pending.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    for (const [, specifier] of readFileSync(file, 'utf8').matchAll(/(?:from\s*|import\s*\(\s*|^import\s+)['"](\.[^'"?]+)['"]/gm)) {
      const base = resolve(dirname(file), specifier);
      const target = [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts')].find(
        (candidate) => existsSync(candidate) && statSync(candidate).isFile(),
      );
      if (target && /\.tsx?$/.test(target)) pending.push(target);
    }
  }
  const dead = walk(join(ROOT, 'src/app'))
    .filter((file) => !seen.has(file))
    .map((file) => relative(ROOT, file));
  assert.deepEqual(dead, []);
});

const items = (componentSlot: 'primitives' | 'layouts', primitiveFilter = 'all') =>
  buildWorkbenchItems({ componentSlot, domainItems: [], primitiveFilter, query: '' });

test('khối cơ bản chia nhóm theo hợp đồng chung; khối ngoài lõi là Đặc thù', () => {
  for (const item of items('primitives')) {
    const core = CORE_PRIMITIVES[item.name.replace(/^Slide/, '') as keyof typeof CORE_PRIMITIVES];
    assert.equal(item.group, core?.group ?? 'native', item.name);
    if (core) assert.equal(item.title, core.labelVi);
    assert.equal(item.syncTier, undefined, item.name);
  }
  assert.ok(items('primitives', 'diagram').every((item) => item.group === 'diagram'));
  assert.ok(items('primitives', 'diagram').length > 0);
});

test('bố cục đúng 5 nhóm, tên và thứ tự theo danh mục chung', () => {
  assert.deepEqual(
    items('layouts').map((item) => [item.group, item.title]),
    LAYOUT_GROUP_IDS.map((id) => [id, LAYOUT_GROUPS[id].labelVi]),
  );
});

test('44 khối trong danh mục chia đủ 5 loại của thư viện', () => {
  assert.deepEqual(getPrimitiveCategoryCounts(), { core: 14, data: 7, diagrams: 7, media: 7, signature: 9 });
});
