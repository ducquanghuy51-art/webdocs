// Ma trận tải thư viện: 12 id × chưa tải / đang tải / đã tải / chuyển qua lại / tải lỗi.
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENTRY = '/src/data/libraries/index.ts';

async function withLibraries(plugins, run) {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'silent',
    plugins,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    await run(await server.ssrLoadModule(ENTRY));
  } finally {
    await server.close();
  }
}

const runtimeItems = (library) =>
  library.majorGroups
    .filter((major) => major.pillarKind !== 'internal')
    .flatMap((major) => major.groups.flatMap((group) => group.items))
    .filter((item) => item.kind !== 'type');

await withLibraries([], async (api) => {
  const ids = api.JS_LIBRARIES.map((library) => library.id);
  assert.equal(ids.length, 12);
  for (const id of ids) {
    const eager = id === api.DEFAULT_LIBRARY_ID;
    const stub = api.getLibraryById(id);
    assert.equal(api.getLoadedLibraryById(id) !== undefined, eager, `${id}: trạng thái chưa tải`);
    assert.ok(api.countRuntimeApis(stub) > 0, `${id}: số API khi chưa tải`);

    const pending = api.loadLibraryById(id);
    assert.equal(api.getLoadedLibraryById(id) !== undefined, eager, `${id}: đang tải chưa được ghi cache`);
    const loaded = await pending;
    assert.equal(loaded.id, id);
    assert.ok(loaded.majorGroups.length > 0, `${id}: không có nhóm sau khi tải`);
    assert.equal(api.countRuntimeApis(loaded), runtimeItems(loaded).length, `${id}: manifest lệch catalog`);
    assert.equal(api.countRuntimeApis(loaded), api.countRuntimeApis(stub), `${id}: số đếm đổi sau khi tải`);
  }
  for (const id of [...ids, ...[...ids].reverse()]) {
    assert.equal(await api.loadLibraryById(id), api.getLibraryById(id), `${id}: chuyển qua lại phải dùng cache`);
  }
  console.log(`[PASS] library loading: ${ids.length}/12 id, chưa tải → đang tải → đã tải → chuyển qua lại`);
});

const broken = {
  name: 'broken-library',
  load(id) {
    if (id.endsWith('/data/libraries/fastcalc.ts')) throw new Error('mô phỏng tải lỗi');
  },
};

await withLibraries([broken], async (api) => {
  await assert.rejects(api.loadLibraryById('fastcalc'), /mô phỏng tải lỗi/);
  assert.equal(api.getLoadedLibraryById('fastcalc'), undefined, 'thư viện lỗi không được ghi cache');
  assert.equal((await api.loadLibraryById('fastgraph')).id, 'fastgraph', 'thư viện khác vẫn tải được');
  console.log('[PASS] library loading: tải lỗi bị báo ra và không ghi cache');
});
