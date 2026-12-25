// Baseline plan-079 GĐ0.2: đo bộ lọc tìm kiếm hiện tại của Sidebar (chỉ khớp name/title/summary + tên nhóm).
// Bản sao logic `filteredMajorGroups` trong src/components/sidebar/Sidebar.tsx (chế độ Public, filter "all").
// Chạy: node scripts/baseline-search.mjs [--out đường-dẫn.json]
// Cần Node có type stripping (>=22.18): import trực tiếp src/data/libraries/<id>.ts.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIB_DIR = path.join(ROOT, 'src', 'data', 'libraries');
const WARMUP = 5;
const RUNS = 20;

const QUERIES = [
  { q: 'VectorInput', kind: 'type', expectApi: 'computeTripleProduct' },
  { q: 'computeTripleProduct', kind: 'tên API' },
  { q: 'triple', kind: 'tên API (prefix)' },
  { q: 'SceneIR', kind: 'output type' },
  { q: 'scene-ir', kind: 'output contract' },
  { q: 'tinh the tich', kind: 'tiếng Việt không dấu' },
  { q: 'tính thể tích', kind: 'tiếng Việt có dấu' },
  { q: 'zzzkhongtontai', kind: 'không có kết quả' },
];

function filterLibrary(lib, rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  const out = [];
  for (const mg of lib.majorGroups) {
    if (mg.scope === 'internal') continue;
    if (mg.id.endsWith('-types') && !q) continue;
    const majorMatches = q ? mg.name.toLowerCase().includes(q) : false;
    for (const g of mg.groups) {
      const groupMatches = q ? g.name.toLowerCase().includes(q) : false;
      const items = g.items.filter((it) => {
        if (it.kind === 'type' && !q) return false;
        if (!q) return true;
        return (
          it.name.toLowerCase().includes(q) ||
          it.title.toLowerCase().includes(q) ||
          it.summary.toLowerCase().includes(q)
        );
      });
      if (q && (groupMatches || majorMatches) && items.length === 0) {
        out.push(...g.items.map((i) => i.name));
      } else {
        out.push(...items.map((i) => i.name));
      }
    }
  }
  return out;
}

// Chân lý đối chứng: API có `q` trong chữ ký hoặc tham số (chưa chuẩn hóa dấu).
function signatureTruth(lib, rawQuery) {
  const q = rawQuery.toLowerCase();
  const hits = [];
  for (const mg of lib.majorGroups) {
    for (const g of mg.groups) {
      for (const it of g.items) {
        const hay = [it.syntax?.signature ?? '', ...(it.syntax?.parameters ?? []).map((p) => `${p.name}: ${p.type}`)]
          .join(' ')
          .toLowerCase();
        if (hay.includes(q)) hits.push(it.name);
      }
    }
  }
  return hits;
}

function percentile(sorted, p) {
  if (sorted.length === 0) return 0;
  const idx = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
  return sorted[idx];
}

const files = fs.readdirSync(LIB_DIR).filter((f) => /^fast.*\.ts$/.test(f)).sort();
const libs = [];
const loadStart = performance.now();
for (const f of files) {
  const mod = await import(pathToFileURL(path.join(LIB_DIR, f)).href);
  const exportName = Object.keys(mod).find((k) => k.endsWith('Library'));
  libs.push(mod[exportName]);
}
const loadMs = performance.now() - loadStart;

const itemCount = (lib) => lib.majorGroups.reduce((a, m) => a + m.groups.reduce((b, g) => b + g.items.length, 0), 0);
const result = {
  machine: { cpu: os.cpus()[0]?.model, cores: os.cpus().length, node: process.version, platform: process.platform },
  conditions: { warmup: WARMUP, runs: RUNS, scope: 'node main thread, bản sao logic Sidebar hiện tại, chưa gồm thời gian render React' },
  loadMs: Math.round(loadMs),
  libraries: libs.map((l) => ({ id: l.id, items: itemCount(l) })),
  queries: [],
};

for (const spec of QUERIES) {
  const perLib = [];
  const timings = [];
  for (const lib of libs) {
    for (let i = 0; i < WARMUP; i++) filterLibrary(lib, spec.q);
    const samples = [];
    let hits = [];
    for (let i = 0; i < RUNS; i++) {
      const t0 = performance.now();
      hits = filterLibrary(lib, spec.q);
      samples.push(performance.now() - t0);
    }
    timings.push(...samples);
    const truth = signatureTruth(lib, spec.q);
    const missed = truth.filter((n) => !hits.includes(n));
    perLib.push({ lib: lib.id, results: hits.length, signatureTruth: truth.length, signatureMissed: missed.length });
    if (spec.expectApi && lib.id === 'fastgeo') {
      perLib[perLib.length - 1].expectApiFound = hits.includes(spec.expectApi);
      perLib[perLib.length - 1].expectApiInSignatureTruth = truth.includes(spec.expectApi);
    }
  }
  timings.sort((a, b) => a - b);
  result.queries.push({
    ...spec,
    medianMs: +percentile(timings, 50).toFixed(3),
    p95Ms: +percentile(timings, 95).toFixed(3),
    maxMs: +timings[timings.length - 1].toFixed(3),
    totalResults: perLib.reduce((a, b) => a + b.results, 0),
    totalSignatureTruth: perLib.reduce((a, b) => a + b.signatureTruth, 0),
    totalSignatureMissed: perLib.reduce((a, b) => a + b.signatureMissed, 0),
    perLib,
  });
}

const outIdx = process.argv.indexOf('--out');
const json = JSON.stringify(result, null, 2);
if (outIdx > -1) fs.writeFileSync(process.argv[outIdx + 1], json);
console.log(json);
