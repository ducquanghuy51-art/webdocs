import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { renderToStaticMarkup } from 'react-dom/server';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'react' || specifier.startsWith('react/')) {
      return nextResolve(specifier, { ...context, parentURL: import.meta.url });
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.includes('?raw')) {
      return { format: 'module', source: 'export default "";', shortCircuit: true };
    }
    if (url.endsWith('.css')) {
      return { format: 'module', source: 'export default {};', shortCircuit: true };
    }
    if (url.endsWith('.md') || url.includes('.md?') || url.endsWith('.mdx') || url.includes('.mdx?')) {
      return { format: 'module', source: 'export default "";', shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});

const { SlideCoreRendererShell, SlideThemeProvider } = await import('../../../../src/lib');
const { DOMAIN_CATALOG_METADATA } = await import('@webdocs/domain-visuals/catalog');
const {
  SLIDE_DIAGRAM_ITEMS,
  buildDomainSlideSnippets,
  filterDomainCatalog,
} = await import('../../../../src/app/components/DomainCatalog/domainCatalogUtils');
const { DomainCatalogStudio } = await import(
  '../../../../src/app/components/DomainCatalog/DomainCatalogStudio'
);
const { CatalogApp } = await import('../../../../src/app/CatalogApp');

test('filterDomainCatalog filters by 5 subjects, 12 fast* packages, and Vietnamese accent-insensitive query', () => {
  assert.equal(filterDomainCatalog().length, 48);
  assert.equal(filterDomainCatalog(undefined, { domain: 'math' }).length, 12);
  assert.equal(filterDomainCatalog(undefined, { domain: 'charts' }).length, 13);
  assert.equal(filterDomainCatalog(undefined, { domain: 'physics' }).length, 10);
  assert.equal(filterDomainCatalog(undefined, { domain: 'chemistry' }).length, 10);
  assert.equal(filterDomainCatalog(undefined, { domain: 'code' }).length, 3);

  const fastStatsItems = filterDomainCatalog(undefined, { computePackage: 'faststats' });
  assert.equal(fastStatsItems.length, 15);

  const viMatch = filterDomainCatalog(undefined, { query: 'duong tron don vi' });
  assert.equal(viMatch.length, 1);
  assert.equal(viMatch[0].id, 'UnitCircleView');

  assert.equal(SLIDE_DIAGRAM_ITEMS.length, 7);

  const snippets = buildDomainSlideSnippets(viMatch[0], {
    theme: 'blueprint',
    animateOnStep: true,
    step: 2,
  });
  assert.match(snippets.jsx, /SlideUnitCircle/);
  assert.match(snippets.shell, /SlideCoreRendererShell/);
  assert.match(snippets.shell, /step=\{2\}/);
});

test('DomainCatalogStudio renders SSR cleanly without NaN or undefined', () => {
  const html = renderToStaticMarkup(<DomainCatalogStudio />);
  assert.match(html, /data-domain-catalog="slidekit"/);
  assert.match(html, /Domain Visuals \(48\)/);
  assert.match(html, /Diagrams \(7\)/);
  assert.doesNotMatch(html, /NaN|undefined/);
});

test('SlideCoreRendererShell renders all 48 DOMAIN_CATALOG_METADATA entries cleanly', () => {
  assert.equal(DOMAIN_CATALOG_METADATA.length, 48);
  for (const item of DOMAIN_CATALOG_METADATA) {
    const html = renderToStaticMarkup(
      <SlideThemeProvider theme="editorial">
        <SlideCoreRendererShell component={item.id} data={item.defaultProps} theme="editorial" />
      </SlideThemeProvider>,
    );
    assert.match(html, /data-medium="slide"/, `${item.id} must have data-medium="slide"`);
    assert.match(html, /<(svg|div|table)/, `${item.id} must render valid markup`);
    assert.doesNotMatch(html, /NaN|undefined/, `${item.id} must not contain NaN/undefined`);
  }
});

test('CatalogApp renders unified StudioShellLayout cleanly with 4 pillars', () => {
  const html = renderToStaticMarkup(<CatalogApp />);
  assert.match(html, /data-studio-shell="slidekit"/);
  for (const label of ['Tổng quan', 'Ví dụ', 'Mẫu dựng sẵn', 'Hình chuyên ngành', 'Khối cơ bản', 'Bố cục', 'Tính toán', 'Phòng thử nghiệm', 'Chế độ phát triển']) {
    assert.ok(html.includes(label), label);
  }
  assert.match(html, /Examples/);
  assert.match(html, /Templates/);
  assert.doesNotMatch(html, /Components \(5 ngăn\)/);
  assert.match(html, /Studio Lab/);
});
