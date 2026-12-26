import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { loadPlaywright, startPreview } from "./lib/preview-browser.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STUDIO_ROOT = path.resolve(__dirname, "..");

export const BOOK_AUDIT_CONFIGS = [
  { id: "desktop", w: 1280, h: 900, mode: "read" },
  { id: "tablet", w: 768, h: 1024, mode: "read" },
  { id: "print-a4", w: 794, h: 1123, mode: "print" },
];

export const BOOK_AUDIT_THEMES = ["editorial", "modern", "blueprint", "chalkboard"];
export const BOOK_AUDIT_SCOPES = ["templates", "domains", "primitives"];
export const BOOK_MIN_FONT_PX = 11;
export const BOOK_MAX_MEASURE_CH = 72;

/**
 * Evaluates horizontal overflow, SVG clipping, measureMaxCh, and NaN/undefined leaks
 * for all `[data-audit-item]` containers inside BookGeometryAuditHarness.
 * Nhận **một** đối tượng vì `page.evaluate` chỉ chuyển đúng một đối số.
 */
export function evaluateBookAuditGeometry({ minFontPx = 11, maxMeasureCh = 72 } = {}) {
  const containers = Array.from(document.querySelectorAll("[data-audit-item]"));
  return containers.map((box) => {
    const id = box.getAttribute("data-audit-item") || "unknown";
    const group = box.getAttribute("data-audit-group") || "unknown";
    const boxRect = box.getBoundingClientRect();

    const horizontalOverflow = Math.max(0, box.scrollWidth - box.clientWidth - 1);

    const svgs = Array.from(box.querySelectorAll("svg"));
    const svgClipped = svgs.some((svg) => {
      const r = svg.getBoundingClientRect();
      return r.width > 0 && r.right > boxRect.right + 2;
    });

    let measureOk = true;
    const paragraphs = Array.from(box.querySelectorAll("p"));
    for (const p of paragraphs) {
      if (p.closest(".katex")) continue;
      const style = window.getComputedStyle(p);
      if (style.display === "none" || style.visibility === "hidden") continue;
      const fs = parseFloat(style.fontSize) || 16;
      const maxPx = maxMeasureCh * fs * 0.65;
      const pRect = p.getBoundingClientRect();
      if (pRect.width > maxPx + 4) {
        measureOk = false;
        break;
      }
    }

    let minRenderedFontPx = null;
    const textEls = box.querySelectorAll("p, span, div, li, h1, h2, h3, text");
    for (const el of textEls) {
      if (el.closest(".katex")) continue;
      if (!el.childNodes || Array.from(el.childNodes).every((n) => n.nodeType !== 3 || !n.textContent?.trim())) {
        continue;
      }
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) {
        continue;
      }
      const fs = parseFloat(style.fontSize);
      if (Number.isFinite(fs) && fs > 0) {
        minRenderedFontPx = minRenderedFontPx === null ? fs : Math.min(minRenderedFontPx, fs);
      }
    }

    const scaleFloorOk = minRenderedFontPx === null || minRenderedFontPx >= minFontPx - 1;
    const hasNaNText = /\b(NaN|undefined)\b/.test(box.textContent || "");

    const passed =
      horizontalOverflow <= 1 &&
      !svgClipped &&
      measureOk &&
      scaleFloorOk &&
      !hasNaNText;

    return {
      id,
      group,
      w: Math.round(boxRect.width),
      horizontalOverflow: Math.round(horizontalOverflow),
      svgClipped,
      measureOk,
      scaleFloorOk,
      hasNaNText,
      passed,
    };
  });
}

async function runStaticFallbackGate() {
  console.log("=== MDX-Book Static Reading, Print & Contrast Fallback Gate (Playwright chưa cài) ===");
  const npxBin = process.platform === "win32" ? "npx.cmd" : "npx";
  const res = spawnSync(
    npxBin,
    ["vitest", "run", "tests/book-geometry-gate.test.ts", "tests/book-geometry-harness.test.tsx"],
    {
      cwd: STUDIO_ROOT,
      stdio: "inherit",
      shell: process.platform === "win32",
    },
  );
  if (res.status !== 0) {
    throw new Error(`MDX-Book Static Geometry Gate failed with status ${res.status}`);
  }
  console.log("✔ Static Reading & Print Gate PASS (4 WCAG AA themes + 86 audit items read/print). Để chạy Browser Gate đầy đủ, cài `playwright` và chạy lại.");
}

async function runPlaywrightGate(playwright) {
  const server = process.env.AUDIT_URL ? null : await startPreview();
  const baseUrl = process.env.AUDIT_URL || server.url;

  const browser = await playwright.chromium.launch();
  const failures = [];
  let total = 0;
  try {
    const page = await browser.newPage();
    for (const cfg of BOOK_AUDIT_CONFIGS) {
      await page.setViewportSize({ width: cfg.w, height: cfg.h });
      await page.emulateMedia({ media: cfg.mode === "print" ? "print" : "screen" });
      for (const theme of BOOK_AUDIT_THEMES) {
        for (const scope of BOOK_AUDIT_SCOPES) {
          const url = `${baseUrl}/?audit=geometry&scope=${scope}&theme=${theme}&mode=${cfg.mode}`;
          await page.goto(url, { waitUntil: "networkidle" });
          // Trang đo tải lười: mạng đã yên mà mục chưa hiện. Hết hạn thì để phép đếm 0 mục bên dưới báo hỏng.
          await page
            .waitForFunction(
              () => document.querySelector("[data-audit-item]") && !document.querySelector('[data-studio-state="loading"]'),
              null,
              { timeout: 30_000 },
            )
            .catch(() => {});
          const results = await page.evaluate(evaluateBookAuditGeometry, {
            minFontPx: BOOK_MIN_FONT_PX,
            maxMeasureCh: BOOK_MAX_MEASURE_CH,
          });
          total += results.length;
          // Trang trắng không có mục nào để đo: đó là hỏng, không phải đạt.
          if (results.length === 0) failures.push({ config: cfg.id, theme, scope, id: "(trang không có mục nào)" });
          for (const r of results) {
            if (!r.passed) {
              failures.push({ config: cfg.id, theme, scope, ...r });
            }
          }
          const ok = results.length > 0 && results.every((r) => r.passed);
          console.log(`${ok ? "✔" : "✖"} ${cfg.id} (${cfg.w}x${cfg.h}) · ${theme} · ${scope}: ${results.filter((r) => r.passed).length}/${results.length} PASS`);
        }
      }
    }
  } finally {
    await browser.close();
    await server?.close();
  }

  console.log(`Đã đo ${total} lượt mục: ${total - failures.filter((f) => f.passed === false).length} đạt, ${failures.length} hỏng.`);
  if (failures.length > 0) {
    console.error(`✖ Phat hien ${failures.length} vi pham reading/print geometry:`);
    for (const [id, items] of Map.groupBy(failures, (f) => f.id)) {
      console.error(`  ${id}: ${items.length} lần, ở ${[...new Set(items.map((f) => f.config))].join(", ")}`);
    }
    console.error(JSON.stringify(failures.slice(0, 10), null, 2));
    process.exit(1);
  }
  console.log("✔ MDX-Book Playwright Reading & Print/PDF Gate PASS 100%!");
}

async function main() {
  const requireBrowser = process.argv.includes("--require-browser");
  const pw = loadPlaywright();

  if (!pw) {
    if (requireBrowser) {
      console.error("✖ Thieu goi `playwright` trong node_modules (--require-browser).");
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
