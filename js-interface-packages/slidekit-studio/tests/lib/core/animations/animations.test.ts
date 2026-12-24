import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildArcControlPoint,
  buildQuadraticSvgPath,
  computeContiguousLineRanges,
  computeGridCascadeDelayMs,
  sampleCubicBezier,
  sampleEllipticalOrbit,
  sampleQuadraticBezier,
} from '../../../../src/lib/core/animation/paths';
import {
  clampAnimationDelayMs,
  clampAnimationDistancePx,
  clampAnimationDurationMs,
  clampAnimationIntensity,
  clampAnimationPlaybackRate,
  clampAnimationStaggerMs,
  formatInterpolatedNumber,
  parseNumericDisplay,
  resolveAnimationMotionTransition,
  resolveDirectionOffset,
  resolveDirectionalClipInset,
  resolveEffectiveAnimationDelaySec,
  resolveEffectiveAnimationDurationSec,
  resolveExitDirectionOffset,
} from '../../../../src/lib/core/motion/physics';
import {
  ANIMATION_LIST,
  ANIMATION_PRESETS,
  VALID_ANIMATION_NAMES,
  buildResolvedAnimationContext,
  getAnimationGroups,
  getAnimationPreset,
  resolveAnimationTargets,
  resolveEffectiveAnimationPreset,
} from '../../../../src/lib/core/animation/resolver';
import { computeBuildOrderTimeline, isBuildItemActive } from '../../../../src/lib/core/timeline/timeline';
import {
  computeCipherFrame,
  segmentGraphemes,
  segmentLines,
  segmentWords,
} from '../../../../src/lib/core/text/textUtils';

test('Phase A4 registry ships all 42 presets with exact 12 / 8 / 6 / 6 / 10 phase counts', () => {
  const ids = ANIMATION_LIST.map((preset) => preset.id);
  const uniqueIds = new Set(ids);

  assert.equal(ANIMATION_LIST.length, 42, 'Phase A4 must expose exactly 42 presets');
  assert.equal(uniqueIds.size, 42, 'All 42 preset IDs must be unique');
  assert.equal(VALID_ANIMATION_NAMES.size, 42);

  for (const preset of ANIMATION_LIST) {
    assert.ok(preset.name.trim().length > 0);
    assert.ok(preset.tagline.trim().length > 0);
    assert.ok(preset.description.trim().length > 0);
    assert.ok(preset.targetKinds.length > 0);
    assert.ok(preset.recommendedStyles.length > 0);
    assert.equal(ANIMATION_PRESETS[preset.id], preset);
  }

  const groups = getAnimationGroups();
  assert.deepEqual(
    groups.map((g) => ({ phase: g.phase.id, count: g.presets.length })),
    [
      { phase: 'entrance', count: 12 },
      { phase: 'emphasis', count: 8 },
      { phase: 'exit', count: 6 },
      { phase: 'motion-path', count: 6 },
      { phase: 'signature', count: 10 },
    ],
  );
});

