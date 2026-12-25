/** Gói app thử thành một trang HTML tự chứa, mở được bằng file://. */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '../..');
export const AXE_PATH = path.join(root, '../../js-compute-packages/JSAtlas/node_modules/axe-core/axe.min.js');

export async function buildPage(extraCss = '') {
  const result = await build({
    entryPoints: [path.join(here, 'fixture.tsx')],
    bundle: true,
    write: false,
    format: 'iife',
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"' },
  });
  const css = ['src/generated/shell-theme.css', 'src/styles/studio-shell.css'].map((file) =>
    readFileSync(path.join(root, file), 'utf8'),
  );
  const script = result.outputFiles[0].text.replace(/<\/script/g, '<\\/script');
  return `<!doctype html><html lang="vi"><meta charset="utf-8"><title>Khung studio</title><meta name="viewport" content="width=device-width"><style>${extraCss}${css.join('\n')}</style><body><div id="root"></div><script>${script}</script></body></html>`;
}
