/**
 * Browser Geometry Gate for all 28 canonical Video*Scene templates (`plan-049`).
 *
 * Usage (requires Playwright + running dev/preview server):
 *   AUDIT_URL=http://127.0.0.1:5179 node scripts/verify-template-geometry.mjs
 */
export const AUDIT_VIEWPORTS = [
  { w: 1920, h: 1080 },
  { w: 1280, h: 720 },
  { w: 1080, h: 1920 },
];

export const AUDIT_THEMES = ['modern', 'editorial'];

/**
 * Evaluates bounding-box geometry of all `[data-audit-template]` containers inside the page.
 */
export function evaluateAuditPageGeometry() {
  const containers = Array.from(document.querySelectorAll('[data-audit-template]'));
  return containers.map((box) => {
    const purpose = box.getAttribute('data-audit-template') || 'unknown';
    const boxRect = box.getBoundingClientRect();
    const header = box.querySelector('header');
    const footer = box.querySelector('footer');
    const bodyEl = box.querySelector('[data-video-scene-purpose]');
    const bodyInner = bodyEl ? bodyEl.firstElementChild : null;

    const headerRect = header ? header.getBoundingClientRect() : null;
    const footerRect = footer ? footer.getBoundingClientRect() : null;
    const bodyRect = bodyEl ? bodyEl.getBoundingClientRect() : null;
    const innerRect = bodyInner ? bodyInner.getBoundingClientRect() : null;

    const headerRatio = headerRect && boxRect.height > 0 ? headerRect.height / boxRect.height : 0;
    const topOverlap = headerRect && innerRect ? Math.max(0, headerRect.bottom - innerRect.top) : 0;
    const bottomOverlap = footerRect && innerRect ? Math.max(0, innerRect.bottom - footerRect.top) : 0;
    const verticalOverflow = bodyEl ? Math.max(0, bodyEl.scrollHeight - bodyEl.clientHeight - 2) : 0;
    const horizontalOverflow = bodyEl ? Math.max(0, bodyEl.scrollWidth - bodyEl.clientWidth - 2) : 0;

    const hasLeakedGroupTag = /\b(OPENING|THEORY|ANALYSIS|PRACTICE|STEM)\s*·\s*\d+/i.test(
      box.textContent || '',
    );

    const archetype = bodyEl ? bodyEl.getAttribute('data-video-scene-archetype') : null;
    const chrome = bodyEl ? bodyEl.getAttribute('data-video-scene-chrome') : null;
    const density = bodyEl ? bodyEl.getAttribute('data-video-scene-density') : null;
    const stageScale = Math.max(
      0.62,
      Math.min(1, Math.min(boxRect.width / 1920, boxRect.height / 1080)),
    );

    let minRenderedFontPx = null;
    if (bodyEl) {
      const textEls = bodyEl.querySelectorAll('p, span, div, li, h1, h2, h3');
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
    }

    const hasArchetype = Boolean(archetype);
    const scaleFloorOk =
      minRenderedFontPx === null || minRenderedFontPx >= Math.floor(11 * stageScale);

    const passed =
      topOverlap <= 1 &&
      bottomOverlap <= 1 &&
      verticalOverflow <= 2 &&
      horizontalOverflow <= 2 &&
      (boxRect.width < boxRect.height || headerRatio <= 0.24) &&
      !hasLeakedGroupTag &&
      hasArchetype &&
      scaleFloorOk;

    return {
      purpose,
      archetype,
      chrome,
      density,
      w: Math.round(boxRect.width),
      h: Math.round(boxRect.height),
      headerRatio: Number(headerRatio.toFixed(3)),
      topOverlap: Number(topOverlap.toFixed(1)),
      bottomOverlap: Number(bottomOverlap.toFixed(1)),
      verticalOverflow: Math.round(verticalOverflow),
      horizontalOverflow: Math.round(horizontalOverflow),
      minRenderedFontPx: minRenderedFontPx === null ? null : Number(minRenderedFontPx.toFixed(1)),
      hasLeakedGroupTag,
      hasArchetype,
      scaleFloorOk,
      passed,
    };
  });
}
