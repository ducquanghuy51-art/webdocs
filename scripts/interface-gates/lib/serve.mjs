// Tiến trình con: mở một studio ở chế độ dev hoặc phục vụ bản build đã có.
// node serve.mjs <thư mục studio> <dev|build> <cổng> <thư mục cache>
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [studioDir, mode, port, cacheDir] = process.argv.slice(2);
process.chdir(studioDir);
const vite = await import(pathToFileURL(path.join(studioDir, 'node_modules/vite/dist/node/index.js')).href);
const listen = { host: '127.0.0.1', port: Number(port), strictPort: true };

if (mode === 'dev') {
  // Cache riêng: không ghi vào node_modules, không đụng máy chủ dev đang mở của người khác.
  const server = await vite.createServer({
    root: studioDir,
    cacheDir,
    logLevel: 'error',
    server: { ...listen, hmr: false, watch: null },
  });
  await server.listen();
} else {
  await vite.preview({ root: studioDir, logLevel: 'error', preview: listen });
}
process.stdout.write('READY\n');
process.on('disconnect', () => process.exit(0));
