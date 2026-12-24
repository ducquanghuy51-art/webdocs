import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { FASTCALC_MWES } from './mwe-registry/fastcalc.mjs';
import { FASTGEO_MWES } from './mwe-registry/fastgeo.mjs';
import { FASTGRAPH_MWES } from './mwe-registry/fastgraph.mjs';
import { FASTSTAT_MWES } from './mwe-registry/faststat.mjs';
import { FASTMECHANICDYNAMICS_MWES } from './mwe-registry/fastmechanicdynamics.mjs';
import { FASTMECHANICDYNAMICS_API_MWES } from './mwe-registry/fastmechanicdynamics-api.mjs';
import { FASTTHERMODYNAMICS_MWES } from './mwe-registry/fastthermodynamics.mjs';
import { FASTTHERMODYNAMICS_API_MWES } from './mwe-registry/fastthermodynamics-api.mjs';
import { FASTELECTROMAGNETICS_MWES } from './mwe-registry/fastelectromagnetics.mjs';
import { FASTELECTROMAGNETICS_API_MWES } from './mwe-registry/fastelectromagnetics-api.mjs';
import { FASTNUCLEARQUANTUM_MWES } from './mwe-registry/fastnuclearquantum.mjs';
import { FASTNUCLEARQUANTUM_API_MWES } from './mwe-registry/fastnuclearquantum-api.mjs';
import { FASTGENERALCHEMISTRY_MWES } from './mwe-registry/fastgeneralchemistry.mjs';
import { FASTINORGANICCHEMISTRY_MWES } from './mwe-registry/fastinorganicchemistry.mjs';
import { FASTORGANICCHEMISTRY_MWES } from './mwe-registry/fastorganicchemistry.mjs';
import { FASTAPPLIEDCHEMISTRY_MWES } from './mwe-registry/fastappliedchemistry.mjs';
import { generateRealMwe } from './mwe-generator.mjs';
import { CAPABILITIES_MAP } from './capabilities/index.mjs';
import { LIBRARY_EXAMPLES_MAP } from './library-examples/index.mjs';
import {
  GUIDE_006_GRAPHICS_GROUP_ORDER,
  GUIDE_006_PUBLIC_MAJOR_ORDER,
  GUIDE_006_SDK_GROUP_ORDER,
  orderComputeGroups,
  readGuide006Order,
} from './guide-006-order.mjs';
import { readPackageDeclarations } from './lib/declarations.mjs';
import { previewOfResult, runExample, transformImports } from './lib/run-example.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const atlasRoot = path.resolve(__dirname, '..');
const workspaceRoot = path.resolve(atlasRoot, '..');
const outDir = path.join(atlasRoot, 'src', 'data', 'libraries');

const MWE_MAP = {
  fastgeo: FASTGEO_MWES,
  fastcalc: FASTCALC_MWES,
  fastgraph: FASTGRAPH_MWES,
  faststats: FASTSTAT_MWES,
  fastmechanicdynamics: { ...FASTMECHANICDYNAMICS_API_MWES, ...FASTMECHANICDYNAMICS_MWES },
  fastthermodynamics: { ...FASTTHERMODYNAMICS_API_MWES, ...FASTTHERMODYNAMICS_MWES },
  fastelectromagnetics: { ...FASTELECTROMAGNETICS_API_MWES, ...FASTELECTROMAGNETICS_MWES },
  fastnuclearquantum: { ...FASTNUCLEARQUANTUM_API_MWES, ...FASTNUCLEARQUANTUM_MWES },
  fastgeneralchemistry: FASTGENERALCHEMISTRY_MWES,
  fastinorganicchemistry: FASTINORGANICCHEMISTRY_MWES,
  fastorganicchemistry: FASTORGANICCHEMISTRY_MWES,
  fastappliedchemistry: FASTAPPLIEDCHEMISTRY_MWES,
};
const checkMode = process.argv.includes('--check');
const generatedFileMismatches = [];

const LIB_META = [
  {
    id: 'fastgeo',
    dir: 'fastgeo',
    displayName: 'FastGeo',
    exportName: 'fastgeoLibrary',
    description:
      'Engine hình học giải tích 2D/3D (@fastgeo/core) và tầng vẽ vector đa driver (SVG, Canvas).',
  },
  {
    id: 'fastcalc',
    dir: 'fastcalc',
    displayName: 'FastCalc',
    exportName: 'fastcalcLibrary',
    description:
      'Giải tích hàm số thực (đạo hàm, tích phân, giới hạn, ODE, Taylor) và đồ họa toán học đa driver (SVG, Canvas).',
  },
  {
    id: 'fastgraph',
    dir: 'fastgraph',
    displayName: 'FastGraph',
    exportName: 'fastgraphLibrary',
    description:
      'Lý thuyết đồ thị số học chính xác, hình học rời rạc, sinh đề thi THPT 2025+ và driver SVG/Canvas.',
  },
  {
    id: 'faststats',
    dir: 'faststats',
    displayName: 'FastStats',
    exportName: 'faststatsLibrary',
    description:
      'Engine tính toán thống kê xác định với SceneIR, driver SVG/Canvas, bộ theme WCAG và xuất dữ liệu biểu đồ.',
  },
  {
    id: 'fastmechanicdynamics',
    dir: 'fastmechanicdynamics',
    displayName: 'FastMechanicDynamics',
    exportName: 'fastmechanicdynamicsLibrary',
    description:
      'Động học, Động lực học chất điểm & vật rắn, Năng lượng–Bảo toàn và Dao động & Sóng cơ kèm SceneIR đa lớp.',
  },
  {
    id: 'fastthermodynamics',
    dir: 'fastthermodynamics',
    displayName: 'FastThermodynamics',
    exportName: 'fastthermodynamicsLibrary',
    description:
      'Thuyết động học phân tử, khí lý tưởng, nguyên lý I–II nhiệt động lực học, chu trình nhiệt & chuyển thể kèm SceneIR.',
  },
  {
    id: 'fastelectromagnetics',
    dir: 'fastelectromagnetics',
    displayName: 'FastElectromagnetics',
    exportName: 'fastelectromagneticsLibrary',
    description:
      'Tĩnh điện học, mạch điện DC/AC, từ trường, lực Lorentz, cảm ứng điện từ & sóng điện từ kèm SceneIR.',
  },
  {
    id: 'fastnuclearquantum',
    dir: 'fastnuclearquantum',
    displayName: 'FastNuclearQuantum',
    exportName: 'fastnuclearquantumLibrary',
    description:
      'Quang điện, mẫu nguyên tử Bohr, tia X, cấu trúc hạt nhân, năng lượng liên kết, phản ứng hạt nhân & phóng xạ kèm SceneIR.',
  },
  {
    id: 'fastgeneralchemistry',
    dir: 'fastgeneralchemistry',
    displayName: 'FastGeneralChemistry',
    exportName: 'fastgeneralchemistryLibrary',
    description:
      'Cấu tạo nguyên tử, bảng tuần hoàn, liên kết hóa học, oxi hóa–khử, nhiệt động học, động hóa học, cân bằng, pH & điện hóa học kèm SceneIR.',
  },
  {
    id: 'fastinorganicchemistry',
    dir: 'fastinorganicchemistry',
    displayName: 'FastInorganicChemistry',
    exportName: 'fastinorganicchemistryLibrary',
    description:
      'Halogen, Nitơ–Lưu huỳnh, Đại cương kim loại, Nhóm IA/IIA, Nước cứng, Kim loại chuyển tiếp & Phức chất kèm SceneIR.',
  },
  {
    id: 'fastorganicchemistry',
    dir: 'fastorganicchemistry',
    displayName: 'FastOrganicChemistry',
    exportName: 'fastorganicchemistryLibrary',
    description:
      'Hóa học hữu cơ: Hiđrocacbon, Ancol–Phenol, Anđehit–Xeton, Axit–Este–Lipit, Cacbohiđrat, Amin–Amino axit–Peptit, Polime & Phổ IR/MS kèm SceneIR.',
  },
  {
    id: 'fastappliedchemistry',
    dir: 'fastappliedchemistry',
    displayName: 'FastAppliedChemistry',
    exportName: 'fastappliedchemistryLibrary',
    description:
      'Hóa học ứng dụng: An toàn cháy nổ, Phân bón NPK, Chế biến dầu mỏ, Cơ chế phản ứng hữu cơ, Phức chất VB/CFT & Hóa tin học phòng thí nghiệm kèm SceneIR.',
  },
];

const MAJOR_PILLARS = [
  {
    key: 'pillar-config',
    name: '1. Cấu hình, Phiên bản & Ngữ cảnh',
    description: 'Khởi tạo workspace/context/registry, phiên bản và cấu hình toàn cục.',
    groupKeys: ['config-context'],
  },
  {
    key: 'pillar-data',
    name: '2. Khởi tạo & Biến đổi Dữ liệu',
    description: 'Tạo thực thể, phân phối đặc biệt, biến đổi, lọc và quản lý trạng thái.',
    groupKeys: ['data-create', 'data-special', 'data-transform'],
  },
  {
    key: 'pillar-compute',
    name: '3. Tính toán, Giải thuật & Kiểm tra',
    description: 'Chỉ số cơ bản, giải thuật lõi, giải tích, suy diễn và vị từ kiểm tra.',
    groupKeys: ['compute-metrics', 'compute-algorithms', 'compute-predicates'],
  },
  {
    key: 'pillar-themes',
    name: '4. Giao diện, Theme & Màu sắc',
    description: 'Bộ theme chuẩn, tùy biến theo scope và kiểm tra tương phản WCAG trước khi render.',
    groupKeys: ['themes-presets', 'themes-scope', 'themes-color-wcag'],
  },
  {
    key: 'pillar-graphics-io',
    name: '5. Đồ họa, Bảng biểu & Tuần tự hóa',
    description: 'Dựng SceneIR/Viewport, render SVG & Canvas, bảng biểu/đề thi và xuất JSON/CSV.',
    groupKeys: ['graphics-scene', 'graphics-render', 'graphics-tables-exports'],
  },
  {
    key: 'pillar-errors',
    name: '6. Lỗi, Kiểm định & Chẩn đoán',
    description: 'Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.',
    groupKeys: ['errors-serialization'],
  },
  {
    key: 'pillar-types',
    name: '7. Hợp đồng TypeScript',
    description: 'Kiểu Options đầu vào, Models/Results đầu ra và hợp đồng SceneIR/Theme.',
    groupKeys: ['types-options', 'types-models-results', 'types-graphics-theme'],
  },
];

const TAXONOMY_GROUPS = [
  {
    key: 'config-context',
    name: '1. Cấu hình, Phiên bản & Ngữ cảnh',
    description: 'Khởi tạo workspace/context/registry, phiên bản, cấu hình và metadata.',
  },
  {
    key: 'data-create',
    name: '2a. Khởi tạo Đối tượng & Dữ liệu',
    description: 'Tạo thực thể hình học, hàm số, đồ thị và tập dữ liệu gốc.',
  },
  {
    key: 'data-special',
    name: '2b. Dựng Hình Đặc biệt & Phân phối',
    description: 'Đối tượng dẫn xuất chuyên sâu: điểm đặc biệt tam giác, phép biến hình, phân phối xác suất.',
  },
  {
    key: 'data-transform',
    name: '2c. Biến đổi, Lọc & Trạng thái',
    description: 'Biến đổi, lọc, chuẩn hóa dữ liệu, quản lý metadata và trạng thái Context.',
  },
  {
    key: 'compute-metrics',
    name: '3a. Chỉ số, Thuộc tính & Khảo sát Cơ bản',
    description: 'Tính đại lượng cơ bản, thống kê mô tả, khảo sát hàm sơ cấp và truy xuất thuộc tính.',
  },
  {
    key: 'compute-algorithms',
    name: '3b. Giải thuật, Giải tích & Suy diễn Nâng cao',
    description: 'Thuật toán đồ thị, tích phân/ODE, giải hình học/tối ưu, hồi quy và xác suất.',
  },
  {
    key: 'compute-predicates',
    name: '3c. Kiểm tra Điều kiện & Vị từ',
    description: 'Các hàm kiểm tra tính chất hình học/đồ thị trả về boolean (is*, check*).',
  },
  {
    key: 'themes-presets',
    name: '4a. Bộ Theme chuẩn & Tra cứu',
    description: 'Danh sách theme tích hợp, tra cứu thông số mặc định, registry và hợp đồng Theme.',
  },
  {
    key: 'themes-scope',
    name: '4b. Tùy biến, Phạm vi & Trạng thái Theme',
    description: 'Định nghĩa theme mở rộng, resolve override, đổi theme cục bộ (withTheme) và toàn cục.',
  },
  {
    key: 'themes-color-wcag',
    name: '4c. Màu sắc, Tương phản WCAG & Xuất CSS',
    description: 'Phân tích màu, tính độ sáng/tương phản WCAG và xuất biến CSS (--fg-*).',
  },
  {
    key: 'graphics-scene',
    name: '5a. SceneIR, Layer & Khung nhìn (Viewport)',
    description: 'Dựng cấu trúc đồ họa trung gian, layer, hệ trục, viewport và tọa độ.',
  },
  {
    key: 'graphics-render',
    name: '5b. Render Đồ họa SVG & Canvas',
    description: 'Kết xuất trực tiếp ra DOM SVG hoặc HTML5 Canvas (drivers, draw*, renderSvg*, renderCanvas).',
  },
  {
    key: 'graphics-tables-exports',
    name: '5c. Bảng biểu, Đề thi, Tuần tự hóa & Xuất dữ liệu',
    description: 'Bảng biến thiên, bảng ma trận/độ bậc, sinh đề thi, serialize/deserialize JSON và xuất tọa độ/CSV.',
  },
  {
    key: 'errors-serialization',
    name: '6. Lỗi, Kiểm định & Chẩn đoán',
    description: 'Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.',
  },
  {
    key: 'types-options',
    name: '7a. Tham số đầu vào, Tùy chọn & Cấu hình',
    description: 'Các kiểu Options, Input, Config, Spec, Params, Policy và Rule truyền vào hàm.',
  },
  {
    key: 'types-models-results',
    name: '7b. Mô hình Lõi, Kết quả & Payload',
    description: 'Thực thể dữ liệu/toán học lõi, kiểu Result, Payload, Summary, Report và Cache.',
  },
  {
    key: 'types-graphics-theme',
    name: '7c. Hợp đồng Đồ họa, SceneIR & Theme',
    description: 'Kiểu node SceneIR, driver/handle SVG & Canvas, tọa độ khung nhìn và cấu trúc Theme.',
  },
];

