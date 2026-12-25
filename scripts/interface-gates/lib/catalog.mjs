import path from 'node:path';
import { pathToFileURL } from 'node:url';

/** Danh mục và bảng màu mà cả ba app phải theo: 28 template, 48 hình, bốn theme. Cần dist đã build của hai gói chung. */
export async function loadCatalog(root) {
  const packages = path.join(root, 'js-interface-packages');
  const load = (file) => import(pathToFileURL(path.join(packages, file)).href);
  const [{ CANONICAL_TEMPLATE_PURPOSES }, { DOMAIN_CATALOG_METADATA }, { THEME_SOURCES }] = await Promise.all([
    load('domain-visuals/dist/schemas/index.js'),
    load('domain-visuals/dist/catalog.js'),
    load('scene-renderer/dist/theme/index.js'),
  ]);
  return {
    // Bảng màu gốc, bản màn hình; chỉ lấy vai trò là một mã màu đặc.
    palette: Object.fromEntries(Object.entries(THEME_SOURCES).map(([id, { editions }]) => [id, Object.fromEntries(Object.entries(editions.screen.colors).filter(([, value]) => /^#[0-9a-f]{6}$/i.test(value)))])),
    templates: CANONICAL_TEMPLATE_PURPOSES.map(({ id, pascalName, group, labelVi }) => ({ id, pascalName, group, label: labelVi })),
    domains: DOMAIN_CATALOG_METADATA.map(({ id, baseName, titleVi, defaultProps }) => ({ id, baseName, title: titleVi, defaultProps })),
  };
}
