import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  VIDEO_TRANSITION_KINDS,
  VideoTransitionTrack,
  evaluateTransitionEasing,
  resolveVideoTransitionStyle,
  type VideoTransitionEasing,
} from '../../../src/lib/video/navigation/transitions';
import {
  VIDEO_MOTION_PRESETS,
  VIDEO_TRANSITION_PRESETS,
  buildEasingCurvePath,
} from '../../../src/app/lab/motionRegistry';

describe('VideoTransitionTrack deterministic v2 presets (plan-071)', () => {
  it('supports 20 transition kinds including legacy fade, slide-up, and scale', () => {
    expect(VIDEO_TRANSITION_KINDS.length).toBe(20);
    expect(VIDEO_TRANSITION_KINDS).toContain('fade');
    expect(VIDEO_TRANSITION_KINDS).toContain('slide-up');
    expect(VIDEO_TRANSITION_KINDS).toContain('scale');
    expect(VIDEO_TRANSITION_PRESETS.length).toBe(20);
  });

  it('produces deterministic, NaN-free styles at progress 0, 0.5, 1 and reducedMotion', () => {
    for (const kind of VIDEO_TRANSITION_KINDS) {
      for (const p of [0, 0.5, 1]) {
        const s1 = resolveVideoTransitionStyle(kind, p, false, 'ease-out');
        const s2 = resolveVideoTransitionStyle(kind, p, false, 'ease-out');
        expect(s1).toEqual(s2);
        const serialized = JSON.stringify(s1);
        expect(serialized).not.toContain('NaN');
        expect(serialized).not.toContain('Infinity');
      }
      const rm = resolveVideoTransitionStyle(kind, 0.25, true, 'spring-soft');
      expect(rm.opacity).toBe(1);
      expect(rm.transform).toBe('none');
      expect(rm.clipPath).toBeUndefined();
      expect(rm.filter).toBeUndefined();

      const html = renderToStaticMarkup(
        <VideoTransitionTrack kind={kind} progress={0.5}>
          <span>Beat</span>
        </VideoTransitionTrack>,
      );
      expect(html).toContain('Beat');
      expect(html).not.toContain('NaN');
    }
  });

  it('evaluates all easing curves cleanly and builds valid SVG curve paths', () => {
    const easings: VideoTransitionEasing[] = ['linear', 'ease-out', 'ease-in-out', 'snappy', 'spring-soft'];
    for (const e of easings) {
      expect(evaluateTransitionEasing(e, 0)).toBe(0);
      expect(evaluateTransitionEasing(e, 1)).toBe(1);
      const mid = evaluateTransitionEasing(e, 0.5);
      expect(Number.isFinite(mid)).toBe(true);
      const d = buildEasingCurvePath(e);
      expect(d.startsWith('M ')).toBe(true);
      expect(d).not.toContain('NaN');
    }
  });

  it('registers all 15 @lib/core/motion wrappers and covers entrance, emphasis, exit', () => {
    const ids = new Set(VIDEO_MOTION_PRESETS.map((p) => p.id));
    expect(ids.size).toBe(VIDEO_MOTION_PRESETS.length);
    const coreCount = VIDEO_MOTION_PRESETS.filter((p) => p.id.startsWith('core-')).length;
    expect(coreCount).toBe(15);
    expect(VIDEO_MOTION_PRESETS.some((p) => p.phase === 'entrance')).toBe(true);
    expect(VIDEO_MOTION_PRESETS.some((p) => p.phase === 'emphasis')).toBe(true);
    expect(VIDEO_MOTION_PRESETS.some((p) => p.phase === 'exit')).toBe(true);
  });
});
