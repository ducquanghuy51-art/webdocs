import path from 'node:path';
import { walk } from '../lib/code.mjs';
import { APPROVED_COUNTS } from '../lib/studios.mjs';

/** Thuộc tính React tự có, không thuộc từ điển. */
const REACT_PROPS = new Set(['key', 'ref']);

function countProps(report, rule, item, props, required, allowed) {
  for (const name of required) if (!props.includes(name)) report.count(rule, item, `thiếu ${name}`);
  for (const name of props) if (!allowed.includes(name) && !REACT_PROPS.has(name)) report.count(rule, item, `lạ ${name}`);
}

export const templates = {
  id: 'templates',
  title: '28 template: đủ mục đích, đúng nhóm, đúng tên và thuộc tính theo từ điển (TPL-1)',
  async run({ code, studios, contracts, studioData, report }) {
    const { purposes, templateName, templateFields, templateBase, componentName, catalog, prefix } = contracts;
    if (purposes.length !== APPROVED_COUNTS.templates) report.fail('domain-visuals/src/schemas', `danh mục có ${purposes.length} mục đích, đã duyệt ${APPROVED_COUNTS.templates}`);
    for (const studio of studios) {
      const { templates: registry, templatesFile } = await studioData(studio);
      const where = code.rel(templatesFile);
      const listed = registry.map((entry) => ({ id: entry.id ?? entry.purpose, ...entry }));
      const order = listed.map((entry) => entry.id).join(' ');
      if (order !== purposes.map((purpose) => purpose.id).join(' ')) {
        for (const { id } of purposes) if (!listed.some((entry) => entry.id === id)) report.fail(where, `thiếu template "${id}"`);
        for (const { id } of listed) if (!purposes.some((purpose) => purpose.id === id)) report.fail(where, `template "${id}" không có trong CANONICAL_TEMPLATE_PURPOSES`);
        report.fail(where, 'danh sách template khác thứ tự của CANONICAL_TEMPLATE_PURPOSES');
      }
      const drawn = new Set([...catalog.map((item) => componentName(studio.medium, item.id)), `${prefix[studio.medium]}CoreRendererShell`]);
      const templatesDir = path.join(code.dirOf(studio.dir), 'src/lib', studio.slot, 'templates');
      const groups = new Map();
      for (const purpose of purposes) {
        const entry = listed.find((item) => item.id === purpose.id);
        if (!entry) continue;
        report.measure(`template ở ${studio.dir}`);
        if (entry.group !== purpose.group) report.fail(where, `"${purpose.id}" ghi nhóm ${entry.group}, danh mục là ${purpose.group}`);
        if (typeof entry.component !== 'function' && typeof entry.component !== 'object') report.fail(where, `"${purpose.id}" chưa gắn component`);
        if (!groups.has(purpose.group)) groups.set(purpose.group, code.exportsOf(studio, path.join(templatesDir, purpose.group, 'index.ts')));
        const item = `${studio.dir}:${purpose.id}`;
        const expected = templateName(studio.medium, purpose.id);
        const found = groups.get(purpose.group).get(entry.componentName);
        if (!found) {
          report.fail(where, `"${purpose.id}" ghi ${entry.componentName} nhưng templates/${purpose.group}/index.ts không export tên này`);
          continue;
        }
        if (entry.componentName !== expected) report.count('template-props', item, `tên ${entry.componentName}, chuẩn là ${expected}`);
        const { required, optional, anyOf } = templateFields(studio.medium, purpose.id);
        const mandatory = ['title', 'eyebrow', 'subtitle', 'footer', ...required, ...(studio.medium === 'book' ? ['anchorId'] : [])];
        countProps(report, 'template-props', item, found.props, [...mandatory, ...anyOf], [...templateBase[studio.medium], ...required, ...optional]);
        if (purpose.group === 'stem') stem(code, found.file, templatesDir, drawn, item, report);
      }
      oneFolderPerPurpose(code, templatesDir, purposes, report);
    }
  },
};

/** Nhóm Chuyên ngành dùng 48 hình có sẵn, không tự vẽ SVG (guide-008, mục 6.2). */
function stem(code, file, templatesDir, drawn, item, report) {
  // Kể cả phần template tách sang tệp bên cạnh.
  const files = [file];
  for (const current of files) for (const { target } of code.imports(current)) if (target?.startsWith(templatesDir + path.sep) && /\.tsx$/.test(target) && !target.includes(`${path.sep}shared${path.sep}`) && !files.includes(target)) files.push(target);
  const elements = files.flatMap((current) => code.jsx(current));
  if (!elements.some((element) => drawn.has(element.name))) report.count('stem-figures', item, 'không dùng hình nào trong 48 hình');
  for (const element of elements) if (element.name === 'svg') report.count('stem-figures', item, 'tự vẽ <svg>', `${code.rel(element.file)}:${element.line}`);
}

