import { SELECTORS, ShellAdapter } from './shell.mjs';

export class MdxBookAdapter extends ShellAdapter {
  id = 'mdx';
  dir = 'mdx-book-studio';
  prefix = 'Book';
  settleMs = 150;

  audits = {
    scopes: ['template', 'domain', 'primitive'],
    sizes: [
      { id: 'web', width: 1280, height: 900 },
      { id: 'mobile', width: 390, height: 844 },
      { id: 'a4', width: 794, height: 1123, print: true },
    ],
    url: ({ scope, theme, size }) => `/?audit=geometry&scope=${scope}s&theme=${theme}&mode=${size.print ? 'print' : 'read'}`,
    item: '[data-audit-item]',
    itemId: 'data-audit-item',
    ready: '[data-audit-root]',
  };

  appScopes = ['primitive', 'layout'];
  // Trang đo không áp theme của sách, nên màu của template phải đo trong app.
  themeInApp = true;

  /** Ví dụ của studio này là sách; mỗi sách và mỗi bài là một mục. */
  async examples(page) {
    await this.openGallery(page);
    const items = [];
    const count = await page.locator(SELECTORS.exampleCard).count();
    for (let index = 0; index < count; index += 1) {
      await this.openExampleCard(page, index);
      await page.waitForFunction(() => /^#\/books\/[^/]+$/.test(location.hash) && document.querySelector('.ws-exd-stage-box a[href^="#/books/"]'), null, { timeout: 25_000 });
      const { book, lessons } = await page.evaluate(() => ({
        book: location.hash,
        lessons: [...new Set([...document.querySelectorAll('.ws-exd-stage-box a[href^="#/books/"]')].map((a) => a.getAttribute('href')))].filter((href) => /^#\/books\/[^/]+\/[^/#]+$/.test(href)),
      }));
      for (const hash of [book, ...lessons]) items.push({ hash, id: decodeURIComponent(hash.replace('#/books/', '')) });
      await this.navigate(page, 'example');
      await page.evaluate(() => (location.hash = '#/'));
      await page.locator(SELECTORS.exampleCard).first().waitFor();
    }
    return items;
  }

  async openExample(page, item) {
    // Người dùng đổi sách qua thư viện; nhảy thẳng từ sách này sang sách khác thì trang cũ còn gọi ảnh theo địa chỉ mới.
    const book = (hash) => hash.split('/')[2];
    if (book(await page.evaluate(() => location.hash)) !== book(item.hash)) {
      await page.evaluate(() => (location.hash = '#/'));
      await page.locator(SELECTORS.exampleStage).waitFor({ state: 'hidden' });
    }
    await page.evaluate((hash) => (location.hash = hash), item.hash);
    await page.locator(SELECTORS.exampleStage).waitFor({ timeout: 25_000 });
    await page.waitForFunction((stage) => !/^\s*Đang tải/.test(document.querySelector(stage).innerText) && document.querySelector(stage).innerText.length > 40, SELECTORS.exampleStage, { timeout: 25_000 }).catch(() => {});
    // Ảnh tải chậm chỉ gọi khi cuộn tới; ép tải để lộ đường dẫn hỏng.
    await page.evaluate(async (stage) => {
      const images = [...document.querySelector(stage).querySelectorAll('img')];
      for (const image of images) image.loading = 'eager';
      await Promise.race([Promise.all(images.map((image) => image.decode().catch(() => {}))), new Promise((done) => setTimeout(done, 1500))]);
    }, SELECTORS.exampleStage);
  }

  /** Mẫu đang xem phải là mẫu vừa chọn (F-13). */
  async misplaced(page, part, item) {
    if (part !== 'template') return null;
    const shown = await page.evaluate((purpose) => {
      const single = document.querySelector('[data-template-workbench]');
      if (single) return single.dataset.templateWorkbench === purpose;
      const label = [...document.querySelectorAll('.ws-stage-scroll .ws-mono')].find((node) => node.textContent.startsWith(`${purpose} ·`));
      if (!label) return false;
      const { top } = label.getBoundingClientRect();
      return top >= 0 && top < innerHeight / 2;
    }, item.id);
    return shown ? null : 'chọn ở thanh bên nhưng màn hình không chuyển tới mẫu đó';
  }

  /** Ở dạng lưới, nội dung của một template là thẻ có dòng "<id> · <theme>". */
  async contentRoot(page, part, item) {
    if (part === 'template' && !(await page.$('[data-template-workbench]'))) {
      const card = await page.evaluateHandle((purpose) => {
        const label = [...document.querySelectorAll('.ws-stage-scroll .ws-mono')].find((node) => node.textContent.startsWith(`${purpose} ·`));
        return label?.parentElement.nextElementSibling ?? null;
      }, item.id);
      return card.asElement();
    }
    // Xem riêng một mẫu: sân khấu có lề màu của khung app, nội dung sách bắt đầu từ phần mang theme.
    if (part === 'template') return page.$(`${SELECTORS.stage} [data-style]`);
    return super.contentRoot(page, part, item);
  }
}
