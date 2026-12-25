// Chạy một file hình *.fig.ts trong một tiến trình Node riêng, lúc build. File hình là mã
// chạy trên máy người soạn: chỉ build sách mà mình tin.
//
// Chạy tiến trình riêng để: giữ compiler đồng bộ; mỗi lần build đọc lại file mới nhất;
// file hình lỗi hay chạy mãi không làm hỏng compiler; và dùng được bên trong web xem trước.
import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

import type {
  DomainFigureBlock,
  DomainVisualComponentName,
  DomainVisualDomain,
  FastComputeEngine,
  FastSceneBlock,
  FastScenePayload,
} from "../../../schema/blocks.ts";
import { FAST_COMPUTE_ENGINES } from "../../../schema/blocks.ts";
import {
  adaptAppliedCellToProps,
  adaptAppliedTitrationToProps,
  adaptBohrConfigToProps,
  adaptBohrLevelsToEnergyProps,
  adaptDomainToNumberLineProps,
  adaptEmCircuitToProps,
  adaptGeoSceneToGeometryProps,
  adaptGraphTraceToTableProps,
  adaptInorganicComplexToMoleculeProps,
  adaptKineticsToPlotProps,
  adaptMechanicsForcesToProps,
  adaptOrganicMoleculeToProps,
  adaptStatsConfidenceIntervalToProps,
  adaptStatsContingencyToProps,
  adaptStatsDescriptiveToPanelProps,
  adaptStatsPmfToProps,
  adaptStatsRegressionToScatterProps,
  adaptStatsSummaryToBoxGroup,
  adaptThermoCycleToProps,
  adaptVariationModelToProps,
} from "@webdocs/domain-visuals/adapters";
import { validateDomainVisualData } from "@webdocs/domain-visuals/schemas";
import { checkSvg, type CheckedSvg } from "./check-svg.ts";
import { withDiskCache } from "./disk-cache.ts";
import { FIGURE_COLORS, validateBookThemeContrast } from "../theme/figure-palette.ts";
import { isInside } from "../../book/compiler/assets/read-image.ts";
import { MATH_PRESET_SNIPPET } from "../engines/math.ts";
import { PHYSICS_PRESET_SNIPPET } from "../engines/physics.ts";
import { CHEMISTRY_PRESET_SNIPPET } from "../engines/chemistry.ts";

const TIMEOUT_MS = 20_000;
/** Đánh dấu chỗ bắt đầu kết quả, để lệnh console.log trong file hình không làm lẫn. */
const MARK = "\u0000mdx-books-figure\u0000";

const RUNNER = `
const [file, context] = process.argv.slice(1);
const done = (result) => process.stdout.write(${JSON.stringify(MARK)} + JSON.stringify(result), () => process.exit(0));
try {
  const module = await import(file);
  if (typeof module.default !== "function") {
    done({ error: "File hình phải có 'export default function'." });
  } else {
    const svg = await module.default(JSON.parse(context));
    done(typeof svg === "string" ? { svg } : { error: "Hàm vẽ hình phải trả về chuỗi SVG." });
  }
} catch (error) {
  done({ error: String(error?.message ?? error), code: error?.code });
}
`;

const IMAGE = /\.(png|jpe?g|gif|webp|avif|svg|bmp|tiff?|heic)$/i;

/** `src` trỏ tới ảnh có sẵn, không phải file vẽ. */
export const isImageSource = (src: string) => IMAGE.test(src);

/** Đổi `src` viết trong bài thành đường dẫn file, và kiểm các lỗi viết `src`. */
export function figurePath(lessonFolder: string, src: string): string {
  if (!src.startsWith("./") || !(src.endsWith(".fig.ts") || isImageSource(src))) {
    throw new Error("src phải bắt đầu bằng ./ và trỏ tới file *.fig.ts hoặc ảnh trong images/ của bài.");
  }
  const full = path.resolve(lessonFolder, src);
  if (!isInside(lessonFolder, full)) throw new Error("src không được trỏ ra ngoài thư mục bài.");
  if (isImageSource(src)) {
    if (!isInside(path.join(lessonFolder, "images"), full)) {
      throw new Error("Ảnh phải nằm trong thư mục images/ của bài, ví dụ ./images/graph.png.");
    }
    return full;
  }
  if (!existsSync(full) || !statSync(full).isFile()) throw new Error("Không tìm thấy file hình.");
  return full;
}

