import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const task = process.argv[2];
if (!task) {
  console.error('Usage: node scripts/run-all.mjs <script-name>');
  process.exit(1);
}

const root = process.cwd();
const projects = ['fastgeo.js', 'fastcalc.js', 'fastgraph.js', 'faststat.js'];

for (const project of projects) {
  const cwd = join(root, project);
  const pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'));
  const targetScript = task === 'build' && !pkg.scripts?.build && pkg.scripts?.['build:examples']
    ? 'build:examples'
    : task;

  if (!pkg.scripts?.[targetScript]) {
    console.log(`[SKIP] ${project}: no script "${targetScript}"`);
    continue;
  }

  const runner = project === 'fastcalc.js' ? 'pnpm' : 'npm';
  console.log(`\n>>> [${project}] ${runner} run ${targetScript}`);
  execSync(`${runner} run ${targetScript}`, { cwd, stdio: 'inherit' });
}
