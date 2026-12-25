import { performance } from 'node:perf_hooks';
import { createServer } from 'vite';

const warmupsPerQuery = 5;
const samplesPerQuery = 20;
const queryCases = [
  { query: 'VectorInput', expectedItem: 'fastgeo-computetripleproduct' },
  { query: 'computeTripleProduct', expectedItem: 'fastgeo-computetripleproduct' },
  { query: 'MathValue', expectedItem: 'fastgeo-computetripleproduct' },
  { query: 'tinh duong tron', expectedItem: null },
  { query: 'getTheme', expectedItem: null },
  { query: 'codex-no-result-2026', expectedItem: null },
];

const vite = await createServer({
  configFile: './vite.config.ts',
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const search = await vite.ssrLoadModule('/src/utils/apiSearch.ts');
  const catalog = await vite.ssrLoadModule('/src/data/libraries/index.ts');
  const libraries = await Promise.all(catalog.JS_LIBRARIES.map(({ id }) => catalog.loadLibraryById(id)));
  const items = libraries.flatMap((library) =>
    library.majorGroups.flatMap((majorGroup) => majorGroup.groups.flatMap((group) => group.items))
  );

  const smoke = queryCases.map(({ query, expectedItem }) => {
    const normalized = search.normalizeApiSearchText(query);
    const matches = items.filter((item) => search.getApiSearchMatch(item, normalized));
    const expectedFound = expectedItem
      ? matches.some((item) => item.id === expectedItem)
      : query === 'codex-no-result-2026'
        ? matches.length === 0
        : matches.length > 0;
    return {
      query,
      matchCount: matches.length,
      expectedFound,
      matchedItemIds: expectedFound ? undefined : matches.slice(0, 12).map(({ id, name }) => ({ id, name })),
    };
  });

  const failedSmoke = smoke.filter(({ expectedFound }) => !expectedFound);
  if (failedSmoke.length > 0) {
    throw new Error(`Search smoke cases failed: ${JSON.stringify(failedSmoke)}`);
  }

  const samples = [];
  for (const { query } of queryCases) {
    const normalized = search.normalizeApiSearchText(query);
    for (let i = 0; i < warmupsPerQuery; i += 1) {
      for (const item of items) search.getApiSearchMatch(item, normalized);
    }
    for (let i = 0; i < samplesPerQuery; i += 1) {
      const start = performance.now();
      for (const item of items) search.getApiSearchMatch(item, normalized);
      samples.push(performance.now() - start);
    }
  }

  samples.sort((a, b) => a - b);
  const percentile = (p) => samples[Math.ceil(p * samples.length) - 1];
  const mean = samples.reduce((sum, sample) => sum + sample, 0) / samples.length;
  const round = (value) => Number(value.toFixed(3));
  const report = {
    environment: { node: process.version, platform: process.platform },
    catalog: { libraries: libraries.length, items: items.length },
    method: {
      warmupsPerQuery,
      samplesPerQuery,
      totalSamples: samples.length,
      operation: 'one normalized query scanned against every loaded catalog item',
    },
    searchSmoke: smoke,
    timingMs: {
      min: round(samples[0]),
      median: round(percentile(0.5)),
      mean: round(mean),
      p95: round(percentile(0.95)),
      max: round(samples.at(-1)),
      targetP95: 100,
      targetPassed: percentile(0.95) < 100,
    },
  };
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  if (!report.timingMs.targetPassed) process.exitCode = 1;
} finally {
  await vite.close();
}