export function runFigure(file: string, idPrefix: string): CheckedSvg {
  const context = JSON.stringify({ colors: FIGURE_COLORS, idPrefix });
  // Chỉ nhớ chuỗi SVG thô do file hình trả về; `checkSvg` vẫn chạy mỗi lần để mã kiểm đổi thì có hiệu lực ngay.
  const svg = withDiskCache("fig", file, `${RUNNER}\n${context}`, () => runFigureProcess(file, context));
  return checkSvg(svg, idPrefix);
}

function runFigureProcess(file: string, context: string): string {
  const environment = { ...process.env };
  // Cờ của tiến trình cha (web xem trước, bộ chạy test) không được truyền sang file hình.
  delete environment.NODE_OPTIONS;
  const child = spawnSync(
    process.execPath,
    ["--input-type=module", "--eval", RUNNER, "--", pathToFileURL(file).href, context],
    {
      cwd: path.dirname(file),
      env: environment,
      encoding: "utf8",
      timeout: TIMEOUT_MS,
      maxBuffer: 16 * 1024 * 1024,
    },
  );
  if ((child.error as NodeJS.ErrnoException | undefined)?.code === "ETIMEDOUT") {
    throw new Error(`File hình chạy quá ${TIMEOUT_MS / 1000} giây.`);
  }
  const start = child.stdout?.lastIndexOf(MARK) ?? -1;
  if (start < 0) {
    throw new Error(`File hình dừng mà không trả kết quả. ${(child.stderr ?? "").trim().slice(-400)}`);
  }
  const result = JSON.parse(child.stdout.slice(start + MARK.length)) as {
    svg?: string;
    error?: string;
    code?: string;
  };
  if (result.svg === undefined) {
    const hint =
      result.code === "ERR_MODULE_NOT_FOUND"
        ? " Thư mục sách phải nằm trong một dự án đã cài gói mà file hình dùng."
        : "";
    throw new Error(`${result.error}${hint}`);
  }
  return result.svg;
}

const FAST_RUNNER = `
const [file, context, svgUrls] = process.argv.slice(1);
const done = (result) => process.stdout.write(${JSON.stringify(MARK)} + JSON.stringify(result), () => process.exit(0));
try {
  const mod = await import(file);
  if (typeof mod.default !== "function") {
    done({ error: "File hình FastFigure phải có 'export default function'." });
  } else {
    const raw = await mod.default(JSON.parse(context));
    const scene = raw && typeof raw === "object" && "scene" in raw ? raw.scene : raw;
    if (!scene || typeof scene !== "object" || !Array.isArray(scene.layers) || typeof scene.width !== "number" || typeof scene.height !== "number") {
      done({ error: "Hàm FastFigure phải trả về SceneIR hoặc { scene, svg?, steps? } hợp lệ." });
    } else {
      let svg = raw && typeof raw === "object" && typeof raw.svg === "string" ? raw.svg : "";
      if (!svg) {
        // Mỗi gói chỉ dựng SVG cho SceneIR của chính nó (PACKAGE_ID_MISMATCH).
        const url = JSON.parse(svgUrls)[scene.packageId];
        if (!url) throw new Error("SceneIR thiếu packageId của một trong 12 gói js-compute-packages.");
        const { renderSvg } = await import(url);
        svg = renderSvg(scene);
      }
      const steps = raw && typeof raw === "object" && Array.isArray(raw.steps)
        ? raw.steps.map(String)
        : scene.layers.map((layer, index) => String(layer.label ?? layer.id ?? ("Bước " + (index + 1))));
      done({ scene, svg, steps });
    }
  }
} catch (error) {
  done({ error: String(error?.message ?? error), code: error?.code });
}
`;

export interface FastFigureRequest {
  engine: FastComputeEngine;
  file?: string;
  preset?: string;
  idPrefix: string;
  alt: string;
  caption?: string;
  interactive?: boolean;
}

