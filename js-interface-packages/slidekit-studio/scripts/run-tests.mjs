import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const TESTS_DIR = path.join(ROOT_DIR, 'tests');
const TSX_CLI = path.join(ROOT_DIR, 'node_modules', 'tsx', 'dist', 'cli.mjs');

function collectTests(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectTests(full));
    } else if (/\.test\.tsx?$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results.sort();
}

const testFiles = collectTests(TESTS_DIR);
if (testFiles.length === 0) {
  console.error('No test files found under tests/.');
  process.exit(1);
}

console.log(`Running ${testFiles.length} test files in tests/...`);
execFileSync(process.execPath, [TSX_CLI, '--test', ...testFiles], {
  cwd: ROOT_DIR,
  stdio: 'inherit',
});
