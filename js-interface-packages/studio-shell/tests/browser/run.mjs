/**
 * Kiểm tra khung trong Chromium: axe WCAG 2.1 A và AA, tràn ngang, giống nhau giữa ba studio,
 * bàn phím và trạng thái lỗi. Cần Playwright: `npm run test:browser`.
 */
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { AXE_PATH, buildPage } from './page.mjs';

let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.error('Thiếu Playwright: chưa kiểm tra được gì. Cài playwright hoặc đặt NODE_PATH trỏ tới nơi đã cài.');
  process.exit(1);
}
if (!existsSync(AXE_PATH)) {
  console.error(`Thiếu axe-core tại ${AXE_PATH}: chạy npm run cloud:setup trước.`);
  process.exit(1);
}

const SCREENS = ['overview', 'domains', 'list', 'stage', 'template', 'examples', 'example', 'lab', 'compiler', 'not-found', 'loading', 'crash'];
const STUDIOS = ['remotion', 'slidekit', 'mdxbook'];
const axe = readFileSync(AXE_PATH, 'utf8');
const dir = mkdtempSync(path.join(os.tmpdir(), 'studio-shell-'));
const file = path.join(dir, 'index.html');
writeFileSync(file, await buildPage());

const browser = await chromium.launch();
const failures = [];
let passed = 0;

async function check(name, run) {
  try {
    await run();
    passed += 1;
  } catch (error) {
    failures.push(name);
    console.error(`HỎNG  ${name}\n      ${String(error.message).slice(0, 900).replace(/\n/g, '\n      ')}`);
  }
}

async function open({ width = 1440, height = 900, ...query }, options = {}) {
  const page = await browser.newPage({ viewport: { width, height }, ...options });
  await page.goto(`${pathToFileURL(file)}?${new URLSearchParams(query)}`);
  await page.waitForSelector('.ws-shell');
  return page;
}

async function axeProblems(page) {
  await page.evaluate(axe);
  return page.evaluate(async () => {
    const result = await window.axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] });
    return result.violations.flatMap((rule) => rule.nodes.map((node) => `${rule.id}: ${node.target.join(' ')}`));
  });
}

/** Phần tử bị đẩy khỏi mép phải mà không nằm trong vùng cuộn ngang nào. */
const cutOff = (page) =>
  page.evaluate(() => {
    const scrollsX = (node) => {
      for (let el = node.parentElement; el; el = el.parentElement) {
        if (/auto|scroll/.test(getComputedStyle(el).overflowX) && el.scrollWidth > el.clientWidth) return true;
      }
      return false;
    };
    const cut = [...document.querySelectorAll('.ws-shell *')]
      .filter((node) => node.getClientRects().length > 0 && node.getBoundingClientRect().right > innerWidth + 1 && !scrollsX(node))
      .map((node) => String(node.getAttribute('class') ?? node.tagName));
    const stage = document.querySelector('.ws-stage-scroll');
    if (stage.scrollWidth > stage.clientWidth) cut.push(`sân khấu rộng ${stage.scrollWidth} trên ${stage.clientWidth}`);
    if (document.documentElement.scrollWidth > innerWidth) cut.push('trang cuộn ngang');
    return cut;
  });

for (const width of [1440, 390]) {
  for (const dark of ['0', '1']) {
    for (const screen of SCREENS) {
      for (const inspector of ['domains', 'template'].includes(screen) ? ['0', '1'] : ['0']) {
        await check(`axe ${width} ${dark === '1' ? 'tối' : 'sáng'} ${screen}${inspector === '1' ? ' + bảng thông tin' : ''}`, async () => {
          const page = await open({ width, dark, screen, inspector });
          assert.deepEqual(await axeProblems(page), []);
          await page.close();
        });
      }
    }
  }
}

