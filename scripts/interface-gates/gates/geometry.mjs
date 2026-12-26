import { newPage, runPool } from '../lib/browser.mjs';
import { selected, selectsPart } from '../lib/select.mjs';
import { MIN_FONT, THEMES } from '../lib/standards.mjs';
import { auditItems, walkApp } from '../lib/walk.mjs';

/** DOM-4, TPL-2: tràn, cắt, đè nhãn, cỡ chữ ở kích thước thiết kế. */
export async function runGeometry(run) {
  const { adapter, browser, url, jobs, only } = run;
  const minFont = MIN_FONT[adapter.id];
  const findings = [];
  const measured = {};
  const contexts = new Set();

  async function measure(root, item, at, theme, stageScale) {
    const state = await root.evaluate((node) => window.__gates.content(node));
    const empty = state.characters + state.marks === 0 ? { check: 'blank', count: 1, detail: 'không có chữ hay nét vẽ nào' } : state.broken ? { check: 'error-state', count: 1, detail: state.broken } : null;
    const failures = empty ? [empty] : await root.evaluate((node, options) => window.__gates.geometry(node, options), { stageScale, minFont });
    if (state.garbage) failures.push({ check: 'garbage', count: 1, detail: state.garbage });
    if (state.katexHidden) failures.push({ check: 'katex-hidden', count: 1, detail: state.katexHidden });
    for (const { check, count, detail } of failures) findings.push({ studio: adapter.id, item, check, at, detail: `${count} chỗ${theme ? `, theme ${theme}` : ''}: ${detail}` });
    const key = `${item.split(':')[0]}@${at}`;
    measured[key] = (measured[key] ?? 0) + 1;
    contexts.add(at);
  }

  const { scopes, sizes } = adapter.audits;
  const targets = scopes.filter((scope) => selectsPart(only, scope)).flatMap((scope) => sizes.flatMap((size) => THEMES.map((theme) => ({ scope, size, theme }))));
  await runPool(targets, jobs, async () => ({
    async run(target) {
      const { size } = target;
      const page = await newPage(browser, { width: size.print || size.width < 500 ? size.width : size.width + 40, height: size.height, print: size.print });
      try {
        const items = await auditItems(page, adapter, url, target);
        for (const { root, id } of items) if (selected(only, id)) await measure(root, id, size.id, target.theme, 1);
      } finally {
        await page.context().close();
      }
    },
  }));

  await walkApp(run, adapter.appScopes, { width: 1440, height: 1600 }, async (page, part, item, id) => {
    let last;
    for await (const moment of adapter.moments(page, part, item)) last = moment;
    const root = await adapter.contentRoot(page, part, item);
    await measure(root, id, 'app', '', await adapter.stageScale(root));
  }, (item, detail) => findings.push({ studio: adapter.id, item, check: 'unreachable', at: 'app', detail }));

  return { measured, findings, contexts: [...contexts] };
}
