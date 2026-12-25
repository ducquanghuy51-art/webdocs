import { MASKS, REGIONS, SELECTORS } from '../adapters/shell.mjs';
import { newPage } from '../lib/browser.mjs';
import { decodePng } from '../lib/png.mjs';
import { selected } from '../lib/select.mjs';
import { CORE_PRIMITIVES, LAYOUT_GROUP_COUNT, MAX_SHELL_DIFF, TEMPLATE_GROUPS } from '../lib/standards.mjs';

const SCREENS = {
  overview: (page, adapter) => adapter.navigate(page, 'Tổng quan'),
  examples: (page, adapter) => adapter.openGallery(page),
  template: (page, adapter) => adapter.openTemplate(page, 4),
  domains: (page, adapter) => adapter.openSlot(page, 'domain'),
  'domain-stage': async (page, adapter) => {
    await adapter.openSlot(page, 'domain');
    await page.locator(SELECTORS.card).first().click();
  },
  primitives: (page, adapter) => adapter.openSlot(page, 'primitive'),
  layouts: (page, adapter) => adapter.openSlot(page, 'layout'),
};
/** Danh sách primitives và layout là của từng studio; so khung, không so thẻ. */
const OWN_GRID = new Set(['primitives', 'layouts']);
const STYLE = ['fontFamily', 'fontSize', 'fontWeight', 'color', 'backgroundColor', 'borderRadius', 'borderColor', 'padding', 'gap'];

/** APP-1 và APP-2: ba app cùng khung, cùng nhãn, thứ tự và số đếm. Luôn cần cả ba studio. */
export async function runShell({ studios, browser, catalog, only }) {
  const findings = [];
  const measured = {};
  const captures = new Map();

  await Promise.all(
    studios.map(async ({ adapter, url }) => {
      const page = await newPage(browser);
      await adapter.open(page, url);
      await compareLabels(page, adapter);
      for (const [name, go] of Object.entries(SCREENS)) {
        if (!selected(only, `screen:${name}`)) continue;
        for (const dark of [false, true]) {
          await adapter.setShellDark(page, dark);
          await go(page, adapter);
          await page.locator(SELECTORS.scroll).evaluate((node) => (node.scrollTop = 0));
          await page.locator(SELECTORS.sidebarScroll).first().evaluate((node) => (node.scrollTop = 0));
          await page.mouse.move(700, 895);
          await adapter.settle(page);
          await page.waitForTimeout(150);
          if (OWN_GRID.has(name)) await page.locator(SELECTORS.grid).evaluateAll((nodes) => nodes.forEach((node) => node.setAttribute('data-gate-own', '')));
          captures.set(`${adapter.id}|${name}|${dark ? 'tối' : 'sáng'}`, {
            image: decodePng(await page.screenshot()),
            masks: await masks(page),
            regions: await regions(page, adapter.prefix),
          });
        }
      }
      await page.context().close();
    }),
  );

  const contexts = new Set(['nhãn']);
  const ids = studios.map(({ adapter }) => adapter.id);
  for (const name of Object.keys(SCREENS)) {
    for (const tone of ['sáng', 'tối']) {
      const shots = ids.map((id) => captures.get(`${id}|${name}|${tone}`));
      if (shots.some((shot) => !shot)) continue;
      contexts.add(tone);
      const hidden = shots.flatMap((shot) => shot.masks);
      for (const [a, b] of [[0, 1], [0, 2], [1, 2]]) {
        const pair = `${ids[a]}~${ids[b]}`;
        const { ratio, box } = difference(shots[a].image, shots[b].image, hidden);
        measured.pairs = (measured.pairs ?? 0) + 1;
        if (ratio > MAX_SHELL_DIFF) findings.push({ studio: pair, item: `screen:${name}`, check: 'pixels', at: tone, detail: `lệch ${(ratio * 100).toFixed(2)}% ngoài vùng che, trong khung ${box}` });
      }
      compareRegions(shots, name, tone);
    }
  }
  return { measured, findings, contexts: [...contexts], masks: MASKS.map(([reason]) => reason) };

  function compareRegions(shots, name, tone) {
    for (const region of Object.keys(REGIONS)) {
      const values = shots.map((shot) => shot.regions[region]);
      const texts = values.map((value) => JSON.stringify(value));
      if (new Set(texts).size === 1) continue;
      measured.regions = (measured.regions ?? 0) + 1;
      // Lấy số đông làm mốc; ba studio khác nhau cả thì lấy studio đầu.
      const reference = texts.findIndex((text) => texts.filter((other) => other === text).length > 1);
      const base = Math.max(0, reference);
      texts.forEach((text, i) => {
        if (text === texts[base]) return;
        findings.push({ studio: ids[i], item: `region:${name}/${region}`, check: 'structure', at: tone, detail: `${describe(values[i], values[base])} so với ${ids[base]}` });
      });
    }
    measured.regions = (measured.regions ?? 0) + 1;
  }

  async function compareLabels(page, adapter) {
    const report = (item, check, detail) => findings.push({ studio: adapter.id, item, check, at: 'nhãn', detail });
    const templates = await adapter.templates(page);
    measured.labels = (measured.labels ?? 0) + templates.length;
    const wanted = catalog.templates;
    const order = templates.map((t) => t.id);
    if (order.length !== wanted.length) report('template:*', 'count', `${order.length} dòng, danh mục có ${wanted.length}`);
    const firstWrong = order.findIndex((id, i) => id !== wanted[i]?.id);
    if (firstWrong >= 0) report('template:*', 'order', `vị trí ${firstWrong + 1} là ${order[firstWrong]}, danh mục là ${wanted[firstWrong]?.id}`);
    for (const { id, label, badge } of templates) {
      const spec = wanted.find((t) => t.id === id);
      if (!spec) {
        report(`template:${id}`, 'label', `"${label}" không có trong danh mục`);
        continue;
      }
      if (label !== spec.label) report(`template:${id}`, 'label', `"${label}", danh mục là "${spec.label}"`);
      const group = TEMPLATE_GROUPS.find((g) => g.id === spec.group).label;
      if (badge !== group) report(`template:${id}`, 'group', `"${badge}", danh mục là "${group}"`);
    }

    for (const [part, expected] of [
      ['domain', catalog.domains.map((d) => d.id)],
      ['primitive', CORE_PRIMITIVES],
      ['layout', null],
      ['compute', null],
    ]) {
      const [nav] = await adapter.labels(page, part);
      const items = await adapter.list(page, part);
      measured.labels += items.length;
      if (Number(nav?.count) !== items.length) report(`${part}:*`, 'count', `thanh bên ghi ${nav?.count}, mở ra ${items.length}`);
      if (part === 'layout' && items.length !== LAYOUT_GROUP_COUNT) report('layout:*', 'groups', `${items.length} mục, chuẩn là ${LAYOUT_GROUP_COUNT} nhóm`);
      if (part === 'domain') {
        const wrong = items.findIndex((item, i) => item.id !== expected[i]);
        if (wrong >= 0 || items.length !== expected.length) report('domain:*', 'order', `vị trí ${wrong + 1} là ${items[wrong]?.id}, danh mục là ${expected[wrong]}`);
      }
      if (part === 'primitive') {
        const names = items.map((item) => item.id);
        for (const core of expected) if (!names.includes(adapter.prefix + core)) report(`primitive:${core}`, 'core-missing', `không có ${adapter.prefix}${core}${names.includes(core) ? `, đang tên ${core}` : ''}`);
        const present = expected.map((core) => names.indexOf(adapter.prefix + core)).filter((i) => i >= 0);
        if (present.some((at, i) => i && at < present[i - 1])) report('primitive:*', 'order', 'primitives lõi không theo thứ tự chung');
      }
    }
    const [gallery] = await adapter.labels(page, 'example').then((all) => all.filter((row) => row.label === 'Examples'));
    await adapter.openGallery(page);
    const cards = await page.locator(SELECTORS.exampleCard).count();
    if (Number(gallery?.count) !== cards) report('example:*', 'count', `thanh bên ghi ${gallery?.count}, mở ra ${cards}`);
  }
}

