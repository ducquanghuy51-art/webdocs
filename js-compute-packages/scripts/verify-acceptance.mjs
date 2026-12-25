// Đối chiếu bằng chứng cho R110-01…R110-11 (plan-081). Chạy sau các gate khác trong verify:gates.
// Đọc artifacts/*, ghi artifacts/acceptance.json, fail khi một dòng thiếu bằng chứng hoặc có mục bị bỏ qua.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadCatalog, publicItems } from '../JSAtlas/scripts/lib/check-catalog.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'artifacts');
const read = (...parts) => fs.readFileSync(path.join(root, ...parts), 'utf8');
const gates = JSON.parse(read('artifacts/gates.json')).gates;
const examples = JSON.parse(read('artifacts/examples.json'));
const browser = fs.existsSync(path.join(out, 'browser.json')) ? JSON.parse(read('artifacts/browser.json')) : null;
const log = (name) => read('artifacts', `${name}.log`);
const packages = Object.keys(examples.packages);
const catalogs = Object.fromEntries(packages.map((id) => [id, publicItems(loadCatalog(path.join(root, 'JSAtlas/src/data/libraries'), id))]));
const manifest = JSON.parse(read('JSAtlas/src/data/libraries/manifest.ts').split('readonly LibraryManifestEntry[] = ')[1].replace(/;\s*$/, ''));

const rows = [];
/** Mỗi phép kiểm trả chuỗi bằng chứng; ném lỗi nghĩa là chưa đạt. */
async function row(id, title, evidence, check) {
  try {
    rows.push({ id, title, status: 'pass', detail: await check(), evidence });
  } catch (error) {
    rows.push({ id, title, status: 'fail', detail: error.message, evidence });
  }
}
const need = (condition, message) => {
  if (!condition) throw new Error(message);
};
const passed = (...names) => {
  for (const name of names) need(gates.some((g) => g.name === name && g.exitCode === 0), `gate ${name} chưa đạt`);
};
const needBrowser = () => {
  passed('browser');
  need(browser && browser.failures.length === 0, 'thiếu báo cáo trình duyệt');
  return browser;
};

await row('R110-01', 'Một envelope SceneIR, không còn shape cũ', ['sceneir.log'], () => {
  passed('sceneir');
  need(packages.length === 12 && log('sceneir').includes('SceneIR contract 12/12'), 'chưa đủ 12 gói');
  return '12/12 gói; dạng cũ của rev-110 bị từ chối ở cả SVG và Canvas';
});

await row('R110-02', 'SVG/Canvas cùng hợp đồng', ['sceneir.log', 'examples.json'], () => {
  passed('sceneir', 'examples');
  for (const id of packages) need(examples.crossMedium[id] > 0, `${id}: thiếu render chéo`);
  return `12/12 gói; ${Object.values(examples.crossMedium).reduce((a, b) => a + b, 0)} scene render cả hai môi trường`;
});

await row('R110-03', 'Ví dụ đồ họa gọi API thật', ['examples.json', 'contract-fixtures.log'], () => {
  passed('examples', 'contract-fixtures');
  for (const id of packages) need(examples.packages[id].checks['export-smoke'].total === 0, `${id}: còn export smoke`);
  return '0 ví dụ export-smoke';
});

await row('R110-04', 'Verifier phủ 12 gói × mọi output kind', ['examples.json', 'contract-fixtures.log'], () => {
  passed('examples', 'contract-fixtures');
  let total = 0;
  for (const id of packages) {
    const { coverage, byKind, checks } = examples.packages[id];
    need(coverage.declared === coverage.catalog && coverage.missing.length === 0, `${id}: thiếu coverage`);
    for (const [kind, count] of Object.entries(byKind)) need(count.pass === count.total && !count.fail && !count.skipped, `${id}/${kind}: fail hoặc skip`);
    for (const [name, count] of Object.entries(checks)) need(!count.fail && !count.skipped, `${id}/${name}: fail hoặc skip`);
    total += coverage.catalog;
  }
  need(examples.libraryExamples.fail === 0 && examples.libraryExamples.skipped === 0, 'ví dụ thư viện fail/skip');
  return `${total}/${total} API runtime, 0 skip; ${examples.libraryExamples.pass} biến thể ví dụ thư viện`;
});

await row('R110-05', 'Không còn typeName unknown', ['examples.json'], () => {
  const unknown = packages.flatMap((id) =>
    catalogs[id].filter((i) => [i.outputContract?.typeName, i.outputContract?.returnType, i.outputContract?.kind].includes('unknown')).map((i) => `${id}/${i.name}`)
  );
  need(unknown.length === 0, `unknown: ${unknown.slice(0, 5).join(', ')}`);
  return `0/${packages.reduce((sum, id) => sum + catalogs[id].length, 0)} mục catalog`;
});

await row('R110-06', 'Nhãn import khớp subpath', ['examples.json', 'browser.json'], () => {
  passed('examples');
  const core = packages.flatMap((id) => catalogs[id].filter((i) => i.importSource === 'core' || 'entryPointRole' in i));
  need(core.length === 0, `${core.length} mục còn vai trò core`);
  const badges = new Set(needBrowser().routes.map((r) => r.badge?.split('/')[1] ?? 'package'));
  for (const kind of ['package', 'ir', 'svg', 'canvas']) need(badges.has(kind), `trình duyệt chưa quan sát nhãn ${kind}`);
  return `nhãn đã quan sát: ${[...badges].sort().join(', ')}`;
});

