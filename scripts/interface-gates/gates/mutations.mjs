import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { matches } from '../lib/select.mjs';

const PACKAGES = 'js-interface-packages';

/** Chèn mã vào đầu thân của một hàm hoặc component. */
function insertInBody(text, name, code) {
  const start = text.search(new RegExp(`^(?:export )?(?:function|const) ${name}\\b`, 'm'));
  const arrow = text.indexOf('=> {', start);
  const plain = text.indexOf(') {', start);
  const at = Math.min(...[arrow >= 0 ? arrow + 4 : Infinity, plain >= 0 ? plain + 3 : Infinity]);
  if (start < 0 || !Number.isFinite(at)) throw new Error(`không thấy thân của ${name}`);
  return `${text.slice(0, at)}\n  ${code}\n${text.slice(at)}`;
}

function findFile(dir, name) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const found = findFile(full, name);
      if (found) return found;
    } else if (/\.tsx?$/.test(entry.name) && new RegExp(`export (function|const) ${name}\\b`).test(fs.readFileSync(full, 'utf8'))) return full;
  }
  return null;
}

/**
 * Chín lỗi của rev-118 F-04, lỗi F-01, và hai lỗi công thức M5, M6 của rev-121. Mỗi dòng: tệp bị phá, cách phá, cổng phải báo đỏ và lý do phải nêu.
 * `expect.check` và `expect.item` là lý do: báo đỏ vì chuyện khác không được tính.
 */
