import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  EASING_CURVES,
  clampDurationMs,
  clampIntensity,
  clampPlaybackRate,
  resolveAxisDirection,
  resolveEffectiveDurationSec,
  resolveTransitionMotion,
} from '../../../../src/lib/core/transitions/easing';
import { buildMorphLayoutId } from '../../../../src/lib/slide/navigation/transitions/SlideMorphElement';
import {
  TRANSITION_LIST,
  TRANSITION_PRESETS,
  VALID_TRANSITION_NAMES,
  buildDynamicStageVariants,
  buildResolvedTransitionContext,
  getTransitionGroups,
  getTransitionPreset,
  resolveEffectiveTransitionPreset,
} from '../../../../src/lib/core/transitions/resolver';
import { isIncomingRevealSplitKind } from '../../../../src/lib/slide/navigation/overlays/SignatureOverlays';
import type { TransitionName } from '../../../../src/lib/core/transitions/types';

describe('Transition Engine v2 — Full 32-Preset Catalog Integrity (Phase T4 Complete)', () => {
  it('contains all 32 presets across all 5 groups with unique IDs and valid metadata', () => {
    const requiredIds: TransitionName[] = [
      // Subtle & Editorial (6)
      'directional-slide',
      'cross-dissolve',
      'fade-through-black',
      'fade-scale',
      'vertical-lift',
      'none',
      // Mechanical — PPT & Keynote (7)
      'push',
      'cover',
      'reveal',
      'wipe-linear',
      'split-curtain',
      'clock-sweep',
      'blinds-louvers',
      // Spatial 3D — Keynote & PPT 3D (7)
      'cube-rotate',
      'flip-card',
      'doorway',
      'page-curl-peel',
      'revolve-swing',
      'carousel-orbit',
      'drape-curtain',
      // Continuity & Magic Move (3)
      'magic-move',
      'pan-canvas',
      'match-zoom-portal',
      // Ultra-Aesthetic Signature & Avant-Garde (9)
      'iris-aperture',
      'zoom-blur',
      'glass-prism-refract',
      'editorial-slit-shutter',
      'liquid-ink-bloom',
      'kinetic-chromatic-warp',
      'blueprint-scanline',
      'parallax-depth-deck',
      'origami-fold',
    ];

    assert.equal(TRANSITION_LIST.length, 32);
    assert.equal(VALID_TRANSITION_NAMES.size, 32);

    for (const id of requiredIds) {
      assert.ok(VALID_TRANSITION_NAMES.has(id), `Missing transition ID: ${id}`);
      const preset = getTransitionPreset(id);
      assert.equal(preset.id, id);
      assert.ok(preset.name.length > 0);
      assert.ok(preset.variants && preset.transition);
      assert.equal(typeof preset.resolveVariants, 'function');
    }
  });

  it('groups presets cleanly by category with exact 32-preset counts (6 / 7 / 7 / 3 / 9)', () => {
    const groups = getTransitionGroups();
    const byId = Object.fromEntries(groups.map((g) => [g.category.id, g.presets.length]));
    assert.equal(byId.subtle, 6);
    assert.equal(byId.mechanical, 7);
    assert.equal(byId['spatial-3d'], 7);
    assert.equal(byId.continuity, 3);
    assert.equal(byId.signature, 9);
  });

  it('assigns proper render modes and splitPanelKind routing for all Signature & 3D effects', () => {
    assert.equal(TRANSITION_PRESETS['directional-slide'].renderMode, 'concurrent');
    assert.equal(TRANSITION_PRESETS['fade-through-black'].renderMode, 'wait');
    assert.equal(TRANSITION_PRESETS['cube-rotate'].renderMode, 'concurrent-3d');
    assert.equal(TRANSITION_PRESETS['parallax-depth-deck'].renderMode, 'concurrent-3d');
    assert.equal(TRANSITION_PRESETS['magic-move'].renderMode, 'magic-move');
    assert.equal(TRANSITION_PRESETS['zoom-blur'].renderMode, 'concurrent');

    // Outgoing-split overlays
    assert.equal(TRANSITION_PRESETS.doorway.splitPanelKind, 'doorway');
    assert.equal(TRANSITION_PRESETS['blinds-louvers'].splitPanelKind, 'blinds-louvers');
    assert.equal(TRANSITION_PRESETS['page-curl-peel'].splitPanelKind, 'page-curl-peel');
    assert.equal(TRANSITION_PRESETS['drape-curtain'].splitPanelKind, 'drape-curtain');
    assert.equal(TRANSITION_PRESETS['editorial-slit-shutter'].splitPanelKind, 'editorial-slit-shutter');
    assert.equal(TRANSITION_PRESETS['origami-fold'].splitPanelKind, 'origami-fold');

    // Incoming-reveal Signature FX stages
    assert.equal(isIncomingRevealSplitKind('iris-aperture'), true);
    assert.equal(isIncomingRevealSplitKind('glass-prism-refract'), true);
    assert.equal(isIncomingRevealSplitKind('liquid-ink-bloom'), true);
    assert.equal(isIncomingRevealSplitKind('kinetic-chromatic-warp'), true);
    assert.equal(isIncomingRevealSplitKind('blueprint-scanline'), true);
    assert.equal(isIncomingRevealSplitKind('origami-fold'), false);
    assert.equal(isIncomingRevealSplitKind('editorial-slit-shutter'), false);
    assert.equal(isIncomingRevealSplitKind('doorway'), false);
  });

  it('scopes SlideMorphElement layoutIds safely by namespace', () => {
    assert.equal(buildMorphLayoutId('deck-a', 'mm-title'), 'deck-a::mm-title');
    assert.equal(buildMorphLayoutId('deck-b', 'mm-title'), 'deck-b::mm-title');
    assert.equal(buildMorphLayoutId('  ', 'hero'), 'slide-kit-morph::hero');
  });

  it('falls back cleanly to directional-slide for unknown transition names', () => {
    const fallback = getTransitionPreset('non-existent' as TransitionName);
    assert.equal(fallback.id, 'directional-slide');
  });
});

