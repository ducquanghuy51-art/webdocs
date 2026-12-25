// Kiểm chứng một mục catalog: khai báo ↔ output contract ↔ import path ↔ MWE chạy thật.
import fs from 'node:fs';
import path from 'node:path';
import { ContractError } from '../../src/runtime/outputContract.mjs';
import { transformImports, verifyExample } from './run-example.mjs';

/** Mã lỗi thuộc về phần nhìn thấy được (SVG/SceneIR/Canvas). */
const VISUAL_CODES = new Set([
  'NO_VISUAL_OUTPUT',
  'CANVAS_NO_DRAW',
  'INVALID_SCENE',
  'INVALID_SVG',
  'INVALID_CANVAS_SUMMARY',
  'SCHEMA_VERSION_UNSUPPORTED',
  'PACKAGE_ID_MISMATCH',
  'EXAMPLE_OUTPUT_MISMATCH',
]);
const EXECUTION_CODES = new Set(['TARGET_ONLY_THREW', 'MISSING_MWE']);

/** Đọc catalog đã sinh (`export const X: JsLibrary = {...};`). */
const literal = (source) => {
  const start = source.indexOf('= {') + 2;
  return JSON.parse(source.slice(start, source.indexOf('\n};', start) + 2));
};

/** Đọc catalog đã sinh, ghép lại các phần nếu catalog được chia chunk. */
export function readCatalog(file) {
  const source = fs.readFileSync(file, 'utf8');
  const library = literal(source);
  for (const [, name] of source.matchAll(/from '\.\/([\w-]+-part\d+)\.ts'/g)) {
    const part = literal(fs.readFileSync(path.join(path.dirname(file), `${name}.ts`), 'utf8'));
    for (const group of library.majorGroups.flatMap((major) => major.groups)) group.items.push(...(part[group.id] ?? []));
  }
  return library;
}

export function publicItems(library) {
  return library.majorGroups
    .flatMap((major) => major.groups.flatMap((group) => group.items))
    .filter((item) => !item.subpath.startsWith('src/'));
}

export function loadCatalog(catalogDir, id) {
  return readCatalog(path.join(catalogDir, `${id}.ts`));
}

export function categoryOf(error) {
  if (!(error instanceof ContractError)) return 'execution';
  if (VISUAL_CODES.has(error.code)) return 'visual';
  if (EXECUTION_CODES.has(error.code)) return 'execution';
  return 'contract';
}

const exportKey = (packageName, subpath) =>
  subpath === packageName ? '.' : `./${subpath.slice(packageName.length + 1)}`;

/** Kiểm tra tĩnh: kiểu khai báo, nhãn import và đường import trong snippet. */
export function assertDeclared(item, packageId, declarations) {
  const fail = (code, field, message) => {
    throw new ContractError(code, `${packageId}/${item.name}.${field}`, message);
  };
  const declared = declarations.get(exportKey(packageId, item.subpath))?.get(item.name);
  if (!declared) fail('UNDECLARED', 'subpath', `${item.subpath} không export ${item.name}`);
  const contract = item.outputContract;
  if (!contract) fail('MISSING_CONTRACT', 'outputContract', 'thiếu');
  if (contract.kind === 'unknown' || contract.typeName === 'unknown') {
    fail('UNKNOWN_TYPE', 'outputContract', 'kiểu unknown');
  }
  if (contract.typeName !== declared.typeName) {
    fail('TYPE_NAME_MISMATCH', 'outputContract.typeName', `catalog '${contract.typeName}', declaration '${declared.typeName}'`);
  }
  if (JSON.stringify(contract.runtime ?? null) !== JSON.stringify(declared.shape ?? null)) {
    fail('CONTRACT_STALE', 'outputContract.runtime', 'khác hình dạng suy từ declaration');
  }
  return declared;
}

/** Nhãn import của mục phải đúng đường dẫn mà snippet thật sự dùng. */
export function importBadge(packageId, spec) {
  return spec === packageId ? 'package' : `/${spec.slice(packageId.length + 1)}`;
}

function assertImportPath(code, item, packageId) {
  const fail = (errorCode, message) => {
    throw new ContractError(errorCode, `${packageId}/${item.name}.importSource`, message);
  };
  const imported = transformImports(code).imports.find(
    (entry) => entry.imported === item.name && entry.spec.split('/')[0] === packageId
  );
  if (!imported) return; // verifyExample báo TARGET_NOT_IMPORTED
  if (!item.exportSubpaths.includes(imported.spec)) {
    fail('IMPORT_PATH_MISMATCH', `'${imported.spec}' không export ${item.name}`);
  }
  if (item.importSource !== importBadge(packageId, imported.spec)) {
    fail('IMPORT_SOURCE_MISMATCH', `nhãn '${item.importSource}' nhưng snippet import từ '${imported.spec}'`);
  }
}

/** Chạy một snippet (MWE chính hoặc scenario) của một API runtime. */
export async function checkSnippet(code, item, packageId, declared) {
  assertImportPath(code, item, packageId);
  return verifyExample(code, {
    packageId,
    name: item.name,
    symbolKind: declared.kind,
    contract: item.outputContract,
  });
}

/** Kiểm tra trọn một mục catalog; trả về danh sách lỗi (rỗng = đạt). */
export async function checkItem(item, packageId, declarations) {
  const failures = [];
  const record = (label, error) => failures.push({ label, category: categoryOf(error), message: error.message });
  let declared;
  try {
    declared = assertDeclared(item, packageId, declarations);
  } catch (error) {
    record(item.name, error);
    return failures;
  }
  if (declared.kind === 'type') return failures;
  try {
    const { preview } = await checkSnippet(item.exampleCode, item, packageId, declared);
    if (item.exampleOutput !== preview) {
      throw new ContractError('EXAMPLE_OUTPUT_MISMATCH', item.name, `catalog '${item.exampleOutput}', runtime '${preview}'`);
    }
  } catch (error) {
    record(item.name, error);
  }
  for (const scenario of item.scenarios ?? []) {
    try {
      await checkSnippet(scenario.code, item, packageId, declared);
    } catch (error) {
      record(`${item.name}#${scenario.id}`, error);
    }
  }
  return failures;
}
