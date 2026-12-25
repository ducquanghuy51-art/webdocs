import fs from 'node:fs';
import path from 'node:path';
import { SELECTORS } from '../adapters/shell.mjs';
import { newPage, runPool } from '../lib/browser.mjs';
import { selected } from '../lib/select.mjs';

const AXE = 'js-compute-packages/JSAtlas/node_modules/axe-core/axe.min.js';
const WIDTHS = [1440, 390];

/** Các màn hình đại diện của khung app. */
const SCREENS = {
  overview: (page, adapter) => adapter.navigate(page, 'Tổng quan'),
  examples: (page, adapter) => adapter.openGallery(page),
  'example-detail': async (page, adapter) => {
    await adapter.openGallery(page);
    await page.locator(SELECTORS.exampleCard).first().click();
    await page.locator(SELECTORS.exampleStage).waitFor();
  },
  template: (page, adapter) => adapter.openTemplate(page, 4),
  domains: (page, adapter) => adapter.openSlot(page, 'domain'),
  'domain-stage': async (page, adapter) => {
    await adapter.openSlot(page, 'domain');
    await page.locator(SELECTORS.card).first().click();
  },
  primitives: (page, adapter) => adapter.openSlot(page, 'primitive'),
  layouts: (page, adapter) => adapter.openSlot(page, 'layout'),
  core: (page, adapter) => adapter.openSlot(page, 'core'),
  lab: async (page, adapter) => adapter.navigate(page, (await adapter.list(page, 'lab'))[0].label),
};

/** APP-4: axe WCAG 2 A và AA, khung sáng và tối, bề rộng 1440 và 390. */
export async function runA11y({ adapter, browser, url, root, jobs, only }) {
  const axe = fs.readFileSync(path.join(root, AXE), 'utf8');
  const findings = [];
  const measured = {};
  const tasks = Object.keys(SCREENS).filter((name) => selected(only, `screen:${name}`));

  await runPool(tasks, jobs, async () => {
    const page = await newPage(browser);
    return {
      close: () => page.context().close(),
      async run(name) {
        const item = `screen:${name}`;
        try {
          await page.setViewportSize({ width: 1440, height: 900 });
          await adapter.open(page, url);
          await page.evaluate(axe);
          await SCREENS[name](page, adapter);
          await adapter.settle(page);
          await adapter.freeze(page);
          for (const dark of [false, true]) {
            await page.setViewportSize({ width: 1440, height: 900 });
            await adapter.setShellDark(page, dark);
            for (const width of WIDTHS) {
              await page.setViewportSize({ width, height: 900 });
              await page.waitForTimeout(150);
              const at = `${dark ? 'tối' : 'sáng'}/${width}`;
              for (const { check, inContent, count, detail } of await scan(page)) findings.push({ studio: adapter.id, item: inContent ? `${item}/nội dung` : item, check, at, detail: `${count} phần tử: ${detail}` });
              measured[at] = (measured[at] ?? 0) + 1;
            }
          }
        } catch (error) {
          for (const at of ['sáng/1440', 'sáng/390', 'tối/1440', 'tối/390']) findings.push({ studio: adapter.id, item, check: 'unreachable', at, detail: error.message.split('\n')[0] });
        }
      },
    };
  });
  return { measured, findings, contexts: Object.keys(measured) };

  /** Tách lỗi của khung app khỏi lỗi của nội dung đặt trong sân khấu. */
  function scan(page) {
    return page.evaluate(async (content) => {
      const { violations } = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] });
      const out = [];
      for (const { id, nodes } of violations) {
        const groups = Object.groupBy(nodes, (node) => String(Boolean(document.querySelector(node.target[0])?.closest(content))));
        for (const [inContent, list] of Object.entries(groups)) {
          out.push({ check: id, inContent: inContent === 'true', count: list.length, detail: `${list[0].target.join(' ').slice(0, 90)} — ${(list[0].any[0]?.message ?? '').slice(0, 110)}` });
        }
      }
      return out;
    }, `${SELECTORS.stage}, ${SELECTORS.exampleStage}, [data-ws-content]`);
  }
}
