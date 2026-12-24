import {execFileSync} from 'child_process';
import fs from 'fs';
import path from 'path';
import {build} from 'esbuild';

const ROOT_DIR = process.cwd();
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
  '@webdocs/domain-visuals',
  '@webdocs/domain-visuals/math',
  '@webdocs/domain-visuals/physics',
  '@webdocs/domain-visuals/chemistry',
  '@webdocs/domain-visuals/charts',
  '@webdocs/domain-visuals/code',
  '@webdocs/domain-visuals/schemas',
  '@webdocs/domain-visuals/theme',
];

function emitDeclarations(libName) {
  const pkgDir = LIB_DIRS[libName];
  const outDir = path.join(ROOT_DIR, 'dist-libs', libName);
  const tmpTsconfigPath = path.join(pkgDir, 'tsconfig.build.tmp.json');
  const relTypes = (targetLib) => {
    const r = path.relative(pkgDir, path.join(ROOT_DIR, 'dist-libs', targetLib, 'index.d.ts')).replace(/\\/g, '/');
    return r.startsWith('.') ? r : './' + r;
  };
  const coreTypesRel = relTypes('core');
  const primTypesRel = relTypes('primitives');
  const videoTypesRel = relTypes('video');

  const isDomainLib = ['math', 'physics', 'chemistry', 'charts', 'code'].includes(libName);
  const tsconfig = {
    compilerOptions: {
      target: 'ES2022',
      module: 'ESNext',
      moduleResolution: 'bundler',
      jsx: 'react-jsx',
      declaration: true,
      emitDeclarationOnly: true,
      outDir,
      rootDir: isDomainLib ? path.join(ROOT_DIR, 'src', 'lib', 'domains') : pkgDir,
      skipLibCheck: true,
      esModuleInterop: true,
      paths:
        libName === 'core'
          ? {}
          : {
              '@lib/core': [coreTypesRel],
              '@lib/primitives': [primTypesRel],
              '@lib/video': [videoTypesRel],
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
    if (isDomainLib && !fs.existsSync(path.join(outDir, 'index.d.ts'))) {
      fs.writeFileSync(
        path.join(outDir, 'index.d.ts'),
        `export * from './${libName}/index.js';\n`,
      );
    }
  } finally {
    fs.rmSync(tmpTsconfigPath, {force: true});
  }
}

async function buildLibrary(libName) {
  const pkgDir = LIB_DIRS[libName];
  const entryFile = path.join(pkgDir, 'index.ts');
  const distDir = path.join(pkgDir, 'dist');

  fs.rmSync(distDir, {recursive: true, force: true});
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

  emitDeclarations(libName);
  const katexCssSrc = path.join(pkgDir, 'katex.css');
  if (fs.existsSync(katexCssSrc)) {
    fs.copyFileSync(katexCssSrc, path.join(distDir, 'katex.css'));
  }
  console.log(`Built @lib/${libName} -> ${path.relative(ROOT_DIR, distDir).replace(/\\/g, '/')}/{index.js,index.d.ts}`);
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
