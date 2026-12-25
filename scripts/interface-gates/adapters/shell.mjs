// Mọi hiểu biết về DOM của khung app dùng chung (studio-shell). Khung đổi thì chỉ sửa ở đây.
// Khung tự ghi data-studio-*, data-item-* và data-ws-varies; chỉ dùng lớp CSS ở chỗ chưa có thuộc tính.

export const PARTS = ['overview', 'template', 'domain', 'primitive', 'layout', 'compute', 'core', 'lab', 'example'];
/** Mã của ngăn trên thanh bên (danh mục tên chung của studio-shell). */
const NAV_ID = { overview: 'overview', template: 'templates', domain: 'domains', primitive: 'primitives', layout: 'layouts', compute: 'compute', core: 'core', example: 'examples' };

export const SELECTORS = {
  ready: '[data-studio-shell] .ws-sidebar',
  navItem: '.ws-sidebar-desktop [data-item-group="nav"]',
  templateRow: '.ws-sidebar-desktop .ws-nav-nested:not([data-item-group="lab"])',
  labRow: '.ws-sidebar-desktop [data-item-group="lab"]',
  devToggle: '.ws-sidebar-desktop [data-studio-control="dev-mode"] input',
  themeButton: '[data-studio-control="theme"] button',
  shellDark: '[data-studio-control="shell-dark"]',
  card: '.ws-workbench-card',
  cardName: '.ws-workbench-card-name',
  cardOpen: '.ws-card-open',
  backToGrid: '[data-studio-workbench="stage"] [data-studio-control="back"]',
  nextCard: '[data-studio-workbench="stage"] [data-studio-control="next"]',
  exampleCard: '.ws-ex-card',
  exampleMore: '[data-studio-examples-gallery] [data-studio-control="more"]',
  backToGallery: '[data-studio-example-detail] [data-studio-control="back"]',
  nextExample: '[data-studio-example-detail] [data-studio-control="next"]',
  stage: '.ws-workbench-stage',
  domainFigure: 'svg[data-design-spec], [data-core-component], [data-component]',
  exampleStage: '.ws-exd-stage-box',
  scroll: '[data-studio-region="stage"]',
  sidebarScroll: '.ws-sidebar-desktop .ws-sidebar-nav',
  grid: '.ws-workbench-grid',
};

/** Các vùng của khung app, so vị trí và kiểu dáng giữa ba studio (APP-1). */
export const REGIONS = {
  sidebar: '.ws-sidebar-desktop [data-studio-region="sidebar"]',
  switcher: '.ws-sidebar-desktop .ws-switcher',
  search: '.ws-sidebar-desktop [data-studio-control="search"]',
  navItem: '.ws-sidebar-desktop [data-item-group="nav"]:not([aria-current])',
  topbar: '[data-studio-region="topbar"]',
  breadcrumb: '.ws-breadcrumb',
  breadcrumbText: '.ws-breadcrumb ol',
  themes: '[data-studio-control="theme"]',
  filter: '[data-studio-region="filter"]',
  chip: '[data-studio-region="filter"] .ws-chip:not(.ws-active)',
  stageScroll: '[data-studio-region="stage"]',
  card: '.ws-workbench-card:nth-child(2)',
  stageHead: '.ws-stage-head',
  stageTitle: '.ws-stage-title',
  stage: '.ws-workbench-stage',
  inspector: '[data-studio-region="inspector"]',
  statusbar: '[data-studio-region="statusbar"]',
};

/** Vùng được phép khác khi so ảnh, kèm lý do. Bốn dòng đầu là bốn chỗ của guide-008 mục 3.2, khung tự đánh dấu. */
export const MASKS = [
  ['biểu tượng và tên studio', '[data-ws-varies="studio"]'],
  ['khổ xem', '[data-ws-varies="viewport"]'],
  ['thanh điều khiển dưới sân khấu', '[data-ws-varies="stage-controls"]'],
  ['Studio Lab', '[data-ws-varies="lab"]'],
  ['nội dung của studio, không thuộc khung app', '.ws-workbench-stage, .ws-ex-grid, .ws-workbench-grid[data-gate-own], .ws-card-preview, .ws-workbench-card-name, .ws-stage-sub .ws-mono, [data-ws-varies="content"]'],
];