const TYPE_NAME_RX =
  /(Options|Result|Spec|Input|Policy|Mode|Config|Handle|Cache|Node|Metrics|Payload|Warning|Diagnostic|Event|Dataset|Context|Bounds|Stroke|Style|Ticks|Viewport|Projection|Table|Rows|Column|Length|Unit|Anchor|Clip|Path|Segment|Circle|Rect|Text|Line|Color|Font|Format|Convention|Kind|Ref|Id|Matrix|Direction|Method|Rule|Bin|Meta|Branch|Point|Conic|Expression|Range|Domain|Asymptotes|Summary|Table|Tangent|Normal|Pair|Intersections|Optimum|Side|Limit|Continuity|Differentiability|Concavity|Symmetry|Spectrum|Condition|Region|Solid|Arc|Area|Centroid|Riemann|Taylor|Ode|Euler|Hamilton|Flow|Dijkstra|FloydWarshall|Matching|Coloring|MST|Traversal|Hull|Farey|Lattice|Grid|Graph|Item|Pair|Like|Fn|IR|Map)$/;

function classifyTypeSymbol(name, subpath) {
  const sub = subpath.toLowerCase();
  if (
    /(Options|Config|Settings|Policy|Params|Input|Spec|Rule|Convention|Method|Direction|Criterion|Mode)$/.test(
      name
    ) ||
    /^(AbortSignalLike|CompatVersion|DeepPartial|WorkspaceHooks|TransformTarget|TransformOp|Locale|FileSink)$/.test(
      name
    )
  ) {
    return 'types-options';
  }
  if (
    !/Result$/.test(name) &&
    (sub.endsWith('/themes') ||
      sub.endsWith('/svg') ||
      sub.endsWith('/canvas') ||
      sub.endsWith('/ir') ||
      /(Theme|Style|Color|Stroke|Fill|Font|Halo|Arrow|Mark|Sketch|Axes|Canvas|Svg|Scene|Viewport|Projection|Driver|Renderer|Handle|IR|Wash|Layer|Latex|Anchor|Clip|Ticks|LegendAnchor|LengthUnit|GlueLength|BoundingBox|TextMeasurer|RenderHooks|MathRendererFn|MountedSvg|LocusPath|PathCommand|PathSegment|Projector3D|Coord2D|CoordTransform|AngleUnit|NumberFormat)/.test(
        name
      ))
  ) {
    return 'types-graphics-theme';
  }
  return 'types-models-results';
}

const THEME_PRESETS_SET = new Set([
  'THEMES',
  'THEME_IDS',
  'THEME_COUNT',
  'getTheme',
  'ThemeRegistry',
  'BUILTIN_STYLE_THEMES',
  'TIKZ_THEMES',
  'ThemeId',
  'ThemeSpec',
  'ResolvedTheme',
]);

const THEME_SCOPE_SET = new Set([
  'defineTheme',
  'resolveTheme',
  'withTheme',
  'getGlobalTheme',
  'setGlobalTheme',
  'getThemeStyle',
  'setTheme',
  'setVariationTheme',
  'isThemesOn',
  'ctx.setTheme',
  'ctx.setVariationTheme',
  'ctx.isThemesOn',
]);

const THEME_COLOR_WCAG_SET = new Set([
  'relativeLuminance',
  'contrastRatio',
  'resolveContrastSafeColor',
  'toThemeCssVars',
  'parseCssColor',
  'mixColor',
  'SEMANTIC_RGB_COLORS',
  'TIKZ_COLORS',
]);

const CANONICAL_CONFIG_SET = new Set([
  'VERSION',
  'VERSION_DATE',
  'requireVersion',
  'configureGlobal',
  'getGlobalSetup',
  'createContext',
  'defaultContext',
  'FastGeoContext',
  'FastCalcContext',
  'FastGraphContext',
  'FastStatContext',
  'FastStatsContext',
]);

function classifyApiSymbol(name, kind, subpath) {
  const sub = subpath.toLowerCase();

  // 1. Strict Config, Version, Metadata Defaults, Constants & Helper contract
  if (
    CANONICAL_CONFIG_SET.has(name) ||
    /^(DEFAULT_META|EPSILON|BP_PER_INCH|PT_PER_INCH|PGF_DEFAULT_LINE_WIDTH_PT|RESERVED_KEYWORDS|resolveEntityId|DisjointSet|MinHeap|MinstdPrng)$/.test(
      name
    )
  ) {
    return 'config-context';
  }

  // 2. Theme & Styling (5a: Presets, 5b: Scope & Customization, 5c: Color, WCAG & CSS)
  if (THEME_PRESETS_SET.has(name)) {
    return 'themes-presets';
  }
  if (THEME_SCOPE_SET.has(name)) {
    return 'themes-scope';
  }
  if (THEME_COLOR_WCAG_SET.has(name)) {
    return 'themes-color-wcag';
  }

  // 6. Errors, payload validation, diagnostics & formatting (checked before /serialization)
  if (
    /error/i.test(name) ||
    sub.endsWith('/errors') ||
    /^(assertPayload|isPayload|getNumber|isValid|isCompatible|isDatasetType|validate|debugDump|rebuildCache|reportDiagnostic|format$|formatNumber|formatProp|formatGeo|valCheck|TEX_CODE_TO_ERROR|ERROR_)/i.test(
      name
    )
  ) {
    return 'errors-serialization';
  }

  // 5c (Output I/O): Serialization & JSON exports
  if (
    sub.endsWith('/serialization') ||
    /^(encodeJson|encodeAll|writeJson|serialize|deserialize|toJson|fromJson)/i.test(name)
  ) {
    if (kind === 'type') {
      return classifyTypeSymbol(name, subpath);
    }
    return 'graphics-tables-exports';
  }

  // 5c. Tables, Exam Builders & Coordinate/Data Exports
  if (
    sub.endsWith('/table') ||
    sub.endsWith('/exam') ||
    /^(toTexMath|buildSignTable|export|renderDegreeTable|renderMatrix|renderProofBox|renderTraceTable|explainEuler|buildTrueFalseItems|renderTrueFalseItems|formatShortAnswer|buildVariationModel|buildPiecewiseTable|renderLegend|buildLegend)/.test(
      name
    )
  ) {
    if (kind === 'type') {
      return classifyTypeSymbol(name, subpath);
    }
    return 'graphics-tables-exports';
  }

  // 5a. SceneIR, Layers & Viewport (checked before /svg & /canvas so buildScene/hitTest stay in 5a)
  if (
    sub.endsWith('/draw') ||
    sub.endsWith('/drivers') ||
    sub.endsWith('/ir') ||
    sub.endsWith('/graphics') ||
    /^(buildScene|buildPlotScene|buildGraphScene|buildGraphStepScene|buildTreeScene|buildHullScene|buildGridScene|hitTest|hitTestScene|extractScene|getSceneLatexLabels|createFigure|GeoFigure|createProjector3D|project3D|plot$|buildSubplotsScene|fitViewport|niceTicks|normalizePoints|projectSolid|toCssPixels|toViewportPoint|createHeuristicTextMeasurer|toPt|resolveGlue|mixColor|parseCssColor|viewport|grid|bounds|build$|clipActive|isClipActive|clipVal|dispose)/.test(
      name
    ) ||
    /Layer$/.test(name)
  ) {
    if (
      !/Layer$/.test(name) &&
      /^(SvgDriver|CanvasDriver|render|renderToString|paintLayer|createCanvasRenderer|mountSvg|draw|mark|emit)/.test(
        name
      )
    ) {
      return 'graphics-render';
    }
    if (kind === 'type' && !/(Figure)$/.test(name)) {
      return classifyTypeSymbol(name, subpath);
    }
    return 'graphics-scene';
  }

  // 5b. Direct SVG & Canvas Renderers
  if (
    sub.endsWith('/svg') ||
    sub.endsWith('/canvas') ||
    /^(SvgDriver|CanvasDriver|CanvasRenderer|MountedSvgHandle|createCanvasRenderer|renderSvg|mountSvg|renderCanvas|paintLayer|renderScene|renderGraphSvg|renderGraphStepSvg|renderGridSvg|renderHullSvg|renderTreeSvg|draw|escapeXml|svgToDataUri|renderLatexOverlayHtml|sketchCircle|sketchLine|sketchRect|generateHandHachure|generateWatercolorWash|mark|emit|render|renderToString$)/.test(
      name
    )
  ) {
    if (kind === 'type' && !/(Driver|Renderer|Handle)$/.test(name)) {
      return classifyTypeSymbol(name, subpath);
    }
    return 'graphics-render';
  }

  // 7. TypeScript types & contracts (7a: Options, 7b: Models & Results, 7c: Graphics & Theme)
  if (
    sub.endsWith('/types') ||
    kind === 'type' ||
    (/^[A-Z][A-Za-z0-9]+$/.test(name) &&
      TYPE_NAME_RX.test(name) &&
      !/^(BigRatMath|FastGeoContext|FastCalcContext|FastGraphContext|FastStatContext|FastStatsContext)$/.test(name))
  ) {
    return classifyTypeSymbol(name, subpath);
  }

  // 6b. Special derived objects, geometric constructions & probability distributions
  if (
    /^(createBernoulli|createBinomial|createDiscreteUniform|createGeometricTruncated|createHypergeometric|createRV|createMidpoint|createPointReflect|createPerpendicularLine|createCircumcenter|createOrthocenter|createAngleBisector|createIncenterAndContacts|createPointBarycentric|createPointTrilinear|createGergonnePoint|createNagelPoint|createSchifflerPoint|createOrthopole|createMixtilinearCircle|createExMixtilinearCircle|createHaggeCircle|createTerquem|createLemoineAxis|createNewtonLine|createDrozFarnyLine|createMiquelPoint|createDesarguesAxis|createPascalLine|createPappusLine|createSimsonLine|createSteinerLine|createMongeLine|createTrilinearPolar|createOrthicAxis|createIsogonalConjugate|createIsotomicConjugate|createCyclocevianConjugate|createSpiralCenter|createSimilarityCenter|createHomothetyCenter|createDivideSegment|createPolarLine|createPolePoint|createHarmonic|createRealizedTriangle|createTransform|createComposite|createAccumulation|derivePiecewiseBranch|createGraphFromPrufer|createGraphFromPoints)/.test(
      name
    )
  ) {
    return 'data-special';
  }

  // 6c. Pure data & geometric transformations, filtering & metadata updates
  if (
    /^(filter|sort|slice|merge|concat|appendItems|cloneDataset|map[A-Z]|zip|rebin|discretize|expandToRaw|group|normalize|standardize|scaleMinMax|trim|topK|setMeta|getMeta|hasMeta|copyMeta|removeMeta|deriveParams|translate|rotate|reflect|pointReflection|homothety|invert|glideReflect|transformSpiral|transform|toPruferCode|extractAxis|extractSeries|conditionalSlice|marginalize|convolveRV|center)/.test(
      name
    )
  ) {
    return 'data-transform';
  }

  // 6a. Core object & dataset creation
  if (
    /^(create|initEmpty|parse)/.test(name)
  ) {
    return 'data-create';
  }

  // 7c. Predicates, geometric assertions & result verification
  if (/^(is[A-Z]|check[A-Z]|checkValue|assert[A-Z]|verifyResultGraph)/.test(name)) {
    return 'compute-predicates';
  }

  // 7a. Metrics, properties & basic survey
  if (
    /^(computeDistance|computeAngle|computeArea|computePolygonArea|computePolygonSignedArea|computePower|computeTangentLength|computeLineRelation|distance|angle|power|tangentLength|polygonArea|polygonSignedArea|computeNum|evalExpr|evalMathExpr|getValue|getValueStrict|getTypeOf|calc|num|getValue|valStrict|toBarycentric|typeOf|(?:get|compute)Domain|(?:get|compute)Limit|(?:get|compute)Summary|(?:get|compute)Symmetry|(?:get|compute)ValueTable|piecewiseTable|variationModel|BigRatMath|computeDeterminant|computeCyclotomic|readProp|getKind|count|getDefaultMeta|getType|formatSymbolicExpr|formatSymbolicSteps|statN|statMin|statMax|statMean|statMedian|statMode|statModalClass|statGeoMean|statHarmonicMean|statTrimmedMean|statVar|statSD|statStdDev|statVariance|statIQR|statMAD|statRange|statCV|statSEM|statSkewness|statKurtosis|statSum|statQuartile|statDecile|statPercentile|statValAt|statGetRaw|statGetMetrics|statGroupCount|statRowTotal|statColTotal|statFreqAt|statFreqOf|statRelFreqAt|statCumFreqAt|statCumFreqOf|statDensityAt|statPercentAt|statLabelAt|statLowerAt|statUpperAt|statBinWidthAt|statMaxFreq)/.test(
      name
    )
  ) {
    return 'compute-metrics';
  }

  // 7b. Algorithms, calculus & advanced inference
  return 'compute-algorithms';
}

function buildDtsKindMap(dir) {
  const kindMap = new Map();
  if (!fs.existsSync(dir)) return kindMap;
  function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith('.d.ts')) {
        const txt = fs.readFileSync(full, 'utf8');
        for (const m of txt.matchAll(
          /^(?:export\s+)?(?:declare\s+)?(function|class|const|let|type|interface|enum)\s+([A-Za-z0-9_$]+)/gm
        )) {
          const raw = m[1];
          const name = m[2];
          const kind =
            raw === 'class'
              ? 'class'
              : raw === 'function'
                ? 'function'
                : raw === 'type' || raw === 'interface'
                  ? 'type'
                  : 'const';
          kindMap.set(name, kind);
        }
        for (const m of txt.matchAll(/^export\s*\{([^}]+)\}/gm)) {
          for (const item of m[1].split(',')) {
            const cleaned = item.trim();
            const isType = /^type\s+/.test(cleaned);
            const parts = cleaned.replace(/^type\s+/, '').split(/\s+as\s+/);
            const orig = parts[0]?.trim();
            const exported = (parts[1] ?? parts[0])?.trim();
            if (!exported) continue;
            if (isType) kindMap.set(exported, 'type');
            else if (orig && kindMap.has(orig) && !kindMap.has(exported)) {
              kindMap.set(exported, kindMap.get(orig));
            }
          }
        }
      }
    }
  }
  walk(dir);
  return kindMap;
}

