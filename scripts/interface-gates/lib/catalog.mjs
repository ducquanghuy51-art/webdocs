import path from 'node:path';
import { pathToFileURL } from 'node:url';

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
