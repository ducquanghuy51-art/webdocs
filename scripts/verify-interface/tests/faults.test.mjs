// Cài lỗi có chủ đích vào một bản sao của mã hiện tại; cổng phải nêu đúng từng lỗi, đúng lý do, và không nêu gì khác.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { Code } from '../lib/code.mjs';
import { runChecks } from '../lib/run.mjs';
import { SHARED_PACKAGES, STUDIOS } from '../lib/studios.mjs';

const ROOT = path.resolve(import.meta.dirname, '../../..');
const PACKAGES = 'js-interface-packages';
let copy;

/** Bản sao đủ để chạy cổng: chép mã, nối thư viện và bản build bằng liên kết. */
before(() => {
  copy = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-interface-faults-'));
  for (const name of [...SHARED_PACKAGES, ...STUDIOS.map((studio) => studio.dir)]) {
    const from = path.join(ROOT, PACKAGES, name);
    const to = path.join(copy, PACKAGES, name);
    fs.mkdirSync(to, { recursive: true });
    for (const entry of fs.readdirSync(from)) {
      if (['node_modules', 'dist'].includes(entry)) fs.symlinkSync(path.join(from, entry), path.join(to, entry));
      else fs.cpSync(path.join(from, entry), path.join(to, entry), { recursive: true, filter: (source) => path.basename(source) !== 'node_modules' });
    }
  }
  for (const file of ['scripts/portal.mjs', 'fastdocs/package.json']) {
    fs.mkdirSync(path.join(copy, path.dirname(file)), { recursive: true });
    fs.copyFileSync(path.join(ROOT, file), path.join(copy, file));
  }
});
after(() => fs.rmSync(copy, { recursive: true, force: true }));

const lib = (studio, file) => `${PACKAGES}/${studio}/src/lib/${file}`;
const replace = (file, from, to) => {
  const full = path.join(copy, file);
  const text = fs.readFileSync(full, 'utf8');
  const next = text.replace(from, to);
  assert.ok(next !== text, `không cài được lỗi vào ${file}`);
  fs.writeFileSync(full, next);
};
const add = (file, text) => fs.appendFileSync(path.join(copy, file), text);
/** Tệp khai báo một hằng, tìm như cổng tìm để test không khóa đường dẫn. */
const home = (studio, name) => {
  const code = new Code(copy);
  return code.rel(code.declaring(path.join(code.dirOf(studio), 'src'), name)[0]);
};