const MUTATIONS = [
  {
    id: 'venn-empty',
    title: 'Sơ đồ Venn của SlideKit trả về rỗng',
    studio: 'slidekit',
    file: (dir) => findFile(path.join(dir, 'slidekit-studio/src/lib/primitives'), 'SlideVennOverlapDiagram'),
    change: (text) => insertInBody(text, 'SlideVennOverlapDiagram', 'if (Date.now() > 0) return <div />;'),
    gate: ['open', '--mode', 'dev'],
    expect: { check: 'blank', item: 'primitive:*Venn*' },
  },
  {
    id: 'sign-flipped',
    title: 'Bảng xét dấu đảo mọi dấu',
    studio: 'remotion',
    alsoRun: ['domain-visuals'],
    file: (dir) => path.join(dir, 'domain-visuals/src/math/sign-table/view.tsx'),
    change: (text) => text.replace('text={sign}', "text={sign === '-' ? '+' : '-'}"),
    gate: ['open', '--mode', 'dev'],
    expect: { check: 'fidelity', item: 'domain:SignTableView' },
  },
  {
    id: 'katex-transparent',
    title: 'Mọi công thức của SlideKit trong suốt',
    studio: 'slidekit',
    file: (dir) => path.join(dir, 'slidekit-studio/src/index.css'),
    change: (text) => `${text}\n.katex { color: transparent !important; }\n`,
    gate: ['theme'],
    expect: { check: 'contrast-katex', item: 'template:concept-definition', detail: 'thấp nhất 1.00' },
  },
  {
    id: 'katex-invisible',
    title: 'Công thức của sách bị ẩn bằng visibility (M5)',
    studio: 'mdx',
    file: (dir) => path.join(dir, 'mdx-book-studio/src/index.css'),
    change: (text) => `${text}\n.katex { visibility: hidden !important; }\n`,
    gate: ['geometry'],
    expect: { check: 'katex-hidden', item: 'template:concept-definition' },
  },
  {
    id: 'katex-tiny',
    title: 'Công thức của SlideKit bị thu còn 6px (M6)',
    studio: 'slidekit',
    file: (dir) => path.join(dir, 'slidekit-studio/src/index.css'),
    change: (text) => `${text}\n.katex { font-size: 6px !important; }\n`,
    gate: ['geometry'],
    expect: { check: /^font-/, item: 'template:concept-definition', detail: ': 6.0px' },
  },
  {
    id: 'example-throws',
    title: 'Một video ví dụ ném lỗi khi mở',
    studio: 'remotion',
    file: (dir) => {
      const videos = path.join(dir, 'remotion-studio/examples/videos');
      return path.join(videos, fs.readdirSync(videos).find((name) => name.includes('Simson')));
    },
    change: (text) => insertInBody(text, text.match(/export const (\w+): React\.FC/)[1], "if (Date.now() > 0) throw new Error('lỗi cài thử');"),
    gate: ['open', '--mode', 'dev'],
    expect: { check: /^(page-error|console-error|unreachable|error-state)$/, item: 'example:*Simson*', detail: 'lỗi cài thử' },
  },
  {
    id: 'book-section-empty',
    title: 'Mục Hệ tiên đề của sách trả về rỗng',
    studio: 'mdx',
    file: (dir) => findFile(path.join(dir, 'mdx-book-studio/src/lib/book/templates'), 'BookPropertyAxiomsSection'),
    change: (text) => insertInBody(text, 'BookPropertyAxiomsSection', 'if (Date.now() > 0) return <div />;'),
    gate: ['open', '--mode', 'dev'],
    expect: { check: 'blank', item: 'template:property-axioms' },
  },
  {
    id: 'two-reacts',
    title: 'Gỡ dedupe React của SlideKit, bản build trắng trang',
    studio: 'slidekit',
    file: (dir) => path.join(dir, 'slidekit-studio/vite.config.ts'),
    change: (text) => text.replace(/dedupe: \[[^\]]*\],/, ''),
    gate: ['open', '--mode', 'build'],
    expect: { check: 'app-blank', item: 'app' },
  },
  {
    id: 'two-reacts-book',
    title: 'Gỡ dedupe React của MDX-Book, bản build trắng trang (F-01)',
    studio: 'mdx',
    file: (dir) => path.join(dir, 'mdx-book-studio/vite.config.ts'),
    change: (text) => text.replace(/dedupe: \[[^\]]*\],/, ''),
    gate: ['open', '--mode', 'build'],
    expect: { check: 'app-blank', item: 'app' },
  },
  {
    id: 'cross-domain-import',
    title: 'Import chéo môn viết trên nhiều dòng',
    studio: 'remotion',
    file: (dir) => path.join(dir, 'remotion-studio/src/lib/domains/math/contexts/GeometryContext.tsx'),
    change: (text) => `import {\n  PhysicsContext as Mutant,\n} from '../../physics/contexts/PhysicsContext';\nexport const mutant = Mutant;\n${text.replace(/^﻿/, '')}`,
    gate: ['source'],
    expect: { check: 'cross-domain', item: 'file:src/lib/domains/math/contexts/GeometryContext.tsx' },
  },
  {
    id: 'random-frame',
    title: 'Math.random trong cảnh video',
    studio: 'remotion',
    file: (dir) => findFile(path.join(dir, 'remotion-studio/src/lib/video/templates'), 'VideoConceptDefinitionScene'),
    change: (text) => insertInBody(text, 'planBeats', 'const mutant = Math.random(); void mutant;'),
    gate: ['source'],
    expect: { check: 'nondeterministic', item: 'file:*VideoConceptDefinitionScene*' },
  },
  {
    id: 'tiny-text',
    title: 'Chữ 3 px trong template Remotion',
    studio: 'remotion',
    file: (dir) => findFile(path.join(dir, 'remotion-studio/src/lib/video/templates'), 'VideoConceptDefinitionScene'),
    change: (text) => text.replaceAll('fontSize: scene.type.label', 'fontSize: 3'),
    gate: ['geometry'],
    expect: { check: /^font-/, item: 'template:concept-definition', detail: ': 3.0px' },
  },
];