async function masks(page) {
  const boxes = [];
  for (const [, selector] of MASKS) {
    for (const node of await page.locator(selector).all()) {
      const box = await node.boundingBox();
      if (box) boxes.push(box);
    }
  }
  return boxes;
}

/** Vị trí và kiểu dáng của phần tử đầu tiên ở mỗi vùng. Vùng vắng mặt là null. */
const regions = (page, prefix) =>
  page.evaluate(
    ([map, properties, prefix]) =>
      Object.fromEntries(
        Object.entries(map).map(([name, selector]) => {
          const node = [...document.querySelectorAll(selector)].find((n) => n.getClientRects().length && !n.classList.contains('ws-active'));
          if (!node) return [name, null];
          const { x, y, width, height } = node.getBoundingClientRect();
          const style = getComputedStyle(node);
          // Đoạn đầu của breadcrumb là tên studio, và tên hình mang tiền tố của studio: cả hai được phép khác.
          if (name === 'breadcrumbText') return [name, { text: [...node.children].slice(1).map((part) => part.querySelector('[title]')?.title ?? part.textContent).map((part) => part.replace(new RegExp(`^${prefix}(?=[A-Z])`), '')).join(' / ') }];
          return [name, { box: [x, y, width, height].map(Math.round), ...Object.fromEntries(properties.map((p) => [p, style[p]])) }];
        }),
      ),
    [REGIONS, STYLE, prefix],
  );

function describe(value, base) {
  if (!value) return 'không có vùng này';
  if (!base) return 'thừa vùng này';
  const parts = Object.keys(value).filter((key) => JSON.stringify(value[key]) !== JSON.stringify(base[key]));
  return parts.slice(0, 3).map((key) => `${key} ${value[key]} ≠ ${base[key]}`).join('; ');
}

function difference(a, b, hidden) {
  const width = Math.min(a.width, b.width);
  const height = Math.min(a.height, b.height);
  const covered = new Uint8Array(width * height);
  for (const box of hidden) {
    for (let y = Math.max(0, Math.floor(box.y)); y < Math.min(height, box.y + box.height); y += 1) {
      covered.fill(1, y * width + Math.min(width, Math.max(0, Math.floor(box.x))), y * width + Math.min(width, Math.max(0, Math.ceil(box.x + box.width))));
    }
  }
  let total = 0;
  let wrong = 0;
  let [x0, y0, x1, y1] = [width, height, 0, 0];
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (covered[y * width + x]) continue;
      total += 1;
      const p = a.pixel(x, y);
      const q = b.pixel(x, y);
      if (Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]), Math.abs(p[2] - q[2])) <= 12) continue;
      wrong += 1;
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
    }
  }
  return { ratio: total ? wrong / total : 1, box: `(${x0},${y0})–(${x1},${y1})` };
}
