import fs from 'fs';
import path from 'path';

/**
 * Nguồn alias duy nhất cho Vite, Vitest và webpack của Remotion CLI:
 * - `@/*` và `@lib/*` đọc từ `compilerOptions.paths` trong tsconfig.json;
 * - các gói nội bộ (12 gói fast* và 3 gói @webdocs/*) là các phụ thuộc `file:` trong
 *   package.json, đường dẫn con lấy từ trường `exports` của chính gói đó.
 *
 * `rootDir` do nơi gọi truyền vào vì Remotion CLI gộp tệp cấu hình thành CommonJS,
 * ở đó `import.meta.dirname` không có giá trị.
 */

/** @typedef {{specifier: string, target: string, isPrefix: boolean}} ModuleAlias */

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function readSourceAliases(rootDir) {
  const {paths} = readJson(path.join(rootDir, 'tsconfig.json')).compilerOptions;
  return Object.entries(paths).map(([specifier, [target]]) => {
    const isPrefix = specifier.endsWith('/*');
    return {
      specifier: isPrefix ? specifier.slice(0, -2) : specifier,
      target: path.resolve(rootDir, isPrefix ? target.slice(0, -2) : target),
      isPrefix,
    };
  });
}

function readPackageAliases(rootDir) {
  const {dependencies} = readJson(path.join(rootDir, 'package.json'));
  return Object.entries(dependencies)
    .filter(([, version]) => version.startsWith('file:'))
    .flatMap(([packageName, version]) => {
      const packageDir = path.resolve(rootDir, version.slice('file:'.length));
      const {exports: exportMap} = readJson(path.join(packageDir, 'package.json'));
      return Object.entries(exportMap).map(([subpath, entry]) => ({
        specifier: path.posix.join(packageName, subpath),
        target: path.resolve(
          packageDir,
          typeof entry === 'string' ? entry : (entry.import ?? entry.default),
        ),
        isPrefix: false,
      }));
    });
}

/** @param {string} rootDir @returns {ModuleAlias[]} */
export function getModuleAliases(rootDir) {
  return [...readSourceAliases(rootDir), ...readPackageAliases(rootDir)];
}

/** @param {ModuleAlias[]} aliases @returns {{find: string | RegExp, replacement: string}[]} */
export function toViteAliases(aliases) {
  return aliases.map(({specifier, target, isPrefix}) => ({
    find: isPrefix ? specifier : new RegExp(`^${specifier.replaceAll('.', '\\.')}$`),
    replacement: target,
  }));
}

/** @param {ModuleAlias[]} aliases @returns {Record<string, string>} */
export function toWebpackAliases(aliases) {
  return Object.fromEntries(
    aliases.map(({specifier, target, isPrefix}) => [
      isPrefix ? specifier : `${specifier}$`,
      target,
    ]),
  );
}