for (const width of [320, 390, 600, 768, 900, 1024, 1100, 1280, 1440]) {
  await check(`không tràn ở ${width}px`, async () => {
    const problems = [];
    for (const screen of SCREENS) {
      for (const studio of screen === 'domains' ? STUDIOS : ['mdxbook']) {
        const page = await open({ width, screen, studio, inspector: screen === 'template' ? '1' : '0' });
        problems.push(...(await cutOff(page)).map((name) => `${studio}/${screen}: ${name}`));
        await page.close();
      }
    }
    assert.deepEqual(problems, []);
  });
}

await check('ba studio có khung trùng khít ở mọi vùng', async () => {
  for (const width of [1440, 390]) {
    for (const screen of ['overview', 'domains', 'template']) {
      const seen = [];
      for (const studio of STUDIOS) {
        const page = await open({ width, screen, studio, inspector: '1' });
        seen.push(
          await page.evaluate(() =>
            [...document.querySelectorAll('[data-studio-region], [data-item-group="nav"], [data-item-group="filter"], [data-studio-control]')]
              .filter((node) => node.getClientRects().length > 0 && node.dataset.studioControl !== 'viewport' && !(innerWidth > 768 && node.dataset.studioControl === 'theme'))
              .map((node) => {
                const box = node.getBoundingClientRect();
                return [node.dataset.studioRegion ?? node.dataset.itemId ?? node.dataset.studioControl, ...[box.x, box.y, box.width, box.height].map(Math.round)].join(' ');
              }),
          ),
        );
        await page.close();
      }
      assert.ok(seen[0].length > 5);
      assert.deepEqual(seen[1], seen[0], `${width} ${screen}`);
      assert.deepEqual(seen[2], seen[0], `${width} ${screen}`);
    }
  }
});

await check('mọi điểm dừng của phím Tab đều thấy được focus', async () => {
  for (const screen of ['domains', 'template', 'example']) {
    const page = await open({ screen, inspector: '1' });
    const bad = [];
    for (let step = 0; step < 90; step += 1) {
      await page.keyboard.press('Tab');
      const state = await page.evaluate(() => {
        const node = document.activeElement;
        if (!node || node === document.body) return null;
        const outlined = (element, pseudo) => {
          const style = getComputedStyle(element, pseudo);
          return style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2;
        };
        return {
          name: node.getAttribute('class') ?? node.tagName,
          visible: outlined(node) || outlined(node, '::after') || (node.tagName === 'INPUT' && outlined(node.parentElement)),
          inert: Boolean(node.closest('[inert]')),
        };
      });
      if (!state) break;
      if (!state.visible || state.inert) bad.push(state.name);
    }
    assert.deepEqual([...new Set(bad)], [], screen);
    await page.close();
  }
});

await check('tìm nhanh: Ctrl+K, gõ không dấu, mũi tên, Enter, Esc trả focus', async () => {
  const page = await open({ screen: 'overview' });
  await page.focus('[data-studio-control="search"]');
  await page.keyboard.press('Control+k');
  await page.keyboard.type('bang bien thien');
  const options = page.locator('[role="option"]');
  assert.ok((await options.count()) > 1);
  await page.keyboard.press('ArrowDown');
  assert.equal(await options.nth(1).getAttribute('aria-selected'), 'true');
  assert.equal(await page.getAttribute('[role="combobox"]', 'aria-activedescendant'), await options.nth(1).getAttribute('id'));
  assert.deepEqual(await axeProblems(page), []);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[role="dialog"]').count(), 0);
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.studioControl), 'search');
  await page.keyboard.press('Control+k');
  await page.keyboard.type('mach dien');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('[data-studio-workbench="stage"] h1').innerText(), 'Mạch điện một chiều');
  await page.close();
});

