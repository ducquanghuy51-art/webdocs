// Gom một file mô phỏng *.sim.ts thành một file HTML tự đủ (M5 nhóm 3).
//
// Mã của người soạn KHÔNG chạy ở đây: esbuild chỉ đọc và gom. Mã chỉ chạy trong khung sandbox
// trên máy người đọc. Gom trong một tiến trình Node riêng (như *.fig.ts): giữ compiler đồng bộ,
// giới hạn thời gian, và esbuild được tìm từ thư mục sách (thư viện tùy chọn, chỉ người soạn cần).
import { spawnSync } from "node:child_process";
import path from "node:path";

import { withDiskCache } from "../../../compute/runtime/disk-cache.ts";
import { FIGURE_COLORS } from "../../../compute/theme/figure-palette.ts";

const TIMEOUT_MS = 20_000;
const MARK = "\u0000mdx-books-simulation\u0000";

export const SIM_TS_SUFFIX = ".sim.ts";

/** Một lỗi gom, vị trí trong file .sim.ts (hoặc file nó nạp). */
interface BundleProblem {
  file?: string;
  line?: number;
  column?: number;
  text: string;
}

const RUNNER = `
const [entry, context] = process.argv.slice(1);
const done = (result) => process.stdout.write(${JSON.stringify(MARK)} + JSON.stringify(result), () => process.exit(0));
let esbuild = null;
try {
  esbuild = await import("esbuild");
} catch {}
const problems = (error) =>
  (error?.errors ?? [{ text: String(error?.message ?? error) }]).map((e) => ({
    file: e.location?.file, line: e.location?.line, column: (e.location?.column ?? -1) + 1, text: e.text,
  }));
// esbuild mặc định coi địa chỉ http(s) là "bên ngoài" và để nguyên; mô phỏng phải tự đủ nên từ chối.
const noNetwork = {
  name: "no-network",
  setup(build) {
    build.onResolve({ filter: /^(https?:)?\\/\\// }, (args) => ({
      errors: [{ text: 'Could not resolve "' + args.path + '"' }],
    }));
  },
};
const common = {
  bundle: true, write: false, platform: "browser", target: "es2020", minify: true,
  legalComments: "none", logLevel: "silent", absWorkingDir: process.cwd(),
  loader: { ".ts": "ts" }, plugins: [noNetwork],
};
if (esbuild === null) {
  done({ missing: true });
} else {
  try {
    // Bước 1: kiểm file có 'export default'.
    const probe = await esbuild.build({ ...common, entryPoints: [entry], format: "esm", metafile: true, minify: false });
    const exported = Object.values(probe.metafile.outputs).flatMap((o) => o.exports);
    if (!exported.includes("default")) {
      done({ problems: [{ text: "File mô phỏng phải có 'export default function (root, context)'." }] });
    } else {
      // Bước 2: gom thành một khối chạy trực tiếp, gọi hàm đó khi trang tải xong.
      const wrapper = [
        "import mount from " + JSON.stringify(entry) + ";",
        "if (typeof mount !== 'function') throw new Error(" + JSON.stringify("'export default' của file mô phỏng phải là một hàm.") + ");",
        "const root = document.getElementById('root');",
        "mount(root, { colors: " + context + ", width: root.clientWidth, height: root.clientHeight });",
      ].join(String.fromCharCode(10));
      const result = await esbuild.build({
        ...common, format: "iife",
        stdin: { contents: wrapper, resolveDir: process.cwd(), sourcefile: "mdx-books-entry.ts", loader: "ts" },
      });
      done({ js: result.outputFiles[0].text });
    }
  } catch (error) {
    done({ problems: problems(error) });
  }
}
`;

/** Chống mã gom làm vỡ thẻ script của trang. */
function escapeForScript(js: string): string {
  return js.replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");
}

