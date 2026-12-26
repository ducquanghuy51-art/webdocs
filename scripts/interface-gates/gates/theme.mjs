import { SELECTORS } from '../adapters/shell.mjs';
import { newPage, runPool } from '../lib/browser.mjs';
import { blend, blockMeans, sameBlocks, contrast, decodePng, dominantColor, fromHex, toHex } from '../lib/png.mjs';
import { selected, selectsPart } from '../lib/select.mjs';
import { DIMMED_EXEMPT, MIN_CONTRAST, THEMES } from '../lib/standards.mjs';
import { auditItems, walkApp } from '../lib/walk.mjs';

const near = (rgb, hex) => rgb.every((value, i) => Math.abs(value - fromHex(hex)[i]) <= 3);

/** Vùng của mục trong ảnh. Hình chuyên ngành đặt trên nền sân khấu của app nên chỉ tính chính nó. */
async function figureBox(root, part, image, selector = SELECTORS.domainFigure) {
  const whole = { x: 0, y: 0, width: image.width, height: image.height };
  if (part !== 'domain') return whole;
  const box = await root.evaluate((node, selector) => {
    const figure = node.querySelector(selector)?.getBoundingClientRect();
    const origin = node.getBoundingClientRect();
    return figure && { x: figure.x - origin.x, y: figure.y - origin.y, width: figure.width, height: figure.height };
  }, selector);
  return box ?? whole;
}
/** Dải mép trái: chỗ còn thấy nền khi giữa hình bị một tấm thẻ lớn che gần hết. */
const edgeOf = (box) => ({ ...box, width: Math.max(4, box.width * 0.01) });
const letters = (text) => /[\p{L}\p{N}]/u.test(text);

/**
 * THM-3, THM-4, THM-5. Nền dưới chữ lấy từ ảnh chụp sau khi giấu chữ,
 * nên đúng cả khi có lớp trong suốt, hình SVG hay chuyển màu nằm bên dưới.
 */
