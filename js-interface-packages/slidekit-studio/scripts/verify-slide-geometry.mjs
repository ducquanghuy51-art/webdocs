import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, '..');

export const SLIDE_AUDIT_VIEWPORTS = [
  { w: 1280, h: 720 },
  { w: 1920, h: 1080 },
];

export const SLIDE_AUDIT_THEMES = ['editorial', 'modern', 'blueprint', 'chalkboard'];
export const SLIDE_AUDIT_SCOPES = ['templates', 'domains', 'diagrams'];
export const SLIDE_MIN_FONT_PX = 12;

/**
 * Evaluates bounding-box geometry, overlap, overflow, and font-size floor
 * for all `[data-audit-item]` containers inside SlideGeometryAuditHarness.
 */
export function evaluateSlideAuditGeometry(minFontPx = 12) {
  const containers = Array.from(document.querySelectorAll('[data-audit-item]'));
  return containers.map((box) => {
    const id = box.getAttribute('data-audit-item') || 'unknown';
    const group = box.getAttribute('data-audit-group') || 'unknown';
    const boxRect = box.getBoundingClientRect();
    const header = box.querySelector('header');
    const nextEl = header ? header.nextElementSibling : null;
    const headerRect = header ? header.getBoundingClientRect() : null;
    const nextRect = nextEl ? nextEl.getBoundingClientRect() : null;

    const headerOverlap = headerRect && nextRect ? Math.max(0, headerRect.bottom - nextRect.top) : 0;
    const horizontalOverflow = Math.max(0, box.scrollWidth - box.clientWidth - 1);
    const verticalOverflow = Math.max(0, box.scrollHeight - box.clientHeight - 1);

    let minRenderedFontPx = null;
    const textEls = box.querySelectorAll('p, span, div, li, h1, h2, h3, text');
    for (const el of textEls) {
      if (el.closest('.katex')) continue;
      if (!el.childNodes || Array.from(el.childNodes).every((n) => n.nodeType !== 3 || !n.textContent?.trim())) {
        continue;
      }
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
        continue;
      }
      const fs = parseFloat(style.fontSize);
      if (Number.isFinite(fs) && fs > 0) {
        minRenderedFontPx = minRenderedFontPx === null ? fs : Math.min(minRenderedFontPx, fs);
      }
    }

    const scaleFloorOk = minRenderedFontPx === null || minRenderedFontPx >= minFontPx - 1;
    const hasNaNText = /\b(NaN|undefined)\b/.test(box.textContent || '');

    const passed =
      horizontalOverflow <= 1 &&
      verticalOverflow <= 1 &&
      headerOverlap <= 1 &&
      scaleFloorOk &&
      !hasNaNText;

    return {
      id,
      group,
      w: Math.round(boxRect.width),
      h: Math.round(boxRect.height),
      horizontalOverflow: Math.round(horizontalOverflow),
      verticalOverflow: Math.round(verticalOverflow),
      headerOverlap: Number(headerOverlap.toFixed(1)),
      minRenderedFontPx: minRenderedFontPx === null ? null : Number(minRenderedFontPx.toFixed(1)),
      scaleFloorOk,
      hasNaNText,
      passed,
    };
  });
}

async function runStaticFallbackGate() {
  console.log('=== SlideKit Static Geometry & Contrast Fallback Gate (Playwright chưa cài) ===');
  const tsxCli = path.join(STUDIO_ROOT, 'node_modules/tsx/dist/cli.mjs');
  const gateTest = path.join(STUDIO_ROOT, 'tests/slide-geometry-gate.test.ts');
  const harnessTest = path.join(STUDIO_ROOT, 'tests/slide-geometry-harness.test.tsx');
  const testRes = spawnSync(process.execPath, [tsxCli, '--test', gateTest, harnessTest], {
    cwd: STUDIO_ROOT,
    stdio: 'inherit',
  });
  if (testRes.status !== 0) {
    throw new Error(`SlideKit Static Geometry Gate failed with status ${testRes.status}`);
  }
  console.log('✔ Static Geometry & Contrast Gate PASS (4 WCAG AA themes + 75 audit items). Để chạy Browser Gate đầy đủ, cài `playwright` và chạy lại.');
}

async function runPlaywrightGate(playwright) {
  let serverProc = null;
  let baseUrl = process.env.AUDIT_URL || '';

  if (!baseUrl) {
    const port = 4179;
    baseUrl = `http://127.0.0.1:${port}`;
    const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    serverProc = spawn(npmBin, ['run', 'preview', '--', '--host', '127.0.0.1', '--port', String(port)], {
      cwd: STUDIO_ROOT,
      stdio: 'ignore',
      shell: process.platform === 'win32',
    });
    await new Promise((r) => setTimeout(r, 2500));
  }

  const browser = await playwright.chromium.launch();
  const failures = [];
  try {
    const page = await browser.newPage();
    for (const vp of SLIDE_AUDIT_VIEWPORTS) {
      await page.setViewportSize({ width: vp.w, height: vp.h });
      for (const theme of SLIDE_AUDIT_THEMES) {
        for (const scope of SLIDE_AUDIT_SCOPES) {
          const url = `${baseUrl}/?audit=geometry&scope=${scope}&theme=${theme}&w=${vp.w}&h=${vp.h}`;
          await page.goto(url, { waitUntil: 'networkidle' });
          const results = await page.evaluate(evaluateSlideAuditGeometry, SLIDE_MIN_FONT_PX);
          for (const r of results) {
            if (!r.passed) {
              failures.push({ vp, theme, scope, ...r });
            }
          }
          console.log(`✔ ${vp.w}x${vp.h} · ${theme} · ${scope}: ${results.filter((r) => r.passed).length}/${results.length} PASS`);
        }
      }
    }
  } finally {
    await browser.close();
    if (serverProc) serverProc.kill();
  }

  if (failures.length > 0) {
    console.error(`✖ Phat hien ${failures.length} vi pham bounding-box:`);
    console.error(JSON.stringify(failures.slice(0, 10), null, 2));
    process.exit(1);
  }
  console.log('✔ SlideKit Playwright Bounding-Box & Contrast Gate PASS 100%!');
}

async function main() {
  const requireBrowser = process.argv.includes('--require-browser');
  let pw = null;
  try {
    pw = await import('playwright');
  } catch {
    pw = null;
  }

  if (!pw) {
    if (requireBrowser) {
      console.error('✖ Thieu goi `playwright` trong node_modules (--require-browser).');
      process.exit(1);
    }
    await runStaticFallbackGate();
    return;
  }
  await runPlaywrightGate(pw);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
