import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANIMATION_LIST,
  getAnimationPreset,
} from '../../../../src/lib/core/animation/resolver';
import {
  ANIMATION_BACKDROP_OPTIONS,
  ANIMATION_SUBJECT_OPTIONS,
  DEFAULT_BUILD_ORDER_TRACKS,
  buildAnimationExportSnippets,
  filterAnimationPresets,
  formatAnimationOriginLabel,
  formatAnimationPhaseLabel,
  resolveRecommendedSubject,
} from '../../../../src/app/components/AnimationGallery/galleryUtils';

test('filterAnimationPresets returns all 42 animations with default criteria', () => {
  const results = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'all',
    origin: 'all',
    target: 'all',
    style: 'all',
    query: '',
  });
  assert.equal(results.length, 42);
});

test('filterAnimationPresets accurately filters by each of the 5 phases', () => {
  const entrance = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'entrance',
    origin: 'all',
    target: 'all',
    style: 'all',
    query: '',
  });
  const emphasis = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'emphasis',
    origin: 'all',
    target: 'all',
    style: 'all',
    query: '',
  });
  const exit = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'exit',
    origin: 'all',
    target: 'all',
    style: 'all',
    query: '',
  });
  const motionPath = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'motion-path',
    origin: 'all',
    target: 'all',
    style: 'all',
    query: '',
  });
  const signature = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'signature',
    origin: 'all',
    target: 'all',
    style: 'all',
    query: '',
  });

  assert.equal(entrance.length, 12);
  assert.equal(emphasis.length, 8);
  assert.equal(exit.length, 6);
  assert.equal(motionPath.length, 6);
  assert.equal(signature.length, 10);
});

test('filterAnimationPresets matches Keynote, PowerPoint, and Signature origins correctly', () => {
  const keynote = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'all',
    origin: 'keynote',
    target: 'all',
    style: 'all',
    query: '',
  });
  const powerpoint = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'all',
    origin: 'powerpoint',
    target: 'all',
    style: 'all',
    query: '',
  });
  const signature = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'all',
    origin: 'signature',
    target: 'all',
    style: 'all',
    query: '',
  });

  assert.ok(keynote.some((p) => p.id === 'anvil-impact'));
  assert.ok(keynote.some((p) => p.id === 'keynote-pop'));
  assert.ok(keynote.some((p) => p.id === 'line-draw-stroke'));
  assert.ok(powerpoint.some((p) => p.id === 'fly-in'));
  assert.ok(powerpoint.some((p) => p.id === 'path-arc-glide'));
  assert.ok(signature.length >= 10);
  assert.ok(signature.every((p) => p.origin === 'signature'));
});

test('filterAnimationPresets combines target subject, style compatibility, and text query', () => {
  const mathBlueprint = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'all',
    origin: 'all',
    target: 'math',
    style: 'blueprint-studio',
    query: 'math',
  });
  assert.ok(mathBlueprint.some((p) => p.id === 'math-term-unfold'));

  const wordBlurSearch = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'signature',
    origin: 'signature',
    target: 'text',
    style: 'obsidian-kinetic',
    query: 'word blur',
  });
  assert.equal(wordBlurSearch.length, 1);
  assert.equal(wordBlurSearch[0].id, 'kinetic-word-blur');

  const noMatch = filterAnimationPresets(ANIMATION_LIST, {
    phase: 'all',
    origin: 'all',
    target: 'all',
    style: 'all',
    query: 'non-existent-xyz-preset',
  });
  assert.equal(noMatch.length, 0);
});

test('buildAnimationExportSnippets generates clean JSX, SlideStepItem, specialized helper, and MDX/JSON', () => {
  const wordBlur = getAnimationPreset('kinetic-word-blur');
  const snippets = buildAnimationExportSnippets(
    wordBlur,
    {
      durationMs: 720,
      delayMs: 120,
      staggerMs: 65,
      direction: 'up',
      easing: 'cinema-expo',
      intensity: 1.2,
      accentColor: '#EA580C',
    },
    'on-step',
  );

  assert.ok(snippets.motionBlockJsx.includes('animation="kinetic-word-blur"'));
  assert.ok(snippets.motionBlockJsx.includes('durationMs: 720'));
  assert.ok(snippets.motionBlockJsx.includes('delayMs: 120'));
  assert.ok(snippets.motionBlockJsx.includes('staggerMs: 65'));
  assert.ok(snippets.stepItemJsx.includes('<SlideStepItem'));
  assert.ok(snippets.stepItemJsx.includes('animation="kinetic-word-blur"'));
  assert.equal(snippets.specializedHelperLabel, '<SlideKineticText />');
  assert.ok(snippets.specializedHelper.includes('mode="kinetic-word-blur"'));
  assert.ok(snippets.mdxAndJson.includes('"animation": "kinetic-word-blur"'));
  assert.ok(snippets.mdxAndJson.includes('"accentColor": "#EA580C"'));
});

test('buildAnimationExportSnippets selects specialized helpers for SVG, Motion Paths, Code, and Sequence', () => {
  const lineDraw = buildAnimationExportSnippets(getAnimationPreset('line-draw-stroke'), {}, 'on-mount');
  assert.equal(lineDraw.specializedHelperLabel, '<SlideSvgPathDraw />');
  assert.ok(lineDraw.specializedHelper.includes('<SlideSvgPathDraw'));

  const arcGlide = buildAnimationExportSnippets(getAnimationPreset('path-arc-glide'), {}, 'on-mount');
  assert.equal(arcGlide.specializedHelperLabel, '<SlideMotionPathTrack />');
  assert.ok(arcGlide.specializedHelper.includes('mode="arc"'));

  const orbitLoop = buildAnimationExportSnippets(getAnimationPreset('path-orbit-loop'), {}, 'loop');
  assert.equal(orbitLoop.specializedHelperLabel, '<SlideMotionPathTrack />');
  assert.ok(orbitLoop.specializedHelper.includes('mode="orbit"'));

  const codeSpotlight = buildAnimationExportSnippets(getAnimationPreset('code-line-spotlight'), {}, 'on-step');
  assert.equal(codeSpotlight.specializedHelperLabel, '<SlideCodeBlock />');
  assert.ok(codeSpotlight.specializedHelper.includes('stepHighlightMap'));

  const origami = buildAnimationExportSnippets(getAnimationPreset('origami-card-unfold'), {}, 'after-previous');
  assert.equal(origami.specializedHelperLabel, '<AnimationSequence />');
  assert.ok(origami.specializedHelper.includes('<AnimationSequence'));
});

test('metadata constants cover 5 Subject Sandboxes, 3 Theme Backdrops, and 4 Build Order tracks', () => {
  assert.equal(ANIMATION_SUBJECT_OPTIONS.length, 5);
  assert.equal(ANIMATION_BACKDROP_OPTIONS.length, 3);
  assert.equal(DEFAULT_BUILD_ORDER_TRACKS.length, 4);
  assert.equal(resolveRecommendedSubject('kinetic-word-blur'), 'typography');
  assert.equal(resolveRecommendedSubject('math-term-unfold'), 'math');
  assert.equal(resolveRecommendedSubject('line-draw-stroke'), 'svg-code');
  assert.equal(resolveRecommendedSubject('origami-card-unfold'), 'cards');
  assert.equal(formatAnimationOriginLabel('both'), 'Keynote · PPT');
  assert.equal(formatAnimationPhaseLabel('signature'), 'Signature');
});
