import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = resolve(root, 'src/styles/dv-katex.css');
const dest = resolve(root, 'dist/styles/dv-katex.css');

mkdirSync(dirname(dest), { recursive: true });
copyFileSync(src, dest);
console.log('Copied src/styles/dv-katex.css -> dist/styles/dv-katex.css');
