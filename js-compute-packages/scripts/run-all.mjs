import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { delimiter, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const task = process.argv[2];
const fromProject = process.argv.find((arg) => arg.startsWith('--from='))?.slice('--from='.length);
const projects = [
  'fastgeo',
  'fastcalc',
  'fastgraph',
  'faststats',
  'fastmechanicdynamics',
  'fastthermodynamics',
  'fastelectromagnetics',
  'fastnuclearquantum',
  'fastgeneralchemistry',
  'fastinorganicchemistry',
  'fastorganicchemistry',
  'fastappliedchemistry',
];

if (!task) {
  console.error('Usage: node scripts/run-all.mjs <script-name>');
  process.exit(2);
}

const binDir = join(root, 'node_modules', '.bin');
const requiredBinaries = task === 'test' || ['lint', 'typecheck', 'build'].includes(task)
  ? ['tsc']
  : [];
for (const binary of requiredBinaries) {
  const name = process.platform === 'win32' ? `${binary}.cmd` : binary;
  const fullPath = join(binDir, name);
  if (!existsSync(fullPath)) {
    console.error(`[FAIL] ${task}: required workspace binary missing: ${fullPath}`);
    process.exit(2);
  }
  console.log(`[TOOL] ${binary}: ${fullPath}`);
}

const env = {
  ...process.env,
  PATH: `${binDir}${delimiter}${process.env.PATH ?? ''}`,
  JS_COMPUTE_WORKSPACE_ROOT: root,
  JS_COMPUTE_RUNNER_TASK: task,
};
const npmCli = process.env.npm_execpath ?? join(dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
if (!existsSync(npmCli)) {
  console.error(`[FAIL] npm CLI is not available as a JavaScript entrypoint: ${npmCli}`);
  process.exit(2);
}

const startIndex = fromProject ? projects.indexOf(fromProject) : 0;
if (fromProject && startIndex < 0) {
  console.error(`[FAIL] Unknown --from package: ${fromProject}`);
  process.exit(2);
}

for (const project of projects.slice(startIndex)) {
  const cwd = join(root, project);
  const pkgPath = join(cwd, 'package.json');
  if (!existsSync(pkgPath)) {
    console.error(`[FAIL] ${project}: package.json is missing`);
    process.exit(1);
  }

  let pkg;
  try {
    pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  } catch (error) {
    console.error(`[FAIL] ${project}: invalid package.json: ${error.message}`);
    process.exit(1);
  }

  const targetScript = task === 'build' && !pkg.scripts?.build && pkg.scripts?.['build:examples']
    ? 'build:examples'
    : task;
  if (!pkg.scripts?.[targetScript]) {
    console.error(`[FAIL] ${project}: required script "${targetScript}" is missing`);
    process.exit(1);
  }

  console.log(`\n>>> [${project}] npm run ${targetScript} (sequential; workspace binaries only)`);
  const result = spawnSync(process.execPath, [npmCli, 'run', targetScript, '--prefix', cwd], {
    cwd: root,
    env,
    stdio: 'inherit',
  });
  if (result.error) {
    console.error(`[FAIL] ${project}: could not launch npm: ${result.error.message}`);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`[FAIL] ${project}: ${targetScript} exited with ${result.status ?? result.signal}`);
    process.exit(result.status ?? 1);
  }
}

console.log(`\n[PASS] ${task}: completed sequentially for all ${projects.length} packages`);
