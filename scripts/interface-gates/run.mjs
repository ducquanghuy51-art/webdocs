#!/usr/bin/env node
// Điểm vào duy nhất của bộ đo ba studio. Cách dùng: README.md cùng thư mục.
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { MdxBookAdapter } from './adapters/mdx.mjs';
import { RemotionAdapter } from './adapters/remotion.mjs';
import { SlideKitAdapter } from './adapters/slidekit.mjs';
import { runA11y } from './gates/a11y.mjs';
import { runGeometry } from './gates/geometry.mjs';
import { runMutations } from './gates/mutations.mjs';
import { runOpen } from './gates/open.mjs';
import { runShell } from './gates/shell.mjs';
import { runSource } from './gates/source.mjs';
import { runTheme } from './gates/theme.mjs';
import { launchBrowser } from './lib/browser.mjs';
import { loadCatalog } from './lib/catalog.mjs';
import { compareKnown, mergeFindings, pruneKnown, readKnown, writeKnown, writeReport } from './lib/report.mjs';
import { selected } from './lib/select.mjs';
import { startStudio } from './lib/server.mjs';

const ADAPTERS = { remotion: RemotionAdapter, slidekit: SlideKitAdapter, mdx: MdxBookAdapter };
const GATES = {
  source: { run: runSource, server: false },
  open: { run: runOpen, server: true },
  shell: { run: runShell, server: true, together: true },
  a11y: { run: runA11y, server: true },
  theme: { run: runTheme, server: true },
  geometry: { run: runGeometry, server: true },
  mutations: { run: runMutations, server: false, together: true },
};

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    studio: { type: 'string', multiple: true },
    mode: { type: 'string', default: 'dev' },
    only: { type: 'string' },
    jobs: { type: 'string', default: '4' },
    root: { type: 'string', default: path.resolve(import.meta.dirname, '../..') },
    reports: { type: 'string' },
    'port-base': { type: 'string', default: process.env.INTERFACE_GATES_PORT ?? '5710' },
    'port-span': { type: 'string', default: '20' },
    prune: { type: 'boolean', default: false },
  },
});
const [gate] = positionals;
const ids = values.studio?.length ? values.studio.flatMap((value) => value.split(',')) : Object.keys(ADAPTERS);
const problem = !GATES[gate] ? `Cổng phải là một trong: ${Object.keys(GATES).join(', ')}` : ids.find((id) => !ADAPTERS[id]) ? `Studio phải là một trong: ${Object.keys(ADAPTERS).join(', ')}` : !['dev', 'build'].includes(values.mode) ? '--mode phải là dev hoặc build' : null;
if (problem) {
  console.error(problem);
  process.exit(2);
}

const root = path.resolve(values.root);
const reports = path.resolve(values.reports ?? path.join(root, '.interface-gates'));
const cacheDir = path.join(reports, 'cache');
const knownFile = path.join(import.meta.dirname, 'known-issues.json');
const { run, server, together } = GATES[gate];
const started = Date.now();
const seconds = () => ((Date.now() - started) / 1000).toFixed(0);

const catalog = await loadCatalog(root);
const targets = (together ? Object.keys(ADAPTERS) : ids).map((id) => {
  const adapter = new ADAPTERS[id](catalog);
  return { adapter, studioDir: path.join(root, 'js-interface-packages', adapter.dir) };
});
const portBase = Number(values['port-base']);
const common = { root, catalog, cacheDir, portBase, mode: values.mode, jobs: Number(values.jobs), only: values.only };
const outcomes = [];
let browser;
try {
  if (server) {
    browser = await launchBrowser(root);
    common.browser = browser;
  }
  const serve = async (target) => {
    const started = await startStudio({ studioDir: target.studioDir, mode: values.mode, portBase, portSpan: Number(values['port-span']), cacheDir: path.join(cacheDir, target.adapter.id) });
    return { ...target, ...started };
  };
  if (together) {
    const studios = server ? await Promise.all(targets.map(serve)) : targets;
    outcomes.push({ studio: 'cả ba studio', ...(await run({ ...common, studios })) });
    await Promise.all(studios.map((studio) => studio.stop?.()));
  } else {
    for (const target of targets) {
      const studio = server ? await serve(target) : target;
      outcomes.push({ studio: target.adapter.id, ...(await run({ ...common, ...studio })) });
      await studio.stop?.();
    }
  }
} catch (error) {
  console.error(`✖ Cổng ${gate} không chạy được: ${error.stack ?? error}`);
  process.exitCode = 1;
} finally {
  await browser?.close();
}
if (process.exitCode) process.exit();

