import fs from 'node:fs';
import path from 'node:path';
import { isFile, walk } from '../lib/code.mjs';

/** Thẻ của studio-shell mà mỗi app phải dựng, kèm số màn hình ít nhất dùng nó. */
const SHELL_PARTS = {
  StudioComponentWorkbench: [1, 'ngăn Components'],
  StudioTemplateWorkbench: [1, 'màn hình Templates'],
  StudioLabWorkbench: [2, 'hai phòng thử nghiệm'],
  StudioCompilerWorkbench: [1, 'trình biên dịch MDX'],
};
/** Số đếm đủ kiểu "48/48"; không nhầm lớp Tailwind `bg-indigo-50/50`. */
const TALLY = /(?<![\w-])([1-9]\d+)\/\1(?![\w/])/g;
/** Thẻ Tổng quan: app đã chuyển sang khung chung (plan-087 A3, A4) dùng StudioOverview; A2 xong thì xóa bảng này. */
const OVERVIEW = { 'slidekit-studio': 'StudioOverview', 'mdx-book-studio': 'StudioOverview' };
const MIN_LAB_ITEMS = 3;
const MIN_VIDEO_TRANSITIONS = 16;

export const app = {
  id: 'app',
  title: 'Ba app dùng chung khung studio-shell và danh mục chung (guide-008, mục 3)',
  run(context) {
    const { code, studios, report } = context;
    for (const label of ['trình biên dịch', 'cổng mạng']) report.measure(label, 0);
    for (const studio of studios) {
      const root = code.dirOf(studio.dir);
      const entry = `${studio.dir}/src/main.tsx`;
      const files = code.reachable(studio);
      const screens = files.filter((file) => /\.tsx?$/.test(file) && !file.startsWith(path.join(root, 'src/lib') + path.sep));
      report.measure(`tệp app nạp từ ${entry}`, screens.length);
      const links = screens.flatMap((file) => code.imports(file));
      const imported = new Set(links.map((link) => link.specifier));
      for (const style of ['@webdocs/studio-shell/styles.css', '@webdocs/domain-visuals/styles/dv-katex.css']) if (!imported.has(style)) report.fail(entry, `app không nạp ${style}; hãy import ở main.tsx hoặc App.tsx`);
      if (!links.some((link) => link.specifier === '@webdocs/domain-visuals/catalog' && link.names.includes('DOMAIN_CATALOG_METADATA'))) report.fail(entry, 'app không đọc DOMAIN_CATALOG_METADATA; danh sách 48 hình phải lấy từ danh mục chung');

      const elements = screens.filter((file) => file.endsWith('x')).flatMap((file) => code.jsx(file));
      const fromShell = (name) => elements.filter((element) => element.name === name && code.imports(element.file).some((link) => link.specifier === '@webdocs/studio-shell' && link.names.includes(name)));
      const overview = OVERVIEW[path.basename(studio.dir)] ?? 'StudioSyncSummaryCard';
      for (const [name, [least, purpose]] of Object.entries({ ...SHELL_PARTS, [overview]: [1, 'màn hình Tổng quan'] })) {
        const used = new Set(fromShell(name).map((element) => element.file));
        if (used.size < least) report.fail(entry, `${purpose} phải dùng <${name}> của studio-shell: cần ${least} tệp mà app nạp tới, đang có ${used.size}`);
      }
      const shells = fromShell('StudioShellLayout');
      if (shells.length !== 1) report.fail(entry, `app phải dựng đúng một <StudioShellLayout>, đang có ${shells.length}`);
      for (const element of shells) shellProps(context, studio, element);
      for (const element of fromShell('StudioCompilerWorkbench')) compiler(context, studio, element);

      for (const file of screens) {
        const name = code.rel(file);
        for (const { text, node } of code.strings(file)) {
          if (text === 'synced-100') report.count('hand-written-labels', name, 'nhãn "synced-100" viết tay', code.line(node));
          tallies(code, name, text, node, report);
        }
      }
      dedupe(context, studio);
    }
    const shellDir = path.join(code.dirOf('studio-shell'), 'src');
    for (const file of walk(shellDir)) for (const { text, node } of code.strings(file)) tallies(code, code.rel(file), text, node, report);
    transitions(context);
    ports(context);
  },
};

function tallies(code, name, text, node, report) {
  for (const [match] of text.matchAll(TALLY)) report.count('hand-written-labels', name, `số đếm "${match}" viết tay`, code.line(node));
}