const FAULTS = [
  // Lỗi tĩnh của rev-118, F-04.
  { name: 'gỡ dedupe React của SlideKit', check: 'app', expect: /slidekit-studio\/vite\.config\.ts.*dedupe thiếu "react/, plant: () => replace(`${PACKAGES}/slidekit-studio/vite.config.ts`, /dedupe: \[[^\]]*\],/, '') },
  { name: 'import chéo môn viết nhiều dòng', check: 'imports', expect: /domains\/charts\/SlideBoxPlot\.tsx.*charts → physics/, plant: () => add(lib('slidekit-studio', 'domains/charts/SlideBoxPlot.tsx'), "\nimport {\n  SlideForceVector,\n} from '../physics/SlideForceVector';\nexport const Mix = SlideForceVector;\n") },
  { name: 'Math.random trong cảnh video', check: 'frames', expect: /VideoUnitCircle\.tsx.*Math\.random\(\)/, plant: () => replace(lib('remotion-studio', 'domains/math/VideoUnitCircle.tsx'), '{...ctx} {...rest}', '{...ctx} {...rest} progress={Math.random()}') },
  { name: 'chữ 3 px trong video', check: 'frames', expect: /VideoSignTable\.tsx.*3px, ít nhất 16px/, plant: () => add(lib('remotion-studio', 'domains/math/VideoSignTable.tsx'), '\nexport const tiny = { fontSize: 3 };\n') },
  { name: 'hình Venn của SlideKit không vẽ gì', check: 'domains', expect: /SlideVennProbability\.tsx.*không vẽ nó/, plant: () => replace(lib('slidekit-studio', 'domains/math/SlideVennProbability.tsx'), /return \(\s*<Base\w+[\s\S]*?\/>\s*\);/, 'return null;') },
  // Lỗi mới, mỗi lỗi một yêu cầu của chủ dự án.
  { name: 'khối AudioView biến khỏi danh mục app', check: 'primitives', expect: /mdx-book-studio:AudioView.*danh mục app: chưa có BookAudioView/, plant: () => replace(home('mdx-book-studio', 'PRIMITIVE_CATALOG').replace(/index\.ts$/, 'content.ts'), /^.*id: "AudioView".*\n/m, '') },
  { name: 'khối công thức chung VideoScientificNumber bị bỏ', check: 'primitives', expect: /remotion-studio:ScientificNumber.*component: (chưa có VideoScientificNumber|VideoScientificNumber chưa có)/, also: /remotion-studio:ScientificNumber/, plant: () => replace(lib('remotion-studio', 'primitives/typography/index.ts'), /export \{\s*VideoScientificNumber,[\s\S]*?\} from '\.\/VideoScientificNumber';/, '') },
  { name: 'template ghi sai nhóm', check: 'templates', expect: /"closing-qa" ghi nhóm theory, danh mục là practice/, plant: () => replace(home('slidekit-studio', 'SLIDE_TEMPLATE_REGISTRY'), "id: 'closing-qa', group: 'practice'", "id: 'closing-qa', group: 'theory'") },
  { name: 'công thức trong hình quay về chữ thường', check: 'domains', expect: /VideoCoreRendererShell phải đặt latexMode.*đang là text/, plant: () => {
    const code = new Code(copy);
    const [file] = code.declaring(path.join(code.dirOf('remotion-studio'), 'src/lib/domains'), 'VideoCoreRendererShell');
    replace(code.rel(file), /latexMode = 'svg-foreign-object'/, "latexMode = 'text'");
  } },
  { name: 'sách mất theme bảng phấn', check: 'theme', expect: /schema\/document\.ts.*thiếu chalkboard/, plant: () => replace(home('mdx-book-studio', 'BOOK_THEMES'), /(BOOK_THEMES = \[[^\]]*), "chalkboard"/, '$1') },
  { name: 'thẻ JSX của khung template bị đổi thành mã khác', check: 'shell', expect: /StudioTemplateWorkbench\.tsx.*Preview · MDX · JSX/, plant: () => replace(`${PACKAGES}/studio-shell/src/components/StudioViews.tsx`, /label: 'JSX'/, "label: 'Mã'") },
  { name: 'màu viết cứng mới trong component', check: 'theme', expect: /SlideHistogram\.tsx.*#123abc/, plant: () => add(lib('slidekit-studio', 'domains/charts/SlideHistogram.tsx'), "\nexport const paint = { fill: '#123abc' };\n") },
  { name: 'màu lạ trong tệp ghi là tệp sinh', check: 'theme', expect: /generated\.css.*#abcdef/, plant: () => add(lib('mdx-book-studio', 'core/tokens/generated.css'), '/* Sinh từ nguồn. Không sửa tay. */\n:root { --a: #0a1628; --b: #11223d; --c: #f8fafc; --d: #abcdef; }\n') },
  { name: 'thư viện import ngược mã ứng dụng', check: 'imports', expect: /SlideLineChart\.tsx.*domains → app/, plant: () => add(lib('slidekit-studio', 'domains/charts/SlideLineChart.tsx'), "\nimport type {} from '../../../app/CatalogApp';\n") },
  { name: 'chu trình import mới', check: 'imports', expect: /SlideRadarChart\.tsx.*chu trình/, also: /SlidePieDonutChart\.tsx.*chu trình/, plant: () => {
    add(lib('slidekit-studio', 'domains/charts/SlideRadarChart.tsx'), "\nimport './SlidePieDonutChart';\n");
    add(lib('slidekit-studio', 'domains/charts/SlidePieDonutChart.tsx'), "\nimport './SlideRadarChart';\n");
  } },
  { name: 'trình biên dịch thôi dịch nội dung người dùng gõ', check: 'app', expect: /BookTocCompilerLab\.tsx.*không gọi parseCanonicalCompilerMdx/, plant: () => replace(`${PACKAGES}/mdx-book-studio/src/app/lab/BookTocCompilerLab.tsx`, /= *(useMemo\(\s*\(\) =>\s*)?parseCanonicalCompilerMdx\(/, (match) => match.replace('parseCanonicalCompilerMdx(', 'JSON.parse(')) },
];

/** Mọi lỗi của một lần chạy, mỗi lỗi một dòng chữ kèm mục kiểm. */
const problems = (results) => results.flatMap((result) => [
  ...result.findings.map(({ where, message }) => `${result.id}| ${where.replace(/:\d+$/, '')}: ${message}`),
  ...Object.values(result.counts).flatMap((found) => Object.entries(found).flatMap(([item, entries]) => Object.entries(entries).map(([what, count]) => `${result.id}| ${item}: ${what} ×${count}`))),
]);

test('cổng nêu đúng từng lỗi cài vào và không nêu gì khác', async (t) => {
  const clean = new Set(problems(await runChecks(copy)));
  for (const fault of FAULTS) fault.plant();
  const found = problems(await runChecks(copy)).filter((line) => !clean.has(line));
  const explained = new Set();
  for (const { name, check, expect, also } of FAULTS) {
    await t.test(name, () => {
      const lines = found.filter((line) => line.startsWith(`${check}|`) && (expect.test(line) || also?.test(line)));
      for (const line of lines) explained.add(line);
      assert.ok(lines.some((line) => expect.test(line)), `cổng ${check} không bắt; các lỗi thấy được:\n${found.join('\n')}`);
      if (also) assert.ok(lines.some((line) => also.test(line)));
    });
  }
  assert.deepEqual(found.filter((line) => !explained.has(line)), []);
});

test('đo được 0 mục là đỏ, danh sách cũ là đỏ, sinh lại không nhận thêm lỗi', async () => {
  const run = (...args) => spawnSync(process.execPath, [path.join(ROOT, 'scripts/verify-interface-symmetry.mjs'), '--root', copy, '--only', 'frames', ...args], { encoding: 'utf8' });
  const list = path.join(copy, 'exceptions');
  fs.mkdirSync(list);
  const file = path.join(list, 'small-text.json');

  // Còn Math.random đã cài ở trên; gỡ ra để chỉ xét danh sách.
  replace(lib('remotion-studio', 'domains/math/VideoUnitCircle.tsx'), 'Math.random()', 'ctx.progress');
  assert.equal(run('--exceptions', list, '--regenerate').status, 0);
  const full = fs.readFileSync(file, 'utf8');
  assert.equal(run('--exceptions', list).status, 0);

  add(lib('remotion-studio', 'domains/math/VideoSignTable.tsx'), '\nexport const smaller = { fontSize: 4 };\n');
  const grown = run('--exceptions', list, '--regenerate');
  assert.equal(grown.status, 1);
  assert.match(grown.stdout, /không sinh lại danh sách vì số chỗ tăng/);
  assert.equal(fs.readFileSync(file, 'utf8'), full);
  assert.equal(run('--exceptions', list, '--prune').status, 1);
  assert.equal(fs.readFileSync(file, 'utf8'), full);

  replace(lib('remotion-studio', 'domains/math/VideoSignTable.tsx'), /\nexport const (tiny|smaller) = [^\n]*\n\nexport const smaller[^\n]*\n/, '\n');
  const stale = run('--exceptions', list);
  assert.equal(stale.status, 1);
  assert.match(stale.stdout, /đã bớt lỗi "3px/);
  assert.equal(run('--exceptions', list, '--prune').status, 0);
  assert.ok(fs.readFileSync(file, 'utf8').length < full.length);

  fs.rmSync(path.join(copy, PACKAGES, 'remotion-studio/src/lib'), { recursive: true });
  fs.rmSync(path.join(copy, PACKAGES, 'remotion-studio/examples'), { recursive: true });
  const [frames] = await runChecks(copy, ['frames']);
  assert.ok(frames.findings.some(({ message }) => message.startsWith('đo được 0 mục')), JSON.stringify(frames.findings));
});
