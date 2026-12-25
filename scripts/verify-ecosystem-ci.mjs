import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const withFastdocs = process.argv.includes("--with-fastdocs");
const withBrowserGate = process.argv.includes("--with-browser-gate");
const npmBin = process.platform === "win32" ? "npm.cmd" : "npm";
const npxBin = process.platform === "win32" ? "npx.cmd" : "npx";

const steps = [
  {
    label: "1a. Cong tinh cua ba studio (interface:check)",
    cwd: ROOT,
    cmd: "node",
    args: ["scripts/verify-interface-symmetry.mjs"],
  },
  {
    label: "1b. Test cua cong tinh (interface:test)",
    cwd: ROOT,
    cmd: npmBin,
    args: ["run", "interface:test"],
  },
  {
    label: "2a. @webdocs/domain-visuals: lint",
    cwd: path.join(ROOT, "js-interface-packages/domain-visuals"),
    cmd: npmBin,
    args: ["run", "lint"],
  },
  {
    label: "2b. @webdocs/domain-visuals: build",
    cwd: path.join(ROOT, "js-interface-packages/domain-visuals"),
    cmd: npmBin,
    args: ["run", "build"],
  },
  {
    label: "2c. @webdocs/domain-visuals: test",
    cwd: path.join(ROOT, "js-interface-packages/domain-visuals"),
    cmd: npmBin,
    args: ["test"],
  },
  {
    label: "2d. @webdocs/studio-shell: lint",
    cwd: path.join(ROOT, "js-interface-packages/studio-shell"),
    cmd: npmBin,
    args: ["run", "lint"],
  },
  {
    label: "2e. @webdocs/studio-shell: build",
    cwd: path.join(ROOT, "js-interface-packages/studio-shell"),
    cmd: npmBin,
    args: ["run", "build"],
  },
  {
    label: "2f. @webdocs/studio-shell: test",
    cwd: path.join(ROOT, "js-interface-packages/studio-shell"),
    cmd: npmBin,
    args: ["test"],
  },
  {
    label: "3a. slidekit-studio: tsc --noEmit",
    cwd: path.join(ROOT, "js-interface-packages/slidekit-studio"),
    cmd: npxBin,
    args: ["tsc", "--noEmit"],
  },
  {
    label: "3b. slidekit-studio: npm test",
    cwd: path.join(ROOT, "js-interface-packages/slidekit-studio"),
    cmd: npmBin,
    args: ["test"],
  },
  {
    label: "4a. remotion-studio: tsc --noEmit",
    cwd: path.join(ROOT, "js-interface-packages/remotion-studio"),
    cmd: npxBin,
    args: ["tsc", "--noEmit"],
  },
  {
    label: "4b. remotion-studio: vitest run",
    cwd: path.join(ROOT, "js-interface-packages/remotion-studio"),
    cmd: npxBin,
    args: ["vitest", "run"],
  },
  {
    label: "5a. mdx-book-studio: tsc --noEmit",
    cwd: path.join(ROOT, "js-interface-packages/mdx-book-studio"),
    cmd: npxBin,
    args: ["tsc", "--noEmit"],
  },
  {
    label: "5b. mdx-book-studio: npm test",
    cwd: path.join(ROOT, "js-interface-packages/mdx-book-studio"),
    cmd: npmBin,
    args: ["test"],
  },
];

if (withBrowserGate) {
  // Khong co trinh duyet thi hai cong nay chi doc ma tinh; luon bat buoc trinh duyet de khong dat gia.
  const browserArgs = ["run", "verify:geometry", "--", "--require-browser"];
  steps.push(
    {
      label: "6a. slidekit-studio: Geometry & Contrast Gate",
      cwd: path.join(ROOT, "js-interface-packages/slidekit-studio"),
      cmd: npmBin,
      args: browserArgs,
    },
    {
      label: "6b. mdx-book-studio: Reading, Print & Contrast Gate",
      cwd: path.join(ROOT, "js-interface-packages/mdx-book-studio"),
      cmd: npmBin,
      args: browserArgs,
    },
  );
}

if (withFastdocs) {
  steps.push({
    label: "7. fastdocs + mdx-book-studio: npm run check",
    cwd: ROOT,
    cmd: npmBin,
    args: ["run", "check"],
  });
}

for (const step of steps) {
  console.log(`\n▶ ${step.label}`);
  const res = spawnSync(step.cmd, step.args, {
    cwd: step.cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (res.status !== 0) {
    console.error(`\n✖ FAIL tai buoc: ${step.label}`);
    process.exit(res.status ?? 1);
  }
}

console.log(`\n✔ TOAN BO ${steps.length}/${steps.length} CONG KIEM DINH HE SINH THAI PASS!`);