function shellProps({ code, report }, studio, { attributes, file, line }) {
  const { ts } = code;
  const where = `${code.rel(file)}:${line}`;
  const id = attributes.get('activeStudio');
  if (!id || !ts.isStringLiteralLike(id) || id.text !== studio.shellId) report.fail(where, `<StudioShellLayout> phải có activeStudio="${studio.shellId}"`);

  const lab = attributes.get('labItems');
  const ids = lab && ts.isArrayLiteralExpression(lab) ? new Set(lab.elements.map((item) => property(ts, item, 'id')?.text).filter(Boolean)) : new Set();
  if (ids.size < MIN_LAB_ITEMS) report.fail(where, `Studio Lab cần ít nhất ${MIN_LAB_ITEMS} mục khác nhau trong labItems, đang có ${ids.size}`);

  // Số trên giao diện phải đếm từ danh mục (guide-008, mục 3.2).
  for (const name of ['examplesCount', 'templatesCount']) {
    const value = attributes.get(name);
    if (!value) report.fail(where, `<StudioShellLayout> thiếu ${name}`);
    else for (const found of numbersIn(ts, value)) report.count('hand-written-labels', code.rel(file), `số đếm ${name} viết tay: ${found}`, line);
  }
  const slots = attributes.get('componentSlots');
  if (!slots || !ts.isArrayLiteralExpression(slots)) report.fail(where, '<StudioShellLayout> thiếu componentSlots');
  else for (const slot of slots.elements) {
    const count = property(ts, slot, 'count');
    for (const found of count ? numbersIn(ts, count) : []) report.count('hand-written-labels', code.rel(file), `số đếm ngăn ${property(ts, slot, 'id')?.text} viết tay: ${found}`, code.line(slot));
  }

  // Dải lọc của danh mục không được hiện trong Studio Lab: điều kiện phải loại 'lab' hoặc chỉ nhận phần khác.
  const ribbon = attributes.get('filterRibbon');
  if (ribbon && ribbon.kind !== ts.SyntaxKind.NullKeyword) {
    let guarded = false;
    const look = (node) => {
      if (ts.isBinaryExpression(node) && ts.isStringLiteralLike(node.right)) {
        const isEqual = node.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken;
        const isNot = node.operatorToken.kind === ts.SyntaxKind.ExclamationEqualsEqualsToken;
        if (node.left.getText().endsWith('pillar') && ((isNot && node.right.text === 'lab') || (isEqual && node.right.text !== 'lab'))) guarded = true;
      }
      ts.forEachChild(node, look);
    };
    look(ribbon);
    if (!guarded) report.fail(where, "filterRibbon không loại Studio Lab; thêm điều kiện pillar !== 'lab'");
  }
}

function property(ts, node, name) {
  return ts.isObjectLiteralExpression(node) ? node.properties.find((item) => ts.isPropertyAssignment(item) && item.name.getText() === name)?.initializer : undefined;
}

/** Số viết thẳng trong biểu thức đếm, trừ số nằm trong hàm con như bộ lọc. */
function numbersIn(ts, node) {
  if (ts.isNumericLiteral(node)) return [node.text];
  if (ts.isTemplateLiteralToken(node)) return node.text.match(/\d+/g) ?? [];
  if (ts.isFunctionLike(node)) return [];
  const found = [];
  ts.forEachChild(node, (child) => void found.push(...numbersIn(ts, child)));
  return found;
}

/** Ba trình biên dịch dùng cùng bài mẫu, cùng nhãn và dựng template thật (plan-073, plan-074). */
function compiler({ code, contracts, report }, studio, { attributes, file, line }) {
  const { ts } = code;
  const where = `${code.rel(file)}:${line}`;
  report.measure('trình biên dịch');
  const used = new Set();
  let parses = false;
  code.visit(file, (node) => {
    if (ts.isImportDeclaration(node)) return;
    if (ts.isIdentifier(node) && !ts.isImportSpecifier(node.parent)) used.add(node.text);
    if (ts.isCallExpression(node) && node.expression.getText() === 'parseCanonicalCompilerMdx') parses = true;
  });
  if (!used.has('CANONICAL_COMPILER_SAMPLE_MDX')) report.fail(where, 'trình biên dịch không mở bằng bài mẫu chung CANONICAL_COMPILER_SAMPLE_MDX');
  if (!parses) report.fail(where, 'trình biên dịch không gọi parseCanonicalCompilerMdx() nên nội dung người dùng gõ không được dịch');
  if (attributes.get('editorFilename')?.getText() !== 'CANONICAL_COMPILER_FILENAME') report.fail(where, 'editorFilename phải là CANONICAL_COMPILER_FILENAME');
  if (attributes.get('editorBadge')?.text !== 'MDX + KaTeX') report.fail(where, 'editorBadge phải là "MDX + KaTeX"');
  const words = new Set(code.strings(file).map(({ text }) => text));
  for (const label of ['Copy MDX', 'Thông số & Tích hợp']) if (!words.has(label)) report.fail(where, `thiếu nhãn "${label}" chung cho ba trình biên dịch`);
  const template = contracts.templateName(studio.medium, 'lesson-intro');
  const renders = code.jsx(file).some((element) => element.name === template || element.attributes.get('component')?.getText() === template);
  if (!renders) report.fail(where, `phần xem trước phải dựng <${template}> thật`);
  if (studio.medium === 'video') for (const name of ['Player', 'StaticFrameProvider']) if (!code.jsx(file).some((element) => element.name === name)) report.fail(where, `phần xem trước của video thiếu <${name}>`);
}