const findings = outcomes.flatMap((outcome) => mergeFindings(gate, outcome.findings));
const empty = outcomes.filter((outcome) => !Object.values(outcome.measured).some((count) => count > 0));
// Chạy trên bản sao (--root) thì chỉ báo cáo thô: danh sách lỗi còn mở thuộc về kho này.
const ownTree = root === path.resolve(import.meta.dirname, '../..');
const known = ownTree ? readKnown(knownFile) : [];
const measuredAt = new Set(outcomes.flatMap((outcome) => outcome.contexts.map((at) => `${outcome.studio}|${at}`)));
const covered = (entry, at) =>
  entry.gate === gate &&
  (together || ids.includes(entry.studio)) &&
  measuredAt.has(`${together ? 'cả ba studio' : entry.studio}|${at}`) &&
  selected(values.only, entry.item.replace(/\/nội dung$/, ''));
const { fresh, stale } = compareKnown(findings, known, covered);

for (const outcome of outcomes) {
  const counts = Object.entries(outcome.measured).map(([name, count]) => `${name} ${count}`).join(' · ');
  console.log(`${outcome.studio}: ĐÃ đo ${counts || '0 mục'}`);
  if (outcome.note) console.log(`  ${outcome.note}`);
  for (const result of outcome.results ?? []) console.log(result.caught ? `  ✔ ${result.title}: cổng ${result.gate} báo ${result.caught.check} ở ${result.caught.item} — ${result.caught.detail}` : `  ✖ ${result.title}: ${result.missed}`);
}
const list = (title, entries) => {
  if (!entries.length) return;
  console.log(`\n${title}: ${entries.length}`);
  for (const entry of entries.slice(0, 40)) console.log(`  ${entry.studio} · ${entry.check} · ${entry.item} [${entry.at.join(', ')}]${entry.detail ? ` — ${entry.detail}` : ''}`);
  if (entries.length > 40) console.log(`  … còn ${entries.length - 40} dòng trong báo cáo`);
};
list('✖ LỖI MỚI, chưa có trong known-issues.json', fresh);
if (values.prune && stale.length) {
  writeKnown(knownFile, pruneKnown(known, stale));
  console.log(`\nĐã bỏ ${stale.length} dòng hết lỗi khỏi known-issues.json`);
} else list('✖ ĐÃ HẾT LỖI mà còn trong known-issues.json, chạy lại với --prune để bỏ', stale);

const failed = fresh.length > 0 || (stale.length > 0 && !values.prune) || empty.length > 0;
const file = writeReport(reports, gate, {
  gate,
  mode: values.mode,
  only: values.only ?? null,
  failed,
  seconds: Number(seconds()),
  outcomes: outcomes.map(({ studio, measured, contexts, note, results }) => ({ studio, measured, contexts, note, results })),
  findings,
  fresh,
  stale,
});
for (const outcome of empty) console.log(`\n✖ ${outcome.studio}: đo được 0 mục, tính là lỗi`);
console.log(`\n${failed ? '✖ ĐỎ' : '✔ XANH'} · cổng ${gate} · ${findings.length} lỗi đang có, ${findings.length - fresh.length} đã ghi nhận · ${seconds()} giây · ${path.relative(process.cwd(), file)}`);
process.exit(failed ? 1 : 0);
