import { spawnSync } from 'node:child_process';
import { existsSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const tsc = join(root, 'node_modules', 'typescript', 'bin', 'tsc');
const nodeTypes = join(root, 'node_modules', '@types', 'node', 'package.json');
const smokeFile = join(root, '.workspace-test-runner-smoke.mts');
const testFile = join(root, '.workspace-test-runner-smoke.test.mjs');
const required = [tsc, nodeTypes];
const missing = required.filter((file) => !existsSync(file));
if (missing.length > 0) {
  console.error(`[FAIL] Workspace test toolchain is incomplete:\n${missing.map((file) => `  - ${file}`).join('\n')}`);
  process.exit(1);
}

function run(label, args) {
  console.log(`[TOOL] ${label}: ${process.execPath} ${args.join(' ')}`);
  const result = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8' });
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error || result.status !== 0) {
    throw result.error ?? new Error(`${label} exited ${result.status ?? result.signal}`);
  }
}

try {
  run('typescript', [tsc, '--version']);
  writeFileSync(smokeFile, "import { readFileSync } from 'node:fs';\nconst value: string = readFileSync(new URL(import.meta.url), 'utf8');\nif (!value.includes('readFileSync')) throw new Error('TypeScript smoke failed');\n", 'utf8');
  run('tsc+@types/node smoke', [tsc, '--noEmit', '--strict', '--types', 'node', '--target', 'ES2022', '--module', 'NodeNext', '--moduleResolution', 'NodeNext', smokeFile]);
  writeFileSync(testFile, "import test from 'node:test';\ntest('workspace native test runner starts', () => {});\n", 'utf8');
  run('node:test runner smoke', ['--test', testFile]);
  console.log('[PASS] Workspace-local pinned TypeScript and native Node test runner resolve without sibling-project paths.');
} catch (error) {
  console.error(`[FAIL] Test runner smoke: ${error.message}`);
  process.exitCode = 1;
} finally {
  if (existsSync(smokeFile)) unlinkSync(smokeFile);
  if (existsSync(testFile)) unlinkSync(testFile);
}
