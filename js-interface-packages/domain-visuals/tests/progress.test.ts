import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampProgress,
  normalizeVisualText,
  resolveMediumProgress,
  resolveProgressStage,
  resolveStaggeredProgress,
} from '../src/index.js';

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

test('resolveProgressStage, resolveStaggeredProgress, and normalizeVisualText work deterministically', () => {
  assert.equal(resolveProgressStage(0), 'initial');
  assert.equal(resolveProgressStage(0.5), 'entering');
  assert.equal(resolveProgressStage(1), 'complete');

  assert.equal(resolveStaggeredProgress(0, 0, 3), 0);
  assert.equal(resolveStaggeredProgress(1, 2, 3), 1);
  assert.ok(resolveStaggeredProgress(0.5, 0, 3) >= resolveStaggeredProgress(0.5, 2, 3));

  const nfd = 'Hoa\u0300ng Ho\u0302\u0300n';
  assert.equal(normalizeVisualText(nfd), nfd.normalize('NFC'));
});
