import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { LAYOUT_COMPONENTS, LAYOUT_GROUPS, LAYOUT_GROUP_IDS } from '@webdocs/domain-visuals/contracts';
import * as layouts from '../../../src/lib/layouts';

const SAMPLE_PROPS = {
  shell: { header: 'r-header', children: 'r-children', footer: 'r-footer' },
  split: { primary: 'r-primary', secondary: 'r-secondary', ratio: [3, 2] },
  grid: { items: [{ id: 'a', content: 'r-items' }], columns: 2 },
  comparison: {
    left: { content: 'r-left' },
    right: { content: 'r-right' },
    others: [{ content: 'r-others' }],
    verdict: 'r-verdict',
  },
  focus: { focus: 'r-focus', aside: 'r-aside' },
} as const;

test('năm nhóm layout vẽ đủ mọi vùng theo đúng tên của hợp đồng', () => {
  for (const group of LAYOUT_GROUP_IDS) {
    const Layout = (layouts as Record<string, any>)[LAYOUT_COMPONENTS.slide[group]];
    const html = renderToStaticMarkup(<Layout {...SAMPLE_PROPS[group]} />);
    assert.match(html, new RegExp(`data-layout="${group}"`));
    for (const region of Object.keys(LAYOUT_GROUPS[group].regions)) {
      if (region === 'ratio' || region === 'columns') continue;
      assert.ok(html.includes(`r-${region}`), `${group}: thiếu vùng ${region}`);
    }
  }
});

test('khoảng cách lấy theo bậc của theme và tỷ lệ chia đúng', () => {
  const html = renderToStaticMarkup(<layouts.SplitSlideLayout primary="a" secondary="b" ratio={[3, 2]} gap={16} />);
  assert.match(html, /gap:16px/);
  assert.match(html, /minmax\(0, 3fr\) minmax\(0, 2fr\)/);
});
