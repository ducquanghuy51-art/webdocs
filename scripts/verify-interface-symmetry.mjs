#!/usr/bin/env node
// Cổng tĩnh của ba studio và ba gói dùng chung; phần cần trang thật nằm ở scripts/interface-gates/.
//   npm run interface:check                    chạy hết
//   npm run interface:check -- --only theme    chạy một hay vài mục
//   npm run interface:check -- --prune         bỏ dòng đã hết lỗi khỏi verify-interface/exceptions/
//   npm run interface:check -- --regenerate    sinh lại danh sách sau khi chuyển tệp; từ chối nếu tổng số chỗ tăng
import path from 'node:path';
import { parseArgs } from 'node:util';
import { compare, prune, readExceptions, total, writeExceptions } from './verify-interface/lib/exceptions.mjs';
import { CHECKS, RULES, runChecks } from './verify-interface/lib/run.mjs';

const { values } = parseArgs({
  options: {
    root: { type: 'string', default: path.resolve(import.meta.dirname, '..') },
    exceptions: { type: 'string', default: path.join(import.meta.dirname, 'verify-interface/exceptions') },
    only: { type: 'string', multiple: true },
    prune: { type: 'boolean', default: false },
    regenerate: { type: 'boolean', default: false },
  },
});
const ids = CHECKS.map((check) => check.id);
const only = values.only?.flatMap((value) => value.split(',')) ?? ids;
const unknown = only.filter((id) => !ids.includes(id));
if (unknown.length) {
  console.error(`Không có mục "${unknown.join(', ')}". Các mục: ${ids.join(', ')}`);
  process.exit(2);
}

const started = performance.now();
const results = await runChecks(path.resolve(values.root), only);
let failures = 0;
let open = 0;
const fail = (message) => {
  failures += 1;
  console.log(`  ✖ ${message}`);
};
const places = (result, rule, { item, what }) => {
  const found = result.places[`${rule}|${item}|${what}`];
  return found ? ` (dòng ${found.slice(0, 5).join(', ')}${found.length > 5 ? '…' : ''})` : '';
};

for (const result of results) {
  const measured = Object.entries(result.measured).map(([label, count]) => `${count} ${label}`).join(' · ');
  console.log(`\n${result.title}  [${result.id}, ${(result.ms / 1000).toFixed(1)} giây]\n  Đã đo: ${measured || 'không mục nào'}`);
  for (const { where, message } of result.findings) fail(`${where}: ${message}`);
  // Mục kiểm hỏng thì kết quả đếm không đầy đủ, không được dùng để so hay ghi danh sách.
  const broken = result.findings.some(({ where }) => where === result.id);
  for (const [rule, found] of broken ? [] : Object.entries(result.counts)) {
    const [, meaning, remedy] = RULES[rule];
    let allowed = readExceptions(values.exceptions, rule);
    if (values.regenerate) {
      const before = allowed && total(allowed);
      if (allowed && total(found) > before) fail(`${rule}: không sinh lại danh sách vì số chỗ tăng từ ${before} lên ${total(found)}; hãy sửa mã`);
      else {
        const moved = allowed ? compare(found, allowed).fresh : [];
        writeExceptions(values.exceptions, rule, found);
        console.log(`  ↻ ${rule}: ${before ?? 'chưa có'} → ${total(found)} chỗ`);
        for (const { item, what, now, limit } of moved) console.log(`    + ${item}: ${what} (${limit} → ${now}); xem lại: chỉ hợp lệ khi lỗi cũ được chuyển chỗ`);
        allowed = found;
      }
    } else if (values.prune && allowed) {
      const kept = prune(found, allowed);
      if (total(kept) !== total(allowed)) console.log(`  ↻ ${rule}: ${total(allowed)} → ${total(kept)} chỗ`);
      writeExceptions(values.exceptions, rule, kept);
      allowed = kept;
    }
    const { fresh, stale } = compare(found, allowed ?? {});
    for (const [item, entries] of Object.entries(Object.groupBy(fresh, (entry) => entry.item))) {
      const list = entries.map((entry) => `${entry.what}${entry.limit ? `, tăng từ ${entry.limit} lên ${entry.now} chỗ` : entry.now > 1 ? `, ${entry.now} chỗ` : ''}${places(result, rule, entry)}`);
      fail(`${item}: ${meaning}: ${list.join('; ')}. Cách sửa: ${remedy}`);
    }
    for (const entry of stale) fail(`${entry.item}: đã bớt lỗi "${entry.what}" (${entry.limit} → ${entry.now}) mà ${rule}.json chưa cập nhật; chạy \`npm run interface:check -- --prune\``);
    const left = total(found);
    open += left;
    if (left) console.log(`  … ${meaning}: còn ${left} chỗ ở ${Object.keys(found).length} mục (${rule}.json)`);
  }
}
console.log(`\n${failures ? `✖ ĐỎ: ${failures} vi phạm` : '✔ XANH'} · ${results.length} mục kiểm · ${open} lỗi cũ còn mở trong danh sách · ${((performance.now() - started) / 1000).toFixed(1)} giây`);
// Không gọi process.exit(): khi ghi qua ống dẫn, phần cuối báo cáo sẽ bị cắt.
process.exitCode = failures ? 1 : 0;
