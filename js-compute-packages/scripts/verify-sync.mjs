// Catalog đã commit phải đúng bằng kết quả sinh từ nguồn hiện tại, và sinh lại lần nữa không đổi gì.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'JSAtlas/src/data/libraries');
const snapshot = () =>
  Object.fromEntries(fs.readdirSync(dir).sort().map((name) => [name, crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, name))).digest('hex')]));
const sync = () => {
  const result = spawnSync(process.execPath, ['JSAtlas/scripts/sync-js-libraries.mjs'], { cwd: root, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (result.status !== 0) throw new Error(`sync thất bại:\n${result.stdout}${result.stderr}`);
  return snapshot();
};
const changed = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((name) => a[name] !== b[name]);

const committed = snapshot();
const first = sync();
const second = sync();
const stale = changed(committed, first);
const unstable = changed(first, second);
if (stale.length > 0 || unstable.length > 0) {
  console.error(`[FAIL] catalog cũ: [${stale}] · sinh không ổn định: [${unstable}]`);
  process.exit(1);
}
console.log(`[PASS] ${Object.keys(second).length} file catalog khớp nguồn, sinh lại không đổi`);
