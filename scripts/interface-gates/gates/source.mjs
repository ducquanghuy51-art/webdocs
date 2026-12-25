import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { selected } from '../lib/select.mjs';

const SUBJECTS = ['math', 'physics', 'chemistry', 'charts', 'code'];
const RANDOM = new Set(['Math.random', 'Date.now', 'performance.now', 'crypto.randomUUID', 'crypto.getRandomValues']);
/** Mã vẽ khung hình video: mỗi khung phải ra cùng một ảnh ở mọi lần xuất (guide-008 mục 6.4). */
const FRAME_CODE = { remotion: ['src/lib', 'examples'] };

const walkFiles = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return ['node_modules', 'dist', 'tests', '__tests__'].includes(entry.name) ? [] : walkFiles(full);
    return /\.tsx?$/.test(entry.name) && !/\.(d|test)\.tsx?$/.test(entry.name) ? [full] : [];
  });

/** Những luật không thể thấy trên màn hình: đọc bằng cây cú pháp, không so chuỗi. */
export async function runSource({ adapter, root, studioDir, only }) {
  // Remotion và SlideKit dùng TypeScript 7, bản này không còn API cây cú pháp; mượn bản 5 của domain-visuals.
  const ts = createRequire(path.join(root, 'js-interface-packages/domain-visuals/package.json'))('typescript');
  const findings = [];
  const domains = path.join(studioDir, 'src/lib/domains');
  const frameRoots = (FRAME_CODE[adapter.id] ?? []).map((dir) => path.join(studioDir, dir));
  const files = [...new Set([path.join(studioDir, 'src/lib'), ...frameRoots].flatMap(walkFiles))];
  let measured = 0;

  for (const file of files) {
    const item = `file:${path.relative(studioDir, file).split(path.sep).join('/')}`;
    if (!selected(only, item)) continue;
    measured += 1;
    const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    const report = (check, node, detail) => findings.push({ studio: adapter.id, item, check, at: 'mã nguồn', detail: `dòng ${source.getLineAndCharacterOfPosition(node.getStart()).line + 1}: ${detail}` });
    const subject = path.relative(domains, file).split(path.sep)[0];
    const inFrame = frameRoots.some((dir) => file.startsWith(dir + path.sep));

    const importsOther = (node, specifier) => {
      if (!SUBJECTS.includes(subject)) return;
      const target = specifier.startsWith('.')
        ? path.relative(domains, path.resolve(path.dirname(file), specifier)).split(path.sep)[0]
        : (specifier.match(/^@lib\/(?:domains\/)?([a-z]+)/)?.[1] ?? '');
      if (SUBJECTS.includes(target) && target !== subject) report('cross-domain', node, `${subject} import từ ${target}`);
    };
    const visit = (node) => {
      if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) importsOther(node, node.moduleSpecifier.text);
      else if (ts.isCallExpression(node)) {
        if (node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteralLike(node.arguments[0])) importsOther(node, node.arguments[0].text);
        const callee = node.expression.getText(source);
        if (inFrame && RANDOM.has(callee)) report('nondeterministic', node, `${callee}() làm khung hình khác nhau giữa các lần xuất`);
      } else if (inFrame && ts.isNewExpression(node) && node.expression.getText(source) === 'Date' && !node.arguments?.length) report('nondeterministic', node, 'new Date() lấy giờ của máy');
      ts.forEachChild(node, visit);
    };
    visit(source);
  }
  return { measured: { files: measured }, findings, contexts: ['mã nguồn'] };
}
