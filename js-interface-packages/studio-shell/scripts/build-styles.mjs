/** Ghép màu và phông sinh từ theme với kiểu dáng của khung thành một tệp CSS. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(path.join(root, file), 'utf8');

mkdirSync(path.join(root, 'dist/styles'), { recursive: true });
writeFileSync(
  path.join(root, 'dist/styles/studio-shell.css'),
  `${read('src/generated/shell-theme.css')}\n${read('src/styles/studio-shell.css')}`,
);
