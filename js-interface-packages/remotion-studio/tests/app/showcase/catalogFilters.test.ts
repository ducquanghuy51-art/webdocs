import {describe, expect, it} from 'vitest';
import {
  COMPONENT_LIBRARY_LABELS,
  filterShowcaseItems,
  getExampleTrack,
  getItemAspectLabel,
  getItemPlatformBadges,
  groupComponentsByLibrary,
  groupExamplesByTrack,
  hasCustomBackendHelpers,
} from '../../../src/app/showcase/catalogFilters';
import {SHOWCASE_ITEMS} from '../../../src/app/showcase/registry';

describe('Showcase catalogFilters helpers', () => {
  it('separates components and examples cleanly via mode filter', () => {
    const components = filterShowcaseItems(SHOWCASE_ITEMS, {mode: 'components'});
    const examples = filterShowcaseItems(SHOWCASE_ITEMS, {mode: 'examples'});

    expect(components.every((item) => item.libraryId !== 'examples')).toBe(true);
    expect(examples.every((item) => item.libraryId === 'examples')).toBe(true);
    expect(components.length + examples.length).toBe(SHOWCASE_ITEMS.length);
  });

  it('filters examples by track, query, aspect, and backend helper status', () => {
    const thcs = filterShowcaseItems(SHOWCASE_ITEMS, {
      mode: 'examples',
      exampleTrack: 'thcs',
    });
    expect(thcs.length).toBeGreaterThanOrEqual(16);
    expect(thcs.every((item) => getExampleTrack(item) === 'thcs')).toBe(true);

    const verticalShorts = filterShowcaseItems(SHOWCASE_ITEMS, {
      mode: 'examples',
      query: 'PythagoreShorts',
      aspect: '9:16',
    });
    expect(verticalShorts.length).toBe(1);
    expect(getItemAspectLabel(verticalShorts[0]!)).toBe('9:16');
    expect(getItemPlatformBadges(verticalShorts[0]!)).toContain('9:16');

    const withHelpers = filterShowcaseItems(SHOWCASE_ITEMS, {
      mode: 'examples',
      backend: 'with-helpers',
    });
    expect(withHelpers.length).toBeGreaterThan(0);
    expect(withHelpers.every((item) => hasCustomBackendHelpers(item))).toBe(true);
  });

  it('groups examples into non-empty ordered tracks', () => {
    const groups = groupExamplesByTrack(SHOWCASE_ITEMS);
    expect(groups.map((g) => g.track)).toEqual([
      'fastcalc',
      'faststats',
      'thcs',
      'thpt',
      'hsg',
      'olympiad',
      'mixed',
    ]);
  });

  it('filters and groups component libraries cleanly', () => {
    const mathOnly = filterShowcaseItems(SHOWCASE_ITEMS, {
      mode: 'components',
      libraryId: 'math',
    });
    expect(mathOnly.length).toBeGreaterThan(0);
    expect(mathOnly.every((item) => item.libraryId === 'math')).toBe(true);

    const allComponents = filterShowcaseItems(SHOWCASE_ITEMS, {
      mode: 'components',
      libraryId: 'all',
    });
    const groups = groupComponentsByLibrary(allComponents);
    expect(groups.map((g) => g.libraryId)).toEqual(
      Object.keys(COMPONENT_LIBRARY_LABELS),
    );
  });

  it('populates audience, role, compatiblePackages, and sourceSlot for every item and hides dev-backend in end-user view', () => {
    for (const item of SHOWCASE_ITEMS) {
      expect(item.audience).toMatch(/^(end-user|author-advanced|dev-backend)$/);
      expect(item.role).toBeTruthy();
      expect(item.compatiblePackages.length).toBeGreaterThan(0);
      expect(item.sourceSlot).toBeTruthy();
    }

    const endUserOnly = filterShowcaseItems(SHOWCASE_ITEMS, {
      mode: 'components',
      audienceView: 'end-user',
    });
    const developerAll = filterShowcaseItems(SHOWCASE_ITEMS, {
      mode: 'components',
      audienceView: 'developer',
    });

    expect(endUserOnly.some((item) => item.audience === 'dev-backend')).toBe(false);
    expect(developerAll.some((item) => item.audience === 'dev-backend')).toBe(true);
    expect(developerAll.length).toBeGreaterThan(endUserOnly.length);

    const fastGeoItems = filterShowcaseItems(SHOWCASE_ITEMS, {
      mode: 'components',
      compatiblePackage: 'fastgeo',
    });
    expect(fastGeoItems.length).toBeGreaterThan(0);
    expect(fastGeoItems.every((item) => item.compatiblePackages.includes('fastgeo'))).toBe(true);
  });
});
