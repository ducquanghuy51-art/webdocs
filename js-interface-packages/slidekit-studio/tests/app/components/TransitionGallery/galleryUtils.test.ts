import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { TRANSITION_LIST, getTransitionPreset } from '../../../../src/lib/core/transitions/resolver';
import {
  buildTransitionExportSnippets,
  filterTransitionPresets,
  matchesOriginFilter,
} from '../../../../src/app/components/TransitionGallery/galleryUtils';

describe('Transition Gallery Studio — Pure Filter & Code Export Utilities', () => {
  it('filters all 32 presets accurately by category, origin, style, and search query', () => {
    const all = filterTransitionPresets(TRANSITION_LIST, {
      category: 'all',
      origin: 'all',
      style: 'all',
      query: '',
    });
    assert.equal(all.length, 32);

    const signatureOnly = filterTransitionPresets(TRANSITION_LIST, {
      category: 'all',
      origin: 'signature',
      style: 'all',
      query: '',
    });
    assert.equal(signatureOnly.length, 9);

    const keynote3d = filterTransitionPresets(TRANSITION_LIST, {
      category: 'spatial-3d',
      origin: 'keynote',
      style: 'all',
      query: '',
    });
    assert.ok(keynote3d.some((p) => p.id === 'cube-rotate'));
    assert.ok(keynote3d.some((p) => p.id === 'doorway'));
    assert.ok(!keynote3d.some((p) => p.id === 'drape-curtain'));

    const laserSearch = filterTransitionPresets(TRANSITION_LIST, {
      category: 'all',
      origin: 'all',
      style: 'blueprint-studio',
      query: 'laser',
    });
    assert.equal(laserSearch.length, 1);
    assert.equal(laserSearch[0].id, 'blueprint-scanline');

    assert.equal(matchesOriginFilter('both', 'keynote'), true);
    assert.equal(matchesOriginFilter('both', 'powerpoint'), true);
    assert.equal(matchesOriginFilter('signature', 'powerpoint'), false);
  });

  it('builds minimal default and rich custom MDX/JSX/JSON export snippets', () => {
    const cube = getTransitionPreset('cube-rotate');
    const defaultSnippets = buildTransitionExportSnippets(cube, {});
    assert.ok(defaultSnippets.mdxFrontmatter.includes('transition: "cube-rotate"'));
    assert.ok(!defaultSnippets.mdxFrontmatter.includes('transitionConfig:'));
    assert.ok(defaultSnippets.jsxDeck.includes('transition="cube-rotate"'));
    assert.ok(!defaultSnippets.jsxDeck.includes('transitionConfig='));

    const customSnippets = buildTransitionExportSnippets(cube, {
      durationMs: 920,
      direction: 'up',
      easing: 'cinema-expo',
      intensity: 1.25,
      accentColor: '#EA580C',
    });
    assert.ok(customSnippets.mdxFrontmatter.includes('durationMs: 920'));
    assert.ok(customSnippets.mdxFrontmatter.includes('direction: "up"'));
    assert.ok(customSnippets.jsxDeck.includes("easing: 'cinema-expo'"));
    assert.ok(customSnippets.jsxDeck.includes('intensity: 1.25'));

    const parsedJson = JSON.parse(customSnippets.jsonConfig);
    assert.equal(parsedJson.transition, 'cube-rotate');
    assert.equal(parsedJson.transitionConfig.accentColor, '#EA580C');

    const magicMoveSnippets = buildTransitionExportSnippets(getTransitionPreset('magic-move'), {});
    assert.ok(magicMoveSnippets.mdxFrontmatter.includes('<SlideMorphElement'));
  });
});