function page(js: string): string {
  return [
    "<!doctype html>",
    '<html lang="vi">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    "<title>Mô phỏng</title>",
    `<style>:root{--text:#1a1a1a;--bg:#ffffff;--muted:#555555;--line:#d4d4d4;--accent:#1a4f8b;--accent-2:#a33b2b}html,body{margin:0;height:100%}body{font-family:"EB Garamond","Times New Roman","Liberation Serif",serif;background:#ffffff;color:#1a1a1a}#root{width:100%;height:100%;box-sizing:border-box}</style>`,
    "</head>",
    '<body><div id="root"></div>',
    `<script>${escapeForScript(js)}</script>`,
    "</body>",
    "</html>",
    "",
  ].join("\n");
}

/** Màu thật dùng trong khung mô phỏng (giá trị cố định, ghi vào `colors` của hàm mô phỏng). */
const SIMULATION_COLORS = {
  text: "#1a1a1a",
  muted: "#555555",
  line: "#d4d4d4",
  accent: "#1a4f8b",
  accent2: "#a33b2b",
  background: "#ffffff",
} satisfies Record<keyof typeof FIGURE_COLORS, string>;

function describe(problem: BundleProblem, entry: string): string {
  let text = problem.text;
  if (/Could not resolve "https?:\/\//i.test(text)) {
    text = `${text}. Mô phỏng không được nạp địa chỉ mạng: hãy cài gói vào dự án rồi import theo tên gói.`;
  } else if (/Could not resolve "[^./]/.test(text)) {
    text = `${text}. Thư mục sách phải nằm trong một dự án đã cài gói này (npm install).`;
  }
  const file = problem.file ? path.resolve(path.dirname(entry), problem.file) : entry;
  const shown = path.basename(file);
  const where = problem.line ? `${shown}:${problem.line}:${problem.column ?? 1}` : shown;
  return `${where}: ${text}`;
}

/** Gom `*.sim.ts` thành HTML. Ném Error bằng tiếng Việt nếu hỏng. */
export function bundleSimulation(entry: string): Buffer {
  const colors = JSON.stringify(SIMULATION_COLORS);
  // Chỉ nhớ mã JavaScript đã gom; trang HTML bao quanh dựng lại mỗi lần (rẻ, và mã trang đổi thì có hiệu lực ngay).
  const js = withDiskCache("sim", entry, `${RUNNER}\n${colors}`, () => bundleProcess(entry, colors));
  return Buffer.from(page(js), "utf8");
}

function bundleProcess(entry: string, colors: string): string {
  const environment = { ...process.env };
  delete environment.NODE_OPTIONS;
  const child = spawnSync(
    process.execPath,
    ["--input-type=module", "--eval", RUNNER, "--", entry, colors],
    {
      cwd: path.dirname(entry),
      env: environment,
      encoding: "utf8",
      timeout: TIMEOUT_MS,
      maxBuffer: 64 * 1024 * 1024,
    },
  );
  if ((child.error as NodeJS.ErrnoException | undefined)?.code === "ETIMEDOUT") {
    throw new Error(`gom file mô phỏng quá ${TIMEOUT_MS / 1000} giây.`);
  }
  const start = child.stdout?.lastIndexOf(MARK) ?? -1;
  if (start < 0) {
    throw new Error(`gom file mô phỏng dừng mà không trả kết quả. ${(child.stderr ?? "").trim().slice(-400)}`);
  }
  const result = JSON.parse(child.stdout.slice(start + MARK.length)) as {
    js?: string;
    problems?: BundleProblem[];
    missing?: boolean;
  };
  if (result.missing) {
    throw new Error(
      "cần công cụ gom file esbuild để dùng *.sim.ts. Chạy 'npm install esbuild' trong dự án chứa sách (chỉ máy người soạn cần).",
    );
  }
  if (result.js === undefined) {
    const problems = result.problems ?? [{ text: "không rõ lỗi." }];
    throw new Error(problems.slice(0, 5).map((p) => describe(p, entry)).join("\n"));
  }
  return result.js;
}
