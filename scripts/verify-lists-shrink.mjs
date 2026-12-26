#!/usr/bin/env node
// Sổ lỗi còn mở (cổng tĩnh và bộ đo) chỉ được ngắn đi so với nhánh đích.
//   node scripts/verify-lists-shrink.mjs --base <nhánh hoặc commit>
// Sổ bộ đo: không thêm dòng, không thêm nơi gặp. Sổ cổng tĩnh: với mỗi luật, số chỗ của
// mỗi loại lỗi không tăng; lỗi cũ đổi tệp (tách, đổi tên) được nêu ra để người duyệt xem.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

const KNOWN = 'scripts/interface-gates/known-issues.json';
const EXCEPTIONS = 'scripts/verify-interface/exceptions';

const { values } = parseArgs({
  options: {
    base: { type: 'string' },
    root: { type: 'string', default: path.resolve(import.meta.dirname, '..') },
  },
});
const root = path.resolve(values.root);
const git = (...args) => spawnSync('git', ['-C', root, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

if (!values.base || git('rev-parse', '--verify', '--quiet', `${values.base}^{commit}`).status !== 0) {
  console.error(`Không đọc được nhánh đích "${values.base ?? ''}". Dùng --base <nhánh hoặc commit> đã có trong kho.`);
  process.exit(2);
}

const baseFiles = git('ls-tree', '-r', '--name-only', values.base, '--', KNOWN, EXCEPTIONS).stdout.split('\n').filter(Boolean);
if (!baseFiles.length) {
  console.log(`Nhánh đích ${values.base} chưa có sổ lỗi nào: không có gì để so.`);
  process.exit(0);
}
const before = (file, empty) => (baseFiles.includes(file) ? JSON.parse(git('show', `${values.base}:${file}`).stdout) : empty);
const now = (file, empty) => (fs.existsSync(path.join(root, file)) ? JSON.parse(fs.readFileSync(path.join(root, file), 'utf8')) : empty);

const places = (list) => list.flatMap(({ gate, studio, check, item, at }) => at.map((where) => `${gate} · ${studio} · ${check} · ${item} [${where}]`));
const known = new Set(places(before(KNOWN, [])));
const grown = places(now(KNOWN, [])).filter((place) => !known.has(place)).map((place) => `${KNOWN}: thêm ${place}`);
const moved = [];

const ruleDir = path.join(root, EXCEPTIONS);
for (const name of fs.existsSync(ruleDir) ? fs.readdirSync(ruleDir).filter((file) => file.endsWith('.json')) : []) {
  const file = `${EXCEPTIONS}/${name}`;
  const old = before(file, {});
  const current = now(file, {});
  const sum = (list, what) => Object.values(list).reduce((total, found) => total + (found[what] ?? 0), 0);
  for (const what of new Set(Object.values(current).flatMap(Object.keys))) {
    const items = Object.keys(current).filter((item) => (current[item][what] ?? 0) > (old[item]?.[what] ?? 0));
    if (!items.length) continue;
    const [was, is] = [sum(old, what), sum(current, what)];
    if (is > was) grown.push(`${file}: "${what}" ${was} → ${is} chỗ, tăng ở ${items.join(', ')}`);
    else moved.push(`${file}: "${what}" chuyển sang ${items.join(', ')}`);
  }
}

if (moved.length) console.log(`Lỗi cũ đổi chỗ, xem lại khi duyệt:\n  ${moved.join('\n  ')}`);
if (grown.length) {
  console.log(`✖ Sổ lỗi còn mở dài ra so với ${values.base}; hãy sửa mã, không thêm dòng:\n  ${grown.join('\n  ')}`);
  process.exitCode = 1;
} else console.log(`✔ Sổ lỗi còn mở không dài ra so với ${values.base}.`);