export async function runTheme(run) {
  const { adapter, browser, url, jobs, only } = run;
  const { palette } = run.catalog;
  const studio = adapter.id;
  const findings = [];
  const measured = {};
  const signatures = new Map();
  const roles = new Map();

  function role(part, name, theme, rgb, alternatives = []) {
    const wanted = [name, ...alternatives].map((key) => palette[theme][key]);
    const key = `${part}|${name}|${theme}`;
    const entry = roles.get(key) ?? { part, name, theme, total: 0, wrong: new Map() };
    entry.total += 1;
    if (!wanted.some((hex) => near(rgb, hex))) entry.wrong.set(toHex(rgb), (entry.wrong.get(toHex(rgb)) ?? 0) + 1);
    roles.set(key, entry);
  }

  async function measure(page, root, item, theme) {
    const inks = await root.evaluate((node) => window.__gates.inks(node));
    await page.evaluate(() => window.__gates.setTextHidden(true));
    let shot;
    try {
      shot = await root.screenshot();
    } finally {
      await page.evaluate(() => window.__gates.setTextHidden(false));
    }
    const image = decodePng(shot);
    const [part] = item.split(':');
    measured[`${part}@${theme}`] = (measured[`${part}@${theme}`] ?? 0) + 1;

    const byItem = signatures.get(item) ?? {};
    byItem[theme] = { blocks: blockMeans(image), inks: JSON.stringify(inks.map((ink) => ink.rgb)) };
    signatures.set(item, byItem);

    if (part !== 'primitive') {
      // Hình tự khai nền riêng của nó (tấm mã) thì so với đúng vai trò đã khai, không so với nền trang.
      const panel = part === 'domain' ? await root.evaluate((node) => node.querySelector('[data-theme-background]')?.dataset.themeBackground.split(' ') ?? null) : null;
      const [name, ...alternatives] = panel ?? ['background'];
      // Tấm mã hẹp hơn khung chứa hình, nên đo mép của chính tấm đó.
      const box = await figureBox(root, part, image, panel ? '[data-theme-background]' : undefined);
      role(part, name, theme, dominantColor(image, edgeOf(box), 4000) ?? [0, 0, 0], alternatives);
    }
    const declared = inks.filter((ink) => ink.role in palette[theme]);
    for (const ink of declared) role(part, ink.role, theme, ink.rgb);
    const title = inks.filter((ink) => !ink.katex && ink.opacity > 0.95 && letters(ink.text)).sort((a, b) => b.size - a.size)[0];
    // Tiêu đề được dùng màu chữ chính hoặc một màu nhấn; ngoài các màu đó là sai vai trò.
    if (part === 'template' && title && !declared.length) role(part, 'textPrimary', theme, title.rgb, ['accent', 'secondary', 'highlight']);

    const worst = {};
    for (const ink of inks) {
      if (!ink.rgb || !letters(ink.text)) continue;
      if (ink.dimmed && DIMMED_EXEMPT.has(item)) continue;
      const back = dominantColor(image, ink);
      if (!back) continue;
      const ratio = contrast(blend(ink.rgb, ink.alpha, back), back);
      if (ratio >= MIN_CONTRAST - 0.05) continue;
      const check = ink.opacity < 0.6 ? 'contrast-dimmed' : ink.katex ? 'contrast-katex' : 'contrast-text';
      const entry = (worst[check] ??= { count: 0, ratio: Infinity });
      entry.count += 1;
      if (ratio < entry.ratio) Object.assign(entry, { ratio, detail: `${ratio.toFixed(2)} "${ink.text}" ${toHex(ink.rgb)} trên ${toHex(back)}` });
    }
    for (const [check, { count, detail }] of Object.entries(worst)) findings.push({ studio, item, check, at: theme, detail: `${count} chỗ, thấp nhất ${detail}` });
  }

  if (!adapter.themeInApp && selectsPart(only, 'template')) {
    const [size] = adapter.audits.sizes;
    await runPool(THEMES.map((theme) => ({ scope: 'template', size, theme })), jobs, async () => ({
      async run(target) {
        const page = await newPage(browser, { width: size.width + 40, height: size.height });
        try {
          for (const { root, id } of await auditItems(page, adapter, url, target)) if (selected(only, id)) await measure(page, root, id, target.theme);
        } finally {
          await page.context().close();
        }
      },
    }));
  }

  const parts = [...(adapter.themeInApp ? ['template'] : []), 'domain', 'primitive'];
  await walkApp(run, parts, { width: 1440, height: 2200 }, async (page, part, item, id) => {
    for (const theme of THEMES) {
      await adapter.setTheme(page, theme);
      await adapter.settle(page, part);
      for await (const moment of adapter.moments(page, part, item)) void moment;
      await measure(page, await adapter.contentRoot(page, part, item), id, theme);
    }
  }, (item, detail) => THEMES.forEach((at) => findings.push({ studio, item, check: 'unreachable', at, detail })));

  for (const [item, byTheme] of signatures) {
    for (const [i, theme] of THEMES.entries()) {
      const twin = THEMES.slice(0, i).find((other) => byTheme[other] && byTheme[theme] && byTheme[other].inks === byTheme[theme].inks && sameBlocks(byTheme[other].blocks, byTheme[theme].blocks));
      if (twin) findings.push({ studio, item, check: 'same-image', at: theme, detail: `ảnh và màu chữ trùng hệt theme ${twin}` });
    }
  }
  for (const { part, name, theme, total, wrong } of roles.values()) {
    if (!wrong.size) continue;
    const [[hex, count]] = [...wrong].sort((a, b) => b[1] - a[1]);
    const missed = [...wrong.values()].reduce((a, b) => a + b, 0);
    findings.push({ studio, item: `${part}:*`, check: `role-${name}`, at: theme, detail: `${missed}/${total} mục khác ${palette[theme][name]}, nhiều nhất ${hex} (${count})` });
  }
  const seenRoles = [...new Set([...roles.values()].map((entry) => entry.name))];
  const unmeasured = Object.keys(palette.editorial).filter((name) => !seenRoles.includes(name));
  return { measured, findings, contexts: THEMES, note: unmeasured.length ? `Chưa đo được vai trò ${unmeasured.join(', ')}: cần data-theme-role trên phần tử` : '' };
}
