import { describe, expect, it } from 'vitest';
import {
  ACADEMIC_PAPER_THEME,
  DARK_THEME,
  HIGH_CONTRAST_THEME,
  LIGHT_THEME,
  getContrastRatio,
  resolveModularFontSize,
  resolveSpacing,
  resolveSvgFontSize,
} from '../src/lib/core';
import {
  VIDEO_BLUEPRINT_THEME,
  VIDEO_CHALKBOARD_THEME,
  VIDEO_EDITORIAL_THEME,
  VIDEO_MODERN_THEME,
} from '../src/lib/video/themes';
import {
  DEFAULT_STAGGER_FRAMES,
  MAX_BUILD_DURATION_FRAMES,
  MIN_HOLD_BEAT_FRAMES,
  resolveChoreographyBeat,
} from '../src/lib/video/templates/shared';

describe('design-001 v2.0 tokens, elevation, typography & choreography', () => {
  const allThemes = [
    ['DARK_THEME', DARK_THEME],
    ['LIGHT_THEME', LIGHT_THEME],
    ['ACADEMIC_PAPER_THEME', ACADEMIC_PAPER_THEME],
    ['HIGH_CONTRAST_THEME', HIGH_CONTRAST_THEME],
    ['VIDEO_EDITORIAL_THEME', VIDEO_EDITORIAL_THEME],
    ['VIDEO_MODERN_THEME', VIDEO_MODERN_THEME],
    ['VIDEO_BLUEPRINT_THEME', VIDEO_BLUEPRINT_THEME],
    ['VIDEO_CHALKBOARD_THEME', VIDEO_CHALKBOARD_THEME],
  ] as const;

  it.each(allThemes)('%s has distinct L0/L1/L2 elevation and >= 4.5:1 text contrast', (_name, theme) => {
    expect(theme.colors.background).not.toBe(theme.colors.surface);
    expect(theme.colors.surface).not.toBe(theme.colors.surfaceElevated);
    expect(getContrastRatio(theme.colors.textPrimary, theme.colors.background)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(theme.colors.textPrimary, theme.colors.surface)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(theme.colors.textPrimary, theme.colors.surfaceElevated)).toBeGreaterThanOrEqual(4.5);
  });

  it('provides base-8px spacing scale and density multipliers', () => {
    expect(DARK_THEME.layout.spacing).toEqual({
      s1: 4,
      s2: 8,
      s3: 12,
      s4: 16,
      s5: 24,
      s6: 32,
      s7: 48,
      s8: 64,
    });
    expect(resolveSpacing(DARK_THEME, 's5', 'standard', 1)).toBe(24);
    expect(resolveSpacing(DARK_THEME, 's5', 'spacious', 1)).toBe(30);
    expect(resolveSpacing(DARK_THEME, 's5', 'dense', 1)).toBe(19);
    expect(resolveSpacing(DARK_THEME, 's8', 'standard', 0.75)).toBe(48);
  });

  it('enforces video scaleFloors, measureMaxCh and Vietnamese lineHeights', () => {
    for (const [, theme] of allThemes) {
      expect(theme.typography.scaleFloors.minBodyPx).toBeGreaterThanOrEqual(24);
      expect(theme.typography.scaleFloors.minCaptionPx).toBeGreaterThanOrEqual(18);
      expect(theme.typography.scaleFloors.minSvgLabelPx).toBeGreaterThanOrEqual(16);
      expect(theme.typography.measureMaxCh).toBeGreaterThanOrEqual(45);
      expect(theme.typography.measureMaxCh).toBeLessThanOrEqual(75);
      expect(theme.typography.lineHeights.body).toBeGreaterThanOrEqual(1.48);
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