describe('Transition Engine v2 — Duration, Clamping & Slow-Mo PlaybackRate', () => {
  it('clamps durationMs to [120, 2400] while preserving explicit 0ms', () => {
    assert.equal(clampDurationMs(40, 420), 120);
    assert.equal(clampDurationMs(5000, 420), 2400);
    assert.equal(clampDurationMs(650.6, 420), 651);
    assert.equal(clampDurationMs(0, 420), 0);
    assert.equal(clampDurationMs(undefined, 0), 0);
  });

  it('clamps playbackRate to [0.2, 2] and intensity to [0.5, 1.5]', () => {
    assert.equal(clampPlaybackRate(0.05), 0.2);
    assert.equal(clampPlaybackRate(0.25), 0.25);
    assert.equal(clampPlaybackRate(5), 2);
    assert.equal(clampIntensity(0.1), 0.5);
    assert.equal(clampIntensity(2.4), 1.5);
  });

  it('scales effective duration accurately with slow-motion playbackRate', () => {
    assert.equal(resolveEffectiveDurationSec(420, { playbackRate: 1 }), 0.42);
    assert.equal(resolveEffectiveDurationSec(420, { playbackRate: 0.25 }), 1.68);
    assert.equal(resolveEffectiveDurationSec(420, { playbackRate: 0.5 }), 0.84);
    assert.equal(resolveEffectiveDurationSec(420, { playbackRate: 1.5 }), 0.28);
    assert.equal(resolveEffectiveDurationSec(0, { playbackRate: 0.25 }), 0);
  });

  it('builds tween and spring motion configs that honor slow-mo playbackRate', () => {
    const tweenSlow = resolveTransitionMotion(400, 'apple-quint', {
      playbackRate: 0.25,
    }) as Record<string, unknown>;
    assert.equal(tweenSlow.duration, 1.6);
    assert.deepEqual(tweenSlow.ease, EASING_CURVES['apple-quint'].bezier);

    const springNormal = resolveTransitionMotion(400, 'spring-snappy', {
      playbackRate: 1,
    }) as Record<string, unknown>;
    assert.equal(springNormal.type, 'spring');
    assert.equal(springNormal.stiffness, EASING_CURVES['spring-snappy'].spring?.stiffness);

    const springSlow = resolveTransitionMotion(400, 'spring-snappy', {
      playbackRate: 0.25,
    }) as Record<string, unknown>;
    assert.equal(springSlow.type, 'spring');
    assert.equal(springSlow.duration, 1.6);
  });
});

