import { ShellAdapter } from './shell.mjs';

const PLAYER = '.__remotion-player';

export class RemotionAdapter extends ShellAdapter {
  id = 'remotion';
  dir = 'remotion-studio';
  prefix = 'Video';
  settleMs = 300;

  audits = {
    scopes: ['template'],
    // Cỡ thiết kế của video, guide-008 mục 6.4.
    sizes: [
      { id: '16:9', width: 1920, height: 1080 },
      { id: '9:16', width: 1080, height: 1920 },
      { id: '4:5', width: 1080, height: 1350 },
      { id: '1:1', width: 1080, height: 1080 },
    ],
    url: ({ theme, size }) => `/?auditTemplate=matrix&theme=${theme}&w=${size.width}&h=${size.height}`,
    item: '[data-audit-template]',
    itemId: 'data-audit-template',
    ready: '[data-audit-root]',
  };

  // Chính phần tử này mang kích thước thiết kế và bị thu nhỏ bằng transform.
  canvas = PLAYER;

  /** Dừng video rồi xem ở 35%, 65% và 97% thời lượng. Không có Player thì xem một lần. */
  async *moments(page, part) {
    const stage = page.locator(PLAYER).first();
    const pause = page.locator('button[aria-label="Pause video"]').first();
    if (!(await stage.count())) {
      yield 'tĩnh';
      return;
    }
    const box = await stage.boundingBox();
    // Thanh điều khiển chỉ hiện khi con trỏ nằm trong khung.
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    // Hình vẽ nặng làm nút không đứng yên đủ hai khung, nên gửi thẳng sự kiện thay vì chờ như người dùng.
    if (await pause.count()) await pause.dispatchEvent('click');
    for (const at of part === 'example' ? [0.35, 0.65, 0.97] : [0.97]) {
      await page.mouse.click(box.x + 14 + (box.width - 28) * at, box.y + box.height - 16);
      // Video dừng thì thanh điều khiển luôn hiện, và lớp phủ tối của nó làm sai tương phản: giấu đi, vẫn bấm được.
      await page.evaluate((player) => {
        let layer = document.querySelector('button[aria-label="Play video"], button[aria-label="Pause video"]');
        while (layer?.parentElement && !layer.parentElement.querySelector(player)) layer = layer.parentElement;
        layer?.style.setProperty('opacity', '0', 'important');
      }, PLAYER);
      await page.waitForTimeout(150);
      yield `${at * 100}%`;
    }
  }

  /** App còn đưa mã riêng có tiền tố thay cho mã trong danh mục (gói A2). */
  async templates(page) {
    return (await super.templates(page)).map((row) => ({ ...row, id: row.id.replace(/^video-template-/, '') }));
  }

  async freeze(page) {
    for await (const moment of this.moments(page)) void moment;
  }

  // Trang đo của studio này chỉ có template; phần còn lại đo trong app.
  appScopes = ['domain', 'primitive', 'layout', 'example'];
}
