import fs from 'node:fs';
import path from 'node:path';

/**
 * Danh sách lỗi còn mở của từng luật: `exceptions/<luật>.json`, dạng { mục: { lỗi: số chỗ } }, mỗi mục một dòng.
 * Danh sách chỉ được ngắn đi: nhiều hơn là lỗi mới, ít hơn là dòng thừa phải bỏ.
 */
const fileOf = (dir, rule) => path.join(dir, `${rule}.json`);
export const total = (list) => Object.values(list).flatMap(Object.values).reduce((sum, count) => sum + count, 0);

export function readExceptions(dir, rule) {
  const file = fileOf(dir, rule);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
}

export function writeExceptions(dir, rule, list) {
  const sorted = (object) => Object.fromEntries(Object.entries(object).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
  const lines = Object.entries(sorted(list)).filter(([, found]) => Object.keys(found).length).map(([item, found]) => `  ${JSON.stringify(item)}: ${JSON.stringify(sorted(found))}`);
  fs.writeFileSync(fileOf(dir, rule), lines.length ? `{\n${lines.join(',\n')}\n}\n` : '{}\n');
}

/** So kết quả đo với danh sách: `fresh` là lỗi mới, `stale` là dòng đã hết lỗi mà còn ghi. */
export function compare(found, allowed) {
  const fresh = [];
  const stale = [];
  for (const item of new Set([...Object.keys(found), ...Object.keys(allowed)])) {
    for (const what of new Set([...Object.keys(found[item] ?? {}), ...Object.keys(allowed[item] ?? {})])) {
      const now = found[item]?.[what] ?? 0;
      const limit = allowed[item]?.[what] ?? 0;
      if (now > limit) fresh.push({ item, what, now, limit });
      if (now < limit) stale.push({ item, what, now, limit });
    }
  }
  return { fresh, stale };
}

/** Bỏ phần đã hết lỗi. Không bao giờ thêm dòng hay tăng số. */
export function prune(found, allowed) {
  const kept = {};
  for (const [item, entries] of Object.entries(allowed)) {
    for (const [what, limit] of Object.entries(entries)) {
      const count = Math.min(limit, found[item]?.[what] ?? 0);
      if (count > 0) (kept[item] ??= {})[what] = count;
    }
  }
  return kept;
}
