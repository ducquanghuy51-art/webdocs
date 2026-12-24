// Fixture âm cho gate bundle: chunk hoặc tải ban đầu quá ngân sách phải bị bắt.
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { BUDGETS, checkBundle } from './check-bundle-budget.mjs';

function run(entryBytes, lazyBytes) {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'bundle-'));
  try {
    fs.mkdirSync(path.join(dist, '.vite'));
    fs.mkdirSync(path.join(dist, 'assets'));
    fs.writeFileSync(path.join(dist, 'assets/index.js'), entryBytes);
    fs.writeFileSync(path.join(dist, 'assets/lazy.js'), lazyBytes);
    fs.writeFileSync(path.join(dist, '.vite/manifest.json'), JSON.stringify({ 'index.html': { file: 'assets/index.js', isEntry: true } }));
    return checkBundle(dist).failures.join('\n');
  } finally {
    fs.rmSync(dist, { recursive: true, force: true });
  }
}

const small = 'x';
assert.equal(run(small, small), '');
assert.match(run('a'.repeat(BUDGETS.initial.raw + 1), small), /tải ban đầu: raw/);
assert.match(run(small, 'a'.repeat(BUDGETS.chunk.raw + 1)), /lazy\.js: raw/);
assert.match(run(small, crypto.randomBytes(BUDGETS.chunk.gzip + 4096)), /lazy\.js: gzip/);
console.log('[PASS] bundle budget: 3 fixture âm bị bắt');
