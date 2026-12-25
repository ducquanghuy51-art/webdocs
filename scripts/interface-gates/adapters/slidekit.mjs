import { ShellAdapter } from './shell.mjs';

export class SlideKitAdapter extends ShellAdapter {
  id = 'slidekit';
  dir = 'slidekit-studio';
  prefix = 'Slide';
  settleMs = 350;

  audits = {
    scopes: ['template', 'domain', 'primitive'],
    sizes: [
      { id: '16:9', width: 1280, height: 720 },
      { id: '4:3', width: 960, height: 720 },
    ],
    // Trang đo gọi bảy sơ đồ lõi là "diagrams".
    url: ({ scope, theme, size }) => `/?audit=geometry&scope=${{ template: 'templates', domain: 'domains', primitive: 'diagrams' }[scope]}&theme=${theme}&w=${size.width}&h=${size.height}`,
    item: '[data-audit-item]',
    itemId: 'data-audit-item',
    ready: '[data-audit-root]',
  };

  appScopes = ['primitive', 'layout'];
  exampleChunk = 1;
  canvas = '[data-testid="slide-stage-canvas"]';

  // Mục đích có nhãn riêng của SlideKit; bỏ khi app đọc danh mục chung (gói A3).
  templateAliases = {};

  /** Bộ slide: đi hết từng bước của từng slide. */
  async *moments(page, part) {
    if (part !== 'example') {
      yield 'tĩnh';
      return;
    }
    const deck = page.locator('[data-testid="slide-deck"]');
    const state = () => deck.evaluate((node) => `${node.dataset.slideIndex}.${node.dataset.stepIndex}`);
    await deck.waitFor({ timeout: 25_000 });
    let current = await state();
    for (let i = 0; i < 200; i += 1) {
      yield `slide ${current}`;
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(140);
      const next = await state();
      if (next === current) return;
      current = next;
    }
  }
}