function buildDtsSchemaIndex(dir) {
  const returnTypes = new Map();
  const firstParamTypes = new Map();
  const typeFields = new Map();
  if (!fs.existsSync(dir)) return { returnTypes, firstParamTypes, typeFields };

  function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (e.name.endsWith('.d.ts')) {
        const txt = fs.readFileSync(full, 'utf8');
        // Function return types & first param type: export declare function foo(p1: T1, ...): ReturnType;
        for (const m of txt.matchAll(
          /export\s+(?:declare\s+)?function\s+([A-Za-z0-9_$]+)(?:<[^>{]+>)?\(([^;]*?)\)\s*:\s*([^;{]+);/g
        )) {
          const fnName = m[1];
          const paramsRaw = m[2].trim();
          const ret = m[3].replace(/\s+/g, ' ').trim();
          if (!returnTypes.has(fnName)) returnTypes.set(fnName, ret);
          if (!firstParamTypes.has(fnName) && paramsRaw) {
            const firstColon = paramsRaw.indexOf(':');
            if (firstColon > 0) {
              const firstType = paramsRaw
                .slice(firstColon + 1)
                .split(',')[0]
                .replace(/^readonly\s+/, '')
                .replace(/<.*$/, '')
                .trim();
              if (firstType && /^[A-Z]/.test(firstType)) {
                firstParamTypes.set(fnName, firstType);
              }
            }
          }
        }
        // Interface fields: export interface Foo { ... }
        for (const m of txt.matchAll(
          /export\s+(?:declare\s+)?interface\s+([A-Za-z0-9_$]+)(?:<[^>]+>)?(?:\s+extends\s+[^{]+)?\s*\{([\s\S]*?)\n\}/g
        )) {
          const ifaceName = m[1];
          const body = m[2];
          const fields = [];
          for (const line of body.split(/\r?\n/)) {
            const fm = line.trim().match(/^(?:readonly\s+)?([A-Za-z0-9_$]+)(\?)?:\s*([^;]+);?$/);
            if (fm && fields.length < 14) {
              fields.push({
                name: fm[1],
                type: fm[3].replace(/;\s*$/, '').trim(),
                ...(fm[2] ? { optional: true } : {}),
              });
            }
          }
          if (fields.length > 0 && !typeFields.has(ifaceName)) {
            typeFields.set(ifaceName, fields);
          }
        }
      }
    }
  }
  walk(dir);
  return { returnTypes, firstParamTypes, typeFields };
}

const PACKAGE_SHORT_PREFIX = {
  fastgeo: 'geo',
  fastcalc: 'calc',
  fastgraph: 'graph',
  faststats: 'stat',
  fastmechanicdynamics: 'mech',
  fastthermodynamics: 'thermo',
  fastelectromagnetics: 'em',
  fastnuclearquantum: 'nuc',
  fastgeneralchemistry: 'gchem',
  fastinorganicchemistry: 'ichem',
  fastorganicchemistry: 'ochem',
  fastappliedchemistry: 'achem',
};

/**
 * Single-pass O(F) index mapping exported symbol -> normalized source module key
 * (e.g. 'compute/equations') plus cached JSDoc @atlasGroup annotations.
 */
function buildSourceModuleIndex(pkgDir) {
  const symbolToModule = new Map();
  const jsdocGroupMap = new Map();
  const srcRoot = path.join(pkgDir, 'src');
  const visited = new Set();

  function normalizeModuleKey(absFile) {
    const rel = path.relative(srcRoot, absFile).replace(/\\/g, '/');
    return rel.replace(/\.(ts|tsx|js|mjs)$/, '').replace(/\/index$/, '');
  }

  function resolveTsFile(baseDir, spec) {
    if (!spec.startsWith('.')) return null;
    const raw = path.resolve(baseDir, spec.replace(/\.js$/, ''));
    for (const cand of [`${raw}.ts`, `${raw}.tsx`, path.join(raw, 'index.ts')]) {
      if (fs.existsSync(cand)) return cand;
    }
    return null;
  }

  function scanFile(filePath, depth, inheritedModuleKey) {
    if (!filePath || visited.has(filePath) || depth > 2) return;
    visited.add(filePath);
    const txt = fs.readFileSync(filePath, 'utf8');
    const dir = path.dirname(filePath);
    const selfModuleKey = inheritedModuleKey ?? normalizeModuleKey(filePath);

    // Cache JSDoc @atlasGroup annotations
    for (const m of txt.matchAll(
      /\/\*\*[\s\S]*?@atlasGroup\s+([^\r\n*]+)[\s\S]*?\*\/\s*export\s+(?:declare\s+)?(?:async\s+)?(?:function|const|class)\s+([A-Za-z0-9_$]+)/g
    )) {
      const groupTitle = m[1].trim();
      const symName = m[2].trim();
      if (groupTitle && symName && !jsdocGroupMap.has(symName)) {
        jsdocGroupMap.set(symName, groupTitle);
      }
    }

    // Named re-exports: export { a, b as c } from './rel.js';
    for (const m of txt.matchAll(/export\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]/g)) {
      const targetFile = resolveTsFile(dir, m[2]);
      const modKey = targetFile ? normalizeModuleKey(targetFile) : selfModuleKey;
      const isBarrel = targetFile && /[\\/]index\.(ts|tsx|js|mjs)$/.test(targetFile);
      if (!isBarrel) {
        for (const part of m[1].split(',')) {
          const cleaned = part.replace(/^type\s+/, '').trim();
          if (!cleaned) continue;
          const pieces = cleaned.split(/\s+as\s+/);
          const exported = (pieces[1] ?? pieces[0]).trim();
          if (exported && !symbolToModule.has(exported)) {
            symbolToModule.set(exported, modKey);
          }
        }
      }
      if (targetFile && depth < 3) scanFile(targetFile, depth + 1, isBarrel ? null : modKey);
    }

    // Star re-exports: export * from './rel.js';
    for (const m of txt.matchAll(/export\s*\*\s*from\s*['"]([^'"]+)['"]/g)) {
      const targetFile = resolveTsFile(dir, m[1]);
      if (targetFile) {
        const modKey = normalizeModuleKey(targetFile);
        scanFile(targetFile, depth + 1, modKey);
      }
    }

    // Direct exports inside leaf module
    if (depth > 0) {
      for (const m of txt.matchAll(
        /export\s+(?:async\s+)?(?:function|const|class)\s+([A-Za-z0-9_$]+)/g
      )) {
        const symName = m[1];
        if (!symbolToModule.has(symName)) {
          symbolToModule.set(symName, selfModuleKey);
        }
      }
    }
  }

  scanFile(path.join(srcRoot, 'index.ts'), 0, null);
  return { symbolToModule, jsdocGroupMap };
}

/**
 * Links entity types (e.g. CarnotCycle, IntervalSetEntity) from compute modules
 * to their factory/predicate siblings via .d.ts returnType and firstParamType.
 */
function buildEntityClusterIndex(schemaIndex, sourceModuleIndex) {
  const entityToModule = new Map();
  const IGNORED_TYPES = new Set([
    'unknown',
    'void',
    'boolean',
    'number',
    'string',
    'SceneIR',
    'ThemeSpec',
    'EvaluableTarget',
    'FunctionEntity',
    'NumberInput',
    'PolynomialInput',
    'IntervalSetInput',
  ]);

  const cleanType = (raw) =>
    (raw ?? '')
      .replace(/^readonly\s+/, '')
      .replace(/^Readonly<(.+)>$/, '$1')
      .replace(/\[\]$/, '')
      .replace(/<.*$/, '')
      .split('|')[0]
      .trim();

  for (const [fnName, modKey] of sourceModuleIndex.symbolToModule.entries()) {
    if (!modKey || modKey.startsWith('core/')) continue;
    const pType = cleanType(schemaIndex.firstParamTypes.get(fnName));
    if (pType && !IGNORED_TYPES.has(pType) && !entityToModule.has(pType)) {
      entityToModule.set(pType, modKey);
    }
    const rType = cleanType(schemaIndex.returnTypes.get(fnName));
    if (rType && !IGNORED_TYPES.has(rType) && !/Result$/.test(rType) && !entityToModule.has(rType)) {
      entityToModule.set(rType, modKey);
    }
  }

  const symbolToEntityModule = new Map();
  for (const [fnName, retRaw] of schemaIndex.returnTypes.entries()) {
    const rType = cleanType(retRaw);
    if (entityToModule.has(rType)) {
      symbolToEntityModule.set(fnName, entityToModule.get(rType));
      continue;
    }
    const pType = cleanType(schemaIndex.firstParamTypes.get(fnName));
    if (entityToModule.has(pType)) {
      symbolToEntityModule.set(fnName, entityToModule.get(pType));
    }
  }

  return { entityToModule, symbolToEntityModule };
}

function buildSemanticIdentity(libId, name, kind, groupKey, outputContract) {
  const packagePrefix = PACKAGE_SHORT_PREFIX[libId] ?? libId.replace(/^fast/, '');
  let intent = 'compute';
  if (kind === 'type') intent = 'type';
  else if (groupKey.startsWith('themes') || groupKey === 'sdk-themes') intent = 'theme';
  else if (groupKey.startsWith('errors') || groupKey === 'sdk-errors') intent = 'error';
  else if (groupKey === 'config-context' || groupKey === 'sdk-config') intent = 'sdk';
  else if (/^(render|SvgDriver|CanvasDriver)/.test(name)) intent = 'render';
  else if (/^(build.*Scene|createSceneBuilder|.*Layer$)/.test(name)) intent = 'scene';
  else if (/^(create|init|parse)/.test(name)) intent = 'create';
  else if (/^(solve)/.test(name)) intent = 'solve';
  else if (/^(analyze)/.test(name)) intent = 'analyze';
  else if (/^(simulate)/.test(name)) intent = 'simulate';
  else if (/^(convert|celsius|kelvin)/.test(name)) intent = 'convert';
  else if (/^(is|check|assert|verify)/.test(name)) intent = 'check';
  else if (/^(format|toCsv|toMarkdown|encode|decode|export)/.test(name)) intent = 'format';

  const stripped = name
    .replace(/^(create|compute|solve|analyze|simulate|convert|check|is|assert|verify|build|render|format|encode|decode|get|set)/, '')
    .replace(/^(Fast[A-Za-z]+|THEMES?|THEME_IDS)/, '');
  const targetObject = stripped && stripped.length > 1 ? stripped : outputContract?.typeName && outputContract.typeName !== 'unknown' ? outputContract.typeName : name;

  return { packagePrefix, intent, targetObject };
}

