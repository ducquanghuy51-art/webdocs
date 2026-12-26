// Sổ lỗi còn mở chỉ được ngắn đi so với nhánh đích: thử trên một kho git tạm.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const SCRIPT = path.resolve(import.meta.dirname, '../../verify-lists-shrink.mjs');
const KNOWN = 'scripts/interface-gates/known-issues.json';
const COLORS = 'scripts/verify-interface/exceptions/hard-coded-colors.json';
const issue = (item, at = ['app']) => ({ gate: 'open', studio: 'mdx', check: 'nan', item, at, code: 'F-04' });

function repo(t, { empty = false } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lists-shrink-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const git = (...args) => {
    const done = spawnSync('git', ['-C', dir, '-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...args], { encoding: 'utf8' });
    assert.equal(done.status, 0, done.stderr);
  };
  const write = (file, value) => {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), JSON.stringify(value));
  };
  git('init', '-q');
  if (empty) write('README', 1);
  else {
    write(KNOWN, [issue('screen:a', ['a4', 'web']), issue('screen:b')]);
    write(COLORS, { 'a.tsx': { '#111': 2 }, 'b.tsx': { '#222': 1 } });
  }
  git('add', '-A');
  git('commit', '-qm', 'gốc');
  const run = (base = 'HEAD') => spawnSync(process.execPath, [SCRIPT, '--root', dir, '--base', base], { encoding: 'utf8' });
  return { write, run };
}

test('giữ nguyên hoặc ngắn đi thì xanh', (t) => {
  const { write, run } = repo(t);
  assert.equal(run().status, 0);
  write(KNOWN, [issue('screen:a', ['web'])]);
  write(COLORS, { 'a.tsx': { '#111': 1 } });
  assert.equal(run().status, 0);
});

for (const [name, file, value, expect] of [
  ['thêm một dòng vào sổ bộ đo', KNOWN, [issue('screen:a', ['a4', 'web']), issue('screen:b'), issue('screen:c')], /screen:c/],
  ['thêm một nơi gặp vào dòng cũ', KNOWN, [issue('screen:a', ['a4', 'mobile', 'web']), issue('screen:b')], /screen:a.*mobile/],
  ['thêm một mục vào sổ cổng tĩnh', COLORS, { 'a.tsx': { '#111': 2 }, 'b.tsx': { '#222': 1 }, 'c.tsx': { '#333': 1 } }, /#333.*c\.tsx/],
  ['tăng số chỗ của mục cũ', COLORS, { 'a.tsx': { '#111': 3 }, 'b.tsx': { '#222': 1 } }, /#111.*2 → 3/],
  ['thêm một tệp sổ mới', 'scripts/verify-interface/exceptions/small-text.json', { 'a.tsx': { '9px': 1 } }, /small-text.*9px/],
]) {
  test(`${name} thì đỏ`, (t) => {
    const { write, run } = repo(t);
    write(file, value);
    const done = run();
    assert.equal(done.status, 1, done.stdout + done.stderr);
    assert.match(done.stdout, expect);
  });
}

test('chuyển lỗi cũ sang tệp khác mà tổng không tăng thì xanh và nêu ra để xem lại', (t) => {
  const { write, run } = repo(t);
  write(COLORS, { 'moved.tsx': { '#111': 2 }, 'b.tsx': { '#222': 1 } });
  const done = run();
  assert.equal(done.status, 0, done.stdout);
  assert.match(done.stdout, /moved\.tsx/);
});

test('không đọc được nhánh đích thì đỏ, nhánh đích chưa có sổ thì bỏ qua có nói rõ', (t) => {
  assert.equal(repo(t).run('khong-co').status, 2);
  const { write, run } = repo(t, { empty: true });
  write(KNOWN, [issue('screen:a')]);
  const done = run();
  assert.equal(done.status, 0);
  assert.match(done.stdout, /chưa có sổ/);
});
