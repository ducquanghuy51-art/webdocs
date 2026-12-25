// Mọi hiểu biết về DOM của khung app dùng chung (studio-shell). Khung đổi thì chỉ sửa ở đây.
// Ưu tiên thuộc tính data-ws-*; bộ chọn theo lớp CSS là phần tạm, xem README.

export const PARTS = ['overview', 'template', 'domain', 'primitive', 'layout', 'compute', 'core', 'lab', 'example'];
const SLOT_LABEL = { domain: 'Domains', primitive: 'Primitives', layout: 'Layouts', compute: 'Compute', core: 'Core' };

export const SELECTORS = {
  ready: '[data-studio-shell] .ws-sidebar',
  navItem: '.ws-sidebar-desktop .ws-nav-item',
  templateGroup: '.ws-sidebar-desktop button[aria-expanded]',
  templateStyle: 'xpath=following-sibling::*[1]//button',
  devToggle: '.ws-sidebar-desktop .ws-dev-toggle input',
  themeButton: '.ws-topbar [aria-label="4 Phong cách chuẩn"] button',
  shellDark: '.ws-topbar [aria-label="Đổi nền Sáng/Tối vỏ Studio"]',
  card: '.ws-workbench-card',
  cardName: '.ws-workbench-card-name',
  backToGrid: '.ws-workbench-toolbar .ws-btn-outline:has-text("Danh sách")',
  nextCard: '[aria-label="Điều hướng Component"] button >> nth=1',
  exampleCard: '.ws-ex-card',
  exampleMore: 'button:has-text("Xem thêm (còn")',
  backToGallery: 'button:has-text("Quay lại Gallery")',
  nextExample: '[aria-label="Ví dụ kế tiếp"]',
  exampleTitle: '.ws-exd-title',
  stage: '.ws-workbench-stage',
  domainFigure: 'svg[data-design-spec], [data-core-component], [data-component]',
  exampleStage: '.ws-exd-stage-box',
  scroll: '.ws-stage-scroll',
  sidebarScroll: '.ws-sidebar-desktop .ws-sidebar-nav',
  grid: '.ws-workbench-grid',
};

/** Các vùng của khung app, so vị trí và kiểu dáng giữa ba studio (APP-1). */
export const REGIONS = {
  sidebar: '.ws-sidebar-desktop .ws-sidebar',
  switcher: '.ws-sidebar-desktop .ws-sidebar-head > :nth-child(2)',
  search: '.ws-sidebar-desktop .ws-search-trigger',
  navItem: '.ws-sidebar-desktop .ws-nav-item',
  navLabel: '.ws-sidebar-desktop .ws-nav-section-label',
  topbar: '.ws-topbar',
  breadcrumb: '.ws-topbar .ws-breadcrumb',
  breadcrumbText: '.ws-topbar .ws-breadcrumb',
  themes: '.ws-topbar [aria-label="4 Phong cách chuẩn"]',
  filter: '.ws-workbench-filter',
  chip: '.ws-workbench-filter .ws-chip, .ws-ex-chips .ws-chip',
  stageScroll: '.ws-stage-scroll',
  card: '.ws-workbench-card',
  toolbar: '.ws-workbench-toolbar',
  stage: '.ws-workbench-stage',
  statusbar: '.ws-statusbar',
};

/** Vùng được phép khác khi so ảnh, kèm lý do. Bốn dòng đầu là bốn chỗ của guide-008 mục 3.2. */
export const MASKS = [
  ['biểu tượng và tên studio', '.ws-brand-mark, .ws-sidebar-desktop .ws-sidebar-head > :nth-child(2), .ws-breadcrumb .ws-bc-seg:first-child, [data-ws-varies="studio"]'],
  ['khổ xem', '.ws-topbar [aria-label="Tỷ lệ khung hình Video"], .ws-topbar [aria-label="Tỷ lệ khung Slide"], .ws-topbar [aria-label="Khung đọc sách"], [data-ws-varies="viewport"]'],
  ['thanh điều khiển dưới sân khấu', '.ws-tpl-footer, .ws-exd-stage-footer, [data-ws-varies="stage-controls"]'],
  ['Studio Lab', '.ws-sidebar-desktop nav > div:has(.ws-nav-section-label:has-text("Studio Lab")), [data-ws-varies="lab"]'],
  ['nội dung của studio, không thuộc khung app', '.ws-workbench-stage, .ws-ex-grid, .ws-ex-chips, .ws-ex-title-block, .ws-workbench-grid[data-gate-own], .ws-workbench-name, .ws-workbench-card-name, .ws-workbench-sync-note, [data-ws-varies="content"]'],
];