test('physics clamping, directional vectors, clip-path insets, and odometer numeric formatting work cleanly', () => {
  assert.equal(clampAnimationDurationMs(undefined, 0), 0);
  assert.equal(clampAnimationDurationMs(0, 400), 0);
  assert.equal(clampAnimationDurationMs(40, 400), 100);
  assert.equal(clampAnimationDurationMs(9999, 400), 3000);
  assert.equal(clampAnimationDurationMs(Number.NaN, 460), 460);

  assert.equal(clampAnimationDelayMs(-50), 0);
  assert.equal(clampAnimationDelayMs(5000), 3000);
  assert.equal(clampAnimationDelayMs(250), 250);

  assert.equal(clampAnimationStaggerMs(-10), 0);
  assert.equal(clampAnimationStaggerMs(500), 240);
  assert.equal(clampAnimationStaggerMs(65), 65);

  assert.equal(clampAnimationDistancePx(-20), 0);
  assert.equal(clampAnimationDistancePx(900), 240);
  assert.equal(clampAnimationDistancePx(undefined, 32), 32);

  assert.equal(clampAnimationIntensity(0.1), 0.5);
  assert.equal(clampAnimationIntensity(4), 1.5);
  assert.equal(clampAnimationIntensity(undefined), 1);

  assert.equal(clampAnimationPlaybackRate(0.05), 0.2);
  assert.equal(clampAnimationPlaybackRate(5), 2);
  assert.equal(clampAnimationPlaybackRate(0.25), 0.25);

  // Slow-Mo 0.25x multiplies duration & delay by 4x
  assert.equal(
    resolveEffectiveAnimationDurationSec(400, { playbackRate: 0.25 }),
    1.6,
  );
  assert.equal(resolveEffectiveAnimationDelaySec(250, 0.25), 1);

  assert.deepEqual(resolveDirectionOffset('up', 24), { x: 0, y: 24 });
  assert.deepEqual(resolveDirectionOffset('down', 24), { x: 0, y: -24 });
  assert.deepEqual(resolveDirectionOffset('left', 24), { x: 24, y: 0 });
  assert.deepEqual(resolveDirectionOffset('right', 24), { x: -24, y: 0 });
  assert.deepEqual(resolveDirectionOffset('center', 24), { x: 0, y: 0 });

  assert.deepEqual(resolveExitDirectionOffset('left', 80), { x: -80, y: 0 });
  assert.deepEqual(resolveExitDirectionOffset('right', 80), { x: 80, y: 0 });
  assert.deepEqual(resolveExitDirectionOffset('up', 80), { x: 0, y: -80 });
  assert.deepEqual(resolveExitDirectionOffset('down', 80), { x: 0, y: 80 });

  assert.equal(resolveDirectionalClipInset('right', 'reveal'), 'inset(0% 100% 0% 0%)');
  assert.equal(resolveDirectionalClipInset('right', 'dismiss'), 'inset(0% 0% 0% 100%)');
  assert.equal(resolveDirectionalClipInset('up', 'reveal'), 'inset(100% 0% 0% 0%)');
  assert.equal(resolveDirectionalClipInset('up', 'dismiss'), 'inset(0% 0% 100% 0%)');

  // Odometer numeric parsing & interpolation
  const pct = parseNumericDisplay('99.8%');
  assert.ok(pct);
  assert.equal(pct.value, 99.8);
  assert.equal(pct.decimals, 1);
  assert.equal(pct.suffix, '%');
  assert.equal(formatInterpolatedNumber(pct, 0), '0.0%');
  assert.equal(formatInterpolatedNumber(pct, 1), '99.8%');

  const currency = parseNumericDisplay('$1,240 ms');
  assert.ok(currency);
  assert.equal(currency.prefix, '$');
  assert.equal(currency.value, 1240);
  assert.equal(currency.useGrouping, true);
  assert.equal(currency.suffix, ' ms');
  assert.equal(formatInterpolatedNumber(currency, 1), '$1,240 ms');

  assert.equal(parseNumericDisplay('No digits here'), null);

  const slowSpring = resolveAnimationMotionTransition(400, 'spring-snappy', {
    playbackRate: 0.25,
    delayMs: 100,
  });
  assert.equal((slowSpring as { type?: string }).type, 'spring');
  assert.equal((slowSpring as { duration?: number }).duration, 1.6);
  assert.equal((slowSpring as { delay?: number }).delay, 0.4);
});

