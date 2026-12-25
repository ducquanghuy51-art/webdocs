// Phần chung của các bộ kiểm mở bản build bằng trình duyệt thật.
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { preview } from "vite";

const ROOT_DIR = path.resolve(import.meta.dirname, "..", "..");

/** `require` nhận cả bản cài chung của máy (NODE_PATH), `import` thì không. `null`: máy chưa có Playwright. */
export function loadPlaywright() {
  try {
    return createRequire(import.meta.url)("playwright");
  } catch {
    return null;
  }
}

/** Mở bản build trong `dist-app/` ở `AUDIT_PORT` (mặc định 4181). */
export async function startPreview() {
  if (!existsSync(path.join(ROOT_DIR, "dist-app", "index.html"))) {
    throw new Error("Chưa có bản build: chạy `npm run build` trước.");
  }
  const port = Number(process.env.AUDIT_PORT ?? 4181);
  const server = await preview({
    root: ROOT_DIR,
    logLevel: "warn",
    preview: { host: "127.0.0.1", port, strictPort: true },
  });
  return { url: `http://127.0.0.1:${port}`, close: () => server.close() };
}