const MODULE_TOPIC_LABELS = {
  // fastcalc (split finely so every group <= 15)
  'fastcalc:compute/exact': { groupKey: 'calc-numbers-sets', groupName: 'Số học, Căn thức & Tập khoảng', description: 'Phân số chính xác BigRat, tập số, căn thức và phép toán khoảng.' },
  'fastcalc:compute/intervals': { groupKey: 'calc-numbers-sets', groupName: 'Số học, Căn thức & Tập khoảng', description: 'Phân số chính xác BigRat, tập số, căn thức và phép toán khoảng.' },
  'fastcalc:compute/algebra': { groupKey: 'calc-algebra', groupName: 'Biểu thức, Đa thức & AST', description: 'Rút gọn, khai triển, đa thức, LaTeX và phân tích cú pháp biểu thức.' },
  'fastcalc:compute/equations': { groupKey: 'calc-equations', groupName: 'Phương trình, BPT & Quy hoạch', description: 'Giải phương trình, bất phương trình, hệ phương trình và quy hoạch tuyến tính.' },
  'fastcalc:compute/exp-log': { groupKey: 'calc-equations', groupName: 'Phương trình, BPT & Quy hoạch', description: 'Giải phương trình, bất phương trình, hệ phương trình và quy hoạch tuyến tính.' },
  'fastcalc:compute/linear-programming': { groupKey: 'calc-equations', groupName: 'Phương trình, BPT & Quy hoạch', description: 'Giải phương trình, bất phương trình, hệ phương trình và quy hoạch tuyến tính.' },
  'fastcalc:compute/trigonometry': { groupKey: 'calc-trig', groupName: 'Lượng giác & Phương trình Lượng giác', description: 'Chuyển đổi góc, biến đổi lượng giác, chu kỳ và phương trình lượng giác.' },
  'fastcalc:compute/geometry-analysis': { groupKey: 'calc-conics-polar', groupName: 'Cô-nic, Tọa độ Cực & Hàm Ẩn', description: 'Đường cô-nic, tọa độ cực, hàm ẩn và tiếp tuyến tọa độ 2D.' },
  'fastcalc:compute/elementary': { groupKey: 'calc-functions', groupName: 'Hàm số, Cực trị & Khảo sát', description: 'Khởi tạo hàm số, tập xác định, tiệm cận, cực trị và khảo sát biến thiên.' },
  'fastcalc:compute/general-functions': { groupKey: 'calc-functions', groupName: 'Hàm số, Cực trị & Khảo sát', description: 'Khởi tạo hàm số, tập xác định, tiệm cận, cực trị và khảo sát biến thiên.' },
  'fastcalc:compute/limits-continuity': { groupKey: 'calc-derivatives', groupName: 'Giới hạn, Liên tục & Đạo hàm', description: 'Giới hạn, liên tục, đạo hàm cấp cao, vi phân và tiếp tuyến.' },
  'fastcalc:compute/calculus-analysis': { groupKey: 'calc-derivatives', groupName: 'Giới hạn, Liên tục & Đạo hàm', description: 'Giới hạn, liên tục, đạo hàm cấp cao, vi phân và tiếp tuyến.' },
  'fastcalc:compute/integral-analysis': { groupKey: 'calc-integrals', groupName: 'Nguyên hàm, Tích phân & Hình phẳng', description: 'Nguyên hàm, tích phân Riemann, diện tích, độ dài cung và thể tích.' },
  'fastcalc:compute/symbolic-helpers': { groupKey: 'calc-ode-operators', groupName: 'Phương trình Vi phân & Toán tử Hàm', description: 'Giải ODE/RK4, phương trình tích phân, hàm hợp và phép biến đổi hàm.' },
  'fastcalc:compute/sequences': { groupKey: 'calc-sequences', groupName: 'Dãy số & Cấp số', description: 'Cấp số cộng/nhân, dãy truy hồi, giới hạn dãy số và quy nạp.' },
  'fastcalc:compute/series': { groupKey: 'calc-series-theorems', groupName: 'Chuỗi, Nội suy & Định lý Giải tích', description: 'Chuỗi Taylor, Fourier, chuỗi lũy thừa, nội suy và các định lý giải tích.' },
  'fastcalc:compute/theorems-poly': { groupKey: 'calc-series-theorems', groupName: 'Chuỗi, Nội suy & Định lý Giải tích', description: 'Chuỗi Taylor, Fourier, chuỗi lũy thừa, nội suy và các định lý giải tích.' },
  'fastcalc:compute/finance': { groupKey: 'calc-finance-prob', groupName: 'Tài chính, Xác suất & Số phức', description: 'Lãi kép, niên kim, phương án tài chính, phân phối xác suất và số phức.' },
  'fastcalc:compute/probability': { groupKey: 'calc-finance-prob', groupName: 'Tài chính, Xác suất & Số phức', description: 'Lãi kép, niên kim, phương án tài chính, phân phối xác suất và số phức.' },
  'fastcalc:compute/complex': { groupKey: 'calc-finance-prob', groupName: 'Tài chính, Xác suất & Số phức', description: 'Lãi kép, niên kim, phương án tài chính, phân phối xác suất và số phức.' },

  // fastmechanicdynamics
  'fastmechanicdynamics:compute/kinematics': { groupKey: 'mech-kinematics', groupName: 'Động học & Vector', description: 'Chuyển động thẳng, rơi tự do, ném xiên, chuyển động tròn và phép toán vector.' },
  'fastmechanicdynamics:compute/vectors': { groupKey: 'mech-kinematics', groupName: 'Động học & Vector', description: 'Chuyển động thẳng, rơi tự do, ném xiên, chuyển động tròn và phép toán vector.' },
  'fastmechanicdynamics:compute/dynamics': { groupKey: 'mech-dynamics', groupName: 'Động lực học & Hệ cơ', description: 'Định luật Newton, lực ma sát, lực đàn hồi, mặt phẳng nghiêng và hệ ròng rọc.' },
  'fastmechanicdynamics:compute/rigidBody': { groupKey: 'mech-rigid-body', groupName: 'Vật rắn & Momen lực', description: 'Momen lực, cân bằng vật rắn, momen quán tính và động lực học quay.' },
  'fastmechanicdynamics:compute/energyMomentum': { groupKey: 'mech-energy', groupName: 'Công, Năng lượng & Động lượng', description: 'Công cơ học, bảo toàn năng lượng, xung lượng và va chạm 1D/2D.' },
  'fastmechanicdynamics:compute/oscillationsWaves': { groupKey: 'mech-waves', groupName: 'Dao động & Sóng cơ', description: 'Con lắc lò xo, con lắc đơn, tổng hợp dao động, giao thoa và sóng dừng.' },

  // fastthermodynamics
  'fastthermodynamics:compute/idealGas': { groupKey: 'thermo-gas', groupName: 'Chất khí & Khí lý tưởng', description: 'Phương trình trạng thái khí lý tưởng, đẳng quá trình và thuyết động học phân tử.' },
  'fastthermodynamics:compute/thermodynamics': { groupKey: 'thermo-cycles', groupName: 'Nguyên lý & Chu trình Nhiệt động', description: 'Nguyên lý I–II, nội năng, entropy, chu trình Carnot/Otto/Diesel và động cơ nhiệt.' },
  'fastthermodynamics:compute/calorimetry': { groupKey: 'thermo-calorimetry', groupName: 'Nhiệt lượng học & Chuyển thể', description: 'Cân bằng nhiệt, nóng chảy, hóa hơi, độ ẩm và truyền nhiệt.' },

  // fastelectromagnetics
  'fastelectromagnetics:compute/electrostatics': { groupKey: 'em-electrostatics', groupName: 'Tĩnh điện học', description: 'Điện tích điểm, lực Coulomb, điện trường, điện thế và tụ điện.' },
  'fastelectromagnetics:compute/dcCircuits': { groupKey: 'em-dc', groupName: 'Mạch điện Một chiều (DC)', description: 'Định luật Ohm, ghép điện trở, nguồn điện và công suất mạch DC.' },
  'fastelectromagnetics:compute/magnetism': { groupKey: 'em-magnetism', groupName: 'Từ trường & Lực Lorentz', description: 'Cảm ứng từ, lực từ, lực Lorentz và cảm ứng điện từ.' },
  'fastelectromagnetics:compute/acAndWaves': { groupKey: 'em-ac', groupName: 'Dòng điện Xoay chiều & Sóng ĐT', description: 'Mạch RLC nối tiếp, cộng hưởng điện, máy biến áp và sóng điện từ.' },

  // fastnuclearquantum
  'fastnuclearquantum:compute/quantum': { groupKey: 'nuc-quantum', groupName: 'Lượng tử & Nguyên tử Bohr', description: 'Quang điện, photon, mẫu nguyên tử Bohr, quang phổ và tia X.' },
  'fastnuclearquantum:compute/nuclear': { groupKey: 'nuc-nuclear', groupName: 'Cấu trúc Hạt nhân & Độ hụt khối', description: 'Cấu tạo hạt nhân, độ hụt khối và năng lượng liên kết.' },
  'fastnuclearquantum:compute/reactions': { groupKey: 'nuc-reactions', groupName: 'Phản ứng Hạt nhân & Phóng xạ', description: 'Định luật phóng xạ, chu kỳ bán rã, phân hạch và nhiệt hạch.' },
  'fastnuclearquantum:compute/predicates': { groupKey: 'nuc-reactions', groupName: 'Phản ứng Hạt nhân & Phóng xạ', description: 'Định luật phóng xạ, chu kỳ bán rã, phân hạch và nhiệt hạch.' },

  // fastgeneralchemistry
  'fastgeneralchemistry:compute/atomic': { groupKey: 'gchem-atomic', groupName: 'Nguyên tử, Tuần hoàn & Liên kết', description: 'Cấu hình electron, bảng tuần hoàn, lai hóa và liên kết hóa học.' },
  'fastgeneralchemistry:compute/bonding': { groupKey: 'gchem-atomic', groupName: 'Nguyên tử, Tuần hoàn & Liên kết', description: 'Cấu hình electron, bảng tuần hoàn, lai hóa và liên kết hóa học.' },
  'fastgeneralchemistry:compute/redox-thermo': { groupKey: 'gchem-thermo', groupName: 'Oxi hóa–Khử & Nhiệt hóa học', description: 'Cân bằng phản ứng oxi hóa–khử, enthalpy, entropy và năng lượng tự do Gibbs.' },
  'fastgeneralchemistry:compute/kinetics-equilibrium': { groupKey: 'gchem-kinetics', groupName: 'Động hóa học, Cân bằng & pH', description: 'Tốc độ phản ứng, hằng số cân bằng Kc/Kp, điện li và tính pH dung dịch.' },
  'fastgeneralchemistry:compute/electrochemistry': { groupKey: 'gchem-electrochem', groupName: 'Điện hóa học', description: 'Pin điện hóa, thế điện cực chuẩn và điện phân.' },

  // fastinorganicchemistry (5 clean groups)
  'fastinorganicchemistry:compute/halogens': { groupKey: 'ichem-halogens', groupName: 'Halogen (Nhóm VIIA)', description: 'Xu hướng nhóm VIIA, axit HX, nhận biết ion halogenua và phản ứng thế halogen.' },
  'fastinorganicchemistry:compute/nitrogenSulfur': { groupKey: 'ichem-nitrogen-sulfur', groupName: 'Nitơ, Lưu huỳnh & Môi trường', description: 'Nitơ, amoniac, tổng hợp Haber-Bosch, HNO3, H2SO4 và tác động môi trường.' },
  'fastinorganicchemistry:compute/metallurgy': { groupKey: 'ichem-metallurgy', groupName: 'Đại cương Kim loại, Dãy điện hóa & Ăn mòn', description: 'Hợp kim, mạng tinh thể, ăn mòn kim loại, điều chế, dãy điện hóa và bảo toàn e.' },
  'fastinorganicchemistry:compute/alkaliAlkalineEarth': { groupKey: 'ichem-alkali', groupName: 'Kim loại Kiềm, Kiềm thổ & Nước cứng', description: 'Nhóm IA/IIA, màu ngọn lửa, Solvay, CO2 với kiềm, nhiệt phân và nước cứng.' },
  'fastinorganicchemistry:compute/transitionComplexes': { groupKey: 'ichem-complexes', groupName: 'Kim loại Chuyển tiếp, Phức chất & Tra cứu', description: 'Kim loại chuyển tiếp d, phức chất, chuẩn độ KMnO4, độ tan và tra cứu chất.' },
  'fastinorganicchemistry:compute/dataQueries': { groupKey: 'ichem-complexes', groupName: 'Kim loại Chuyển tiếp, Phức chất & Tra cứu', description: 'Kim loại chuyển tiếp d, phức chất, chuẩn độ KMnO4, độ tan và tra cứu chất.' },

  // fastorganicchemistry (split general vs hydrocarbons so <= 15)
  'fastorganicchemistry:compute/general': { groupKey: 'ochem-general', groupName: 'Đại cương Hữu cơ, Danh pháp & Tinh chế', description: 'Công thức phân tử, đồng phân, danh pháp IUPAC và tách biệt tinh chế.' },
  'fastorganicchemistry:compute/predicates': { groupKey: 'ochem-general', groupName: 'Đại cương Hữu cơ, Danh pháp & Tinh chế', description: 'Công thức phân tử, đồng phân, danh pháp IUPAC và tách biệt tinh chế.' },
  'fastorganicchemistry:compute/hydrocarbons': { groupKey: 'ochem-hydrocarbons', groupName: 'Hiđrocacbon (Ankan, Anken, Aren)', description: 'Phản ứng thế, cộng Markovnikov, cracking, octan và dẫn xuất hiđrocacbon.' },
  'fastorganicchemistry:compute/oxygenated': { groupKey: 'ochem-oxygen', groupName: 'Ancol, Anđehit–Xeton & Axit–Este', description: 'Ancol, phenol, anđehit, xeton, axit cacboxylic, este và lipit.' },
  'fastorganicchemistry:compute/carbonyl': { groupKey: 'ochem-oxygen', groupName: 'Ancol, Anđehit–Xeton & Axit–Este', description: 'Ancol, phenol, anđehit, xeton, axit cacboxylic, este và lipit.' },
  'fastorganicchemistry:compute/esterLipid': { groupKey: 'ochem-oxygen', groupName: 'Ancol, Anđehit–Xeton & Axit–Este', description: 'Ancol, phenol, anđehit, xeton, axit cacboxylic, este và lipit.' },
  'fastorganicchemistry:compute/carbohydrates': { groupKey: 'ochem-bio', groupName: 'Cacbohiđrat, Amin–Peptit & Polime', description: 'Glucozơ, tinh bột, amin, amino axit, peptit và phản ứng trùng hợp.' },
  'fastorganicchemistry:compute/nitrogen': { groupKey: 'ochem-bio', groupName: 'Cacbohiđrat, Amin–Peptit & Polime', description: 'Glucozơ, tinh bột, amin, amino axit, peptit và phản ứng trùng hợp.' },
  'fastorganicchemistry:compute/polymers': { groupKey: 'ochem-bio', groupName: 'Cacbohiđrat, Amin–Peptit & Polime', description: 'Glucozơ, tinh bột, amin, amino axit, peptit và phản ứng trùng hợp.' },

  // fastappliedchemistry (6 clean groups matching src/compute/*.ts 1-to-1)
  'fastappliedchemistry:compute/fire': { groupKey: 'achem-fire', groupName: 'An toàn Cháy nổ', description: 'Tam giác cháy, phân loại đám cháy, chất chữa cháy và tính toán cháy nổ.' },
  'fastappliedchemistry:compute/petroleum': { groupKey: 'achem-petroleum', groupName: 'Chế biến Dầu mỏ & Nhiên liệu', description: 'Chưng cất phân đoạn, quá trình lọc hóa dầu, chỉ số octan và nhiên liệu sinh học.' },
  'fastappliedchemistry:compute/fertilizers': { groupKey: 'achem-fertilizers', groupName: 'Phân bón & Nông hóa', description: 'Độ dinh dưỡng N-P-K, phối trộn phân bón và kế hoạch bón phân cây trồng.' },
  'fastappliedchemistry:compute/mechanisms': { groupKey: 'achem-mechanisms', groupName: 'Cơ chế Phản ứng Hữu cơ', description: 'Cắt mạch liên kết, độ bền gốc/cacbocation và mô phỏng cơ chế phản ứng.' },
  'fastappliedchemistry:compute/coordination': { groupKey: 'achem-coordination', groupName: 'Phức chất (VB, CFT & Cân bằng)', description: 'Thuyết liên kết hóa trị VB, thuyết trường tinh thể CFT và hằng số bền phức chất.' },
  'fastappliedchemistry:compute/labCheminformatics': { groupKey: 'achem-lab', groupName: 'Hóa tin học & Thí nghiệm Chuẩn độ', description: 'Đồ thị chuẩn độ, phân tích thí nghiệm, đồ thị phân tử và cân bằng phương trình.' },
};

