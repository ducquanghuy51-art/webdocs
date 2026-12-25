// Nghiệm thu trình duyệt trên bản build: route của 12 gói, trạng thái preview, thao tác, axe-core và đo tải route.
// Cần `vite build` trước. Tùy chọn: --json=<file>.
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { preview } from 'vite';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const jsonPath = process.argv.find((arg) => arg.startsWith('--json='))?.slice(7);
const axeSource = createRequire(import.meta.url).resolve('axe-core/axe.min.js');

/** Mỗi gói: route đồ họa, route dữ liệu; gói có route đồ họa trả SVG/Canvas thì thêm một route builder SceneIR. */
const ROUTES = {
  fastgeo: ['renderSvg', 'computeArea', 'buildScene'],
  fastcalc: ['renderSvg', 'computeDerivative', 'buildScene'],
  fastgraph: ['renderSvg', 'dijkstra', 'buildScene'],
  faststats: ['renderSvg', 'statMean', 'buildScene'],
  fastmechanicdynamics: ['buildProjectileScene', 'solveProjectileMotion'],
  fastthermodynamics: ['buildPistonScene', 'solveIdealGas'],
  fastelectromagnetics: ['buildElectricFieldScene', 'solveRlcSeries'],
  fastnuclearquantum: ['buildBohrEnergyScene', 'computeDeBroglie', 'buildRadioactiveDecayScene'],
  fastgeneralchemistry: ['buildGalvaniCellScene', 'computeAqueousPh'],
  fastinorganicchemistry: ['renderCanvas', 'toCsv', 'buildCrystalLatticeScene'],
  fastorganicchemistry: ['buildMechanismScene', 'toCsv'],
  fastappliedchemistry: ['buildEsterApparatusScene', 'toCsv'],
};

const manifest = JSON.parse(
  fs.readFileSync(path.join(root, 'src/data/libraries/manifest.ts'), 'utf8').split('readonly LibraryManifestEntry[] = ')[1].replace(/;\s*$/, '')
);

