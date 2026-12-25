import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { DOMAIN_CATALOG_METADATA, DOMAIN_VISUAL_SCHEMAS } from '../src/index.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DOMAINS = ['math', 'charts', 'physics', 'chemistry', 'code'] as const;
const FIGURE_FILES = ['catalog.ts', 'index.ts', 'schema.ts', 'types.ts', 'view.tsx'] as const;

const load = (...parts: string[]) => import(pathToFileURL(path.join(ROOT, 'src', ...parts)).href);

test('Mỗi hình có một thư mục riêng gồm component, kiểu, danh mục, schema và tệp test', async () => {
  const found: string[] = [];
  for (const domain of DOMAINS) {
    const dirs = readdirSync(path.join(ROOT, 'src', domain), { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && entry.name !== 'shared')
      .map((entry) => entry.name);

    for (const dir of dirs) {
      const label = `${domain}/${dir}`;
      assert.match(dir, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${label} phải là kebab-case`);
      for (const file of FIGURE_FILES) {
        assert.ok(existsSync(path.join(ROOT, 'src', domain, dir, file)), `${label} thiếu ${file}`);
      }
      assert.ok(existsSync(path.join(ROOT, 'tests', domain, `${dir}.test.ts`)), `${label} thiếu tests/${label}.test.ts`);

      const views = Object.keys(await load(domain, dir, 'index.ts')).filter((name) => name.endsWith('View'));
      assert.equal(views.length, 1, `${label} phải xuất đúng một component *View`);
      const id = views[0];
      const catalogItem = Object.values(await load(domain, dir, 'catalog.ts'))[0];
      const catalogEntry = DOMAIN_CATALOG_METADATA.find((item) => item.id === id);
      assert.ok(catalogEntry, `${id} chưa có trong DOMAIN_CATALOG_METADATA`);
      assert.equal(catalogEntry, catalogItem, `${id}: danh mục tổng phải gom từ ${label}/catalog.ts`);
      assert.equal(catalogEntry.domain, domain, `${id}: sai môn`);
      // `schema.ts` còn có phép kiểm và quy tắc của hồ sơ (design-005, mục 2).
      const schema = Object.entries(await load(domain, dir, 'schema.ts')).find(([name]) => name.endsWith('Schema'))?.[1];
      assert.ok(schema, `${label}/schema.ts chưa xuất *Schema`);
      assert.equal(DOMAIN_VISUAL_SCHEMAS[id], schema, `${id}: schema tổng phải gom từ ${label}/schema.ts`);
      found.push(id);
    }
  }
  assert.deepEqual(found.sort(), DOMAIN_CATALOG_METADATA.map((item) => item.id).sort());
});