interface RawFastFigureOutput {
  scene: FastScenePayload;
  svg: string;
  steps: string[];
}

function runFastFigureProcess(file: string, context: string): RawFastFigureOutput {
  const environment = { ...process.env };
  delete environment.NODE_OPTIONS;
  const child = spawnSync(
    process.execPath,
    [
      "--input-type=module",
      "--eval",
      FAST_RUNNER,
      "--",
      pathToFileURL(file).href,
      context,
      JSON.stringify(Object.fromEntries(FAST_COMPUTE_ENGINES.map((id) => [id, import.meta.resolve(`${id}/svg`)]))),
    ],
    {
      cwd: path.dirname(file),
      env: environment,
      encoding: "utf8",
      timeout: TIMEOUT_MS,
      maxBuffer: 16 * 1024 * 1024,
    },
  );
  if ((child.error as NodeJS.ErrnoException | undefined)?.code === "ETIMEDOUT") {
    throw new Error(`File hình FastFigure chạy quá ${TIMEOUT_MS / 1000} giây.`);
  }
  const start = child.stdout?.lastIndexOf(MARK) ?? -1;
  if (start < 0) {
    throw new Error(`File hình FastFigure dừng mà không trả kết quả. ${(child.stderr ?? "").trim().slice(-400)}`);
  }
  const result = JSON.parse(child.stdout.slice(start + MARK.length)) as Partial<RawFastFigureOutput> & {
    error?: string;
    code?: string;
  };
  if (!result.scene || !result.svg) {
    const hint =
      result.code === "ERR_MODULE_NOT_FOUND"
        ? " Thư mục sách phải nằm trong một dự án đã cài các gói js-compute-packages (fastcalc, fastgeo, fastgraph, faststats, fastmechanicdynamics, fastthermodynamics, fastelectromagnetics, fastnuclearquantum, fastgeneralchemistry, fastinorganicchemistry, fastorganicchemistry, fastappliedchemistry)."
        : "";
    throw new Error(`${result.error ?? "Không thu được SceneIR."}${hint}`);
  }
  return {
    scene: result.scene,
    svg: result.svg,
    steps: result.steps ?? [],
  };
}

const PRESET_RUNNER = `
const [engine, preset] = process.argv.slice(1);
const done = (result) => process.stdout.write(${JSON.stringify(MARK)} + JSON.stringify(result), () => process.exit(0));
try {
  let scene;
  let svg;
  ${MATH_PRESET_SNIPPET}
  } else ${PHYSICS_PRESET_SNIPPET}
  } else ${CHEMISTRY_PRESET_SNIPPET}
  } else {
    throw new Error("Engine không hợp lệ: " + engine);
  }
  const steps = scene.layers.map((layer, index) => String(layer.label ?? layer.id ?? ("Bước " + (index + 1))));
  done({ scene, svg, steps });
} catch (error) {
  done({ error: String(error?.message ?? error), code: error?.code });
}
`;

function runFastPresetProcess(engine: FastComputeEngine, preset: string): RawFastFigureOutput {
  const environment = { ...process.env };
  delete environment.NODE_OPTIONS;
  const child = spawnSync(
    process.execPath,
    ["--input-type=module", "--eval", PRESET_RUNNER, "--", engine, preset],
    {
      cwd: path.resolve(import.meta.dirname, "../../../.."),
      env: environment,
      encoding: "utf8",
      timeout: TIMEOUT_MS,
      maxBuffer: 16 * 1024 * 1024,
    },
  );
  if ((child.error as NodeJS.ErrnoException | undefined)?.code === "ETIMEDOUT") {
    throw new Error(`Preset FastFigure "${preset}" chạy quá ${TIMEOUT_MS / 1000} giây.`);
  }
  const start = child.stdout?.lastIndexOf(MARK) ?? -1;
  if (start < 0) {
    throw new Error(`Preset FastFigure "${preset}" dừng mà không trả kết quả. ${(child.stderr ?? "").trim().slice(-400)}`);
  }
  const result = JSON.parse(child.stdout.slice(start + MARK.length)) as Partial<RawFastFigureOutput> & {
    error?: string;
  };
  if (!result.scene || !result.svg) {
    throw new Error(result.error ?? `Preset "${preset}" không tạo được SceneIR.`);
  }
  return {
    scene: result.scene,
    svg: result.svg,
    steps: result.steps ?? [],
  };
}