test('computeBuildOrderTimeline schedules on-mount, on-step, with-previous, and after-previous accurately', () => {
  const timeline = computeBuildOrderTimeline(
    [
      { id: 'hero-title', trigger: 'on-mount', durationMs: 400, delayMs: 50 },
      { id: 'formula', trigger: 'on-step', durationMs: 500 },
      { id: 'badge', trigger: 'with-previous', durationMs: 300, delayMs: 100 },
      { id: 'caption', trigger: 'after-previous', durationMs: 250, delayMs: 50 },
      {
        id: 'cards',
        trigger: 'on-step',
        durationMs: 400,
        staggerCount: 3,
        staggerMs: 60,
      },
      { id: 'summary', trigger: 'after-previous', durationMs: 300 },
    ],
    { playbackRate: 0.5 },
  );

  assert.equal(timeline.totalStepGroups, 2);
  assert.equal(timeline.playbackRate, 0.5);

  assert.equal(timeline.byId['hero-title'].stepGroup, 0);
  assert.equal(timeline.byId['hero-title'].startMs, 50);
  assert.equal(timeline.byId['hero-title'].endMs, 450);

  assert.equal(timeline.byId['formula'].stepGroup, 1);
  assert.equal(timeline.byId['formula'].startMs, 0);
  assert.equal(timeline.byId['formula'].endMs, 500);

  assert.equal(timeline.byId['badge'].stepGroup, 1);
  assert.equal(timeline.byId['badge'].startMs, 100);
  assert.equal(timeline.byId['badge'].endMs, 400);

  assert.equal(timeline.byId['caption'].stepGroup, 1);
  assert.equal(timeline.byId['caption'].startMs, 450);
  assert.equal(timeline.byId['caption'].endMs, 700);
  assert.equal(timeline.byId['caption'].effectiveStartSec, 0.9);
  assert.equal(timeline.byId['caption'].effectiveDurationSec, 0.5);

  assert.equal(timeline.byId['cards'].stepGroup, 2);
  assert.equal(timeline.byId['cards'].durationMs, 520);
  assert.equal(timeline.byId['cards'].endMs, 520);

  assert.equal(timeline.byId['summary'].stepGroup, 2);
  assert.equal(timeline.byId['summary'].startMs, 520);
  assert.equal(timeline.byId['summary'].endMs, 820);

  assert.equal(timeline.stepGroups.length, 3);
  assert.equal(timeline.totalTimelineDurationMs, 450 + 700 + 820);
});

test('isBuildItemActive handles printMode, hover, deck steps, and standalone slides', () => {
  assert.equal(
    isBuildItemActive(
      { trigger: 'on-step', stepGroup: 3 },
      { currentStep: 0, isWithinDeck: true, printMode: true },
    ),
    true,
  );
  assert.equal(
    isBuildItemActive(
      { trigger: 'on-step', stepGroup: 2 },
      { currentStep: 1, isWithinDeck: true, printMode: false },
    ),
    false,
  );
  assert.equal(
    isBuildItemActive(
      { trigger: 'on-step', stepGroup: 2 },
      { currentStep: 2, isWithinDeck: true, printMode: false },
    ),
    true,
  );
  assert.equal(
    isBuildItemActive(
      { trigger: 'on-step', stepGroup: 5 },
      { currentStep: 0, isWithinDeck: false, printMode: false },
    ),
    true,
  );
  assert.equal(
    isBuildItemActive(
      { trigger: 'hover', stepGroup: 0 },
      { currentStep: 0, isWithinDeck: true, printMode: false, hovered: false },
    ),
    false,
  );
  assert.equal(
    isBuildItemActive(
      { trigger: 'hover', stepGroup: 0 },
      { currentStep: 0, isWithinDeck: true, printMode: false, hovered: true },
    ),
    true,
  );
});

test('all 42 presets maintain strict phase visibility contracts across Entrance, Emphasis, Exit, Motion Paths, and Signature', () => {
  for (const preset of ANIMATION_LIST) {
    const ctx = buildResolvedAnimationContext(preset);
    const targets = resolveAnimationTargets(preset, ctx);

    const inactiveOpacity = targets.inactive.opacity;
    const activeOpacity = targets.active.opacity;
    const finalActiveOpacity = Array.isArray(activeOpacity)
      ? activeOpacity[activeOpacity.length - 1]
      : activeOpacity;

    if (preset.phase === 'entrance') {
      assert.ok(
        typeof inactiveOpacity === 'number' && inactiveOpacity <= 0.05,
        `Entrance ${preset.id} must start hidden (got ${String(inactiveOpacity)})`,
      );
      assert.equal(finalActiveOpacity, 1, `Entrance ${preset.id} must settle at opacity 1`);
    } else if (preset.phase === 'emphasis') {
      assert.equal(inactiveOpacity, 1, `Emphasis ${preset.id} must stay visible before activation`);
      assert.equal(finalActiveOpacity, 1, `Emphasis ${preset.id} must stay visible after activation`);
    } else if (preset.phase === 'exit') {
      assert.equal(inactiveOpacity, 1, `Exit ${preset.id} must be visible before exit step`);
      assert.ok(
        typeof finalActiveOpacity === 'number' && finalActiveOpacity <= 0.05,
        `Exit ${preset.id} must hide when active (got ${String(finalActiveOpacity)})`,
      );
    } else if (preset.phase === 'signature') {
      if (preset.id === 'ink-brush-underline') {
        assert.equal(inactiveOpacity, 1, 'ink-brush-underline must keep text visible before underline draw');
      } else {
        assert.ok(
          typeof inactiveOpacity === 'number' && inactiveOpacity <= 0.05,
          `Signature ${preset.id} must start hidden (got ${String(inactiveOpacity)})`,
        );
      }
      assert.equal(finalActiveOpacity, 1, `Signature ${preset.id} must settle at opacity 1`);
    }
  }
});

