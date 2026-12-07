import {execFileSync} from 'child_process';
import fs from 'fs';
import path from 'path';
import {build} from 'esbuild';

const ROOT_DIR = process.cwd();
const LIBS_DIR = path.join(ROOT_DIR, 'src', 'libs');
const LIB_ORDER = ['core', 'general', 'math', 'physics', 'chemistry', 'charts', 'code'];
const TSC_JS = path.join(ROOT_DIR, 'node_modules', 'typescript', 'bin', 'tsc');

const EXTERNAL_DEPS = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'remotion',
  'katex',
  'katex/dist/katex.min.css',
  '@lib/core',
  '@lib/core/kernel',
  '@lib/core/runtime',
  '@lib/core/timeline',
  '@lib/core/stage',
  '@lib/core/surfaces',
  '@lib/core/typography',
  '@lib/core/motion',
  '@lib/core/effects',
];

function emitDeclarations(libName) {
  const pkgDir = path.join(LIBS_DIR, libName);
  const outDir = path.join(pkgDir, 'dist');
  const tmpTsconfigPath = path.join(pkgDir, 'tsconfig.build.tmp.json');

  const tsconfig = {
    compilerOptions: {
      target: 'ES2022',
      module: 'ESNext',
      moduleResolution: 'bundler',
      jsx: 'react-jsx',
      declaration: true,
      emitDeclarationOnly: true,
      outDir,
      rootDir: pkgDir,
      skipLibCheck: true,
      esModuleInterop: true,
      paths:
        libName === 'core'
          ? {}
          : {
              '@lib/core': ['../core/dist/index.d.ts'],
            },
    },
    include: ['**/*.ts', '**/*.tsx'],
    exclude: ['dist', 'node_modules'],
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
}

async function buildLibrary(libName) {
  const pkgDir = path.join(LIBS_DIR, libName);
  const entryFile = path.join(pkgDir, 'index.ts');
  const distDir = path.join(pkgDir, 'dist');

  fs.rmSync(distDir, {recursive: true, force: true});
  fs.mkdirSync(distDir, {recursive: true});

  const entryPoints =
    libName === 'core'
      ? {
          index: entryFile,
          'kernel/index': path.join(pkgDir, 'kernel', 'index.ts'),
          'runtime/index': path.join(pkgDir, 'runtime', 'index.ts'),
          'timeline/index': path.join(pkgDir, 'timeline', 'index.ts'),
          'stage/index': path.join(pkgDir, 'stage', 'index.ts'),
          'surfaces/index': path.join(pkgDir, 'surfaces', 'index.ts'),
          'typography/index': path.join(pkgDir, 'typography', 'index.ts'),
          'motion/index': path.join(pkgDir, 'motion', 'index.ts'),
          'effects/index': path.join(pkgDir, 'effects', 'index.ts'),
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

  emitDeclarations(libName);
  const katexCssSrc = path.join(pkgDir, 'katex.css');
  if (fs.existsSync(katexCssSrc)) {
    fs.copyFileSync(katexCssSrc, path.join(distDir, 'katex.css'));
  }
  console.log(`Built @lib/${libName} -> src/libs/${libName}/dist/{index.js,index.d.ts}`);
}

async function main() {
  for (const libName of LIB_ORDER) {
    await buildLibrary(libName);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