const execute = (command, args, options) =>
  new Promise((resolve) => {
    const child = spawn(command, args, { ...options, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    child.stdout.on('data', (chunk) => (output += chunk));
    child.stderr.on('data', (chunk) => (output += chunk));
    child.on('close', (code) => resolve({ code, output }));
  });

/** Bản sao: mã và dist chép thật, node_modules dùng liên kết cứng vì không mutation nào chạm vào đó. */
async function cloneTree(root, target) {
  fs.mkdirSync(path.join(target, PACKAGES), { recursive: true });
  fs.symlinkSync(path.join(root, 'js-compute-packages'), path.join(target, 'js-compute-packages'));
  for (const name of fs.readdirSync(path.join(root, PACKAGES))) {
    const from = path.join(root, PACKAGES, name);
    const to = path.join(target, PACKAGES, name);
    if (!fs.statSync(from).isDirectory()) continue;
    fs.cpSync(from, to, { recursive: true, verbatimSymlinks: true, filter: (file) => path.basename(file) !== 'node_modules' });
    const modules = path.join(from, 'node_modules');
    if (!fs.existsSync(modules)) continue;
    const linked = await execute('cp', ['-al', modules, to], {});
    if (linked.code) await execute('cp', ['-a', modules, to], {});
  }
}

/**
 * Cài từng lỗi vào bản sao tạm rồi chạy cổng phải bắt được nó.
 * Đạt khi bản lành không có lỗi mong đợi, còn bản hỏng thì có đúng lỗi đó.
 */
export async function runMutations({ root, cacheDir, portBase, only }) {
  const wanted = MUTATIONS.filter((mutation) => !only || only === mutation.id);
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'interface-gates-'));
  const findings = [];
  const results = [];
  const dir = path.join(work, PACKAGES);
  const cli = path.join(import.meta.dirname, '../run.mjs');

  const gateFindings = async (mutation, tag) => {
    const { gate, studio, expect } = mutation;
    const reports = path.join(work, 'reports', `${mutation.id}-${tag}`);
    // Chỉ mở đúng mục bị phá để cả mười phép thử xong trong vài phút.
    const args = [cli, ...gate, '--studio', studio, '--only', expect.item, '--root', work, '--reports', reports, '--port-base', String(portBase + (studio === 'slidekit' ? 5 : studio === 'mdx' ? 10 : 0)), '--port-span', '5', '--jobs', '1'];
    const run = await execute(process.execPath, args, {});
    const file = path.join(reports, `${gate[0]}.json`);
    if (!fs.existsSync(file)) throw new Error(`cổng ${gate[0]} không ra báo cáo: ${run.output.slice(-600)}`);
    const found = JSON.parse(fs.readFileSync(file, 'utf8')).findings.filter(
      (finding) => matches(expect.check, finding.check) && matches(expect.item, finding.item) && (!expect.detail || finding.detail.includes(expect.detail)),
    );
    return { red: run.code !== 0, found };
  };

  const applyRebuild = async (mutation) => {
    for (const name of mutation.alsoRun ?? []) {
      const built = await execute('npm', ['run', '-s', 'build'], { cwd: path.join(dir, name) });
      if (built.code) throw new Error(`build ${name} hỏng: ${built.output.slice(-400)}`);
    }
  };

  try {
    await cloneTree(root, work);
    // Mỗi studio một luồng vì các lỗi trong cùng studio dùng chung cây mã.
    const lanes = Object.values(Object.groupBy(wanted, (mutation) => mutation.studio));
    await Promise.all(
      lanes.map(async (lane) => {
        for (const mutation of lane) {
          const started = Date.now();
          let file;
          let original;
          let outcome;
          try {
            file = mutation.file(dir);
            if (!file) throw new Error('không thấy tệp cần phá, cần cập nhật tên trong phép thử');
            original = fs.readFileSync(file, 'utf8');
            const healthy = await gateFindings(mutation, 'lanh');
            const broken = mutation.change(original);
            if (broken === original) throw new Error('phép cài lỗi không đổi được mã, cần cập nhật mẫu');
            fs.writeFileSync(file, broken);
            await applyRebuild(mutation);
            const sick = await gateFindings(mutation, 'hong');
            if (healthy.found.length) outcome = 'bản lành đã có sẵn lỗi này, không phân biệt được';
            else if (!sick.red || !sick.found.length) outcome = `cổng ${mutation.gate[0]} không báo lỗi này`;
            else results.push({ id: mutation.id, title: mutation.title, gate: mutation.gate[0], caught: sick.found[0], seconds: Math.round((Date.now() - started) / 1000) });
          } catch (error) {
            outcome = error.message;
          } finally {
            if (original !== undefined) {
              fs.writeFileSync(file, original);
              await applyRebuild(mutation);
            }
          }
          if (outcome) {
            results.push({ id: mutation.id, title: mutation.title, gate: mutation.gate[0], missed: outcome });
            findings.push({ studio: mutation.studio, item: `mutation:${mutation.id}`, check: 'missed', at: 'bản sao', detail: `${mutation.title}: ${outcome}` });
          }
        }
      }),
    );
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
  return { measured: { mutations: results.length }, findings, contexts: ['bản sao'], results };
}
