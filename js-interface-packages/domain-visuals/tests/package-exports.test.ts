import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8')) as {
  name: string;
  exports: Record<string, string | { types: string; default: string }>;
};

/** Import bằng Node thuần (không tsx, không bundler) để bắt import tương đối thiếu đuôi tệp trong dist. */
function importWithPlainNode(specifier: string) {
  const env = { ...process.env };
  delete env.NODE_OPTIONS;
  return spawnSync(
    process.execPath,
    ['--input-type=module', '-e', `await import(${JSON.stringify(specifier)})`],
    { cwd: ROOT, env, encoding: 'utf8' },
  );
}

for (const [subpath, target] of Object.entries(pkg.exports)) {
  const specifier = pkg.name + subpath.slice(1);
  const files = typeof target === 'string' ? [target] : [target.types, target.default];

  test(`Subpath ${specifier} dùng được từ dist bằng Node thuần`, () => {
    for (const file of files) {
      assert.ok(existsSync(path.join(ROOT, file)), `Thiếu ${file}. Chạy npm run build trước khi test.`);
    }
    if (typeof target === 'string') return;
    const result = importWithPlainNode(specifier);
    assert.equal(result.status, 0, `Node không import được ${specifier}:\n${result.stderr}`);
  });
}