export function runFastFigure(request: FastFigureRequest): FastSceneBlock {
  if (!validateBookThemeContrast()) {
    throw new Error("Bảng màu chủ đề sách không đạt chuẩn tương phản WCAG AA.");
  }
  const context = JSON.stringify({ engine: request.engine, colors: FIGURE_COLORS, idPrefix: request.idPrefix });
  const raw: RawFastFigureOutput = request.file
    ? JSON.parse(
        withDiskCache("fastfig", request.file, `${FAST_RUNNER}\n${context}`, () =>
          JSON.stringify(runFastFigureProcess(request.file!, context)),
        ),
      ) as RawFastFigureOutput
    : runFastPresetProcess(request.engine, request.preset ?? "default");

  const checked = checkSvg(raw.svg, request.idPrefix, { allowDirectColors: true });
  return {
    kind: "fast-scene",
    engine: request.engine,
    ...(request.file ? { sceneRef: path.basename(request.file) } : {}),
    scene: raw.scene,
    fallbackSvg: checked.svg,
    ...(request.caption ? { caption: request.caption } : {}),
    alt: request.alt,
    width: checked.width,
    ...(raw.steps.length ? { steps: raw.steps } : {}),
    ...(request.interactive ? { interactive: true } : {}),
  };
}

const DOMAIN_RUNNER = `
const [file, context] = process.argv.slice(1);
const done = (result) => process.stdout.write(${JSON.stringify(MARK)} + JSON.stringify(result), () => process.exit(0));
try {
  const module = await import(file);
  if (typeof module.default !== "function") {
    done({ error: "File hình DomainFigure phải có 'export default function'." });
  } else {
    const data = await module.default(JSON.parse(context));
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      done({ error: "Hàm tính toán DomainFigure phải trả về một object dữ liệu." });
    } else {
      done({ data });
    }
  }
} catch (error) {
  done({ error: String(error?.message ?? error), code: error?.code });
}
`;

export interface DomainFigureComputeRequest {
  engine: FastComputeEngine;
  file: string;
  domain: DomainVisualDomain;
  component: DomainVisualComponentName;
}

function runDomainFigureProcess(file: string, context: string): Record<string, unknown> {
  const environment = { ...process.env };
  delete environment.NODE_OPTIONS;
  const child = spawnSync(
    process.execPath,
    ["--input-type=module", "--import", "tsx", "-e", DOMAIN_RUNNER, pathToFileURL(file).href, context],
    { encoding: "utf8", timeout: TIMEOUT_MS, maxBuffer: 8 * 1024 * 1024, env: environment },
  );
  if ((child.error as NodeJS.ErrnoException | undefined)?.code === "ETIMEDOUT") {
    throw new Error(`File hình DomainFigure chạy quá ${TIMEOUT_MS / 1000} giây.`);
  }
  const start = child.stdout?.lastIndexOf(MARK) ?? -1;
  if (start < 0) {
    throw new Error(`File hình DomainFigure dừng mà không trả kết quả. ${(child.stderr ?? "").trim().slice(-400)}`);
  }
  const result = JSON.parse(child.stdout.slice(start + MARK.length)) as {
    data?: Record<string, unknown>;
    error?: string;
  };
  if (!result.data || typeof result.data !== "object") {
    throw new Error(result.error ?? "File hình DomainFigure không trả về object dữ liệu.");
  }
  return result.data;
}

export function runDomainFigure(request: DomainFigureComputeRequest): Record<string, unknown> {
  const context = JSON.stringify({
    engine: request.engine,
    domain: request.domain,
    component: request.component,
  });
  return JSON.parse(
    withDiskCache("domainfig", request.file, `${DOMAIN_RUNNER}\n${context}`, () =>
      JSON.stringify(runDomainFigureProcess(request.file, context)),
    ),
  ) as Record<string, unknown>;
}

