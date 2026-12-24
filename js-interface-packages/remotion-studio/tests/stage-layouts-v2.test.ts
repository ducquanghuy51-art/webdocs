import { describe, expect, it } from 'vitest';
import { SPLIT_RATIO_PRESETS } from '../src/lib/layouts';
import {
  PLATFORM_PROFILES,
  VERTICAL_SHORT_SAFE_ZONE,
} from '../src/lib/video';
import { DEFAULT_STAGGER_FRAMES } from '../src/lib/video/templates/shared';

describe('plan-050 stage, 9:16 safe zone & layouts v2 standards', () => {
  it('enforces 9:16 social safe zone and max 4 vertical blocks across short platforms', () => {
    expect(VERTICAL_SHORT_SAFE_ZONE).toEqual({
      topPct: 12,
      bottomPct: 28,
      rightPct: 15,
      leftPct: 5,
    });

    for (const id of ['tiktok-9x16', 'youtube-shorts-9x16', 'facebook-reels-9x16'] as const) {
      const profile = PLATFORM_PROFILES[id];
      expect(profile.safeInsets.top).toBe(Math.round(1920 * 0.12));
      expect(profile.safeInsets.bottom).toBe(Math.round(1920 * 0.28));
      expect(profile.safeInsets.right).toBe(Math.round(1080 * 0.15));
      expect(profile.verticalBudget.maxVerticalBlocks).toBeLessThanOrEqual(4);
      expect(
        profile.verticalBudget.visualRatio +
          profile.verticalBudget.textRatio +
          profile.verticalBudget.whitespaceRatio,
      ).toBeCloseTo(1, 4);
    }
  });

  it('defines canonical split ratio presets and default stagger frames', () => {
    expect(SPLIT_RATIO_PRESETS['50/50']).toEqual([1, 1]);
    expect(SPLIT_RATIO_PRESETS['60/40']).toEqual([1.5, 1]);
    expect(SPLIT_RATIO_PRESETS['70/30']).toEqual([2.33, 1]);
    expect(SPLIT_RATIO_PRESETS.golden).toEqual([1.618, 1]);
    expect(DEFAULT_STAGGER_FRAMES).toBe(3);
  });
});