export class ShellAdapter {
  /** @param {{templates: object[], domains: object[]}} catalog */
  constructor(catalog) {
    this.catalog = catalog;
  }

  /** Thời gian chờ nội dung đứng yên sau khi mở một mục. */
  settleMs = 200;
  /** Phần tử giữ kích thước thiết kế bên trong sân khấu, nếu studio có. */
  canvas = null;
  /** Số ví dụ giao cho một trang mỗi lượt. */
  exampleChunk = 9;
  /** Primitives của studio mang tiền tố này trước tên gốc. */
  prefix = '';

  async open(page, url) {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60_000 });
    await page.waitForSelector(SELECTORS.ready, { timeout: 30_000 });
    await page.evaluate(() => document.fonts.ready.then(() => true));
  }

  async navigate(page, part) {
    await page.locator(`${SELECTORS.navItem}[data-item-id="${NAV_ID[part]}"]`).click();
  }

  /** 28 dòng template ở thanh bên, đúng thứ tự hiển thị. */
  async templates(page) {
    const rows = await page.locator(SELECTORS.templateRow).evaluateAll((buttons) =>
      buttons.map((button) => ({
        id: button.dataset.itemId,
        label: button.querySelector('.ws-nav-label')?.textContent.trim() ?? '',
        badge: document.querySelector(`[aria-controls="${CSS.escape(button.closest('ul').id)}"] .ws-nav-label`)?.textContent.trim() ?? '',
      })),
    );
    return rows.map((row, index) => ({ ...row, index }));
  }

  async openTemplate(page, index) {
    const row = page.locator(SELECTORS.templateRow).nth(index);
    if (!(await row.isVisible())) {
      const tree = await row.evaluate((node) => node.closest('ul').id);
      await page.locator(`[aria-controls="${tree}"]`).click();
    }
    await row.click();
  }

  /** Mở một ngăn thành phần ở dạng lưới. */
  async openSlot(page, part) {
    if (part === 'core') await page.locator(SELECTORS.devToggle).setChecked(true);
    await this.navigate(page, part);
    const back = page.locator(SELECTORS.backToGrid);
    await page.locator(`${SELECTORS.card}, ${SELECTORS.backToGrid}`).first().waitFor();
    if (await back.count()) await back.click();
    await page.locator(SELECTORS.card).first().waitFor();
  }

  async openCard(page, index) {
    await page.locator(SELECTORS.card).nth(index).locator(SELECTORS.cardOpen).click();
  }

  async openExampleCard(page, index) {
    await page.locator(SELECTORS.exampleCard).nth(index).locator(SELECTORS.cardOpen).click();
  }

  async cards(page) {
    return page.locator(SELECTORS.card).evaluateAll((nodes, nameSelector) => nodes.map((node) => node.querySelector(nameSelector)?.textContent.trim() ?? node.dataset.itemId), SELECTORS.cardName);
  }

  /** Tên thẻ hình chuyên ngành → id trong danh mục. */
  domainId(name) {
    return this.catalog.domains.find((d) => name === d.id || (name.endsWith(d.baseName) && name.length - d.baseName.length <= 5))?.id ?? name;
  }

  /** Số mục ghi trên thanh bên của một phần. */
  async shownCount(page, part) {
    return Number(await page.locator(`${SELECTORS.navItem}[data-item-id="${NAV_ID[part]}"]`).getAttribute('data-count'));
  }

  /** Danh sách mục của một phần, để chia việc cho các trang chạy song song. */
  async list(page, part) {
    if (part === 'overview') return [{ id: 'overview' }];
    if (part === 'template') return this.templates(page);
    if (part === 'lab') return page.locator(SELECTORS.labRow).evaluateAll((nodes) => nodes.map((node, index) => ({ id: node.dataset.itemId, index })));
    if (part === 'example') return this.examples(page);
    await this.openSlot(page, part);
    return (await this.cards(page)).map((name, index) => ({ index, id: part === 'domain' ? this.domainId(name) : name }));
  }

  async examples(page) {
    await this.openGallery(page);
    const titles = await page.locator(`${SELECTORS.exampleCard} ${SELECTORS.cardOpen}`).allInnerTexts();
    return titles.map((title, index) => ({ index, id: title.trim() }));
  }

  async openGallery(page) {
    await this.navigate(page, 'example');
    const back = page.locator(SELECTORS.backToGallery);
    await page.locator(`${SELECTORS.exampleCard}, ${SELECTORS.backToGallery}`).first().waitFor({ timeout: 25_000 });
    // SlideKit giữ nguyên bộ slide đang mở khi bấm Examples.
    if (await back.count()) await back.click();
    await page.locator(SELECTORS.exampleCard).first().waitFor({ timeout: 25_000 });
    for (let i = 0; i < 12 && (await page.locator(SELECTORS.exampleMore).count()); i += 1) await page.locator(SELECTORS.exampleMore).click();
  }

  /** Mở lần lượt các mục liền nhau của một phần; gọi visit sau khi mỗi mục đứng yên. */
  async walk(page, part, items, visit) {
    for (const [step, item] of items.entries()) {
      if (part === 'overview') await this.navigate(page, 'overview');
      else if (part === 'template') await this.openTemplate(page, item.index);
      else if (part === 'lab') await page.locator(SELECTORS.labRow).nth(item.index).click();
      else if (part === 'example') await this.openExample(page, item, step === 0);
      else if (step === 0) {
        await this.openSlot(page, part);
        await this.openCard(page, item.index);
      } else await page.locator(SELECTORS.nextCard).click();
      await this.settle(page, part);
      await visit(item);
    }
  }

  async openExample(page, item, first) {
    if (first) {
      await this.openGallery(page);
      await this.openExampleCard(page, item.index);
    } else await page.locator(SELECTORS.nextExample).click();
    await page.locator(SELECTORS.exampleStage).waitFor({ timeout: 25_000 });
  }

  /** Chờ nội dung nạp theo nhu cầu hiện ra rồi đứng yên. Chữ "Đang tải" không phải là nội dung. */
  async settle(page) {
    await page.waitForTimeout(50);
    await page.waitForFunction(() => !window.__gates.loading(), null, { timeout: 20_000 });
    await page.waitForTimeout(this.settleMs);
  }

  async setTheme(page, theme) {
    await page.locator(`${SELECTORS.themeButton}[data-item-id="${theme}"]`).click();
  }

  async setShellDark(page, dark) {
    const isDark = await page.locator('[data-studio-shell]').evaluate((node) => node.classList.contains('ws-dark'));
    if (isDark !== dark) await page.locator(SELECTORS.shellDark).click();
  }

  /** Phần tử chứa nội dung của studio trong khung app, không gồm nút điều khiển. */
  async contentRoot(page, part) {
    const own = await page.$('[data-ws-content]');
    if (own) return own;
    if (part === 'overview' || part === 'lab') return page.$(SELECTORS.scroll);
    const stage = part === 'example' ? SELECTORS.exampleStage : SELECTORS.stage;
    return (this.canvas && (await page.$(`${stage} ${this.canvas}`))) || page.$(stage);
  }

  /** Tỷ lệ thu nhỏ của khung xem so với kích thước thiết kế. */
  async stageScale(root) {
    return root.evaluate((node) => node.getBoundingClientRect().width / node.offsetWidth);
  }

  /** Các thời điểm cần xem của một mục. Video có nhiều, còn lại chỉ một. */
  async *moments() {
    yield 'tĩnh';
  }

  /** Giữ nội dung đứng yên ở trạng thái đã hiện đủ, cho phép đo không phụ thuộc lúc chụp. */
  async freeze() {}

  /** Lỗi thao tác sau khi mở (ví dụ mở sai mục). Trả về mô tả hoặc null. */
  async misplaced() {
    return null;
  }
}