function transitions({ code, studios, report }) {
  const studio = studios.find((item) => item.medium === 'video');
  const [file] = code.declaring(path.join(code.dirOf(studio.dir), 'src/lib'), 'VIDEO_TRANSITION_KINDS');
  let kinds = new Set();
  if (file) code.visit(file, (node) => {
    if (code.ts.isVariableDeclaration(node) && node.name.getText() === 'VIDEO_TRANSITION_KINDS' && node.initializer && code.ts.isArrayLiteralExpression(node.initializer)) kinds = new Set(node.initializer.elements.map((item) => item.text));
  });
  report.measure('kiểu chuyển cảnh', kinds.size);
  if (kinds.size < MIN_VIDEO_TRANSITIONS) report.fail(file ? code.rel(file) : studio.dir, `VIDEO_TRANSITION_KINDS có ${kinds.size} kiểu khác nhau, cần ít nhất ${MIN_VIDEO_TRANSITIONS}`);
}

/** Hai bản React trong một trang làm app trắng trang (rev-118, F-01). */
function dedupe({ code, report }, studio) {
  const { ts } = code;
  const file = path.join(code.dirOf(studio.dir), 'vite.config.ts');
  let list = [];
  if (isFile(file)) code.visit(file, (node) => {
    if (ts.isPropertyAssignment(node) && node.name.getText() === 'dedupe' && node.parent.parent.name?.getText() === 'resolve' && ts.isArrayLiteralExpression(node.initializer)) list = node.initializer.elements.map((item) => item.text);
  });
  report.measure('cấu hình Vite');
  for (const name of ['react', 'react-dom']) if (!list.includes(name)) report.fail(`${studio.dir}/vite.config.ts`, `resolve.dedupe thiếu "${name}": trang sẽ chạy hai bản React và trắng trang`);
}

/** Mỗi app một cổng mạng; nút chuyển studio trong khung phải trỏ đúng cổng đó. */
function ports({ code, studios, contracts, report }) {
  const owners = new Map();
  const claim = (port, owner, where) => {
    const other = owners.get(port);
    if (other && other !== owner) report.fail(where, `cổng ${port} trùng với ${other}`);
    else owners.set(port, owner);
  };
  const portsIn = (command) => [...command.matchAll(/(?:--port[= ]|-p )\s*(\d+)/g)].map((match) => Number(match[1]));
  const fastdocs = path.join(code.root, 'fastdocs/package.json');
  const portal = path.join(code.root, 'scripts/portal.mjs');
  if (isFile(fastdocs) && isFile(portal)) code.visit(portal, (node) => {
    // Trang chủ là nơi khai cổng của cả bốn ứng dụng.
    if (code.ts.isObjectLiteralExpression(node)) {
      const url = property(code.ts, node, 'port');
      const id = property(code.ts, node, 'id') ?? property(code.ts, node, 'name');
      if (url && !studios.some((studio) => contracts.targets.some((target) => target.id === studio.shellId && target.port === Number(url.text)))) claim(Number(url.text), id?.text ?? 'ứng dụng khác', code.rel(portal));
    }
  });
  for (const studio of studios) {
    const manifest = `${studio.dir}/package.json`;
    const { scripts } = JSON.parse(fs.readFileSync(path.join(code.packages, manifest), 'utf8'));
    const target = contracts.targets.find((item) => item.id === studio.shellId);
    if (!portsIn(scripts.dev).includes(target.port)) report.fail(manifest, `lệnh dev không dùng cổng ${target.port} mà nút chuyển studio trỏ tới`);
    for (const command of Object.values(scripts)) for (const port of new Set(portsIn(command))) {
      report.measure('cổng mạng');
      claim(port, studio.dir, manifest);
    }
  }
}
