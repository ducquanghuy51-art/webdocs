import {execFileSync} from 'child_process';
import fs from 'fs';
import path from 'path';
import {build} from 'esbuild';

const ROOT_DIR = process.cwd();
const LIB_ROOT = path.join(ROOT_DIR, 'src', 'lib');
const OUT_DIR = path.join(ROOT_DIR, 'dist-libs');
const LIB_DIRS = {
  core: path.join(ROOT_DIR, 'src', 'lib', 'core'),
  primitives: path.join(ROOT_DIR, 'src', 'lib', 'primitives'),
  video: path.join(ROOT_DIR, 'src', 'lib', 'video'),
  general: path.join(ROOT_DIR, 'src', 'lib', 'layouts'),
  math: path.join(ROOT_DIR, 'src', 'lib', 'domains', 'math'),
  physics: path.join(ROOT_DIR, 'src', 'lib', 'domains', 'physics'),
  chemistry: path.join(ROOT_DIR, 'src', 'lib', 'domains', 'chemistry'),
  charts: path.join(ROOT_DIR, 'src', 'lib', 'domains', 'charts'),
  code: path.join(ROOT_DIR, 'src', 'lib', 'domains', 'code'),
};
const LIB_ORDER = ['core', 'video', 'primitives', 'general', 'math', 'physics', 'chemistry', 'charts', 'code'];
const TSC_JS = path.join(ROOT_DIR, 'node_modules', 'typescript', 'bin', 'tsc');

const EXTERNAL_DEPS = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'remotion',
  'katex',
  'katex/dist/katex.min.css',
  '@lib/core',
  '@lib/core/tokens',
  '@lib/core/utils',
  '@lib/core/runtime',
  '@lib/core/timeline',
  '@lib/core/motion',
  '@lib/core/types',
  '@lib/primitives',
  '@lib/video',
  '@lib/general',
  '@webdocs/scene-renderer',
  '@webdocs/scene-renderer/theme',
  '@webdocs/domain-visuals',
  '@webdocs/domain-visuals/math',
  '@webdocs/domain-visuals/physics',
  '@webdocs/domain-visuals/chemistry',
  '@webdocs/domain-visuals/charts',
  '@webdocs/domain-visuals/code',
  '@webdocs/domain-visuals/schemas',
  '@webdocs/domain-visuals/theme',
];

// One program for every library: video templates import domains, which import
// primitives, which import video, so per-library declaration builds cannot work.
function emitDeclarations() {
  const tmpTsconfigPath = path.join(ROOT_DIR, 'tsconfig.libs.tmp.json');
  const tsconfig = {
    extends: './tsconfig.json',
    compilerOptions: {
      noEmit: false,
      declaration: true,
      emitDeclarationOnly: true,
      outDir: OUT_DIR,
      rootDir: LIB_ROOT,
    },
    include: ['src/lib/**/*.ts', 'src/lib/**/*.tsx'],
    exclude: ['src/lib/**/dist', 'node_modules'],
  };

  fs.writeFileSync(tmpTsconfigPath, JSON.stringify(tsconfig, null, 2));
  try {
    execFileSync(process.execPath, [TSC_JS, '-p', tmpTsconfigPath], {
      cwd: ROOT_DIR,
      stdio: 'inherit',
    });
  } finally {
    fs.rmSync(tmpTsconfigPath, {force: true});
  }
  console.log('Emitted declarations -> dist-libs/');
}

async function buildLibrary(libName) {
  const pkgDir = LIB_DIRS[libName];
  const entryFile = path.join(pkgDir, 'index.ts');
  // Outside src/lib, next to the declarations: verify:interface-symmetry forbids dist there.
  const distDir = path.join(OUT_DIR, path.relative(LIB_ROOT, pkgDir));

  fs.mkdirSync(distDir, {recursive: true});

  const entryPoints =
    libName === 'core'
      ? {
          index: entryFile,
          'tokens/index': path.join(pkgDir, 'tokens', 'index.ts'),
          'utils/index': path.join(pkgDir, 'utils', 'index.ts'),
          'runtime/index': path.join(pkgDir, 'runtime', 'index.ts'),
          'timeline/index': path.join(pkgDir, 'timeline', 'index.ts'),
          'motion/index': path.join(pkgDir, 'motion', 'index.ts'),
          'types/index': path.join(pkgDir, 'types', 'index.ts'),
        }
      : {
          index: entryFile,
        };

  await build({
    entryPoints,
    outdir: distDir,
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    target: 'es2022',
    jsx: 'automatic',
    sourcemap: true,
    external: EXTERNAL_DEPS,
    logLevel: 'silent',
  });

  for (const cssFile of ['katex.css', 'tokens/fonts.css']) {
    const cssSrc = path.join(pkgDir, cssFile);
    if (fs.existsSync(cssSrc)) {
      fs.copyFileSync(cssSrc, path.join(distDir, cssFile));
    }
  }
  console.log(`Built @lib/${libName} -> ${path.relative(ROOT_DIR, distDir).replace(/\\/g, '/')}/index.js`);
}

async function main() {
  fs.rmSync(OUT_DIR, {recursive: true, force: true});
  for (const libName of LIB_ORDER) {
    await buildLibrary(libName);
  }
  emitDeclarations();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