function fallbackMathTopic(libId, name) {
  if (libId === 'fastcalc') {
    if (/^(BigRatMath|classifyNumber|isInNumberSet|evaluateExact|simplifyRadical|createIntervalSet|computeIntervalOp|convertRepeatingDecimal)$/.test(name)) {
      return { groupKey: 'calc-numbers-sets', groupName: 'Số học, Căn thức & Tập khoảng', description: 'Phân số chính xác BigRat, tập số, căn thức và phép toán khoảng.' };
    }
    if (/^(createPolynomial|computePolynomial|computePolynomialOp|expandExpression|simplifyExpression|formatLatex|compileExpression|deriveParams|evaluateAst|extractVariables|parseExpression)$/.test(name)) {
      return { groupKey: 'calc-algebra', groupName: 'Biểu thức, Đa thức & AST', description: 'Rút gọn, khai triển, đa thức, LaTeX và phân tích cú pháp biểu thức.' };
    }
    if (/^(solveEquation|solveInequality|solveSystem|solveExpLogEquation|solveExpLogInequality|computeQuadraticSignCondition|computeLinearFeasibleRegion|solveLinearProgram2D|verifyInequality)$/.test(name)) {
      return { groupKey: 'calc-equations', groupName: 'Phương trình, BPT & Quy hoạch', description: 'Giải phương trình, bất phương trình, hệ phương trình và quy hoạch tuyến tính.' };
    }
    if (/^(convertAngle|computePeriod|transformTrig|solveTrigEquation)$/.test(name)) {
      return { groupKey: 'calc-trig', groupName: 'Lượng giác', description: 'Chuyển đổi góc, biến đổi lượng giác, chu kỳ và phương trình lượng giác.' };
    }
    if (/^(createConic|computeConic|createPolar|computePolarAnalysis|createImplicit|computeImplicitAnalysis|computeCoord2D|computeLineParabola)$/.test(name)) {
      return { groupKey: 'calc-conics-polar', groupName: 'Cô-nic, Tọa độ 2D & Hàm Ẩn', description: 'Đường cô-nic, tọa độ cực, hàm ẩn và tương giao đường thẳng – parabol.' };
    }
    if (/^(createParametric|createPiecewise|derivePiecewiseBranch|createPolyline|createSpline|computeCurvePath|computeCurveIntersections|computeParametricAnalysis|solveParametricCalculus|computeKinematics)$/.test(name)) {
      return { groupKey: 'calc-curves', groupName: 'Đường cong Tham số, Ghép mảnh & Spline', description: 'Đường cong tham số, hàm ghép mảnh, đường gấp khúc và nội suy Spline.' };
    }
    if (/^(computeLimit|computeContinuity|computeIntervalContinuity|verifyIntermediateValue|computeLhopitalSteps|computeSequenceLimit|computeStolzLimit|computeDerivative|deriveDerivative|computeDifferential|computeDifferentiability|computeConcavity|computeTangents|computeNormal|solveTangentLines)$/.test(name)) {
      return { groupKey: 'calc-derivatives', groupName: 'Giới hạn, Liên tục & Đạo hàm', description: 'Giới hạn, liên tục, đạo hàm cấp cao, vi phân, độ lồi và tiếp tuyến.' };
    }
    if (/^(computeAntiderivative|deriveAntiderivative|computeIntegral|computeRiemann|computeRiemannLimit|computeArea|computeArcLength|computeSurfaceArea|computeSolid|computeCrossSectionVolume|computeCentroid|createAccumulation|solveIntegralEquation|solveOde|solveOdeRk4)$/.test(name)) {
      return { groupKey: 'calc-integrals-ode', groupName: 'Nguyên hàm, Tích phân & ODE', description: 'Nguyên hàm, tích phân Riemann, diện tích, thể tích và phương trình vi phân.' };
    }
    if (/^(createSequence|computeSequenceAnalysis|computeSequenceSum|computeSequenceAsymptotic|findSequenceIndex|solveLinearFractionalSequence|transformSequence|computeProgression|checkProgression|verifyInduction)$/.test(name)) {
      return { groupKey: 'calc-sequences', groupName: 'Dãy số & Cấp số', description: 'Cấp số cộng/nhân, dãy truy hồi, giới hạn dãy số và quy nạp.' };
    }
    if (/^(computeTaylor|computeTaylorRemainder|computePowerSeries|computeFourierSeries|computeInfiniteSeries|computeInfiniteProduct|computeFiniteDifferences|computePolynomialInterpolation|computeSturmRootsCount|verifyDarbouxProperty|verifyGaussLucasTheorem|verifyMeanValueTheorem)$/.test(name)) {
      return { groupKey: 'calc-series-theorems', groupName: 'Chuỗi, Nội suy & Định lý Giải tích', description: 'Chuỗi Taylor, Fourier, tích vô hạn, nội suy và các định lý giải tích.' };
    }
    if (/^(computeSimpleInterest|computeCompoundInterest|computeAnnuity|computeLoanSchedule|computeSavingsPlan|compareFinancialPlans|computeContinuousDistribution|welfordStats|computeComplex|computeComplexLocus)$/.test(name)) {
      return { groupKey: 'calc-finance-prob', groupName: 'Tài chính, Xác suất & Số phức', description: 'Lãi đơn/kép, niên kim, phân phối liên tục, Welford và số phức.' };
    }
    return { groupKey: 'calc-functions', groupName: 'Hàm số, Cực trị & Khảo sát', description: 'Khởi tạo hàm số, tập xác định, tiệm cận, cực trị và khảo sát biến thiên.' };
  }
  if (libId === 'fastgeo') {
    if (/^(createLine3D|createPlane|createSphere|intersectPlanes|intersectLinePlane|intersectLineSphere|intersectSpherePlane|projectPointOnPlane|computeTetrahedronVolume|computeParallelepipedVolume|computeSphereSectionRadius|computeSolidMetrics|solveLinePlaneExtrema)$/.test(name)) {
      return { groupKey: 'geo-3d', groupName: 'Hình học Không gian 3D (Oxyz)', description: 'Mặt phẳng, đường thẳng 3D, hình cầu, thể tích khối đa diện và giao tuyến.' };
    }
    if (/^(solveGeo|solveOptimization|assertRelation|checkValue|evalExpr|getValue|formatGeo|isDefined|isType|getTypeOf)$/.test(name)) {
      return { groupKey: 'geo-solver-expr', groupName: 'Giải toán, Biểu thức & Kiểm định', description: 'Giải bài toán hình học, tối ưu, đánh giá biểu thức và kiểm định quan hệ.' };
    }
    if (/^(translate|rotate|reflect|homothety|invert|createSimilarityCenter|transformGeo)$/.test(name)) {
      return { groupKey: 'geo-transforms', groupName: 'Phép biến hình Hình học', description: 'Phép tịnh tiến, quay, đối xứng, vị tự, nghịch đảo và biến hình tổng quát.' };
    }
    if (/^(createArc|createArcMidpoint|createSector|createConic|computeConicFoci|computeConicAsymptotes|computeConicDirectrices|computeFocalRadii|intersectLineConic)$/.test(name)) {
      return { groupKey: 'geo-conics-arcs', groupName: 'Cung, Quạt & Đường Cô-nic', description: 'Cung tròn, hình quạt, elip, hyperbol, parabol, tiêu điểm và tiệm cận.' };
    }
    if (/^(computeTangentLength|computeTangentLines|computeTangentPoints|computeBitangents|computeParallelTangents|computeTangentCircles|isTangent)$/.test(name)) {
      return { groupKey: 'geo-tangents', groupName: 'Tiếp tuyến Đường tròn', description: 'Độ dài tiếp tuyến, tiếp tuyến từ điểm, tiếp tuyến chung và đường tròn tiếp xúc.' };
    }
    if (/^(createCircle|createCircleDiameter|createCircleFromPoints|createSpecialCircle|createSecant|createChordOfLength|computeChordLength|intersectCircles|intersectLineCircle|isConcyclic|computePower|computeRadicalAxis|computeRadicalCenter)$/.test(name)) {
      return { groupKey: 'geo-circles', groupName: 'Đường tròn, Dây cung & Phương tích', description: 'Đường tròn, dây cung, cát tuyến, giao điểm, phương tích và trục đẳng phương.' };
    }
    if (/^(createTriangle|createRealizedTriangle|solveRightTriangle|createTriangleCenter|createMedian|createAltitude|createMidsegment|createSymmedianFoot|createTriangleTouchpoint|createMiquelPoint|createOrthopole|createTheoremLine|computeTriangleSides|computeTriangleLengths)$/.test(name)) {
      return { groupKey: 'geo-triangles', groupName: 'Tam giác & Điểm/Đường Đặc biệt', description: 'Tâm tam giác, đường cao, trung tuyến, đường thẳng Euler/Simson và điểm đặc biệt.' };
    }
    if (/^(computeDistance|computePointToSegmentDistance|computeDistanceExtrema|computeSegmentRatio|computeAngle|computeTrigRatios|computeArea|computePolygonArea|computePolygonPerimeter|computeRegularPolygon|computeQuadrilateralMetrics|computeCircularSegmentArea|computeAnnulusArea|computeLocusSamples)$/.test(name)) {
      return { groupKey: 'geo-measurements', groupName: 'Đo đạc Phẳng, Đa giác & Lượng giác', description: 'Khoảng cách, góc, lượng giác, chu vi, diện tích đa giác, hình tròn và quỹ tích.' };
    }
    if (/^(createPoint|createPointCoordinates|createMidpoint|createDivideSegment|createConjugatePoint|createVector|computeDotProduct|computeCrossProduct|computeTripleProduct|fromBarycentric|toBarycentric|projectPointOnLine|isPointOnSegment)$/.test(name)) {
      return { groupKey: 'geo-points-vectors', groupName: 'Điểm, Vector & Hệ tọa độ', description: 'Điểm, trung điểm, vector, tích vô hướng/có hướng và tọa độ tỷ cự.' };
    }
    return { groupKey: 'geo-lines', groupName: 'Đường thẳng, Quan hệ & Giao điểm', description: 'Đường thẳng, song song, vuông góc, trung trực, phân giác và giao điểm.' };
  }
  if (libId === 'fastgraph') {
    if (/^(traverseGraph|dijkstra|bellmanFord|floydWarshall|solveMST|solveArborescence|computeMaxFlow|solveEuler|explainEuler|solveHamilton)$/.test(name)) {
      return { groupKey: 'graph-paths', groupName: 'Duyệt đồ thị, Đường đi, Cây khung & Luồng', description: 'Duyệt BFS/DFS, đường đi ngắn nhất, cây khung, luồng cực đại và Euler/Hamilton.' };
    }
    if (/^(colorGraph|solveBipartiteMatching|solveGeneralMatching|solveGraphCover|checkGraphIsomorphism|checkDegreeSequence|checkLandauSequence|computeGraphAlgebra)$/.test(name)) {
      return { groupKey: 'graph-structure', groupName: 'Tô màu, Cặp ghép & Kiểm định Đồ thị', description: 'Tô màu đồ thị, cặp ghép, phủ đỉnh, đẳng cấu và kiểm tra bậc đỉnh.' };
    }
    if (/^(analyzeGraph|analyzeConnectivity|analyzeDag|analyzeTree|analyzeTreeDecomposition|analyzeGraphDecomposition|analyzeGraphClass|analyzeTournament|analyzeExtremal|analyzeGraphicMatroid)$/.test(name)) {
      return { groupKey: 'graph-analyze', groupName: 'Phân tích Cấu trúc & Lớp Đồ thị', description: 'Phân tích liên thông, DAG, cây, phân rã cây, matroid đồ thị và cực trị.' };
    }
    if (/^(computeConvexHull|analyzeLatticePolygon|computeFarey|computeCyclotomic|computeDeterminant|solveGridTiling|solveTwoSat|BigRatMath)$/.test(name)) {
      return { groupKey: 'graph-discrete-geom', groupName: 'Hình học Rời rạc, 2-SAT & Đại số', description: 'Bao lồi, đa giác lưới, dãy Farey, định thức, 2-SAT, lát lưới và số học hữu tỷ.' };
    }
    return { groupKey: 'graph-core', groupName: 'Khởi tạo, Biểu diễn & Cây', description: 'Khởi tạo đồ thị, mã Prüfer, Link-Cut Tree, biến đổi và kiểm chứng đồ thị.' };
  }
  if (libId === 'faststats') {
    if (/^(createRaw|createGrouped|createFreq|createDataset|createEmptyDataset|createBivariate|createCategorical|createContingency|createSeries|createMultiSeries|isCompatible|isDatasetType|isValidDataset)$/.test(name)) {
      return { groupKey: 'stat-factories', groupName: 'Khởi tạo & Kiểm định Tập dữ liệu', description: 'Tạo RawDataset, Grouped, Freq, Bivariate, Series, bảng chéo và kiểm định dữ liệu.' };
    }
    if (/^(filterDataset|sortDataset|sliceDataset|trimDataset|mergeDatasets|rebinDataset|expandToRaw|extractSlice|transformDataset|getMeta|setMeta|evalMathExpr)$/.test(name)) {
      return { groupKey: 'stat-data', groupName: 'Biến đổi & Lọc Dữ liệu Mẫu', description: 'Lọc, sắp xếp, cắt, gộp, chia khoảng, chuyển đổi và quản lý metadata.' };
    }
    if (/^(statCorrelation|statCovariance|statRegression|statChiSquare|statHypothesisTest|statInference|statGrowth|statOutliers)$/.test(name)) {
      return { groupKey: 'stat-infer', groupName: 'Tương quan, Hồi quy & Kiểm định', description: 'Hồi quy tuyến tính, tương quan, kiểm định Chi-bình phương, ngoại lai và tăng trưởng.' };
    }
    if (/^(statProb|statClassicalProb|statEmpiricalProb|statConditionalProb|statCombinatorics|statProbabilityTree|statProbBound|statBinAt)$/.test(name)) {
      return { groupKey: 'stat-prob', groupName: 'Xác suất & Tổ hợp', description: 'Xác suất cổ điển, thực nghiệm, có điều kiện, tổ hợp và cây xác suất.' };
    }
    if (/^(createDistribution|createRV|convolveRV|statContinuousDist|statExpected|statJointRV|statMarkovChain|statMonteCarlo|statStochastic)$/.test(name)) {
      return { groupKey: 'stat-rv-sim', groupName: 'Biến ngẫu nhiên, Phân phối & Mô phỏng', description: 'Biến ngẫu nhiên rời rạc/liên tục, kỳ vọng, xích Markov và mô phỏng Monte Carlo.' };
    }
    return { groupKey: 'stat-descriptive', groupName: 'Thống kê Mô tả & Phân vị', description: 'Trung bình, trung vị, mốt, phương sai, độ lệch chuẩn, IQR, MAD và phân vị.' };
  }
  // Entity-name fallback for Physics & Chemistry factories/helpers
  if (libId === 'fastappliedchemistry') {
    if (/CombustibleFuel|Fire/.test(name)) return MODULE_TOPIC_LABELS['fastappliedchemistry:compute/fire'];
    if (/CrudeOil|Petroleum|Fuel/.test(name)) return MODULE_TOPIC_LABELS['fastappliedchemistry:compute/petroleum'];
    if (/OrganicSubstrate/.test(name)) return MODULE_TOPIC_LABELS['fastappliedchemistry:compute/mechanisms'];
    if (/CoordinationComplex/.test(name)) return MODULE_TOPIC_LABELS['fastappliedchemistry:compute/coordination'];
    return MODULE_TOPIC_LABELS['fastappliedchemistry:compute/labCheminformatics'];
  }
  if (libId === 'fastelectromagnetics') {
    if (/AcGenerator|LcOscillator|EmWave|Transformer|RlcCircuit/.test(name)) return MODULE_TOPIC_LABELS['fastelectromagnetics:compute/acAndWaves'];
    if (/Capacitor|PointCharge|ElectricDipole|ChargedParticle/.test(name)) return MODULE_TOPIC_LABELS['fastelectromagnetics:compute/electrostatics'];
    if (/Resistor|VoltageSource/.test(name)) return MODULE_TOPIC_LABELS['fastelectromagnetics:compute/dcCircuits'];
    if (/CoilLoop|CurrentWire|MagneticField/.test(name)) return MODULE_TOPIC_LABELS['fastelectromagnetics:compute/magnetism'];
  }
  if (libId === 'fastgeneralchemistry') {
    if (/Element|Molecule|parseChemicalFormula/.test(name)) return MODULE_TOPIC_LABELS['fastgeneralchemistry:compute/atomic'];
    if (/ChemicalEquation|ReactionThermodynamics/.test(name)) return MODULE_TOPIC_LABELS['fastgeneralchemistry:compute/redox-thermo'];
    if (/AqueousSolution/.test(name)) return MODULE_TOPIC_LABELS['fastgeneralchemistry:compute/kinetics-equilibrium'];
    if (/Electrochemical|Electrolytic/.test(name)) return MODULE_TOPIC_LABELS['fastgeneralchemistry:compute/electrochemistry'];
  }
  if (libId === 'fastinorganicchemistry') {
    if (/InorganicSubstance/.test(name)) return MODULE_TOPIC_LABELS['fastinorganicchemistry:compute/transitionComplexes'];
  }
  if (libId === 'fastmechanicdynamics') {
    if (/^(createHarmonicOscillator|createMechanicalWave|createSpring)$/.test(name)) return MODULE_TOPIC_LABELS['fastmechanicdynamics:compute/oscillationsWaves'];
    if (/^(createRigidBody)$/.test(name)) return MODULE_TOPIC_LABELS['fastmechanicdynamics:compute/rigidBody'];
    if (/^(createForceVector)$/.test(name)) return MODULE_TOPIC_LABELS['fastmechanicdynamics:compute/vectors'];
    if (/^(createBody|createInclinedPlane|createMechanicalSystem)$/.test(name)) return MODULE_TOPIC_LABELS['fastmechanicdynamics:compute/dynamics'];
  }
  if (libId === 'fastnuclearquantum') {
    if (/Spectral|VisibleColor/.test(name)) return MODULE_TOPIC_LABELS['fastnuclearquantum:compute/quantum'];
  }
  if (libId === 'fastorganicchemistry') {
    if (/IrSpectrum|MsSpectrum|CuOH2|Biuret|Iodoform|Tollens/.test(name)) {
      return { groupKey: 'ochem-spectra-tests', groupName: 'Phổ IR/MS & Thuốc thử Nhận biết', description: 'Phân tích phổ hồng ngoại IR, khối phổ MS và phản ứng thuốc thử nhận biết.' };
    }
    if (/Polymer/.test(name)) return MODULE_TOPIC_LABELS['fastorganicchemistry:compute/polymers'];
    if (/FunctionalGroup|OrganicFormula|ReactionScheme|DegreeOfUnsaturation|Purification/.test(name)) return MODULE_TOPIC_LABELS['fastorganicchemistry:compute/general'];
  }
  if (libId === 'fastthermodynamics') {
    if (/ThermalBody/.test(name)) return MODULE_TOPIC_LABELS['fastthermodynamics:compute/calorimetry'];
    if (/^(createThermoProcess|solveThermoProcess|computeInternalEnergy|computeMolarHeats|computeEntropyChange|isAdiabatic|isIsothermal)$/.test(name)) {
      return { groupKey: 'thermo-processes', groupName: 'Nguyên lý I–II & Quá trình Nhiệt động', description: 'Nội năng, nhiệt dung mol, entropy và các đẳng quá trình nhiệt động lực học.' };
    }
    if (/Cycle|HeatEngine|Refrigerator/.test(name)) {
      return { groupKey: 'thermo-cycles', groupName: 'Chu trình & Động cơ Nhiệt', description: 'Chu trình Carnot, Otto, Diesel, động cơ nhiệt và máy lạnh.' };
    }
    if (/isValidGasState/.test(name)) return MODULE_TOPIC_LABELS['fastthermodynamics:compute/idealGas'];
  }
  return null;
}

