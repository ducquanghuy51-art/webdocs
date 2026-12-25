import path from 'node:path';
import { APPROVED_COUNTS } from '../lib/studios.mjs';

const difference = (a, b) => a.filter((item) => !b.includes(item));

export const domains = {
  id: 'domains',
  title: '48 hình chuyên ngành: một nguồn vẽ, ba studio chỉ bọc lại (guide-008, mục 5)',
  run({ code, studios, contracts, report }) {
    const { catalog, renderers, schemas, computeContract, componentName, lessons, subjects } = contracts;
    const ids = catalog.map((item) => item.id);
    const home = 'domain-visuals/src';
    if (ids.length !== APPROVED_COUNTS.domains) report.fail(`${home}/catalog.ts`, `danh mục có ${ids.length} hình, đã duyệt ${APPROVED_COUNTS.domains}`);
    if (new Set(ids).size !== ids.length) report.fail(`${home}/catalog.ts`, 'danh mục có id trùng');
    const lists = { 'bộ vẽ (renderers)': renderers.map((item) => item.id), 'bảng kiểm dữ liệu (schemas)': Object.keys(schemas), 'COMPUTE_VISUAL_CONTRACT': [...computeContract.domainComponents] };
    for (const [label, list] of Object.entries(lists)) {
      for (const id of difference(ids, list)) report.fail(home, `${id} có trong danh mục nhưng thiếu ở ${label}`);
      for (const id of difference(list, ids)) report.fail(home, `${id} có ở ${label} nhưng thiếu trong danh mục`);
      if (new Set(list).size !== list.length) report.fail(home, `${label} có id trùng`);
    }
    for (const item of renderers) {
      const listed = catalog.find((other) => other.id === item.id);
      if (listed && listed.domain !== item.domain) report.fail(home, `${item.id}: danh mục ghi môn ${listed.domain}, bộ vẽ ghi ${item.domain}`);
    }
    for (const { id } of subjects) {
      const lesson = lessons.find((item) => item.subject === id);
      if (!lesson) report.fail(`${home}/lessons`, `môn ${id} chưa có bài học mẫu dùng chung`);
    }
    for (const lesson of lessons) for (const block of lesson.blocks) if (!ids.includes(block.component)) report.fail(`${home}/lessons`, `${lesson.id} dùng hình lạ ${block.component}`);

    for (const studio of studios) {
      const barrels = new Map(subjects.map(({ id }) => {
        const file = path.join(code.dirOf(studio.dir), 'src/lib/domains', id, 'index.ts');
        return [id, { file, exports: code.exportsOf(studio, file) }];
      }));
      for (const item of catalog) {
        const name = componentName(studio.medium, item.id);
        const barrel = barrels.get(item.domain);
        const found = barrel.exports.get(name);
        report.measure(`hình ở ${studio.dir}`);
        if (!found?.component) {
          report.fail(code.rel(barrel.file), `thiếu component ${name} bọc ${item.id}`);
          continue;
        }
        const locals = coreLocals(code, found.file, item.id);
        if (!locals.size) report.fail(code.rel(found.file), `${name} không import ${item.id} từ @webdocs/domain-visuals; ba studio phải dùng chung một nguồn vẽ`);
        else if (!code.jsx(found.file).some((element) => locals.has(element.name))) report.fail(code.rel(found.file), `${name} import ${item.id} nhưng không vẽ nó`);
      }
      for (const { file, exports } of barrels.values()) {
        for (const name of exports.keys()) {
          if (ids.includes(name)) report.fail(code.rel(file), `export thẳng ${name}; studio chỉ export ${componentName(studio.medium, name)}`);
          if (ids.includes(`${name.replace(/^Domain/, '')}View`) && name.startsWith('Domain')) report.fail(code.rel(file), `${name} là tên cũ, hãy xóa`);
        }
      }
      shell(code, studio, contracts, report);
    }
  },
};

/** Tên cục bộ mà tệp đặt cho hình import từ gói lõi. */
function coreLocals(code, file, id) {
  const { ts } = code;
  const locals = new Set();
  for (const statement of code.source(file).statements) {
    if (!ts.isImportDeclaration(statement) || !statement.moduleSpecifier.text.startsWith('@webdocs/domain-visuals')) continue;
    const bindings = statement.importClause?.namedBindings;
    if (bindings && ts.isNamedImports(bindings)) for (const item of bindings.elements) if (!item.isTypeOnly && (item.propertyName ?? item.name).text === id) locals.add(item.name.text);
  }
  return locals;
}

/** Vỏ `<Tiền tố>CoreRendererShell`: vẽ mọi hình theo id, công thức mặc định là KaTeX (design-003). */
function shell(code, studio, { prefix, getRendererName }, report) {
  const { ts } = code;
  const name = `${prefix[studio.medium]}CoreRendererShell`;
  const dir = path.join(code.dirOf(studio.dir), 'src/lib/domains');
  const [declared] = [...code.exportsOf(studio, path.join(dir, 'index.ts'))].filter(([key]) => key === name).map(([, value]) => value.file);
  if (!declared) {
    report.fail(`${studio.dir}/src/lib/domains/index.ts`, `chưa export ${name}`);
    return;
  }
  let latexMode;
  let picksRenderer = false;
  code.visit(declared, (node) => {
    if (ts.isBindingElement(node) && node.name.getText() === 'latexMode' && node.initializer && ts.isStringLiteralLike(node.initializer)) latexMode = node.initializer.text;
    if (ts.isCallExpression(node) && node.expression.getText() === getRendererName) picksRenderer = true;
  });
  if (latexMode !== 'svg-foreign-object') report.fail(code.rel(declared), `${name} phải đặt latexMode mặc định là 'svg-foreign-object' để công thức hiện bằng KaTeX, đang là ${latexMode ?? 'không đặt'}`);
  if (!picksRenderer) report.fail(code.rel(declared), `${name} không lấy hình qua ${getRendererName}()`);
}