await row('R110-07', 'Số đếm ở bộ chọn đúng', ['browser.json'], () => {
  const { counts } = needBrowser();
  need(counts.length === 12 && counts.every((c) => c.onPage && c.beforeLoad === c.manifest && c.afterLoad === c.manifest), 'số đếm lệch');
  return '12/12 gói, trước và sau khi nạp';
});

await row('R110-08', 'Thứ tự theo guide-006', ['catalog-order.log'], () => {
  passed('catalog-order', 'sync');
  return 'kiểm tra thứ tự đạt; fixture âm chạy khi nạp guide-006-order.mjs';
});

await row('R110-09', 'Manifest API 12/12, không cũ', ['api-surface.log'], () => {
  passed('api-surface', 'structure');
  const file = path.join(root, 'fastgeo/docs/reference/api-surface.json');
  const original = fs.readFileSync(file);
  const check = () => spawnSync(process.execPath, ['scripts/api-surface.mjs', '--check'], { cwd: root, encoding: 'utf8' }).status;
  try {
    fs.writeFileSync(file, '{}\n');
    need(check() !== 0, 'manifest cũ không bị bắt');
    fs.rmSync(file);
    need(check() !== 0, 'manifest thiếu không bị bắt');
  } finally {
    fs.writeFileSync(file, original);
  }
  for (const id of packages) need(fs.existsSync(path.join(root, id, 'docs/reference/api-surface.json')), `${id}: thiếu manifest`);
  return '12/12; fixture manifest cũ và thiếu đều bị chặn';
});

await row('R110-10', 'Test chạy thật bằng toolchain của workspace', ['test.log', 'runner-smoke.log'], () => {
  passed('test', 'runner-smoke');
  const text = log('test');
  const counts = (label) => [...text.matchAll(new RegExp(`^(?:#|ℹ) ${label} (\\d+)$`, 'gm'))].map((m) => Number(m[1]));
  need(counts('pass').length === 12, `chỉ ${counts('pass').length}/12 suite báo kết quả`);
  need([...counts('fail'), ...counts('skipped'), ...counts('todo')].every((n) => n === 0), 'có test fail/skip/todo');
  need(!text.includes('js-interface-packages'), 'runner trỏ sang dự án khác');
  return `12 suite, ${counts('pass').reduce((a, b) => a + b, 0)} test đạt, 0 skip`;
});

await row('R110-11', 'Bundle trong ngân sách', ['atlas-build-and-budget.log', 'browser.json'], () => {
  passed('atlas-build-and-budget');
  need(log('atlas-build-and-budget').includes('[PASS] Mọi chunk nằm trong ngân sách.'), 'gate ngân sách không chạy');
  need(needBrowser().performance.length === 4, 'thiếu đo tải route');
  return 'không có ngoại lệ ngân sách';
});

await row('CONTRACT', 'Cùng một phiên bản hợp đồng ở mọi nơi', ['sceneir.log', 'api-surface.log', 'browser.json'], async () => {
  const versions = new Set();
  for (const id of packages) {
    const { version, exports } = JSON.parse(read(id, 'package.json'));
    versions.add(version);
    need(JSON.parse(read(id, 'docs/reference/api-surface.json')).version === version, `${id}: api-surface lệch phiên bản`);
    need(manifest.find((m) => m.id === id)?.version === version, `${id}: catalog lệch phiên bản`);
    const runtime = await import(pathToFileURL(path.join(root, id, exports['.'].import)).href);
    need(!('VERSION' in runtime) || runtime.VERSION === version, `${id}: hằng VERSION là ${runtime.VERSION}`);
  }
  need(versions.size === 1, `nhiều phiên bản: ${[...versions]}`);
  for (const route of needBrowser().routes) need(!route.sceneIr || route.sceneIr === `scene-ir@1:${route.package}`, `${route.package}: SceneIR lệch`);
  const docs = ['docs/guide', ...packages.flatMap((id) => [`${id}/README.md`, `${id}/docs`])];
  const legacy = /kind:\s*['"](?:scene|SceneIR)['"];|includeBackground\s*:|renderCanvas\((?:ctx|ctx2d),/;
  const scan = (target) => {
    const full = path.join(root, target);
    if (!fs.existsSync(full)) return [];
    if (fs.statSync(full).isDirectory()) return fs.readdirSync(full).flatMap((name) => scan(`${target}/${name}`));
    return full.endsWith('.md') && legacy.test(fs.readFileSync(full, 'utf8')) ? [target] : [];
  };
  const stale = docs.flatMap(scan);
  need(stale.length === 0, `tài liệu còn hợp đồng cũ: ${stale.join(', ')}`);
  return `package ${[...versions][0]}, SceneIR schemaVersion 1; guide và README không còn hợp đồng cũ`;
});

fs.writeFileSync(path.join(out, 'acceptance.json'), `${JSON.stringify({ rows }, null, 2)}\n`);
for (const r of rows) console.log(`${r.status === 'pass' ? '[PASS]' : '[FAIL]'} ${r.id} ${r.title}: ${r.detail}`);
if (rows.some((r) => r.status !== 'pass')) process.exit(1);
