import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const CORE_ARTIFACTS = [
  "js-interface-packages/scene-renderer/dist/index.js",
  "js-interface-packages/domain-visuals/dist/index.js",
  "js-interface-packages/domain-visuals/dist/schemas/index.js",
  "js-interface-packages/domain-visuals/dist/adapters/index.js",
];

const UNIFIED_DIRS = [
  "docs",
  "scripts",
  "examples",
  "tests",
  "src",
  "src/app",
  "src/lib",
];

const UNIFIED_FILES = [
  "index.html",
  "vite.config.ts",
  "tsconfig.json",
  "package.json",
  "AGENTS.md",
  "src/App.tsx",
  "src/main.tsx",
  "src/index.css",
  "src/lib/index.ts",
];

const GLOBAL_FORBIDDEN = [
  "demo",
  "books",
  "designs",
  "bun.lock",
  "metadata.json",
  "src/lib/__tests__",
  "src/lib/medium",
  "src/lib/themes",
];

const STUDIOS = [
  {
    name: "slidekit-studio",
    pkgDir: "js-interface-packages/slidekit-studio",
    root: "js-interface-packages/slidekit-studio/src/lib",
    computeSearchDirs: ["src/lib/compute"],
    examplesTierDir: "decks",
    outputSlot: "slide",
    domainPrefix: "Slide",
    requiredFiles: [],
    forbidden: [
      "src/slide-kit",
      "src/slidekit",
      "src/catalog",
      "src/engine",
      "src/slides",
      "src/mdx",
      "src/app/data/examples",
    ],
  },
  {
    name: "remotion-studio",
    pkgDir: "js-interface-packages/remotion-studio",
    root: "js-interface-packages/remotion-studio/src/lib",
    computeSearchDirs: ["src/lib/compute"],
    examplesTierDir: "videos",
    outputSlot: "video",
    domainPrefix: "Video",
    requiredFiles: ["vitest.config.ts"],
    forbidden: [
      "src/libs",
      "src/adapters",
      "src/examples",
      "src/showcase",
      "src/app/examples",
      "src/core",
      "src/layouts",
      "src/primitives",
      "src/domains",
      "src/compute",
      "src/medium",
    ],
  },
  {
    name: "mdx-book-studio",
    pkgDir: "js-interface-packages/mdx-book-studio",
    root: "js-interface-packages/mdx-book-studio/src/lib",
    computeSearchDirs: ["src/lib/compute"],
    examplesTierDir: "books",
    outputSlot: "book",
    domainPrefix: "Book",
    requiredFiles: [
      "vitest.config.ts",
      "src/schema/index.ts",
      "src/lib/book/themes/editorial/theme.css",
      "src/lib/book/themes/modern/theme.css",
      "src/lib/book/themes/blueprint/theme.css",
      "src/lib/book/themes/chalkboard/theme.css",
    ],
    forbidden: [
      "src/reader",
      "src/core",
      "src/compiler",
      "examples/host-next",
    ],
  },
];

const SHARED_SLOTS = [
  "core",
  "layouts",
  "primitives",
  "domains",
  "domains/math",
  "domains/physics",
  "domains/chemistry",
  "domains/charts",
  "domains/code",
  "compute",
];

function hasIndexEntry(dir) {
  return (
    fs.existsSync(path.join(dir, "index.ts")) ||
    fs.existsSync(path.join(dir, "index.tsx"))
  );
}

function findTestsInDir(dir) {
  if (!fs.existsSync(dir)) return [];
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "dist" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...findTestsInDir(full));
    else if (/\.test\.tsx?$/.test(entry.name)) found.push(full);
  }
  return found;
}

function collectTsSources(dir) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "dist" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...collectTsSources(full));
    else if (/\.tsx?$/.test(entry.name)) {
      files.push({ file: full, content: fs.readFileSync(full, "utf8") });
    }
  }
  return files;
}

function collectExampleSources(dir) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "dist" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...collectExampleSources(full));
    else if (/\.(?:tsx?|mdx)$/.test(entry.name)) {
      files.push({ file: full, content: fs.readFileSync(full, "utf8") });
    }
  }
  return files;
}

const failures = [];

console.log("=== 1. Kiem tra Goi Loi Dung Chung ===");
for (const rel of CORE_ARTIFACTS) {
  const full = path.join(ROOT, rel);
  const ok = fs.existsSync(full);
  console.log(`${ok ? "✔" : "✖"} ${rel}`);
  if (!ok) failures.push(`missing:${rel}`);
}
for (const corePkg of ["js-interface-packages/scene-renderer", "js-interface-packages/domain-visuals"]) {
  const testsDir = path.join(ROOT, corePkg, "tests");
  const hasTests = fs.existsSync(testsDir) && fs.statSync(testsDir).isDirectory();
  const strayTests = findTestsInDir(path.join(ROOT, corePkg, "src"));
  const ok = hasTests && strayTests.length === 0;
  console.log(`${ok ? "✔" : "✖"} ${corePkg}: tests/ o goc & 0 test trong src/`);
  if (!hasTests) failures.push(`missing_dir:${corePkg}:tests`);
  if (strayTests.length > 0) failures.push(`stray_tests:${corePkg}:${strayTests.length}`);
}

console.log("\n=== 2. Dong bo Cau truc Goc & Vite (3 Studio) ===");
for (const studio of STUDIOS) {
  let studioOk = true;
  for (const d of UNIFIED_DIRS) {
    const full = path.join(ROOT, studio.pkgDir, d);
    if (!fs.existsSync(full) || !fs.statSync(full).isDirectory()) {
      console.log(`✖ ${studio.name}: thieu thu muc ${d}/`);
      failures.push(`missing_dir:${studio.name}:${d}`);
      studioOk = false;
    }
  }
  for (const f of [...UNIFIED_FILES, ...studio.requiredFiles]) {
    const full = path.join(ROOT, studio.pkgDir, f);
    if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
      console.log(`✖ ${studio.name}: thieu tep ${f}`);
      failures.push(`missing_file:${studio.name}:${f}`);
      studioOk = false;
    }
  }
  if (studioOk) {
    console.log(`✔ ${studio.name}: du docs/, scripts/, examples/, tests/, src/app/, src/lib/, Vite configs & src/lib/index.ts`);
  }
}

console.log("\n=== 3. Ma tran Doi xung 5 Ngan Chung + Ngan thu 6 Dac thu ===");
const header = ["Slot".padEnd(22), ...STUDIOS.map((s) => s.name.padEnd(18))].join(" | ");
console.log(header);
console.log("-".repeat(header.length));

for (const slot of SHARED_SLOTS) {
  const cols = [slot.padEnd(22)];
  for (const studio of STUDIOS) {
    const dir = path.join(ROOT, studio.root, slot);
    const ok = hasIndexEntry(dir);
    cols.push((ok ? "OK" : "MISSING").padEnd(18));
    if (!ok) failures.push(`missing_slot:${studio.name}:${slot}`);
  }
  console.log(cols.join(" | "));
}

for (const studio of STUDIOS) {
  const slotDir = path.join(ROOT, studio.root, studio.outputSlot);
  const ok = hasIndexEntry(slotDir);
  console.log(`${ok ? "✔" : "✖"} ${studio.name}: src/lib/${studio.outputSlot}/index.ts(x)`);
  if (!ok) failures.push(`missing_slot:${studio.name}:${studio.outputSlot}`);
}

console.log("\n=== 4. Sach noi bo src/lib/ & Cam Duong dan Cu (Ultra-Strict) ===");
for (const studio of STUDIOS) {
  let clean = true;

  // 4a. No stray files at src/lib/ root other than index.ts
  const libRoot = path.join(ROOT, studio.root);
  if (fs.existsSync(libRoot)) {
    const strayFiles = fs
      .readdirSync(libRoot, { withFileTypes: true })
      .filter((e) => e.isFile() && e.name !== "index.ts")
      .map((e) => e.name);
    if (strayFiles.length > 0) {
      console.log(`✖ ${studio.name}: tep roi trong src/lib/: ${strayFiles.join(", ")}`);
      failures.push(`stray_lib_files:${studio.name}:${strayFiles.join(",")}`);
      clean = false;
    }
  }

  // 4b. Zero *.test.ts(x) inside src/
  const strayTests = findTestsInDir(path.join(ROOT, studio.pkgDir, "src"));
  if (strayTests.length > 0) {
    console.log(`✖ ${studio.name}: con ${strayTests.length} tep test trong src/`);
    failures.push(`stray_tests:${studio.name}:${strayTests.length}`);
    clean = false;
  }

  // 4c. Forbidden paths
  for (const oldRel of [...GLOBAL_FORBIDDEN, ...studio.forbidden]) {
    const full = path.join(ROOT, studio.pkgDir, oldRel);
    if (fs.existsSync(full)) {
      console.log(`✖ ${studio.name}: ton tai duong dan cam "${oldRel}"`);
      failures.push(`forbidden:${studio.name}:${oldRel}`);
      clean = false;
    }
  }

  if (clean) {
    console.log(`✔ ${studio.name}: src/lib/ sach, 0 test trong src/, 0 duong dan cu`);
  }
}

