import { chunk, newPage, runPool } from '../lib/browser.mjs';
import { FIDELITY } from '../lib/fidelity.mjs';
import { selected, selectsPart } from '../lib/select.mjs';
import { PARTS } from '../adapters/shell.mjs';

/** Số mục tối thiểu phải mở được của mỗi phần; ít hơn nghĩa là bộ đo đã trượt khỏi giao diện. */
const minimum = (part, catalog) => ({ template: catalog.templates.length, domain: catalog.domains.length, layout: 5 })[part] ?? 1;

const CONTENT_CHECKS = {
  garbage: 'garbage',
  rawLatex: 'raw-latex',
  lostEscape: 'lost-escape',
  katexError: 'katex-error',
  katexHidden: 'katex-hidden',
  broken: 'error-state',
};

/** APP-5: mở mọi mục trong app, ở bản dev hoặc bản build. */
export async function runOpen({ adapter, browser, url, mode, catalog, jobs, only }) {
  const studio = adapter.id;
  const findings = [];
  const measured = {};
  const report = (item, check, detail) => findings.push({ studio, item, check, at: mode, detail });

  const first = await newPage(browser);
  try {
    await adapter.open(first, url);
  } catch (error) {
    const reasons = first.takeProblems().map((p) => `${p.check}: ${p.detail}`);
    report('app', 'app-blank', reasons[0] ?? error.message.split('\n')[0]);
    await first.context().close();
    return { measured: { app: 1 }, findings, contexts: [mode] };
  }
  if (selected(only, 'app')) measured.app = 1;
  for (const problem of first.takeProblems()) report('app', problem.check, problem.detail);

  const tasks = [];
  for (const part of PARTS) {
    if (!selectsPart(only, part)) continue;
    try {
      const all = await adapter.list(first, part);
      if (all.length < minimum(part, catalog)) report(`part:${part}`, 'missing-items', `chỉ thấy ${all.length} mục, cần ít nhất ${minimum(part, catalog)}`);
      const items = all.filter((item) => selected(only, `${part}:${item.id}`));
      measured[part] = 0;
      const size = part === 'example' ? adapter.exampleChunk : 14;
      for (const group of chunk(items, size)) tasks.push({ part, items: group });
    } catch (error) {
      report(`part:${part}`, 'unreachable', error.message.split('\n')[0]);
    }
    first.takeProblems();
  }
  await first.context().close();

  // Việc nặng nhất đi trước để các trang xong gần cùng lúc.
  tasks.sort((a, b) => (b.part === 'example') - (a.part === 'example'));
  await runPool(tasks, jobs, async () => {
    const page = await newPage(browser);
    await adapter.open(page, url);
    page.takeProblems();
    return {
      close: () => page.context().close(),
      async run({ part, items }) {
        let rest = items;
        while (rest.length) {
          let done = 0;
          try {
            await adapter.walk(page, part, rest, async (item) => {
              await inspect(page, part, item);
              measured[part] += 1;
              done += 1;
            });
            return;
          } catch (error) {
            const item = rest[done];
            const cause = page.takeProblems()[0];
            report(`${part}:${item?.id}`, 'unreachable', cause ? `${cause.check}: ${cause.detail}` : error.message.split('\n')[0]);
            measured[part] += 1;
            rest = rest.slice(done + 1);
            await adapter.open(page, url);
            page.takeProblems();
          }
        }
      },
    };
  });

  async function inspect(page, part, item) {
    const id = `${part}:${item.id}`;
    const misplaced = await adapter.misplaced(page, part, item);
    if (misplaced) report(id, 'misplaced', misplaced);
    let seen = false;
    for await (const moment of adapter.moments(page, part, item)) {
      const root = await adapter.contentRoot(page, part, item);
      if (!root) continue;
      const state = await root.evaluate((node) => window.__gates.content(node));
      if (state.characters + state.marks > 0) seen = true;
      for (const [field, check] of Object.entries(CONTENT_CHECKS)) if (state[field]) report(id, check, `${moment}: ${state[field]}`);
      if (part === 'domain' && FIDELITY[item.id]) {
        const wrong = await FIDELITY[item.id](root, catalog.domains.find((d) => d.id === item.id).defaultProps);
        if (wrong) report(id, 'fidelity', wrong);
      }
    }
    if (!seen) report(id, 'blank', 'không có chữ hay nét vẽ nào');
    for (const problem of page.takeProblems()) report(id, problem.check, problem.detail);
  }

  return { measured, findings, contexts: [mode] };
}