const server = await preview({ root, preview: { port: 0, host: '127.0.0.1' }, logLevel: 'silent' });
const base = server.resolvedUrls.local[0];
const browser = await chromium.launch();
const auditPage = async (page, route, scheme, width) => {
  await page.addScriptTag({ path: axeSource });
  const result = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }));
  report.accessibility.push({ route, scheme, width, violations: result.violations.map((v) => v.id) });
  check(result.violations.length === 0, `axe ${scheme} ${width} ${route}: ${result.violations.map((v) => v.id).join(', ')}`);
};
const report = { browser: browser.version(), routes: [], counts: [], states: [], interactions: [], accessibility: [], performance: [], failures: [] };
const check = (ok, label) => {
  if (!ok) report.failures.push(label);
};

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  const page = await context.newPage();
  page.on('console', (message) => message.type() === 'error' && report.failures.push(`console: ${message.text()}`));
  page.on('pageerror', (error) => report.failures.push(`pageerror: ${error.message}`));

  const status = () => page.locator('[role=status]').filter({ hasText: /Hoàn tất|Có lỗi/ }).first();
  const open = async (pkg, name) => {
    await page.goto(`${base}#/${pkg}`);
    await page.reload();
    await page.getByLabel('Tìm API theo tên, mô tả, chữ ký, tham số hoặc kiểu').first().fill(name);
    await page
      .getByRole('navigation', { name: 'Danh mục API' })
      .first()
      .getByRole('button', { name: new RegExp(`^${name}(\\s|$|/|TYPE|SVG|IR|TBL)`) })
      .first()
      .click();
    await page.getByRole('heading', { level: 1, name, exact: true }).waitFor();
    await status().waitFor();
  };

  for (const [pkg, names] of Object.entries(ROUTES)) {
    for (const name of names) {
      const row = { package: pkg, symbol: name, status: '', canvasPixels: null, badge: null, sceneIr: null, overflow390: null };
      report.routes.push(row);
      try {
        await open(pkg, name);
        await auditPage(page, `#/${pkg}/${name}`, 'light', 1440);
        row.status = (await status().innerText()).replace(/\s+/g, ' ');
        check(row.status.startsWith('Hoàn tất'), `${pkg}/${name}: ${row.status}`);
        // Nhãn import phải đúng đường dẫn mà snippet dùng (R110-06).
        const main = await page.locator('main').innerText();
        row.badge = main.match(new RegExp(`import (${pkg}(?:/[a-z]+)?)\\b(?!['"])`))?.[1] ?? null;
        check(row.badge !== null && main.includes(`from '${row.badge}'`), `${pkg}/${name}: nhãn import '${row.badge}' không khớp snippet`);
        await page.setViewportSize({ width: 390, height: 844 });
        await page.waitForTimeout(200);
        row.overflow390 = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        check(row.overflow390 <= 0, `${pkg}/${name}: tràn ngang ${row.overflow390}px ở 390px`);
        await page.setViewportSize({ width: 1440, height: 900 });
        const irTab = page.getByRole('tab', { name: 'SceneIR', exact: true });
        if (await irTab.count()) {
          await irTab.click();
          const json = JSON.parse(await page.getByRole('region', { name: 'Dữ liệu kết quả' }).innerText());
          row.sceneIr = `${json.kind}@${json.schemaVersion}:${json.packageId}`;
          check(row.sceneIr === `scene-ir@1:${pkg}`, `${pkg}/${name}: SceneIR ${row.sceneIr}`);
        }
        const tab = page.getByRole('tab', { name: 'Canvas', exact: true });
        if (await tab.count()) {
          await tab.click();
          await page.waitForTimeout(700);
          row.canvasPixels = await page.evaluate(() => {
            const canvas = document.querySelector('canvas[role=img]');
            if (!canvas) return 0;
            const { data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
            let count = 0;
            for (let i = 3; i < data.length; i += 4) if (data[i]) count += 1;
            return count;
          });
          check(row.canvasPixels > 0, `${pkg}/${name}: canvas rỗng`);
        }
      } catch (error) {
        report.failures.push(`${pkg}/${name}: ${error.message.split('\n')[0]}`);
      }
    }
  }

  // Số đếm ở bộ chọn phải đúng cả khi catalog chưa nạp lẫn sau khi nạp (R110-07).
  const optionCounts = () =>
    page.locator('#jsatlas-library-picker').first().evaluate((select) =>
      Object.fromEntries([...select.options].map((o) => [o.value, Number(o.textContent.match(/(\d+) API runtime/)?.[1])]))
    );
  await page.goto(base);
  await page.reload();
  await page.locator('main h1').waitFor();
  const initialCounts = await optionCounts();
  for (const entry of manifest) {
    await page.locator('#jsatlas-library-picker').first().selectOption(entry.id);
    await page.getByText(new RegExp(`[1-9]\\d* nhóm · ${entry.runtimeApiCount}`)).first().waitFor({ timeout: 10000 }).catch(() => {});
    const loaded = (await optionCounts())[entry.id];
    const onPage = await page.getByText(new RegExp(`[1-9]\\d* nhóm · ${entry.runtimeApiCount}`)).count();
    report.counts.push({ package: entry.id, manifest: entry.runtimeApiCount, beforeLoad: initialCounts[entry.id], afterLoad: loaded, onPage: onPage > 0 });
    check(initialCounts[entry.id] === entry.runtimeApiCount && loaded === entry.runtimeApiCount && onPage > 0, `${entry.id}: số đếm lệch`);
  }
  check(manifest.length === 12 && Object.keys(initialCounts).length === 12, 'bộ chọn không đủ 12 gói');

  // Trạng thái lỗi và không-có-preview.
  const state = (name, ok) => {
    report.states.push({ name, ok });
    check(ok, `trạng thái: ${name}`);
  };
  const tabNames = () => page.getByRole('tab').allInnerTexts();
  await open('fastgeo', 'buildScene');
  await page.getByRole('button', { name: 'Chỉnh sửa' }).click();
  const run = async (code, expected) => {
    await page.locator('textarea').first().fill(code);
    await page.getByRole('button', { name: 'Chạy lại' }).click();
    await page.getByRole('status').filter({ hasText: expected }).first().waitFor({ timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(300);
    return (await status().innerText().catch(() => '')) + ' ' + (await page.locator('main').innerText());
  };
  const legacy = await run("return { kind: 'scene', layers: [], theme: 'x' };", 'Có lỗi');
  state('SceneIR dạng cũ báo lỗi có mã', legacy.includes('[INVALID_SCENE]') && !(await tabNames()).includes('SVG'));
  const foreign = await run("import { createSceneBuilder } from 'fastcalc/ir';\nreturn createSceneBuilder().build();", 'Có lỗi');
  state('SceneIR sai gói báo lỗi', foreign.includes('[PACKAGE_ID_MISMATCH]'));
  await run("import { buildScene } from 'fastgeo/ir';\nreturn { exported: typeof buildScene };", 'Hoàn tất');
  const tabs = await tabNames();
  state('dữ liệu thuần không có preview hình', !tabs.some((t) => ['SVG', 'Canvas', 'SceneIR'].includes(t)) && tabs.includes('Data / JSON'));
  await page.goto(`${base}#/fastgeo`);
  await page.reload();
  await page.getByLabel('Tìm API theo tên, mô tả, chữ ký, tham số hoặc kiểu').first().fill('SceneIR');
  await page.getByRole('navigation', { name: 'Danh mục API' }).first().getByRole('button', { name: /^SceneIR(\s|$|TYPE)/ }).first().click();
  await page.getByRole('heading', { level: 1, name: 'SceneIR', exact: true }).waitFor();
  state('kiểu tĩnh không có runner', (await page.getByText('không có giá trị thực thi runtime').count()) > 0 && (await page.getByRole('tab').count()) === 0);

  const interaction = (name, ok) => {
    report.interactions.push({ name, ok });
    check(ok, `thao tác: ${name}`);
  };
  await open('fastgeo', 'buildScene');
  const svgTab = page.getByRole('tab', { name: 'SVG', exact: true });
  await svgTab.click();
  const svg = () => page.locator('[role=tabpanel] svg').filter({ has: page.locator('g, rect') }).last().evaluate((node) => node.outerHTML);
  const before = await svg();
  await page.getByLabel('Chọn Theme render').selectOption('cinema-dark');
  await page.waitForTimeout(1500);
  interaction('đổi theme làm SVG đổi', before !== (await svg()));
  await svgTab.focus();
  await page.keyboard.press('ArrowRight');
  interaction('phím mũi tên chuyển tab', await page.evaluate(() => document.activeElement.textContent === 'Canvas'));
  await page.getByRole('button', { name: 'Phóng to SVG' }).click();
  const opened = await page.getByRole('dialog').count();
  await page.keyboard.press('Escape');
  interaction('fullscreen đóng bằng Escape', opened === 1 && (await page.getByRole('dialog').count()) === 0);
  for (const extension of ['.svg', '.png']) {
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: extension, exact: true }).click()]);
    interaction(`tải ${extension}`, download.suggestedFilename().endsWith(extension));
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(400);
  interaction('390px không tràn ngang', (await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)) <= 0);
  await context.close();

  for (const scheme of ['light', 'dark']) {
    for (const [width, height] of [[1440, 900], [390, 844]]) {
      const audit = await browser.newPage({ viewport: { width, height }, colorScheme: scheme });
      for (const route of ['', '#/ecosystem', '#/fastgeo/buildScene', '#/fastmechanicdynamics/buildProjectileScene', '#/fastgraph', '#/fastgeo/examples', '#/faststats/statMean']) {
        await audit.goto(base + route);
        await audit.reload();
        await audit.waitForTimeout(2200);
        const toggle = audit.getByRole('button', { name: 'Chuyển sang giao diện tối' });
        if (scheme === 'dark' && (await toggle.count())) {
          await toggle.click();
          await audit.waitForTimeout(400);
        }
        await auditPage(audit, route || '/', scheme, width);
      }
      await audit.close();
    }
  }

  const median = (values) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)];
  const measure = async (name, url, act, ready) => {
    const samples = [];
    for (let i = 0; i < 5; i += 1) {
      const fresh = await browser.newContext();
      const tab = await fresh.newPage();
      if (act) {
        await tab.goto(base + url);
        await tab.locator('main h1').waitFor();
        await tab.waitForLoadState('networkidle');
        await tab.evaluate(() => performance.clearResourceTimings());
      }
      const start = Date.now();
      if (act) await act(tab);
      else await tab.goto(base + url);
      await ready(tab);
      const ms = Date.now() - start;
      await tab.waitForLoadState('networkidle');
      await tab.waitForTimeout(150);
      const totals = await tab.evaluate(() =>
        performance
          .getEntriesByType('resource')
          .filter((entry) => /\.(js|css)$/.test(entry.name))
          .reduce((sum, entry) => ({ requests: sum.requests + 1, wire: sum.wire + entry.encodedBodySize, raw: sum.raw + entry.decodedBodySize }), { requests: 0, wire: 0, raw: 0 })
      );
      samples.push({ ms, ...totals });
      await fresh.close();
    }
    report.performance.push({
      name,
      requests: median(samples.map((s) => s.requests)),
      wireKiB: +(median(samples.map((s) => s.wire)) / 1024).toFixed(1),
      rawKiB: +(median(samples.map((s) => s.raw)) / 1024).toFixed(1),
      ms: median(samples.map((s) => s.ms)),
    });
  };
  const loaded = (count) => (tab) => tab.getByText(new RegExp(`[1-9]\\d* nhóm · ${count}`)).first().waitFor();
  const choose = (id) => (tab) => tab.locator('#jsatlas-library-picker').first().selectOption(id);
  await measure('route / (fastgeo)', '', null, loaded(160));
  await measure('route #/fastcalc', '#/fastcalc', null, loaded(175));
  await measure('chuyển fastgeo → fastcalc', '', choose('fastcalc'), loaded(175));
  await measure('chuyển fastgeo → fastgraph', '', choose('fastgraph'), loaded(94));
} finally {
  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}

