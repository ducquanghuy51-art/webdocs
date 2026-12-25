import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PROBES = path.join(path.dirname(fileURLToPath(import.meta.url)), 'probes.js');

/** Playwright không nằm trong lockfile nào của kho: lấy bản cài cùng dự án, NODE_PATH hoặc bản cài chung của máy. */
export async function launchBrowser(root) {
  const bases = [path.join(root, 'package.json'), import.meta.filename];
  for (const base of bases) {
    try {
      return await createRequire(base)('playwright').chromium.launch();
    } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND') throw error;
    }
  }
  const globalRoot = execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim();
  try {
    return await createRequire(path.join(globalRoot, 'x.js'))('playwright').chromium.launch();
  } catch (error) {
    throw new Error(`Cần Playwright để đo trên trình duyệt thật (npm i -g playwright && npx playwright install chromium): ${error.message}`);
  }
}

/** Mở một trang có sẵn các phép đo và nhật ký lỗi. */
export async function newPage(browser, { width = 1440, height = 900, print = false } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', locale: 'vi-VN' });
  await context.addInitScript({ path: PROBES });
  // Chuyển màu dở dang làm hai lần đo ra hai kết quả, nên mọi chuyển động CSS xong ngay.
  await context.addInitScript(() => {
    if (window !== window.top) return;
    const sheet = new CSSStyleSheet();
    sheet.replaceSync('*,*::before,*::after{transition-duration:0s!important;transition-delay:0s!important;animation-duration:0s!important;animation-delay:0s!important}');
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  });
  const page = await context.newPage();
  if (print) await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' });
  page.setDefaultTimeout(10_000);
  let problems = [];
  const add = (check, detail) => problems.push({ check, detail: detail.replace(/\s+/g, ' ').slice(0, 200) });
  page.on('pageerror', (error) => add('page-error', error.message));
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    // Trình duyệt ghi lại lỗi tải tệp ở đây; phép bắt response bên dưới đã có đủ địa chỉ.
    // Hai mô phỏng mẫu cố tình phá hộp cát; Chromium chặn được là đúng ý.
    if (page.frames().length > 1 && /Unsafe attempt to initiate navigation for frame|in a sandboxed frame whose|Content Security Policy/.test(message.text())) return;
    if (!/Failed to load resource/.test(message.text())) add('console-error', message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) add('http-error', `${response.status()} ${decodeURIComponent(new URL(response.url()).pathname + new URL(response.url()).search)}`);
  });
  page.on('requestfailed', (request) => {
    const reason = request.failure()?.errorText ?? '';
    const blockedInSandbox = reason === 'csp' && request.frame() !== page.mainFrame();
    if (!/ERR_ABORTED/.test(reason) && !blockedInSandbox) add('http-error', `${reason} ${request.url()}`);
  });
  page.takeProblems = () => problems.splice(0);
  return page;
}

/** Chạy các việc với tối đa `jobs` trang cùng lúc; mỗi trang được dùng lại. */
export async function runPool(tasks, jobs, makeWorker) {
  const queue = [...tasks];
  await Promise.all(
    Array.from({ length: Math.min(jobs, queue.length) }, async () => {
      const worker = await makeWorker();
      try {
        for (let task = queue.shift(); task; task = queue.shift()) await worker.run(task);
      } finally {
        await worker.close?.();
      }
    }),
  );
}

/** Chia danh sách thành các đoạn liền nhau. */
export function chunk(items, size) {
  const out = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
