import { chunk, newPage, runPool } from './browser.mjs';
import { selected, selectsPart } from './select.mjs';

/** Mở trang đo (trang chỉ có nội dung, ở kích thước thiết kế) và trả về các mục của nó. */
export async function auditItems(page, adapter, url, target) {
  const { audits } = adapter;
  await page.goto(url + audits.url(target), { waitUntil: 'networkidle', timeout: 60_000 });
  await page.waitForSelector(audits.ready, { timeout: 30_000 });
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.waitForTimeout(adapter.settleMs);
  const handles = await page.$$(audits.item);
  return Promise.all(handles.map(async (root) => ({ root, id: `${target.scope}:${await root.getAttribute(audits.itemId)}` })));
}

/** Đi qua mọi mục của các phần trong app, nhiều trang song song. */
export async function walkApp({ adapter, browser, url, jobs, only }, parts, viewport, visit, fail) {
  const listing = await newPage(browser, viewport);
  await adapter.open(listing, url);
  const tasks = [];
  for (const part of parts) {
    if (!selectsPart(only, part)) continue;
    const items = (await adapter.list(listing, part)).filter((item) => selected(only, `${part}:${item.id}`));
    for (const group of chunk(items, 12)) tasks.push({ part, items: group });
  }
  await listing.context().close();
  await runPool(tasks, jobs, async () => {
    const page = await newPage(browser, viewport);
    await adapter.open(page, url);
    return {
      close: () => page.context().close(),
      async run({ part, items }) {
        let rest = items;
        while (rest.length) {
          let done = 0;
          try {
            await adapter.walk(page, part, rest, async (item) => {
              await visit(page, part, item, `${part}:${item.id}`);
              done += 1;
            });
            return;
          } catch (error) {
            fail(`${part}:${rest[done]?.id}`, error.message.split('\n')[0]);
            rest = rest.slice(done + 1);
            await adapter.open(page, url);
          }
        }
      },
    };
  });
}
