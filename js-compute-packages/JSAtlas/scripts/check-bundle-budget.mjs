// Gate ngân sách bundle (plan-081 GĐ1 decision record). Chạy sau `vite build`; đọc dist/.vite/manifest.json.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

export const BUDGETS = {
  initial: { raw: 500 * 1024, gzip: Math.floor(159.93 * 1024) },
  chunk: { raw: 500 * 1024, gzip: Math.floor(66.93 * 1024) },
};

/** Trả về báo cáo; `failures` rỗng khi mọi chunk nằm trong ngân sách. */
export function checkBundle(distDir) {
  const manifest = JSON.parse(fs.readFileSync(path.join(distDir, '.vite/manifest.json'), 'utf8'));
  const size = (file) => {
    const data = fs.readFileSync(path.join(distDir, file));
    return { file, raw: data.length, gzip: zlib.gzipSync(data, { level: 9 }).length };
  };

  // Tải ban đầu: entry, mọi chunk import tĩnh từ entry và CSS của chúng.
  const initialKeys = new Set();
  const visit = (key) => {
    if (initialKeys.has(key)) return;
    initialKeys.add(key);
    for (const next of manifest[key].imports ?? []) visit(next);
  };
  const entry = Object.keys(manifest).find((key) => manifest[key].isEntry);
  if (!entry) throw new Error('manifest không có entry');
  visit(entry);
  const initialFiles = new Set([...initialKeys].flatMap((key) => [manifest[key].file, ...(manifest[key].css ?? [])]));
  const initial = [...initialFiles].map(size);
  const total = initial.reduce((sum, item) => ({ raw: sum.raw + item.raw, gzip: sum.gzip + item.gzip }), { raw: 0, gzip: 0 });

  // Mọi file JS khác (catalog, driver, worker) phải nằm trong ngân sách từng chunk.
  const lazy = fs
    .readdirSync(path.join(distDir, 'assets'))
    .filter((name) => name.endsWith('.js'))
    .map((name) => `assets/${name}`)
    .filter((file) => !initialFiles.has(file))
    .map(size);

  const failures = [];
  const over = (label, actual, budget) => {
    for (const unit of ['raw', 'gzip']) {
      if (actual[unit] > budget[unit]) failures.push(`${label}: ${unit} ${kib(actual[unit])} > ${kib(budget[unit])}`);
    }
  };
  over('tải ban đầu', total, BUDGETS.initial);
  for (const item of lazy) over(item.file, item, BUDGETS.chunk);
  return { initial, total, lazy, failures };
}

const kib = (bytes) => `${(bytes / 1024).toFixed(1)} KiB`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const report = checkBundle(process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '../dist'));
  console.log(`Tải ban đầu (${report.initial.length} file): raw ${kib(report.total.raw)} · gzip ${kib(report.total.gzip)}`);
  console.log(`Chunk tải lười: ${report.lazy.length}; lớn nhất:`);
  for (const item of [...report.lazy].sort((a, b) => b.raw - a.raw).slice(0, 5)) {
    console.log(`  ${item.file}  raw ${kib(item.raw)} · gzip ${kib(item.gzip)}`);
  }
  if (report.failures.length > 0) {
    console.error(`\n[FAIL] Vượt ngân sách bundle:\n${report.failures.map((f) => `  - ${f}`).join('\n')}`);
    process.exit(1);
  }
  console.log('[PASS] Mọi chunk nằm trong ngân sách.');
}
