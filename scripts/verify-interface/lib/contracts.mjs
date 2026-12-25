import path from 'node:path';
import { loadData } from './load.mjs';

/** Hợp đồng và danh mục chung, nạp từ mã nguồn của ba gói dùng chung. */
export async function loadContracts(code) {
  const visuals = '@webdocs/domain-visuals';
  const data = await loadData(code, code.dirOf('studio-shell'), {
    corePrimitives: [`${visuals}/contracts`, 'CORE_PRIMITIVES'],
    nativePrimitives: [`${visuals}/contracts`, 'NATIVE_PRIMITIVES'],
    mediumProps: [`${visuals}/contracts`, 'PRIMITIVE_MEDIUM_PROPS'],
    nativeProps: [`${visuals}/contracts`, 'nativePropNames'],
    primitiveName: [`${visuals}/contracts`, 'primitiveComponentName'],
    templateFields: [`${visuals}/contracts`, 'templateFieldNames'],
    templateBase: [`${visuals}/contracts`, 'TEMPLATE_BASE_PROP_NAMES'],
    templateName: [`${visuals}/contracts`, 'templateComponentName'],
    componentName: [`${visuals}/contracts`, 'domainVisualComponentName'],
    prefix: [`${visuals}/contracts`, 'MEDIUM_PREFIX'],
    subjects: [`${visuals}/contracts`, 'DOMAIN_SUBJECTS'],
    layoutGroups: [`${visuals}/contracts`, 'LAYOUT_GROUPS'],
    layoutComponents: [`${visuals}/contracts`, 'LAYOUT_COMPONENTS'],
    layoutNativeProps: [`${visuals}/contracts`, 'LAYOUT_NATIVE_PROPS'],
    purposes: [`${visuals}/schemas`, 'CANONICAL_TEMPLATE_PURPOSES'],
    computeContract: [`${visuals}/schemas`, 'COMPUTE_VISUAL_CONTRACT'],
    schemas: [`${visuals}/schemas`, 'DOMAIN_VISUAL_SCHEMAS'],
    catalog: [`${visuals}/catalog`, 'DOMAIN_CATALOG_METADATA'],
    renderers: [`${visuals}/renderers`, 'CORE_RENDERER_REGISTRY'],
    getCoreRenderer: [`${visuals}/renderers`, 'getCoreRenderer'],
    lessons: [`${visuals}/lessons`, 'CANONICAL_UNIFIED_LESSONS'],
    themeIds: ['@webdocs/scene-renderer', 'CANONICAL_THEME_IDS'],
    themeSources: ['@webdocs/scene-renderer/theme', 'THEME_SOURCES'],
    targets: ['@webdocs/studio-shell', 'STUDIO_TARGETS'],
    swatches: ['@webdocs/studio-shell', 'CANONICAL_THEME_SWATCHES'],
    TemplateWorkbench: ['@webdocs/studio-shell', 'StudioTemplateWorkbench'],
    InspectorDrawer: ['@webdocs/studio-shell', 'StudioInspectorDrawer'],
    createElement: ['react', 'createElement'],
    renderToStaticMarkup: ['react-dom/server', 'renderToStaticMarkup'],
  });
  return { ...data, getRendererName: 'getCoreRenderer' };
}

/** Danh mục thật của một studio: 28 template và các thẻ primitive mà app hiển thị. */
export async function loadStudioData(code, studio) {
  const src = path.join(code.dirOf(studio.dir), 'src');
  const request = {};
  const files = {};
  for (const [label, name] of Object.entries(studio.data)) {
    const found = code.declaring(src, name);
    if (found.length !== 1) throw new Error(`${studio.dir}: cần đúng một nơi export ${name}, đang có ${found.length}. Nếu hằng này đổi tên, sửa bảng STUDIOS trong scripts/verify-interface/lib/studios.mjs.`);
    request[label] = [found[0], name];
    files[`${label}File`] = found[0];
  }
  return { ...(await loadData(code, code.dirOf(studio.dir), request)), ...files };
}