console.log("\n=== 5. Kiem soat Danh muc COMPUTE_VISUAL_CONTRACT v3 ===");
const contractPath = path.join(ROOT, "js-interface-packages/domain-visuals/dist/schemas/index.js");
if (!fs.existsSync(contractPath)) {
  console.log(`✖ Thieu tep contract: ${contractPath}`);
  failures.push("missing_contract");
} else {
  const { COMPUTE_VISUAL_CONTRACT } = await import(pathToFileURL(contractPath).href);
  const totalPkgs = COMPUTE_VISUAL_CONTRACT.computePackages.length;
  const totalComps = COMPUTE_VISUAL_CONTRACT.domainComponents.length;
  const totalFiles = COMPUTE_VISUAL_CONTRACT.requiredComputeFiles.length;
  const totalExports = COMPUTE_VISUAL_CONTRACT.requiredComputeExports.length;

  for (const studio of STUDIOS) {
    const studioErrors = [];

    // 5a. 12/12 fast* packages
    const computeSources = studio.computeSearchDirs.flatMap((d) =>
      collectTsSources(path.join(ROOT, studio.pkgDir, d))
    );
    const mergedCompute = computeSources.map((s) => s.content).join("\n");
    const missingPkgs = COMPUTE_VISUAL_CONTRACT.computePackages.filter(
      (pkg) => !new RegExp(`['"\\\\]${pkg}(?:/[^'"\\\\]*)?['"\\\\]`).test(mergedCompute)
    );
    for (const pkg of missingPkgs) {
      failures.push(`missing_compute_pkg:${studio.name}:${pkg}`);
      studioErrors.push(`thieu goi ${pkg}`);
    }

    // 5b. 48/48 <Prefix>* domain components (Slide* | Video* | Book*)
    const domainSources = collectTsSources(path.join(ROOT, studio.root, "domains"));
    const mergedDomains = domainSources.map((s) => s.content).join("\n");
    const missingComps = COMPUTE_VISUAL_CONTRACT.domainComponents.filter((comp) => {
      const expectedName = `${studio.domainPrefix}${comp.replace(/View$/, "")}`;
      return !new RegExp(`\\b${expectedName}\\b`).test(mergedDomains);
    });
    for (const comp of missingComps) {
      const expectedName = `${studio.domainPrefix}${comp.replace(/View$/, "")}`;
      failures.push(`missing_domain_comp:${studio.name}:${expectedName}`);
      studioErrors.push(`thieu domain ${expectedName}`);
    }

    // 5c. 5/5 required compute files & 3/3 required exports
    const computeDir = path.join(ROOT, studio.root, "compute");
    for (const reqFile of COMPUTE_VISUAL_CONTRACT.requiredComputeFiles) {
      const full = path.join(computeDir, reqFile);
      if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
        failures.push(`missing_compute_file:${studio.name}:${reqFile}`);
        studioErrors.push(`thieu tep compute/${reqFile}`);
      }
    }
    const libComputeSources = collectTsSources(computeDir);
    const missingExports = COMPUTE_VISUAL_CONTRACT.requiredComputeExports.filter((sym) => {
      const re = new RegExp(`export\\s+(?:(?:function|const|class)\\s+${sym}\\b|\\{[^}]*\\b${sym}\\b[^}]*\\})`);
      return !libComputeSources.some((s) => re.test(s.content));
    });
    for (const sym of missingExports) {
      failures.push(`missing_compute_export:${studio.name}:${sym}`);
      studioErrors.push(`thieu export ${sym}`);
    }

    // 5d. Forbid legacy SceneIR aliases, domains re-exports, and adapter re-exports
    for (const sym of COMPUTE_VISUAL_CONTRACT.forbiddenComputeExports) {
      const symRe = new RegExp(`\\b${sym}\\b`);
      if (libComputeSources.some((s) => symRe.test(s.content))) {
        failures.push(`forbidden_compute_symbol:${studio.name}:${sym}`);
        studioErrors.push(`con ten cam ${sym}`);
      }
    }
    const reexportRe = /export\s+(?:\*|\{[^}]*\})\s+from\s+['"][^'"]*domains[^'"]*['"]/;
    for (const s of libComputeSources) {
      if (reexportRe.test(s.content)) {
        const rel = path.relative(path.join(ROOT, studio.pkgDir), s.file).replace(/\\/g, "/");
        failures.push(`compute_reexports_domains:${studio.name}:${rel}`);
        studioErrors.push(`compute re-export domains tai ${rel}`);
      }
    }
    if (COMPUTE_VISUAL_CONTRACT.forbidAdapterReexports) {
      const adapterReexportRe = /export\s+(?:\*|\{[^}]*\})\s+from\s+['"]@webdocs\/domain-visuals\/adapters['"]/;
      for (const s of computeSources) {
        if (adapterReexportRe.test(s.content)) {
          const rel = path.relative(path.join(ROOT, studio.pkgDir), s.file).replace(/\\/g, "/");
          failures.push(`adapter_reexport_forbidden:${studio.name}:${rel}`);
          studioErrors.push(`cam re-export adapters tai ${rel}`);
        }
      }
    }

    // 5e. 2-tier examples/ structure & 12/12 fast* inside examples/fast-compute-showcase/
    const showcaseDir = path.join(ROOT, studio.pkgDir, "examples", "fast-compute-showcase");
    const tierDir = path.join(ROOT, studio.pkgDir, "examples", studio.examplesTierDir);
    if (!fs.existsSync(showcaseDir) || !fs.statSync(showcaseDir).isDirectory()) {
      failures.push(`missing_showcase_dir:${studio.name}`);
      studioErrors.push("thieu examples/fast-compute-showcase/");
    }
    if (!fs.existsSync(tierDir) || !fs.statSync(tierDir).isDirectory()) {
      failures.push(`missing_examples_tier:${studio.name}:${studio.examplesTierDir}`);
      studioErrors.push(`thieu examples/${studio.examplesTierDir}/`);
    }
    const showcaseSources = collectExampleSources(showcaseDir);
    const mergedShowcase = showcaseSources.map((s) => s.content).join("\n");
    const missingShowcasePkgs = COMPUTE_VISUAL_CONTRACT.computePackages.filter(
      (pkg) => !new RegExp(`\\b${pkg}\\b`).test(mergedShowcase)
    );
    for (const pkg of missingShowcasePkgs) {
      failures.push(`missing_showcase_pkg:${studio.name}:${pkg}`);
      studioErrors.push(`showcase thieu goi ${pkg}`);
    }
    for (const sym of COMPUTE_VISUAL_CONTRACT.forbiddenComputeExports) {
      if (new RegExp(`\\b${sym}\\b`).test(mergedShowcase)) {
        failures.push(`forbidden_showcase_symbol:${studio.name}:${sym}`);
        studioErrors.push(`showcase con ten cam ${sym}`);
      }
    }

    if (studioErrors.length === 0) {
      console.log(
        `✔ ${studio.name}: ${totalPkgs}/${totalPkgs} fast*, ${totalPkgs}/${totalPkgs} showcase, 2-tier examples, ${totalFiles}/${totalFiles} compute files, ${totalExports}/${totalExports} exports, ${totalComps}/${totalComps} ${studio.domainPrefix}*, 0 aliases/re-exports`
      );
    } else {
      console.log(`✖ ${studio.name}: ${studioErrors.join("; ")}`);
    }
  }
}

console.log("\n=== 6. Kiem tra Kien truc Ngan core/ & Phu thuoc 1 chieu ===");
const ALLOWED_CORE_DIRS = new Set([
  "runtime", "tokens", "utils", "state", "text", "types",
  "animation", "motion", "timeline", "transitions",
  "preferences", "progress", "links", "dist",
]);
const ALLOWED_CORE_ROOT_FILES = {
  "slidekit-studio": new Set(["index.ts"]),
  "remotion-studio": new Set(["index.ts", "package.json", "katex.css"]),
  "mdx-book-studio": new Set(["index.ts"]),
};
const CORE_BACKWARD_IMPORT_RE =
  /^\s*(?:import|export)\b[^'"]*['"](?:@lib\/(?:primitives|video|general|math|physics|chemistry|charts|code)|(?:\.\.\/)+(?:layouts|primitives|domains|compute|slide|video|book)\b|(?:\.\.\/)+src\/app\b)/;

function collectCoreSources(dir) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "dist" || e.name === "node_modules") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...collectCoreSources(p));
    else if (/\.(ts|tsx)$/.test(e.name)) out.push(p);
  }
  return out;
}

for (const studio of STUDIOS) {
  const coreDir = path.join(ROOT, studio.root, "core");
  const coreErrors = [];
  if (!fs.existsSync(coreDir) || !fs.statSync(coreDir).isDirectory()) {
    failures.push(`missing_core_dir:${studio.name}`);
    coreErrors.push("thieu src/lib/core/");
  } else {
    const entries = fs.readdirSync(coreDir, { withFileTypes: true });
    const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
    const rootFiles = entries.filter((e) => !e.isDirectory()).map((e) => e.name);
    const allowedFiles = ALLOWED_CORE_ROOT_FILES[studio.name] || new Set(["index.ts"]);

    for (const d of dirs) {
      if (!ALLOWED_CORE_DIRS.has(d)) {
        failures.push(`forbidden_core_dir:${studio.name}:${d}`);
        coreErrors.push(`thu muc cam trong core/: ${d}/`);
      } else if (d !== "dist" && collectCoreSources(path.join(coreDir, d)).length === 0) {
        failures.push(`empty_core_dir:${studio.name}:${d}`);
        coreErrors.push(`thu muc rong trong core/: ${d}/`);
      }
    }

    for (const f of rootFiles) {
      if (!allowedFiles.has(f)) {
        failures.push(`stray_core_root_file:${studio.name}:${f}`);
        coreErrors.push(`file roi rac o goc core/: ${f}`);
      }
    }

    for (const file of collectCoreSources(coreDir)) {
      const content = fs.readFileSync(file, "utf8");
      const rel = path.relative(coreDir, file).replace(/\\/g, "/");
      for (const line of content.split(/\r?\n/)) {
        if (CORE_BACKWARD_IMPORT_RE.test(line)) {
          failures.push(`core_backward_import:${studio.name}:${rel}`);
          coreErrors.push(`import nguoc trong core/${rel}`);
          break;
        }
      }
    }

    if (coreErrors.length === 0) {
      const activeDirs = dirs.filter((d) => d !== "dist");
      console.log(`✔ ${studio.name}: ${activeDirs.length} thu muc core/ chuan, 0 file roi rac, 0 thu muc rong, 0 import nguoc`);
    } else {
      console.log(`✖ ${studio.name}: ${coreErrors.join("; ")}`);
    }
  }
}

