import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CANONICAL_THEME_IDS,
  UNIFIED_SCALE_FLOORS_BY_MEDIUM,
  UNIFIED_SPACING_SCALE,
  UNIFIED_STROKE_SCALE,
  clampProgress,
  normalizeVisualText,
  resolveCanonicalThemeId,
  resolveMediumProgress,
  resolveProgressStage,
  resolveStaggeredProgress,
  resolveUnifiedSvgFontSize,
  resolveUnifiedVisualTheme,
  type InterfaceMedium,
} from '../src/index.js';

const MEDIUMS: readonly InterfaceMedium[] = ['video', 'slide', 'book'];

test('resolveUnifiedVisualTheme satisfies WCAG AA and design tokens across all 4 canonical themes x 3 mediums', () => {
  for (const themeId of CANONICAL_THEME_IDS) {
    for (const medium of MEDIUMS) {
      const resolved = resolveUnifiedVisualTheme(themeId, { medium });
      assert.equal(resolved.canonicalId, themeId);
      assert.equal(resolved.medium, medium);
      assert.equal(resolved.passesWcagAa, true, `${themeId}/${medium} must pass WCAG AA`);
      assert.ok(resolved.contrastRatio >= 4.5, `${themeId}/${medium} contrastRatio=${resolved.contrastRatio}`);
      assert.equal(resolved.surfaces.L0, resolved.canvas);
      assert.ok(resolved.surfaces.L1 && resolved.surfaces.L2 && resolved.surfaces.L3);
      assert.deepEqual(resolved.spacing, UNIFIED_SPACING_SCALE);
      assert.deepEqual(resolved.strokeScale, UNIFIED_STROKE_SCALE);
      assert.deepEqual(resolved.scaleFloors, UNIFIED_SCALE_FLOORS_BY_MEDIUM[medium]);
      assert.equal(resolved.typography.numericVariant, 'tabular-nums');
    }
  }
});

test('resolveCanonicalThemeId maps studio aliases into 4 CanonicalThemeId values', () => {
  assert.equal(resolveCanonicalThemeId('slidekit-editorial'), 'editorial');
  assert.equal(resolveCanonicalThemeId('remotion-light'), 'editorial');
  assert.equal(resolveCanonicalThemeId('book-classic'), 'editorial');
  assert.equal(resolveCanonicalThemeId('slidekit-kinetic'), 'modern');
  assert.equal(resolveCanonicalThemeId('remotion-dark'), 'modern');
  assert.equal(resolveCanonicalThemeId('book-modern'), 'modern');
  assert.equal(resolveCanonicalThemeId('slidekit-blueprint'), 'blueprint');
  assert.equal(resolveCanonicalThemeId('book-notebook'), 'blueprint');
  assert.equal(resolveCanonicalThemeId('slidekit-chalkboard'), 'chalkboard');
  assert.equal(resolveCanonicalThemeId('remotion-chalkboard'), 'chalkboard');
  assert.equal(resolveCanonicalThemeId('book-chalkboard'), 'chalkboard');
});

test('clampProgress and resolveMediumProgress handle boundaries (0, 0.5, 1) and all 3 mediums', () => {
  assert.equal(clampProgress(undefined), 1);
  assert.equal(clampProgress(Number.NaN), 1);
  assert.equal(clampProgress(-1), 0);
  assert.equal(clampProgress(0), 0);
  assert.equal(clampProgress(0.5), 0.5);
  assert.equal(clampProgress(1), 1);
  assert.equal(clampProgress(2), 1);

  assert.equal(resolveMediumProgress({ medium: 'book' }), 1);
  assert.equal(resolveMediumProgress({ medium: 'book', progress: 0.5 }), 0.5);
  assert.equal(resolveMediumProgress({ medium: 'slide', animateOnStep: false }), 1);
  assert.equal(resolveMediumProgress({ medium: 'slide', animateOnStep: true, step: 2, currentStep: 1 }), 0.25);
  assert.equal(resolveMediumProgress({ medium: 'slide', animateOnStep: true, step: 2, currentStep: 2 }), 1);
  assert.equal(resolveMediumProgress({ medium: 'slide', animateOnStep: true, step: 2, currentStep: 1, printMode: true }), 1);
  assert.equal(resolveMediumProgress({ medium: 'slide', animateOnStep: true, step: 2, currentStep: 1, reducedMotion: true }), 1);
  assert.equal(resolveMediumProgress({ medium: 'video', frame: 0, startFrame: 0, durationFrames: 24 }), 0);
  assert.equal(resolveMediumProgress({ medium: 'video', frame: 12, startFrame: 0, durationFrames: 24 }), 0.5);
  assert.equal(resolveMediumProgress({ medium: 'video', frame: 30, startFrame: 0, durationFrames: 24 }), 1);
});

test('resolveProgressStage, resolveStaggeredProgress, resolveUnifiedSvgFontSize, and normalizeVisualText work deterministically', () => {
  assert.equal(resolveProgressStage(0), 'initial');
  assert.equal(resolveProgressStage(0.5), 'entering');
  assert.equal(resolveProgressStage(1), 'complete');

  assert.equal(resolveStaggeredProgress(0, 0, 3), 0);
  assert.equal(resolveStaggeredProgress(1, 2, 3), 1);
  assert.ok(resolveStaggeredProgress(0.5, 0, 3) >= resolveStaggeredProgress(0.5, 2, 3));

  assert.equal(resolveUnifiedSvgFontSize(12, 560, 560, 16), 16);
  assert.equal(resolveUnifiedSvgFontSize(24, 1000, 500, 16), 48);

  const nfd = 'Hoa\u0300ng Ho\u0302\u0300n';
  assert.equal(normalizeVisualText(nfd), nfd.normalize('NFC'));
});
