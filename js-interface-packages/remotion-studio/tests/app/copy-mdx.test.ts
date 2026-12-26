import {describe, expect, it} from 'vitest';
import pkg from '../../package.json';
import {SHOWCASE_ITEMS} from '../../src/app/showcase/registry';
import {exampleMdx, templateMdx} from '../../src/app/studio/copyMdx';

const exportsMap = (pkg as {exports?: Record<string, string>}).exports ?? {};

/** Tách `import { X } from 'gói/đường'`, tra `exports` rồi nạp thật tệp đích. */
async function check(snippet: string) {
  const match = /^import \{ (\S+) \} from '([^']+)';/.exec(snippet);
  expect(match, snippet).not.toBeNull();
  const [, name, specifier] = match!;
  expect(specifier === pkg.name || specifier.startsWith(`${pkg.name}/`), specifier).toBe(true);
  const target = exportsMap[`.${specifier.slice(pkg.name.length)}`];
  expect(target, `${specifier} không có trong exports`).toBeTruthy();
  const loaded = (await import(/* @vite-ignore */ `../../${target.slice(2)}`)) as Record<string, unknown>;
  expect(loaded[name], `${specifier} không xuất ${name}`).toBeDefined();
}

describe('mã MDX cho sao chép', () => {
  const namesOf = (libraryId: string) => SHOWCASE_ITEMS.filter((item) => item.libraryId === libraryId).map((item) => item.name);

  it('mọi mẫu nhập được', async () => {
    const names = namesOf('templates');
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) await check(templateMdx(name));
  }, 120_000);

  it('mọi ví dụ nhập được', async () => {
    const names = namesOf('examples');
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) await check(exampleMdx(name));
  }, 120_000);
});