const compact = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, '');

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

  async navigate(page, label) {
    await page.locator(SELECTORS.navItem, { hasText: label }).last().click();
  }

  templateId(label) {
    const key = compact(label);
    const pascal = label.match(/\(([A-Za-z0-9]+)\)\s*$/)?.[1];
    const found =
      this.catalog.templates.find((t) => t.label === label || t.id === label) ??
      this.catalog.templates.find((t) => t.pascalName === pascal || compact(t.pascalName) === key) ??
      // SlideKit thêm "&" và hậu tố vào tên; phần đầu vẫn đủ phân biệt.
      this.catalog.templates.find((t) => key.length > 6 && (key.startsWith(compact(t.pascalName)) || compact(t.pascalName).startsWith(key)));
    return found?.id ?? this.templateAliases?.[label] ?? label;
  }

  /** 28 dòng template ở thanh bên, đúng thứ tự hiển thị. */
  async templates(page) {
    const rows = await page.locator(SELECTORS.templateGroup).evaluateAll((buttons) =>
      buttons.map((button) => ({
        id: button.closest('[data-ws-item]')?.dataset.wsItem ?? null,
        label: button.querySelector('.ws-nav-item-left > span:last-child')?.textContent.trim() ?? button.textContent.trim(),
        badge: button.querySelector('.ws-nav-count')?.textContent.trim() ?? '',
      })),
    );
    return rows.map((row, index) => ({ ...row, index, id: row.id ?? this.templateId(row.label) }));
  }

  async openTemplate(page, index, theme = 0) {
    const group = page.locator(SELECTORS.templateGroup).nth(index);
    if ((await group.getAttribute('aria-expanded')) === 'false') await group.click();
    await group.locator(SELECTORS.templateStyle).nth(theme).click();
  }

  /** Mở một ngăn Components ở dạng lưới. */
  async openSlot(page, part) {
    if (part === 'core') await page.locator(SELECTORS.devToggle).setChecked(true);
    await this.navigate(page, SLOT_LABEL[part]);
    const back = page.locator(SELECTORS.backToGrid);
    await page.locator(`${SELECTORS.card}, ${SELECTORS.backToGrid}`).first().waitFor({ timeout: 25_000 });
    if (await back.count()) await back.first().click();
    await page.locator(SELECTORS.card).first().waitFor({ timeout: 25_000 });
  }

  async cards(page) {
    const names = await page.locator(SELECTORS.card).evaluateAll((nodes, nameSelector) =>
      nodes.map((node) => node.dataset.wsItem ?? node.querySelector(nameSelector)?.textContent.trim() ?? ''), SELECTORS.cardName);
    return names;
  }

  /** Tên thẻ hình chuyên ngành → id trong danh mục. */
  domainId(name) {
    return this.catalog.domains.find((d) => name === d.id || name.endsWith(d.baseName) && name.length - d.baseName.length <= 5)?.id ?? name;
  }

  async labels(page, part) {
    return page.locator(SELECTORS.navItem).evaluateAll((nodes, match) =>
      nodes
        .filter((node) => !node.hasAttribute('aria-expanded'))
        .map((node) => ({ label: node.querySelector('.ws-nav-item-left')?.textContent.trim() ?? '', count: node.querySelector('.ws-nav-count')?.textContent.trim() ?? '' }))
        .filter((node) => !match || node.label.startsWith(match)), SLOT_LABEL[part] ?? null);
  }

  /** Danh sách mục của một phần, để chia việc cho các trang chạy song song. */
  async list(page, part) {
    if (part === 'overview') return [{ id: 'overview', label: 'Tổng quan' }];
    if (part === 'template') return this.templates(page);
    if (part === 'lab') {
      const labels = await page.locator(SELECTORS.navItem).evaluateAll((nodes) => {
        const heading = [...document.querySelectorAll('.ws-sidebar-desktop .ws-nav-section-label')].find((n) => n.textContent.includes('Studio Lab'));
        return nodes.filter((node) => heading?.parentElement.contains(node)).map((node) => node.querySelector('.ws-nav-item-left').textContent.trim());
      });
      return labels.map((label) => ({ id: label, label }));
    }
    if (part === 'example') return this.examples(page);
    await this.openSlot(page, part);
    const names = await this.cards(page);
    return names.map((name, index) => ({ index, label: name, id: part === 'domain' ? this.domainId(name) : name }));
  }

  async examples(page) {
    await this.openGallery(page);
    const titles = await page.locator(`${SELECTORS.exampleCard} .ws-ex-card-title`).allInnerTexts();
    return titles.map((title, index) => ({ index, id: title.trim(), label: title.trim() }));
  }

  async openGallery(page) {
    await this.navigate(page, 'Examples');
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
      if (part === 'overview') await this.navigate(page, 'Tổng quan');
      else if (part === 'template') await this.openTemplate(page, item.index);
      else if (part === 'lab') await this.navigate(page, item.label);
      else if (part === 'example') await this.openExample(page, item, step === 0);
      else if (step === 0) {
        await this.openSlot(page, part);
        await page.locator(SELECTORS.card).nth(item.index).click();
      } else await page.locator(SELECTORS.nextCard).click();
      await this.settle(page, part);
      await visit(item);
    }
  }

  async openExample(page, item, first) {
    if (first) {
      await this.openGallery(page);
      await page.locator(SELECTORS.exampleCard).nth(item.index).click();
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
    await page.locator(SELECTORS.themeButton, { hasText: new RegExp(`^${theme}$`, 'i') }).click();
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
