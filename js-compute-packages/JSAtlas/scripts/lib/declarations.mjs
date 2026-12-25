// Nguồn sự thật duy nhất cho kiểu public: declaration (.d.ts) của từng subpath export,
// đọc bằng TypeScript checker. Không giải được kiểu → ném lỗi kèm symbol + vị trí nguồn.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const FORMAT_FLAGS =
  ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.WriteArrayAsGenericType * 0;

function position(decl) {
  if (!decl) return '<không có declaration>';
  const file = decl.getSourceFile();
  const { line } = file.getLineAndCharacterOfPosition(decl.getStart());
  return `${file.fileName}:${line + 1}`;
}

/** Trả về Map<subpath, Map<exportName, DeclaredSymbol>> cho một package. */
export function readPackageDeclarations(pkgDir) {
  const pkgJson = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));
  const entries = Object.entries(pkgJson.exports ?? {})
    .map(([subpath, val]) => [subpath, typeof val === 'object' ? val.types : null])
    .filter(([, types]) => types)
    .map(([subpath, types]) => [subpath, path.join(pkgDir, types)]);
  for (const [subpath, file] of entries) {
    if (!fs.existsSync(file)) {
      throw new Error(`${pkgJson.name} ${subpath}: thiếu declaration ${file}; chạy npm run build:all trước.`);
    }
  }
  const program = ts.createProgram(
    entries.map(([, file]) => file),
    {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.NodeNext,
      moduleResolution: ts.ModuleResolutionKind.NodeNext,
      lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'],
      strict: true,
      types: [],
      noEmit: true,
    }
  );
  const checker = program.getTypeChecker();
  const result = new Map();

  for (const [subpath, file] of entries) {
    const source = program.getSourceFile(file);
    const moduleSymbol = source && checker.getSymbolAtLocation(source);
    if (!moduleSymbol) throw new Error(`${pkgJson.name} ${subpath}: không đọc được module ${file}`);
    const symbols = new Map();
    for (const exported of checker.getExportsOfModule(moduleSymbol)) {
      const name = exported.getName();
      const target = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
      symbols.set(name, {
        ...describeSymbol(checker, exported, `${pkgJson.name} ${subpath} ${name}`),
        source: position(target.valueDeclaration ?? target.declarations?.[0]),
      });
    }
    result.set(subpath, symbols);
  }
  return result;
}

function describeSymbol(checker, exported, label) {
  const symbol =
    exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
  const decl = symbol.valueDeclaration ?? symbol.declarations?.[0];
  if (!decl) throw new Error(`${label}: không tìm thấy declaration`);

  const typeOnlyExport = exported.declarations?.some(
    (d) => ts.isExportSpecifier(d) && (d.isTypeOnly || d.parent.parent.isTypeOnly)
  );
  const isValue = Boolean(symbol.flags & ts.SymbolFlags.Value) && !typeOnlyExport;
  const text = (type) => checker.typeToString(type, undefined, FORMAT_FLAGS).replace(/\s+/g, ' ');
  const fail = (what) => {
    throw new Error(`${label}: không giải được ${what} (${position(decl)})`);
  };
  const assertResolved = (type, what) => {
    // `any` do lỗi phân giải có intrinsicName 'error'.
    if (type.intrinsicName === 'error') fail(what);
    return type;
  };

  if (!isValue) {
    const type = assertResolved(checker.getDeclaredTypeOfSymbol(symbol), 'kiểu khai báo');
    return {
      kind: 'type',
      typeName: exported.getName(),
      parameters: [],
      fields: fieldsOf(checker, type, decl, text),
      shape: null,
    };
  }

  const valueType = assertResolved(checker.getTypeOfSymbolAtLocation(symbol, decl), 'kiểu giá trị');

  if (symbol.flags & ts.SymbolFlags.Class) {
    const instance = assertResolved(checker.getDeclaredTypeOfSymbol(symbol), 'kiểu instance');
    return {
      kind: 'class',
      typeName: exported.getName(),
      parameters: parametersOf(checker, valueType.getConstructSignatures()[0], decl, text),
      fields: fieldsOf(checker, instance, decl, text),
      shape: shapeOf(checker, instance),
    };
  }

  const signatures = valueType.getCallSignatures();
  if (signatures.length > 0) {
    const returns = signatures.map((s) => assertResolved(s.getReturnType(), 'kiểu trả về'));
    const names = [...new Set(returns.map(text))];
    return {
      kind: 'function',
      typeName: names.join(' | '),
      parameters: parametersOf(checker, signatures[0], decl, text),
      fields: fieldsOf(checker, returns[0], decl, text),
      shape: mergeShapes(returns.map((t) => shapeOf(checker, t))),
    };
  }

  return {
    kind: 'const',
    typeName: text(valueType),
    parameters: [],
    fields: fieldsOf(checker, valueType, decl, text),
    shape: shapeOf(checker, valueType),
  };
}

