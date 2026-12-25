// Trang chủ Web Docs: khởi động đồng thời 5 ứng dụng interface và mở giao diện điều hướng tại http://localhost:3300.
import http from "node:http";
import net from "node:net";
import readline from "node:readline";
import { FASTDOCS, MDX_BOOK, ROOT, path, spawn, spawnSync } from "./common.mjs";
import { syncMdxBooks } from "./sync-mdx-books.mjs";

const PORTAL_PORT = Number(process.env.WEBDOCS_PORTAL_PORT || 3300);

export const INTERFACE_APPS = [
  {
    id: "jsatlas",
    name: "JSAtlas",
    category: "js-compute-packages",
    port: 3000,
    url: "http://localhost:3000",
    cwd: path.join(ROOT, "js-compute-packages", "JSAtlas"),
    args: ["run", "dev"],
    command: "npm run dev --prefix js-compute-packages/JSAtlas",
    description:
      "Tài liệu & playground trực quan cho 12 gói Toán, Vật lý & Hóa học (fastcalc, fastgeo, fastgraph, faststats, fastmechanicdynamics, fastthermodynamics, fastelectromagnetics, fastnuclearquantum, fastgeneralchemistry, fastinorganicchemistry, fastorganicchemistry, fastappliedchemistry).",
  },
  {
    id: "remotion-studio",
    name: "remotion-studio",
    category: "js-interface-packages",
    port: 3100,
    url: "http://localhost:3100",
    cwd: path.join(ROOT, "js-interface-packages", "remotion-studio"),
    args: ["run", "dev"],
    command: "npm run dev --prefix js-interface-packages/remotion-studio",
    description: "Showcase thư viện component video/animation Remotion & ví dụ STEM.",
  },
  {
    id: "slidekit-studio",
    name: "slidekit-studio",
    category: "js-interface-packages",
    port: 3101,
    url: "http://localhost:3101",
    cwd: path.join(ROOT, "js-interface-packages", "slidekit-studio"),
    args: ["run", "dev"],
    command: "npm run dev --prefix js-interface-packages/slidekit-studio",
    description: "Slide Catalog 1280×720, Live Deck Demo (4 thẻ kiểm tra) & MDX Compiler Lab.",
  },
  {
    id: "mdx-book-studio",
    name: "mdx-book-studio",
    category: "js-interface-packages",
    port: 3102,
    url: "http://localhost:3102",
    cwd: MDX_BOOK,
    args: ["run", "dev"],
    command: "npm run dev --prefix js-interface-packages/mdx-book-studio",
    description: "Trình xem trước sách MDX, Book*Section Templates & thư viện sách mẫu tại examples/books/.",
  },
  {
    id: "fastdocs",
    name: "FastDocs",
    category: "fastdocs",
    port: 3200,
    url: "http://localhost:3200",
    cwd: FASTDOCS,
    args: ["run", "dev"],
    command: "npm run dev --prefix fastdocs",
    description: "Nền tảng sách điện tử, tài khoản, tủ sách & trình đọc tích hợp mdx-books.",
  },
];

function tryConnect(port, host, timeoutMs) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ port, host });
    const done = (ready) => {
      socket.destroy();
      resolve(ready);
    };
    socket.setTimeout(timeoutMs);
    socket.once("connect", () => done(true));
    socket.once("timeout", () => done(false));
    socket.once("error", () => done(false));
  });
}

async function checkPortOpen(port, timeoutMs = 400) {
  if (await tryConnect(port, "127.0.0.1", timeoutMs)) return true;
  return tryConnect(port, "::1", timeoutMs);
}