describe('Transition Engine v2 — Direction Resolution, 3D, Continuity & Signature Optics', () => {
  it('follows preset defaultDirection on forward (+1) and mirrors on backward (-1)', () => {
    assert.equal(resolveAxisDirection(1, 'auto', 'left'), 'left');
    assert.equal(resolveAxisDirection(-1, 'auto', 'left'), 'right');
    assert.equal(resolveAxisDirection(1, 'auto', 'up'), 'up');
    assert.equal(resolveAxisDirection(-1, 'auto', 'up'), 'down');
    assert.equal(resolveAxisDirection(1, 'auto', 'right'), 'right');
    assert.equal(resolveAxisDirection(-1, 'auto', 'right'), 'left');
  });

  it('reverses Focal Zoom Portal scale direction cleanly between forward and backward navigation', () => {
    const portal = getTransitionPreset('match-zoom-portal');
    const variants = buildDynamicStageVariants(portal);

    const fwdCtx = buildResolvedTransitionContext(portal, 1);
    const bwdCtx = buildResolvedTransitionContext(portal, -1);

    const fwdEnter = (variants.enter as (c: typeof fwdCtx) => Record<string, unknown>)(fwdCtx);
    const fwdExit = (variants.exit as (c: typeof fwdCtx) => Record<string, unknown>)(fwdCtx);
    const bwdEnter = (variants.enter as (c: typeof bwdCtx) => Record<string, unknown>)(bwdCtx);
    const bwdExit = (variants.exit as (c: typeof bwdCtx) => Record<string, unknown>)(bwdCtx);

    assert.ok((fwdEnter.scale as number) < 1);
    assert.ok((fwdExit.scale as number) > 1);
    assert.ok((bwdEnter.scale as number) > 1);
    assert.ok((bwdExit.scale as number) < 1);
  });

  it('locks opposite hinge edges on 3D Cube across horizontal and vertical axes with shading', () => {
    const cube = getTransitionPreset('cube-rotate');
    assert.ok(cube.shading && cube.shading.enterFrom > 0 && cube.shading.exitTo > 0);
    const variants = buildDynamicStageVariants(cube);

    const leftCtx = buildResolvedTransitionContext(cube, 1, { direction: 'left' });
    const leftEnter = (variants.enter as (c: typeof leftCtx) => Record<string, unknown>)(leftCtx);
    const leftExit = (variants.exit as (c: typeof leftCtx) => Record<string, unknown>)(leftCtx);
    assert.equal(leftEnter.transformOrigin, '0% 50%');
    assert.equal(leftEnter.rotateY, 90);
    assert.equal(leftExit.transformOrigin, '100% 50%');
    assert.equal(leftExit.rotateY, -90);

    const upCtx = buildResolvedTransitionContext(cube, 1, { direction: 'up' });
    const upEnter = (variants.enter as (c: typeof upCtx) => Record<string, unknown>)(upCtx);
    const upExit = (variants.exit as (c: typeof upCtx) => Record<string, unknown>)(upCtx);
    assert.equal(upEnter.transformOrigin, '50% 0%');
    assert.equal(upEnter.rotateX, -90);
    assert.equal(upExit.transformOrigin, '50% 100%');
    assert.equal(upExit.rotateX, 90);
  });

  it('builds VisionOS Spatial Depth Stack 3D recession and Anamorphic Focus Pull optics cleanly', () => {
    const depth = getTransitionPreset('parallax-depth-deck');
    const depthVariants = buildDynamicStageVariants(depth);
    const depthCtx = buildResolvedTransitionContext(depth, 1);
    const depthExit = (depthVariants.exit as (c: typeof depthCtx) => Record<string, unknown>)(depthCtx);
    assert.equal(depthExit.scale, 0.9);
    assert.equal(depthExit.rotateX, 6.5);

    const pull = getTransitionPreset('zoom-blur');
    const pullVariants = buildDynamicStageVariants(pull);
    const pullCtx = buildResolvedTransitionContext(pull, 1);
    const pullCenter = (pullVariants.center as (c: typeof pullCtx) => Record<string, unknown>)(pullCtx);
    assert.equal(pullCenter.filter, 'blur(0px) contrast(1) saturate(1)');
  });

  it('places outgoing above incoming on Reveal (Uncover) and supplies conic mask on Clock Sweep', () => {
    const reveal = getTransitionPreset('reveal');
    const revealVariants = buildDynamicStageVariants(reveal);
    const ctx = buildResolvedTransitionContext(reveal, 1);
    const enterTarget = (revealVariants.enter as (c: typeof ctx) => Record<string, unknown>)(ctx);
    const exitTarget = (revealVariants.exit as (c: typeof ctx) => Record<string, unknown>)(ctx);
    assert.equal(enterTarget.zIndex, 10);
    assert.equal(exitTarget.zIndex, 20);

    const clock = getTransitionPreset('clock-sweep');
    const clockStyle = clock.resolveLayerStyle?.(buildResolvedTransitionContext(clock, 1));
    assert.ok(
      typeof clockStyle?.maskImage === 'string' &&
        clockStyle.maskImage.includes('--slide-sweep-angle'),
    );

    const fadeColor = getTransitionPreset('fade-through-black');
    assert.equal(
      fadeColor.resolveStageBackdrop?.(buildResolvedTransitionContext(fadeColor, 1)),
      '#07090F',
    );
    assert.equal(
      fadeColor.resolveStageBackdrop?.(
        buildResolvedTransitionContext(fadeColor, 1, { accentColor: '#FAF8F4' }),
      ),
      '#FAF8F4',
    );
  });
});