function parametersOf(checker, signature, decl, text) {
  if (!signature) return [];
  return signature.getParameters().map((param) => {
    const pd = param.valueDeclaration;
    const type = checker.getTypeOfSymbolAtLocation(param, pd ?? decl);
    return {
      name: param.getName(),
      type: pd?.type ? pd.type.getText().replace(/\s+/g, ' ') : text(type),
      required: !(pd && (pd.questionToken || pd.initializer || pd.dotDotDotToken)),
    };
  });
}

function isPlainObjectType(checker, type) {
  return (
    Boolean(type.flags & (ts.TypeFlags.Object | ts.TypeFlags.Intersection)) &&
    !checker.isArrayType(type) &&
    !checker.isTupleType(type) &&
    type.getCallSignatures().length === 0
  );
}

function fieldsOf(checker, type, decl, text) {
  if (!isPlainObjectType(checker, type)) return [];
  return checker
    .getPropertiesOfType(type)
    .filter((p) => !p.getName().startsWith('#') && !p.getName().startsWith('__'))
    .filter((p) => !(p.declarations?.[0] && ts.getCombinedModifierFlags(p.declarations[0]) & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)))
    .filter((p) => !p.declarations?.[0]?.getSourceFile().fileName.includes('/typescript/lib/'))
    .slice(0, 14)
    .map((p) => ({
      name: p.getName(),
      type: text(checker.getTypeOfSymbolAtLocation(p, p.valueDeclaration ?? decl)),
      ...(p.flags & ts.SymbolFlags.Optional ? { optional: true } : {}),
    }));
}

/**
 * Hình dạng kiểm tra được ở runtime, suy từ kiểu khai báo:
 * { types: ['string'|'number'|...|'any'], requiredKeys: [] }
 */
function shapeOf(checker, type, depth = 0) {
  if (depth > 4) return { types: ['any'], requiredKeys: [] };
  const flags = type.flags;
  const one = (t) => ({ types: [t], requiredKeys: [] });
  if (flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)) return one('any');
  if (flags & ts.TypeFlags.Never) return one('never');
  if (flags & (ts.TypeFlags.Void | ts.TypeFlags.Undefined)) return one('undefined');
  if (flags & ts.TypeFlags.Null) return one('null');
  if (flags & ts.TypeFlags.StringLike) return one('string');
  if (flags & ts.TypeFlags.NumberLike) return one('number');
  if (flags & ts.TypeFlags.BigIntLike) return one('bigint');
  if (flags & ts.TypeFlags.BooleanLike) return one('boolean');
  if (flags & ts.TypeFlags.ESSymbolLike) return one('symbol');
  if (type.isUnion()) return mergeShapes(type.types.map((t) => shapeOf(checker, t, depth + 1)));
  if (flags & ts.TypeFlags.TypeParameter) {
    const constraint = checker.getBaseConstraintOfType(type);
    return constraint ? shapeOf(checker, constraint, depth + 1) : one('any');
  }
  if (flags & (ts.TypeFlags.Index | ts.TypeFlags.IndexedAccess | ts.TypeFlags.Conditional | ts.TypeFlags.Substitution)) {
    return one('any');
  }
  if (checker.isArrayType(type) || checker.isTupleType(type)) return one('array');
  const symbolName = type.getSymbol()?.getName();
  if (symbolName === 'Promise') return one('promise');
  if (type.getCallSignatures().length > 0 && type.getProperties().length === 0) return one('function');
  if (type.getCallSignatures().length > 0) return one('function');
  if (flags & ts.TypeFlags.NonPrimitive) return one('object');
  if (symbolName === 'Map' || symbolName === 'ReadonlyMap' || symbolName === 'Set' || symbolName === 'ReadonlySet') {
    return one('object');
  }
  const requiredKeys = checker
    .getPropertiesOfType(type)
    .filter((p) => !(p.flags & ts.SymbolFlags.Optional))
    .filter((p) => !(p.flags & ts.SymbolFlags.Method))
    .filter((p) => !p.getName().startsWith('#') && !p.getName().startsWith('__'))
    .filter((p) => !(p.declarations?.[0] && ts.getCombinedModifierFlags(p.declarations[0]) & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)))
    .filter((p) => !p.declarations?.[0]?.getSourceFile().fileName.includes('/typescript/lib/'))
    .map((p) => p.getName());
  return { types: ['object'], requiredKeys };
}

function mergeShapes(shapes) {
  const types = [...new Set(shapes.flatMap((s) => s.types))].sort();
  const objectShapes = shapes.filter((s) => s.types.includes('object'));
  // Union object: chỉ bắt buộc những key có ở mọi nhánh.
  const requiredKeys = objectShapes.length
    ? objectShapes.map((s) => s.requiredKeys).reduce((a, b) => a.filter((k) => b.includes(k)))
    : [];
  return { types, requiredKeys };
}
