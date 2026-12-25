import fs from 'node:fs';
import path from 'node:path';
import {describe, expect, it} from 'vitest';
import {getModuleAliases, toViteAliases, toWebpackAliases} from '../../scripts/module-aliases.mjs';

const ROOT_DIR = path.resolve(import.meta.dirname, '../..');
const PACKAGES_DIR = path.resolve(ROOT_DIR, '../../js-compute-packages');
const aliases = getModuleAliases(ROOT_DIR);
const webpackAliases = toWebpackAliases(aliases);

function resolveWithVite(specifier: string): string | undefined {
  const match = toViteAliases(aliases).find(({find}) =>
    typeof find === 'string'
      ? specifier === find || specifier.startsWith(`${find}/`)
      : find.test(specifier),
  );
  return match && specifier.replace(match.find, match.replacement);
}

describe('Nguồn alias chung của Vite, Vitest và Remotion CLI', () => {
  it('đủ mọi gói fast* đang có trong kho và 3 gói @webdocs/*', () => {
    const fastPackages = fs.readdirSync(PACKAGES_DIR).filter((name) => name.startsWith('fast'));
    expect(fastPackages).toHaveLength(12);
    for (const name of fastPackages) {
      expect(webpackAliases[`${name}$`]).toBe(path.join(PACKAGES_DIR, name, 'dist/index.js'));
      expect(webpackAliases[`${name}/svg$`]).toBe(
        path.join(PACKAGES_DIR, name, 'dist/drivers/svg/index.js'),
      );
    }
    for (const name of ['scene-renderer', 'domain-visuals', 'studio-shell']) {
      expect(webpackAliases[`@webdocs/${name}$`]).toBe(
        path.resolve(ROOT_DIR, '..', name, 'dist/index.js'),
      );
    }
  });

  it('mọi alias trỏ tới đường dẫn có thật', () => {
    const missing = aliases.filter(({target}) => !fs.existsSync(target));
    expect(missing).toEqual([]);
  });

  it('Vite và webpack phân giải mỗi tên về cùng một tệp', () => {
    for (const {specifier, target, isPrefix} of aliases) {
      if (!isPrefix) {
        expect(resolveWithVite(specifier)).toBe(target);
        expect(webpackAliases[`${specifier}$`]).toBe(target);
      }
    }
    expect(resolveWithVite('@/examples')).toBe(path.join(ROOT_DIR, 'examples'));
    expect(webpackAliases['@']).toBe(ROOT_DIR);
    expect(resolveWithVite('@remotion/player')).toBeUndefined();
  });
});