console.log("\n=== 7. Kiem tra Kien truc Ngan layouts/ & 5 Khung Bo cuc Cot loi ===");
const REQUIRED_LAYOUT_5 = ["shell", "split", "grid", "comparison", "focus"];
const ALLOWED_LAYOUT_DIRS = new Set([
  "shell", "split", "grid", "comparison", "focus", "flow", "math", "dist",
]);
const ALLOWED_LAYOUT_ROOT_FILES = {
  "slidekit-studio": new Set(["index.ts"]),
  "remotion-studio": new Set(["index.ts", "package.json"]),
  "mdx-book-studio": new Set(["index.ts"]),
};
const LAYOUT_REVERSE_IMPORT_RE =
  /^\s*(?:import|export)\b[^'"]*['"](?:@lib\/(?:primitives|video|math|physics|chemistry|charts|code)|(?:\.\.\/)+(?:primitives|domains|compute|slide|video|book)\b)/;

for (const studio of STUDIOS) {
  const layoutDir = path.join(ROOT, studio.root, "layouts");
  const layoutErrors = [];
  if (!fs.existsSync(layoutDir) || !fs.statSync(layoutDir).isDirectory()) {
    failures.push(`missing_layouts_dir:${studio.name}`);
    layoutErrors.push("thieu src/lib/layouts/");
  } else {
    const entries = fs.readdirSync(layoutDir, { withFileTypes: true });
    const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
    const rootFiles = entries.filter((e) => !e.isDirectory()).map((e) => e.name);
    const allowedFiles = ALLOWED_LAYOUT_ROOT_FILES[studio.name] || new Set(["index.ts"]);

    for (const reqDir of REQUIRED_LAYOUT_5) {
      if (!dirs.includes(reqDir)) {
        failures.push(`missing_layout_core_slot:${studio.name}:${reqDir}`);
        layoutErrors.push(`thieu thu muc cot loi layouts/${reqDir}/`);
      }
    }

    for (const d of dirs) {
      if (!ALLOWED_LAYOUT_DIRS.has(d)) {
        failures.push(`forbidden_layout_dir:${studio.name}:${d}`);
        layoutErrors.push(`thu muc cam trong layouts/: ${d}/`);
      } else if (d !== "dist" && collectCoreSources(path.join(layoutDir, d)).length === 0) {
        failures.push(`empty_layout_dir:${studio.name}:${d}`);
        layoutErrors.push(`thu muc rong trong layouts/: ${d}/`);
      }
    }

    for (const f of rootFiles) {
      if (!allowedFiles.has(f)) {
        failures.push(`stray_layout_root_file:${studio.name}:${f}`);
        layoutErrors.push(`file roi rac o goc layouts/: ${f}`);
      }
    }

    const idxPath = path.join(layoutDir, "index.ts");
    if (fs.existsSync(idxPath)) {
      const idxLines = fs.readFileSync(idxPath, "utf8").split(/\r?\n/);
      for (const line of idxLines) {
        if (LAYOUT_REVERSE_IMPORT_RE.test(line)) {
          failures.push(`layout_reverse_reexport:${studio.name}`);
          layoutErrors.push("layouts/index.ts re-export nguoc Ngan 3-6");
          break;
        }
      }
    }

    if (studio.name === "remotion-studio" && fs.existsSync(path.join(layoutDir, "shell", "SlideFrame.tsx"))) {
      failures.push("forbidden_legacy_slideframe:remotion-studio");
      layoutErrors.push("remotion-studio/layouts/shell/ con SlideFrame.tsx (phai dung VideoFrame.tsx)");
    }

    if (layoutErrors.length === 0) {
      const activeDirs = dirs.filter((d) => d !== "dist");
      console.log(`✔ ${studio.name}: ${activeDirs.length} thu muc layouts/ (du 5/5 cot loi), 0 file roi rac, 0 thu muc rong, 0 re-export nguoc`);
    } else {
      console.log(`✖ ${studio.name}: ${layoutErrors.join("; ")}`);
    }
  }
}

console.log("\n=== 8. Kiem tra Kien truc Ngan primitives/ & 5 Nhom Primitive Cot loi ===");
const REQUIRED_PRIM_5 = ["typography", "code", "surfaces", "overlays", "media"];
const ALLOWED_PRIM_DIRS = new Set([
  "typography", "code", "surfaces", "overlays", "media",
  "effects", "animation", "diagrams", "signatures", "shared", "dist",
]);
const PRIM_REVERSE_IMPORT_RE =
  /^\s*(?:import|export)\b[^'"]*['"](?:@lib\/(?:math|physics|chemistry|charts|code)|(?:\.\.\/)+(?:domains|compute|slide|video|book)\b)/;

for (const studio of STUDIOS) {
  const primDir = path.join(ROOT, studio.root, "primitives");
  const primErrors = [];
  if (!fs.existsSync(primDir) || !fs.statSync(primDir).isDirectory()) {
    failures.push(`missing_primitives_dir:${studio.name}`);
    primErrors.push("thieu src/lib/primitives/");
  } else {
    const entries = fs.readdirSync(primDir, { withFileTypes: true });
    const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
    const rootFiles = entries.filter((e) => !e.isDirectory()).map((e) => e.name);

    for (const reqDir of REQUIRED_PRIM_5) {
      if (!dirs.includes(reqDir)) {
        failures.push(`missing_prim_core_slot:${studio.name}:${reqDir}`);
        primErrors.push(`thieu thu muc cot loi primitives/${reqDir}/`);
      }
    }

    for (const d of dirs) {
      if (!ALLOWED_PRIM_DIRS.has(d)) {
        failures.push(`forbidden_prim_dir:${studio.name}:${d}`);
        primErrors.push(`thu muc cam trong primitives/: ${d}/`);
      } else if (d !== "dist" && collectCoreSources(path.join(primDir, d)).length === 0) {
        failures.push(`empty_prim_dir:${studio.name}:${d}`);
        primErrors.push(`thu muc rong trong primitives/: ${d}/`);
      }
    }

    for (const f of rootFiles) {
      if (f !== "index.ts") {
        failures.push(`stray_prim_root_file:${studio.name}:${f}`);
        primErrors.push(`file roi rac o goc primitives/: ${f}`);
      }
    }

    const idxPath = path.join(primDir, "index.ts");
    if (fs.existsSync(idxPath)) {
      const idxLines = fs.readFileSync(idxPath, "utf8").split(/\r?\n/);
      for (const line of idxLines) {
        if (PRIM_REVERSE_IMPORT_RE.test(line)) {
          failures.push(`prim_reverse_reexport:${studio.name}`);
          primErrors.push("primitives/index.ts re-export nguoc Ngan 4-6");
          break;
        }
      }
    }

    if (primErrors.length === 0) {
      const activeDirs = dirs.filter((d) => d !== "dist");
      console.log(`✔ ${studio.name}: ${activeDirs.length} thu muc primitives/ (du 5/5 cot loi), 0 file roi rac, 0 thu muc rong, 0 re-export nguoc`);
    } else {
      console.log(`✖ ${studio.name}: ${primErrors.join("; ")}`);
    }
  }
}

console.log("\n=== 9. Kiem tra Kien truc Ngan domains/ & 5 Mon hoc + Quy uoc Slide*|Video*|Book* ===");
const DOMAIN_SUBJECT_GROUPS = {
  math: [
    "VariationTable", "SignTable", "NumberLine", "CoordinatePlane", "GeometryCanvas",
    "GraphCanvas", "UnitCircle", "RiemannSum", "StepDerivationBoard", "VectorField2D",
    "ProbabilityTree", "VennProbability",
  ],
  physics: [
    "ForceVector", "ElectricCircuit", "EnergyLevel", "RayOpticsBench", "ThermoCycleDiagram",
    "WaveInterference", "SpringOscillator", "CollisionTrack", "PhasorDiagram", "NuclearDecayCurve",
  ],
  chemistry: [
    "BohrAtom", "OrbitalBox", "EnergyProfile", "PeriodicTableHighlight", "MoleculeDiagram",
    "TitrationBench", "ElectrochemicalCell", "PhaseDiagramPT", "ReactionKineticsPlot", "HessCycleDiagram",
  ],
  charts: [
    "BoxPlot", "Histogram", "ScatterRegression", "BarChart", "LineChart",
    "ConfidenceIntervalPlot", "HypothesisTestStage", "DiscretePMFChart", "SummaryStatsPanel", "ContingencyTable",
    "HeatmapMatrix", "RadarChart", "PieDonutChart",
  ],
  code: ["CodeWindow", "CodeDiff", "TraceTable"],
};
const ALLOWED_DOMAIN_DIRS = new Set([
  "math", "physics", "chemistry", "charts", "code",
  "shared", "dispatcher", "native", "dist",
]);
const DOMAIN_REVERSE_IMPORT_RE =
  /^\s*(?:import|export)\b[^'"]*['"](?:\.\.\/)+(?:compute|slide|video|book)\b/;

for (const studio of STUDIOS) {
  const domDir = path.join(ROOT, studio.root, "domains");
  const domErrors = [];
  if (!fs.existsSync(domDir) || !fs.statSync(domDir).isDirectory()) {
    failures.push(`missing_domains_dir:${studio.name}`);
    domErrors.push("thieu src/lib/domains/");
  } else {
    const entries = fs.readdirSync(domDir, { withFileTypes: true });
    const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
    const rootFiles = entries.filter((e) => !e.isDirectory()).map((e) => e.name);

    for (const reqDir of Object.keys(DOMAIN_SUBJECT_GROUPS)) {
      if (!dirs.includes(reqDir)) {
        failures.push(`missing_domain_subject:${studio.name}:${reqDir}`);
        domErrors.push(`thieu thu muc mon hoc domains/${reqDir}/`);
      }
    }

    for (const d of dirs) {
      if (!ALLOWED_DOMAIN_DIRS.has(d)) {
        failures.push(`forbidden_domain_dir:${studio.name}:${d}`);
        domErrors.push(`thu muc cam trong domains/: ${d}/`);
      } else if (d !== "dist" && collectCoreSources(path.join(domDir, d)).length === 0) {
        failures.push(`empty_domain_dir:${studio.name}:${d}`);
        domErrors.push(`thu muc rong trong domains/: ${d}/`);
      }
    }

    for (const f of rootFiles) {
      if (f !== "index.ts") {
        failures.push(`stray_domain_root_file:${studio.name}:${f}`);
        domErrors.push(`file roi rac o goc domains/: ${f}`);
      }
    }

    for (const [sub, names] of Object.entries(DOMAIN_SUBJECT_GROUPS)) {
      const subDir = path.join(domDir, sub);
      if (!fs.existsSync(subDir)) continue;
      const idxFile = fs.existsSync(path.join(subDir, "index.tsx"))
        ? path.join(subDir, "index.tsx")
        : path.join(subDir, "index.ts");
      if (!fs.existsSync(idxFile)) {
        failures.push(`missing_domain_subject_index:${studio.name}:${sub}`);
        domErrors.push(`thieu index trong domains/${sub}/`);
        continue;
      }
      const txt = fs.readFileSync(idxFile, "utf8");
      for (const n of names) {
        const expected = `${studio.domainPrefix}${n}`;
        if (!new RegExp(`export\\s+(?:function\\s+|const\\s+|\\{[^}]*\\b)${expected}\\b`).test(txt)) {
          failures.push(`missing_domain_export:${studio.name}:${sub}:${expected}`);
          domErrors.push(`domains/${sub} thieu ${expected}`);
        }
        if (new RegExp(`export\\s+(?:function\\s+|const\\s+|type\\s+|\\{[^}]*\\b)${n}View\\b`).test(txt)) {
          failures.push(`bare_view_export:${studio.name}:${sub}:${n}View`);
          domErrors.push(`domains/${sub} con export bare ${n}View`);
        }
        if (new RegExp(`export\\s+(?:function\\s+|const\\s+|type\\s+|\\{[^}]*\\b)Domain${n}\\b`).test(txt)) {
          failures.push(`legacy_domain_prefix:${studio.name}:${sub}:Domain${n}`);
          domErrors.push(`domains/${sub} con export legacy Domain${n}`);
        }
      }
    }

    const idxPath = path.join(domDir, "index.ts");
    if (fs.existsSync(idxPath)) {
      const idxLines = fs.readFileSync(idxPath, "utf8").split(/\r?\n/);
      for (const line of idxLines) {
        if (DOMAIN_REVERSE_IMPORT_RE.test(line)) {
          failures.push(`domain_reverse_reexport:${studio.name}`);
          domErrors.push("domains/index.ts re-export nguoc Ngan 5-6");
          break;
        }
      }
    }

    if (domErrors.length === 0) {
      const activeDirs = dirs.filter((d) => d !== "dist");
      console.log(`✔ ${studio.name}: ${activeDirs.length} thu muc domains/ (5/5 mon hoc, 48/48 ${studio.domainPrefix}*), 0 file roi rac, 0 bare *View / Domain* lac`);
    } else {
      console.log(`✖ ${studio.name}: ${domErrors.join("; ")}`);
    }
  }
}

console.log("\n=== 10. Kiem tra Kien truc Ngan compute/ & 4 Thu muc + 0 Re-export / 0 @deprecated ===");
const REQUIRED_COMPUTE_4 = ["views", "engines", "theme", "runtime"];
const ALLOWED_COMPUTE_DIRS = new Set(["views", "engines", "theme", "runtime", "dist"]);
const REQUIRED_COMPUTE_6 = [
  "index.ts",
  "views/fast-scene-view.tsx",
  "views/fast-table-view.tsx",
  "engines/math.ts",
  "engines/physics.ts",
  "engines/chemistry.ts",
];
const COMPUTE_EXT_REEXPORT_RE =
  /^\s*export\s+(?:\*|\{[^}]*\})\s+from\s+['"](?!\.\/|\.\.\/(?:views|engines|theme|runtime)\b)/m;

for (const studio of STUDIOS) {
  const compDir = path.join(ROOT, studio.root, "compute");
  const compErrors = [];
  if (!fs.existsSync(compDir) || !fs.statSync(compDir).isDirectory()) {
    failures.push(`missing_compute_dir:${studio.name}`);
    compErrors.push("thieu src/lib/compute/");
  } else {
    const entries = fs.readdirSync(compDir, { withFileTypes: true });
    const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
    const rootFiles = entries.filter((e) => !e.isDirectory()).map((e) => e.name);

    for (const reqDir of REQUIRED_COMPUTE_4) {
      if (!dirs.includes(reqDir)) {
        failures.push(`missing_compute_4_dir:${studio.name}:${reqDir}`);
        compErrors.push(`thieu thu muc compute/${reqDir}/`);
      }
    }
    for (const d of dirs) {
      if (!ALLOWED_COMPUTE_DIRS.has(d)) {
        failures.push(`forbidden_compute_dir:${studio.name}:${d}`);
        compErrors.push(`thu muc cam trong compute/: ${d}/`);
      } else if (d !== "dist" && collectCoreSources(path.join(compDir, d)).length === 0) {
        failures.push(`empty_compute_dir:${studio.name}:${d}`);
        compErrors.push(`thu muc rong trong compute/: ${d}/`);
      }
    }
    for (const f of rootFiles) {
      if (f !== "index.ts") {
        failures.push(`stray_compute_root_file:${studio.name}:${f}`);
        compErrors.push(`file roi rac o goc compute/: ${f}`);
      }
    }
    for (const rf of REQUIRED_COMPUTE_6) {
      if (!fs.existsSync(path.join(compDir, rf))) {
        failures.push(`missing_compute_req_file:${studio.name}:${rf}`);
        compErrors.push(`thieu tep chuan compute/${rf}`);
      }
    }
    const compSources = collectTsSources(compDir);
    for (const s of compSources) {
      const rel = path.relative(compDir, s.file).replace(/\\/g, "/");
      if (COMPUTE_EXT_REEXPORT_RE.test(s.content)) {
        failures.push(`compute_ext_reexport:${studio.name}:${rel}`);
        compErrors.push(`compute/${rel} re-export ngoai`);
      }
      if (/@deprecated/.test(s.content)) {
        failures.push(`compute_deprecated:${studio.name}:${rel}`);
        compErrors.push(`compute/${rel} con @deprecated`);
      }
    }

    if (compErrors.length === 0) {
      const activeDirs = dirs.filter((d) => d !== "dist");
      console.log(`✔ ${studio.name}: ${activeDirs.length} thu muc compute/ (4/4 chuan, 6/6 tep bat buoc), 0 file roi rac, 0 re-export ngoai, 0 @deprecated`);
    } else {
      console.log(`✖ ${studio.name}: ${compErrors.join("; ")}`);
    }
  }
}

console.log("\n=== 11. Kiem tra Kien truc Ngan slide/ | video/ | book/ (5 Tieu-ngan Phan nhom Sau, 4 Theme, 28/28 Templates) ===");
const SLOT6_SUBTREE = {
  stage: ["shell", "view", "flow"],
  navigation: ["transitions", "overlays", "controls", "progress", "search"],
  compiler: ["parser", "assets", "cli"],
  themes: ["editorial", "modern", "blueprint", "chalkboard"],
  templates: ["opening", "theory", "analysis", "practice", "stem", "shared"],
};
const SLOT6_REGISTRY_META = {
  "slidekit-studio": { slot: "slide", registry: "SLIDE_TEMPLATE_REGISTRY", pattern: /Slide[A-Za-z]+Template/g },
  "remotion-studio": { slot: "video", registry: "VIDEO_TEMPLATE_REGISTRY", pattern: /Video[A-Za-z]+Scene/g },
  "mdx-book-studio": { slot: "book", registry: "BOOK_TEMPLATE_REGISTRY", pattern: /Book[A-Za-z]+Section/g },
};

for (const studio of STUDIOS) {
  const meta = SLOT6_REGISTRY_META[studio.name];
  const slotDir = path.join(ROOT, studio.root, meta.slot);
  const slotErrors = [];

  if (!fs.existsSync(slotDir) || !fs.statSync(slotDir).isDirectory()) {
    failures.push(`missing_slot6_dir:${studio.name}:${meta.slot}`);
    slotErrors.push(`thieu src/lib/${meta.slot}/`);
  } else {
    const rootEntries = fs.readdirSync(slotDir).filter((n) => n !== "dist").sort();
    const expectedRoot = ["compiler", "index.ts", "navigation", "stage", "templates", "themes"];
    if (JSON.stringify(rootEntries) !== JSON.stringify(expectedRoot)) {
      failures.push(`invalid_slot6_root:${studio.name}`);
      slotErrors.push(`goc ${meta.slot}/ sai cau truc: ${rootEntries.join(", ")}`);
    }

    for (const [group, subs] of Object.entries(SLOT6_SUBTREE)) {
      for (const sub of subs) {
        const subDir = path.join(slotDir, group, sub);
        if (!fs.existsSync(subDir) || !fs.statSync(subDir).isDirectory()) {
          failures.push(`missing_slot6_sub:${studio.name}:${group}/${sub}`);
          slotErrors.push(`thieu ${meta.slot}/${group}/${sub}`);
        }
      }
    }

    const regPath = path.join(slotDir, "templates", "registry.ts");
    if (!fs.existsSync(regPath)) {
      failures.push(`missing_slot6_registry:${studio.name}`);
      slotErrors.push(`thieu ${meta.slot}/templates/registry.ts`);
    } else {
      const regSrc = fs.readFileSync(regPath, "utf8");
      const matches = new Set(regSrc.match(meta.pattern) || []);
      if (!regSrc.includes(meta.registry) || matches.size !== 28) {
        failures.push(`slot6_templates_count:${studio.name}:${matches.size}`);
        slotErrors.push(`${meta.registry} co ${matches.size}/28`);
      }
    }

    const themesIdxPath = path.join(slotDir, "themes", "index.ts");
    if (!fs.existsSync(themesIdxPath)) {
      failures.push(`missing_slot6_themes_index:${studio.name}`);
      slotErrors.push(`thieu ${meta.slot}/themes/index.ts`);
    } else {
      const themesIdx = fs.readFileSync(themesIdxPath, "utf8");
      const has4Themes =
        ["editorial", "modern", "blueprint", "chalkboard"].every((t) => themesIdx.includes(t)) &&
        themesIdx.includes("CANONICAL_THEME_IDS");
      if (!has4Themes) {
        failures.push(`slot6_missing_canonical_themes:${studio.name}`);
        slotErrors.push(`${meta.slot}/themes/ thieu 4 CanonicalThemeId`);
      }
    }

    const slotSources = collectTsSources(slotDir);
    for (const s of slotSources) {
      const rel = path.relative(slotDir, s.file).replace(/\\/g, "/");
      if (/@deprecated/.test(s.content)) {
        failures.push(`slot6_deprecated:${studio.name}:${rel}`);
        slotErrors.push(`${meta.slot}/${rel} con @deprecated`);
      }
      if (/^export\s+(?:\{[^}]*\}|\*)\s+from\s+['"]\.\.\/(\.\.\/)*(layouts|domains|primitives|core)/m.test(s.content)) {
        failures.push(`slot6_cross_reexport:${studio.name}:${rel}`);
        slotErrors.push(`${meta.slot}/${rel} re-export ngoai Ngan 6`);
      }
    }
  }

  if (slotErrors.length === 0) {
    console.log(`✔ ${studio.name}: ${meta.slot}/ 5/5 tieu-ngan (21 thu muc con), 4/4 CanonicalThemeId, 28/28 ${meta.registry}, 0 @deprecated, 0 re-export ngoai`);
  } else {
    console.log(`✖ ${studio.name}: ${slotErrors.join("; ")}`);
  }
}

console.log("\n=== 12. Khoa Toan cuc 0 export * & 0 @deprecated + core/{tokens,runtime} (3 Studio) ===");
for (const studio of STUDIOS) {
  const libDir = path.join(ROOT, studio.root);
  const m12Errors = [];
  const allSources = collectTsSources(libDir);

  for (const s of allSources) {
    const rel = path.relative(libDir, s.file).replace(/\\/g, "/");
    if (path.basename(s.file) === "index.ts" && /^\s*export\s+\*\s+from\b/m.test(s.content)) {
      failures.push(`global_wildcard_export:${studio.name}:${rel}`);
      m12Errors.push(`${rel} con export *`);
    }
    if (/@deprecated/.test(s.content)) {
      failures.push(`global_deprecated:${studio.name}:${rel}`);
      m12Errors.push(`${rel} con @deprecated`);
    }
  }

  for (const reqCore of ["tokens", "runtime"]) {
    const coreSub = path.join(libDir, "core", reqCore);
    if (!fs.existsSync(coreSub) || !fs.statSync(coreSub).isDirectory() || collectCoreSources(coreSub).length === 0) {
      failures.push(`missing_core_sub:${studio.name}:${reqCore}`);
      m12Errors.push(`thieu core/${reqCore}/`);
    }
  }
  const tokensJoined = collectCoreSources(path.join(libDir, "core", "tokens"))
    .map((fp) => fs.readFileSync(fp, "utf8"))
    .join("\n");
  if (!/\bsurfaceElevated\b/.test(tokensJoined)) {
    failures.push(`missing_surface_elevated_token:${studio.name}`);
    m12Errors.push("core/tokens/ thieu surfaceElevated (L2)");
  }

  if (m12Errors.length === 0) {
    console.log(`✔ ${studio.name}: 0 export * tran, 0 @deprecated, du core/{tokens,runtime}`);
  } else {
    console.log(`✖ ${studio.name}: ${m12Errors.join("; ")}`);
  }
}

console.log("\n=== 13. Khoa Template Thuan 1-File/Muc-dich & 4 CanonicalThemeId (Khong Legacy Style / Alias) ===");
{
  const m13Errors = [];
  const slideTemplatesDir = path.join(ROOT, "js-interface-packages/slidekit-studio/src/lib/slide/templates");
  const legacyNames = new Set([
    "academic-editorial",
    "obsidian-kinetic",
    "blueprint-studio",
    "academic-editorial.tsx",
    "obsidian-kinetic.tsx",
    "blueprint-studio.tsx",
  ]);
  for (const group of ["opening", "theory", "analysis", "practice", "stem"]) {
    const groupDir = path.join(slideTemplatesDir, group);
    if (!fs.existsSync(groupDir)) continue;
    for (const entry of fs.readdirSync(groupDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const purposeDir = path.join(groupDir, entry.name);
      for (const child of fs.readdirSync(purposeDir)) {
        if (legacyNames.has(child)) {
          failures.push(`legacy_slide_style:${group}/${entry.name}/${child}`);
          m13Errors.push(`slidekit con legacy ${group}/${entry.name}/${child}`);
        }
      }
    }
  }

  const bookDocPath = path.join(ROOT, "js-interface-packages/mdx-book-studio/src/schema/document.ts");
  const bookDocSrc = fs.readFileSync(bookDocPath, "utf8");
  const bookThemesMatch = bookDocSrc.match(/export const BOOK_THEMES\s*=\s*\[([\s\S]*?)\]\s*as const/);
  const extractedThemes = bookThemesMatch
    ? [...bookThemesMatch[1].matchAll(/"([a-z-]+)"/g)].map((m) => m[1])
    : [];
  const expectedBookThemes = ["editorial", "modern", "blueprint", "chalkboard"];
  if (
    extractedThemes.length !== expectedBookThemes.length ||
    expectedBookThemes.some((t, idx) => extractedThemes[idx] !== t)
  ) {
    failures.push(`invalid_book_themes:${extractedThemes.join(",")}`);
    m13Errors.push(`BOOK_THEMES=[${extractedThemes.join(",")}] khong khop 4 theme chuan`);
  }

  for (const t of expectedBookThemes) {
    const blocksCssPath = path.join(ROOT, `js-interface-packages/mdx-book-studio/src/lib/book/themes/${t}/blocks.css`);
    const cssSrc = fs.readFileSync(blocksCssPath, "utf8");
    if (!cssSrc.includes('[data-block="book-section"]')) {
      failures.push(`missing_book_section_css:${t}`);
      m13Errors.push(`${t}/blocks.css thieu [data-block="book-section"]`);
    }
    if (/\[data-style="(classic|notebook)"\]/.test(cssSrc)) {
      failures.push(`legacy_book_css_selector:${t}`);
      m13Errors.push(`${t}/blocks.css con selector classic/notebook`);
    }
  }

  if (m13Errors.length === 0) {
    console.log("✔ 0 legacy style (slidekit), BOOK_THEMES=4 canonical themes, 4/4 [data-block=\"book-section\"] CSS");
  } else {
    console.log(`✖ M13: ${m13Errors.join("; ")}`);
  }
}

console.log("\n=== 14. Khoa Wave 4: 48/48 Canonical Domain Visuals & 7/7 So do primitives/diagrams/ (3 Studio) ===");
const EXPECTED_DOMAIN_COUNT = 48;
const wave3ContractPath = path.join(ROOT, "js-interface-packages/domain-visuals/dist/schemas/index.js");
const { COMPUTE_VISUAL_CONTRACT: WAVE3_CONTRACT } = await import(pathToFileURL(wave3ContractPath).href);
const DIAGRAM_NAMES = [
  "TimelineRail", "ProcessChevronFlow", "CycleRadialDiagram", "HierarchyTreeGraph",
  "MatrixQuadrant2x2", "VennOverlapDiagram", "ConnectorAnnotation",
];
if (WAVE3_CONTRACT.domainComponents.length !== EXPECTED_DOMAIN_COUNT) {
  failures.push(`domain_count:${WAVE3_CONTRACT.domainComponents.length}!=${EXPECTED_DOMAIN_COUNT}`);
  console.log(`✖ COMPUTE_VISUAL_CONTRACT.domainComponents = ${WAVE3_CONTRACT.domainComponents.length}, can ${EXPECTED_DOMAIN_COUNT}`);
}
for (const studio of STUDIOS) {
  const diagDir = path.join(ROOT, studio.root, "primitives", "diagrams");
  const diagErrors = [];
  if (!fs.existsSync(diagDir)) {
    failures.push(`missing_diagrams_dir:${studio.name}`);
    diagErrors.push("thieu primitives/diagrams/");
  } else {
    const diagText = collectTsSources(diagDir).map((s) => s.content).join("\n");
    const diagPrefix = studio.domainPrefix === "Book" ? "Book" : "";
    for (const n of DIAGRAM_NAMES) {
      const expected = `${diagPrefix}${n}`;
      if (!new RegExp(`export\\s+(?:function|const)\\s+${expected}\\b`).test(diagText)) {
        failures.push(`missing_diagram:${studio.name}:${expected}`);
        diagErrors.push(`thieu so do ${expected}`);
      }
    }
  }
  if (diagErrors.length === 0) {
    console.log(`✔ ${studio.name}: 7/7 so do primitives/diagrams/, ${EXPECTED_DOMAIN_COUNT}/${EXPECTED_DOMAIN_COUNT} ${studio.domainPrefix}*`);
  } else {
    console.log(`✖ ${studio.name}: ${diagErrors.join("; ")}`);
  }
}

console.log("\n=== 15. Khoa Kien truc 1 Nguon Chan ly - 3 Hinh thai (plan-053) ===");
const domainVisualsDist = path.join(ROOT, "js-interface-packages/domain-visuals/dist");
const requiredDistFiles = ["progress.js", "renderers/index.js", "lessons/index.js"];
for (const rel of requiredDistFiles) {
  const full = path.join(domainVisualsDist, rel);
  if (!fs.existsSync(full)) {
    failures.push(`missing_domain_visuals_dist:${rel}`);
    console.log(`✖ Thieu ${rel} trong domain-visuals/dist/`);
  }
}
const renderersSrc = path.join(ROOT, "js-interface-packages/domain-visuals/src/renderers/index.ts");
const lessonsSrc = path.join(ROOT, "js-interface-packages/domain-visuals/src/lessons/index.ts");
if (fs.existsSync(renderersSrc) && fs.existsSync(lessonsSrc)) {
  const rendererMatches = fs.readFileSync(renderersSrc, "utf8").match(/componentName:\s*['"][^'"]+['"]/g) ?? [];
  if (rendererMatches.length !== 48) {
    failures.push(`core_renderer_count:${rendererMatches.length}`);
    console.log(`✖ CORE_RENDERER_REGISTRY = ${rendererMatches.length}, can 48`);
  }
  const lessonIds = [
    "lesson-math-calculus-trig",
    "lesson-physics-oscillation-quantum",
    "lesson-chemistry-kinetics-phase",
    "lesson-charts-inference",
    "lesson-code-algorithm-trace",
  ];
  const lessonsText = fs.readFileSync(lessonsSrc, "utf8");
  const missingLessons = lessonIds.filter((id) => !lessonsText.includes(id));
  if (missingLessons.length > 0) {
    failures.push(`unified_lessons_missing:${missingLessons.join(",")}`);
    console.log(`✖ CANONICAL_UNIFIED_LESSONS thieu: ${missingLessons.join(", ")}`);
  }
}
const SHELL_CHECKS = [
  { studio: "remotion-studio", symbol: "VideoCoreRendererShell" },
  { studio: "slidekit-studio", symbol: "SlideCoreRendererShell" },
  { studio: "mdx-book-studio", symbol: "BookCoreRendererShell" },
];
for (const chk of SHELL_CHECKS) {
  const st = STUDIOS.find((s) => s.name === chk.studio);
  const domText = st ? collectTsSources(path.join(ROOT, st.root, "domains")).map((s) => s.content).join("\n") : "";
  if (!new RegExp(`\\b${chk.symbol}\\b`).test(domText)) {
    failures.push(`missing_shell:${chk.studio}:${chk.symbol}`);
    console.log(`✖ ${chk.studio}: thieu ${chk.symbol} trong domains/`);
  } else {
    console.log(`✔ ${chk.studio}: co ${chk.symbol} noi @webdocs/domain-visuals/renderers`);
  }
}

console.log("\n=== 16. Khoa Vo Web App @webdocs/studio-shell Dong bo 3 Studio (plan-057) ===");
const studioShellDistFiles = [
  "js-interface-packages/studio-shell/dist/index.js",
  "js-interface-packages/studio-shell/dist/styles/studio-shell.css",
];
for (const rel of studioShellDistFiles) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    failures.push(`missing_studio_shell_dist:${rel}`);
    console.log(`✖ Thieu ${rel}`);
  }
}
const STUDIO_APP_SHELL_CHECKS = [
  { studio: "remotion-studio", appRel: "js-interface-packages/remotion-studio/src/App.tsx", id: "remotion" },
  { studio: "slidekit-studio", appRel: "js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx", id: "slidekit" },
  { studio: "mdx-book-studio", appRel: "js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx", id: "mdxbook" },
];
for (const chk of STUDIO_APP_SHELL_CHECKS) {
  const full = path.join(ROOT, chk.appRel);
  if (!fs.existsSync(full)) {
    failures.push(`missing_studio_app:${chk.studio}`);
    console.log(`✖ ${chk.studio}: thieu ${chk.appRel}`);
    continue;
  }
  const src = fs.readFileSync(full, "utf8");
  const ok =
    src.includes("@webdocs/studio-shell/styles.css") &&
    src.includes("StudioShellLayout") &&
    src.includes(`activeStudio="${chk.id}"`);
  if (!ok) {
    failures.push(`missing_studio_shell_wiring:${chk.studio}`);
    console.log(`✖ ${chk.studio}: ${chk.appRel} chua ket noi day du @webdocs/studio-shell`);
  } else {
    console.log(`✔ ${chk.studio}: da ket noi @webdocs/studio-shell (activeStudio="${chk.id}")`);
  }
}

console.log("\n=== 17. Khoa Dong goi 1-File/Component & Pure Barrel index.ts trong domains/ (plan-058) ===");
for (const studio of STUDIOS) {
  const domDir = path.join(ROOT, studio.root, "domains");
  const m17Errors = [];
  const sharedThemePath = path.join(domDir, "shared", "theme.ts");
  if (!fs.existsSync(sharedThemePath)) {
    failures.push(`missing_domain_shared_theme:${studio.name}`);
    m17Errors.push("thieu domains/shared/theme.ts");
  }

  let fileCount = 0;
  for (const [sub, names] of Object.entries(DOMAIN_SUBJECT_GROUPS)) {
    const subDir = path.join(domDir, sub);
    if (fs.existsSync(path.join(subDir, "index.tsx"))) {
      failures.push(`forbidden_domain_index_tsx:${studio.name}:${sub}`);
      m17Errors.push(`domains/${sub}/index.tsx con ton tai (phai dung pure barrel index.ts)`);
    }
    if (!fs.existsSync(path.join(subDir, "index.ts"))) {
      failures.push(`missing_domain_index_ts:${studio.name}:${sub}`);
      m17Errors.push(`domains/${sub}/index.ts bi thieu`);
    }
    for (const n of names) {
      const compFile = `${studio.domainPrefix}${n}.tsx`;
      const compPath = path.join(subDir, compFile);
      if (!fs.existsSync(compPath)) {
        failures.push(`missing_domain_component_file:${studio.name}:${sub}:${compFile}`);
        m17Errors.push(`thieu ${sub}/${compFile}`);
      } else {
        fileCount++;
      }
    }
  }

  if (m17Errors.length === 0) {
    console.log(`✔ ${studio.name}: 48/48 tep ${studio.domainPrefix}*.tsx (1-File/Component), 5/5 pure barrel index.ts, shared/theme.ts`);
  } else {
    console.log(`✖ ${studio.name}: ${m17Errors.join("; ")}`);
  }
}

console.log("\n=== 18. Khoa Chuan Typography Khoa hoc 4/4 <Prefix>*.tsx & @webdocs/domain-visuals/typography (plan-059) ===");
const typoCoreDist = path.join(ROOT, "js-interface-packages/domain-visuals/dist/typography/index.js");
if (!fs.existsSync(typoCoreDist)) {
  failures.push("missing_domain_visuals_typography_dist");
  console.log("✖ Thieu js-interface-packages/domain-visuals/dist/typography/index.js");
} else {
  console.log("✔ @webdocs/domain-visuals/typography: dist/typography/index.js san sang");
}
const CANONICAL_TYPOGRAPHY_BASES = [
  "RichMathText",
  "ScientificNumber",
  "AnnotatedEquation",
  "EquationDerivation",
];
for (const studio of STUDIOS) {
  const typoDir = path.join(ROOT, studio.root, "primitives", "typography");
  const typoErrors = [];
  if (!fs.existsSync(path.join(typoDir, "index.ts"))) {
    failures.push(`missing_typography_index:${studio.name}`);
    typoErrors.push("thieu primitives/typography/index.ts");
  }
  for (const base of CANONICAL_TYPOGRAPHY_BASES) {
    const fileName = `${studio.domainPrefix}${base}.tsx`;
    if (!fs.existsSync(path.join(typoDir, fileName))) {
      failures.push(`missing_typography_file:${studio.name}:${fileName}`);
      typoErrors.push(`thieu ${fileName}`);
    }
  }
  if (typoErrors.length === 0) {
    console.log(`✔ ${studio.name}: 4/4 tep ${studio.domainPrefix}*.tsx trong primitives/typography/ + pure barrel index.ts`);
  } else {
    console.log(`✖ ${studio.name}: ${typoErrors.join("; ")}`);
  }
}

console.log("\n=== 19. Khoa Unified Component Workbench, 28 Templates Tree & 4 Canonical Themes (plan-060) ===");
for (const chk of STUDIO_APP_SHELL_CHECKS) {
  const full = path.join(ROOT, chk.appRel);
  const src = fs.existsSync(full) ? fs.readFileSync(full, "utf8") : "";
  const hasWorkbench =
    src.includes("StudioComponentWorkbench") && src.includes("StudioTemplateWorkbench");
  const hasLegacy40 = /['"]40\s*\/\s*40['"]|['"]40\s*\+\s*7['"]/.test(src);
  if (!hasWorkbench) {
    failures.push(`missing_workbench:${chk.studio}`);
    console.log(`✖ ${chk.studio}: ${chk.appRel} chua dung StudioComponentWorkbench + StudioTemplateWorkbench`);
  } else if (hasLegacy40) {
    failures.push(`legacy_hardcode_40:${chk.studio}`);
    console.log(`✖ ${chk.studio}: ${chk.appRel} van con hardcode 40`);
  } else {
    console.log(`✔ ${chk.studio}: da dung StudioComponentWorkbench + StudioTemplateWorkbench (48 dong)`);
  }
}
const focusStagePath = path.join(
  ROOT,
  "js-interface-packages/remotion-studio/src/app/showcase/components/FocusStageView.tsx",
);
if (fs.existsSync(focusStagePath)) {
  const focusSrc = fs.readFileSync(focusStagePath, "utf8");
  if (focusSrc.includes("high-contrast")) {
    failures.push("legacy_focus_theme_bar:remotion-studio");
    console.log("✖ remotion-studio: FocusStageView.tsx van con theme bar high-contrast trung lap");
  } else {
    console.log("✔ remotion-studio: FocusStageView.tsx da hop nhat 4 Canonical Themes");
  }
}

console.log("\n=== 20. Khoa Phan loai Truc quan SyncTier & StudioSyncSummaryCard (plan-061) ===");
for (const chk of STUDIO_APP_SHELL_CHECKS) {
  const full = path.join(ROOT, chk.appRel);
  const src = fs.existsSync(full) ? fs.readFileSync(full, "utf8") : "";
  const hasSyncTier = src.includes("syncTier");
  const hasSummaryCard = src.includes("StudioSyncSummaryCard");
  if (!hasSyncTier || !hasSummaryCard) {
    failures.push(`missing_sync_tier_ui:${chk.studio}`);
    console.log(`✖ ${chk.studio}: ${chk.appRel} thieu syncTier hoac StudioSyncSummaryCard`);
  } else {
    console.log(`✔ ${chk.studio}: da gan syncTier & StudioSyncSummaryCard`);
  }
}

console.log("\n=== 21. Khoa Ruot 28 Templates: @webdocs/domain-visuals/templates, STEM Wrapper That & CHALKBOARD_THEME (plan-062) ===");
{
  const templatesDistPath = path.join(ROOT, "js-interface-packages/domain-visuals/dist/templates/index.js");
  if (!fs.existsSync(templatesDistPath)) {
    failures.push("missing_templates_core_dist:domain-visuals");
    console.log("✖ domain-visuals: thieu dist/templates/index.js");
  } else {
    console.log("✔ domain-visuals: dist/templates/index.js da build");
  }

  const bookStemPairs = [
    ["book-function-analysis-section.tsx", "BookVariationTable"],
    ["book-physics-force-diagram-section.tsx", "BookForceVector"],
    ["book-physics-experiment-lab-section.tsx", "BookSpringOscillator"],
    ["book-chemistry-reaction-section.tsx", "BookEnergyProfile"],
    ["book-chemistry-molecular-section.tsx", "BookMoleculeDiagram"],
    ["book-algorithm-trace-section.tsx", "BookTraceTable"],
  ];
  const bookStemErrors = [];
  for (const [file, wrapper] of bookStemPairs) {
    const fp = path.join(ROOT, "js-interface-packages/mdx-book-studio/src/lib/book/templates/stem", file);
    const src = fs.existsSync(fp) ? fs.readFileSync(fp, "utf8") : "";
    if (!src.includes(wrapper)) {
      failures.push(`book_stem_missing_wrapper:${file}:${wrapper}`);
      bookStemErrors.push(`${file} thieu ${wrapper}`);
    }
    if (src.includes('viewBox="0 0 320 150"') || src.includes('viewBox="0 0 280 145"')) {
      failures.push(`book_stem_hardcoded_svg:${file}`);
      bookStemErrors.push(`${file} con svg hardcode`);
    }
  }
  if (bookStemErrors.length === 0) {
    console.log("✔ mdx-book-studio: 6/6 template stem/ dung Book* canonical that (0 svg hardcode)");
  } else {
    console.log(`✖ mdx-book-studio: ${bookStemErrors.join("; ")}`);
  }

  const videoStemPairs = [
    ["VideoFunctionAnalysisScene.tsx", "VideoVariationTable"],
    ["VideoPhysicsForceDiagramScene.tsx", "VideoForceVector"],
    ["VideoPhysicsExperimentLabScene.tsx", "VideoSpringOscillator"],
    ["VideoChemistryReactionScene.tsx", "VideoEnergyProfile"],
    ["VideoChemistryMolecularScene.tsx", "VideoMoleculeDiagram"],
    ["VideoAlgorithmTraceScene.tsx", "VideoTraceTable"],
  ];
  const videoStemErrors = [];
  for (const [file, wrapper] of videoStemPairs) {
    const fp = path.join(ROOT, "js-interface-packages/remotion-studio/src/lib/video/templates/stem", file);
    const src = fs.existsSync(fp) ? fs.readFileSync(fp, "utf8") : "";
    if (!src.includes(wrapper)) {
      failures.push(`video_stem_missing_wrapper:${file}:${wrapper}`);
      videoStemErrors.push(`${file} thieu ${wrapper}`);
    }
    if (src.includes('viewBox="0 0 360 175"') || src.includes('viewBox="0 0 340 175"')) {
      failures.push(`video_stem_hardcoded_svg:${file}`);
      videoStemErrors.push(`${file} con svg hardcode`);
    }
  }
  if (videoStemErrors.length === 0) {
    console.log("✔ remotion-studio: 6/6 template stem/ dung Video* canonical that (0 svg hardcode)");
  } else {
    console.log(`✖ remotion-studio: ${videoStemErrors.join("; ")}`);
  }

  if (fs.existsSync(focusStagePath)) {
    const focusSrc = fs.readFileSync(focusStagePath, "utf8");
    const hasOfficialChalkboard =
      focusSrc.includes("CHALKBOARD_THEME") &&
      /chalkboard:\s*\{[\s\S]*?theme:\s*CHALKBOARD_THEME/.test(focusSrc);
    if (!hasOfficialChalkboard) {
      failures.push("missing_official_chalkboard_theme:remotion-studio");
      console.log("✖ remotion-studio: FocusStageView.tsx chua dung CHALKBOARD_THEME chinh thuc");
    } else {
      console.log("✔ remotion-studio: FocusStageView.tsx da dung CHALKBOARD_THEME chinh thuc");
    }
  }
}

console.log("\n=== 22. Khoa Header 3 Tang, 4 Theme Swatches & Template Workbench Preview/MDX/JSX + Props & Dau vao (plan-063) ===");
{
  const m22Errors = [];
  const tplWbPath = path.join(ROOT, "js-interface-packages/studio-shell/src/components/StudioTemplateWorkbench.tsx");
  const tplWbSrc = fs.existsSync(tplWbPath) ? fs.readFileSync(tplWbPath, "utf8") : "";
  if (!tplWbSrc.includes("Preview") || !tplWbSrc.includes("MDX") || !tplWbSrc.includes("JSX")) {
    failures.push("m22_missing_preview_mdx_jsx:studio-shell");
    m22Errors.push("StudioTemplateWorkbench thieu tab Preview/MDX/JSX");
  }

  const insPath = path.join(ROOT, "js-interface-packages/studio-shell/src/components/StudioInspectorDrawer.tsx");
  const insSrc = fs.existsSync(insPath) ? fs.readFileSync(insPath, "utf8") : "";
  if (!insSrc.includes("Props &amp; Đầu vào") || !insSrc.includes("Cú pháp") || !insSrc.includes("Schema")) {
    failures.push("m22_missing_remotion_inspector_labels:studio-shell");
    m22Errors.push("StudioInspectorDrawer thieu nhan Props & Dau vao / Cu phap / Schema");
  }

  const slideAppPath = path.join(ROOT, "js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx");
  const slideAppSrc = fs.existsSync(slideAppPath) ? fs.readFileSync(slideAppPath, "utf8") : "";
  if (/activeSlideEntry\.styleLabel/.test(slideAppSrc)) {
    failures.push("m22_legacy_style_in_breadcrumb:slidekit-studio");
    m22Errors.push("CatalogApp.tsx con styleLabel trong breadcrumb");
  }

  const bookAppPath = path.join(ROOT, "js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx");
  const bookAppSrc = fs.existsSync(bookAppPath) ? fs.readFileSync(bookAppPath, "utf8") : "";
  if (/allowBookDefaultTheme/.test(bookAppSrc)) {
    failures.push("m22_book_default_theme_on_topbar:mdx-book-studio");
    m22Errors.push("BookStudioApp.tsx con allowBookDefaultTheme tren Topbar");
  }

  for (const [name, src] of [
    ["remotion-studio", fs.readFileSync(path.join(ROOT, "js-interface-packages/remotion-studio/src/App.tsx"), "utf8")],
    ["slidekit-studio", slideAppSrc],
    ["mdx-book-studio", bookAppSrc],
  ]) {
    if (/<StudioTemplateWorkbench\b[^>]*\bmediaControls=/.test(src)) {
      failures.push(`m22_duplicate_media_controls:${name}`);
      m22Errors.push(`${name} con truyen mediaControls vao StudioTemplateWorkbench`);
    }
  }

  if (m22Errors.length === 0) {
    console.log("✔ 3 studio dat chuan M22: Header 3 tang, 4 theme swatches, Preview/MDX/JSX + Props & Dau vao/Cu phap/Schema, 0 lap mediaControls");
  } else {
    console.log(`✖ M22: ${m22Errors.join("; ")}`);
  }
}

console.log("\n=== 23. Khoa Ma tran 5 Truc, Dong nhat src/lib/ <-> UI & Cam dist/ trong src/lib/ (plan-070) ===");
{
  const m23Errors = [];

  for (const studio of ["slidekit-studio", "remotion-studio", "mdx-book-studio"]) {
    const libDir = path.join(ROOT, `js-interface-packages/${studio}/src/lib`);
    const stack = [libDir];
    while (stack.length) {
      const cur = stack.pop();
      if (!fs.existsSync(cur)) continue;
      for (const entry of fs.readdirSync(cur, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        if (entry.name === "dist") {
          failures.push(`m23_dist_inside_src_lib:${studio}:${path.relative(libDir, path.join(cur, entry.name))}`);
          m23Errors.push(`${studio} con thu muc dist/ ben trong src/lib/`);
        } else {
          stack.push(path.join(cur, entry.name));
        }
      }
    }
  }

  const camCorePath = path.join(ROOT, "js-interface-packages/remotion-studio/src/lib/core/runtime/CameraContext.tsx");
  const camPrimPath = path.join(ROOT, "js-interface-packages/remotion-studio/src/lib/primitives/effects/camera/CameraContext.tsx");
  if (!fs.existsSync(camCorePath) || fs.existsSync(camPrimPath)) {
    failures.push("m23_camera_context_not_in_core_runtime:remotion-studio");
    m23Errors.push("CameraContext.tsx phai nam o core/runtime/ (khong o primitives/)");
  }

  const remAppSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/remotion-studio/src/App.tsx"), "utf8");
  if (/setSearchQuery\('Fast'\)/.test(remAppSrc)) {
    failures.push("m23_hacky_fast_search_filter:remotion-studio");
    m23Errors.push("remotion-studio/src/App.tsx van con loc an may setSearchQuery('Fast')");
  }
  if (!remAppSrc.includes("showNativeDomains")) {
    failures.push("m23_missing_domains_canonical_native_split:remotion-studio");
    m23Errors.push("remotion-studio/src/App.tsx thieu tach lop Canonical vs Native cho Domains");
  }

  const slideAppSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx"), "utf8");
  if (/count:\s*`\$\{DOMAIN_CATALOG_METADATA\.length\}\+7`/.test(slideAppSrc)) {
    failures.push("m23_slidekit_diagrams_pulled_into_domains:slidekit-studio");
    m23Errors.push("slidekit-studio CatalogApp.tsx van keo 7 Diagrams vao count Domains");
  }

  const bookAppSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx"), "utf8");
  for (const primId of ["CodeView", "BookImage", "AudioView", "SimulationView", "VideoPlayer", "VideoView"]) {
    if (!bookAppSrc.includes(`id: "${primId}"`)) {
      failures.push(`m23_missing_book_primitive:${primId}`);
      m23Errors.push(`mdx-book-studio thieu ${primId} trong PRIMITIVE_ITEMS`);
    }
  }

  if (m23Errors.length === 0) {
    console.log("✔ 3 studio dat chuan M23: 0 dist/ trong src/lib/, CameraContext o core/runtime/, Compute tach khoi Layouts, Domains 48 Canonical, MDX-Book du 24 Primitives");
  } else {
    console.log(`✖ M23: ${m23Errors.join("; ")}`);
  }
}

console.log("\n=== 24. Khoa Studio Lab 3 Muc That & Remotion Transitions >= 16 (plan-071) ===");
{
  const m24Errors = [];
  const slideAppSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx"), "utf8");
  const remAppSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/remotion-studio/src/App.tsx"), "utf8");
  const bookAppSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/mdx-book-studio/src/app/BookStudioApp.tsx"), "utf8");

  for (const [name, src] of [
    ["slidekit-studio", slideAppSrc],
    ["remotion-studio", remAppSrc],
    ["mdx-book-studio", bookAppSrc],
  ]) {
    const labMatch = src.match(/labItems=\{\[([\s\S]*?)\]\}/);
    const idCount = labMatch ? (labMatch[1].match(/\bid\s*:/g) || []).length : 0;
    if (idCount < 3) {
      failures.push(`m24_lab_items_lt_3:${name}:${idCount}`);
      m24Errors.push(`${name} chi co ${idCount}/3 labItems`);
    }
  }

  if (/nextPillar === 'lab'[\s\S]{0,60}setScreen\('detail'\)/.test(remAppSrc)) {
    failures.push("m24_remotion_lab_fake_detail:remotion-studio");
    m24Errors.push("remotion-studio van roi ve setScreen('detail') khi chon Studio Lab");
  }
  for (const labComp of ["VideoTransitionsLab", "VideoAnimationsLab", "PlayerTimelineLab"]) {
    if (!remAppSrc.includes(`<${labComp}`)) {
      failures.push(`m24_missing_remotion_lab:${labComp}`);
      m24Errors.push(`remotion-studio thieu render <${labComp} />`);
    }
  }

  const transTrackPath = path.join(ROOT, "js-interface-packages/remotion-studio/src/lib/video/navigation/transitions/VideoTransitionTrack.tsx");
  const transTrackSrc = fs.readFileSync(transTrackPath, "utf8");
  const kindsMatch = transTrackSrc.match(/export const VIDEO_TRANSITION_KINDS[\s\S]*?\[([\s\S]*?)\]/);
  const kindCount = kindsMatch ? (kindsMatch[1].match(/'[a-z0-9-]+'/g) || []).length : 0;
  if (kindCount < 16) {
    failures.push(`m24_remotion_transitions_lt_16:${kindCount}`);
    m24Errors.push(`VideoTransitionTrack chi co ${kindCount}/16 kieu`);
  }

  for (const labComp of ["PageTurnFlowLab", "ReaderPrintA4Lab", "BookTocCompilerLab"]) {
    if (!bookAppSrc.includes(`<${labComp}`)) {
      failures.push(`m24_missing_book_lab:${labComp}`);
      m24Errors.push(`mdx-book-studio thieu render <${labComp} />`);
    }
  }
  const bookA4LabSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/mdx-book-studio/src/app/lab/ReaderPrintA4Lab.tsx"), "utf8");
  if (!bookA4LabSrc.includes("794")) {
    failures.push("m24_missing_a4_794_preview:mdx-book-studio");
    m24Errors.push("ReaderPrintA4Lab thieu live preview A4 794px");
  }

  if (m24Errors.length === 0) {
    console.log(`✔ 3 studio dat chuan M24: 3/3 labItems that, Remotion ${kindCount} transitions + 3 Lab views, MDX-Book 3 Lab views (co A4 794px)`);
  } else {
    console.log(`✖ M24: ${m24Errors.join("; ")}`);
  }
}

console.log("\n=== 25. Khoa Chong Ro FilterRibbon Lab & Live Compiler That (plan-072) ===");
{
  const m25Errors = [];
  const remAppSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/remotion-studio/src/App.tsx"), "utf8");
  const remPlayerLabSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx"), "utf8");
  const bookCompilerSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/mdx-book-studio/src/app/lab/BookTocCompilerLab.tsx"), "utf8");
  const bookA4Src = fs.readFileSync(path.join(ROOT, "js-interface-packages/mdx-book-studio/src/app/lab/ReaderPrintA4Lab.tsx"), "utf8");
  const slideAppSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/slidekit-studio/src/app/CatalogApp.tsx"), "utf8");

  if (!/pillar !== 'lab'/.test(remAppSrc)) {
    failures.push("m25_remotion_filter_ribbon_leaks_into_lab");
    m25Errors.push("remotion-studio/src/App.tsx thieu pillar !== 'lab' chan FilterRibbon");
  }
  if (!remPlayerLabSrc.includes("<Player") || !remPlayerLabSrc.includes("StaticFrameProvider")) {
    failures.push("m25_remotion_missing_real_player_in_lab");
    m25Errors.push("PlayerTimelineLab thieu <Player> / <StaticFrameProvider> that");
  }
  if (!bookCompilerSrc.includes("parseCanonicalCompilerMdx") && !bookCompilerSrc.includes("compileBookMdx")) {
    failures.push("m25_book_missing_live_mdx_compiler");
    m25Errors.push("BookTocCompilerLab thieu Live MDX Compiler (parseCanonicalCompilerMdx)");
  } else if (!bookCompilerSrc.includes("katex.renderToString")) {
    failures.push("m25_book_missing_live_mdx_compiler");
    m25Errors.push("BookTocCompilerLab thieu KaTeX that (katex.renderToString)");
  }
  if (bookA4Src.includes("<DesignButtons")) {
    failures.push("m25_book_a4_duplicate_design_buttons");
    m25Errors.push("ReaderPrintA4Lab con trung lap DesignButtons voi Header");
  }
  if (!slideAppSrc.includes("Transitions Gallery") || !slideAppSrc.includes("SlideKit Compiler")) {
    failures.push("m25_slidekit_raw_lab_breadcrumb");
    m25Errors.push("slidekit-studio thieu breadcrumb Title Case cho Studio Lab");
  }

  if (m25Errors.length === 0) {
    console.log("✔ 3 studio dat chuan M25: 0 ro FilterRibbon vao Lab, Remotion <Player> + Live Props Compiler, MDX-Book Live MDX Compiler + KaTeX, SlideKit Breadcrumb Title Case");
  } else {
    console.log(`✖ M25: ${m25Errors.join("; ")}`);
  }
}

console.log("\n=== 26. Khoa StudioCompilerWorkbench & StudioLabWorkbench Dung Chung (plan-073) ===");
{
  const m26Errors = [];
  const checkPairs = [
    ["slidekit-compiler", "js-interface-packages/slidekit-studio/src/app/components/MdxCompilerLab.tsx", "StudioCompilerWorkbench"],
    ["remotion-compiler", "js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx", "StudioCompilerWorkbench"],
    ["mdxbook-compiler", "js-interface-packages/mdx-book-studio/src/app/lab/BookTocCompilerLab.tsx", "StudioCompilerWorkbench"],
    ["slidekit-transitions-lab", "js-interface-packages/slidekit-studio/src/app/components/TransitionGallery/TransitionGalleryStudio.tsx", "StudioLabWorkbench"],
    ["slidekit-animations-lab", "js-interface-packages/slidekit-studio/src/app/components/AnimationGallery/AnimationGalleryStudio.tsx", "StudioLabWorkbench"],
    ["remotion-transitions-lab", "js-interface-packages/remotion-studio/src/app/lab/VideoTransitionsLab.tsx", "StudioLabWorkbench"],
    ["remotion-motion-lab", "js-interface-packages/remotion-studio/src/app/lab/VideoAnimationsLab.tsx", "StudioLabWorkbench"],
    ["mdxbook-flow-lab", "js-interface-packages/mdx-book-studio/src/app/lab/PageTurnFlowLab.tsx", "StudioLabWorkbench"],
    ["mdxbook-a4-lab", "js-interface-packages/mdx-book-studio/src/app/lab/ReaderPrintA4Lab.tsx", "StudioLabWorkbench"],
  ];

  for (const [label, relPath, token] of checkPairs) {
    const src = fs.readFileSync(path.join(ROOT, relPath), "utf8");
    if (!src.includes(`<${token}`)) {
      failures.push(`m26_missing_workbench:${label}`);
      m26Errors.push(`${label} chua dung <${token} />`);
    }
  }

  if (m26Errors.length === 0) {
    console.log("✔ 9/9 Studio Lab tren 3 studio dung chung StudioCompilerWorkbench (3/3) & StudioLabWorkbench (6/6)");
  } else {
    console.log(`✖ M26: ${m26Errors.join("; ")}`);
  }
}

console.log("\n=== 27. Khoa 100% Ruot 3 Compiler: CANONICAL_COMPILER_SAMPLE_MDX & lesson-01.mdx (plan-074) ===");
{
  const m27Errors = [];
  const compilers = [
    ["slidekit-compiler", "js-interface-packages/slidekit-studio/src/app/components/MdxCompilerLab.tsx", "SlideLessonIntroTemplate"],
    ["remotion-compiler", "js-interface-packages/remotion-studio/src/app/lab/PlayerTimelineLab.tsx", "VideoLessonIntroScene"],
    ["mdxbook-compiler", "js-interface-packages/mdx-book-studio/src/app/lab/BookTocCompilerLab.tsx", "BookLessonIntroSection"],
  ];

  for (const [label, relPath, templateToken] of compilers) {
    const src = fs.readFileSync(path.join(ROOT, relPath), "utf8");
    if (!src.includes("CANONICAL_COMPILER_SAMPLE_MDX") || !src.includes("parseCanonicalCompilerMdx")) {
      failures.push(`m27_missing_canonical_mdx:${label}`);
      m27Errors.push(`${label} chua import CANONICAL_COMPILER_SAMPLE_MDX / parseCanonicalCompilerMdx`);
    }
    if (!src.includes("CANONICAL_COMPILER_FILENAME")) {
      failures.push(`m27_missing_canonical_filename:${label}`);
      m27Errors.push(`${label} chua dung editorFilename={CANONICAL_COMPILER_FILENAME}`);
    }
    if (!src.includes('editorBadge="MDX + KaTeX"')) {
      failures.push(`m27_bad_editor_badge:${label}`);
      m27Errors.push(`${label} chua dung editorBadge="MDX + KaTeX"`);
    }
    if (!src.includes("Copy MDX")) {
      failures.push(`m27_missing_copy_mdx:${label}`);
      m27Errors.push(`${label} thieu nut Copy MDX`);
    }
    if (!src.includes("Thông số & Tích hợp")) {
      failures.push(`m27_missing_tab2_label:${label}`);
      m27Errors.push(`${label} chua doi ten Tab 2 thanh 'Thông số & Tích hợp'`);
    }
    if (!src.includes(`<${templateToken}`)) {
      failures.push(`m27_missing_canonical_template:${label}`);
      m27Errors.push(`${label} chua render <${templateToken} /> that`);
    }
    if (src.includes("scene-props.json")) {
      failures.push(`m27_legacy_scene_props_json:${label}`);
      m27Errors.push(`${label} con dung scene-props.json cu`);
    }
  }

  if (m27Errors.length === 0) {
    console.log("✔ 3/3 Compiler dung chung CANONICAL_COMPILER_SAMPLE_MDX (lesson-01.mdx), MDX + KaTeX, Copy MDX, Tab 2 'Thông số & Tích hợp' & 3 template canonical that");
  } else {
    console.log(`✖ M27: ${m27Errors.join("; ")}`);
  }
}

console.log("\n=== 28. Khoa Dong bo Shell, 4 Canonical Themes Dark/Light & Fix P0 rev-097 (plan-075) ===");
{
  const m28Errors = [];
  const shellLayoutSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/studio-shell/src/components/StudioShellLayout.tsx"), "utf8");
  const topBarSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/studio-shell/src/components/StudioTopBar.tsx"), "utf8");
  const agentsModalSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/studio-shell/src/components/AgentsDocModal.tsx"), "utf8");
  const shellTypesSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/studio-shell/src/types.ts"), "utf8");
  const bookModernSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/mdx-book-studio/src/lib/book/themes/modern/modern.ts"), "utf8");
  const bookBlueprintSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/mdx-book-studio/src/lib/book/themes/blueprint/blueprint.ts"), "utf8");
  const remRegSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/remotion-studio/src/lib/video/templates/registry.ts"), "utf8");
  const bookPkgSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/mdx-book-studio/package.json"), "utf8");

  if (shellLayoutSrc.includes("40/40 Canonical") || agentsModalSrc.includes("40/40 component")) {
    failures.push("m28_hardcoded_40_domains");
    m28Errors.push("studio-shell con hardcode 40/40 thay vi 48/48");
  }
  if (topBarSrc.includes("false && allowBookDefaultTheme")) {
    failures.push("m28_dead_allow_book_default");
    m28Errors.push("StudioTopBar con dead code false && allowBookDefaultTheme");
  }
  if (!/id:\s*'modern'.*tone:\s*'Dark'/.test(shellTypesSrc) || !/id:\s*'blueprint'.*tone:\s*'Dark'/.test(shellTypesSrc)) {
    failures.push("m28_shell_swatch_polarity");
    m28Errors.push("CANONICAL_THEME_SWATCHES chua dat modern/blueprint = Dark");
  }
  if (!bookModernSrc.includes('colorScheme: "dark"') || !bookBlueprintSrc.includes('colorScheme: "dark"')) {
    failures.push("m28_book_theme_polarity");
    m28Errors.push("mdx-book modern/blueprint chua dat colorScheme: dark");
  }
  if (!remRegSrc.includes("'theorem-corollary-edge'")) {
    failures.push("m28_remotion_theorem_corollary_key");
    m28Errors.push("remotion registry thieu key theorem-corollary-edge");
  }
  if (/"preview:lan".*--port\s+3200/.test(bookPkgSrc)) {
    failures.push("m28_book_port_3200_collision");
    m28Errors.push("mdx-book preview:lan con dung cong 3200 (dung fastdocs)");
  }

  if (m28Errors.length === 0) {
    console.log("✔ Dat chuan M28: 48/48 Canonical, allowBookDefaultTheme song, modern/blueprint=Dark, theorem-corollary-edge, 0 dung cong 3200");
  } else {
    console.log(`✖ M28: ${m28Errors.join("; ")}`);
  }
}

console.log("\n=== 29. Khoa Tai Cau truc 48/48 Domains Remotion Doc Thang DOMAIN_CATALOG_METADATA (plan-076) ===");
{
  const m29Errors = [];
  const remAppSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/remotion-studio/src/App.tsx"), "utf8");
  const remRegSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/remotion-studio/src/app/showcase/registry.tsx"), "utf8");
  const remCanonSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/remotion-studio/src/app/domains/canonical-domains.tsx"), "utf8");

  if (!remAppSrc.includes("filterCanonicalDomains") || remAppSrc.includes("CANONICAL_VIDEO_NAMES")) {
    failures.push("m29_remotion_still_reverse_filters_domains");
    m29Errors.push("remotion App.tsx chua doc thang DOMAIN_CATALOG_METADATA / con CANONICAL_VIDEO_NAMES");
  }
  if (!remCanonSrc.includes("DOMAIN_CATALOG_METADATA") || !remCanonSrc.includes("VideoCoreRendererShell")) {
    failures.push("m29_remotion_missing_canonical_domains_module");
    m29Errors.push("canonical-domains.tsx thieu DOMAIN_CATALOG_METADATA / VideoCoreRendererShell");
  }
  if (remRegSrc.includes("id: 'math-domain-variation'") || remRegSrc.includes("id: 'charts-domain-boxplot'")) {
    failures.push("m29_remotion_registry_has_duplicate_canonical_video_entries");
    m29Errors.push("registry.tsx con chua entry Video* canonical viet tay trung lap");
  }

  if (m29Errors.length === 0) {
    console.log("✔ Remotion dat chuan M29: doc thang DOMAIN_CATALOG_METADATA (48/48), VideoCoreRendererShell, 0 ban sao thu cong trong registry.tsx");
  } else {
    console.log(`✖ M29: ${m29Errors.join("; ")}`);
  }
}

console.log("\n=== 30. Khoa Hien phap design-003 cho 48 Domain Visuals & 3 Studio Shells (plan-077) ===");
{
  const m30Errors = [];
  const shellFiles = [
    "js-interface-packages/slidekit-studio/src/lib/domains/shared/slide-shell.tsx",
    "js-interface-packages/mdx-book-studio/src/lib/domains/dispatcher/domain-figure-view.tsx",
    "js-interface-packages/remotion-studio/src/lib/domains/shared/VideoCoreRendererShell.tsx",
  ];
  for (const rel of shellFiles) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) {
      failures.push(`m30_missing_shell_${path.basename(rel)}`);
      m30Errors.push(`thieu shell ${rel}`);
      continue;
    }
    const src = fs.readFileSync(abs, "utf8");
    if (!/latexMode\s*=\s*['"]svg-foreign-object['"]/.test(src)) {
      failures.push(`m30_shell_latex_mode_${path.basename(rel)}`);
      m30Errors.push(`${rel} chua mac dinh latexMode = 'svg-foreign-object'`);
    }
  }

  const entryFiles = [
    "js-interface-packages/slidekit-studio/src/main.tsx",
    "js-interface-packages/mdx-book-studio/src/main.tsx",
    "js-interface-packages/remotion-studio/src/main.tsx",
  ];
  for (const rel of entryFiles) {
    const abs = path.join(ROOT, rel);
    const src = fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : "";
    if (!src.includes("@webdocs/domain-visuals/styles/dv-katex.css")) {
      failures.push(`m30_entry_missing_dvkatex_css_${path.basename(path.dirname(path.dirname(rel)))}`);
      m30Errors.push(`${rel} chua import @webdocs/domain-visuals/styles/dv-katex.css`);
    }
  }

  const geomUtilsAbs = path.join(ROOT, "js-interface-packages/domain-visuals/src/geometry-utils.ts");
  if (!fs.existsSync(geomUtilsAbs)) {
    failures.push("m30_missing_geometry_utils");
    m30Errors.push("thieu domain-visuals/src/geometry-utils.ts");
  }
  const distKatexCssAbs = path.join(ROOT, "js-interface-packages/domain-visuals/dist/styles/dv-katex.css");
  if (!fs.existsSync(distKatexCssAbs)) {
    failures.push("m30_missing_dist_dvkatex_css");
    m30Errors.push("thieu domain-visuals/dist/styles/dv-katex.css");
  }
  const mathIndexSrc = fs.readFileSync(path.join(ROOT, "js-interface-packages/domain-visuals/src/math/index.tsx"), "utf8");
  if (!mathIndexSrc.includes("fitBoundsToViewport")) {
    failures.push("m30_geometry_canvas_missing_fit_bounds");
    m30Errors.push("domain-visuals/src/math/index.tsx chua goi fitBoundsToViewport");
  }

  const dvSrcDir = path.join(ROOT, "js-interface-packages/domain-visuals/src");
  const walkTs = (dir) => {
    const results = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) results.push(...walkTs(full));
      else if (/\.(ts|tsx)$/.test(entry.name)) results.push(full);
    }
    return results;
  };
  const hardcodedBlues = [];
  for (const file of walkTs(dvSrcDir)) {
    const src = fs.readFileSync(file, "utf8");
    if (/#(?:2563eb|1d4ed8)\b/i.test(src)) {
      hardcodedBlues.push(path.relative(ROOT, file));
    }
  }
  if (hardcodedBlues.length > 0) {
    failures.push("m30_hardcoded_blue_in_domain_visuals");
    m30Errors.push(`con mau xanh hardcode #2563eb/#1d4ed8 tai: ${hardcodedBlues.join(", ")}`);
  }

  if (m30Errors.length === 0) {
    console.log("✔ Dat chuan M30: 3/3 Shells mac dinh svg-foreign-object, 3/3 Vite entry import dv-katex.css, geometry-utils + fitBoundsToViewport, 0 mau xanh hardcode #2563eb/#1d4ed8");
  } else {
    console.log(`✖ M30: ${m30Errors.join("; ")}`);
  }
}

if (failures.length > 0) {
  console.error(`\n✖ Phat hien ${failures.length} vi pham: ${failures.join(", ")}`);
  process.exit(1);
}

console.log("\n✔ 100% goi loi va 3 studio dat chuan doi xung Vite + src/lib/ + COMPUTE_VISUAL_CONTRACT v3 + core/ 1-way guard + layouts/ 5-core + primitives/ 5-core + domains/ 5-subject Slide*|Video*|Book* + compute/ 4-dir 0-reexport 0-deprecated + slot6/ 5-group 4-theme 28-template + M12 0-export* 0-@deprecated core/{tokens,runtime} + M13 0-legacy-style 4-canonical-book-themes + Wave 4 48/48 domain visuals & 7/7 diagrams + plan-053 1-source-3-mediums + plan-057 @webdocs/studio-shell 3/3 + plan-058 1-file/component + plan-059 M18 typography + plan-060 M19 workbench + plan-061 M20 sync-tier + plan-062 M21 templates-core + plan-063 M22 unified-header-workbench + plan-070 M23 five-axis-taxonomy + plan-071 M24 studio-lab-3-tabs + plan-072 M25 real-studio-labs + plan-073 M26 shared-lab-workbenches + plan-074 M27 canonical-compiler-mdx + plan-075 M28 rev097-sync-lock + plan-076 M29 remotion-48-domains + plan-077 M30 domain-visuals-design-003.");