export type FastDomainAdapterId =
  | "variation"
  | "domain-number-line"
  | "stats-boxplot"
  | "stats-scatter"
  | "bohr-atom"
  | "bohr-energy"
  | "graph-trace"
  | "geo-scene"
  | "mechanics-forces"
  | "thermo-cycle"
  | "em-circuit"
  | "inorganic-complex"
  | "organic-molecule"
  | "applied-titration"
  | "applied-cell"
  | "stats-confidence-interval"
  | "stats-pmf"
  | "stats-summary"
  | "stats-contingency"
  | "applied-kinetics";

export interface FastDomainFigureRequest {
  adapter: FastDomainAdapterId;
  payload: unknown;
  alt: string;
  caption?: string;
  width?: number;
  engine?: FastComputeEngine;
  label?: string;
}

const FAST_DOMAIN_META: Record<
  FastDomainAdapterId,
  { domain: DomainVisualDomain; component: DomainVisualComponentName; defaultEngine: FastComputeEngine }
> = {
  variation: { domain: "math", component: "VariationTableView", defaultEngine: "fastcalc" },
  "domain-number-line": { domain: "math", component: "NumberLineView", defaultEngine: "fastcalc" },
  "stats-boxplot": { domain: "charts", component: "BoxPlotView", defaultEngine: "faststats" },
  "stats-scatter": { domain: "charts", component: "ScatterRegressionView", defaultEngine: "faststats" },
  "bohr-atom": { domain: "chemistry", component: "BohrAtomView", defaultEngine: "fastgeneralchemistry" },
  "bohr-energy": { domain: "physics", component: "EnergyLevelView", defaultEngine: "fastnuclearquantum" },
  "graph-trace": { domain: "code", component: "TraceTableView", defaultEngine: "fastgraph" },
  "geo-scene": { domain: "math", component: "GeometryCanvasView", defaultEngine: "fastgeo" },
  "mechanics-forces": { domain: "physics", component: "ForceVectorView", defaultEngine: "fastmechanicdynamics" },
  "thermo-cycle": { domain: "physics", component: "ThermoCycleDiagramView", defaultEngine: "fastthermodynamics" },
  "em-circuit": { domain: "physics", component: "ElectricCircuitView", defaultEngine: "fastelectromagnetics" },
  "inorganic-complex": { domain: "chemistry", component: "MoleculeDiagramView", defaultEngine: "fastinorganicchemistry" },
  "organic-molecule": { domain: "chemistry", component: "MoleculeDiagramView", defaultEngine: "fastorganicchemistry" },
  "applied-titration": { domain: "chemistry", component: "TitrationBenchView", defaultEngine: "fastappliedchemistry" },
  "applied-cell": { domain: "chemistry", component: "ElectrochemicalCellView", defaultEngine: "fastappliedchemistry" },
  "stats-confidence-interval": { domain: "charts", component: "ConfidenceIntervalPlotView", defaultEngine: "faststats" },
  "stats-pmf": { domain: "charts", component: "DiscretePMFChartView", defaultEngine: "faststats" },
  "stats-summary": { domain: "charts", component: "SummaryStatsPanelView", defaultEngine: "faststats" },
  "stats-contingency": { domain: "charts", component: "ContingencyTableView", defaultEngine: "faststats" },
  "applied-kinetics": { domain: "chemistry", component: "ReactionKineticsPlotView", defaultEngine: "fastappliedchemistry" },
};

/**
 * Chuyển đổi trực tiếp dữ liệu từ 12 gói `js-compute-packages` sang `DomainFigureBlock`
 * thông qua 20 adapter chuẩn của `@webdocs/domain-visuals/adapters` và kiểm tra schema.
 */
