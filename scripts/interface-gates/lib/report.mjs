import fs from 'node:fs';
import path from 'node:path';

const keyOf = (entry) => [entry.gate, entry.studio, entry.check, entry.item].join('|');

/** Gộp các lần gặp cùng một lỗi (nhiều theme, nhiều khổ) thành một dòng có danh sách nơi gặp. */
export function mergeFindings(gate, findings) {
  const merged = new Map();
  for (const { studio, check, item, at, detail } of findings) {
    const key = keyOf({ gate, studio, check, item });
    const entry = merged.get(key) ?? { gate, studio, check, item, at: [], detail };
    if (!entry.at.includes(at)) entry.at.push(at);
    merged.set(key, entry);
  }
  return [...merged.values()].map((entry) => ({ ...entry, at: entry.at.sort() }));
}

export function readKnown(file) {
  const list = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const entry of list) {
    if (!entry.gate || !entry.studio || !entry.check || !entry.item || !entry.at?.length || !/^F-\d{2}$|^[A-Z]{3}-\d$/.test(entry.code ?? '')) {
      throw new Error(`Dòng thiếu gate, studio, check, item, at hoặc mã trong known-issues.json: ${JSON.stringify(entry)}`);
    }
  }
  return list;
}

export function writeKnown(file, entries) {
  const sorted = [...entries].sort((a, b) => keyOf(a).localeCompare(keyOf(b), 'en'));
  const lines = sorted.map(({ gate, studio, check, item, at, code }) => `  ${JSON.stringify({ gate, studio, check, item, at, code })}`);
  fs.writeFileSync(file, `[\n${lines.join(',\n')}\n]\n`);
}

/**
 * Đối chiếu với danh sách lỗi còn mở.
 * fresh: gặp mà chưa ghi. stale: đã ghi, lần này có đo mà không gặp.
 * covered(entry, at) cho biết lần chạy này có đo mục đó ở nơi đó không.
 */
export function compareKnown(findings, known, covered) {
  const byKey = new Map(known.map((entry) => [keyOf(entry), entry]));
  const found = new Map(findings.map((entry) => [keyOf(entry), entry]));
  const fresh = [];
  for (const finding of findings) {
    const at = finding.at.filter((where) => !byKey.get(keyOf(finding))?.at.includes(where));
    if (at.length) fresh.push({ ...finding, at });
  }
  const stale = [];
  for (const entry of known) {
    const at = entry.at.filter((where) => covered(entry, where) && !found.get(keyOf(entry))?.at.includes(where));
    if (at.length) stale.push({ ...entry, at });
  }
  return { fresh, stale };
}

/** Bỏ khỏi danh sách những nơi đã hết lỗi. Không bao giờ thêm dòng mới. */
export function pruneKnown(known, stale) {
  const gone = new Map(stale.map((entry) => [keyOf(entry), entry.at]));
  return known
    .map((entry) => ({ ...entry, at: entry.at.filter((where) => !gone.get(keyOf(entry))?.includes(where)) }))
    .filter((entry) => entry.at.length);
}

export function writeReport(dir, name, data) {
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${name}.json`);
  fs.writeFileSync(file, `${JSON.stringify(data, null, 1)}\n`);
  return file;
}