function renderPortalHtml() {
  const cardsHtml = INTERFACE_APPS.map(
    (app) => `
      <article class="card" data-app-id="${app.id}">
        <div class="card-top">
          <div>
            <span class="category">${app.category}</span>
            <h2>${app.name}</h2>
          </div>
          <span class="status pending" id="status-${app.id}">
            <span class="dot"></span>
            <span class="label">Đang khởi động...</span>
          </span>
        </div>
        <p class="desc">${app.description}</p>
        <div class="meta">
          <code>:${app.port}</code>
          <code class="cmd">${app.command}</code>
        </div>
        <div class="actions">
          <a class="open-btn" href="${app.url}" target="_blank" rel="noopener noreferrer">
            Mở ${app.name} ↗
          </a>
        </div>
      </article>
    `,
  ).join("\n");

  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Web Docs — Trang chủ Ứng dụng Interface</title>
    <style>
      :root {
        color-scheme: light;
        --bg: #f4f4f6;
        --surface: #ffffff;
        --ink: #111827;
        --muted: #6b7280;
        --border: #e5e7eb;
        --accent: #111827;
        --ok-bg: #ecfdf5;
        --ok-fg: #047857;
        --wait-bg: #fffbeb;
        --wait-fg: #b45309;
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
        background: var(--bg);
        color: var(--ink);
        line-height: 1.5;
      }
      .wrap {
        max-width: 1120px;
        margin: 0 auto;
        padding: 40px 24px 64px;
      }
      header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: flex-end;
        gap: 16px;
        padding-bottom: 24px;
        border-bottom: 1px solid var(--border);
        margin-bottom: 28px;
      }
      h1 {
        margin: 0 0 6px;
        font-size: 28px;
        letter-spacing: -0.02em;
      }
      .subtitle {
        margin: 0;
        color: var(--muted);
        font-size: 14.5px;
      }
      .badge-portal {
        font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
        font-size: 12.5px;
        background: var(--surface);
        border: 1px solid var(--border);
        padding: 6px 12px;
        border-radius: 999px;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 18px;
      }
      .card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 14px;
        padding: 20px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        box-shadow: 0 8px 24px -16px rgba(17, 24, 39, 0.16);
      }
      .card-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
      }
      .category {
        display: inline-block;
        font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
        font-size: 11px;
        color: var(--muted);
        margin-bottom: 2px;
      }
      h2 {
        margin: 0;
        font-size: 18px;
        letter-spacing: -0.01em;
      }
      .status {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .status.pending { background: var(--wait-bg); color: var(--wait-fg); }
      .status.ready { background: var(--ok-bg); color: var(--ok-fg); }
      .dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: currentColor;
      }
      .desc {
        margin: 0;
        color: #374151;
        font-size: 13.5px;
        flex: 1;
      }
      .meta {
        display: flex;
        flex-direction: column;
        gap: 4px;
        background: #f9fafb;
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 8px 10px;
        font-size: 11.5px;
        overflow-x: auto;
      }
      .meta code {
        font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
        color: #1f2937;
        white-space: nowrap;
      }
      .actions {
        padding-top: 4px;
      }
      .open-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        padding: 9px 14px;
        border-radius: 9px;
        background: var(--accent);
        color: #ffffff;
        text-decoration: none;
        font-size: 13.5px;
        font-weight: 600;
        transition: opacity 0.15s ease;
      }
      .open-btn:hover { opacity: 0.88; }
      footer {
        margin-top: 32px;
        font-size: 12.5px;
        color: var(--muted);
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }
    </style>
  </head>
  <body>
    <div class="wrap">
      <header>
        <div>
          <h1>Trang chủ Web Docs</h1>
          <p class="subtitle">Cổng điều hướng tập trung cho 5 ứng dụng interface đang chạy song song.</p>
        </div>
        <span class="badge-portal">Portal · http://localhost:${PORTAL_PORT}</span>
      </header>

      <main class="grid">
        ${cardsHtml}
      </main>

      <footer>
        <span>Trạng thái cổng tự động cập nhật mỗi 2 giây qua <code>/api/status</code>.</span>
        <span>Bấm <code>Ctrl+C</code> trong terminal để tắt toàn bộ hệ thống.</span>
      </footer>
    </div>

    <script>
      async function refreshStatus() {
        try {
          const res = await fetch('/api/status', { cache: 'no-store' });
          const data = await res.json();
          for (const item of data.apps) {
            const el = document.getElementById('status-' + item.id);
            if (!el) continue;
            el.className = 'status ' + (item.ready ? 'ready' : 'pending');
            const lbl = el.querySelector('.label');
            if (lbl) lbl.textContent = item.ready ? 'Sẵn sàng' : 'Đang khởi động...';
          }
        } catch {
          // Bỏ qua lỗi mạng tạm thời khi tắt server
        }
      }
      refreshStatus();
      setInterval(refreshStatus, 2000);
    </script>
  </body>
</html>`;
}

if (process.env.WEBDOCS_PORTAL_SKIP_SYNC !== "1") {
  if (syncMdxBooks() !== 0) {
    console.warn("⚠ Không đồng bộ được mdx-books mới nhất (FastDocs sẽ dùng bản hiện có) — vẫn tiếp tục mở Portal.");
  }
}

const server = http.createServer(async (req, res) => {
  if (req.url === "/api/status") {
    const apps = await Promise.all(
      INTERFACE_APPS.map(async (app) => ({
        id: app.id,
        name: app.name,
        port: app.port,
        url: app.url,
        ready: await checkPortOpen(app.port),
      })),
    );
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ portalPort: PORTAL_PORT, apps }));
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(renderPortalHtml());
});

server.on("error", (err) => {
  if (err && typeof err === "object" && "code" in err && err.code === "EADDRINUSE") {
    console.error(`✖ Cổng ${PORTAL_PORT} đang được sử dụng. Hãy tắt tiến trình cũ hoặc đặt WEBDOCS_PORTAL_PORT=<cổng khác>.`);
  } else {
    console.error("✖ Lỗi máy chủ Portal:", err);
  }
  process.exit(1);
});

server.listen(PORTAL_PORT, "127.0.0.1", () => {
  console.log(`\nTrang chủ Web Docs: http://localhost:${PORTAL_PORT}`);
  for (const app of INTERFACE_APPS) {
    console.log(`  ${app.name.padEnd(16)} ${app.url}`);
  }
  console.log("Bấm Ctrl+C một lần để tắt Trang chủ và toàn bộ 5 ứng dụng.\n");
});

const children =
  process.env.WEBDOCS_PORTAL_SKIP_APPS === "1"
    ? []
    : INTERFACE_APPS.map((app) => {
        const child = spawn(`npm ${app.args.join(" ")}`, {
          cwd: app.cwd,
          shell: true,
          stdio: ["ignore", "pipe", "pipe"],
        });
        for (const stream of [child.stdout, child.stderr]) {
          readline
            .createInterface({ input: stream })
            .on("line", (line) => console.log(`[${app.id}] ${line}`));
        }
        child.on("exit", (code) => {
          if (!stopping) console.log(`[${app.id}] đã dừng (mã ${code})`);
        });
        return child;
      });

let stopping = false;
function stopAll() {
  if (stopping) return;
  stopping = true;
  console.log("\nĐang tắt Trang chủ và các ứng dụng interface...");
  server.close();
  for (const child of children) {
    if (child.pid) {
      if (process.platform === "win32") {
        spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
      } else {
        child.kill("SIGTERM");
      }
    }
  }
  process.exit(0);
}

process.on("SIGINT", stopAll);
process.on("SIGTERM", stopAll);

if (process.env.WEBDOCS_PORTAL_AUTOSTOP_MS) {
  setTimeout(stopAll, Number(process.env.WEBDOCS_PORTAL_AUTOSTOP_MS));
}