check(new Set(report.routes.filter((r) => r.sceneIr).map((r) => r.package)).size === 12, 'SceneIR chưa được quan sát ở đủ 12 gói');

if (jsonPath) fs.writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
console.log(`Route: ${report.routes.filter((r) => r.status.startsWith('Hoàn tất')).length}/${report.routes.length}`);
console.log(`Số đếm: ${report.counts.filter((c) => c.onPage && c.beforeLoad === c.manifest && c.afterLoad === c.manifest).length}/${report.counts.length}`);
console.log(`Trạng thái: ${report.states.filter((i) => i.ok).length}/${report.states.length}`);
console.log(`SceneIR quan sát: ${new Set(report.routes.filter((r) => r.sceneIr).map((r) => r.package)).size}/12 gói`);
console.log(`Thao tác: ${report.interactions.filter((i) => i.ok).length}/${report.interactions.length}`);
console.log(`axe-core: ${report.accessibility.filter((a) => a.violations.length === 0).length}/${report.accessibility.length} trang không vi phạm`);
for (const row of report.performance) console.log(`  ${row.name}: ${row.requests} request · ${row.wireKiB} KiB truyền · ${row.rawKiB} KiB giải nén · ${row.ms} ms`);
if (report.failures.length > 0) {
  console.error(`\n[FAIL]\n${report.failures.map((f) => `  - ${f}`).join('\n')}`);
  process.exit(1);
}
console.log('[PASS] browser acceptance');
