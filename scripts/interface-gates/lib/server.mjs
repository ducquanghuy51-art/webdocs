import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SERVE = path.join(path.dirname(fileURLToPath(import.meta.url)), 'serve.mjs');
const children = new Set();
const claimed = new Set();

const stopAll = () => children.forEach((child) => child.kill('SIGKILL'));
process.on('exit', stopAll);
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => process.exit(130));

const isFree = (port) =>
  new Promise((resolve) => {
    const probe = net.createServer().once('error', () => resolve(false));
    probe.listen(port, '127.0.0.1', () => probe.close(() => resolve(true)));
  });

async function claimPort(base, span = 20) {
  for (let port = base; port < base + span; port += 1) {
    if (claimed.has(port)) continue;
    claimed.add(port);
    if (await isFree(port)) return port;
  }
  throw new Error(`Không còn cổng trống trong dải ${base}-${base + span - 1}`);
}

function run(command, args, options) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { ...options, stdio: ['ignore', 'pipe', 'pipe'] });
    children.add(child);
    let output = '';
    child.stdout.on('data', (chunk) => (output += chunk));
    child.stderr.on('data', (chunk) => (output += chunk));
    child.on('close', (code) => {
      children.delete(child);
      resolve({ code, output });
    });
  });
}

/** Mở một studio, trả về địa chỉ và hàm tắt. Chế độ build luôn chạy `npm run build` của chính studio. */
export async function startStudio({ studioDir, mode, portBase, portSpan, cacheDir }) {
  if (mode === 'build') {
    const built = await run('npm', ['run', '-s', 'build'], { cwd: studioDir });
    if (built.code !== 0) throw new Error(`npm run build hỏng ở ${studioDir}\n${built.output.slice(-2000)}`);
  }
  const port = await claimPort(portBase, portSpan);
  fs.mkdirSync(cacheDir, { recursive: true });
  const child = spawn(process.execPath, [SERVE, studioDir, mode, String(port), cacheDir], {
    stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
  });
  children.add(child);
  let log = '';
  child.stderr.on('data', (chunk) => (log += chunk));
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`Máy chủ không sẵn sàng sau 60 giây\n${log}`)), 60_000);
    child.stdout.on('data', (chunk) => {
      if (!String(chunk).includes('READY')) return;
      clearTimeout(timer);
      resolve();
    });
    child.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Máy chủ dừng với mã ${code}\n${log}`));
    });
  });
  return {
    url: `http://127.0.0.1:${port}`,
    stop: () =>
      new Promise((resolve) => {
        children.delete(child);
        child.removeAllListeners('exit');
        child.once('exit', resolve);
        child.kill();
      }),
  };
}
