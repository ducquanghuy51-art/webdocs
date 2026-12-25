import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const LIB_DIR = path.join(ROOT_DIR, 'src', 'lib');
const TSC_BIN = path.join(ROOT_DIR, 'node_modules', 'typescript', 'bin', 'tsc');

const REQUIRED_SLOTS = ['core', 'layouts', 'primitives', 'domains', 'compute', 'slide'];

if (!fs.existsSync(path.join(LIB_DIR, 'index.ts'))) {
  console.error('Missing src/lib/index.ts');
  process.exit(1);
}

for (const slot of REQUIRED_SLOTS) {
  const slotDir = path.join(LIB_DIR, slot);
  const hasEntry =
    fs.existsSync(path.join(slotDir, 'index.ts')) ||
    fs.existsSync(path.join(slotDir, 'index.tsx'));
  if (!hasEntry) {
    console.error(`Missing entry index.ts(x) in src/lib/${slot}`);
    process.exit(1);
  }
}

function findTestsInSrc(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...findTestsInSrc(full));
    else if (/\.test\.tsx?$/.test(entry.name)) found.push(full);
  }
  return found;
}

const strayTests = findTestsInSrc(path.join(ROOT_DIR, 'src'));
if (strayTests.length > 0) {
  console.error(`Found stray test files under src/: ${strayTests.join(', ')}`);
  process.exit(1);
}

execFileSync(process.execPath, [TSC_BIN, '--noEmit'], {
  cwd: ROOT_DIR,
  stdio: 'inherit',
});

console.log('✔ slidekit-studio src/lib/ & typecheck verified.');
