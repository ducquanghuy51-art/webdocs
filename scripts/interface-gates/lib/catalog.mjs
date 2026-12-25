import { registerHooks } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Bản dist của domain-visuals còn import không có đuôi tệp (F-02, gói N3). Khi N3 xong thì xóa khối này.
registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context);
    } catch (error) {
      if (!specifier.startsWith('.') || !context.parentURL?.includes('/domain-visuals/dist/')) throw error;
      try {
        return next(`${specifier}.js`, context);
      } catch {
        return next(`${specifier}/index.js`, context);
      }
    }
  },
});

/** Danh mục chung mà cả ba app phải theo: 28 template và 48 hình. */
export async function loadCatalog(root) {
  const dist = path.join(root, 'js-interface-packages/domain-visuals/dist');
  const load = (file) => import(pathToFileURL(path.join(dist, file)).href);
  const [{ CANONICAL_TEMPLATE_PURPOSES }, { DOMAIN_CATALOG_METADATA }] = await Promise.all([
    load('schemas/index.js'),
    load('catalog.js'),
  ]);
  return {
    templates: CANONICAL_TEMPLATE_PURPOSES.map(({ id, pascalName, group, labelVi }) => ({ id, pascalName, group, label: labelVi })),
    domains: DOMAIN_CATALOG_METADATA.map(({ id, baseName, titleVi, defaultProps }) => ({ id, baseName, title: titleVi, defaultProps })),
  };
}