function classifyApiOptionC({
  libId,
  name,
  kind,
  subpath,
  outputContract,
  sourceModuleIndex,
  entityClusterIndex,
  capLookup,
  itemId,
  taxonomyKey,
}) {
  const sub = subpath.toLowerCase();

  // Tầng 1: Ranh giới Cứng (Type-Level & Subpath Truth)
  if (
    sub.endsWith('/types') ||
    kind === 'type' ||
    (/^[A-Z][A-Za-z0-9]+$/.test(name) &&
      TYPE_NAME_RX.test(name) &&
      !/^(BigRatMath|FastGeoContext|FastCalcContext|FastGraphContext|FastStatContext|FastStatsContext)$/.test(name))
  ) {
    return {
      pillar: 'sdk',
      groupKey: 'sdk-types',
      groupName: 'Hợp đồng Kiểu TypeScript',
      description: 'Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.',
    };
  }

  if (
    sub.endsWith('/themes') ||
    THEME_PRESETS_SET.has(name) ||
    THEME_SCOPE_SET.has(name) ||
    THEME_COLOR_WCAG_SET.has(name) ||
    /^(isWcagAA|isThemeId|listThemes)$/.test(name)
  ) {
    return {
      pillar: 'sdk',
      groupKey: 'sdk-themes',
      groupName: 'Theme & Màu sắc WCAG',
      description: '12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.',
    };
  }

  if (
    sub.endsWith('/errors') ||
    /^(Fast[A-Za-z]+Error|createError|isFast[A-Za-z]+Error|isFast[A-Za-z]+ErrorCode|ERROR_CODES|[A-Z_]+_ERROR_CODES|TEX_CODE_TO_ERROR|assertPayload|isPayload|validate|debugDump|rebuildCache|reportDiagnostic)$/.test(
      name
    )
  ) {
    return {
      pillar: 'sdk',
      groupKey: 'sdk-errors',
      groupName: 'Lỗi, Kiểm định & Chẩn đoán',
      description: 'Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.',
    };
  }

  if (
    CANONICAL_CONFIG_SET.has(name) ||
    /^(DEFAULT_META|EPSILON|BP_PER_INCH|PT_PER_INCH|PGF_DEFAULT_LINE_WIDTH_PT|RESERVED_KEYWORDS|THERMO_CONSTANTS|PHYSICS_CONSTANTS|PHYSICAL_CONSTANTS|CHEMISTRY_CONSTANTS|ORGANIC_CONSTANTS|ACID_BASE_CONSTANTS|BOND_ENERGIES|WATER_MATERIAL|BOHR_ORBIT_NAMES|ELEMENT_SYMBOLS|METAL_WORK_FUNCTIONS|FLAME_TEST_COLORS|HALOGEN_DATA|INORGANIC_SUBSTANCES|METALS_DATABASE|SOLUBILITY_MATRIX|STANDARD_ENTHALPIES|STANDARD_POTENTIALS|STANDARD_ELECTRODE_POTENTIALS|TRANSITION_METALS_3D|MAX_AST_DEPTH|MAX_EXPRESSION_LENGTH|resetGlobalSetup|.*_PRESETS|resolveEntityId|DisjointSet|MinHeap|MinstdPrng)$/.test(
      name
    )
  ) {
    return {
      pillar: 'sdk',
      groupKey: 'sdk-config',
      groupName: 'Ngữ cảnh, Hằng số & Cấu hình',
      description: 'Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.',
    };
  }

  if (/^(convertUnit|convertEnergy|convertPressure|convertVolume|convertLength|convertMass|convertTime|convertActivity|celsiusToKelvin|kelvinToCelsius)$/.test(name)) {
    return {
      pillar: 'compute',
      groupKey: 'compute-units',
      groupName: 'Quy đổi Đơn vị & Thang đo',
      description: 'Chuyển đổi đơn vị đo lường vật lý, hóa học và thang nhiệt độ.',
    };
  }

  if (/^(build.*Scene|buildLegend|createFigure|createSceneBuilder|createProjector3D|axesLayer|legendLayer|chartLayer|curveLayer)$/.test(name) || /Layer$/.test(name)) {
    return {
      pillar: 'graphics',
      groupKey: 'graphics-scenes',
      groupName: 'Dựng hình theo Đối tượng (Scenes & Layers)',
      description: 'Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.',
    };
  }

  if (
    outputContract?.kind === 'svg' ||
    outputContract?.kind === 'canvas' ||
    outputContract?.kind === 'scene-ir' ||
    taxonomyKey === 'graphics-scene' ||
    sub.endsWith('/svg') ||
    sub.endsWith('/canvas') ||
    sub.endsWith('/ir') ||
    /^(SvgDriver|CanvasDriver|renderSvg|renderCanvas|renderLegend|mountSvg|fitViewport|toViewportPoint|niceTicks|hitTestScene|getSceneLatexLabels|buildScene)$/.test(
      name
    )
  ) {
    return {
      pillar: 'graphics',
      groupKey: 'graphics-drivers',
      groupName: 'Engine Render (SVG, Canvas & Viewport)',
      description: 'Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.',
    };
  }

  if (
    outputContract?.kind === 'table' ||
    sub.endsWith('/serialization') ||
    sub.endsWith('/table') ||
    sub.endsWith('/exam') ||
    /^(createDataTable|toCsv|toMarkdownTable|toTable|format.*Table|formatNumber|formatMathValue|formatSymbolicSteps|formatProp|renderDegreeTable|renderMatrix|renderProofBox|renderTraceTable|buildTrueFalseItems|encodeJson|decodeJson|export.*|serialize|deserialize|buildVariationModel|buildSignTable|buildPiecewiseTable)$/.test(
      name
    )
  ) {
    return {
      pillar: 'graphics',
      groupKey: 'graphics-tables-io',
      groupName: 'Bảng biểu, Đề thi & Tuần tự hóa',
      description: 'Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.',
    };
  }

  if (libId === 'fastthermodynamics') {
    if (name === 'isValidGasState') {
      return { pillar: 'compute', ...MODULE_TOPIC_LABELS['fastthermodynamics:compute/idealGas'] };
    }
    if (/^(createThermoProcess|solveThermoProcess|computeInternalEnergy|computeMolarHeats|computeEntropyChange|isAdiabatic|isIsothermal)$/.test(name)) {
      return { pillar: 'compute', groupKey: 'thermo-processes', groupName: 'Nguyên lý I–II & Quá trình Nhiệt động', description: 'Nội năng, nhiệt dung mol, entropy và các đẳng quá trình nhiệt động lực học.' };
    }
    if (/^(createThermoCycle|createCarnotCycle|createOttoCycle|createDieselCycle|solveThermoCycle|solveCarnotCycle|solveHeatEngine|solveRefrigerator|isCycleClosed)$/.test(name)) {
      return { pillar: 'compute', groupKey: 'thermo-cycles', groupName: 'Chu trình & Động cơ Nhiệt', description: 'Chu trình Carnot, Otto, Diesel, động cơ nhiệt và máy lạnh.' };
    }
  }

  if (libId === 'fastorganicchemistry' && /IrSpectrum|MsSpectrum|CuOH2|Biuret|Iodoform|Tollens/.test(name)) {
    return { pillar: 'compute', groupKey: 'ochem-spectra-tests', groupName: 'Phổ IR/MS & Thuốc thử Nhận biết', description: 'Phân tích phổ hồng ngoại IR, khối phổ MS và phản ứng thuốc thử nhận biết.' };
  }

  if (libId === 'fastcalc') {
    const m = fallbackMathTopic('fastcalc', name);
    if (m) return { pillar: 'compute', ...m };
  }

  if (libId === 'fastnuclearquantum') {
    if (/^(createPhoton|createPhotocell|computePhotoelectricEffect|computePhotocurrent|canTriggerPhotoelectric|computeDeBroglie|computeHeisenbergUncertainty|computeElectronMotionInFields)$/.test(name)) {
      return { pillar: 'compute', groupKey: 'nuc-photoelectric', groupName: 'Quang điện, Photon & Sóng–Hạt', description: 'Hiệu ứng quang điện, tế bào quang điện, photon, bước sóng De Broglie và hệ thức Heisenberg.' };
    }
    if (/^(createAtomBohr|computeBohrState|computeSpectralSeries|computeSpectralTransition|computeMaxSpectralLines|computeXRaySpectrum|classifySpectralRegion|wavelengthToVisibleColor)$/.test(name)) {
      return { pillar: 'compute', groupKey: 'nuc-bohr-spectra', groupName: 'Nguyên tử Bohr, Quang phổ & Tia X', description: 'Quỹ đạo dừng Bohr, dãy quang phổ vạch, phổ tia X và vùng bước sóng.' };
    }
    if (name === 'isNucleusMoreStable') {
      return { pillar: 'compute', ...MODULE_TOPIC_LABELS['fastnuclearquantum:compute/nuclear'] };
    }
  }

  if (libId === 'fastinorganicchemistry') {
    if (name === 'getFlameColor') {
      return { pillar: 'compute', ...MODULE_TOPIC_LABELS['fastinorganicchemistry:compute/alkaliAlkalineEarth'] };
    }
    if (name === 'compareReducingPower' || name === 'predictRedoxSpontaneity') {
      return { pillar: 'compute', ...MODULE_TOPIC_LABELS['fastinorganicchemistry:compute/metallurgy'] };
    }
  }

  // Tầng 2: Source-Module Driven
  const modKey = sourceModuleIndex?.symbolToModule?.get(name);
  if (modKey) {
    const modTopic = MODULE_TOPIC_LABELS[`${libId}:${modKey}`];
    if (modTopic) return { pillar: 'compute', ...modTopic };
  }

  // Tầng 3: Entity Type-Graph Clustering
  const entModKey = entityClusterIndex?.symbolToEntityModule?.get(name);
  if (entModKey) {
    const entTopic = MODULE_TOPIC_LABELS[`${libId}:${entModKey}`];
    if (entTopic) return { pillar: 'compute', ...entTopic };
  }

  // Tầng 4: JSDoc @atlasGroup, capabilities/<pkg>.mjs, and math domain fallback
  const jsdocTitle = sourceModuleIndex?.jsdocGroupMap?.get(name);
  if (jsdocTitle) {
    return {
      pillar: 'compute',
      groupKey: `jsdoc-${slugify(jsdocTitle)}`,
      groupName: jsdocTitle,
      description: `Nhóm chuyên đề "${jsdocTitle}" (tự động từ @atlasGroup).`,
    };
  }

  if (!['fastgeo', 'fastcalc', 'faststats', 'fastgraph', 'fastelectromagnetics', 'fastgeneralchemistry'].includes(libId)) {
    const capTopic = capLookup?.get(itemId);
    if (capTopic) {
      return { pillar: 'compute', ...capTopic };
    }
  }

  const mathTopic = fallbackMathTopic(libId, name);
  if (mathTopic) {
    return { pillar: 'compute', ...mathTopic };
  }

  return {
    pillar: 'compute',
    groupKey: 'compute-general',
    groupName: 'Tính toán & Tiện ích Khác',
    description: 'Các hàm tính toán, chuyển đổi đơn vị và tiện ích chuyên môn.',
  };
}

