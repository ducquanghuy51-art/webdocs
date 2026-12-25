import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { lockProblems, updateLock } from "./fastdocs-lock.mjs";

const FASTDOCS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../fastdocs");
const TGZ = fs.readdirSync(path.join(FASTDOCS, "vendor")).find((name) => /^mdx-books-.*\.tgz$/.test(name));

test("lockfile của fastdocs khớp tệp mdx-books đã gắn và không có liên kết gãy", () => {
  assert.deepEqual(lockProblems(FASTDOCS), []);
});

test("mã băm cũ bị phát hiện và được cập nhật khi gắn lại", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "fastdocs-lock-"));
  const dir = path.join(root, "fastdocs");
  fs.mkdirSync(path.join(dir, "vendor"), { recursive: true });
  for (const name of ["domain-visuals", "scene-renderer"]) fs.mkdirSync(path.join(root, "js-interface-packages", name), { recursive: true });
  fs.copyFileSync(path.join(FASTDOCS, "vendor", TGZ), path.join(dir, "vendor", TGZ));
  const lock = JSON.parse(fs.readFileSync(path.join(FASTDOCS, "package-lock.json"), "utf8"));
  lock.packages["node_modules/mdx-books"].integrity = "sha512-cu";
  fs.writeFileSync(path.join(dir, "package-lock.json"), JSON.stringify(lock));
  const stale = lockProblems(dir).filter((p) => p.includes("mã băm"));
  assert.equal(stale.length, 1);
  updateLock(dir, TGZ);
  assert.deepEqual(lockProblems(dir).filter((p) => p.includes("mã băm")), []);
  fs.rmSync(root, { recursive: true });
});
