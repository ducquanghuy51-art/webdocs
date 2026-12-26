import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import pkg from '../../package.json';
import { templateMdx } from '../../src/app/screens/templates/copy-mdx';
import { SLIDE_INDEX } from '../../src/app/screens/templates/slide-index';

// Thư viện nhập CSS (KaTeX) mà Node không nạp được: thay bằng mô-đun rỗng.
registerHooks({
  load: (url, context, nextLoad) =>
    url.endsWith('.css') ? { format: 'module', source: '', shortCircuit: true } : nextLoad(url, context),
});

const exportsMap = pkg.exports as Record<string, string>;

test('mã MDX của mọi mẫu nhập được theo exports của package.json', async () => {
  assert.ok(SLIDE_INDEX.length > 0);
  for (const { componentName } of SLIDE_INDEX) {
    const match = /^import \{ (\S+) \} from '([^']+)';/.exec(templateMdx(componentName, 'editorial'));
    const [, name, specifier] = match!;
    assert.ok(specifier === pkg.name || specifier.startsWith(`${pkg.name}/`), `${specifier} không thuộc gói ${pkg.name}`);
    const target = exportsMap[`.${specifier.slice(pkg.name.length)}`];
    assert.ok(target, `${specifier} không có trong exports`);
    const loaded = (await import(`../../${target.slice(2)}`)) as Record<string, unknown>;
    assert.ok(loaded[name], `${specifier} không xuất ${name}`);
  }
});