const CONSUMER_HINTS = {
  'scene-ir': 'Truyền SceneIR vào renderSvg()/renderCanvas() của cùng package.',
  svg: 'Chuỗi <svg> hoàn chỉnh; nhúng trực tiếp hoặc ghi ra tệp.',
  canvas: 'Canvas 2D được vẽ lên target truyền vào; giá trị trả về là CanvasRenderSummary.',
  table: 'Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown.',
  theme: 'Đặc tả theme; dùng id trong RenderOptions.themeId hoặc toThemeCssVars().',
  error: 'Bắt lỗi theo trường code của package.',
  boolean: 'Giá trị đúng/sai dùng trực tiếp trong điều kiện.',
  'type-only': 'Hợp đồng kiểu TypeScript, không tồn tại ở runtime.',
};

function outputKindOf(name, declared, groupKey) {
  if (declared.kind === 'type') return 'type-only';
  if (name === 'renderSvg' || name === 'SvgDriver') return 'svg';
  if (name === 'renderCanvas' || name === 'CanvasDriver') return 'canvas';
  const { types, requiredKeys } = declared.shape;
  const only = (t) => types.length === 1 && types[0] === t;
  if (requiredKeys.includes('schemaVersion') && requiredKeys.includes('layers')) return 'scene-ir';
  if (/Error$/.test(name) && declared.kind === 'class') return 'error';
  if (only('boolean')) return 'boolean';
  if (only('undefined') || only('never')) return 'void';
  if (only('string')) return 'string';
  if (only('number') || only('bigint')) return 'number';
  if (only('function')) return 'function';
  if (/\bThemeSpec\b/.test(declared.typeName)) return 'theme';
  if (/Table(Data|Result|Model)?\b/.test(declared.typeName) && types.includes('object')) return 'table';
  if (/MathValue|BigRat\b/.test(declared.typeName)) return 'math-value';
  if (types.includes('object') && (groupKey === 'data-create' || groupKey === 'data-transform')) return 'entity';
  if (types.includes('object') && (groupKey === 'compute-metrics' || groupKey === 'compute-algorithms')) return 'metrics';
  return 'json';
}

function buildOutputContract(name, declared, groupKey) {
  if (/(?<!['"\w])unknown(?!['"\w])/.test(declared.typeName)) {
    throw new Error(`${name}: declaration trả 'unknown' (${declared.source}); khai báo kiểu cụ thể trong package.`);
  }
  const kind = outputKindOf(name, declared, groupKey);
  return {
    kind,
    typeName: declared.typeName,
    fields: declared.fields,
    ...(declared.shape ? { runtime: declared.shape } : {}),
    consumerHint: CONSUMER_HINTS[kind] ?? 'Giá trị trả về đúng kiểu khai báo của package.',
  };
}

function buildSignature(name, declared, importSpecifier) {
  if (declared.kind !== 'function' && declared.kind !== 'class') {
    return declared.kind === 'const' ? `const ${name}: ${declared.typeName}` : `import type { ${name} } from '${importSpecifier}';`;
  }
  const params = declared.parameters
    .map((p) => `${p.name}${p.required ? '' : '?'}: ${p.type}`)
    .join(', ');
  return declared.kind === 'class' ? `new ${name}(${params})` : `${name}(${params}): ${declared.typeName}`;
}

const PREVIEW_CAPTIONS = {
  svg: 'Kết quả ví dụ: chuỗi SVG (tab SVG).',
  'scene-ir': 'Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package.',
  canvas: 'Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu.',
  table: 'Kết quả ví dụ: bảng dữ liệu (tab Bảng biểu).',
};
const VISUAL_PROMISE_RX = /svg|canvas|sceneir|hình vẽ|minh họa|trực quan|xem tab/i;

function buildExampleCaption(contract, preview, override) {
  const written = override?.exampleCaption ?? override?.expectedOutput;
  const visual = preview === 'svg' || preview === 'scene-ir' || preview === 'canvas';
  if (written && (visual || !VISUAL_PROMISE_RX.test(written))) return written;
  return PREVIEW_CAPTIONS[preview] ?? `Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ${contract.typeName}.`;
}

const exampleFailures = [];
async function detectPreview(libId, name, code) {
  try {
    const { result } = await runExample(code);
    return previewOfResult(result).kind;
  } catch (error) {
    exampleFailures.push(`${libId}/${name}: ${error.message}`);
    return 'data';
  }
}

/** Đường dẫn mà MWE thật sự import API mục tiêu. */
function importedFrom(code, packageName, name) {
  return transformImports(code).imports.find((i) => i.imported === name && i.spec.split('/')[0] === packageName)?.spec;
}

function importSourceOf(packageName, subpath) {
  return subpath === packageName ? 'package' : `/${subpath.slice(packageName.length + 1)}`;
}

function extractSymbolsFromDts(dtsPath, kindMap, visited = new Set(), depth = 0) {
  if (!fs.existsSync(dtsPath) || visited.has(dtsPath) || depth > 3) return [];
  visited.add(dtsPath);
  const dts = fs.readFileSync(dtsPath, 'utf8');
  const syms = new Map();

  for (const m of dts.matchAll(
    /^export\s+(?:declare\s+)?(function|class|const|let|type|interface|enum)\s+([A-Za-z0-9_$]+)/gm
  )) {
    const rawKind = m[1];
    const name = m[2];
    const kind =
      kindMap.get(name) ??
      (rawKind === 'class'
        ? 'class'
        : rawKind === 'function'
          ? 'function'
          : rawKind === 'type' || rawKind === 'interface'
            ? 'type'
            : 'const');
    syms.set(name, kind);
  }
  for (const m of dts.matchAll(/^export\s*\{([^}]+)\}/gm)) {
    for (const item of m[1].split(',')) {
      const cleaned = item.trim();
      if (!cleaned) continue;
      const isType = /^type\s+/.test(cleaned);
      const parts = cleaned.replace(/^type\s+/, '').split(/\s+as\s+/);
      const name = (parts[1] ?? parts[0])?.trim();
      if (name && !syms.has(name)) {
        syms.set(name, kindMap.get(name) ?? (isType ? 'type' : 'function'));
      }
    }
  }
  // Follow `export * from './rel.js';` recursively so barrel .d.ts files never hide symbols
  const baseDir = path.dirname(dtsPath);
  for (const m of dts.matchAll(/^export\s+\*\s+from\s+['"]([^'"]+)['"]/gm)) {
    const spec = m[1];
    if (!spec.startsWith('.')) continue;
    const raw = path.resolve(baseDir, spec.replace(/\.js$/, ''));
    const targetDts = fs.existsSync(`${raw}.d.ts`)
      ? `${raw}.d.ts`
      : fs.existsSync(path.join(raw, 'index.d.ts'))
        ? path.join(raw, 'index.d.ts')
        : null;
    if (targetDts) {
      for (const child of extractSymbolsFromDts(targetDts, kindMap, visited, depth + 1)) {
        if (!syms.has(child.name)) syms.set(child.name, child.kind);
      }
    }
  }
  return [...syms.entries()].map(([name, kind]) => ({ name, kind }));
}

function collectInternalFiles(internalDir, prefix = '') {
  if (!fs.existsSync(internalDir)) return [];
  const out = [];
  for (const e of fs.readdirSync(internalDir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      out.push(...collectInternalFiles(path.join(internalDir, e.name), `${prefix}${e.name}/`));
    } else if (/\.(ts|js|mjs)$/.test(e.name)) {
      out.push(`${prefix}${e.name}`);
    }
  }
  return out.sort();
}

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Catalog lớn hơn ngưỡng được chia thành nhiều chunk để mỗi chunk nằm trong ngân sách bundle. */
const SPLIT_ABOVE = 440 * 1024;
const PART_LIMIT = 300 * 1024;
const emittedParts = new Set();

function emitCatalog(meta, library) {
  const header = "import type { JsLibrary } from '../../types/atlas';";
  const declaration = (value) => `export const ${meta.exportName}: JsLibrary = ${JSON.stringify(value, null, 2)};`;
  if (Buffer.byteLength(JSON.stringify(library)) <= SPLIT_ABOVE) {
    emit(`${meta.id}.ts`, `${header}\n\n${declaration(library)}\n`);
    return;
  }

  const parts = [{}];
  let size = 0;
  const skeleton = {
    ...library,
    majorGroups: library.majorGroups.map((major) => ({
      ...major,
      groups: major.groups.map((group) => {
        for (const item of group.items) {
          const bytes = Buffer.byteLength(JSON.stringify(item));
          if (size + bytes > PART_LIMIT && size > 0) {
            parts.push({});
            size = 0;
          }
          (parts[parts.length - 1][group.id] ??= []).push(item);
          size += bytes;
        }
        return { ...group, items: [] };
      }),
    })),
  };

  const names = parts.map((_, index) => `${meta.id}-part${index + 1}`);
  parts.forEach((part, index) => {
    emittedParts.add(`${names[index]}.ts`);
    emit(
      `${names[index]}.ts`,
      `// Sinh tự động bởi scripts/sync-js-libraries.mjs — không sửa tay.\nimport type { JsApiItem } from '../../types/atlas';\n\nexport const items: Record<string, JsApiItem[]> = ${JSON.stringify(part, null, 2)};\n`
    );
  });
  const imports = names.map((name, index) => `import { items as part${index + 1} } from './${name}.ts';`).join('\n');
  const spread = names.map((_, index) => `...(part${index + 1}[group.id] ?? [])`).join(', ');
  emit(
    `${meta.id}.ts`,
    `${header}\n${imports}\n\n${declaration(skeleton)}\n\nfor (const group of ${meta.exportName}.majorGroups.flatMap((major) => major.groups)) {\n  group.items.push(${spread});\n}\n`
  );
}

const manifestEntries = [];
function emit(fileName, content) {
  const outputPath = path.join(outDir, fileName);
  if (!checkMode) fs.writeFileSync(outputPath, content, 'utf8');
  else if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, 'utf8') !== content) {
    generatedFileMismatches.push(`${fileName} is stale; run npm run atlas:sync`);
  }
}

