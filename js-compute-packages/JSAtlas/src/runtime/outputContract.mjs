// Validator runtime dùng chung cho sandbox worker và verify-examples.
// Chỉ nhận SceneIR v1 chuẩn tắc (design-003); không đoán hình dạng.

export const SCENE_KEYS = [
  'kind',
  'schemaVersion',
  'packageId',
  'width',
  'height',
  'themeId',
  'viewport',
  'layers',
  'title',
  'metadata',
];

export const CANVAS_SUMMARY_KEYS = ['width', 'height', 'drawCalls', 'layersRendered'];

export class ContractError extends Error {
  constructor(code, field, message) {
    super(`[${code}] ${field}: ${message}`);
    this.name = 'ContractError';
    this.code = code;
    this.field = field;
  }
}

const isRecord = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isFiniteNumber = (v) => typeof v === 'number' && Number.isFinite(v);

/** Giá trị có tự nhận là scene không (để buộc nó phải hợp lệ, kể cả shape cũ). */
export function claimsToBeScene(value) {
  if (!isRecord(value)) return false;
  return (
    value.kind === 'scene-ir' ||
    value.kind === 'scene' ||
    value.kind === 'SceneIR' ||
    Array.isArray(value.layers)
  );
}

export function assertSceneIr(scene, expectedPackageId, path = 'scene') {
  const bad = (field, message, code = 'INVALID_SCENE') => {
    throw new ContractError(code, `${path}${field}`, message);
  };
  if (!isRecord(scene)) bad('', 'không phải object');
  if (scene.kind !== 'scene-ir') bad('.kind', `phải là 'scene-ir', nhận ${JSON.stringify(scene.kind)}`);
  if (scene.schemaVersion !== 1) {
    bad('.schemaVersion', `phải là 1, nhận ${JSON.stringify(scene.schemaVersion)}`, 'SCHEMA_VERSION_UNSUPPORTED');
  }
  for (const key of SCENE_KEYS) if (!(key in scene)) bad(`.${key}`, 'thiếu trường');
  for (const key of Object.keys(scene)) if (!SCENE_KEYS.includes(key)) bad(`.${key}`, 'trường thừa');
  if (expectedPackageId && scene.packageId !== expectedPackageId) {
    bad('.packageId', `'${String(scene.packageId)}' khác package '${expectedPackageId}'`, 'PACKAGE_ID_MISMATCH');
  }
  for (const key of ['width', 'height']) {
    if (!isFiniteNumber(scene[key]) || scene[key] <= 0) bad(`.${key}`, 'phải là số dương hữu hạn');
  }
  if (typeof scene.themeId !== 'string' || !scene.themeId) bad('.themeId', 'phải là chuỗi khác rỗng');
  if (!isRecord(scene.viewport)) bad('.viewport', 'không phải object');
  if (!Array.isArray(scene.layers)) bad('.layers', 'không phải mảng');
  scene.layers.forEach((layer, i) => {
    if (!isRecord(layer)) bad(`.layers[${i}]`, 'không phải object');
    if (typeof layer.id !== 'string') bad(`.layers[${i}].id`, 'thiếu');
    if (typeof layer.kind !== 'string') bad(`.layers[${i}].kind`, 'thiếu');
    if (typeof layer.visible !== 'boolean') bad(`.layers[${i}].visible`, 'thiếu');
  });
  if (scene.title !== null && typeof scene.title !== 'string') bad('.title', 'phải là string | null');
  if (!isRecord(scene.metadata)) bad('.metadata', 'không phải object');
}

export function isSvgString(value) {
  return typeof value === 'string' && value.trimStart().startsWith('<svg');
}

export function assertSvgDocument(value, path = 'svg') {
  const bad = (message) => {
    throw new ContractError('INVALID_SVG', path, message);
  };
  if (!isSvgString(value)) bad('không phải tài liệu <svg>');
  const trimmed = value.trim();
  const open = trimmed.slice(0, trimmed.indexOf('>') + 1);
  if (!trimmed.endsWith('</svg>')) bad('thiếu thẻ đóng </svg>');
  for (const attr of ['xmlns', 'width', 'height', 'viewBox']) {
    if (!new RegExp(`\\s${attr}=`).test(open)) bad(`thiếu thuộc tính ${attr}`);
  }
  if (/\b(NaN|undefined)\b/.test(open)) bad('kích thước không hợp lệ');
  if (trimmed.includes('data-layer="entities"')) bad('renderer rơi vào fallback data-layer="entities"');
}

export function isCanvasSummary(value) {
  return (
    isRecord(value) &&
    Object.keys(value).length === CANVAS_SUMMARY_KEYS.length &&
    CANVAS_SUMMARY_KEYS.every((key) => isFiniteNumber(value[key]))
  );
}

export function assertCanvasSummary(value, path = 'canvas') {
  if (!isCanvasSummary(value)) {
    throw new ContractError('INVALID_CANVAS_SUMMARY', path, `phải đúng ${CANVAS_SUMMARY_KEYS.join(', ')}`);
  }
}

export function runtimeTypeOf(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  if (value && typeof value.then === 'function') return 'promise';
  return typeof value;
}

/** So giá trị runtime với hình dạng suy từ kiểu khai báo. */
export function assertShape(value, shape, path = 'result') {
  if (!shape || shape.types.includes('any')) return;
  const actual = runtimeTypeOf(value);
  // Instance của class / hàm có thuộc tính vẫn thỏa kiểu object cấu trúc.
  const accepted =
    shape.types.includes(actual) ||
    (shape.types.includes('object') && (actual === 'function' || actual === 'array'));
  if (!accepted) {
    throw new ContractError('TYPE_MISMATCH', path, `khai báo ${shape.types.join(' | ')}, runtime ${actual}`);
  }
  if (actual === 'object' && shape.types.includes('object')) {
    for (const key of shape.requiredKeys) {
      if (!(key in value)) throw new ContractError('MISSING_FIELD', `${path}.${key}`, 'thiếu trường bắt buộc');
    }
  }
}

/** Phần nhìn thấy được trong giá trị snippet trả về. */
export function previewOfResult(result) {
  if (isSvgString(result)) return { kind: 'svg', svg: result };
  if (claimsToBeScene(result)) return { kind: 'scene-ir', scene: result };
  if (isCanvasSummary(result)) return { kind: 'canvas', summary: result };
  if (result && typeof result === 'object') {
    if (isCanvasSummary(result.summary)) return { kind: 'canvas', summary: result.summary, scene: result.scene };
    if (typeof result.svg === 'string') return { kind: 'svg', svg: result.svg, scene: result.scene };
    if (claimsToBeScene(result.scene)) return { kind: 'scene-ir', scene: result.scene };
    if (typeof result.table === 'string' || typeof result.markdown === 'string') return { kind: 'table' };
  }
  if (typeof result === 'string' && /^\s*\|.*\|\s*\n\s*\|[\s:|-]+\|/.test(result)) return { kind: 'table' };
  return { kind: 'data' };
}