test('printMode forces instant opacity 1 and filter none across ALL 42 presets including every Exit and Signature preset', () => {
  for (const preset of ANIMATION_LIST) {
    const resolved = resolveEffectiveAnimationPreset(preset.id, { printMode: true });
    assert.equal(resolved.forceVisible, true, `${preset.id} must force visibility in printMode`);
    assert.equal(resolved.overrideDurationMs, 0);
    assert.equal(resolved.overrideDelayMs, 0);

    const ctx = buildResolvedAnimationContext(
      resolved.preset,
      { delayMs: 800, durationMs: 900 },
      {
        overrideDurationMs: resolved.overrideDurationMs,
        overrideDelayMs: resolved.overrideDelayMs,
        printMode: true,
      },
    );
    const targets = resolveAnimationTargets(resolved.preset, ctx, resolved.forceVisible);

    assert.equal(targets.inactive.opacity, 1);
    assert.equal(targets.active.opacity, 1);
    assert.equal(targets.active.filter, 'none');
    assert.equal((targets.active.transition as { duration?: number }).duration, 0);
    assert.equal((targets.active.transition as { delay?: number }).delay, 0);
  }
});

test('reducedMotion downgrades all 42 presets safely without 3D/shake/blur artifacts', () => {
  for (const preset of ANIMATION_LIST) {
    const resolved = resolveEffectiveAnimationPreset(preset.id, { reducedMotion: true });
    if (preset.id === 'appear') {
      assert.equal(resolved.preset.id, 'appear');
      assert.equal(resolved.overrideDurationMs, 0);
    } else if (preset.phase === 'exit') {
      assert.equal(resolved.preset.id, 'dissolve-out');
      assert.equal(resolved.overrideDurationMs, 160);
    } else {
      assert.equal(resolved.preset.id, 'dissolve-in');
      assert.equal(resolved.overrideDurationMs, 160);
    }
  }
});

test('specialized Keynote/PPT presets expose expected 3D perspective, overlays, and dynamic parameters', () => {
  assert.equal(getAnimationPreset('flip-3d-in').perspectivePx, 1200);
  assert.equal(getAnimationPreset('collapse-fold-out').perspectivePx, 1200);
  assert.equal(getAnimationPreset('anvil-impact').overlayKind, 'anvil-impact');
  assert.equal(getAnimationPreset('highlighter-sweep').overlayKind, 'highlighter-sweep');
  assert.equal(getAnimationPreset('border-beam-trace').overlayKind, 'border-beam-trace');
  assert.equal(getAnimationPreset('color-shift-accent').overlayKind, 'color-shift-accent');
  assert.equal(getAnimationPreset('number-counter-roll').overlayKind, 'number-counter-roll');

  // Verify directional 3D flip switches between rotateX and rotateY
  const flipPreset = getAnimationPreset('flip-3d-in');
  const flipLeft = resolveAnimationTargets(
    flipPreset,
    buildResolvedAnimationContext(flipPreset, { direction: 'left' }),
  );
  assert.ok(typeof flipLeft.inactive.rotateY === 'number' && flipLeft.inactive.rotateY > 0);
  assert.equal(flipLeft.inactive.rotateX, 0);

  const flipUp = resolveAnimationTargets(
    flipPreset,
    buildResolvedAnimationContext(flipPreset, { direction: 'up' }),
  );
  assert.ok(typeof flipUp.inactive.rotateX === 'number' && flipUp.inactive.rotateX < 0);
  assert.equal(flipUp.inactive.rotateY, 0);

  // Verify levitate-float loops infinitely when active outside reducedMotion/printMode
  const levitate = getAnimationPreset('levitate-float');
  const levTargets = resolveAnimationTargets(levitate, buildResolvedAnimationContext(levitate));
  assert.equal(
    (levTargets.active.transition as { repeat?: number }).repeat,
    Number.POSITIVE_INFINITY,
  );
});

