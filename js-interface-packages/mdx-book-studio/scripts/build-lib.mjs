import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const TSC_BIN = path.join(ROOT_DIR, "node_modules", "typescript", "bin", "tsc");

fs.rmSync(path.join(ROOT_DIR, "dist"), { recursive: true, force: true });

execFileSync(process.execPath, [TSC_BIN, "-p", "tsconfig.build.json"], {
  cwd: ROOT_DIR,
  stdio: "inherit",
});

fs.cpSync(
  path.join(ROOT_DIR, "src", "lib", "book", "themes"),
  path.join(ROOT_DIR, "dist", "lib", "book", "themes"),
  {
    recursive: true,
    filter: (s) => fs.statSync(s).isDirectory() || s.endsWith(".css"),
  },
);

console.log("✔ Built mdx-books -> dist/{schema,compiler,lib,server}");
