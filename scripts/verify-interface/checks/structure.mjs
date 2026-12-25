import fs from 'node:fs';
import path from 'node:path';
import { isDir, isFile } from '../lib/code.mjs';
import { LAYERS, SHARED_PACKAGES } from '../lib/studios.mjs';

/** Thư mục con được phép của mỗi ngăn (guide-004, mục 3.1B–3.1G). Thư mục lạ là đường cũ hoặc chỗ đặt sai. */
const ALLOWED_DIRS = {
  core: ['runtime', 'tokens', 'utils', 'state', 'text', 'types', 'animation', 'motion', 'timeline', 'transitions', 'preferences', 'progress', 'links'],
  layouts: ['shell', 'split', 'grid', 'comparison', 'focus', 'flow', 'math'],
  primitives: ['typography', 'code', 'surfaces', 'overlays', 'media', 'effects', 'animation', 'diagrams', 'signatures', 'shared'],
  domains: ['math', 'physics', 'chemistry', 'charts', 'code', 'shared', 'dispatcher', 'native'],
  compute: ['views', 'engines', 'theme', 'runtime'],
  slot: ['stage', 'navigation', 'compiler', 'themes', 'templates'],
};
const REQUIRED_DIRS = {
  core: ['runtime', 'tokens'],
  layouts: ['shell', 'split', 'grid', 'comparison', 'focus'],
  primitives: ['typography', 'code', 'surfaces', 'overlays', 'media', 'diagrams'],
  domains: ['math', 'physics', 'chemistry', 'charts', 'code'],
  compute: ['views', 'engines', 'theme', 'runtime'],
  slot: ['stage/shell', 'stage/view', 'stage/flow', 'navigation/transitions', 'navigation/overlays', 'navigation/controls', 'navigation/progress', 'navigation/search', 'compiler/parser', 'compiler/assets', 'compiler/cli'],
};
/** Tệp ở gốc ngăn ngoài `index.ts`: tệp khai báo gói con của Remotion và CSS công thức. */
const ROOT_FILES = new Set(['index.ts', 'package.json', 'katex.css']);
/** Đường cũ ở gốc studio đã bị bỏ. */
const REMOVED_PATHS = ['demo', 'books', 'designs', 'bun.lock', 'metadata.json', 'examples/host-next'];

/** Tìm thư mục và tệp dưới `dir`, bỏ qua thư viện cài sẵn. */
function* entries(dir) {
  if (!isDir(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    yield { full, entry };
    if (entry.isDirectory() && entry.name !== 'dist') yield* entries(full);
  }
}

export const structure = {
  id: 'structure',
  title: 'Cấu trúc sáu ngăn (guide-004)',
  run({ code, studios, report }) {
    report.measure('ngăn', 0);
    for (const studio of studios) {
      const root = code.dirOf(studio.dir);
      const at = (relative) => `${studio.dir}/${relative}`;
      for (const dir of ['docs', 'tests', 'examples/fast-compute-showcase', `examples/${studio.examples}`]) if (!isDir(path.join(root, dir))) report.fail(at(dir), 'thiếu thư mục bắt buộc');
      if (!isFile(path.join(root, 'AGENTS.md'))) report.fail(at('AGENTS.md'), 'thiếu quy tắc của studio');
      for (const old of REMOVED_PATHS) if (fs.existsSync(path.join(root, old))) report.fail(at(old), 'đường cũ đã bỏ, hãy xóa');

      const allowedSrc = new Set(['app', 'assets', 'lib', 'App.tsx', 'main.tsx', 'index.css', ...studio.srcEntries]);
      for (const name of fs.readdirSync(path.join(root, 'src'))) if (!allowedSrc.has(name)) report.fail(at(`src/${name}`), 'chỗ đặt lạ trong src/, mã thư viện ở src/lib, mã ứng dụng ở src/app');
      const layerNames = [...LAYERS, studio.slot];
      for (const name of fs.readdirSync(path.join(root, 'src/lib'))) if (![...layerNames, 'index.ts'].includes(name)) report.fail(at(`src/lib/${name}`), `src/lib chỉ có index.ts và sáu ngăn: ${layerNames.join(', ')}`);

      for (const layer of layerNames) {
        const kind = layer === studio.slot ? 'slot' : layer;
        const dir = path.join(root, 'src/lib', layer);
        if (!isFile(path.join(dir, 'index.ts'))) {
          report.fail(at(`src/lib/${layer}`), 'thiếu ngăn hoặc thiếu index.ts');
          continue;
        }
        report.measure('ngăn');
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const place = at(`src/lib/${layer}/${entry.name}`);
          if (!entry.isDirectory()) {
            if (!ROOT_FILES.has(entry.name)) report.fail(place, 'tệp rời ở gốc ngăn, hãy đưa vào thư mục con');
          } else if (entry.name !== 'dist') {
            if (!ALLOWED_DIRS[kind].includes(entry.name)) report.fail(place, `thư mục lạ; ngăn này chỉ có: ${ALLOWED_DIRS[kind].join(', ')}`);
            else if (![...entries(path.join(dir, entry.name))].some((child) => child.entry.isFile())) report.fail(place, 'thư mục rỗng');
          }
        }
        for (const required of REQUIRED_DIRS[kind]) if (!isDir(path.join(dir, required))) report.fail(at(`src/lib/${layer}/${required}`), 'thiếu thư mục bắt buộc');
      }
    }

    for (const name of [...SHARED_PACKAGES, ...studios.map((studio) => studio.dir)]) {
      if (!isDir(path.join(code.dirOf(name), 'tests'))) report.fail(`${name}/tests`, 'thiếu thư mục tests ở gốc gói');
      for (const { full, entry } of entries(path.join(code.dirOf(name), 'src'))) {
        if (entry.isFile() && /\.test\.tsx?$/.test(entry.name)) report.fail(code.rel(full), 'test nằm trong src/, hãy chuyển sang tests/');
        if (entry.isDirectory() && entry.name === 'dist') report.fail(code.rel(full), 'bản build nằm trong src/, hãy xóa');
      }
    }
  },
};

export const packages = {
  id: 'packages',
  title: 'Lối vào của ba gói dùng chung',
  run({ code, report }) {
    for (const name of SHARED_PACKAGES) {
      const dir = code.dirOf(name);
      const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
      for (const [subpath, entry] of Object.entries(manifest.exports)) {
        for (const target of new Set(typeof entry === 'string' ? [entry] : Object.values(entry))) {
          report.measure('lối vào');
          if (!isFile(path.join(dir, target))) report.fail(`${name}/${target}`, `lối vào "${subpath}" trỏ tới tệp chưa có; chạy \`npm run build\` ở ${name}`);
        }
      }
    }
  },
};