test('Phase A3 path geometry samples curved Bezier arcs, closed orbits, 2D grid cascade, and contiguous code bands', () => {
  // 1. Curved Quadratic Bezier arc lifts smoothly above linear chord
  const from = { x: -100, y: 0 };
  const to = { x: 0, y: 0 };
  const control = buildArcControlPoint(from, to, 40);
  assert.equal(control.x, -50);
  assert.equal(control.y, -40);
  assert.equal(buildQuadraticSvgPath(from, control, to), 'M -100 0 Q -50 -40 0 0');

  const arcPoints = sampleQuadraticBezier(from, control, to, 10);
  assert.equal(arcPoints.length, 11);
  assert.deepEqual(arcPoints[0], from);
  assert.deepEqual(arcPoints[arcPoints.length - 1], to);
  // Midpoint at t=0.5 has y = -20 (half control elevation), proving non-linear curved flight
  assert.equal(arcPoints[5].y, -20);

  // 2. Cubic Bezier endpoints match
  const cubicPoints = sampleCubicBezier(
    { x: 0, y: 0 },
    { x: 20, y: -40 },
    { x: 80, y: -40 },
    { x: 100, y: 0 },
    8,
  );
  assert.equal(cubicPoints.length, 9);
  assert.deepEqual(cubicPoints[0], { x: 0, y: 0 });
  assert.deepEqual(cubicPoints[8], { x: 100, y: 0 });

  // 3. Elliptical orbit closes seamlessly (first point === last point)
  const orbit = sampleEllipticalOrbit(30, 18, 24, -90, true);
  assert.equal(orbit.length, 25);
  assert.deepEqual(orbit[0], orbit[orbit.length - 1]);
  assert.equal(orbit[0].x, 0);
  assert.equal(orbit[0].y, -18);

  // 4. 2D diagonal wave stagger for 3-column architectural grid
  assert.equal(computeGridCascadeDelayMs(0, 3, 55, 'top-left'), 0); // (0,0)
  assert.equal(computeGridCascadeDelayMs(1, 3, 55, 'top-left'), 55); // (0,1)
  assert.equal(computeGridCascadeDelayMs(3, 3, 55, 'top-left'), 55); // (1,0)
  assert.equal(computeGridCascadeDelayMs(4, 3, 55, 'top-left'), 110); // (1,1)
  assert.equal(computeGridCascadeDelayMs(5, 3, 55, 'top-left'), 165); // (1,2)

  // 5. Contiguous code line bands for CodeBlock code-line-spotlight
  const bands = computeContiguousLineRanges(new Set([2, 3, 4, 7, 8]), 1, 10);
  assert.deepEqual(bands, [
    { startIdx: 1, endIdx: 3, lineCount: 3 },
    { startIdx: 6, endIdx: 7, lineCount: 2 },
  ]);
  assert.deepEqual(computeContiguousLineRanges(new Set(), 1, 10), []);
});

test('Phase A3 motion-path presets resolve Bezier keyframes, infinite orbits, and overlays cleanly', () => {
  assert.equal(getAnimationPreset('line-draw-stroke').overlayKind, 'line-draw-stroke');
  assert.equal(getAnimationPreset('code-line-spotlight').overlayKind, 'code-line-spotlight');

  const arcPreset = getAnimationPreset('path-arc-glide');
  const arcTargets = resolveAnimationTargets(arcPreset, buildResolvedAnimationContext(arcPreset));
  assert.ok(Array.isArray(arcTargets.active.x) && arcTargets.active.x.length > 5);
  assert.ok(Array.isArray(arcTargets.active.y) && arcTargets.active.y.some((y) => (y as number) < 0));

  const orbitPreset = getAnimationPreset('path-orbit-loop');
  const orbitTargets = resolveAnimationTargets(
    orbitPreset,
    buildResolvedAnimationContext(orbitPreset),
  );
  assert.equal(
    (orbitTargets.active.transition as { repeat?: number }).repeat,
    Number.POSITIVE_INFINITY,
  );
});

