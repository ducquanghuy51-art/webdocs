import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPrintUrl,
  buildSlideUrl,
  computeDeckNavigation,
  computeOverviewJump,
  parsePrintParam,
  parseSlideParam,
} from '../../../src/lib/core/state/StepContext';

test('advances fragments before moving to the next slide', () => {
  const s1 = computeDeckNavigation(0, 3, 0, 2, 'next');
  assert.deepEqual(s1, { slideIndex: 0, stepIndex: 1, direction: 1 });

  const s2 = computeDeckNavigation(0, 3, 1, 2, 'next');
  assert.deepEqual(s2, { slideIndex: 0, stepIndex: 2, direction: 1 });

  const s3 = computeDeckNavigation(0, 3, 2, 2, 'next');
  assert.deepEqual(s3, { slideIndex: 1, stepIndex: 0, direction: 1 });
});

test('steps backward through fragments before moving to previous slide', () => {
  const s1 = computeDeckNavigation(2, 3, 2, 3, 'prev');
  assert.deepEqual(s1, { slideIndex: 2, stepIndex: 1, direction: -1 });

  const s2 = computeDeckNavigation(2, 3, 0, 3, 'prev');
  assert.deepEqual(s2, { slideIndex: 1, stepIndex: 0, direction: -1 });

  const s3 = computeDeckNavigation(0, 3, 0, 0, 'prev');
  assert.deepEqual(s3, { slideIndex: 0, stepIndex: 0, direction: -1 });
});

test('clamps bounds on last slide and supports Home / End actions', () => {
  const atEnd = computeDeckNavigation(2, 3, 0, 0, 'next');
  assert.deepEqual(atEnd, { slideIndex: 2, stepIndex: 0, direction: 1 });

  const first = computeDeckNavigation(2, 3, 1, 2, 'first');
  assert.deepEqual(first, { slideIndex: 0, stepIndex: 0, direction: -1 });

  const last = computeDeckNavigation(0, 3, 0, 2, 'last');
  assert.deepEqual(last, { slideIndex: 2, stepIndex: 0, direction: 1 });
});

test('parses and serializes ?s= query param while preserving other params', () => {
  assert.equal(parseSlideParam('?s=2', 's', 3), 1);
  assert.equal(parseSlideParam('?s=99', 's', 3), 2);
  assert.equal(parseSlideParam('?s=invalid', 's', 3, 0), 0);
  assert.equal(parseSlideParam('', 's', 3, 1), 1);

  const url = buildSlideUrl('/deck', '?mode=demo&s=1', '#top', 's', 2);
  assert.equal(url, '/deck?mode=demo&s=3#top');
});

test('computes Slide Overview jumps with clamped target and directional sign', () => {
  assert.deepEqual(computeOverviewJump(1, 5, 8), {
    slideIndex: 5,
    stepIndex: 0,
    direction: 1,
  });
  assert.deepEqual(computeOverviewJump(6, 2, 8), {
    slideIndex: 2,
    stepIndex: 0,
    direction: -1,
  });
  assert.deepEqual(computeOverviewJump(0, 99, 8), {
    slideIndex: 7,
    stepIndex: 0,
    direction: 1,
  });
});

test('parses and toggles ?print=1 query param without losing ?s=', () => {
  assert.equal(parsePrintParam('?print=1'), true);
  assert.equal(parsePrintParam('?s=4&print=true'), true);
  assert.equal(parsePrintParam('?s=4&print=0'), false);
  assert.equal(parsePrintParam('?s=4'), false);

  const enabledUrl = buildPrintUrl('/decks/intro', '?s=3', '', true);
  assert.equal(enabledUrl, '/decks/intro?s=3&print=1');

  const disabledUrl = buildPrintUrl('/decks/intro', '?s=3&print=1', '#end', false);
  assert.equal(disabledUrl, '/decks/intro?s=3#end');
});
