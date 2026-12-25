import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { isDir } from './code.mjs';

/**
 * Nạp dữ liệu thật từ mã nguồn TypeScript, không qua `dist`. Demo tải theo nhu cầu (`import()`) không bị kéo theo.
 * `request` là { nhãn: [tệp, tên export] }.
 */
export async function loadData(code, packageDir, request) {
  const home = ['studio-shell', 'scene-renderer', 'slidekit-studio', 'mdx-book-studio', 'remotion-studio'].map(code.dirOf).find((dir) => isDir(path.join(dir, 'node_modules/esbuild')));
  if (!home) throw new Error('Không thấy esbuild trong node_modules của gói nào; chạy `npm run cloud:setup`.');
  const esbuild = createRequire(path.join(home, 'package.json'))('esbuild');
  const contents = Object.entries(request)
    .map(([label, [from, name]]) => `export { ${name} as ${label} } from ${JSON.stringify(from)};`)
    .join('\n');
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'verify-interface-'));
  const outfile = path.join(work, 'data.cjs');
  try {
    await esbuild.build({
      stdin: { contents, resolveDir: packageDir, loader: 'ts', sourcefile: 'verify-interface-data.ts' },
      outfile,
      bundle: true,
      platform: 'node',
      format: 'cjs',
      jsx: 'automatic',
      logLevel: 'silent',
      loader: { '.css': 'empty', '.woff2': 'empty', '.woff': 'empty', '.svg': 'text', '.png': 'empty', '.jpg': 'empty', '.md': 'text', '.mdx': 'text' },
      // Thư viện ngoài dùng import.meta.url chỉ để tìm tệp cạnh nó; ở đây không vẽ gì nên giá trị không quan trọng.
      define: { 'import.meta.url': '"file:///verify-interface"', 'import.meta.env': '{}' },
      plugins: [{
        name: 'webdocs-source',
        setup(build) {
          build.onResolve({ filter: /.*/ }, (args) => (args.kind === 'dynamic-import' ? { path: args.path, external: true } : undefined));
          build.onResolve({ filter: /^@webdocs\// }, (args) => {
            const target = code.packageEntry(args.path);
            return target ? { path: target } : undefined;
          });
        },
      }],
    });
    return createRequire(outfile)(outfile);
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}