test('Phase A4 textUtils preserves Vietnamese stacked diacritics, word spacing, lines, and deterministic cipher decode', () => {
  // 1. Precomposed NFC Vietnamese
  const phrase = 'Nguyên lý Bất biến';
  const graphemes = segmentGraphemes(phrase);
  assert.equal(graphemes.join(''), phrase);
  assert.equal(graphemes.length, 18);

  // 2. Decomposed NFD stacked diacritics ('a' + circumflex + acute = 1 grapheme cluster, never split into 3)
  const nfdStacked = 'a\u0302\u0301';
  const nfdClusters = segmentGraphemes(nfdStacked);
  assert.equal(nfdClusters.length, 1);
  assert.equal(nfdClusters[0], nfdStacked);

  // 3. Word segmentation preserves whitespace cleanly
  const words = segmentWords('Nguyên lý\u00A0Bất biến');
  assert.equal(words.join(''), 'Nguyên lý\u00A0Bất biến');
  assert.ok(words.includes('Nguyên'));
  assert.ok(words.includes('biến'));

  // 4. Line segmentation handles CRLF and LF
  assert.deepEqual(segmentLines('Dòng 1\r\nDòng 2\nDòng 3'), ['Dòng 1', 'Dòng 2', 'Dòng 3']);

  // 5. Deterministic cipher scramble preserves whitespace and resolves verbatim at progress = 1
  const asciiGraphemes = segmentGraphemes('SlideKit 42');
  const cipherStart = computeCipherFrame(asciiGraphemes, 0, 7);
  const cipherStartRepeat = computeCipherFrame(asciiGraphemes, 0, 7);
  assert.equal(cipherStart, cipherStartRepeat, 'Cipher frame must be deterministic');
  assert.equal(segmentGraphemes(cipherStart).length, asciiGraphemes.length);
  assert.equal(cipherStart[8], ' ', 'Whitespace must stay intact during cipher decode');
  assert.notEqual(cipherStart, 'SlideKit 42', 'Progress 0 must scramble non-whitespace characters');
  assert.equal(computeCipherFrame(asciiGraphemes, 1, 7), 'SlideKit 42');
  assert.equal(computeCipherFrame(graphemes, 1, 3), 'Nguyên lý Bất biến');
});

test('Phase A4 Signature presets expose expected 3D perspective and decorative overlay metadata', () => {
  assert.equal(getAnimationPreset('origami-card-unfold').perspectivePx, 1400);
  assert.equal(getAnimationPreset('magnetic-card-tilt-in').perspectivePx, 1300);

  assert.equal(getAnimationPreset('typewriter-cursor-cad').overlayKind, 'typewriter-cursor-cad');
  assert.equal(getAnimationPreset('cipher-decode-reveal').overlayKind, 'cipher-decode-reveal');
  assert.equal(getAnimationPreset('math-term-unfold').overlayKind, 'math-term-unfold');
  assert.equal(getAnimationPreset('liquid-glass-shimmer').overlayKind, 'liquid-glass-shimmer');
  assert.equal(getAnimationPreset('blueprint-draft-trace').overlayKind, 'blueprint-draft-trace');
  assert.equal(getAnimationPreset('ink-brush-underline').overlayKind, 'ink-brush-underline');
  assert.equal(getAnimationPreset('magnetic-card-tilt-in').overlayKind, 'magnetic-card-tilt-in');

  // Verify editorial-mask-rise uses baseline clip-path reveal and settles completely unclipped
  const editorial = getAnimationPreset('editorial-mask-rise');
  const edTargets = resolveAnimationTargets(editorial, buildResolvedAnimationContext(editorial));
  assert.equal(edTargets.inactive.clipPath, 'inset(0% 0% 100% 0%)');
  assert.equal(edTargets.active.clipPath, 'inset(0% 0% 0% 0%)');
});
