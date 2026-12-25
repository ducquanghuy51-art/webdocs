import { spawn, spawnSync } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const apps = [
  ['js-compute-packages/JSAtlas', 'vite'],
  ['js-interface-packages/remotion-studio', 'vite'],
  ['js-interface-packages/slidekit-studio', 'vite'],
  ['js-interface-packages/mdx-book-studio', 'vite'],
  ['fastdocs', 'next'],
];
let activeChild;

async function freePort() {
  const server = net.createServer();
  await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  await new Promise((resolve) => server.close(resolve));
  return port;
}

function stop(child) {
  if (!child.pid) return;
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    try { process.kill(-child.pid, 'SIGTERM'); } catch { /* Already stopped. */ }
  }
}

async function smoke(dir, kind) {
  const port = await freePort();
  const project = path.join(root, dir);
  const bin = kind === 'next'
    ? path.join(project, 'node_modules/next/dist/bin/next')
    : path.join(project, 'node_modules/vite/bin/vite.js');
  const args = kind === 'next'
    ? [bin, 'dev', '--turbopack', '--port', String(port), '--hostname', '127.0.0.1']
    : [bin, '--port', String(port), '--host', '127.0.0.1', '--strictPort'];
  const child = spawn(process.execPath, args, {
    cwd: project, detached: process.platform !== 'win32', stdio: ['ignore', 'pipe', 'pipe'],
  });
  activeChild = child;
  let output = '';
  let failure;
  child.stdout?.on('data', (chunk) => { output = (output + chunk).slice(-8000); });
  child.stderr?.on('data', (chunk) => { output = (output + chunk).slice(-8000); });
  child.on('error', (error) => { failure = error.message; });
  console.log(`[START] ${dir} on localhost:${port}`);
  const deadline = Date.now() + 90_000;
  try {
    while (Date.now() < deadline && !failure && child.exitCode === null && child.signalCode === null) {
      try {
        const response = await fetch(`http://127.0.0.1:${port}/`, { signal: AbortSignal.timeout(1_500) });
        await response.body?.cancel();
        if (response.ok) return true;
        failure = `HTTP ${response.status}`;
      } catch { /* Server may still be starting. */ }
      await delay(300);
    }
    console.error(`[FAIL] ${dir}: ${failure ?? `exit ${child.exitCode ?? child.signalCode ?? 'timeout'}`}\n${output}`);
    return false;
  } finally {
    stop(child);
    activeChild = undefined;
    if (child.exitCode === null && child.signalCode === null) {
      await new Promise((resolve) => child.once('exit', resolve));
    }
  }
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => {
    if (activeChild) stop(activeChild);
    process.exit(1);
  });
}

let failures = 0;
for (const [dir, kind] of apps) {
  const ok = await smoke(dir, kind);
  if (ok) console.log(`[PASS] ${dir}`);
  else failures++;
}
if (failures) process.exitCode = 1;
