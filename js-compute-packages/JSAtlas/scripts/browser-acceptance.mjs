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

/** Mỗi gói: một route đồ họa và một route dữ liệu. */
const ROUTES = {
  fastgeo: ['renderSvg', 'computeArea'],
  fastcalc: ['renderSvg', 'computeDerivative'],
  fastgraph: ['renderSvg', 'dijkstra'],
  faststats: ['renderSvg', 'statMean'],
  fastmechanicdynamics: ['buildProjectileScene', 'solveProjectileMotion'],
  fastthermodynamics: ['buildPistonScene', 'solveIdealGas'],
  fastelectromagnetics: ['buildElectricFieldScene', 'solveRlcSeries'],
  fastnuclearquantum: ['buildBohrEnergyScene', 'computeDeBroglie'],
  fastgeneralchemistry: ['buildGalvaniCellScene', 'computeAqueousPh'],
  fastinorganicchemistry: ['renderCanvas', 'toCsv'],
  fastorganicchemistry: ['buildMechanismScene', 'toCsv'],
  fastappliedchemistry: ['buildEsterApparatusScene', 'toCsv'],
};

const server = await preview({ root, preview: { port: 0, host: '127.0.0.1' }, logLevel: 'silent' });
const base = server.resolvedUrls.local[0];
const browser = await chromium.launch();
const report = { browser: browser.version(), routes: [], interactions: [], accessibility: [], performance: [], failures: [] };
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
      const row = { package: pkg, symbol: name, status: '', canvasPixels: null };
      report.routes.push(row);
      try {
        await open(pkg, name);
        row.status = (await status().innerText()).replace(/\s+/g, ' ');
        check(row.status.startsWith('Hoàn tất'), `${pkg}/${name}: ${row.status}`);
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
        await audit.addScriptTag({ path: axeSource });
        const result = await audit.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }));
        report.accessibility.push({ route: route || '/', scheme, width, violations: result.violations.map((v) => v.id) });
        check(result.violations.length === 0, `axe ${scheme} ${width} ${route || '/'}: ${result.violations.map((v) => v.id).join(', ')}`);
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

if (jsonPath) fs.writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
console.log(`Route: ${report.routes.filter((r) => r.status.startsWith('Hoàn tất')).length}/${report.routes.length}`);
console.log(`Thao tác: ${report.interactions.filter((i) => i.ok).length}/${report.interactions.length}`);
console.log(`axe-core: ${report.accessibility.filter((a) => a.violations.length === 0).length}/${report.accessibility.length} trang không vi phạm`);
for (const row of report.performance) console.log(`  ${row.name}: ${row.requests} request · ${row.wireKiB} KiB truyền · ${row.rawKiB} KiB giải nén · ${row.ms} ms`);
if (report.failures.length > 0) {
  console.error(`\n[FAIL]\n${report.failures.map((f) => `  - ${f}`).join('\n')}`);
  process.exit(1);
}
console.log('[PASS] browser acceptance');
