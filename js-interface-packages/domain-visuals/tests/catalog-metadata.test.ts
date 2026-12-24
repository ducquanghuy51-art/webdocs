import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  COMPUTE_VISUAL_CONTRACT,
  CORE_RENDERER_REGISTRY,
  DOMAIN_CATALOG_METADATA,
  DOMAIN_VISUAL_SCHEMAS,
  getCoreRenderer,
  getDomainCatalogByDomain,
  getDomainCatalogItem,
  validateDomainVisualData,
} from '../src/index.js';

const h = React.createElement;

test('DOMAIN_CATALOG_METADATA covers all 48 components and matches CORE_RENDERER_REGISTRY & DOMAIN_VISUAL_SCHEMAS', () => {
  assert.equal(DOMAIN_CATALOG_METADATA.length, 48);

  assert.equal(getDomainCatalogByDomain('math').length, 12);
  assert.equal(getDomainCatalogByDomain('charts').length, 13);
  assert.equal(getDomainCatalogByDomain('physics').length, 10);
  assert.equal(getDomainCatalogByDomain('chemistry').length, 10);
  assert.equal(getDomainCatalogByDomain('code').length, 3);

  const registryIds = CORE_RENDERER_REGISTRY.map((r) => r.id).sort();
  const schemaIds = Object.keys(DOMAIN_VISUAL_SCHEMAS).sort();
  const catalogIds = DOMAIN_CATALOG_METADATA.map((c) => c.id).sort();

  assert.deepEqual(catalogIds, registryIds);
  assert.deepEqual(catalogIds, schemaIds);

  for (const item of DOMAIN_CATALOG_METADATA) {
    assert.equal(getDomainCatalogItem(item.id)?.id, item.id);
    assert.equal(getDomainCatalogItem(item.baseName)?.id, item.id);
    assert.ok(item.titleVi.length > 0);
    assert.ok(item.descriptionVi.length > 0);
    for (const pkg of item.computePackages) {
      assert.ok(
        COMPUTE_VISUAL_CONTRACT.computePackages.includes(pkg),
        `Unknown compute package "${pkg}" on ${item.id}`,
      );
    }
  }
});

test('Every DOMAIN_CATALOG_METADATA item passes schema validation and renders cleanly via getCoreRenderer', () => {
  for (const item of DOMAIN_CATALOG_METADATA) {
    const validation = validateDomainVisualData(item.id, item.defaultProps);
    assert.equal(validation.ok, true, `${item.id} defaultProps failed schema: ${validation.errors.join(', ')}`);

    const Renderer = getCoreRenderer(item.id);
    assert.ok(Renderer, `Missing core renderer for ${item.id}`);

    const html = renderToStaticMarkup(h(Renderer, { ...item.defaultProps, theme: 'editorial', progress: 1 }));
    assert.match(html, /<(svg|div|table)/, `${item.id} must render valid markup`);
    assert.doesNotMatch(html, /NaN|Infinity|undefined/, `${item.id} markup must not contain NaN/Infinity/undefined`);
  }
});