for (const meta of LIB_META) {
  const pkgDir = path.join(workspaceRoot, meta.dir);
  const pkgJson = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));
  const mwes = MWE_MAP[meta.id] ?? {};
  const guideOrder = readGuide006Order(meta.id);
  const apiSurfacePath = path.join(pkgDir, 'docs', 'reference', 'api-surface.json');
  const apiSurface = fs.existsSync(apiSurfacePath)
    ? JSON.parse(fs.readFileSync(apiSurfacePath, 'utf8'))
    : null;

  const subpathEntries = Object.entries(pkgJson.exports ?? {});
  // Put ./themes and ./errors first so shared re-exports (e.g. fastgraph/canvas) don't steal them;
  // when fastgeo shares one types file across subpaths, put '.' first.
  subpathEntries.sort(([a, va], [b, vb]) => {
    const ta = typeof va === 'object' ? va.types : '';
    const tb = typeof vb === 'object' ? vb.types : '';
    const sameTypes = ta && tb && ta === tb;
    if (sameTypes) {
      if (a === '.') return -1;
      if (b === '.') return 1;
    } else {
      if (a === './themes' && b !== './themes') return -1;
      if (b === './themes' && a !== './themes') return 1;
      if (a === './errors' && b !== './errors') return -1;
      if (b === './errors' && a !== './errors') return 1;
      if (a === '.' && b === './core') return -1;
      if (b === '.' && a === './core') return 1;
      if (a === '.') return 1;
      if (b === '.') return -1;
    }
    return a.localeCompare(b);
  });

  const seenSymbols = new Set();
  const dynamicBuckets = {
    compute: new Map(),
    graphics: new Map(),
    sdk: new Map(),
  };
  const capLookup = new Map();
  for (const topic of CAPABILITIES_MAP[meta.id]?.supported ?? []) {
    for (const apiId of topic.apiIds ?? []) {
      if (!capLookup.has(apiId)) {
        capLookup.set(apiId, {
          groupKey: `cap-${topic.id}`,
          groupName: topic.title,
          description: topic.summary,
        });
      }
    }
  }
  const addToDynamicBucket = (classification, apiItem) => {
    const pillarMap = dynamicBuckets[classification.pillar];
    let bucket = pillarMap.get(classification.groupKey);
    if (!bucket) {
      bucket = {
        id: `${meta.id}-${classification.groupKey}`,
        name: classification.groupName,
        description: classification.description,
        items: [],
      };
      pillarMap.set(classification.groupKey, bucket);
    }
    bucket.items.push(apiItem);
  };
  const dtsSearchDir = fs.existsSync(path.join(pkgDir, 'dist'))
    ? path.join(pkgDir, 'dist')
    : path.join(pkgDir, 'src', 'types');
  const kindMap = buildDtsKindMap(dtsSearchDir);
  const schemaIndex = buildDtsSchemaIndex(dtsSearchDir);
  const declarations = readPackageDeclarations(pkgDir);
  const sourceModuleIndex = buildSourceModuleIndex(pkgDir);
  const entityClusterIndex = buildEntityClusterIndex(schemaIndex, sourceModuleIndex);

  // Pre-collect all subpaths per symbol so First-Subpath-Wins never drops root/alias exports
  const symbolSubpathsMap = new Map();
  const subpathSymbolBatches = [];
  for (const [subpath, val] of subpathEntries) {
    const fullSubpath = subpath === '.' ? pkgJson.name : `${pkgJson.name}/${subpath.slice(2)}`;
    let rawSymbols = [];

    if (apiSurface?.subpaths?.[subpath]?.symbols) {
      const savedKinds = apiSurface.subpaths[subpath].symbolKinds ?? {};
      rawSymbols = apiSurface.subpaths[subpath].symbols.map((name) => ({
        name,
        kind: savedKinds[name] ?? kindMap.get(name) ?? (/^[A-Z]/.test(name) ? 'type' : 'function'),
      }));
    } else {
      const typesRel = typeof val === 'object' ? val.types : null;
      if (typesRel) {
        rawSymbols = extractSymbolsFromDts(path.join(pkgDir, typesRel), kindMap);
      }
    }

    for (const sym of rawSymbols) {
      const list = symbolSubpathsMap.get(sym.name);
      if (!list) symbolSubpathsMap.set(sym.name, [fullSubpath]);
      else if (!list.includes(fullSubpath)) list.push(fullSubpath);
    }
    subpathSymbolBatches.push({ subpath, fullSubpath, rawSymbols });
  }

  for (const { subpath, fullSubpath, rawSymbols } of subpathSymbolBatches) {

    for (const sym of rawSymbols) {
      if (seenSymbols.has(sym.name)) continue;
      seenSymbols.add(sym.name);

      const override = mwes[sym.name];
      const legacyGroupKey = classifyApiSymbol(sym.name, sym.kind, fullSubpath);
      const itemId = `${meta.id}-${slugify(sym.name)}`;

      const declared = declarations.get(subpath)?.get(sym.name);
      if (!declared) throw new Error(`${meta.id}: ${sym.name} không có declaration ở subpath ${subpath}`);

      const example =
        override?.exampleCode ??
        generateRealMwe({
          libId: meta.id,
          pkgName: pkgJson.name,
          name: sym.name,
          kind: sym.kind,
          subpath: fullSubpath,
          groupKey: legacyGroupKey,
        });
      if (!example && declared.kind !== 'type') {
        exampleFailures.push(`${meta.id}/${sym.name}: thiếu MWE (${declared.kind}) [${fullSubpath}]`);
      }
      const exampleCode = example ?? `import type { ${sym.name} } from '${fullSubpath}';`;

      const outputContract = buildOutputContract(sym.name, declared, legacyGroupKey);

      const exportSubpaths = [...(symbolSubpathsMap.get(sym.name) ?? [fullSubpath])].sort((a, b) =>
        a === pkgJson.name ? -1 : b === pkgJson.name ? 1 : a.localeCompare(b)
      );
      const canonicalSubpath = exportSubpaths[0] ?? fullSubpath;

      const classification = classifyApiOptionC({
        libId: meta.id,
        name: sym.name,
        kind: sym.kind,
        subpath: canonicalSubpath,
        outputContract,
        sourceModuleIndex,
        entityClusterIndex,
        capLookup,
        itemId,
        taxonomyKey: legacyGroupKey,
      });
      const groupId = `${meta.id}-${classification.groupKey}`;

      const exampleOutput =
        declared.kind === 'type' || !example ? undefined : await detectPreview(meta.id, sym.name, exampleCode);
      const exampleCaption =
        declared.kind === 'type'
          ? 'Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime.'
          : buildExampleCaption(outputContract, exampleOutput, override);

      const scenarios = Array.isArray(override?.scenarios) && override.scenarios.length > 0
        ? override.scenarios
        : undefined;

      const semanticIdentity = buildSemanticIdentity(
        meta.id,
        sym.name,
        sym.kind,
        classification.groupKey,
        outputContract
      );
      addToDynamicBucket(classification, {
        id: itemId,
        groupId,
        name: sym.name,
        title: override?.title ?? `${sym.name} (${canonicalSubpath})`,
        kind: sym.kind,
        subpath: canonicalSubpath,
        exportSubpaths,
        importSource: importSourceOf(pkgJson.name, importedFrom(exampleCode, pkgJson.name, sym.name) ?? canonicalSubpath),
        semanticIdentity,
        summary:
          override?.summary ??
          `Biểu tượng ${sym.kind} thuộc nhóm ${classification.groupName}, export từ "${canonicalSubpath}".`,
        definition:
          override?.definition ??
          `Thuộc hợp đồng công khai (${canonicalSubpath}) của ${pkgJson.name} v${pkgJson.version}.`,
        modules: exportSubpaths.map((sp) => ({ name: sp, purpose: `Subpath export ${sp}` })),
        relatedApis: [],
        syntax: {
          signature: buildSignature(sym.name, declared, canonicalSubpath),
          parameters: declared.parameters.map((p) => ({
            ...p,
            description: override?.parameters?.find((o) => o.name === p.name)?.description ?? '',
          })),
          ...(declared.kind === 'type' ? {} : { returnType: outputContract.typeName }),
        },
        outputContract,
        exampleCode,
        ...(exampleOutput ? { exampleOutput } : {}),
        exampleCaption,
        ...(scenarios ? { scenarios } : {}),
      });
    }
  }

  // Extract public methods on Context classes (FastGeoContext, FastCalcContext, FastGraphContext, FastStatContext)
  const contextMethods = [];
  const figureMethods = [];
  const rootMod = await import(pathToFileURL(path.join(pkgDir, 'dist/index.js')).href);
  if (typeof rootMod.createContext === 'function') {
    const ctx = rootMod.createContext();
    for (const m of Object.getOwnPropertyNames(Object.getPrototypeOf(ctx))) {
      if (m !== 'constructor' && !m.startsWith('_')) {
        contextMethods.push(m);
      }
    }
  }

  // Context instance methods (`ctx.*`) are documented via `Fast*Context` / `createContext` rather than cluttering Group 1 sidebar entries.

  // Registry chỉ được chứa export public thật.
  const unknownMwes = Object.keys(mwes).filter((name) => !seenSymbols.has(name));
  if (unknownMwes.length) {
    throw new Error(`${meta.id}: MWE registry trỏ tới symbol không export: ${unknownMwes.join(', ')}`);
  }

  const computeGroups = orderComputeGroups(
    meta.id,
    [...dynamicBuckets.compute.values()].filter((group) => group.items.length > 0),
    guideOrder,
  );

  const graphicsGroups = GUIDE_006_GRAPHICS_GROUP_ORDER.map((k) => dynamicBuckets.graphics.get(k))
    .filter((g) => g && g.items.length > 0)
    .map((g) => ({ ...g, items: [...g.items] }));

  const sdkGroups = GUIDE_006_SDK_GROUP_ORDER.map((k) => dynamicBuckets.sdk.get(k))
    .filter((g) => g && g.items.length > 0)
    .map((g) => ({ ...g, items: [...g.items] }));

  const actualMajorOrder = ['compute', 'graphics', 'sdk'].filter((kind) =>
    kind === 'compute' ? computeGroups.length > 0 : kind === 'graphics' ? graphicsGroups.length > 0 : sdkGroups.length > 0,
  );
  if (actualMajorOrder.join(',') !== GUIDE_006_PUBLIC_MAJOR_ORDER.filter((kind) => actualMajorOrder.includes(kind)).join(',')) {
    throw new Error(`${meta.id}: generated public major groups differ from guide-006`);
  }

  const publicMajorGroups = [
    {
      id: `${meta.id}-compute`,
      scope: 'public',
      pillarKind: 'compute',
      name: '1. Tính toán & Mô hình (Compute)',
      description: 'Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.',
      groups: computeGroups,
    },
    {
      id: `${meta.id}-graphics`,
      scope: 'public',
      pillarKind: 'graphics',
      name: '2. Đồ họa, Bảng biểu & Xuất dữ liệu',
      description: 'Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.',
      groups: graphicsGroups,
    },
    {
      id: `${meta.id}-sdk`,
      scope: 'public',
      pillarKind: 'sdk',
      name: '3. Hạ tầng SDK & Hợp đồng Kiểu',
      description: 'Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.',
      groups: sdkGroups,
    },
  ].filter((mg) => mg.groups.length > 0);

  const internalFiles = collectInternalFiles(path.join(pkgDir, 'src', 'internal'));
  const internalGroupId = `${meta.id}-internal-modules`;
  const internalItems = internalFiles.map((fileRel) => ({
    id: `${meta.id}-internal-${slugify(fileRel)}`,
    groupId: internalGroupId,
    name: `internal/${fileRel}`,
    title: `Module nội bộ ${fileRel}`,
    kind: 'const',
    subpath: 'src/internal',
    summary: `Module nội bộ tại src/internal/${fileRel} (không thuộc public exports).`,
    definition: `Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của ${pkgJson.name}.`,
    modules: [{ name: `src/internal/${fileRel}`, purpose: 'Tầng nội bộ (Internal)' }],
    relatedApis: [],
    syntax: {
      signature: `// Internal module: src/internal/${fileRel} (not publicly exported)`,
      parameters: [],
    },
    exampleCode: `// Module nội bộ: src/internal/${fileRel}`,
  }));

  const allPublicItems = publicMajorGroups.flatMap((mg) => mg.groups.flatMap((g) => g.items));
  const computeItems = computeGroups.flatMap((g) => g.items);
  const examples = LIBRARY_EXAMPLES_MAP[meta.id] ?? [];
  const stats = {
    computeCount: computeItems.length,
    sceneBuilderCount: allPublicItems.filter(
      (it) => it.outputContract?.kind === 'scene-ir' || it.outputContract?.kind === 'svg'
    ).length,
    typeCount: allPublicItems.filter((it) => it.kind === 'type').length,
    internalCount: internalItems.length,
    visualExampleCount: allPublicItems.filter((it) => ['svg', 'scene-ir', 'canvas'].includes(it.exampleOutput)).length,
    handwrittenMweCount: allPublicItems.filter((it) => Boolean(mwes[it.name])).length,
    exampleCount: examples.length,
  };

  // Miller Guardrail & Naming Linter
  const millerWarnings = computeGroups.filter((g) => g.items.length > 15);
  const ambiguousNames = computeItems
    .filter((it) => it.name.length <= 2 || /^(num|calc|solve|compute|format|s|p)$/i.test(it.name))
    .map((it) => it.name);

  const libraryObj = {
    id: meta.id,
    name: meta.displayName,
    packageName: pkgJson.name,
    version: pkgJson.version,
    description: meta.description,
    stats,
    capabilities: CAPABILITIES_MAP[meta.id],
    examples,
    majorGroups: [
      ...publicMajorGroups,
      {
        id: `${meta.id}-internal`,
        scope: 'internal',
        pillarKind: 'internal',
        name: 'Lõi Nội bộ (Internal)',
        description: 'Các module nội bộ trong src/internal/ không export ra ngoài.',
        groups: internalItems.length
          ? [
              {
                id: internalGroupId,
                name: '1. Modules trong src/internal/',
                description: 'Danh sách module lõi nội bộ.',
                items: internalItems,
              },
            ]
          : [],
      },
    ],
  };

  manifestEntries.push({
    id: meta.id,
    name: meta.displayName,
    packageName: pkgJson.name,
    version: pkgJson.version,
    description: meta.description,
    runtimeApiCount: allPublicItems.filter((it) => it.kind !== 'type').length,
    typeCount: stats.typeCount,
    internalCount: stats.internalCount,
  });

  emitCatalog(meta, libraryObj);
  const distSummary = computeGroups.map((g) => `${g.name.split(' ')[0]}:${g.items.length}`).join(' | ');
  const warnSuffix =
    (millerWarnings.length ? ` [MILLER>15: ${millerWarnings.map((g) => `${g.name}(${g.items.length})`).join(', ')}]` : '') +
    (ambiguousNames.length ? ` [NAMING: ${ambiguousNames.join(', ')}]` : '');
  console.log(
    `Synced ${meta.id}.ts -> Compute[${computeGroups.length} nhóm: ${distSummary}] | Graphics[${graphicsGroups.reduce((a, g) => a + g.items.length, 0)}] | SDK[${sdkGroups.reduce((a, g) => a + g.items.length, 0)}] + internal:${internalItems.length}${warnSuffix}`
  );
}

emit(
  'manifest.ts',
  `// Sinh tự động bởi scripts/sync-js-libraries.mjs — không sửa tay.
export interface LibraryManifestEntry {
  id: string;
  name: string;
  packageName: string;
  version: string;
  description: string;
  runtimeApiCount: number;
  typeCount: number;
  internalCount: number;
}

export const LIBRARY_MANIFEST: readonly LibraryManifestEntry[] = ${JSON.stringify(manifestEntries, null, 2)};
`
);

for (const fileName of fs.readdirSync(outDir)) {
  if (!/-part\d+\.ts$/.test(fileName) || emittedParts.has(fileName)) continue;
  if (checkMode) generatedFileMismatches.push(`${fileName} is no longer generated; run npm run atlas:sync`);
  else fs.rmSync(path.join(outDir, fileName));
}

if (exampleFailures.length > 0) {
  console.error(`\n${exampleFailures.length} MWE không chạy được:`);
  for (const failure of exampleFailures) console.error(`  - ${failure}`);
  process.exitCode = 1;
}

if (generatedFileMismatches.length > 0) {
  console.error(`\nJSAtlas library sync check failed (${generatedFileMismatches.length} stale file(s)):`);
  for (const mismatch of generatedFileMismatches) console.error(`  - ${mismatch}`);
  process.exit(1);
}
if (checkMode) console.log(`\n[PASS] JSAtlas generated group and item ordering matches guide-006 for all ${LIB_META.length} packages.`);