await check('thanh bên: mũi tên qua lại, mở nhóm, chọn mẫu giữ nguyên theme', async () => {
  const page = await open({ screen: 'overview' });
  await page.focus('[data-item-group="nav"][data-item-id="overview"]');
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.itemId), 'examples');
  const group = page.locator('.ws-sidebar button[aria-expanded="false"]').first();
  await group.click();
  await page.locator('.ws-sidebar .ws-nav-nested:visible').first().click();
  assert.equal(await page.locator('[data-template-workbench]').count(), 1);
  assert.equal(await page.locator('.ws-themes [aria-pressed="true"]').getAttribute('data-item-id'), 'modern');
  await page.close();
});

await check('thẻ trong bảng thông tin đổi bằng mũi tên', async () => {
  const page = await open({ screen: 'template', inspector: '1' });
  await page.locator('.ws-inspector [role="tab"][aria-selected="true"]').focus();
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), 'Cú pháp');
  await page.close();
});

await check('màn hẹp: ngăn kéo giữ Tab bên trong, Esc đóng, chọn mục thì tự đóng', async () => {
  const page = await open({ width: 390, height: 844, screen: 'overview' });
  await page.click('[data-studio-control="menu"]');
  assert.deepEqual(await axeProblems(page), []);
  for (let step = 0; step < 40; step += 1) await page.keyboard.press('Tab');
  assert.ok(await page.evaluate(() => Boolean(document.activeElement?.closest('.ws-drawer'))));
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.ws-drawer').count(), 0);
  assert.equal(await page.evaluate(() => document.activeElement?.dataset.studioControl), 'menu');
  await page.click('[data-studio-control="menu"]');
  await page.click('.ws-drawer [data-item-id="domains"]');
  assert.equal(await page.locator('.ws-drawer').count(), 0);
  assert.equal(await page.locator('.ws-breadcrumb li:last-child').innerText(), 'Hình chuyên ngành');
  await page.close();
});

await check('màn hẹp: nút chính đủ rộng cho ngón tay, Esc đóng bảng thông tin', async () => {
  const page = await open({ width: 390, height: 844, screen: 'template', inspector: '1' });
  const small = await page.evaluate(() =>
    [...document.querySelectorAll('.ws-icon-btn, .ws-btn-outline, .ws-seg-btn, .ws-tab')]
      .filter((node) => node.getClientRects().length > 0 && node.getBoundingClientRect().height < 36)
      .map((node) => node.className),
  );
  assert.deepEqual(small, []);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.ws-inspector').count(), 0);
  await page.close();
});

await check('mục hỏng báo lý do tại chỗ, thử lại được, khung vẫn chạy', async () => {
  const page = await open({ screen: 'crash' });
  assert.match(await page.locator('[data-studio-state="error"]').innerText(), /Không đọc được dữ liệu mẫu/);
  assert.equal(await page.locator('[data-studio-region="sidebar"]').count(), 1);
  await page.evaluate(() => window.healFixture());
  await page.click('text=Thử lại');
  assert.equal(await page.locator('text=Đã mở lại').count(), 1);
  await page.close();

  const cards = await open({ screen: 'domains' });
  assert.equal(await cards.locator('[data-studio-state="error"]').count(), 1);
  assert.equal(await cards.locator('.ws-workbench-card').count(), 15);
  await cards.close();
});

await check('lọc không ra kết quả thì báo rỗng', async () => {
  const page = await open({ screen: 'domains' });
  await page.fill('.ws-filter-tools input', 'zzz');
  assert.equal(await page.locator('[data-studio-state="empty"]').count(), 1);
  await page.close();
});

await check('giảm chuyển động: không còn hoạt ảnh nào chạy', async () => {
  const page = await open({ screen: 'loading' }, { reducedMotion: 'reduce' });
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await page.close();
  const normal = await open({ screen: 'loading' });
  assert.equal(await normal.evaluate(() => document.getAnimations().length), 1);
  await normal.close();
});

await browser.close();
rmSync(dir, { recursive: true, force: true });
console.log(`${passed} đạt, ${failures.length} hỏng`);
process.exit(failures.length > 0 ? 1 : 0);
