import { describe, expect, it } from 'vitest';
import {
  MIN_TEXT_PX,
  VIDEO_THEMES,
  getContrastRatio,
  resolveModularFontSize,
  resolveSpacing,
  resolveSvgFontSize,
} from '../src/lib/core';
import {
  DEFAULT_STAGGER_FRAMES,
  MAX_BUILD_DURATION_FRAMES,
  MIN_HOLD_BEAT_FRAMES,
  resolveChoreographyBeat,
} from '../src/lib/video/templates/shared';

describe('design-001 v2.0 tokens, elevation, typography & choreography', () => {
  const allThemes = Object.entries(VIDEO_THEMES);

  it.each(allThemes)('%s has distinct L0/L1/L2 elevation and >= 4.5:1 text contrast', (_name, theme) => {
    expect(theme.colors.background).not.toBe(theme.colors.surface);
    expect(theme.colors.surface).not.toBe(theme.colors.surfaceElevated);
    expect(getContrastRatio(theme.colors.textPrimary, theme.colors.background)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(theme.colors.textPrimary, theme.colors.surface)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(theme.colors.textPrimary, theme.colors.surfaceElevated)).toBeGreaterThanOrEqual(4.5);
  });

  it('applies the video spacing density from the shared tuning, then the frame density', () => {
    expect(VIDEO_THEMES.modern.spacing).toEqual({
      4: 4,
      8: 12,
      12: 16,
      16: 24,
      24: 32,
      32: 48,
      48: 64,
      64: 64,
    });
    expect(resolveSpacing(VIDEO_THEMES.modern, 24, 'standard', 1)).toBe(32);
    expect(resolveSpacing(VIDEO_THEMES.modern, 24, 'spacious', 1)).toBe(40);
    expect(resolveSpacing(VIDEO_THEMES.modern, 24, 'dense', 1)).toBe(26);
    expect(resolveSpacing(VIDEO_THEMES.modern, 64, 'standard', 0.75)).toBe(48);
  });

  it('enforces video MIN_TEXT_PX, measureCh and Vietnamese lineHeights', () => {
    for (const [, theme] of allThemes) {
      expect(MIN_TEXT_PX.body).toBeGreaterThanOrEqual(24);
      expect(MIN_TEXT_PX.caption).toBeGreaterThanOrEqual(18);
      expect(MIN_TEXT_PX.figureLabel).toBeGreaterThanOrEqual(16);
      expect(theme.measureCh).toBeGreaterThanOrEqual(45);
      expect(theme.measureCh).toBeLessThanOrEqual(75);
      expect(theme.lineHeights.body).toBeGreaterThanOrEqual(1.48);
    }
  });

  it('computes DOM-SVG font parity and modular font sizes accurately', () => {
    expect(resolveSvgFontSize(18, 800, 400)).toBe(36);
    expect(resolveSvgFontSize(10, 800, 400, 16)).toBe(32);
    expect(resolveModularFontSize(24, 2, 1.25)).toBe(37.5);
  });

  it('computes 3-stage temporal choreography within build cap and hold beat', () => {
    const plan = resolveChoreographyBeat(150, 4);
    expect(DEFAULT_STAGGER_FRAMES).toBe(3);
    expect(plan.headerDelay).toBe(0);
    expect(plan.primaryDelay).toBeGreaterThan(plan.headerDelay);
    expect(plan.annotationDelay).toBeGreaterThan(plan.primaryDelay);
    expect(plan.buildEndFrame).toBeLessThanOrEqual(MAX_BUILD_DURATION_FRAMES);
    expect(plan.holdBeatFrames).toBeGreaterThanOrEqual(MIN_HOLD_BEAT_FRAMES);
    expect(plan.isHoldBeatSatisfied).toBe(true);
  });
});
