import path from 'node:path';
import { walk } from '../lib/code.mjs';
import { LAYERS } from '../lib/studios.mjs';

const SUBJECTS = ['math', 'physics', 'chemistry', 'charts', 'code'];

export const imports = {
  id: 'imports',
  title: 'Hướng phụ thuộc: không ngược ngăn, không chéo môn, không chu trình (F-17)',
  run({ code, studios, contracts, report }) {
    for (const studio of studios) {
      const root = code.dirOf(studio.dir);
      const lib = path.join(root, 'src/lib');
      const order = [...LAYERS, studio.slot, 'app'];
      const placeOf = (file) => {
        const parts = path.relative(root, file).split(path.sep);
        if (parts[0] === 'examples') return ['app'];
        if (parts[0] !== 'src' || ['schema', 'server'].includes(parts[1])) return []; // schema và server có luật riêng ở tests/architecture.test.ts
        if (parts[1] !== 'lib') return ['app'];
        return parts.length > 3 ? parts.slice(2) : [];
      };
      const files = walk(lib);
      report.measure(`tệp ở ${studio.dir}`, files.length);
      const graph = new Map();
      for (const file of files) {
        const [layer, subject] = placeOf(file);
        const edges = new Set();
        for (const link of code.imports(file)) {
          const name = code.rel(file);
          if (link.star && path.basename(file) === 'index.ts') report.fail(`${name}:${link.line}`, 'export * làm lộ tên ngoài ý muốn; hãy liệt kê từng tên');
          if (link.reexport && layer === 'compute' && (!link.target || placeOf(link.target)[0] !== 'compute')) report.fail(`${name}:${link.line}`, `compute re-export "${link.specifier}"; compute chỉ export mã của chính nó`);
          if (link.reexport && layer === studio.slot && link.target && LAYERS.slice(0, 4).includes(placeOf(link.target)[0])) report.fail(`${name}:${link.line}`, `${studio.slot} re-export "${link.specifier}"; nơi dùng phải import thẳng từ ngăn gốc`);
          if (!link.target) continue;
          const [targetLayer, targetSubject] = placeOf(link.target);
          if (layer && targetLayer && order.indexOf(targetLayer) > order.indexOf(layer)) report.count('reverse-imports', name, `${layer} → ${targetLayer}`, link.line);
          if (layer === 'domains' && targetLayer === 'domains' && subject !== targetSubject && SUBJECTS.includes(subject) && SUBJECTS.includes(targetSubject)) report.count('cross-subject', name, `${subject} → ${targetSubject}`, link.line);
          if (!link.typeOnly && !link.dynamic && link.target.startsWith(lib + path.sep)) edges.add(link.target);
        }
        graph.set(file, edges);
        if (deprecated(code, file)) report.fail(code.rel(file), 'còn @deprecated; không giữ đường cũ, hãy xóa');
      }
      for (const group of cycles(graph)) for (const file of group) report.count('import-cycles', code.rel(file), 'nằm trong chu trình import');
    }
    compute({ code, studios, contracts, report });
  },
};

function deprecated(code, file) {
  if (!code.text(file).includes('@deprecated')) return false;
  let found = false;
  code.visit(file, (node) => {
    if (code.ts.getJSDocTags(node).some((tag) => tag.tagName.text === 'deprecated')) found = true;
  });
  return found;
}

/** Các nhóm tệp import vòng lẫn nhau (Tarjan, viết lặp vì chuỗi import dài). */
export function cycles(graph) {
  const index = new Map();
  const low = new Map();
  const open = new Set();
  const stack = [];
  const groups = [];
  for (const start of graph.keys()) {
    if (index.has(start)) continue;
    const work = [[start, null]];
    while (work.length) {
      const frame = work.at(-1);
      const [node] = frame;
      if (!frame[1]) {
        index.set(node, index.size);
        low.set(node, index.get(node));
        stack.push(node);
        open.add(node);
        frame[1] = [...(graph.get(node) ?? [])].values();
      }
      const { value: next, done } = frame[1].next();
      if (!done) {
        if (!index.has(next)) work.push([next, null]);
        else if (open.has(next)) low.set(node, Math.min(low.get(node), index.get(next)));
        continue;
      }
      work.pop();
      if (work.length) low.set(work.at(-1)[0], Math.min(low.get(work.at(-1)[0]), low.get(node)));
      if (low.get(node) !== index.get(node)) continue;
      const group = stack.splice(stack.indexOf(node));
      for (const member of group) open.delete(member);
      if (group.length > 1 || graph.get(node)?.has(node)) groups.push(group);
    }
  }
  return groups;
}

/** COMPUTE_VISUAL_CONTRACT: 12 gói tính toán có mặt ở ngăn compute và ở bộ ví dụ của từng studio. */
function compute({ code, studios, contracts, report }) {
  const { computeContract } = contracts;
  for (const studio of studios) {
    const root = code.dirOf(studio.dir);
    const dir = path.join(root, 'src/lib/compute');
    const present = new Set(walk(dir).map((file) => path.relative(dir, file).split(path.sep).join('/')));
    for (const file of computeContract.requiredComputeFiles) if (!present.has(file)) report.fail(`${studio.dir}/src/lib/compute/${file}`, 'thiếu tệp mà COMPUTE_VISUAL_CONTRACT yêu cầu');
    const exported = code.exportsOf(studio, path.join(dir, 'index.ts'));
    for (const name of computeContract.requiredComputeExports) if (!exported.has(name)) report.fail(`${studio.dir}/src/lib/compute/index.ts`, `chưa export ${name}`);
    for (const [label, folder] of [['compute', dir], ['ví dụ', path.join(root, 'examples/fast-compute-showcase')]]) {
      const files = walk(folder);
      const used = new Set(files.flatMap((file) => packagesIn(code, file)));
      report.measure(`gói tính toán ở ${label} của ${studio.dir}`, computeContract.computePackages.length);
      for (const name of computeContract.computePackages) {
        if (!used.has(name)) report.fail(`${code.rel(folder)}`, `không tệp nào import gói ${name}`);
      }
      for (const file of files) {
        code.visit(file, (node) => {
          if (code.ts.isIdentifier(node) && computeContract.forbiddenComputeExports.includes(node.text)) report.fail(`${code.rel(file)}:${code.line(node)}`, `còn tên cũ ${node.text}`);
        });
      }
    }
  }
}

/** Gói `fast*` mà tệp import, kể cả mã mẫu của sách viết trong chuỗi. */
function packagesIn(code, file) {
  const direct = code.imports(file).map((link) => link.specifier);
  const quoted = code.strings(file).flatMap(({ text }) => [...text.matchAll(/\b(?:from|import)\s*\(?\s*["'](fast[a-z]+)/g)].map((match) => match[1]));
  return [...direct, ...quoted].map((specifier) => specifier.split('/')[0]);
}
