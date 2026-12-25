import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { LAYERS, PACKAGES_DIR, SHARED_PACKAGES } from './studios.mjs';

const SKIPPED = new Set(['node_modules', 'dist', 'dist-app', 'dist-libs', '__tests__', 'tests']);
const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
export const isFile = (file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile() ?? false;
export const isDir = (dir) => fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory() ?? false;

export function walk(dir, pattern = /\.tsx?$/) {
  if (!isDir(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return SKIPPED.has(entry.name) ? [] : walk(full, pattern);
    return pattern.test(entry.name) && !entry.name.endsWith('.d.ts') ? [full] : [];
  });
}

/** Đọc mã bằng cây cú pháp và bộ phân tích kiểu của TypeScript. Mỗi tệp chỉ phân tích một lần. */
export class Code {
  #sources = new Map();
  #texts = new Map();
  #imports = new Map();
  #packages = new Map();
  #paths = new Map();
  #programs = new Map();
  #parsed = new Map();

  constructor(root) {
    this.root = root;
    this.packages = path.join(root, PACKAGES_DIR);
    // Remotion và SlideKit dùng TypeScript 7, bản này không còn API cây cú pháp; mượn bản 5 của domain-visuals.
    this.ts = createRequire(path.join(this.packages, 'domain-visuals/package.json'))('typescript');
  }

  rel = (file) => path.relative(this.root, file).split(path.sep).join('/');
  dirOf = (name) => path.join(this.packages, name);

  text(file) {
    if (!this.#texts.has(file)) this.#texts.set(file, fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
    return this.#texts.get(file);
  }

  source(file) {
    if (!this.#sources.has(file)) {
      const { ts } = this;
      this.#sources.set(file, ts.createSourceFile(file, this.text(file), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS));
    }
    return this.#sources.get(file);
  }

  visit(file, callback) {
    const step = (node) => {
      callback(node);
      this.ts.forEachChild(node, step);
    };
    step(this.source(file));
  }

  line(node) {
    const source = node.getSourceFile();
    return source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
  }

  /** Mọi import và re-export của tệp, kể cả viết nhiều dòng và `import()`. */
  imports(file) {
    if (this.#imports.has(file)) return this.#imports.get(file);
    const { ts } = this;
    const found = [];
    const add = (node, specifier, extra) => found.push({ specifier: specifier.text, line: this.line(node), target: this.resolve(file, specifier.text), typeOnly: false, dynamic: false, reexport: false, star: false, names: [], ...extra });
    this.visit(file, (node) => {
      if (ts.isImportDeclaration(node)) {
        const clause = node.importClause;
        const named = clause?.namedBindings && ts.isNamedImports(clause.namedBindings) ? clause.namedBindings.elements : [];
        const onlyTypes = named.length > 0 && !clause.name && named.every((item) => item.isTypeOnly);
        add(node, node.moduleSpecifier, { typeOnly: Boolean(clause?.isTypeOnly) || onlyTypes, names: named.map((item) => (item.propertyName ?? item.name).text) });
      } else if (ts.isExportDeclaration(node) && node.moduleSpecifier) {
        const named = node.exportClause && ts.isNamedExports(node.exportClause) ? node.exportClause.elements : [];
        add(node, node.moduleSpecifier, { typeOnly: node.isTypeOnly || (named.length > 0 && named.every((item) => item.isTypeOnly)), reexport: true, star: !node.exportClause, names: named.map((item) => (item.propertyName ?? item.name).text) });
      } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteralLike(node.arguments[0])) add(node, node.arguments[0], { dynamic: true });
    });
    this.#imports.set(file, found);
    return found;
  }

  #manifest(name) {
    if (!this.#packages.has(name)) this.#packages.set(name, readJson(path.join(this.dirOf(name), 'package.json')));
    return this.#packages.get(name);
  }

  /** Tệp nguồn của một lối vào `@webdocs/*`: đọc `exports` rồi đổi `dist/*.js` về `src/*.ts`. */
  packageEntry(specifier) {
    const [, name, subpath] = specifier.match(/^@webdocs\/([^/]+)(\/.*)?$/) ?? [];
    if (!SHARED_PACKAGES.includes(name)) return null;
    const entry = this.#manifest(name).exports[`.${subpath ?? ''}`];
    const target = typeof entry === 'string' ? entry : entry?.default;
    return target ? this.#file(path.join(this.dirOf(name), target.replace(/^\.\/dist\//, 'src/'))) : null;
  }

  #file(base) {
    const stem = base.replace(/\.jsx?$/, '');
    return [base, `${stem}.ts`, `${stem}.tsx`, `${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')].find(isFile) ?? null;
  }

  #aliases(file) {
    const project = path.relative(this.packages, file).split(path.sep)[0];
    if (!this.#paths.has(project)) {
      const config = path.join(this.dirOf(project), 'tsconfig.json');
      const paths = isFile(config) ? (this.ts.readConfigFile(config, this.ts.sys.readFile).config.compilerOptions.paths ?? {}) : {};
      this.#paths.set(project, Object.entries(paths).map(([key, [target]]) => [key, path.resolve(path.dirname(config), target)]));
    }
    return this.#paths.get(project);
  }

  /** Tệp mà một lệnh import trỏ tới; `null` khi là thư viện ngoài. */
  resolve(from, specifier) {
    const clean = specifier.replace(/\?.*$/, '');
    if (clean.startsWith('.')) return this.#file(path.resolve(path.dirname(from), clean));
    if (clean.startsWith('@webdocs/')) return this.packageEntry(clean);
    for (const [key, target] of this.#aliases(from)) {
      if (key === clean) return this.#file(target);
      if (key.endsWith('/*') && clean.startsWith(key.slice(0, -1))) return this.#file(target.slice(0, -1) + clean.slice(key.length - 1));
    }
    return null;
  }

  /** Mọi tệp của studio mà app thật sự nạp, đi từ `src/main.tsx` theo cả import tĩnh lẫn `import()`. */
  reachable(studio) {
    const root = this.dirOf(studio.dir);
    const queue = [path.join(root, 'src/main.tsx')];
    const seen = new Set(queue);
    for (const file of queue) {
      if (!/\.tsx?$/.test(file)) continue;
      for (const { target } of this.imports(file)) {
        if (!target || seen.has(target) || !target.startsWith(root + path.sep)) continue;
        seen.add(target);
        queue.push(target);
      }
    }
    return queue;
  }

  /** Các thẻ JSX trong một tệp: tên thẻ và thuộc tính. */
  jsx(file) {
    const { ts } = this;
    const found = [];
    this.visit(file, (node) => {
      if (!ts.isJsxOpeningElement(node) && !ts.isJsxSelfClosingElement(node)) return;
      const attributes = new Map(node.attributes.properties.filter(ts.isJsxAttribute).map((attribute) => {
        const value = attribute.initializer;
        return [attribute.name.getText(), value && ts.isJsxExpression(value) ? value.expression : value];
      }));
      found.push({ name: node.tagName.getText(), attributes, file, line: this.line(node) });
    });
    return found;
  }

  /** Chữ trong mã: chuỗi, mẫu chuỗi và chữ JSX; không gồm chú thích và đường dẫn import. */
  strings(file) {
    const { ts } = this;
    const found = [];
    this.visit(file, (node) => {
      const isText = ts.isStringLiteralLike(node) || ts.isJsxText(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node);
      if (!isText || ts.isImportDeclaration(node.parent) || ts.isExportDeclaration(node.parent)) return;
      found.push({ text: node.text, node });
    });
    return found;
  }

  /** Tệp khai báo một hằng được export dưới `dir`. */
  declaring(dir, name) {
    const { ts } = this;
    const mention = new RegExp(`\\b${name}\\b`);
    return walk(dir).filter((file) => mention.test(this.text(file)) && this.source(file).statements.some((statement) =>
      ts.isVariableStatement(statement) &&
      statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword) &&
      statement.declarationList.declarations.some((declaration) => declaration.name.getText() === name)));
  }

  /** Bộ phân tích kiểu của một studio, đọc `@webdocs/*` từ mã nguồn chứ không từ `dist`. */
  #program(studio) {
    if (this.#programs.has(studio.dir)) return this.#programs.get(studio.dir);
    const { ts } = this;
    const dir = this.dirOf(studio.dir);
    const config = ts.parseJsonConfigFileContent(ts.readConfigFile(path.join(dir, 'tsconfig.json'), ts.sys.readFile).config, ts.sys, dir);
    const paths = Object.fromEntries(Object.entries(config.options.paths ?? {}).map(([key, targets]) => [key, targets.map((target) => path.resolve(dir, target))]));
    for (const name of SHARED_PACKAGES) {
      for (const subpath of Object.keys(this.#manifest(name).exports)) {
        const specifier = path.posix.join(`@webdocs/${name}`, subpath);
        const target = this.packageEntry(specifier);
        if (target && /\.tsx?$/.test(target)) paths[specifier] = [target];
      }
    }
    const lib = path.join(dir, 'src/lib');
    const roots = [...LAYERS, studio.slot].flatMap((layer) => walk(path.join(lib, layer), /^index\.tsx?$/));
    const options = { ...config.options, paths, types: [], noEmit: true };
    const host = ts.createCompilerHost(options, true);
    // Ba studio cùng đọc React và ba gói chung: chỉ phân tích các tệp đó một lần.
    const read = host.getSourceFile;
    host.getSourceFile = (file, settings, ...rest) => {
      const key = `${file}|${settings.languageVersion}|${settings.impliedNodeFormat}|${options.jsx}`;
      if (!this.#parsed.has(key)) this.#parsed.set(key, read(file, settings, ...rest));
      return this.#parsed.get(key);
    };
    const program = ts.createProgram(roots, options, host);
    const checker = program.getTypeChecker();
    this.#programs.set(studio.dir, { program, checker });
    return { program, checker };
  }

  /** Những gì một barrel thật sự export: tên → { component, props, file }. */
  exportsOf(studio, file) {
    const { ts } = this;
    const { program, checker } = this.#program(studio);
    const source = program.getSourceFile(file);
    const symbol = source && checker.getSymbolAtLocation(source);
    const found = new Map();
    for (const item of symbol ? checker.getExportsOfModule(symbol) : []) {
      const target = item.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(item) : item;
      if (!(target.flags & ts.SymbolFlags.Value)) continue;
      const signature = checker.getTypeOfSymbol(target).getCallSignatures()[0];
      const component = /^[A-Z][A-Za-z0-9]*[a-z]/.test(item.name) && Boolean(signature);
      const parameter = component && signature.parameters[0];
      const type = parameter && checker.getTypeOfSymbol(parameter);
      // Props có thể là hợp của nhiều dạng; lấy tên thuộc tính của mọi dạng.
      const parts = type ? (type.isUnion() ? type.types : [type]) : [];
      const props = [...new Set(parts.flatMap((part) => checker.getPropertiesOfType(part).map((prop) => prop.name)))];
      found.set(item.name, { component, props, file: path.normalize(target.declarations?.[0]?.getSourceFile().fileName ?? file) });
    }
    return found;
  }
}