describe('Transition Engine v2 — Reduced Motion, Print Mode & Concurrent Z-Index Layering', () => {
  it('forces Instant Cut (none, 0ms) when printMode is enabled', () => {
    const resolved = resolveEffectiveTransitionPreset('liquid-ink-bloom', { printMode: true });
    assert.equal(resolved.preset.id, 'none');
    assert.equal(resolved.fallbackApplied, true);
    assert.equal(resolved.overrideDurationMs, 0);

    const ctx = buildResolvedTransitionContext(
      resolved.preset,
      1,
      { playbackRate: 0.25 },
      resolved.overrideDurationMs,
    );
    assert.equal(ctx.durationSec, 0);
  });

  it('downgrades 3D, split, Magic Move, and all Signature transitions to cross-dissolve (180ms) under prefers-reduced-motion', () => {
    for (const id of [
      'cube-rotate',
      'doorway',
      'page-curl-peel',
      'drape-curtain',
      'magic-move',
      'iris-aperture',
      'glass-prism-refract',
      'editorial-slit-shutter',
      'liquid-ink-bloom',
      'kinetic-chromatic-warp',
      'blueprint-scanline',
      'parallax-depth-deck',
      'origami-fold',
    ] as TransitionName[]) {
      const resolved = resolveEffectiveTransitionPreset(id, { reducedMotion: true });
      assert.equal(resolved.preset.id, 'cross-dissolve');
      assert.equal(resolved.fallbackApplied, true);
      assert.equal(resolved.overrideDurationMs, 180);
    }

    const noneResolved = resolveEffectiveTransitionPreset('none', { reducedMotion: true });
    assert.equal(noneResolved.preset.id, 'none');
    assert.equal(noneResolved.fallbackApplied, false);
  });
});
