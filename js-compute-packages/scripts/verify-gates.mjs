// Chạy mọi gate theo thứ tự của plan-081 GĐ6 và ghi bằng chứng. Dừng ở gate đầu tiên bị fail.
//   node scripts/verify-gates.mjs [--no-browser]
// Kết quả: artifacts/acceptance.json, artifacts/gates.json, artifacts/<gate>.log, artifacts/examples.json, artifacts/browser.json
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'artifacts');
const withBrowser = !process.argv.includes('--no-browser');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const npm = (...args) => ['npm', args];
const node = (...args) => [process.execPath, args];
const gates = [
  ['lint', npm('run', 'lint:all')],
  ['typecheck', npm('run', 'typecheck:all')],
  ['test', npm('run', 'test:all')],
  ['build', npm('run', 'build:all')],
  ['runner-smoke', npm('run', 'test:runner-smoke')],
  ['api-surface', npm('run', 'api:verify')],
  ['sceneir', npm('run', 'verify:sceneir')],
  ['sync', node('scripts/verify-sync.mjs')],
  ['catalog-order', npm('run', 'guide:verify-order')],
  ['examples', node('JSAtlas/scripts/verify-examples.mjs', `--json=${path.join(out, 'examples.json')}`)],
  ['contract-fixtures', node('JSAtlas/scripts/verify-contract-fixtures.mjs')],
  ['library-loading', node('JSAtlas/scripts/verify-library-loading.mjs')],
  ['atlas-build-and-budget', npm('run', 'atlas:build')],
  ...(withBrowser ? [['browser', node('JSAtlas/scripts/browser-acceptance.mjs', `--json=${path.join(out, 'browser.json')}`)]] : []),
  ['structure', npm('run', 'verify:structure')],
  ['downstream', npm('run', 'downstream:verify')],
  // Đối chiếu cuối cần báo cáo trình duyệt.
  ...(withBrowser ? [['acceptance', node('scripts/verify-acceptance.mjs')]] : []),
];

const report = {
  startedAt: new Date().toISOString(),
  environment: { node: process.version, platform: `${os.platform()} ${os.arch()}`, browser: withBrowser },
  gates: [],
};

for (const [name, [command, args]] of gates) {
  const start = Date.now();
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, shell: process.platform === 'win32' && command === 'npm' });
  const exitCode = result.status ?? 1;
  const log = `${result.stdout ?? ''}${result.stderr ?? ''}${result.error ?? ''}`;
  fs.writeFileSync(path.join(out, `${name}.log`), log);
  report.gates.push({ name, command: [path.basename(command), ...args.map((a) => a.replace(out, 'artifacts'))].join(' '), exitCode, seconds: Math.round((Date.now() - start) / 1000) });
  console.log(`${exitCode === 0 ? '[PASS]' : '[FAIL]'} ${name} (exit ${exitCode})`);
  fs.writeFileSync(path.join(out, 'gates.json'), `${JSON.stringify(report, null, 2)}\n`);
  if (exitCode !== 0) {
    console.error(log.split('\n').slice(-40).join('\n'));
    process.exit(1);
  }
}
console.log(`\n${report.gates.length}/${gates.length} gate đạt. Bằng chứng: ${path.relative(root, out)}/`);
