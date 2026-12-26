import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const projects = [
  'js-compute-packages',
  'js-compute-packages/JSAtlas',
  'js-interface-packages/scene-renderer',
  'js-interface-packages/domain-visuals',
  'js-interface-packages/studio-shell',
  'js-interface-packages/mdx-book-studio',
  'js-interface-packages/remotion-studio',
  'js-interface-packages/slidekit-studio',
  'fastdocs',
];
const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const at = (dir, file) => path.join(root, dir, file);
const [command = 'doctor', ...targets] = process.argv.slice(2);

function doctor() {
  const problems = [];
  const [major, minor] = process.versions.node.split('.').map(Number);
  if (major < 22 || (major === 22 && minor < 18)) problems.push('Cần Node.js 22.18 trở lên.');
  for (const dir of projects) {
    if (!existsSync(at(dir, 'package.json'))) { problems.push(`${dir} thiếu package.json`); continue; }
    if (!existsSync(at(dir, 'package-lock.json'))) problems.push(`${dir} thiếu package-lock.json`);
    const pkg = readJson(at(dir, 'package.json'));
    for (const group of ['dependencies', 'devDependencies', 'optionalDependencies']) {
      for (const [name, spec] of Object.entries(pkg[group] ?? {})) {
        if (typeof spec !== 'string' || !spec.startsWith('file:')) continue;
        if (!existsSync(path.resolve(root, dir, spec.slice(5)))) problems.push(`${dir}: thiếu đích file của ${name}`);
      }
    }
  }
  console.log(`Node ${process.version}; ${projects.length} thư mục dự án.`);
  for (const problem of problems) console.error(`- ${problem}`);
  return problems.length === 0;
}

function npm(dir, args) {
  console.log(`\n▶ ${dir}: npm ${args.join(' ')}`);
  const cli = process.env.npm_execpath;
  const result = cli && existsSync(cli)
    ? spawnSync(process.execPath, [cli, ...args], { cwd: path.join(root, dir), stdio: 'inherit' })
    : spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', args, {
      cwd: path.join(root, dir), stdio: 'inherit', shell: process.platform === 'win32',
    });
  if (result.error) console.error(result.error.message);
  return result.status === 0;
}

// Thư viện dùng chung, theo thứ tự phụ thuộc, và lệnh xây dựng của từng gói.
const sharedBuilds = {
  'js-compute-packages': 'build:all',
  'js-interface-packages/scene-renderer': 'build',
  'js-interface-packages/domain-visuals': 'build',
  'js-interface-packages/studio-shell': 'build',
};

function setup(targets) {
  // Run in a fresh checkout. npm ci replaces each project's installed dependencies.
  for (const dir of projects) {
    // Nêu dự án (CI chạy song song) thì chỉ cài thư viện dùng chung và đúng các dự án đó.
    if (targets.length && !sharedBuilds[dir] && !targets.includes(dir)) continue;
    if (!npm(dir, ['ci'])) return false;
    if (sharedBuilds[dir] && !npm(dir, ['run', sharedBuilds[dir]])) return false;
  }
  return true;
}

function check() {
  const checks = [
    ['.', ['interface:check', 'interface:test']],
    ['js-compute-packages', ['lint:all', 'test:all', 'build:all', 'verify:sceneir', 'api:verify', 'guide:verify-order']],
    ['js-compute-packages/JSAtlas', ['lint', 'build', 'verify:examples']],
    ['js-interface-packages/scene-renderer', ['lint', 'build', 'test']],
    ['js-interface-packages/domain-visuals', ['lint', 'build', 'test']],
    ['js-interface-packages/studio-shell', ['lint', 'build', 'test']],
    ['js-interface-packages/mdx-book-studio', ['typecheck', 'test', 'build', 'verify:geometry']],
    ['js-interface-packages/remotion-studio', ['lint', 'test', 'build']],
    ['js-interface-packages/slidekit-studio', ['lint', 'test', 'build', 'verify:lib', 'verify:geometry']],
    ['fastdocs', ['typecheck', 'test', 'build']],
  ];
  const failed = [];
  for (const [dir, tasks] of checks) {
    for (const task of tasks) if (!npm(dir, ['run', task])) failed.push(`${dir}: ${task}`);
  }
  if (failed.length) console.error(`\nKhông đạt ${failed.length} bước:\n${failed.join('\n')}`);
  return failed.length === 0;
}

if (!['doctor', 'setup', 'check'].includes(command) || targets.some((dir) => !projects.includes(dir))) {
  console.error(`Dùng doctor, setup [dự án…] hoặc check. Dự án: ${projects.join(', ')}`);
  process.exitCode = 2;
} else if (command === 'check') {
  if (!check()) process.exitCode = 1;
} else if (!doctor()) {
  process.exitCode = 1;
} else if (command === 'setup') {
  if (!setup(targets)) process.exitCode = 1;
} else {
  console.log('Kiểm tra cấu trúc và phiên bản đạt.');
}
