// Sổ đăng ký downstream của 12 gói (plan-084 GĐ5).
//   node scripts/downstream-register.mjs            cập nhật phần quét tự động
//   node scripts/downstream-register.mjs --check    fail khi sổ lệch mã nguồn hoặc thiếu owner
//   node scripts/downstream-register.mjs --release  thêm điều kiện phát hành major: đã xác nhận, không còn chỗ lỗi
// Chỉ đọc các dự án downstream.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const workspace = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(workspace, '..');
const registerPath = path.join(workspace, 'release/downstream-register.json');

const packages = fs.readdirSync(workspace).filter((name) => name.startsWith('fast')).sort();
const specifier = new RegExp(`(?:\\bfrom|\\bimport\\s*\\(|\\bimport)\\s*\\\\?["']((?:${packages.join('|')})(?:/[a-z-]+)?)\\\\?["']`, 'g');
const RENDER_KEYS = new Set(['themeId', 'background', 'scale', 'title', 'description', 'clear']);
const SKIP = new Set(['node_modules', 'dist', 'dist-libs', 'dist-test', 'build', 'coverage', '.git', '.next', 'out', '.pack', '_cache']);

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

/** Khóa tùy chọn mà renderSvg/renderCanvas 3.0.0 sẽ từ chối. */
function rejectedOptions(file, text) {
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const found = [];
  const visit = (node) => {
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && /^render(Svg|Canvas)$/.test(node.expression.text)) {
      const options = node.arguments[node.expression.text === 'renderSvg' ? 1 : 2];
      if (options && ts.isObjectLiteralExpression(options)) {
        for (const property of options.properties) {
          const key = property.name?.getText();
          if (key && !RENDER_KEYS.has(key)) {
            found.push({ line: source.getLineAndCharacterOfPosition(property.getStart()).line + 1, call: node.expression.text, key });
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

export function scan() {
  const projects = {};
  const entry = (name) => (projects[name] ??= { dependencies: [], importers: {}, breakingCalls: [] });
  for (const top of fs.readdirSync(repo, { withFileTypes: true })) {
    if (!top.isDirectory() || SKIP.has(top.name) || top.name === path.basename(workspace)) continue;
    for (const file of walk(path.join(repo, top.name))) {
      const relative = path.relative(repo, file).split(path.sep).join('/');
      const parts = relative.split('/');
      const name = parts[0] === 'js-interface-packages' ? `${parts[0]}/${parts[1]}` : parts[0];
      if (path.basename(file) === 'package.json') {
        const json = JSON.parse(fs.readFileSync(file, 'utf8'));
        const used = Object.keys({ ...json.dependencies, ...json.devDependencies, ...json.peerDependencies }).filter((d) => packages.includes(d));
        if (used.length > 0) entry(name).dependencies = [...new Set([...entry(name).dependencies, ...used])].sort();
        continue;
      }
      if (!/\.(tsx?|mts|cts|jsx?|mjs|cjs|mdx)$/.test(file)) continue;
      const text = fs.readFileSync(file, 'utf8');
      const specs = [...new Set([...text.matchAll(specifier)].map((match) => match[1]))].sort();
      if (specs.length === 0) continue;
      const own = name === parts[0] ? relative.slice(name.length + 1) : parts.slice(2).join('/');
      entry(name).importers[own] = specs;
      if (specs.some((spec) => /\/(svg|canvas)$/.test(spec))) {
        entry(name).breakingCalls.push(...rejectedOptions(file, text).map((hit) => ({ file: own, ...hit })));
      }
    }
  }
  const sorted = (object) => Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)));
  return sorted(Object.fromEntries(Object.entries(projects).map(([name, data]) => [name, { ...data, importers: sorted(data.importers) }])));
}

/** Lỗi của sổ so với kết quả quét; `release` thêm điều kiện phát hành. */
export function problems(register, scanned, { release = false } = {}) {
  const errors = [];
  for (const name of new Set([...Object.keys(scanned), ...Object.keys(register.projects)])) {
    const known = register.projects[name];
    if (!known) errors.push(`${name}: import gói nhưng chưa có trong sổ`);
    else if (!scanned[name]) errors.push(`${name}: có trong sổ nhưng không còn import gói`);
    else {
      if (JSON.stringify(known.scan) !== JSON.stringify(scanned[name])) errors.push(`${name}: sổ đã cũ; chạy npm run downstream:sync`);
      if (!known.owner) errors.push(`${name}: thiếu owner`);
      if (release && !['acknowledged', 'migrated'].includes(known.releaseAcknowledgement)) {
        errors.push(`${name}: chưa xác nhận phát hành (${known.releaseAcknowledgement})`);
      }
      if (release && scanned[name].breakingCalls.length > 0 && known.releaseAcknowledgement !== 'acknowledged') {
        errors.push(`${name}: còn ${scanned[name].breakingCalls.length} lời gọi sẽ lỗi với 3.0.0`);
      }
    }
  }
  return errors;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const register = JSON.parse(fs.readFileSync(registerPath, 'utf8'));
  const scanned = scan();
  const release = process.argv.includes('--release');
  if (!release && !process.argv.includes('--check')) {
    for (const [name, data] of Object.entries(scanned)) {
      register.projects[name] = { owner: '', releaseAcknowledgement: 'pending', ...register.projects[name], scan: data };
    }
    for (const name of Object.keys(register.projects)) if (!scanned[name]) delete register.projects[name];
    fs.writeFileSync(registerPath, `${JSON.stringify(register, null, 2)}\n`);
  }
  const errors = problems(register, scanned, { release });
  if (errors.length > 0) {
    console.error(`[FAIL] downstream register:\n${errors.map((e) => `  - ${e}`).join('\n')}`);
    process.exit(1);
  }
  const files = Object.values(scanned).reduce((sum, p) => sum + Object.keys(p.importers).length, 0);
  console.log(`[PASS] downstream register: ${Object.keys(scanned).length} dự án, ${files} file import`);
}