export function runFastDomainFigure(request: FastDomainFigureRequest): DomainFigureBlock {
  const meta = FAST_DOMAIN_META[request.adapter];
  let adapted: unknown;

  switch (request.adapter) {
    case "variation":
      adapted = adaptVariationModelToProps(request.payload as Parameters<typeof adaptVariationModelToProps>[0]);
      break;
    case "domain-number-line":
      adapted = adaptDomainToNumberLineProps(request.payload as Parameters<typeof adaptDomainToNumberLineProps>[0]);
      break;
    case "stats-boxplot": {
      const group = adaptStatsSummaryToBoxGroup(
        request.label ?? "Dữ liệu",
        request.payload as Parameters<typeof adaptStatsSummaryToBoxGroup>[1],
      );
      adapted = { groups: [group] };
      break;
    }
    case "stats-scatter": {
      const { points, regression } = request.payload as {
        points: Parameters<typeof adaptStatsRegressionToScatterProps>[0];
        regression: Parameters<typeof adaptStatsRegressionToScatterProps>[1];
      };
      adapted = adaptStatsRegressionToScatterProps(points, regression);
      break;
    }
    case "bohr-atom":
      adapted = adaptBohrConfigToProps(request.payload as Parameters<typeof adaptBohrConfigToProps>[0]);
      break;
    case "bohr-energy":
      adapted = adaptBohrLevelsToEnergyProps(
        request.payload as Parameters<typeof adaptBohrLevelsToEnergyProps>[0],
      );
      break;
    case "graph-trace":
      adapted = adaptGraphTraceToTableProps(request.payload as Parameters<typeof adaptGraphTraceToTableProps>[0]);
      break;
    case "geo-scene":
      adapted = adaptGeoSceneToGeometryProps(request.payload as Parameters<typeof adaptGeoSceneToGeometryProps>[0]);
      break;
    case "mechanics-forces":
      adapted = adaptMechanicsForcesToProps(
        request.payload as Parameters<typeof adaptMechanicsForcesToProps>[0],
      );
      break;
    case "thermo-cycle":
      adapted = adaptThermoCycleToProps(request.payload as Parameters<typeof adaptThermoCycleToProps>[0]);
      break;
    case "em-circuit":
      adapted = adaptEmCircuitToProps(request.payload as Parameters<typeof adaptEmCircuitToProps>[0]);
      break;
    case "inorganic-complex":
      adapted = adaptInorganicComplexToMoleculeProps(
        request.payload as Parameters<typeof adaptInorganicComplexToMoleculeProps>[0],
      );
      break;
    case "organic-molecule":
      adapted = adaptOrganicMoleculeToProps(
        request.payload as Parameters<typeof adaptOrganicMoleculeToProps>[0],
      );
      break;
    case "applied-titration":
      adapted = adaptAppliedTitrationToProps(
        request.payload as Parameters<typeof adaptAppliedTitrationToProps>[0],
      );
      break;
    case "applied-cell":
      adapted = adaptAppliedCellToProps(request.payload as Parameters<typeof adaptAppliedCellToProps>[0]);
      break;
    case "stats-confidence-interval":
      adapted = adaptStatsConfidenceIntervalToProps(
        request.payload as Parameters<typeof adaptStatsConfidenceIntervalToProps>[0],
      );
      break;
    case "stats-pmf":
      adapted = adaptStatsPmfToProps(request.payload as Parameters<typeof adaptStatsPmfToProps>[0]);
      break;
    case "stats-summary":
      adapted = adaptStatsDescriptiveToPanelProps(
        request.payload as Parameters<typeof adaptStatsDescriptiveToPanelProps>[0],
      );
      break;
    case "stats-contingency":
      adapted = adaptStatsContingencyToProps(
        request.payload as Parameters<typeof adaptStatsContingencyToProps>[0],
      );
      break;
    case "applied-kinetics":
      adapted = adaptKineticsToPlotProps(request.payload as Parameters<typeof adaptKineticsToPlotProps>[0]);
      break;
  }

  const data = adapted as Record<string, unknown>;
  const validation = validateDomainVisualData(meta.component, data);
  if (!validation.ok) {
    throw new Error(
      `Dữ liệu DomainFigure (${meta.component}) không hợp lệ: ${validation.errors.join("; ")}`,
    );
  }

  return {
    kind: "domain-figure",
    domain: meta.domain,
    component: meta.component,
    engine: request.engine ?? meta.defaultEngine,
    data,
    alt: request.alt,
    caption: request.caption,
    width: request.width,
  };
}