/** Mỗi mục đích một mẫu duy nhất: không có bản sao theo style hay theme. */
function oneFolderPerPurpose(code, templatesDir, purposes, report) {
  const groups = new Set(purposes.map((purpose) => purpose.group));
  for (const file of walk(templatesDir)) {
    const [group, folder, ...rest] = path.relative(templatesDir, file).split(path.sep);
    if (!groups.has(group) || !rest.length) continue;
    if (!purposes.some((purpose) => purpose.id === folder && purpose.group === group)) report.fail(code.rel(file), `thư mục "${folder}" không phải mục đích của nhóm ${group}`);
    else if (rest.length > 1) report.fail(code.rel(file), 'template có thư mục con; mỗi mục đích chỉ một mẫu, theme đổi qua token');
  }
}

export const primitives = {
  id: 'primitives',
  title: '18 khối lõi và khối đặc thù: đúng tên, đúng thuộc tính, có trong app (PRI-1)',
  async run({ code, studios, contracts, studioData, report }) {
    const { corePrimitives, nativePrimitives, mediumProps, nativeProps, primitiveName, catalog, componentName } = contracts;
    const names = Object.keys(corePrimitives);
    if (names.length !== APPROVED_COUNTS.primitives) report.fail('domain-visuals/src/contracts/primitives.ts', `hợp đồng có ${names.length} khối lõi, đã duyệt ${APPROVED_COUNTS.primitives}`);
    const domainNames = new Set(studios.flatMap((studio) => catalog.map((item) => componentName(studio.medium, item.id))));
    for (const studio of studios) {
      const barrel = path.join(code.dirOf(studio.dir), 'src/lib/primitives/index.ts');
      const exported = code.exportsOf(studio, barrel);
      const inGroups = new Map(walk(path.dirname(barrel), /^index\.tsx?$/).filter((file) => file !== barrel).flatMap((file) => [...code.exportsOf(studio, file)]));
      const { catalog: entries, catalogFile } = await studioData(studio);
      const where = code.rel(catalogFile);
      const listed = entries.filter(studio.isPrimitive).map(studio.catalogName);
      const everything = entries.map(studio.catalogName);
      report.measure(`thẻ primitive ở ${studio.dir}`, listed.length);
      for (const id of new Set(entries.map((entry) => entry.id).filter((value, index, all) => all.indexOf(value) !== index))) report.fail(where, `id "${id}" bị khai hai lần`);
      for (const name of everything) if (domainNames.has(name)) report.fail(where, `${name} được viết tay trong danh mục; 48 hình phải lấy từ DOMAIN_CATALOG_METADATA`);

      for (const name of [...names, ...nativePrimitives[studio.medium].map((spec) => spec.name)]) {
        report.measure(`khối theo hợp đồng ở ${studio.dir}`);
        const expected = primitiveName(studio.medium, name);
        const item = `${studio.dir}:${name}`;
        const state = (has) => (has(expected) ? null : has(name) ? `đang mang tên ${name}, chuẩn là ${expected}` : `chưa có ${expected}`);
        const hidden = inGroups.get(expected)?.component && !exported.get(expected)?.component;
        const exportState = hidden ? `${expected} chưa có trong primitives/index.ts` : state((key) => exported.get(key)?.component);
        const listState = state((key) => listed.includes(key));
        if (exportState) report.count('primitive-contract', item, `component: ${exportState}`);
        if (listState) report.count('primitive-contract', item, `danh mục app: ${listState}`);
        const spec = corePrimitives[name];
        const found = exported.get(expected) ?? inGroups.get(expected) ?? exported.get(name);
        if (!spec || !found) continue;
        const shared = Object.keys(spec.props);
        countProps(report, 'primitive-contract', item, found.props, [...shared, 'className', 'style'], [...shared, 'className', 'style', ...mediumProps[studio.medium], ...nativeProps(studio.medium, name)]);
      }
    }
  },
};

export const layouts = {
  id: 'layouts',
  title: '5 nhóm layout: đúng tên vùng ở ba studio (LAY-1)',
  run({ code, studios, contracts, report }) {
    const { layoutGroups, layoutComponents, layoutNativeProps } = contracts;
    const groups = Object.keys(layoutGroups);
    if (groups.length !== APPROVED_COUNTS.layouts) report.fail('domain-visuals/src/contracts/layouts.ts', `hợp đồng có ${groups.length} nhóm, đã duyệt ${APPROVED_COUNTS.layouts}`);
    for (const studio of studios) {
      const barrel = path.join(code.dirOf(studio.dir), 'src/lib/layouts/index.ts');
      const exported = code.exportsOf(studio, barrel);
      for (const group of groups) {
        const name = layoutComponents[studio.medium][group];
        const found = exported.get(name);
        report.measure(`nhóm ở ${studio.dir}`);
        if (!found?.component) {
          report.fail(code.rel(barrel), `thiếu component ${name} của nhóm ${group}`);
          continue;
        }
        const regions = Object.keys(layoutGroups[group].regions);
        countProps(report, 'layout-regions', `${studio.dir}:${group}`, found.props, regions, [...regions, 'gap', 'className', 'style', ...Object.keys(layoutNativeProps[studio.medium][group] ?? {})]);
      }
    }
  },
};
