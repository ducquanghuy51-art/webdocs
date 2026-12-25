import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveUnifiedVisualTheme, type CanonicalThemeId } from '@webdocs/domain-visuals/theme';
import {
  SLIDE_AUDIT_SCOPES,
  SLIDE_AUDIT_THEMES,
  SLIDE_AUDIT_VIEWPORTS,
  SLIDE_MIN_FONT_PX,
  evaluateSlideAuditGeometry,
} from '../scripts/verify-slide-geometry.mjs';

test('verify-slide-geometry exports canonical viewports, 4 themes, scopes, and evaluator', () => {
  assert.deepEqual(SLIDE_AUDIT_VIEWPORTS, [
    { w: 1280, h: 720 },
    { w: 1920, h: 1080 },
  ]);
  assert.deepEqual(SLIDE_AUDIT_THEMES, ['editorial', 'modern', 'blueprint', 'chalkboard']);
  assert.deepEqual(SLIDE_AUDIT_SCOPES, ['templates', 'domains', 'diagrams']);
  assert.equal(SLIDE_MIN_FONT_PX, 12);
  assert.equal(typeof evaluateSlideAuditGeometry, 'function');
});

test('all 4 SlideKit audit themes pass WCAG AA contrast and slide scaleFloor', () => {
  for (const theme of SLIDE_AUDIT_THEMES) {
    const resolved = resolveUnifiedVisualTheme(theme as CanonicalThemeId, { medium: 'slide' });
    assert.equal(resolved.passesWcagAa, true, `${theme} must pass WCAG AA`);
    assert.ok(resolved.contrastRatio >= 4.5, `${theme} contrast=${resolved.contrastRatio}`);
    assert.equal(resolved.scaleFloors.minSvgLabelPx, SLIDE_MIN_FONT_PX);
  }
});
