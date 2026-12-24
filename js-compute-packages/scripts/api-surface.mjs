import ts from 'typescript';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const workspace = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
const checkMode = process.argv.includes('--check');
const requestedProject = process.argv.find((arg) => arg.startsWith('--package='))?.slice('--package='.length);

function resolveExportTypes(value) {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return undefined;
  return value.types ?? value.import ?? value.default;
}

function getKind(symbol, declarations) {
  const flags = symbol.flags;
  if (flags & ts.SymbolFlags.Class) return 'class';
  if (flags & ts.SymbolFlags.Function) return 'function';
  if (flags & ts.SymbolFlags.Enum) return 'enum';
  if (flags & ts.SymbolFlags.Namespace) return 'namespace';
  if (flags & ts.SymbolFlags.TypeAlias) return 'type';
  if (flags & ts.SymbolFlags.Interface) return 'type';
  if (flags & ts.SymbolFlags.Value) {
    const declaration = declarations.find((item) => item.kind === ts.SyntaxKind.VariableDeclaration);
    return declaration?.parent?.flags & ts.NodeFlags.Const ? 'const' : 'value';
  }
  if (declarations.some((item) => item.kind === ts.SyntaxKind.TypeAliasDeclaration || item.kind === ts.SyntaxKind.InterfaceDeclaration)) {
    return 'type';
  }
  return 'unknown';
}

/** TypeScript ghi đường dẫn tuyệt đối trong import("…"); manifest phải giống nhau trên mọi máy. */
function portable(text) {
  return text.replaceAll(`import("${root.replaceAll(path.sep, '/')}/`, 'import("');
}

function declarationDetails(checker, target, exportName) {
  const declarations = target.getDeclarations() ?? [];
  const kind = getKind(target, declarations);
  const signatures = [];
  const sourceFiles = new Set();

  for (const declaration of declarations) {
    sourceFiles.add(path.relative(root, declaration.getSourceFile().fileName).replaceAll(path.sep, '/'));
    const hasCallSignature = ts.isFunctionLike(declaration) ||
      ts.isCallSignatureDeclaration(declaration) ||
      ts.isConstructSignatureDeclaration(declaration);
    const callable = hasCallSignature ? checker.getSignatureFromDeclaration(declaration) : undefined;
    if (callable) {
      signatures.push({
        signature: portable(checker.signatureToString(callable, declaration, ts.TypeFormatFlags.NoTruncation)),
        returnType: portable(checker.typeToString(
          checker.getReturnTypeOfSignature(callable),
          declaration,
          ts.TypeFormatFlags.NoTruncation,
        )),
      });
    }
  }

  if (signatures.length === 0) {
    const declaration = declarations[0];
    if (declaration && kind !== 'type') {
      const type = checker.getTypeOfSymbolAtLocation(target, declaration);
      signatures.push({ signature: portable(checker.typeToString(type, declaration, ts.TypeFormatFlags.NoTruncation)) });
    } else if (declaration) {
      const type = checker.getDeclaredTypeOfSymbol(target);
      signatures.push({ signature: portable(checker.typeToString(type, declaration, ts.TypeFormatFlags.NoTruncation)) });
    }
  }

  if (kind === 'unknown') throw new Error(`Cannot classify public export ${exportName}`);
  return {
    kind,
    declarations: signatures,
    sourceFiles: [...sourceFiles].sort(),
  };
}

function buildManifest(packageDir) {
  const packageJson = JSON.parse(readFileSync(path.join(packageDir, 'package.json'), 'utf8'));
  const exports = Object.entries(packageJson.exports ?? {});
  if (exports.length === 0) throw new Error(`${packageJson.name}: package.json has no exports map`);

  const entrypoints = exports.map(([subpath, value]) => {
    const declaration = resolveExportTypes(value);
    if (!declaration) throw new Error(`${packageJson.name} ${subpath}: no declaration entry`);
    const file = path.resolve(packageDir, declaration);
    if (!existsSync(file)) throw new Error(`${packageJson.name} ${subpath}: missing declaration ${declaration}`);
    return { subpath, file };
  });

  const program = ts.createProgram(entrypoints.map((entry) => entry.file), {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
  });
  const checker = program.getTypeChecker();
  const diagnostics = ts.getPreEmitDiagnostics(program);
  const errors = diagnostics.filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error);
  if (errors.length > 0) {
    const detail = errors.slice(0, 8).map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n')).join('; ');
    throw new Error(`${packageJson.name}: declaration program has ${errors.length} TypeScript error(s): ${detail}`);
  }

  const subpaths = {};
  let totalRuntimeSymbols = 0;
  const runtimeNames = new Set();
  for (const { subpath, file } of entrypoints) {
    const source = program.getSourceFile(file);
    const moduleSymbol = source && checker.getSymbolAtLocation(source);
    if (!moduleSymbol) throw new Error(`${packageJson.name} ${subpath}: cannot read declaration module symbol`);

    const records = checker.getExportsOfModule(moduleSymbol).map((exported) => {
      const target = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
      const name = exported.getName();
      const details = declarationDetails(checker, target, name);
      if (details.kind !== 'type') runtimeNames.add(name);
      return [name, details];
    });

    const symbolKinds = Object.fromEntries(records.map(([name, details]) => [name, details.kind]));
    const signatures = Object.fromEntries(records.map(([name, details]) => [name, details.declarations]));
    subpaths[subpath] = {
      declaration: path.relative(packageDir, file).replaceAll(path.sep, '/'),
      symbols: records.map(([name]) => name),
      symbolKinds,
      signatures,
    };
    totalRuntimeSymbols += records.filter(([, details]) => details.kind !== 'type').length;
  }

  return {
    schemaVersion: '3.0',
    package: packageJson.name,
    packageId: packageJson.name,
    version: packageJson.version,
    generatedFrom: 'package.json exports + TypeScript declaration entrypoints',
    totalRuntimeSymbols,
    uniqueRuntimeSymbols: runtimeNames.size,
    contractReferences: {
      scene: 'design-003',
      graphicsSubpaths: ['./ir', './svg', './canvas'],
      schemaVersion: 1,
    },
    subpaths,
  };
}

const failures = [];
for (const project of workspace.workspaces.filter((name) => !requestedProject || name === requestedProject)) {
  const packageDir = path.join(root, project);
  try {
    const manifest = `${JSON.stringify(buildManifest(packageDir), null, 2)}\n`;
    const outputDir = path.join(packageDir, 'docs', 'reference');
    const output = path.join(outputDir, 'api-surface.json');
    if (checkMode) {
      if (!existsSync(output) || readFileSync(output, 'utf8') !== manifest) {
        failures.push(`${project}: api-surface.json missing or stale (run npm run api:sync)`);
      } else {
        console.log(`[PASS] ${project}: ${JSON.parse(manifest).subpaths && Object.keys(JSON.parse(manifest).subpaths).length} subpaths, ${JSON.parse(manifest).uniqueRuntimeSymbols} unique runtime exports`);
      }
    } else {
      mkdirSync(outputDir, { recursive: true });
      writeFileSync(output, manifest, 'utf8');
      console.log(`[SYNC] ${project}: ${Object.keys(JSON.parse(manifest).subpaths).length} subpaths, ${JSON.parse(manifest).uniqueRuntimeSymbols} unique runtime exports`);
    }
  } catch (error) {
    console.error(error.stack);
    failures.push(`${project}: ${error.message}`);
  }
}

if (failures.length > 0) {
  console.error(`\nAPI surface ${checkMode ? 'verification' : 'generation'} failed (${failures.length} issue(s)):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
